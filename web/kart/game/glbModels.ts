import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import {clone as cloneSkinned} from 'three/addons/utils/SkeletonUtils.js';
import {DriverGrip,configureDriverWheel} from './driverGrip';
import type {MapCollision} from './mapCollision';
import {addPropColliders} from './propColliders';

// Sculpted 3D GLB models available under public/models/ (TRELLIS + Blender 5.3.0).
export const DRIVER_GLBS = new Set<string>([
  'mario', 'luigi', 'peach', 'daisy', 'yoshi', 'toad', 'bowser', 'donkeykong',
]);
const TOPPER_TO_DRIVER: Record<string, string> = {
  cap: 'mario', cat: 'luigi', bow: 'peach', bunny: 'daisy',
  horns: 'yoshi', antenna: 'toad', crown: 'bowser', bear: 'donkeykong',
};
export const KART_GLBS = new Set<string>([]);
export const ITEM_GLBS = new Set<string>([
  'box', 'boost', 'golden', 'green', 'red', 'blue', 'banana', 'star', 'bomb', 'ride',
]);

const loader = new GLTFLoader();
const cache = new Map<string, Promise<THREE.Group>>();

function assetUrl(repoPath: string): string {
  let ref = (typeof window !== 'undefined' && (window as any).__KART_REF__) || '';
  if (!ref && typeof document !== 'undefined') {
    const scripts = document.querySelectorAll('script[src*="/game-assets/web-dist/kart"]');
    for (const s of Array.from(scripts)) {
      const m = (s.getAttribute('src') || '').match(/[?&]ref=([0-9a-f]{7,40})/);
      if (m) { ref = m[1]; break; }
    }
  }
  const suffix = ref && /^[0-9a-f]{7,40}$/.test(ref) ? `?ref=${ref}` : '';
  return `/game-assets/${repoPath}${suffix}`;
}

function loadRawCachedGlb(repoPath: string): Promise<THREE.Group> {
  if (!cache.has(repoPath)) {
    cache.set(
      repoPath,
      new Promise((resolve, reject) => {
        loader.load(
          assetUrl(repoPath),
          (gltf) => {
            const root = gltf.scene;
            root.traverse((o) => {
              const mesh = o as THREE.Mesh;
              if (!mesh.isMesh) return;
              mesh.castShadow = mesh.receiveShadow = true;
              for (const m of [mesh.material].flat()) {
                if (m && (m as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
                  const std = m as THREE.MeshStandardMaterial;
                  std.userData.preserveShading = true;
                  std.roughness = Math.min(std.roughness ?? 0.55, 0.58);
                  std.envMapIntensity = 0.85;
                  if (std.name === 'LeafCards' || std.transparent) {
                    std.alphaTest = 0.42;
                    std.transparent = false;
                    std.side = THREE.DoubleSide;
                  }
                }
              }
            });
            resolve(root);
          },
          undefined,
          reject,
        );
      }),
    );
  }
  return cache.get(repoPath)!;
}

function loadCachedGlb(repoPath: string): Promise<THREE.Group> {
  return loadRawCachedGlb(repoPath).then((root) => root.getObjectByProperty('isSkinnedMesh',true)?cloneSkinned(root):root.clone(true));
}

interface InstanceTransform {
  pos: THREE.Vector3;
  scale: THREE.Vector3 | number;
  rotY: number;
}

function addInstancedGlb(
  sceneryGroup: THREE.Group,
  template: THREE.Group,
  transforms: InstanceTransform[],
  name: string,
) {
  if (!transforms.length) return;
  template.updateMatrixWorld(true);
  const rootInv = new THREE.Matrix4().copy(template.matrixWorld).invert();
  const meshes: Array<{
    geo: THREE.BufferGeometry;
    mat: THREE.Material | THREE.Material[];
    localMat: THREE.Matrix4;
    castShadow: boolean;
    receiveShadow: boolean;
  }> = [];
  template.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    const localMat = new THREE.Matrix4().multiplyMatrices(rootInv, m.matrixWorld);
    meshes.push({
      geo: m.geometry,
      mat: m.material,
      localMat,
      castShadow: m.castShadow,
      receiveShadow: m.receiveShadow,
    });
  });
  const group = new THREE.Group();
  group.name = name;
  const dummy = new THREE.Object3D();
  const finalMat = new THREE.Matrix4();
  for (const part of meshes) {
    const inst = new THREE.InstancedMesh(part.geo, part.mat, transforms.length);
    inst.castShadow = part.castShadow;
    inst.receiveShadow = part.receiveShadow;
    for (let i = 0; i < transforms.length; i++) {
      const t = transforms[i];
      dummy.position.copy(t.pos);
      if (typeof t.scale === 'number') dummy.scale.setScalar(t.scale);
      else dummy.scale.copy(t.scale);
      dummy.rotation.set(0, t.rotY, 0);
      dummy.updateMatrix();
      finalMat.multiplyMatrices(dummy.matrix, part.localMat);
      inst.setMatrixAt(i, finalMat);
    }
    inst.instanceMatrix.needsUpdate = true;
    group.add(inst);
  }
  sceneryGroup.add(group);
}

