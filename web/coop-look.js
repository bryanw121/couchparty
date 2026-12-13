// Lumen & Tide "golden hour" look: one polished coastal style.
// Everything is procedural (no textures or models to download) so the TV page stays fast.
// Exports builders for the sky/ocean backdrop, islands, props, heroes, enemies and the
// post-processing chain, plus a quality governor that sheds glow/shadows on slow TVs.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
// ?polish=1 previews the polish-pass prototype (lighting/grade, water, islands, set dressing) for before/after mocks
export const POLISH = typeof location !== 'undefined' && /[?&]polish=1/.test(location.search);

export const OCEAN_Y = -0.75;
export const FOG = POLISH ? { color: '#f4c9ae', near: 95, far: 340 } : { color: '#f2b9a0', near: 55, far: 230 };
const SUN_DIR = new THREE.Vector3(0.55, 0.16, -0.82).normalize();

// ---------- shared materials ----------
function ramp(stops) {
  const d = new Uint8Array(stops.length * 4);
  stops.forEach((v, i) => d.set([v, v, v, 255], i * 4));
  const t = new THREE.DataTexture(d, stops.length, 1);
  t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true;
  return t;
}
const toonRamp = ramp([95, 170, 235, 255]);
const matCache = new Map();
export function toon(c) {
  const k = 't' + c;
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshToonMaterial({ color: c, gradientMap: toonRamp }));
  return matCache.get(k);
}
export function std(c, r = 0.8, extra = {}) {
  const k = 's' + c + r + JSON.stringify(extra);
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshStandardMaterial({ color: c, roughness: r, ...extra }));
  return matCache.get(k);
}
export function glow(c, i = 2) { return new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: 0.3 }); }
const outlineMat = new THREE.MeshBasicMaterial({ color: '#2a1d36', side: THREE.BackSide });
function outlined(mesh, w = 0.05) {
  mesh.geometry.computeBoundingSphere();
  const o = new THREE.Mesh(mesh.geometry, outlineMat);
  o.scale.setScalar(1 + w / Math.max(0.15, mesh.geometry.boundingSphere.radius));
  o.userData.outline = true;
  mesh.add(o);
  return mesh;
}
export function shadowed(o, cast = true) {
  o.traverse((m) => { if (m.isMesh && !m.userData.outline && !m.material.transparent) { m.castShadow = cast; m.receiveShadow = true; } });
  return o;
}
function seeded(seed) { let s = seed % 2147483646 || 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function hashId(id) { let h = 7; for (const ch of String(id)) h = (h * 31 + ch.charCodeAt(0)) % 100000; return h + 1; }

// ---------- sky, ocean, horizon ----------
function makeSky() {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color('#3a5fae') }, mid: { value: new THREE.Color('#f0a6a0') }, hor: { value: new THREE.Color('#ffd9a0') }, sunDir: { value: SUN_DIR } },
    vertexShader: 'varying vec3 vP;\nvoid main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform vec3 top,mid,hor,sunDir; varying vec3 vP;
void main(){ float h = vP.y; vec3 c = mix(hor, mid, smoothstep(0.0,0.18,h)); c = mix(c, top, smoothstep(0.15,0.65,h));
  float s = max(dot(vP,sunDir),0.); c += vec3(1.,.75,.45)*pow(s,28.)*0.9 + vec3(1.,.9,.7)*pow(s,900.)*6.;
  c = mix(c, vec3(.42,.66,.86), smoothstep(0.0,-0.2,h)); gl_FragColor = vec4(c,1.); }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), m);
  sky.renderOrder = -10;
  return sky;
}

const MAX_ISLES = 12;
function makeOcean() {
  const isles = Array.from({ length: MAX_ISLES }, () => new THREE.Vector4(9999, 9999, 0, 0));
  const mat = new THREE.ShaderMaterial({
    fog: true, defines: POLISH ? { POLISH: 1 } : {},
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { t: { value: 0 }, sunDir: { value: new THREE.Vector3(0.55, 0.3, -0.82).normalize() }, isles: { value: isles } }]),
    vertexShader: `varying vec3 vW;
#include <fog_pars_vertex>
void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vec4 mvPosition = viewMatrix*w; gl_Position = projectionMatrix*mvPosition;
#include <fog_vertex>
}`,
    fragmentShader: `uniform float t; uniform vec3 sunDir; uniform vec4 isles[${MAX_ISLES}]; varying vec3 vW;
#include <fog_pars_fragment>
float h(vec2 p){ return sin(p.x*.35+t*1.1)*.5+sin(p.y*.42-t*.9)*.5+sin((p.x+p.y)*.9+t*1.7)*.25; }
void main(){
  float d = 1e3;
  for(int i=0;i<${MAX_ISLES};i++){ vec2 q = abs(vW.xz-isles[i].xy)-isles[i].zw+1.5; d = min(d, length(max(q,0.))+min(max(q.x,q.y),0.)-1.5); }
  d += sin(vW.x*1.3)*.25+sin(vW.z*1.7+vW.x*.4)*.25;
  vec3 deep = vec3(.008,.11,.22), shallow = vec3(.03,.48,.5);
  #ifdef POLISH
  deep = vec3(.0,.07,.2); shallow = vec3(.0,.55,.55);
  #endif
  vec3 c = mix(shallow, deep, smoothstep(0.,7.,d));
  float dist = length(cameraPosition.xz - vW.xz); float n = h(vW.xz)*smoothstep(70.,15.,dist); c += vec3(.01,.03,.04)*n;
  float foam = smoothstep(.35,.0,abs(d-0.15-0.2*sin(t*1.6+vW.x*.5)))*0.85 + smoothstep(.12,0.,abs(d-1.4-0.5*sin(t*1.2+vW.z*.7+vW.x*.3)))*.18*(.5+.5*sin(vW.x*1.7+vW.z*1.3));
  c = mix(c, vec3(1.,.97,.92), clamp(foam,0.,1.));
  vec3 V = normalize(cameraPosition - vW); vec3 N = normalize(vec3(-.08*n, 1., -.08*n));
  float spec = pow(max(dot(reflect(-sunDir,N),V),0.), 400.)*.5;
  float fres = pow(1.-max(dot(N,V),0.),4.);
  #ifdef POLISH
  vec3 V0 = normalize(cameraPosition - vW), N0 = vec3(0.,1.,0.);
  vec2 gq = vW.xz*1.3 + vec2(t*.15, -t*.1); vec2 gid = floor(gq); vec2 gf = fract(gq)-.5;
  float rnd = fract(sin(dot(gid, vec2(12.9898,78.233)))*43758.5453);
  float broad = pow(max(dot(reflect(-sunDir,N0),V0),0.), 6.);
  float gl = step(.9,rnd) * smoothstep(.09,.0,length(gf-(fract(rnd*7.)-.5)*.6)) * (.5+.5*sin(t*4.+rnd*60.)) * smoothstep(45.,8.,dist) * (.25+broad*2.);
  c = mix(c, vec3(1.,.72,.55), fres*.22) + vec3(1.,.9,.7)*(spec*2.2 + gl*.9);
  #else
  c = mix(c, vec3(1.,.62,.45), fres*.5) + vec3(1.,.85,.6)*spec*1.5;
  #endif
  gl_FragColor = vec4(c,1.);
#include <fog_fragment>
}`,
  });
  const geo = new THREE.PlaneGeometry(600, 600, 1, 1); geo.rotateX(-Math.PI / 2);
  const ocean = new THREE.Mesh(geo, mat);
  ocean.position.y = OCEAN_Y;
  ocean.userData.setIsles = (platforms) => {
    let k = 0;
    for (const pl of platforms) {
      if (k >= MAX_ISLES) break;
      if (pl.kind === 'light' || pl.kind === 'float' || pl.kind === 'bump' || pl.kind === 'cog' || pl.dark || pl.y > 1.2) continue;
      isles[k++].set(pl.x, pl.z, pl.w / 2 + 0.4, pl.d / 2 + 0.4);
    }
    for (; k < MAX_ISLES; k++) isles[k].set(9999, 9999, 0, 0);
  };
  return ocean;
}

// Low-poly rock cluster: a ring of boulders around (cx, cz) plus a few in the middle.
function rockCluster(rng, cx, cz, w, d, depth = 2.4, top = -0.55, ceil = Infinity) {
  const geos = [];
  const n = Math.min(60, Math.round((w + d) * 1.3));
  const base = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const edge = rng() < 0.75;
    const r = edge ? 0.45 + rng() * 0.45 : 0.9 + rng() * 1.1;
    const g = new THREE.DodecahedronGeometry(r, 0);
    let x = (rng() - 0.5) * w, z = (rng() - 0.5) * d;
    // edge rocks hug the front/back faces; the left/right ends stay tucked in so bridges stay clear
    if (edge) { if (rng() < 0.7) z = Math.sign(z || 1) * d / 2 * (0.95 + rng() * 0.12); else x = Math.sign(x || 1) * (w / 2 - r * 0.9); }
    const sy = 0.75 + rng() * 0.6;
    g.scale(1, sy, 1); g.rotateY(rng() * 6);
    const y = Math.min((edge ? top : top - 0.35) - rng() * depth * 0.35, ceil - r * sy);
    g.translate(cx + x, y, cz + z);
    base.setHSL(0.055 + rng() * 0.04, 0.24 + rng() * 0.08, 0.3 + rng() * 0.08);
    const cols = new Float32Array(g.attributes.position.count * 3);
    for (let k = 0; k < g.attributes.position.count; k++) {
      const shade = g.attributes.position.getY(k) > top - 0.35 ? 1.15 : 0.95;
      cols.set([base.r * shade, base.g * shade, base.b * shade], k * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    g.deleteAttribute('uv');
    geos.push(g.index ? g.toNonIndexed() : g);
  }
  const m = new THREE.Mesh(mergeGeometries(geos), std('#ffffff', 0.9, { flatShading: true, vertexColors: true }));
  m.castShadow = m.receiveShadow = true;
  return m;
}

// Rock hanging under a high ledge (inverted cone of boulders).
const HEADROOM = 2.6;
function hangingRock(rng, pl, others) {
  const geos = [];
  const bottom = pl.y - pl.h / 2 - 0.3;
  let maxDepth = 2.2;
  for (const o of others) {
    if (o === pl || o.kind === 'light') continue;
    if (Math.abs(o.x - pl.x) < (o.w + pl.w) / 2 + 1 && Math.abs(o.z - pl.z) < (o.d + pl.d) / 2 + 1) {
      const otop = o.y + o.h / 2;
      if (otop < bottom) maxDepth = Math.min(maxDepth, bottom - otop - HEADROOM);
    }
  }
  maxDepth = Math.max(0, maxDepth);
  const n = Math.round((pl.w + pl.d) * 1.1);
  for (let i = 0; i < n; i++) {
    const t = rng();
    const r = Math.min(0.6 + rng() * 0.6, 0.35 + maxDepth * 0.5);
    const g = new THREE.DodecahedronGeometry(r, 0);
    const shrink = 1 - t * 0.8;
    g.scale(1, Math.min(1, (0.25 + maxDepth) / (2 * r)), 1);
    g.translate((rng() - 0.5) * pl.w * shrink, -t * maxDepth * 0.7, (rng() - 0.5) * pl.d * shrink);
    g.deleteAttribute('uv');
    geos.push(g.index ? g.toNonIndexed() : g);
  }
  const m = new THREE.Mesh(mergeGeometries(geos), std('#a8968a', 0.9, { flatShading: true }));
  m.position.set(pl.x, pl.y - pl.h / 2 - 0.3, pl.z);
  m.castShadow = m.receiveShadow = true;
  return m;
}

function palm(rng, h = 3.4, lean = 0.2) {
  const g = new THREE.Group();
  const seg = 6; let px = 0, py = 0;
  for (let i = 0; i < seg; i++) {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.16 - i * 0.012, 0.2 - i * 0.012, h / seg + 0.05, 8), toon(i % 2 ? '#9c6b3f' : '#b07d4c'));
    px += lean * 0.18 * i; py += h / seg; s.position.set(px, py - h / seg / 2, 0); s.rotation.z = -lean * 0.3; g.add(s);
  }
  for (let i = 0; i < 7; i++) {
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.32, 2.1, 4, 1), toon(i % 2 ? '#3fae5a' : '#5cc96a'));
    leaf.scale.z = 0.25; leaf.geometry.translate(0, 1.05, 0); leaf.position.set(px, py, 0);
    leaf.rotation.set(0, i / 7 * Math.PI * 2 + rng(), 1.25 + (i % 2) * 0.25); g.add(leaf);
  }
  return shadowed(g);
}

