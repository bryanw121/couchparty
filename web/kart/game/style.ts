import * as THREE from 'three';
import { addCourseScenery, courseTree } from './courseScenery';
import { TrackSystem } from './track';
import { CourseTheme } from './tracks';
import {addTrackDress} from './trackDress';
import {addSceneryContactShadows} from './sceneryShadows';
import {applyBlenderPbrRoad, applyBlenderSkybox, upgradeCourseWithBlenderGlbs} from './glbModels';

// Cartoon look for the whole scene: toon shading, a bright gradient sky with puffy clouds,
// round candy-colored trees, and glowing boost pads on the road.

function toonGradient(): THREE.Texture {
  const steps = new Uint8Array([90, 170, 255]); // three bands of light: shadow, mid, lit
  const tex = new THREE.DataTexture(steps, steps.length, 1, THREE.RedFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

// Swap every standard material for a toon one with the same color, texture and glow.
export function toonify(root: THREE.Object3D, gradient: THREE.Texture, cache = new Map<THREE.Material, THREE.Material>()) {
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh || !mesh.material) return;
    const swap = (m: THREE.Material): THREE.Material => {
      if (m.userData.preserveShading) return m;
      const sm = m as THREE.MeshStandardMaterial;
      if (!(sm as any).isMeshStandardMaterial) return m;
      // Keep physically lit satin surfaces throughout the world. Hard toon bands
      // made the same assets look flat and disconnected from the approved art.
      sm.flatShading=false;sm.userData.preserveShading=true;sm.needsUpdate=true;
      return sm;
    };
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(swap) : swap(mesh.material);
  });
}

function skyDome(th: CourseTheme): THREE.Mesh {
  const geo = new THREE.SphereGeometry(520, 32, 16);
  const top = new THREE.Color(th.skyTop), mid = new THREE.Color(th.skyMid), low = new THREE.Color(th.skyLow);
  const colors: number[] = [];
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const h = pos.getY(i) / 520; // -1 .. 1
    const c = h > 0.25 ? mid.clone().lerp(top, Math.min(1, (h - 0.25) / 0.6)) : low.clone().lerp(mid, Math.max(0, (h + 0.05) / 0.3));
    colors.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const mat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = -1;
  return mesh;
}

function cloud(color: number): THREE.Group {
  const g = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color, fog: false, transparent: true, opacity: 0.78 });
  const puffs = 5 + Math.floor(Math.random() * 3);
  for (let i = 0; i < puffs; i++) {
    const r = 7 + Math.random() * 7;
    const s = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), mat);
    s.position.set((i - puffs / 2) * 8.5 + Math.random() * 4, Math.random() * 3.5, Math.random() * 6);
    s.scale.set(1.25, 0.52, 0.9);
    g.add(s);
  }
  return g;
}

function roundTree(scale: number, th: CourseTheme): THREE.Group {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.58, 3.2, 8), new THREE.MeshStandardMaterial({ color: th.trunk, roughness: 0.82 }));
  trunk.position.y = 1.6;
  g.add(trunk);
  const color = th.trees[Math.floor(Math.random() * th.trees.length)];
  const highlight = new THREE.Color(color).lerp(new THREE.Color(0xfff6b8), 0.22);
  const leafMat = new THREE.MeshStandardMaterial({ color, roughness: 0.72, emissive: th.glow ? color : 0x000000, emissiveIntensity: th.glow ? 0.55 : 0 });
  const topMat = new THREE.MeshStandardMaterial({ color: highlight, roughness: 0.68, emissive: th.glow ? color : 0x000000, emissiveIntensity: th.glow ? 0.55 : 0 });
  const blobs: Array<[number, number, number, number, boolean]> = [[0, 4.4, 0, 2.4, false], [1.35, 3.8, 0.3, 1.65, false], [-1.25, 3.9, -0.2, 1.7, false], [0.25, 5.7, 0.25, 1.65, true], [-0.4, 5.2, 0.9, 1.25, true]];
  for (const [x, y, z, r, lit] of blobs) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), lit ? topMat : leafMat);
    s.position.set(x, y, z);
    g.add(s);
  }
  g.scale.setScalar(scale);
  return g;
}