/**
 * Front-loads and parses a course's GLB models and PBR textures while the player
 * is still on the setup screen so entering the race has minimal latency.
 */
export function preloadCourseAssets(courseId: string, driverTopper?: string): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  const glbs = new Set<string>([
    'public/models/courses/start_arch.glb',
    'public/models/courses/track_barrier.glb',
    'public/models/courses/chevron_sign.glb',
  ]);
  const selectedDriver = driverTopper ? (TOPPER_TO_DRIVER[driverTopper] || driverTopper) : 'mario';
  if (DRIVER_GLBS.has(selectedDriver)) {
    glbs.add(`public/models/drivers/${selectedDriver}.glb`);
  }
  for (const who of DRIVER_GLBS) {
    glbs.add(`public/models/drivers/${who}.glb`);
  }
  if (courseId === 'meadow') {
    glbs.add('public/models/courses/tree_oak.glb');
    glbs.add('public/models/courses/hot_air_balloon.glb');
    glbs.add('public/models/courses/peach_castle.glb');
    glbs.add('public/models/courses/windmill.glb');
    glbs.add('public/models/courses/grandstand.glb');
  } else if (courseId === 'sunset') {
    glbs.add('public/models/courses/tree_palm.glb');
    glbs.add('public/models/courses/hot_air_balloon.glb');
    glbs.add('public/models/courses/lighthouse.glb');
    glbs.add('public/models/courses/sailboat.glb');
    glbs.add('public/models/courses/beach_umbrella.glb');
  } else if (courseId === 'frosty') {
    glbs.add('public/models/courses/tree_pine_snow.glb');
    glbs.add('public/models/courses/hot_air_balloon.glb');
    glbs.add('public/models/courses/ski_chalet.glb');
    glbs.add('public/models/courses/snowman.glb');
    glbs.add('public/models/courses/ice_crystal.glb');
  } else if (courseId === 'neon') {
    glbs.add('public/models/courses/neon_skyscraper.glb');
    glbs.add('public/models/courses/neon_arch.glb');
  }
  // Preload core item GLBs so item boxes & throws are instant
  for (const item of ['box', 'boost', 'green', 'red', 'banana', 'star']) {
    glbs.add(`public/models/items/${item}.glb`);
  }

  // Kick off PBR texture loads into texCache
  loadPbrTex('asphalt_realistic_normal.jpg', false, 1, 1);
  loadPbrTex('asphalt_realistic_rough.jpg', false, 1, 1);
  loadPbrTex(`sky_${courseId}.jpg`, true, 1, 1);
  if (courseId === 'meadow') {
    loadPbrTex('grass_lush_color.jpg', true, 54, 54);
    loadPbrTex('grass_lush_normal.jpg', false, 54, 54);
    loadPbrTex('cobble_village_color.jpg', true, 1, 1);
    loadPbrTex('cobble_village_normal.jpg', false, 1, 1);
  } else if (courseId === 'sunset') {
    loadPbrTex('asphalt_realistic_color.jpg', true, 1, 1);
    loadPbrTex('sand_coastal_color.jpg', true, 42, 42);
    loadPbrTex('sand_coastal_normal.jpg', false, 42, 42);
    loadPbrTex('cobble_village_color.jpg', true, 1, 1);
    loadPbrTex('cobble_village_normal.jpg', false, 1, 1);
  }

  return Promise.allSettled(Array.from(glbs, (path) => loadRawCachedGlb(path))).then(() => {});
}