function lantern(withLight) {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.6, 6), std('#3e3346')); pole.position.y = 0.8; g.add(pole);
  const l = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), glow('#ffcf6a', 3)); l.position.y = 1.7; g.add(l);
  if (withLight) { const pl = new THREE.PointLight('#ffb050', 5, 5, 2); pl.position.y = 1.7; g.add(pl); }
  return shadowed(g);
}

// Distant lighthouse landmark with a slow sweeping beam.
export function lighthouse(rng = seeded(7)) {
  const lh = new THREE.Group();
  lh.add(rockCluster(rng, 0, 0, 10, 10, 4, 0.2));
  for (let i = 0; i < 6; i++) {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(2.2 - i * 0.18, 2.4 - i * 0.18, 3, 20), toon(i % 2 ? '#f6f0e6' : '#e0504a'));
    s.position.y = 1.5 + i * 3; lh.add(s);
  }
  const gal = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.4, 20), std('#3e3346')); gal.position.y = 18.2; lh.add(gal);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(1.1, 16, 12), glow('#fff1b0', 4)); lamp.position.y = 19.5; lh.add(lamp);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.7, 2, 20), toon('#3e3346')); roof.position.y = 21.3; lh.add(roof);
  const pivot = new THREE.Group(); pivot.position.y = 19.5; lh.add(pivot);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(5, 40, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#fff0c0', transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  cone.geometry.translate(0, -20, 0); cone.rotation.z = Math.PI / 2 - 0.08; pivot.add(cone);
  lh.userData = { pivot, lamp, cone };
  return lh;
}

function cloud(rng, s) {
  const mat = new THREE.MeshLambertMaterial({ color: '#fff3ea', emissive: '#f7b89c', emissiveIntensity: 0.25, fog: false });
  const g = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), mat);
    b.position.set((i - 2.5) * 1.3, Math.sin(i) * 0.4, rng() * 0.6); b.scale.setScalar(1 + rng() * 0.9); g.add(b);
  }
  g.scale.setScalar(s);
  return g;
}

// Sky, ocean, far islands, lighthouse and the light rig. Call once.
const _UP = new THREE.Vector3(0, 1, 0);
export function buildBackdrop(scene) {
  const rng = seeded(11);
  const group = new THREE.Group();
  group.add(makeSky());
  const ocean = makeOcean(); group.add(ocean);
  const lh = lighthouse(rng); lh.position.set(-24, OCEAN_Y + 0.1, -96); lh.scale.setScalar(0.62); group.add(lh);
  for (const [x, z, s] of [[-45, -70, 1.6], [70, -80, 2], [-80, -40, 1.2], [8, -95, 1.4], [40, -60, 1.0]]) {
    const r = rockCluster(rng, 0, 0, 8, 8, 3, 0.2); r.position.set(x, OCEAN_Y, z); r.scale.setScalar(s); r.castShadow = false; group.add(r);
    const t = palm(rng, 5, 0.2); t.position.set(x + 2, OCEAN_Y + 0.6, z); t.scale.setScalar(s); group.add(t);
  }
  for (const [x, y, z, s] of [[-60, 38, -150, 4], [40, 48, -170, 5], [110, 30, -130, 3.5], [-120, 26, -120, 3]]) {
    const c = cloud(rng, s); c.position.set(x, y, z); group.add(c);
  }
  // near-field sea life that travels with the action, so open water never reads as an empty blue sheet:
  // whitecaps that swell and fade on a wrapping grid, and a few gulls wheeling overhead
  const CAPS = 70, CAP_R = 34;
  let capTex = null;
  if (typeof document !== 'undefined') {
    // soft, broken foam blob (not a hard white disc)
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
    for (let i = 0; i < 14; i++) {
      const px = 32 + (Math.random() - 0.5) * 30, py = 32 + (Math.random() - 0.5) * 12, r = 5 + Math.random() * 9;
      const gr = x.createRadialGradient(px, py, 0, px, py, r); gr.addColorStop(0, 'rgba(255,255,255,0.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
    }
    capTex = new THREE.CanvasTexture(c);
  }
  const capMesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ color: '#eaf9ff', map: capTex, transparent: true, opacity: POLISH ? 0.16 : 0.38, depthWrite: false, fog: true }), CAPS);
  capMesh.frustumCulled = false; capMesh.renderOrder = 1;
  const caps = Array.from({ length: CAPS }, () => ({ x: rng() * CAP_R * 2, z: rng() * CAP_R * 2, ph: rng(), sp: 0.12 + rng() * 0.1, w: 0.35 + rng() * 0.6, a: (rng() - 0.5) * 0.5 }));
  group.add(capMesh);
  const gullM = new THREE.MeshToonMaterial({ color: '#dfe6ee', side: THREE.DoubleSide });
  const gulls = Array.from({ length: 5 }, (_, i) => {
    const g = new THREE.Group();
    const wing = new THREE.BufferGeometry(); wing.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.18, 0, 0, -0.18, 1.1, 0.05, 0], 3)); wing.computeVertexNormals();
    const L = new THREE.Mesh(wing, gullM), R = new THREE.Mesh(wing, gullM); R.scale.x = -1;
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.35, 3, 6), gullM); body.rotation.x = Math.PI / 2;
    g.add(L, R, body); g.scale.setScalar(0.6); g.userData = { L, R, r: 12 + rng() * 12, h: 11 + rng() * 6, sp: (0.08 + rng() * 0.06) * (i % 2 ? 1 : -1), ph: rng() * 6.28 };
    group.add(g); return g;
  });
  const near = { x: 0, z: 0 }, _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _sc = new THREE.Vector3(), _p = new THREE.Vector3(), _flat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
  scene.add(group);

  scene.background = null;
  scene.fog = new THREE.Fog(FOG.color, FOG.near, FOG.far);
  const hemi = new THREE.HemisphereLight('#ffe9cf', POLISH ? '#2c6688' : '#3a7fa0', POLISH ? 0.62 : 0.9);
  const sun = new THREE.DirectionalLight(POLISH ? '#ffd49a' : '#ffd7a0', POLISH ? 3.9 : 3.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 16, bottom: -16, near: 1, far: 90 });
  const fill = new THREE.DirectionalLight('#8ec8ff', 1.1); fill.position.set(26, 10, -18);
  scene.add(hemi, sun, sun.target, fill);

  return {
    ocean, sun, group, sky: group.children[0],
    setIsles: ocean.userData.setIsles,
    // Keep the shadow box centred on the action.
    follow(x, z) { sun.target.position.set(x, 0, z); sun.position.set(x - 16, 26, z + 18); near.x = x; near.z = z; },
    update(t) {
      ocean.material.uniforms.t.value = t; lh.userData.pivot.rotation.y = t * 0.35;
      const S = CAP_R * 2;
      caps.forEach((c, i) => {
        // wrap each cap into a square around the action; it swells then fades as its phase runs
        const px = near.x + (((c.x - near.x) % S) + S) % S - CAP_R, pz = near.z + (((c.z - near.z) % S) + S) % S - CAP_R;
        const k = (t * c.sp + c.ph) % 1, sz = Math.sin(k * Math.PI) * c.w;
        _p.set(px + k * 0.8, OCEAN_Y + 0.04, pz); _sc.set(sz * 1.6, sz * 0.7, 1);
        _q.setFromAxisAngle(_UP, c.a).multiply(_flat);
        capMesh.setMatrixAt(i, _m4.compose(_p, _q, _sc));
      });
      capMesh.instanceMatrix.needsUpdate = true;
      gulls.forEach((g) => {
        const u = g.userData, a = u.ph + t * u.sp * 6;
        g.position.set(near.x + Math.cos(a) * u.r, u.h + Math.sin(t * 0.7 + u.ph) * 0.6, near.z - 6 + Math.sin(a) * u.r * 0.6);
        g.rotation.y = -a + (u.sp > 0 ? 0 : Math.PI); g.rotation.z = (u.sp > 0 ? -1 : 1) * 0.25;
        const f = Math.sin(t * 7 + u.ph) * 0.5; u.L.rotation.z = f; u.R.rotation.z = -f;
      });
    },
  };
}

// ---------- islands ----------
const PLANK_COLS = ['#c78a4e', '#b87a42', '#d49a5a'];