// Glowing chevrons painted on the road; driving over one gives a boost.
export interface BoostPad { x: number; z: number; heading: number; mesh: THREE.Mesh }

function padTexture(base: string): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = base;
  g.fillRect(0, 0, 128, 256);
  // Glowing outer rim frame
  g.strokeStyle = '#fff5b8';
  g.lineWidth = 8;
  g.strokeRect(4, 4, 120, 248);
  for (let i = 0; i < 3; i++) {
    const y = 34 + i * 70;
    g.fillStyle = '#ffe14d';
    g.beginPath();
    g.moveTo(16, y + 52); g.lineTo(64, y); g.lineTo(112, y + 52); g.lineTo(112, y + 76); g.lineTo(64, y + 24); g.lineTo(16, y + 76);
    g.closePath();
    g.fill();
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.moveTo(30, y + 48); g.lineTo(64, y + 12); g.lineTo(98, y + 48); g.lineTo(98, y + 60); g.lineTo(64, y + 24); g.lineTo(30, y + 60);
    g.closePath();
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function applyCartoonStyle(scene: THREE.Scene, track: TrackSystem): { pads: BoostPad[]; update: (t: number) => void } {
  const th = track.course.theme;
  scene.background = new THREE.Color(th.skyMid);
  scene.fog = new THREE.Fog(th.fog, 140, 480);
  const sky = skyDome(th);
  applyBlenderSkybox(sky, track.course.id);
  scene.add(sky);

  // Add glowing sun + atmospheric halo on daytime/sunset, aurora + snow on frosty, or stars + moon on neon.
  let auroraMesh: THREE.Mesh | null = null;
  let oceanMesh: THREE.Mesh | null = null;
  let weatherPoints: THREE.Points | null = null;
  const courseId = track.course.id;

  if (courseId === 'neon') {
    const starPos: number[] = [];
    for (let i = 0; i < 480; i++) {
      const theta = ((i * 73.13) % 360) * Math.PI / 180;
      const phi = 0.14 + ((i * 37.91) % 100) / 100 * 1.28;
      const r = 470;
      starPos.push(Math.cos(phi) * Math.cos(theta) * r, Math.sin(phi) * r, Math.cos(phi) * Math.sin(theta) * r);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xe6f2ff, size: 2.8, fog: false }));
    scene.add(stars);
    // Glowing cyber-moon with magenta halo
    const moon = new THREE.Mesh(new THREE.CircleGeometry(34, 32), new THREE.MeshBasicMaterial({ color: 0xd8f3ff, fog: false }));
    moon.position.set(-210, 175, -240);
    moon.lookAt(0, 0, 0);
    const moonHalo = new THREE.Mesh(new THREE.CircleGeometry(58, 32), new THREE.MeshBasicMaterial({ color: 0x9b5cff, transparent: true, opacity: 0.25, fog: false }));
    moonHalo.position.set(-212, 175, -242);
    moonHalo.lookAt(0, 0, 0);
    scene.add(moonHalo, moon);
  } else if (courseId === 'sunset' || courseId === 'meadow') {
    const sunColor = courseId === 'sunset' ? 0xffd27a : 0xfff8d6;
    const haloColor = courseId === 'sunset' ? 0xff8a4c : 0xffeeb0;
    const sunPos = new THREE.Vector3(-220, courseId === 'sunset' ? 88 : 215, 220);
    const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(courseId === 'sunset' ? 40 : 28, 32), new THREE.MeshBasicMaterial({ color: sunColor, fog: false }));
    sunDisc.position.copy(sunPos);
    sunDisc.lookAt(0, 0, 0);
    const sunHalo = new THREE.Mesh(new THREE.CircleGeometry(courseId === 'sunset' ? 86 : 56, 32), new THREE.MeshBasicMaterial({ color: haloColor, transparent: true, opacity: 0.26, fog: false }));
    sunHalo.position.copy(sunPos).multiplyScalar(1.01);
    sunHalo.lookAt(0, 0, 0);
    scene.add(sunHalo, sunDisc);
  } else if (courseId === 'frosty') {
    // Shimmering Northern Lights aurora ribbon arcing across the alpine sky
    const aurGeo = new THREE.CylinderGeometry(360, 360, 52, 48, 1, true, -Math.PI * 0.6, Math.PI * 1.15);
    const aurMat = new THREE.MeshBasicMaterial({ color: 0x5effd6, transparent: true, opacity: 0.22, side: THREE.DoubleSide, fog: false, depthWrite: false });
    auroraMesh = new THREE.Mesh(aurGeo, aurMat);
    auroraMesh.position.set(0, 138, 0);
    scene.add(auroraMesh);
  }

  // Sunshine Harbor: surrounding coastal turquoise ocean ring with shimmering sheen
  if (courseId === 'sunset') {
    const oceanGeo = new THREE.RingGeometry(155, 520, 48);
    oceanGeo.rotateX(-Math.PI / 2);
    const oceanMat = new THREE.MeshStandardMaterial({ color: 0x189ab4, roughness: 0.16, metalness: 0.25, transparent: true, opacity: 0.92 });
    oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
    oceanMesh.position.y = -3.6;
    scene.add(oceanMesh);
  }

  // Ambient live weather particles: drifting snow on Snowbell Village, golden pollen on Mushroom Village
  if (courseId === 'frosty' || courseId === 'meadow') {
    const count = courseId === 'frosty' ? 320 : 140;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (((i * 73.7) % 380) - 190);
      arr[i * 3 + 1] = ((i * 19.3) % 42) + 1;
      arr[i * 3 + 2] = (((i * 131.1) % 380) - 190);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    const pMat = new THREE.PointsMaterial({
      color: courseId === 'frosty' ? 0xffffff : 0xfff099,
      size: courseId === 'frosty' ? 1.15 : 0.75,
      transparent: true,
      opacity: courseId === 'frosty' ? 0.85 : 0.65,
      depthWrite: false,
    });
    weatherPoints = new THREE.Points(pGeo, pMat);
    scene.add(weatherPoints);
  }

  const clouds: THREE.Group[] = [];
  for (let i = 0; i < 14; i++) {
    const c = cloud(th.clouds);
    const a = (i / 14) * Math.PI * 2;
    const r = 260 + Math.random() * 120;
    c.position.set(Math.cos(a) * r, 70 + Math.random() * 50, Math.sin(a) * r);
    c.lookAt(0, c.position.y, 0);
    scene.add(c);
    clouds.push(c);
  }

  // Swap the old pine trees for round, colorful ones
  const pines: THREE.Object3D[] = [];
  track.sceneryGroup.children.forEach((o) => {
    const g = o as THREE.Group;
    if (g.isGroup && g.children.length === 4 && (g.children[1] as THREE.Mesh).geometry instanceof THREE.ConeGeometry) pines.push(g);
  });
  const nearRoad = (x: number, z: number) => {
    let best = 1e9;
    for (let i = 0; i < track.trackPoints.length; i += 3) { const q = track.trackPoints[i]; const d = (q.x - x) ** 2 + (q.z - z) ** 2; if (d < best) best = d; }
    if (Math.sqrt(best) < track.roadWidth * 0.5 + 9) return true;
    const sc = track.shortcut;
    if (sc) {
      const vx = sc.bx - sc.ax, vz = sc.bz - sc.az, L = vx * vx + vz * vz || 1;
      const t = Math.max(0, Math.min(1, ((x - sc.ax) * vx + (z - sc.az) * vz) / L));
      if (Math.hypot(x - (sc.ax + vx * t), z - (sc.az + vz * t)) < sc.w / 2 + 6) return true;
    }
    return false;
  };
  const glbTrees: Array<{ pos: THREE.Vector3; scale: number; rotY: number; fallback: THREE.Object3D }> = [];
  for (const p of pines) {
    track.sceneryGroup.remove(p);
    track.solids.removeTree(p); // its trunk collider leaves with it, or it stays as an invisible wall
    if (nearRoad(p.position.x, p.position.z)) continue; // keep the racing line clear
    const scale = p.scale.x * (0.75 + Math.random() * 0.35);
    const rotY = Math.random() * Math.PI;
    const t = track.course.id === 'meadow' ? roundTree(scale, th) : courseTree(track.course.id, scale);
    t.position.copy(p.position);
    t.rotation.y = rotY;
    track.sceneryGroup.add(t);
    t.updateMatrixWorld(true);
    const trunk = t.children.find((c) => (c as THREE.Mesh).isMesh && (c as THREE.Mesh).geometry.type === 'CylinderGeometry');
    if (trunk) track.solids.add(trunk);
    glbTrees.push({ pos: p.position.clone(), scale, rotY, fallback: t });
  }
  if (track.trackMesh) {
    applyBlenderPbrRoad(track.trackMesh.material as THREE.MeshStandardMaterial, track.course.id);
  }

  // Brighter grass and road
  track.sceneryGroup.traverse((o) => {
    const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial;
    if (!m || !(m as any).isMeshStandardMaterial) return;
    if (m.color.getHex() === 0x4d7c0f) { m.color.setHex(th.ground); m.flatShading = false; m.needsUpdate = true; }
  });

  // Boost pads at a few straights (with scrolling animated chevrons!)
  const pads: BoostPad[] = [];
  const padTex = padTexture(th.padColor);
  padTex.wrapS = padTex.wrapT = THREE.RepeatWrapping;
  const padMat = new THREE.MeshBasicMaterial({ map: padTex, transparent: true, opacity: 0.95, polygonOffset: true, polygonOffsetFactor: -3 });
  const pts = track.trackPoints;
  for (const f of [0.06, 0.3, 0.55, 0.8]) {
    const i = Math.floor(f * pts.length) % pts.length;
    const p = pts[i];
    const heading = Math.atan2(p.tangentX, p.tangentZ);
    for (const lane of [-0.22, 0.22]) {
      const x = p.x + p.normalX * lane * track.roadWidth;
      const z = p.z + p.normalZ * lane * track.roadWidth;
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 6), padMat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.rotation.z = heading + Math.PI;
      mesh.position.set(x, p.y + 0.12, z);
      track.sceneryGroup.add(mesh);
      pads.push({ x, z, heading, mesh });
    }
  }

  addCourseScenery(track);
  addTrackDress(track);
  addSceneryContactShadows(track);
  upgradeCourseWithBlenderGlbs(track.sceneryGroup, track.course.id, glbTrees, track.trackPoints, track.roadWidth, track.solids);
  toonify(scene, toonGradient());

  return {
    pads,
    update: (t: number) => {
      for (let i = 0; i < clouds.length; i++) clouds[i].position.y += Math.sin(t * 0.3 + i) * 0.01;
      for (const child of track.sceneryGroup.children) {
        if (child.name.startsWith('animated-balloon-')) {
          child.position.y = (child.userData.baseY || 42) + Math.sin(t * 0.65 + (child.userData.phase || 0)) * 2.4;
          child.rotation.y = t * 0.12 + (child.userData.phase || 0);
        }
      }
      // Kinetic scrolling boost chevrons
      padTex.offset.y = -(t * 1.45) % 1;
      padMat.opacity = 0.8 + Math.sin(t * 8) * 0.16;
      if (auroraMesh) {
        auroraMesh.rotation.y = t * 0.03;
        (auroraMesh.material as THREE.MeshBasicMaterial).opacity = 0.18 + Math.sin(t * 0.9) * 0.07;
      }
      if (oceanMesh) {
        oceanMesh.position.y = -3.6 + Math.sin(t * 1.1) * 0.25;
      }
      if (weatherPoints) {
        const pos = weatherPoints.geometry.attributes.position as THREE.BufferAttribute;
        const fallSpeed = courseId === 'frosty' ? 0.12 : 0.03;
        for (let i = 0; i < pos.count; i++) {
          let y = pos.getY(i) - fallSpeed;
          if (y < 0.5) y = 42;
          pos.setY(i, y);
        }
        pos.needsUpdate = true;
      }
    },
  };
}

// Soft round shadow under each kart: grounds them even with real shadows off.
export function blobShadow(): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 4, 32, 32, 32);
  grad.addColorStop(0, 'rgba(0,0,0,0.55)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 3.4),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })
  );
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

export { toonGradient };