/**
 * In the browser, asynchronously swaps a driver's fallback/hero geometry with its
 * sculpted TRELLIS.2 + Blender GLB while keeping all kart physics & animation hooks intact.
 */
export function attachDriverGlb(
  body: THREE.Group,
  head: THREE.Group,
  who: string,
  driverParts: THREE.Object3D[],
) {
  if (typeof window === 'undefined' || !DRIVER_GLBS.has(who)) return;
  loadCachedGlb(`public/models/drivers/${who}.glb`)
    .then((model) => {
      const wrapper = new THREE.Group();
      wrapper.name = `${who}-glb-driver`;
      wrapper.add(model);
      body.add(wrapper);
      const handles=[head.userData.gripWheel,head.userData.gripColumn,head.userData.gripHub] as THREE.Mesh[];
      if(handles.every(Boolean)&&['mario','luigi','peach'].includes(who)){
        const old=handles.map(o=>({position:o.position.clone(),quaternion:o.quaternion.clone(),scale:o.scale.clone()}));
        try{
          configureDriverWheel(handles[0],handles[1],handles[2],who);
          head.userData.steeringGrip=new DriverGrip(model,handles[0],who);
        }catch(error){handles.forEach((o,i)=>{o.position.copy(old[i].position);o.quaternion.copy(old[i].quaternion);o.scale.copy(old[i].scale);});wrapper.removeFromParent();throw error;}
      }
      for (const part of driverParts) part.visible = false;
      head.visible = false;
      head.userData.glbDriver = wrapper;
    })
    .catch(() => {
      // Keep fallback mesh visible if network/asset load fails.
    });
}

/**
 * In the browser, asynchronously swaps a procedural item mesh with its sculpted Blender PBR GLB.
 */
export function attachItemGlb(group: THREE.Group, kind: string) {
  if (typeof window === 'undefined' || !ITEM_GLBS.has(kind)) return;
  loadCachedGlb(`public/models/items/${kind}.glb`)
    .then((model) => {
      const existing = [...group.children];
      for (const child of existing) {
        if (child.name !== 'flame') child.visible = false;
      }
      model.name = `glb-item-${kind}`;
      model.position.y = kind === 'banana' ? 0.25 : 0.56;
      if (kind === 'box') model.scale.setScalar(1.05);
      group.add(model);
    })
    .catch(() => {});
}

const texLoader = new THREE.TextureLoader();
const texCache = new Map<string, THREE.Texture>();

function loadPbrTex(file: string, isColor: boolean, rx = 1, ry = 1): THREE.Texture {
  const key = `${file}:${rx}:${ry}`;
  if (!texCache.has(key)) {
    const t = texLoader.load(assetUrl(`public/textures/${file}`));
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
    t.anisotropy = 8;
    t.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    texCache.set(key, t);
  }
  return texCache.get(key)!;
}

/**
 * Applies Blender Cycles-baked 3D Normal & Roughness maps to the road & terrain in the browser.
 * - Sunshine Harbor (`sunset`): Hyper-Realistic PBR asphalt + wind-rippled coastal sand.
 * - Mushroom Village (`meadow`): Stylized animated Mario Kart 8 theme with 3D asphalt relief, lush grass & cobble normals.
 * - Snowbell Village (`frosty`) & Rainbow Metro (`neon`): 3D asphalt micro-relief normal & roughness sheen.
 */
export function applyBlenderPbrRoad(mat: THREE.MeshStandardMaterial, courseId: string) {
  if (typeof window === 'undefined') return;
  mat.normalMap = loadPbrTex('asphalt_realistic_normal.jpg', false, 1, 1);
  mat.normalScale.setScalar(courseId === 'sunset' ? 0.95 : 0.65);
  mat.roughnessMap = loadPbrTex('asphalt_realistic_rough.jpg', false, 1, 1);
  if (courseId === 'sunset') {
    mat.map = loadPbrTex('asphalt_realistic_color.jpg', true, 1, 1);
    mat.roughness = 0.85;
  } else if (courseId === 'neon') {
    mat.roughness = 0.35;
    mat.metalness = 0.16;
  }
  mat.needsUpdate = true;
}