// engraved brass: brushed gold with faint gear rings and panel seams (one canvas, reused per size)
const _brassCache = new Map();
function brassMat(w, d) {
  const key = Math.round(w) + 'x' + Math.round(d);
  if (_brassCache.has(key)) return _brassCache.get(key);
  if (!_brassCache.has('tex') && typeof document !== 'undefined') {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    const gr = x.createLinearGradient(0, 0, 256, 256); gr.addColorStop(0, '#d9a548'); gr.addColorStop(0.5, '#c8913a'); gr.addColorStop(1, '#d6a04a');
    x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) { x.strokeStyle = `rgba(${Math.random() < 0.5 ? '255,230,170' : '120,70,20'},${0.04 + Math.random() * 0.05})`; const y = Math.random() * 256; x.beginPath(); x.moveTo(0, y); x.lineTo(256, y + (Math.random() - 0.5) * 4); x.stroke(); }
    x.strokeStyle = 'rgba(110,64,20,0.35)'; x.lineWidth = 3; x.strokeRect(1.5, 1.5, 253, 253);
    x.strokeStyle = 'rgba(110,64,20,0.22)'; x.lineWidth = 2;
    for (const r of [34, 58, 62]) { x.beginPath(); x.arc(128, 128, r, 0, Math.PI * 2); x.stroke(); }
    for (let t = 0; t < 12; t++) { const a = t / 12 * Math.PI * 2; x.beginPath(); x.moveTo(128 + Math.cos(a) * 62, 128 + Math.sin(a) * 62); x.lineTo(128 + Math.cos(a) * 74, 128 + Math.sin(a) * 74); x.stroke(); }
    x.fillStyle = 'rgba(110,64,20,0.3)'; for (const [px, py] of [[14, 14], [242, 14], [14, 242], [242, 242]]) { x.beginPath(); x.arc(px, py, 5, 0, 7); x.fill(); }
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = 4;
    _brassCache.set('tex', tex);
  }
  const base = _brassCache.get('tex');
  let map = null;
  if (base) { map = base.clone(); map.needsUpdate = true; map.repeat.set(Math.max(1, Math.round(w / 3)), Math.max(1, Math.round(d / 3))); }
  const m = new THREE.MeshStandardMaterial({ color: map ? '#ffffff' : '#c99438', roughness: 0.45, metalness: 0.35, map });
  _brassCache.set(key, m);
  return m;
}

// ---------- polish-pass prototype materials and set dressing ----------
let _grass = null;
function grassMat() {
  if (_grass) return _grass;
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  x.fillStyle = '#74c35a'; x.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(${Math.random() < 0.5 ? '40,120,40' : '190,240,140'},${0.12 + Math.random() * 0.15})`; x.fillRect(Math.random() * 128, Math.random() * 128, 2, 5); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 4);
  return (_grass = new THREE.MeshToonMaterial({ color: '#ffffff', map: t, gradientMap: toonRamp }));
}
const _stone = new Map();
function stoneMat(w, d, seed) {
  const key = Math.round(w) + 'x' + Math.round(d) + ':' + (seed % 4);
  if (_stone.has(key)) return _stone.get(key);
  const r = seeded(seed), S = 512, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d');
  x.fillStyle = '#c9b79c'; x.fillRect(0, 0, S, S);
  // irregular flagstones: jittered cells, each its own tint, with soft dark joints and worn light edges
  const n = Math.max(3, Math.round(w / 1.7)), m = Math.max(2, Math.round(d / 1.7)), cw = S / n, ch = S / m;
  const P = [];
  for (let i = 0; i <= n; i++) { P[i] = []; for (let j = 0; j <= m; j++) P[i][j] = [i * cw + (i && i < n ? (r() - 0.5) * cw * 0.45 : 0), j * ch + (j && j < m ? (r() - 0.5) * ch * 0.45 : 0)]; }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
    const q = [P[i][j], P[i + 1][j], P[i + 1][j + 1], P[i][j + 1]];
    const tone = 185 + r() * 35;
    x.fillStyle = `rgb(${tone + 12},${tone},${tone - 22})`; x.strokeStyle = 'rgba(95,75,60,0.4)'; x.lineWidth = Math.max(2, 3.5 * 14 / Math.max(n, m));
    x.beginPath(); q.forEach(([a, b], k) => (k ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fill(); x.stroke();
    x.strokeStyle = 'rgba(255,245,225,0.35)'; x.lineWidth = 2; x.stroke();
  }
  for (let i = 0; i < 2500; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '255,250,235' : '90,70,50'},${0.05 + r() * 0.07})`; const s2 = 1 + r() * 3; x.fillRect(r() * S, r() * S, s2, s2); }
  for (let i = 0; i < 9; i++) { x.fillStyle = `rgba(110,170,80,${0.18 + r() * 0.2})`; x.beginPath(); x.ellipse(r() * S, r() * S, 6 + r() * 16, 4 + r() * 8, r() * 3, 0, 7); x.fill(); } // moss
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const mat = new THREE.MeshStandardMaterial({ map: t, roughness: 0.92 }); _stone.set(key, mat); return mat;
}
function dressRim(g, rng, pl, top, low) {
  // small things that make a place feel lived-in: pebbles, shells, starfish on the rim, rope + buoy on wood
  const pebbleG = new THREE.DodecahedronGeometry(0.16, 0), shellM = toon('#ffd9c7'), starM = toon('#ff8a5c');
  const count = Math.min(14, Math.round((pl.w + pl.d) * 0.5));
  for (let i = 0; i < count; i++) {
    const side = rng() < 0.5 ? -1 : 1, along = rng() < 0.6;
    const x = along ? pl.x + (rng() - 0.5) * (pl.w - 0.4) : pl.x + side * (pl.w / 2 + 0.2);
    const z = along ? pl.z + side * (pl.d / 2 + 0.2) : pl.z + (rng() - 0.5) * (pl.d - 0.4);
    const k = rng();
    let o;
    if (k < 0.5) { o = new THREE.Mesh(pebbleG, std(rng() < 0.5 ? '#a8998a' : '#8e8174', 0.9, { flatShading: true })); o.scale.set(1 + rng(), 0.6 + rng() * 0.5, 1 + rng() * 0.6); }
    else if (k < 0.8) { o = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.2, 7, 1, true), shellM); o.rotation.x = Math.PI / 2 - 0.4; }
    else { o = new THREE.Group(); for (let a = 0; a < 5; a++) { const arm = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.24, 4), starM); arm.rotation.z = Math.PI / 2; arm.rotation.y = a / 5 * Math.PI * 2; arm.position.set(Math.cos(a / 5 * Math.PI * 2) * 0.1, 0, -Math.sin(a / 5 * Math.PI * 2) * 0.1); o.add(arm); } }
    o.position.set(x, top + 0.04, z); o.rotation.y = rng() * 6; g.add(o);
  }
  if (low) {
    // wet sand band + a scatter of boulders where the island meets the sea
    const band = new THREE.Mesh(new RoundedBoxGeometry(pl.w + 1.6, 0.3, pl.d + 1.6, 2, 0.14), std('#d8c49c', 0.95));
    band.position.set(pl.x, OCEAN_Y + 0.05, pl.z); g.add(band);
  }
}

export function buildPlatform(pl, all = []) {
  if (pl.kind === 'float') return buildFloatCrate(pl);
  if (pl.kind === 'bump') return buildWaterMound(pl);
  if (pl.kind === 'cog') return buildCogStep(pl);
  if (pl.dark) return buildDarkStep(pl);
  const rng = seeded(hashId(pl.id));
  const g = new THREE.Group();
  const top = pl.y + pl.h / 2;
  const low = pl.y < 1.2;
  if (pl.kind === 'light') {
    const n = Math.max(3, Math.floor(pl.w / 0.8));
    const m = new THREE.MeshStandardMaterial({ color: '#ffe7a0', emissive: '#ffb84a', emissiveIntensity: 0.4, transparent: true, opacity: 0.85, roughness: 0.2 });
    for (let i = 0; i < n; i++) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(pl.w / n - 0.1, 0.14, pl.d - 0.6), m);
      p.position.set(pl.x - pl.w / 2 + (i + 0.5) * pl.w / n, top - 0.07, pl.z); p.userData.y0 = top - 0.07; g.add(p);
    }
    g.userData.planks = g.children.slice();
    return g;
  }
  if (low) g.add(rockCluster(rng, pl.x, pl.z, pl.w, pl.d, 2.4, Math.min(top - 0.75, OCEAN_Y + 0.15), top - 0.3));
  else g.add(hangingRock(rng, pl, all));
  // grass lip under the walking surface
  const lip = new THREE.Mesh(POLISH ? new RoundedBoxGeometry(pl.w + 0.6, 0.42, pl.d + 0.6, 3, 0.18) : new THREE.BoxGeometry(pl.w + 0.5, 0.35, pl.d + 0.5), POLISH ? grassMat() : toon('#7cc865'));
  lip.position.set(pl.x, top - 0.25, pl.z); g.add(lip);
  if (low) {
    // fill between the lip and the water so the island never looks hollow
    const body = new THREE.Mesh(new THREE.BoxGeometry(pl.w + 0.2, Math.max(0.1, top - 0.4 - OCEAN_Y), pl.d + 0.2), std('#9a8476', 0.9));
    body.position.set(pl.x, (top - 0.4 + OCEAN_Y) / 2, pl.z); g.add(body);
  }
  if (pl.kind === 'wood') {
    const n = Math.max(2, Math.floor(pl.w / 0.62));
    for (let i = 0; i < n; i++) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(pl.w / n - 0.06, 0.16, pl.d - 0.3), std(PLANK_COLS[i % 3], 0.7));
      p.position.set(pl.x - pl.w / 2 + (i + 0.5) * (pl.w / n), top - 0.08 + (rng() - 0.5) * 0.02, pl.z); g.add(p);
    }
    for (const sz of [-1, 1]) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(pl.w, 0.22, 0.26), std('#8a5a33'));
      beam.position.set(pl.x, top - 0.1, pl.z + sz * (pl.d / 2 - 0.1)); g.add(beam);
    }
    // short mooring posts along the back edge only (never in the camera's way)
    const posts = Math.floor(pl.w / 2.4);
    for (let i = 0; i <= posts; i++) {
      const x = pl.x - pl.w / 2 + 0.2 + i * (pl.w - 0.4) / Math.max(1, posts);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.8, 8), std('#7a4c2b', 0.85));
      post.position.set(x, top + 0.1, pl.z - pl.d / 2 - 0.22); g.add(post);
    }
  } else if (pl.kind === 'metal') {
    // clockwork deck: engraved brass in a dark bronze frame, rivets, and inset cogs that turn
    const plate = new THREE.Mesh(new THREE.BoxGeometry(pl.w - 0.5, 0.2, pl.d - 0.5), brassMat(pl.w - 0.5, pl.d - 0.5));
    plate.position.set(pl.x, top - 0.1, pl.z); g.add(plate);
    const frameM = std('#6e4a26', 0.55, { metalness: 0.45 });
    for (const sz of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(pl.w, 0.26, 0.3), frameM); b.position.set(pl.x, top - 0.12, pl.z + sz * (pl.d / 2 - 0.15)); g.add(b); }
    for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.26, pl.d - 0.6), frameM); b.position.set(pl.x + sx * (pl.w / 2 - 0.15), top - 0.12, pl.z); g.add(b); }
    const rivM = std('#d9b35a', 0.35, { metalness: 0.6 }), rivG = new THREE.SphereGeometry(0.08, 8, 6);
    const per = Math.max(2, Math.round(pl.w / 1.4));
    for (let i = 0; i <= per; i++) for (const sz of [-1, 1]) {
      const r = new THREE.Mesh(rivG, rivM); r.position.set(pl.x - pl.w / 2 + 0.15 + i * (pl.w - 0.3) / per, top + 0.02, pl.z + sz * (pl.d / 2 - 0.15)); g.add(r);
    }
    // a couple of slow inset cogs (flush with the deck, purely decorative)
    const spins = [];
    const nCog = Math.min(3, Math.floor((pl.w * pl.d) / 40));
    for (let i = 0; i < nCog; i++) {
      const R = 0.7 + rng() * 0.5;
      const cog = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.06, 14), std('#b8862f', 0.4, { metalness: 0.55 }));
      cog.position.set(pl.x + (rng() - 0.5) * (pl.w - 3), top + 0.005, pl.z + (rng() - 0.5) * (pl.d - 3));
      for (let t = 0; t < 10; t++) { const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.22), cog.material); const a = t / 10 * Math.PI * 2; tooth.position.set(Math.cos(a) * (R + 0.08), 0, Math.sin(a) * (R + 0.08)); tooth.rotation.y = -a; cog.add(tooth); }
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.3, R * 0.3, 0.09, 10), frameM); cog.add(hub);
      cog.userData.spin = (i % 2 ? -1 : 1) * 0.25; g.add(cog); spins.push(cog);
    }
    g.userData.spins = spins;
  } else if (POLISH) {
    // stone: one carved, worn slab (irregular flagstones painted in), no tile grid
    const slab = new THREE.Mesh(new RoundedBoxGeometry(pl.w - 0.1, 0.22, pl.d - 0.1, 2, 0.08), stoneMat(pl.w, pl.d, hashId(pl.id)));
    slab.position.set(pl.x, top - 0.1, pl.z); g.add(slab);
  } else {
    // stone: chunky flagstones in a loose grid
    const cols = Math.max(1, Math.round(pl.w / 1.6)), rows = Math.max(1, Math.round(pl.d / 1.6));
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(pl.w / cols - 0.08, 0.18, pl.d / rows - 0.08), std(rng() < 0.5 ? '#cbbca8' : '#bfae98', 0.85));
      s.position.set(pl.x - pl.w / 2 + (i + 0.5) * pl.w / cols, top - 0.09 + rng() * 0.02, pl.z - pl.d / 2 + (j + 0.5) * pl.d / rows); g.add(s);
    }
  }
  if (POLISH) dressRim(g, rng, pl, top, low);
  // grass tufts and flowers around the rim
  for (let i = 0; i < Math.min(40, pl.w * 2); i++) {
    const side = rng() < 0.5 ? -1 : 1, along = rng() < 0.5;
    const x = along ? pl.x + (rng() - 0.5) * pl.w : pl.x + side * (pl.w / 2 + 0.1);
    const z = along ? pl.z + side * (pl.d / 2 + 0.12) : pl.z + (rng() - 0.5) * pl.d;
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.45, 5), toon(rng() < 0.5 ? '#6cbf55' : '#8fd66e'));
    tuft.position.set(x, top + 0.05, z); tuft.rotation.z = (rng() - 0.5) * 0.6; g.add(tuft);
    if (rng() < 0.3) {
      const f = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 4), toon(['#ff8fb1', '#fff27a', '#ffffff'][i % 3]));
      f.position.set(x + 0.1, top + 0.2, z); g.add(f);
    }
  }
  // Set dressing sits on little rocky knolls just behind the back edge, never on the walkable deck
  // (props have no collision in the sim, so anything on the deck would be walked through).
  if (low && pl.w >= 6 && pl.d >= 6) {
    const kz = pl.z - pl.d / 2 - 0.85;
    const clear = (x) => !all.some((o) => o !== pl && Math.abs(o.x - x) < o.w / 2 + 0.9 && Math.abs(o.z - kz) < o.d / 2 + 0.9);
    const spots = [[pl.x - pl.w / 2 + 0.8, 'palm'], [pl.x + pl.w / 2 - 0.8, 'lantern']];
    for (const [x, kind] of spots) {
      if (!clear(x)) continue;
      const knoll = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.0, top - OCEAN_Y + 0.1, 8), std('#8f7464', 0.9, { flatShading: true }));
      knoll.position.set(x, (top + OCEAN_Y) / 2 - 0.1, kz); g.add(knoll);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.25, 8), toon('#7cc865')); cap.position.set(x, top - 0.1, kz); g.add(cap);
      const prop = kind === 'palm' ? palm(rng, 2.8 + rng() * 1.0, (rng() - 0.5) * 0.6) : lantern(true);
      prop.position.set(x, top, kz); g.add(prop);
    }
  }
  return shadowed(g);
}

export function buildGear(gear) {
  const g = new THREE.Group();
  g.position.set(gear.x, gear.y, gear.z);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(gear.r, gear.r, 0.35, 24), std('#e0aa48', 0.45, { metalness: 0.3 })); g.add(disc);
  const teeth = 12;
  for (let i = 0; i < teeth; i++) {
    const t = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.33, 0.45), std('#c99438', 0.45, { metalness: 0.3 }));
    const a = i / teeth * Math.PI * 2; t.position.set(Math.cos(a) * (gear.r + 0.15), 0, Math.sin(a) * (gear.r + 0.15)); t.rotation.y = -a; g.add(t);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.45, 12), std('#7a4c2b')); g.add(hub);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, Math.max(0.2, gear.y - OCEAN_Y + 0.5), 8), std('#6b5a4a'));
  shaft.position.y = -(gear.y - OCEAN_Y) / 2; g.add(shaft);
  return shadowed(g);
}

// ---------- characters ----------
function eye(x, y, z, s = 1) {
  const g = new THREE.Group();
  const w = new THREE.Mesh(new THREE.SphereGeometry(0.11 * s, 12, 10), new THREE.MeshBasicMaterial({ color: '#ffffff' })); w.scale.set(0.85, 1.15, 0.6); g.add(w);
  const p = new THREE.Mesh(new THREE.SphereGeometry(0.075 * s, 10, 8), new THREE.MeshBasicMaterial({ color: '#1d1530' })); p.position.set(0, -0.01, 0.045 * s); p.scale.set(0.8, 1.1, 0.5); g.add(p);
  const h = new THREE.Mesh(new THREE.SphereGeometry(0.025 * s, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' })); h.position.set(0.025 * s, 0.04 * s, 0.08 * s); g.add(h);
  g.position.set(x, y, z);
  return g;
}
// small smile; scale.y opens it into an 'o' for shouts and effort
function makeMouth(x, y, z) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), new THREE.MeshBasicMaterial({ color: '#5a1f2e' }));
  m.scale.set(1.3, 0.35, 0.4); m.position.set(x, y, z); return m;
}
function cheeks(head, y, z, c) {
  const m = new THREE.MeshBasicMaterial({ color: c });
  for (const s of [-1, 1]) { const ch = new THREE.Mesh(new THREE.CircleGeometry(0.06, 12), m); ch.position.set(s * 0.25, y, z); ch.rotation.y = s * 0.5; head.add(ch); }
}

// Lumen: warm sun-sprite with a crown of rays, red scarf and a lantern staff.
export function makeLumen() {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const torso = outlined(new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 16), toon('#ffb83a'))); torso.scale.set(1, 1.05, 0.95); torso.position.y = 0.55; body.add(torso);
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), toon('#fff0c8')); belly.scale.set(1, 1, 0.5); belly.position.set(0, 0.48, 0.24); body.add(belly);
  const head = outlined(new THREE.Mesh(new THREE.SphereGeometry(0.44, 24, 18), toon('#ffe7b0'))); head.position.y = 1.22; body.add(head);
  const eyes = [eye(-0.15, 0.04, 0.37), eye(0.15, 0.04, 0.37)]; head.add(...eyes);
  cheeks(head, -0.1, 0.37, '#ff9a7a');
  const mouth = makeMouth(0, -0.15, 0.405); head.add(mouth);
  const crown = new THREE.Group(); crown.position.y = 1.62; body.add(crown);
  const rayMat = glow('#ffcf3a', 1.6);
  for (let i = 0; i < 7; i++) {
    const r = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.32, 6), rayMat);
    const a = (i - 3) * 0.33; r.position.set(Math.sin(a) * 0.3, Math.cos(a) * 0.1 + 0.08 - 0.1, -0.05); r.rotation.z = -a; crown.add(r);
  }
  const scarf = outlined(new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.08, 8, 20), toon('#e8442f'))); scarf.rotation.x = Math.PI / 2; scarf.position.y = 0.86; body.add(scarf);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.42, 0.06), toon('#e8442f')); tail.position.set(0.18, 0.68, -0.34); tail.rotation.set(0.5, 0, -0.3); body.add(tail);
  const arms = [];
  for (const s of [-1, 1]) {
    // arm hangs from a shoulder pivot so it can swing while walking
    const pv = new THREE.Group(); pv.position.set(s * 0.36, 0.74, 0.05); pv.rotation.z = pv.userData.z0 = s * 0.6; body.add(pv);
    const a = outlined(new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.28, 4, 8), toon('#ffb83a'))); a.position.y = -0.17; pv.add(a); arms.push(pv);
  }
  const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.1, 6), std('#6b4a2e')); staff.position.set(0.58, 0.75, 0.18); staff.rotation.z = -0.25; body.add(staff);
  const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.17, 1), glow('#fff0a0', 2.5)); orb.position.set(0.72, 1.32, 0.18); body.add(orb);
  const feet = [];
  for (const s of [-1, 1]) { const f = outlined(new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), toon('#8a4a24'))); f.scale.set(1, 0.6, 1.3); f.position.set(s * 0.18, 0.08, 0.05); f.userData.base = f.position.clone(); body.add(f); feet.push(f); }
  g.userData = { body, orb, crown, head, arms, feet, eyes, mouth, staff, color: '#ffc94a' };
  return shadowed(g);
}