export function applyBlenderPbrTerrain(mat: THREE.MeshStandardMaterial, courseId: string) {
  if (typeof window === 'undefined') return;
  if (courseId === 'meadow') {
    mat.map = loadPbrTex('grass_lush_color.jpg', true, 54, 54);
    mat.normalMap = loadPbrTex('grass_lush_normal.jpg', false, 54, 54);
    mat.normalScale.setScalar(0.6);
    mat.needsUpdate = true;
  } else if (courseId === 'sunset') {
    mat.map = loadPbrTex('sand_coastal_color.jpg', true, 42, 42);
    mat.normalMap = loadPbrTex('sand_coastal_normal.jpg', false, 42, 42);
    mat.normalScale.setScalar(0.6);
    mat.needsUpdate = true;
  }
}

export function applyBlenderPbrCobble(mat: THREE.MeshStandardMaterial, courseId: string) {
  if (typeof window === 'undefined' || courseId === 'neon' || courseId === 'frosty') return;
  mat.map = loadPbrTex('cobble_village_color.jpg', true, 1, 1);
  mat.normalMap = loadPbrTex('cobble_village_normal.jpg', false, 1, 1);
  mat.normalScale.setScalar(0.75);
  mat.needsUpdate = true;
}

export function applyBlenderSkybox(skyMesh: THREE.Mesh, courseId: string) {
  if (typeof window === 'undefined') return;
  const mat = skyMesh.material as THREE.MeshBasicMaterial;
  const tex = loadPbrTex(`sky_${courseId}.jpg`, true, 1, 1);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  mat.map = tex;
  mat.vertexColors = false;
  mat.color.setHex(0xffffff);
  mat.needsUpdate = true;
}

/**
 * In the browser, upgrades course start gantry, roadside trees, hero castle,
 * trackside tire barriers & sponsor boards, corner chevron signs, starting grid slots,
 * and distant blue-hazed mountain horizon ring.
 */
export function upgradeCourseWithBlenderGlbs(
  sceneryGroup: THREE.Group,
  courseId: string,
  treePositions: Array<{ pos: THREE.Vector3; scale: number; rotY: number; fallback: THREE.Object3D }>,
  trackPoints: Array<{ x: number; y: number; z: number; tangentX: number; tangentZ: number; normalX: number; normalZ: number }> = [],
  roadWidth = 18,
  solids?: MapCollision,
) {
  if (typeof window === 'undefined') return;
  // Sweeping Mario Kart 8 Start/Finish Archway
  loadCachedGlb('public/models/courses/start_arch.glb')
    .then((arch) => {
      arch.name = 'blender-start-arch';
      arch.position.set(0, 0, 0);
      sceneryGroup.add(arch);
      arch.updateMatrixWorld(true);addPropColliders(solids, 'start_arch', [arch.matrixWorld]);
    })
    .catch(() => {});

  // Painted white starting grid slots behind the finish line
  const gridMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, polygonOffset: true, polygonOffsetFactor: -3 });
  for (let row = 0; row < 4; row++) {
    for (const side of [-1, 1]) {
      const slot = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.28), gridMat);
      slot.rotation.x = -Math.PI / 2;
      slot.position.set(side * 3.4, 0.06, 4.5 + row * 4.4 + side * 0.9);
      sceneryGroup.add(slot);
    }
  }

  // Two-layer atmospheric-perspective mountain horizon ring (soft rolling hills + hazy far peaks)
  if (courseId !== 'neon') {
    const nearColor = courseId === 'sunset' ? 0xd99b7c : courseId === 'frosty' ? 0xb8d4f0 : 0x5fb878;
    const farColor = courseId === 'sunset' ? 0xa96f86 : courseId === 'frosty' ? 0x8fb0da : 0x6ea5dc;
    const nearMat = new THREE.MeshBasicMaterial({ color: nearColor, fog: true });
    const farMat = new THREE.MeshBasicMaterial({ color: farColor, fog: true });
    const hillGeo = new THREE.SphereGeometry(1, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
    const nearInst = new THREE.InstancedMesh(hillGeo, nearMat, 18);
    const farInst = new THREE.InstancedMesh(hillGeo, farMat, 22);
    const d = new THREE.Object3D();
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2 + 0.1;
      const r = 275 + (i % 3) * 24;
      d.position.set(Math.sin(a) * r, -16, Math.cos(a) * r);
      d.scale.set(58 + (i % 3) * 18, 28 + (i % 4) * 10, 46 + (i % 2) * 14);
      d.rotation.set(0, a, 0);
      d.updateMatrix();
      nearInst.setMatrixAt(i, d.matrix);
    }
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2;
      const r = 365 + (i % 3) * 28;
      d.position.set(Math.sin(a) * r, -18, Math.cos(a) * r);
      d.scale.set(74 + (i % 3) * 20, 56 + (i % 4) * 22, 60 + (i % 2) * 16);
      d.rotation.set(0, a, 0);
      d.updateMatrix();
      farInst.setMatrixAt(i, d.matrix);
    }
    sceneryGroup.add(nearInst, farInst);
  }

  // Festive overhead pennant banner strings spanning key circuit straights (MK8 atmosphere!)
  if (trackPoints.length > 20 && courseId !== 'neon') {
    const flagColors = courseId === 'frosty'
      ? [0x38bdf8, 0xffffff, 0x818cf8]
      : courseId === 'sunset'
        ? [0xff6b6b, 0xffd166, 0x2ec4b6]
        : [0xef4444, 0xfacc15, 0x3b82f6];
    const flagGeo = new THREE.ConeGeometry(0.55, 1.15, 3);
    flagGeo.rotateX(Math.PI);
    const fracs = [0.12, 0.38, 0.64, 0.88];
    const perSpan = 9;
    const flagMats = flagColors.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.45 }));
    const instFlags = flagMats.map((m) => new THREE.InstancedMesh(flagGeo, m, Math.ceil((fracs.length * perSpan) / 3) + 2));
    const idx = [0, 0, 0];
    const d = new THREE.Object3D();
    for (const frac of fracs) {
      const p = trackPoints[Math.floor(frac * trackPoints.length) % trackPoints.length];
      const yaw = Math.atan2(p.tangentX, p.tangentZ);
      for (let k = 0; k < perSpan; k++) {
        const u = (k / (perSpan - 1)) * 2 - 1; // -1 .. 1 across road
        const sag = (1 - u * u) * 1.15;
        d.position.set(
          p.x + p.normalX * u * (roadWidth * 0.56),
          p.y + 8.6 - sag,
          p.z + p.normalZ * u * (roadWidth * 0.56),
        );
        d.rotation.set(0, yaw, 0);
        d.scale.setScalar(1);
        d.updateMatrix();
        const ci = k % 3;
        if (idx[ci] < instFlags[ci].count) instFlags[ci].setMatrixAt(idx[ci]++, d.matrix);
      }
    }
    for (let ci = 0; ci < 3; ci++) {
      instFlags[ci].count = idx[ci];
      instFlags[ci].instanceMatrix.needsUpdate = true;
      sceneryGroup.add(instFlags[ci]);
    }
  }

  // Sculpted Blender organic trees for Mushroom Village (oak), Sunshine Harbor (palm), Snowbell Village (snow pine)
  // Batched into InstancedMesh so 40+ trees cost only 2 draw calls instead of 100+.
  const treeFile = courseId === 'meadow' ? 'tree_oak.glb' : courseId === 'sunset' ? 'tree_palm.glb' : courseId === 'frosty' ? 'tree_pine_snow.glb' : null;
  if (treeFile && treePositions.length) {
    loadRawCachedGlb(`public/models/courses/${treeFile}`)
      .then((template) => {
        for (const item of treePositions) item.fallback.visible = false;
        addInstancedGlb(sceneryGroup, template, treePositions, 'instanced-trees');
      })
      .catch(() => {});
  }

  // Rainbow Metro sleek neon cyber-skyscrapers around the city skyline
  if (courseId === 'neon') {
    loadRawCachedGlb('public/models/courses/neon_skyscraper.glb')
      .then((template) => {
        const transforms: InstanceTransform[] = [];
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2 + 0.15;
          const r = 215 + (i % 3) * 28;
          transforms.push({
            pos: new THREE.Vector3(Math.sin(a) * r, -2, Math.cos(a) * r),
            scale: new THREE.Vector3(1.5 + (i % 2) * 0.4, 1.4 + (i % 4) * 0.45, 1.5 + (i % 2) * 0.4),
            rotY: -a,
          });
        }
        addInstancedGlb(sceneryGroup, template, transforms, 'instanced-skyscrapers');
      })
      .catch(() => {});
  }

  // Trackside red/white tire barriers & sponsor boards along key straights
  if (trackPoints.length > 20) {
    loadRawCachedGlb('public/models/courses/track_barrier.glb')
      .then((template) => {
        const transforms: InstanceTransform[] = [];
        for (const frac of [0.02, 0.04, 0.28, 0.31, 0.54, 0.57, 0.82]) {
          const p = trackPoints[Math.floor(frac * trackPoints.length) % trackPoints.length];
          const yaw = Math.atan2(p.tangentX, p.tangentZ);
          for (const side of [-1, 1]) {
            transforms.push({
              pos: new THREE.Vector3(p.x + p.normalX * (roadWidth / 2 + 2.7) * side, p.y, p.z + p.normalZ * (roadWidth / 2 + 2.7) * side),
              scale: 1,
              rotY: yaw + (side > 0 ? Math.PI / 2 : -Math.PI / 2),
            });
          }
        }
        addInstancedGlb(sceneryGroup, template, transforms, 'instanced-barriers'); addPropColliders(solids, 'track_barrier', transforms);
      })
      .catch(() => {});

    // Corner chevron turn signs on sharp outer bends
    loadRawCachedGlb('public/models/courses/chevron_sign.glb')
      .then((template) => {
        const transforms: InstanceTransform[] = [];
        const n = trackPoints.length;
        for (let i = 10; i < n - 10; i += 14) {
          const prev = trackPoints[(i - 4 + n) % n];
          const curr = trackPoints[i];
          const next = trackPoints[(i + 4) % n];
          const cross = prev.tangentX * next.tangentZ - prev.tangentZ * next.tangentX;
          if (Math.abs(cross) < 0.22) continue;
          const outer = cross > 0 ? -1 : 1;
          transforms.push({
            pos: new THREE.Vector3(curr.x + curr.normalX * (roadWidth / 2 + 3.2) * outer, curr.y, curr.z + curr.normalZ * (roadWidth / 2 + 3.2) * outer),
            scale: 1,
            rotY: Math.atan2(-curr.tangentX, -curr.tangentZ),
          });
        }
        addInstancedGlb(sceneryGroup, template, transforms, 'instanced-chevrons'); addPropColliders(solids, 'chevron_sign', transforms);
      })
      .catch(() => {});
  }

  // Sculpted Peach's Castle + hilltop Windmill + floating Hot-Air Balloons + instanced grass/wildflowers
  if (courseId !== 'neon') {
    loadCachedGlb('public/models/courses/hot_air_balloon.glb')
      .then((template) => {
        const spots: Array<[number, number, number, number]> = [
          [-95, 42, -135, 2.2], [115, 48, -110, 2.0], [135, 45, 95, 2.3], [-125, 44, 120, 1.9],
        ];
        for (const [idx, [x, y, z, s]] of spots.entries()) {
          const b = template.clone(true);
          b.name = 'animated-balloon-' + idx;
          b.userData.baseY = y;
          b.userData.phase = idx * 1.4;
          b.position.set(x, y, z);
          b.scale.setScalar(s);
          sceneryGroup.add(b);
        }
      })
      .catch(() => {});
  }
  if (courseId === 'meadow') {
    const castleSite = sceneryGroup.getObjectByName('garden-castle');
    if (castleSite) {
      loadCachedGlb('public/models/courses/peach_castle.glb')
        .then((castle) => {
          castle.name = 'blender-peach-castle';
          castle.position.copy(castleSite.position);
          sceneryGroup.add(castle);
        })
        .catch(() => {});
    }
    loadCachedGlb('public/models/courses/windmill.glb')
      .then((mill) => {
        mill.name = 'blender-windmill';
        mill.position.set(-72, 4.5, -108);
        mill.scale.setScalar(1.4);
        mill.rotation.y = 0.5;
        sceneryGroup.add(mill);
        mill.updateMatrixWorld(true);addPropColliders(solids, 'windmill', [mill.matrixWorld]);
      })
      .catch(() => {});

    // 160 instanced 3D roadside grass tufts & wildflowers (2 draw calls total)
    if (trackPoints.length > 20) {
      const tuftGeo = new THREE.ConeGeometry(0.42, 0.65, 5);
      const tuftMat = new THREE.MeshStandardMaterial({ color: 0x52c444, roughness: 0.75 });
      const flowerGeo = new THREE.SphereGeometry(0.18, 7, 5);
      const flowerMat = new THREE.MeshStandardMaterial({ color: 0xffdf42, roughness: 0.45 });
      const count = 160;
      const tufts = new THREE.InstancedMesh(tuftGeo, tuftMat, count);
      const flowers = new THREE.InstancedMesh(flowerGeo, flowerMat, count / 2);
      const dummy = new THREE.Object3D();
      let fi = 0;
      for (let i = 0; i < count; i++) {
        const p = trackPoints[(i * 7) % trackPoints.length];
        const side = i % 2 === 0 ? 1 : -1;
        const off = roadWidth / 2 + 4.8 + ((i * 19) % 10) * 0.55;
        const x = p.x + p.normalX * off * side;
        const z = p.z + p.normalZ * off * side;
        dummy.position.set(x, p.y + 0.25, z);
        dummy.scale.setScalar(0.8 + ((i * 13) % 7) * 0.08);
        dummy.rotation.y = i * 1.1;
        dummy.updateMatrix();
        tufts.setMatrixAt(i, dummy.matrix);
        if (i % 2 === 0 && fi < count / 2) {
          dummy.position.set(x + 0.2, p.y + 0.52, z + 0.15);
          dummy.scale.setScalar(1);
          dummy.updateMatrix();
          flowers.setMatrixAt(fi++, dummy.matrix);
        }
      }
      sceneryGroup.add(tufts, flowers);
    }

    // Racing grandstand bleachers flanking the start/finish straight
    if (trackPoints.length > 20) {
      loadRawCachedGlb('public/models/courses/grandstand.glb')
        .then((template) => {
          const transforms: InstanceTransform[] = [];
          for (const [frac, side] of [[0.03, 1], [0.96, -1]] as Array<[number, number]>) {
            const p = trackPoints[Math.floor(frac * trackPoints.length) % trackPoints.length];
            const yaw = Math.atan2(p.tangentX, p.tangentZ);
            transforms.push({
              pos: new THREE.Vector3(p.x + p.normalX * (roadWidth / 2 + 12.5) * side, p.y, p.z + p.normalZ * (roadWidth / 2 + 12.5) * side),
              scale: 1.05,
              rotY: yaw + (side > 0 ? -Math.PI / 2 : Math.PI / 2),
            });
          }
          addInstancedGlb(sceneryGroup, template, transforms, 'instanced-grandstands'); addPropColliders(solids, 'grandstand', transforms);
        })
        .catch(() => {});
    }
  }

  // Sunshine Harbor: coastal lighthouse, floating sailboats, and instanced beach umbrellas
  if (courseId === 'sunset') {
    loadCachedGlb('public/models/courses/lighthouse.glb')
      .then((lh) => {
        lh.name = 'blender-lighthouse';
        lh.position.set(118, 2.0, -112);
        lh.scale.setScalar(1.35);
        sceneryGroup.add(lh);
        lh.updateMatrixWorld(true);addPropColliders(solids, 'lighthouse', [lh.matrixWorld]);
      })
      .catch(() => {});
    loadRawCachedGlb('public/models/courses/sailboat.glb')
      .then((template) => {
        const boats: InstanceTransform[] = [
          { pos: new THREE.Vector3(165, -0.5, -55), scale: 1.8, rotY: 0.7 },
          { pos: new THREE.Vector3(178, -0.5, 42), scale: 1.5, rotY: 2.1 },
          // Out in the bay, clear of the road (it used to sit on the shoulder and karts drove through it).
          { pos: new THREE.Vector3(-207, -0.5, -106), scale: 1.7, rotY: -0.9 },
        ];
        addInstancedGlb(sceneryGroup, template, boats, 'instanced-sailboats');
      })
      .catch(() => {});
    if (trackPoints.length > 20) {
      loadRawCachedGlb('public/models/courses/beach_umbrella.glb')
        .then((template) => {
          const transforms: InstanceTransform[] = [];
          for (let i = 0; i < 10; i++) {
            const p = trackPoints[Math.floor(((i + 0.5) / 10) * trackPoints.length) % trackPoints.length];
            const side = i % 2 === 0 ? 1 : -1;
            transforms.push({
              pos: new THREE.Vector3(p.x + p.normalX * (roadWidth / 2 + 9.5) * side, p.y, p.z + p.normalZ * (roadWidth / 2 + 9.5) * side),
              scale: 1.15,
              rotY: i * 1.1,
            });
          }
          addInstancedGlb(sceneryGroup, template, transforms, 'instanced-umbrellas'); addPropColliders(solids, 'beach_umbrella', transforms);
        })
        .catch(() => {});
    }
  }

  // Snowbell Village: cozy lit ski chalets, cheerful snowmen, and glowing ice crystal clusters
  if (courseId === 'frosty') {
    loadRawCachedGlb('public/models/courses/ski_chalet.glb')
      .then((template) => {
        const chalets: InstanceTransform[] = [
          { pos: new THREE.Vector3(-85, 2.5, -98), scale: 1.45, rotY: 0.6 },
          { pos: new THREE.Vector3(96, 2.0, -76), scale: 1.35, rotY: -1.1 },
          { pos: new THREE.Vector3(82, 2.0, 105), scale: 1.4, rotY: 2.4 },
        ];
        addInstancedGlb(sceneryGroup, template, chalets, 'instanced-chalets'); addPropColliders(solids, 'ski_chalet', chalets);
      })
      .catch(() => {});
    if (trackPoints.length > 20) {
      loadRawCachedGlb('public/models/courses/snowman.glb')
        .then((template) => {
          const transforms: InstanceTransform[] = [];
          for (let i = 0; i < 8; i++) {
            const p = trackPoints[Math.floor(((i + 0.3) / 8) * trackPoints.length) % trackPoints.length];
            const side = i % 2 === 0 ? 1 : -1;
            transforms.push({
              pos: new THREE.Vector3(p.x + p.normalX * (roadWidth / 2 + 8.5) * side, p.y, p.z + p.normalZ * (roadWidth / 2 + 8.5) * side),
              scale: 0.95,
              rotY: Math.atan2(-p.normalX * side, -p.normalZ * side),
            });
          }
          addInstancedGlb(sceneryGroup, template, transforms, 'instanced-snowmen'); addPropColliders(solids, 'snowman', transforms);
        })
        .catch(() => {});
      loadRawCachedGlb('public/models/courses/ice_crystal.glb')
        .then((template) => {
          const transforms: InstanceTransform[] = [];
          for (let i = 0; i < 12; i++) {
            const p = trackPoints[Math.floor(((i + 0.65) / 12) * trackPoints.length) % trackPoints.length];
            const side = i % 2 === 0 ? -1 : 1;
            transforms.push({
              pos: new THREE.Vector3(p.x + p.normalX * (roadWidth / 2 + 11.5) * side, p.y, p.z + p.normalZ * (roadWidth / 2 + 11.5) * side),
              scale: 1.1 + (i % 3) * 0.25,
              rotY: i * 0.9,
            });
          }
          addInstancedGlb(sceneryGroup, template, transforms, 'instanced-ice-crystals'); addPropColliders(solids, 'ice_crystal', transforms);
        })
        .catch(() => {});
    }
  }

  // Rainbow Metro: glowing holographic highway light-arches spanning over the track
  if (courseId === 'neon' && trackPoints.length > 20) {
    loadRawCachedGlb('public/models/courses/neon_arch.glb')
      .then((template) => {
        const transforms: InstanceTransform[] = [];
        for (const frac of [0.14, 0.30, 0.46, 0.62, 0.78, 0.91]) {
          const p = trackPoints[Math.floor(frac * trackPoints.length) % trackPoints.length];
          transforms.push({
            pos: new THREE.Vector3(p.x, p.y, p.z),
            scale: 1.0,
            rotY: Math.atan2(p.tangentX, p.tangentZ),
          });
        }
        addInstancedGlb(sceneryGroup, template, transforms, 'instanced-neon-arches'); addPropColliders(solids, 'neon_arch', transforms);
      })
      .catch(() => {});
  }
}