// Tide: sea-sprite in a bell-shaped hood with a wave curl, carrying a hand bell.
export function makeTide() {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const pts = [];
  for (let i = 0; i <= 12; i++) { const t = i / 12; pts.push(new THREE.Vector2(0.5 * Math.pow(1 - t, 0.55) * (1 + 0.15 * Math.sin(t * 3)) + 0.02, t * 1.2)); }
  const cloak = outlined(new THREE.Mesh(new THREE.LatheGeometry(pts, 24), toon('#2fb6d6')), 0.04); cloak.position.y = 0.05; body.add(cloak);
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.06, 8, 24), toon('#e6fbff')); hem.rotation.x = Math.PI / 2; hem.position.y = 0.1; body.add(hem);
  const head = outlined(new THREE.Mesh(new THREE.SphereGeometry(0.4, 24, 18), toon('#d8f6ff'))); head.position.y = 1.18; body.add(head);
  const eyes = [eye(-0.14, 0.02, 0.34), eye(0.14, 0.02, 0.34)]; head.add(...eyes);
  cheeks(head, -0.11, 0.33, '#ff9fb4');
  const mouth = makeMouth(0, -0.15, 0.36); head.add(mouth);
  const hood = outlined(new THREE.Mesh(new THREE.SphereGeometry(0.47, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.62), toon('#1f93c0')), 0.04); hood.position.y = 1.2; hood.rotation.x = -0.35; body.add(hood);
  const curl = outlined(new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.07, 8, 16, Math.PI * 1.5), toon('#e6fbff'))); curl.position.set(0, 1.72, -0.12); curl.rotation.set(0, Math.PI / 2, 0.6); body.add(curl);
  const arms = [];
  for (const s of [-1, 1]) {
    const pv = new THREE.Group(); pv.position.set(s * 0.33, 0.74, 0.08); pv.rotation.z = pv.userData.z0 = s * 0.7; body.add(pv);
    const a = outlined(new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.26, 4, 8), toon('#2fb6d6'))); a.position.y = -0.16; pv.add(a); arms.push(pv);
  }
  // little feet peeking out under the cloak hem
  const feet = [];
  for (const s of [-1, 1]) { const f = outlined(new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), toon('#1d6f8f'))); f.scale.set(1, 0.6, 1.3); f.position.set(s * 0.17, 0.07, 0.12); f.userData.base = f.position.clone(); body.add(f); feet.push(f); }
  const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.2, 0.26, 14), new THREE.MeshStandardMaterial({ color: '#ffd25a', roughness: 0.35, metalness: 0.3, emissive: '#5fe6ff', emissiveIntensity: 0.4 }));
  bell.position.set(-0.64, 0.48, 0.22); body.add(bell);
  const shell = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.22, 8), toon('#ff9fb4')); shell.position.set(0.2, 1.45, 0.3); shell.rotation.z = -0.6; body.add(shell);
  g.userData = { body, bell, head, arms, feet, cloak, eyes, mouth, color: '#5fe6ff' };
  return shadowed(g);
}

// Clockwork hermit crab. Shell colour says who can hit it (gold = Lumen, teal = Tide).
export function buildEnemy(enemy) {
  const g = new THREE.Group();
  const inner = new THREE.Group(); inner.rotation.y = Math.PI / 2; g.add(inner); // model faces +z; sim faces +x
  const shellCol = enemy.shield === 'tide' ? '#2fb6d6' : '#f0a030';
  const shell = outlined(new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon(shellCol))); shell.scale.y = 0.8; shell.position.y = 0.35; inner.add(shell);
  const belly = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.45, 0.2, 16), toon('#e8603a')); belly.position.y = 0.3; inner.add(belly);
  const key = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.04, 6, 12), std('#e2b04a', 0.4, { metalness: 0.3 })); key.position.set(0, 0.85, -0.1); inner.add(key);
  for (const s of [-1, 1]) { const claw = outlined(new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), toon('#ff7a4a'))); claw.scale.set(1, 0.7, 1.3); claw.position.set(s * 0.6, 0.35, 0.35); inner.add(claw); }
  inner.add(eye(-0.16, 0.6, 0.38, 1.1), eye(0.16, 0.6, 0.38, 1.1));
  for (let i = 0; i < 6; i++) {
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.45, 4), std('#5a3a3a'));
    const s = i < 3 ? -1 : 1; l.position.set(s * 0.45, 0.15, -0.2 + (i % 3) * 0.2); l.rotation.z = s * 0.9; inner.add(l);
  }
  g.scale.setScalar(1.15);
  g.userData.spinPart = key;
  return shadowed(g);
}

// Glowing ring under each hero so you can always find yourself.
export function heroRing(color) {
  const m = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.72, 32), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.75, depthWrite: false }));
  m.rotation.x = -Math.PI / 2;
  return m;
}

// ---------- post-processing + quality governor ----------
const PolishGrade = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv;\nvoid main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
void main(){ vec4 c = texture2D(tDiffuse,vUv); vec3 x = c.rgb;
  float l = dot(x, vec3(.299,.587,.114));
  x = mix(vec3(l), x, 1.16);                                   // a touch more colour
  x = mix(x, x*x*(3.-2.*x), .32);                              // gentle S-curve: deeper shadows, brighter mids
  x += (1.-l)*vec3(-.012,.0,.018) + l*vec3(.02,.008,-.012);    // cool shadows, warm highlights
  float v = smoothstep(1.05, .3, length(vUv-.5)*1.3); x *= mix(.7,1.,v);
  gl_FragColor = vec4(clamp(x,0.,1.), c.a); }`,
};
const GradeShader = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv;\nvoid main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
void main(){ vec4 c = texture2D(tDiffuse,vUv);
  float v = smoothstep(1.05, .35, length(vUv-.5)*1.25); c.rgb *= mix(.74,1.,v);
  c.rgb *= vec3(1.025,1.0,.975); gl_FragColor = c; }`,
};

// level 2 = glow + shadows, 1 = shadows only, 0 = neither. Steps down when the TV can't hold ~45 fps.
export function createLook(renderer, scene, camera, { quality } = {}) {
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = POLISH ? 1.0 : 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(640, 360), 0.4, 0.45, 1.0);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  composer.addPass(new ShaderPass(POLISH ? PolishGrade : GradeShader));
  let level = quality === 'low' ? 0 : quality === 'med' ? 1 : 2;
  const locked = !!quality;
  let frames = 0, slow = 0, windowStart = 0;
  const apply = () => { renderer.shadowMap.enabled = level >= 1; scene.traverse((o) => { if (o.material && o.isMesh) o.material.needsUpdate = true; }); };
  if (level < 2) apply();
  return {
    get level() { return level; },
    setSize(w, h) { composer.setSize(w, h); bloom.resolution.set(Math.max(1, w / 2), Math.max(1, h / 2)); },
    render(dt, now) {
      if (!locked && level > 0) {
        if (!windowStart) windowStart = now;
        frames++; if (dt > 1 / 45) slow++;
        if (now - windowStart > 3000) {
          if (frames > 30 && slow / frames > 0.5) { level--; apply(); }
          frames = 0; slow = 0; windowStart = now;
        }
      }
      if (level >= 2) composer.render(dt);
      else renderer.render(scene, camera);
    },
  };
}

// Tempest-9: a chunky clockwork storm automaton with a glowing pink core and a storm-cloud crown.
export function makeBoss() {
  const g = new THREE.Group();
  const bodyCol = '#55638a', trim = '#e2b04a';
  const base = outlined(new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.45, 0.7, 20), toon('#3e4868')), 0.06); base.position.y = 0.35; g.add(base);
  const body = outlined(new THREE.Mesh(new THREE.SphereGeometry(1.15, 24, 18), toon(bodyCol)), 0.06); body.scale.set(1, 0.95, 0.9); body.position.y = 1.35; g.add(body);
  const belt = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.12, 8, 28), toon(trim)); belt.rotation.x = Math.PI / 2; belt.position.y = 1.1; g.add(belt);
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.62, 18, 14), toon('#2a2f48')); face.scale.set(1.2, 0.7, 0.5); face.position.set(0, 1.55, 0.78); g.add(face);
  const eyeMat = glow('#ff4da6', 3);
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 8), eyeMat); e.scale.set(1.3, 0.7, 0.6); e.position.set(s * 0.28, 1.6, 1.02); g.add(e); }
  for (const s of [-1, 1]) {
    const arm = outlined(new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.8, 6, 10), toon(bodyCol)), 0.05); arm.position.set(s * 1.35, 1.15, 0.15); arm.rotation.z = s * 0.5; g.add(arm);
    const fist = outlined(new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), toon(trim)), 0.05); fist.position.set(s * 1.7, 0.6, 0.35); g.add(fist);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.2, 6), std('#c9c2b0', 0.5)); rod.position.set(s * 0.75, 2.5, -0.2); rod.rotation.z = -s * 0.35; g.add(rod);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), glow('#a8f6ff', 3)); tip.position.set(s * 0.97, 3.05, -0.2); g.add(tip);
  }
  const gear = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.16, 6, 14), toon(trim)); gear.position.set(0, 1.5, -1.05); g.add(gear);
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 14), glow('#ff4da6', 3.5)); core.position.set(0, 2.25, 0); g.add(core);
  const cloudMat = toon('#c8cfe6');
  for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; const c = new THREE.Mesh(new THREE.SphereGeometry(0.38 + (i % 2) * 0.12, 10, 8), cloudMat); c.position.set(Math.cos(a) * 0.75, 2.55 + (i % 2) * 0.12, Math.sin(a) * 0.6); g.add(c); }
  g.userData = { gear, core };
  return shadowed(g);
}

// Stone block wall (chapter 2 prism wall).
export function buildBlockWall(pw, floor = 0) {
  const rng = seeded(hashId('wall'));
  const g = new THREE.Group();
  // The wall has no collision in the sim, so it is drawn from the floor up and set back past the
  // deck's back edge; heroes walking along the back of the deck never pass through it.
  const w = pw.xMax - pw.xMin + 1.2, top = pw.yMax + 0.6, h = top - (floor - 0.1);
  const cx = (pw.xMin + pw.xMax) / 2, cy = top - h / 2, wz = pw.z - 0.35;
  const rows = Math.max(2, Math.round(h / 0.7)), bw = 1.2;
  for (let r = 0; r < rows; r++) {
    const off = r % 2 ? bw / 2 : 0;
    for (let x = -w / 2 - off; x < w / 2; x += bw) {
      const x0 = Math.max(-w / 2, x), x1 = Math.min(w / 2, x + bw);
      if (x1 - x0 < 0.2) continue;
      const b = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 - 0.06, h / rows - 0.06, 0.45), std(['#b5a593', '#a8988a', '#c2b3a0'][Math.floor(rng() * 3)], 0.9));
      b.position.set(cx + (x0 + x1) / 2, cy - h / 2 + (r + 0.5) * h / rows, wz); g.add(b);
    }
  }
  for (let i = 0; i < 5; i++) { const v = new THREE.Mesh(new THREE.SphereGeometry(0.25, 6, 4), toon('#5cb85a')); v.scale.set(1.4, 0.6, 0.6); v.position.set(cx + (rng() - 0.5) * w, cy + h / 2 - rng() * 0.6, wz + 0.2); g.add(v); }
  return shadowed(g);
}

// ---------- co-op puzzle pieces ----------
const VIS_H = 2.6; // walls are tall in the sim (h: 8) but are drawn at a readable height

// Gates, railings, hero-only curtains, ice and dark doors. Returned group has userData.kind.
export function buildWall(w, floor) {
  const g = new THREE.Group();
  g.position.set(w.x, floor, w.z);
  const along = w.d >= w.w ? 'z' : 'x';
  const len = Math.max(w.w, w.d), thick = Math.min(w.w, w.d);
  const box = (sx, sy, sz, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(along === 'z' ? new THREE.BoxGeometry(sx, sy, sz) : new THREE.BoxGeometry(sz, sy, sx), mat); m.position.set(along === 'z' ? x : z, y, along === 'z' ? z : x); g.add(m); return m; };
  const posts = (h, mat, r = 0.18) => { for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.15, h, 8), mat); p.position.set(along === 'z' ? 0 : s * len / 2, h / 2, along === 'z' ? s * len / 2 : 0); g.add(p); } };
  g.userData.kind = w.kind;
  if (w.kind === 'rail') {
    const wood = std('#8a5a33');
    const n = Math.max(2, Math.round(len / 1.6));
    for (let i = 0; i <= n; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.1, 6), wood); const t = -len / 2 + i * len / n; p.position.set(along === 'z' ? 0 : t, 0.55, along === 'z' ? t : 0); g.add(p); }
    box(0.12, 0.12, len, wood, 0, 1.05); box(0.1, 0.1, len, wood, 0, 0.6);
    return shadowed(g);
  }
  if (w.kind === 'gate') {
    // brass portcullis between stone posts; the bars slide down into the deck when it opens
    // squat stone posts with brass caps (no lintel: it hid the heroes from the high camera)
    posts(VIS_H - 0.2, std('#b7aa9a', 0.85), 0.28);
    for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), std('#d9a441', 0.45, { metalness: 0.3 })); c.position.set(along === 'z' ? 0 : s * len / 2, VIS_H - 0.05, along === 'z' ? s * len / 2 : 0); g.add(c); }
    const bars = new THREE.Group(); g.add(bars);
    const brass = std('#d9a441', 0.45, { metalness: 0.3 });
    const n = Math.max(3, Math.round(len / 0.55));
    for (let i = 1; i < n; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, VIS_H, 6), brass); const t = -len / 2 + i * len / n; b.position.set(along === 'z' ? 0 : t, VIS_H / 2, along === 'z' ? t : 0); bars.add(b); }
    for (const y of [0.5, VIS_H - 0.3]) { const r = new THREE.Mesh(along === 'z' ? new THREE.BoxGeometry(0.16, 0.16, len) : new THREE.BoxGeometry(len, 0.16, 0.16), brass); r.position.y = y; bars.add(r); }
    g.userData.slide = bars;
    return shadowed(g);
  }
  if (w.kind === 'sunGate' || w.kind === 'tideGate') {
    const col = w.kind === 'sunGate' ? '#ffc94a' : '#5fe6ff';
    posts(VIS_H, toon(w.kind === 'sunGate' ? '#f0a030' : '#2fb6d6'), 0.16);
    const curtain = box(0.06, VIS_H - 0.2, len - 0.3, new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.9, transparent: true, opacity: 0.38, depthWrite: false, side: THREE.DoubleSide }), 0, VIS_H / 2);
    const sigil = new THREE.Mesh(w.kind === 'sunGate' ? new THREE.OctahedronGeometry(0.32) : new THREE.TorusGeometry(0.26, 0.08, 8, 16), glow(col, 2.2));
    sigil.position.set(0, VIS_H + 0.35, 0); g.add(sigil);
    g.userData.curtain = curtain; g.userData.sigil = sigil;
    return g;
  }
  if (w.kind === 'clock' || w.kind === 'maze') {
    // clock wall (tall, painted face) or brass maze wall (low so the top-down camera reads it);
    // a 'hole' is a mouse hole / crack only tiny Lumen fits through
    const clock = w.kind === 'clock', H = clock ? 3.4 : 1.5, mat = clock ? std('#d9c7a3', 0.85) : std('#c99438', 0.5, { metalness: 0.3 });
    const cut = w.hole ? [w.hole[0] - w.z, w.hole[1] - w.z] : null;
    const seg = (a, b, y0, y1) => { if (b - a < 0.02) return; box(thick + (clock ? 0.2 : 0.1), y1 - y0, b - a, mat, 0, (y0 + y1) / 2, (a + b) / 2); };
    if (cut) { seg(-len / 2, cut[0], 0, H); seg(cut[1], len / 2, 0, H); seg(cut[0], cut[1], 0.75, H); }
    else seg(-len / 2, len / 2, 0, H);
    const trim = std(clock ? '#8a5a33' : '#7a4c2b'); box(thick + 0.3, 0.16, len, trim, 0, H + 0.08);
    if (cut) {
      // dark arched opening so the gap reads as a doorway for someone small
      const arch = new THREE.Mesh(new THREE.TorusGeometry(Math.max(0.3, (cut[1] - cut[0]) / 2), 0.07, 6, 14, Math.PI), std('#7a4c2b'));
      if (along === 'z') { arch.rotation.y = Math.PI / 2; arch.position.set(thick / 2 + 0.12, 0.72 - 0.35, (cut[0] + cut[1]) / 2); } else arch.position.set((cut[0] + cut[1]) / 2, 0.37, thick / 2 + 0.12);
      g.add(arch);
      if (w.jam) { const gear = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.22, 10), std('#e0aa48', 0.45, { metalness: 0.3 })); gear.rotation.z = Math.PI / 2; gear.position.set(along === 'z' ? 0 : (cut[0] + cut[1]) / 2, 0.4, along === 'z' ? (cut[0] + cut[1]) / 2 : 0); g.add(gear); g.userData.jamGear = gear; }
    }
    if (clock) {
      const face = new THREE.Mesh(new THREE.CircleGeometry(1.1, 32), std('#fff6e0', 0.6)); face.rotation.y = Math.PI / 2; face.position.set(-thick / 2 - 0.12, 2.15, 1.7); g.add(face);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.09, 8, 32), std('#d9a441', 0.45, { metalness: 0.3 })); rim.rotation.y = Math.PI / 2; rim.position.copy(face.position); g.add(rim);
      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.85, 0.09), std('#2a2440')); hand.position.set(face.position.x - 0.04, 2.15, 1.7); g.add(hand); g.userData.hand = hand;
    }
    return shadowed(g);
  }
  if (w.kind === 'turn') {
    // turnstile bar on a pivot; swings 90 degrees when its pad is pressed
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.35, 1.7, 10), std('#7a4c2b')); post.position.y = 0.85; g.add(post);
    const bar = new THREE.Group(); g.add(bar);
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.1, len), std('#c99438', 0.5, { metalness: 0.3 })); b.position.y = 0.75; bar.add(b);
    for (const sz of [-1, 1]) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), toon('#5fe6ff')); c.position.set(0, 0.75, sz * len / 2); bar.add(c); }
    g.userData.bar = bar;
    return shadowed(g);
  }
  if (w.kind === 'rock') {
    // a craggy sea stack blocking the breakwater; Lumen's beam cracks it apart
    const rng = seeded(hashId(w.id || 'rock'));
    const rockM = std('#8d8478', 0.95), dark = std('#6c645b', 0.95);
    const n = 4;
    for (let i = 0; i < n; i++) {
      const r = 0.75 - i * 0.12;
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), i % 2 ? dark : rockM);
      m.position.set((rng() - 0.5) * 0.3, 0.55 + i * 0.75, (rng() - 0.5) * 0.6);
      m.scale.set(1.1, 0.9, 1.5 - i * 0.12); m.rotation.set(rng() * 3, rng() * 3, rng() * 3);
      g.add(m);
    }
    const crack = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), glow('#ffd452', 1.6)); crack.position.set(-0.6, 1.4, 0.5); g.add(crack);
    return shadowed(g);
  }
  if (w.kind === 'ice') {
    const ice = new THREE.MeshStandardMaterial({ color: '#c8f6ff', emissive: '#3ac8ff', emissiveIntensity: 0.3, transparent: true, opacity: 0.85, roughness: 0.1, flatShading: true });
    const n = Math.max(2, Math.round(len / 1.1));
    for (let i = 0; i < n; i++) { const c = new THREE.Mesh(new THREE.IcosahedronGeometry(0.75, 0), ice); const t = -len / 2 + (i + 0.5) * len / n; c.scale.set(0.7, 1.7 + (i % 2) * 0.35, 0.9); c.position.set(along === 'z' ? 0 : t, 1.1, along === 'z' ? t : 0); c.rotation.y = i; g.add(c); }
    return g;
  }
  // dark: a smoky shadow door that Lumen's light burns away
  posts(VIS_H, std('#4a4060', 0.8), 0.2);
  const smoke = new THREE.MeshStandardMaterial({ color: '#2b2340', emissive: '#4a2c9a', emissiveIntensity: 0.25, transparent: true, opacity: 0.8, roughness: 1, depthWrite: false });
  const puffs = [];
  for (let i = 0; i < 9; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.42 + (i % 3) * 0.1, 10, 8), smoke); const t = -len / 2 + 0.4 + ((i * 0.37) % 1) * (len - 0.8); p.position.set(along === 'z' ? 0 : t, 0.4 + (i % 4) * 0.6, along === 'z' ? t : 0); g.add(p); puffs.push(p); }
  for (const s of [-0.25, 0.25]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), glow('#c8a0ff', 3)); e.position.set(along === 'z' ? 0.5 : s, 1.6, along === 'z' ? s : 0.5); g.add(e); }
  g.userData.puffs = puffs;
  return g;
}

// Wooden crate raft that floats up out of the tide pool.
export function buildFloatCrate(pl) {
  const g = new THREE.Group();
  const top = pl.y + pl.h / 2;
  const body = new THREE.Mesh(new THREE.BoxGeometry(pl.w, 0.9, pl.d), std('#c48a4b')); body.position.set(pl.x, top - 0.45, pl.z); g.add(body);
  for (const y of [top - 0.14, top - 0.8]) { const band = new THREE.Mesh(new THREE.BoxGeometry(pl.w + 0.04, 0.1, pl.d + 0.04), std('#7a4c2b')); band.position.set(pl.x, y, pl.z); g.add(band); }
  for (const s of [-1, 1]) { const slat = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.85, pl.d + 0.04), std('#8a5a33')); slat.position.set(pl.x + s * (pl.w / 2 - 0.06), top - 0.45, pl.z); g.add(slat); }
  const buoy = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.09, 8, 16), toon('#e0504a')); buoy.position.set(pl.x, top - 0.45, pl.z + pl.d / 2 + 0.05); g.add(buoy);
  return shadowed(g);
}

// Ghostly stair step that turns solid in Lumen's light.
export function buildDarkStep(pl) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: '#cfc6ff', emissive: '#7a5cff', emissiveIntensity: 0.25, transparent: true, opacity: 0.25, roughness: 0.6, depthWrite: false });
  const slab = new THREE.Mesh(new THREE.BoxGeometry(pl.w, pl.h, pl.d), mat); slab.position.set(pl.x, pl.y, pl.z); g.add(slab);
  const rune = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.42, 6), new THREE.MeshBasicMaterial({ color: '#ffd452', transparent: true, opacity: 0.4, depthWrite: false }));
  rune.rotation.x = -Math.PI / 2; rune.position.set(pl.x, pl.y + pl.h / 2 + 0.02, pl.z); g.add(rune);
  g.userData = { mat, rune, slab };
  return g;
}

// Brass tide pump: Tide rings it to raise the crates.
export function buildPump(p, floor) {
  const g = new THREE.Group(); g.position.set(p.x, floor, p.z);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.3, 12), std('#b7aa9a', 0.85)); base.position.y = 0.15; g.add(base);
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 1.1, 12), std('#d9a441', 0.45, { metalness: 0.3 })); tank.position.y = 0.85; g.add(tank);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.06, 6, 14), std('#e0504a', 0.6)); wheel.position.set(0, 1.55, 0); wheel.rotation.x = Math.PI / 2; g.add(wheel);
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.7, 8), std('#c99438', 0.45)); spout.position.set(0.45, 1.05, 0); spout.rotation.z = Math.PI / 2; g.add(spout);
  const gem = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), glow('#5fe6ff', 1)); gem.position.y = 1.55; g.add(gem);
  g.userData = { wheel, gem };
  return shadowed(g);
}

export function buildBellPost(b, floor) {
  const g = new THREE.Group(); g.position.set(b.x, floor, b.z);
  const wood = std('#7a4c2b');
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.9, 6), wood); p.position.set(s * 0.55, 0.95, 0); g.add(p); }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.12, 0.14), wood); beam.position.y = 1.9; g.add(beam);
  const pivot = new THREE.Group(); pivot.position.y = 1.85; g.add(pivot);
  const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.42, 0.6, 16, 1, true), new THREE.MeshStandardMaterial({ color: '#e2b04a', roughness: 0.35, metalness: 0.3, emissive: '#ffb000', emissiveIntensity: 0, side: THREE.DoubleSide }));
  bell.position.y = -0.32; pivot.add(bell);
  g.userData = { pivot, bell };
  return shadowed(g);
}

// Mirror on a turntable. o: 0 = '/', 1 = '\\' in the x-z plane (matches traceMirrorBeam).
export const mirrorYaw = (o) => (o === 0 ? Math.PI / 4 : -Math.PI / 4);
export function buildMirror(m, y, floor) {
  const g = new THREE.Group(); g.position.set(m.x, floor, m.z);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.3, 14), std('#d9a441', 0.45, { metalness: 0.3 })); base.position.y = 0.15; g.add(base);
  const turn = new THREE.Group(); turn.position.y = 0.3; g.add(turn);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.7, 0.14), std('#7a4c2b')); frame.position.y = y - floor - 0.3; turn.add(frame);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.5, 0.16), new THREE.MeshStandardMaterial({ color: '#e8f8ff', roughness: 0.05, metalness: 0.6, emissive: '#9fdcff', emissiveIntensity: 0.25 })); glass.position.copy(frame.position); turn.add(glass);
  turn.rotation.y = mirrorYaw(m.o);
  g.userData = { turn };
  return shadowed(g);
}

// Glowing crystal sconce: gold lock target or purple storm crystal.
export function buildTargetCrystal(o, y, floor, storm) {
  const g = new THREE.Group(); g.position.set(o.x, floor, o.z);
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.55, y - floor - 0.4, 10), std(storm ? '#6a6080' : '#b7aa9a', 0.85)); ped.position.y = (y - floor - 0.4) / 2; g.add(ped);
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), new THREE.MeshStandardMaterial({ color: storm ? '#c8a0ff' : '#fff3b0', emissive: storm ? '#8a3cff' : '#ffb000', emissiveIntensity: 0.6, roughness: 0.2 }));
  gem.scale.y = 1.4; gem.position.y = y - floor; g.add(gem);
  g.userData = { gem };
  return shadowed(g);
}

export function buildSunPad(rig, floor) {
  const g = new THREE.Group(); g.position.set(rig.padX, floor + 0.04, rig.padZ);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.95, 0.12, 24), std('#d9a441', 0.4, { metalness: 0.3 })); g.add(disc);
  const sun = new THREE.Mesh(new THREE.RingGeometry(0.35, 0.6, 24), new THREE.MeshBasicMaterial({ color: '#ffd452', transparent: true, opacity: 0.85 })); sun.rotation.x = -Math.PI / 2; sun.position.y = 0.07; g.add(sun);
  for (let i = 0; i < 8; i++) { const r = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.3, 4), toon('#ffcf3a')); const a = i / 8 * Math.PI * 2; r.position.set(Math.cos(a) * 0.75, 0.1, Math.sin(a) * 0.75); r.rotation.set(Math.PI / 2, 0, -a + Math.PI / 2); g.add(r); }
  return g;
}

// Boss's big charged strike: a pulsing target ring that follows a hero, then locks.
export function buildBigStrike() {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.0, 40), new THREE.MeshBasicMaterial({ color: '#ff4da6', transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; g.add(ring);
  const fill = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshBasicMaterial({ color: '#ff4da6', transparent: true, opacity: 0.25, depthWrite: false })); fill.rotation.x = -Math.PI / 2; fill.position.y = 0.01; g.add(fill);
  const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.6, 4), glow('#ff4da6', 2)); arrow.rotation.x = Math.PI; arrow.position.y = 3.2; g.add(arrow);
  g.userData = { ring, fill, arrow };
  g.visible = false;
  return g;
}

// Water mound Tide raises over a gap in the breakwater.
export function buildWaterMound(pl) {
  const g = new THREE.Group();
  const top = pl.y + pl.h / 2;
  // water dome: deep teal at the base fading to bright foam-white at the crown (vertex colours, no flat disc)
  const geo = new THREE.SphereGeometry(1, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2);
  const col = [], cDeep = new THREE.Color('#1f8fb0'), cTop = new THREE.Color('#c8f6ff'), pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) { const t = Math.pow(pos.getY(i), 1.6); const c = cDeep.clone().lerp(cTop, t); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const body = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, emissive: '#0f5f80', emissiveIntensity: 0.25, transparent: true, opacity: 0.9, roughness: 0.12, metalness: 0.05 }));
  const sx = pl.w / 2, sz = pl.d / 2 + 0.3;
  body.scale.set(sx, 1.0, sz); body.position.set(pl.x, top - 1.0, pl.z); g.add(body);
  // soft foam crown instead of a hard cap
  const cap = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.45, depthWrite: false }));
  cap.rotation.x = -Math.PI / 2; cap.scale.set(sx * 0.55, sz * 0.6, 1); cap.position.set(pl.x, top + 0.01, pl.z); g.add(cap);
  // foam ring where the mound meets the sea
  const foam = new THREE.Mesh(new THREE.TorusGeometry(1, 0.09, 6, 40), new THREE.MeshBasicMaterial({ color: '#f2fdff', transparent: true, opacity: 0.85 }));
  foam.rotation.x = Math.PI / 2; foam.scale.set(sx * 0.97, sz * 0.97, 1); foam.position.set(pl.x, OCEAN_Y + 0.05, pl.z); g.add(foam);
  const spray = [];
  const sm = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.8 });
  for (let i = 0; i < 6; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 4), sm); const a = i / 6 * Math.PI * 2; d.position.set(pl.x + Math.cos(a) * sx * 0.4, top, pl.z + Math.sin(a) * sz * 0.4); g.add(d); spray.push(d); }
  g.userData = { body, cap, foam, spray, sx, sz };
  return g;
}

// The storm wave that chases the heroes along the breakwater. Front faces +x; group x = wave front.
export function buildStormWave(depth = 34) {
  const g = new THREE.Group();
  const sh = new THREE.Shape();
  sh.moveTo(-9, -2); sh.bezierCurveTo(-5, -1, -4, 3.5, -1.6, 5.2); sh.bezierCurveTo(-0.4, 6.0, 1.4, 5.6, 1.8, 4.4);
  sh.bezierCurveTo(1.9, 3.8, 1.2, 3.6, 0.7, 3.9); sh.bezierCurveTo(0.2, 3.2, 0.6, 1.2, 1.6, -2); sh.lineTo(-9, -2);
  const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false, curveSegments: 18 });
  geo.translate(0, 0, -depth / 2);
  // colour by height: deep teal at the base, bright turquoise near the crest
  const pos = geo.attributes.position, col = new Float32Array(pos.count * 3), lo = new THREE.Color('#0f5c86'), hi = new THREE.Color('#5fe6e0'), c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) { c.copy(lo).lerp(hi, THREE.MathUtils.clamp((pos.getY(i) + 2) / 7, 0, 1)); col.set([c.r, c.g, c.b], i * 3); }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const water = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.25, emissive: '#0b4a66', emissiveIntensity: 0.25, transparent: true, opacity: 0.93 }));
  water.castShadow = true; g.add(water);
  // foam along the lip and at the foot
  const foamM = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#cdf6ff', emissiveIntensity: 0.5, roughness: 0.6 });
  const foam = [];
  for (let i = 0; i < 28; i++) {
    const z = -depth / 2 + (i + 0.5) * depth / 28;
    const a = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55 + (i % 3) * 0.12, 0), foamM); a.position.set(1.4, 4.6, z); g.add(a); foam.push(a);
    const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.7, 0), foamM); b.position.set(1.8, -0.5, z + 0.4); b.scale.y = 0.5; g.add(b); foam.push(b);
  }
  g.userData = { foam };
  return g;
}

// Cog stepping stone: sunk and still until Tide winds the key, then it rises and spins.
export function buildCogStep(pl) {
  const g = new THREE.Group();
  const top = pl.y + pl.h / 2, r = Math.min(pl.w, 3.0) / 2;
  const spin = new THREE.Group(); spin.position.set(pl.x, top - 0.18, pl.z); g.add(spin);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.36, 24), std('#e0aa48', 0.45, { metalness: 0.3 })); spin.add(disc);
  for (let i = 0; i < 10; i++) { const t = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.34, 0.42), std('#c99438', 0.45, { metalness: 0.3 })); const a = i / 10 * Math.PI * 2; t.position.set(Math.cos(a) * (r + 0.14), 0, Math.sin(a) * (r + 0.14)); t.rotation.y = -a; spin.add(t); }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.42, 10), std('#7a4c2b')); spin.add(hub);
  g.userData = { spin, top };
  return shadowed(g);
}

// Giant wind-up key Tide turns with WAVE.
export function buildWindKey(k) {
  const g = new THREE.Group(); g.position.set(k.x, k.y, k.z);
  const brass = std('#d9a441', 0.4, { metalness: 0.3 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.3, 12), std('#7a4c2b')); base.position.y = 0.15; g.add(base);
  const turn = new THREE.Group(); turn.position.y = 1.2; g.add(turn);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.2, 8), brass); shaft.position.y = -0.4; turn.add(shaft);
  for (const s of [-1, 1]) { const bow = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.11, 8, 18), brass); bow.position.set(s * 0.5, 0.35, 0); turn.add(bow); }
  g.userData = { turn };
  return shadowed(g);
}

// Pressure pad: brass disc with a glowing ring that sinks and lights when stepped on.
export function buildPad(p) {
  const g = new THREE.Group(); g.position.set(p.x, p.y, p.z);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(p.r + 0.12, p.r + 0.2, 0.12, 24), std('#7a4c2b')); rim.position.y = 0.04; g.add(rim);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(p.r, p.r, 0.14, 24), std('#d9a441', 0.4, { metalness: 0.3 })); top.position.y = 0.12; g.add(top);
  const ring = new THREE.Mesh(new THREE.RingGeometry(p.r * 0.55, p.r * 0.75, 24), new THREE.MeshBasicMaterial({ color: '#ffd452', transparent: true, opacity: 0.5 })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.2; g.add(ring);
  g.userData = { top, ring };
  return shadowed(g);
}

// Dark storm cloud that knocks gliders down; shrinks away when Tide's gust clears it.
export function buildStormCloud(c) {
  const g = new THREE.Group(); g.position.set(c.x, c.y, c.z);
  const m = new THREE.MeshStandardMaterial({ color: '#4a4766', roughness: 1, emissive: '#2a2040', emissiveIntensity: 0.3, flatShading: true });
  const puffs = [[0, 0, 0, 1.3], [-1.1, -0.2, 0.3, 0.95], [1.1, -0.1, -0.2, 1.0], [0.3, 0.7, 0.2, 0.9], [-0.4, -0.5, -0.8, 0.8], [0.5, -0.4, 0.9, 0.85]];
  for (const [x, y, z, r] of puffs) { const p = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), m); p.position.set(x, y, z); g.add(p); }
  const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.02, 2.2, 5), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff6a0').multiplyScalar(2.5), toneMapped: false }));
  bolt.position.set(0.3, -1.9, 0.2); bolt.rotation.z = 0.25; bolt.visible = false; g.add(bolt);
  for (const sx of [-0.35, 0.35]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), glow('#ff4da6', 2.5)); e.position.set(sx, 0.05, 1.25); g.add(e); }
  g.userData = { bolt };
  return g;
}

// Lumen's glider kite (sail above the hero) and the tow rope to Tide.
export function buildKite() {
  // a proper diamond kite: billowing two-tone cloth on crossed spars, with a fluttering bow tail
  const g = new THREE.Group();
  const sail = new THREE.Group(); sail.position.y = 2.55; sail.rotation.x = -1.1; g.add(sail);
  const W = 1.25, T = 1.0, B = 1.6, bil = 0.22;
  const quad = (a, b, c, col) => {
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c], 3)); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshToonMaterial({ color: col, side: THREE.DoubleSide })); sail.add(m); return m;
  };
  const top = [0, T, 0], bot = [0, -B, 0], L = [-W, 0, 0], R = [W, 0, 0], mid = [0, 0, -bil];
  quad(top, L, mid, '#ffcf4a'); quad(top, mid, R, '#e8442f'); quad(L, bot, mid, '#e8442f'); quad(mid, bot, R, '#ffcf4a');
  const edge = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([top, L, L, bot, bot, R, R, top].map((v) => new THREE.Vector3(...v))), new THREE.LineBasicMaterial({ color: '#5a3418' }));
  sail.add(edge);
  const sparM = std('#7a4c2b');
  const sv = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, T + B, 5), sparM); sv.position.set(0, (T - B) / 2, -bil * 0.5); sail.add(sv);
  const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, W * 2, 5), sparM); sh.rotation.z = Math.PI / 2; sh.position.z = -bil * 0.5; sail.add(sh);
  // bridle lines down to Lumen's hands
  for (const sx of [-0.5, 0.5]) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.5, 4), std('#e8d3a0')); st.position.set(sx * 0.6, 1.75, 0.15); st.rotation.z = -sx * 0.55; g.add(st); }
  // tail: a chain of little bows that wave behind
  const tail = new THREE.Group(); tail.position.set(0, -B, 0); sail.add(tail);
  const segs = []; let parent = tail;
  for (let i = 0; i < 6; i++) {
    const seg = new THREE.Group(); seg.position.y = i ? -0.32 : 0; parent.add(seg);
    const line = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.32, 3), std('#e8d3a0')); line.position.y = -0.16; seg.add(line);
    const bow = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.22, 3), toon(i % 2 ? '#ffcf4a' : '#e8442f')); bow.rotation.z = Math.PI / 2; bow.position.y = -0.3; seg.add(bow);
    const bow2 = bow.clone(); bow2.rotation.z = -Math.PI / 2; seg.add(bow2);
    segs.push(seg); parent = seg;
  }
  g.userData = { sail, tail: segs };
  g.visible = false;
  return g;
}

// Tide's updraft column: rising rings in a soft cyan tube.
export function buildGust() {
  const g = new THREE.Group();
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 20, 1, true), new THREE.MeshBasicMaterial({ color: '#9cf6ff', transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  tube.position.y = 0.5; g.add(tube);
  const rings = [];
  for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 6, 24), new THREE.MeshBasicMaterial({ color: '#e8fdff', transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false })); r.rotation.x = Math.PI / 2; g.add(r); rings.push(r); }
  g.userData = { tube, rings };
  g.visible = false;
  return g;
}

// ---- Ch. 1 rescue friends ----
export function buildTurtle() {
  const g = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon('#4fae5c')); shell.scale.set(1, 0.7, 1.15); g.add(shell);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.06, 6, 20), toon('#d9c27a')); rim.rotation.x = Math.PI / 2; rim.scale.set(1, 1.15, 1); g.add(rim);
  for (let i = 0; i < 5; i++) { const sp = new THREE.Mesh(new THREE.CircleGeometry(0.12, 6), toon('#3a8a48')); const a = i / 5 * Math.PI * 2; sp.position.set(Math.cos(a) * 0.25, 0.3, Math.sin(a) * 0.28); sp.lookAt(sp.position.clone().multiplyScalar(3)); g.add(sp); }
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), toon('#8fd18a')); head.position.set(0.62, 0.12, 0); g.add(head);
  for (const z of [-0.08, 0.08]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 4), new THREE.MeshBasicMaterial({ color: '#1d1530' })); e.position.set(0.78, 0.18, z); g.add(e); }
  const flips = [];
  for (const [x, z] of [[0.3, 0.5], [0.3, -0.5], [-0.35, 0.45], [-0.35, -0.45]]) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), toon('#8fd18a')); f.scale.set(1.4, 0.35, 0.7); f.position.set(x, 0.02, z); g.add(f); flips.push(f); }
  g.userData = { flips };
  return shadowed(g);
}
export function buildGull() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), toon('#ffffff')); body.scale.set(1.5, 0.9, 0.9); g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), toon('#ffffff')); head.position.set(0.45, 0.22, 0); g.add(head);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.28, 6), toon('#ffb52e')); beak.rotation.z = -Math.PI / 2; beak.position.set(0.72, 0.2, 0); g.add(beak);
  for (const z of [-0.09, 0.09]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 4), new THREE.MeshBasicMaterial({ color: '#1d1530' })); e.position.set(0.58, 0.3, z); g.add(e); }
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.3, 4), toon('#9aa3b5')); tail.rotation.z = Math.PI / 2; tail.position.set(-0.55, 0.05, 0); g.add(tail);
  const wings = [];
  for (const sz of [-1, 1]) { const piv = new THREE.Group(); piv.position.set(0, 0.12, sz * 0.2); const w = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.04, 0.75), toon('#c8ced8')); w.position.z = sz * 0.38; piv.add(w); const tip = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.045, 0.2), toon('#3a3f4a')); tip.position.z = sz * 0.72; piv.add(tip); g.add(piv); wings.push([piv, sz]); }
  g.userData = { wings };
  return shadowed(g);
}
export function buildCage(floor) {
  const g = new THREE.Group(); g.position.y = floor;
  const wood = std('#8a5a33'), brass = std('#d9a441', 0.45, { metalness: 0.3 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.68, 0.14, 16), wood); base.position.y = 0.07; g.add(base);
  const bars = new THREE.Group(); g.add(bars);
  for (let i = 0; i < 10; i++) { if (i === 0 || i === 1) continue; const a = i / 10 * Math.PI * 2; const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.1, 5), brass); b.position.set(Math.cos(a) * 0.58, 0.68, Math.sin(a) * 0.58); bars.add(b); }
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.6, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), brass); dome.position.y = 1.22; dome.scale.y = 0.5; g.add(dome);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 6, 12), brass); ring.position.y = 1.6; g.add(ring);
  // the door: two bars on a hinge facing the camera (+z side is turned toward the viewer by the caller)
  const door = new THREE.Group(); door.position.set(Math.cos(0) * 0.58, 0, Math.sin(0) * 0.58); g.add(door);
  for (const a of [0, 0.63]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.1, 5), brass); b.position.set(Math.cos(a) * 0.58 - 0.58, 0.68, Math.sin(a) * 0.58); door.add(b); }
  g.userData = { door, bars };
  return shadowed(g);
}

// ---------- cutscene props ----------
// little fishing boat with a lantern (lit = guided home by the beacon)
export function buildShip() {
  const g = new THREE.Group();
  const hullShape = new THREE.Shape(); hullShape.moveTo(-1.2, 0.5); hullShape.lineTo(1.4, 0.5); hullShape.quadraticCurveTo(1.2, -0.1, 0.8, -0.3); hullShape.lineTo(-0.9, -0.3); hullShape.quadraticCurveTo(-1.2, -0.1, -1.2, 0.5);
  const hull = new THREE.Mesh(new THREE.ExtrudeGeometry(hullShape, { depth: 0.9, bevelEnabled: false }), toon('#8a4a24')); hull.geometry.translate(0, 0, -0.45); g.add(hull);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.12, 0.94), toon('#f6f0e6')); stripe.position.y = 0.38; g.add(stripe);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 6), std('#5a3418')); mast.position.y = 1.5; g.add(mast);
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute([0.05, 2.5, 0, 0.05, 0.7, 0, 1.2, 0.8, 0], 3)); sg.computeVertexNormals();
  const sail = new THREE.Mesh(sg, new THREE.MeshToonMaterial({ color: '#fff3dc', side: THREE.DoubleSide })); g.add(sail);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshStandardMaterial({ color: '#fff1b0', emissive: '#ffb84a', emissiveIntensity: 0.2 })); lamp.position.set(-0.9, 1.0, 0); g.add(lamp);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 4), std('#5a3418')); post.position.set(-0.9, 0.75, 0); g.add(post);
  g.userData = { lamp, setLit(k) { lamp.material.emissiveIntensity = 0.2 + k * 4; } };
  return shadowed(g);
}
// a glowing star shard from the shattered lens
export function buildShard(color = '#fff1a0') {
  const g = new THREE.Group();
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), glow(color, 4)); core.scale.set(0.7, 1.3, 0.7); g.add(core);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot(), color, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }));
  halo.scale.setScalar(1.6); g.add(halo);
  g.userData = { core, halo };
  return g;
}

let _softDot = null;
export function softDot() {
  if (_softDot || typeof document === 'undefined') return _softDot;
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 64, 64); _softDot = new THREE.CanvasTexture(c); return _softDot;
}
