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

export const OCEAN_Y = -0.75;
export const FOG = { color: '#9ed8f0', near: 125, far: 340 };
const SUN_DIR = new THREE.Vector3(0.55, 0.22, -0.80).normalize();

const CHAPTER_THEMES = {
  1: {
    top: '#1656b0', mid: '#63baec', hor: '#ffe4b2', fog: '#9ed8f0',
    sun: '#ffdca4', sunInt: 3.35, hemiSky: '#fff1d9', hemiGnd: '#1e7898',
    deep: [0.010, 0.145, 0.310], shallow: [0.032, 0.590, 0.585], storm: 0,
  },
  2: {
    top: '#191d58', mid: '#964b8a', hor: '#ffb169', fog: '#c6889e',
    sun: '#ffb976', sunInt: 3.05, hemiSky: '#ffd8ea', hemiGnd: '#2b4778',
    deep: [0.018, 0.085, 0.255], shallow: [0.055, 0.485, 0.565], storm: 0,
  },
  3: {
    top: '#0c1628', mid: '#264360', hor: '#5e889e', fog: '#3b5b72',
    sun: '#b8e3ff', sunInt: 2.55, hemiSky: '#a8d5f2', hemiGnd: '#182d44',
    deep: [0.008, 0.068, 0.155], shallow: [0.024, 0.345, 0.425], storm: 1,
  },
};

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
const windTime = { value: 0 };

// ---------- studio hand-painted trim-sheet textures (wood grain, chiseled stone, brushed brass) ----------
const trimCache = new Map();
function makeTrimTex(key, size, rx, ry, srgb, draw) {
  const k = `${key}:${rx}x${ry}`;
  if (trimCache.has(k)) return trimCache.get(k);
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  trimCache.set(k, t);
  return t;
}
function woodTrim(rx = 1, ry = 2) {
  return makeTrimTex('wood', 128, rx, ry, true, (x, s) => {
    x.fillStyle = '#e8d5be'; x.fillRect(0, 0, s, s);
    for (let i = 0; i < 18; i++) {
      x.strokeStyle = i % 3 === 0 ? 'rgba(110,68,34,0.24)' : 'rgba(150,98,52,0.16)';
      x.lineWidth = 1.5 + (i % 3);
      const gx = (i / 18) * s;
      x.beginPath(); x.moveTo(gx, 0);
      x.bezierCurveTo(gx + (i % 2 ? 7 : -7), s * 0.35, gx - 5, s * 0.7, gx + 2, s);
      x.stroke();
    }
    // Subtle baked AO bevel along plank edges + nail dimples
    const gr = x.createLinearGradient(0, 0, s, 0);
    gr.addColorStop(0, 'rgba(65,35,14,0.24)'); gr.addColorStop(0.12, 'rgba(255,255,255,0.06)');
    gr.addColorStop(0.88, 'rgba(255,255,255,0.04)'); gr.addColorStop(1, 'rgba(65,35,14,0.24)');
    x.fillStyle = gr; x.fillRect(0, 0, s, s);
    x.fillStyle = 'rgba(75,42,18,0.38)';
    for (const ny of [12, s - 12]) { x.beginPath(); x.arc(s * 0.26, ny, 3.2, 0, Math.PI * 2); x.arc(s * 0.74, ny, 3.2, 0, Math.PI * 2); x.fill(); }
  });
}
function stoneTrim(rx = 1, ry = 1) {
  return makeTrimTex('stone', 128, rx, ry, true, (x, s) => {
    x.fillStyle = '#ebe4da'; x.fillRect(0, 0, s, s);
    for (let i = 0; i < 45; i++) {
      x.fillStyle = i % 4 === 0 ? 'rgba(115,158,95,0.18)' : i % 2 ? 'rgba(120,104,90,0.14)' : 'rgba(255,252,245,0.18)';
      x.beginPath(); x.arc((i * 53) % s, (i * 89) % s, 3 + (i % 7), 0, Math.PI * 2); x.fill();
    }
    x.strokeStyle = 'rgba(85,72,62,0.22)'; x.lineWidth = 2;
    x.strokeRect(2, 2, s - 4, s - 4);
  });
}
function brassTrim() {
  return makeTrimTex('brass', 128, 1, 1, true, (x, s) => {
    x.fillStyle = '#f2e2c4'; x.fillRect(0, 0, s, s);
    x.strokeStyle = 'rgba(120,78,22,0.22)';
    for (let r = 10; r < s * 0.7; r += 9) {
      x.lineWidth = r % 18 === 10 ? 2.2 : 1.1;
      x.beginPath(); x.arc(s / 2, s / 2, r, 0, Math.PI * 2); x.stroke();
    }
  });
}

export function toon(c) {
  const k = 't' + c;
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshToonMaterial({ color: c, gradientMap: toonRamp }));
  return matCache.get(k);
}
// Studio Fresnel rim-lit toon shader so characters & enemies pop crisply off every background
export function rimToon(c, rimHex = '#fff0c8', rimStr = 0.34) {
  const k = `rt:${c}:${rimHex}:${rimStr}`;
  if (matCache.has(k)) return matCache.get(k);
  const m = new THREE.MeshToonMaterial({ color: c, gradientMap: toonRamp });
  const rc = new THREE.Color(rimHex);
  m.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace(
      '#include <opaque_fragment>',
      `float rimF = pow(1.0 - clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0), 2.7);
       outgoingLight += vec3(${rc.r.toFixed(3)}, ${rc.g.toFixed(3)}, ${rc.b.toFixed(3)}) * (rimF * ${rimStr.toFixed(3)});
       #include <opaque_fragment>`
    );
  };
  matCache.set(k, m);
  return m;
}
export function windToon(c, amp = 0.08) {
  const k = `wt:${c}:${amp}`;
  if (matCache.has(k)) return matCache.get(k);
  const m = new THREE.MeshToonMaterial({ color: c, gradientMap: toonRamp });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uWind = windTime;
    sh.vertexShader = 'uniform float uWind;\n' + sh.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
      float wH = max(0.0, position.y);
      transformed.x += sin(uWind * 2.1 + modelMatrix[3].x * 0.7 + modelMatrix[3].z * 0.5) * ${amp.toFixed(3)} * wH;
      transformed.z += cos(uWind * 1.7 + modelMatrix[3].z * 0.6) * ${(amp * 0.6).toFixed(3)} * wH;`
    );
  };
  matCache.set(k, m);
  return m;
}
export function std(c, r = 0.8, extra = {}) {
  const k = 's' + c + r + JSON.stringify(extra);
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshStandardMaterial({ color: c, roughness: r, ...extra }));
  return matCache.get(k);
}
export function woodStd(c, r = 0.68) {
  const k = 'ws' + c + r;
  if (!matCache.has(k)) {
    const tex = woodTrim(1, 2);
    matCache.set(k, new THREE.MeshStandardMaterial({ color: c, map: tex, bumpMap: tex, bumpScale: 0.025, roughness: r }));
  }
  return matCache.get(k);
}
export function stoneStd(c, r = 0.82) {
  const k = 'ss' + c + r;
  if (!matCache.has(k)) {
    const tex = stoneTrim(1, 1);
    matCache.set(k, new THREE.MeshStandardMaterial({ color: c, map: tex, bumpMap: tex, bumpScale: 0.03, roughness: r }));
  }
  return matCache.get(k);
}
export function brassStd(c = '#e0aa48', r = 0.34, metalness = 0.55) {
  const k = `bs:${c}:${r}:${metalness}`;
  if (!matCache.has(k)) {
    const tex = brassTrim();
    matCache.set(k, new THREE.MeshStandardMaterial({ color: c, map: tex, bumpMap: tex, bumpScale: 0.02, roughness: r, metalness }));
  }
  return matCache.get(k);
}
export function glow(c, i = 2) { return new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: 0.3 }); }
const outlineMat = new THREE.MeshBasicMaterial({ color: '#2a1d36', side: THREE.BackSide });
const skinnedOutlineMat = (() => {
  const m = new THREE.MeshToonMaterial({ color: '#000000', emissive: '#2a1d36', emissiveIntensity: 1, side: THREE.BackSide, gradientMap: toonRamp });
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace(
      '#include <project_vertex>',
      'transformed += normalize(objectNormal) * 0.028;\n#include <project_vertex>'
    );
  };
  return m;
})();

// Convert a loaded Blender rigged GLB into our Golden-Hour Rim-Lit Toon + Skinned Ink-Outline style!
export function stylizeRiggedGlb(root, { shellColor = null, addOutline = true } = {}) {
  const skinnedMeshes = [];
  let orbMat = null, coreMat = null;
  root.traverse((o) => {
    if (!o.isMesh) return;
    const old = o.material;
    const mName = old?.name || '';
    const noOutline = /NoOutline/i.test(o.name) || /NoOutline/i.test(o.parent?.name || '');
    if (mName === 'LumenOrbMat') {
      o.material = glow('#fff0a0', 2.8);
      orbMat = o.material;
    } else if (mName === 'LumenRay') {
      o.material = glow('#ffcf3a', 1.7);
    } else if (mName === 'BossCoreMat') {
      o.material = glow('#ff4da6', 3.6);
      coreMat = o.material;
    } else if (mName === 'BossCoilMat') {
      o.material = glow('#9ef4ff', 3.0);
    } else if (mName === 'BossIron') {
      o.material = std('#4e5f8a', 0.36, { metalness: 0.48 });
    } else if (mName === 'BossBase') {
      o.material = std('#323c59', 0.44, { metalness: 0.42 });
    } else if (mName === 'BossVisor') {
      o.material = std('#1b2036', 0.26, { metalness: 0.5 });
    } else if (mName === 'TideBell') {
      o.material = new THREE.MeshStandardMaterial({ color: '#ffd25a', roughness: 0.28, metalness: 0.55, emissive: '#5fe6ff', emissiveIntensity: 0.45 });
    } else if (mName.includes('Brass')) {
      o.material = brassStd('#e2b04a', 0.30, 0.65);
    } else if (mName.includes('Eye') || mName === 'Cheek' || mName === 'MouthMat' || mName === 'BrowMat') {
      const col = old?.color ? '#' + old.color.getHexString() : '#ffffff';
      o.material = new THREE.MeshBasicMaterial({ color: col });
    } else if (mName === 'CrabShellMat' && shellColor) {
      o.material = rimToon(shellColor);
    } else {
      const col = old?.color ? '#' + old.color.getHexString() : '#ffb83a';
      o.material = rimToon(col);
    }
    o.castShadow = !noOutline;
    o.receiveShadow = !noOutline;
    if (o.isSkinnedMesh && addOutline && !noOutline) skinnedMeshes.push(o);
  });
  for (const sm of skinnedMeshes) {
    const out = new THREE.SkinnedMesh(sm.geometry, skinnedOutlineMat);
    out.userData.outline = true;
    out.bind(sm.skeleton, sm.bindMatrix);
    out.frustumCulled = false;
    sm.frustumCulled = false;
    sm.parent.add(out);
  }
  root.userData.orbMat = orbMat;
  root.userData.coreMat = coreMat;
  return root;
}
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
    uniforms: {
      top: { value: new THREE.Color('#1656b0') },
      mid: { value: new THREE.Color('#63baec') },
      hor: { value: new THREE.Color('#ffe4b2') },
      sunDir: { value: SUN_DIR },
      uT: { value: 0 },
      uStorm: { value: 0 },
    },
    vertexShader: 'varying vec3 vP;\nvoid main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform vec3 top,mid,hor,sunDir; uniform float uT, uStorm; varying vec3 vP;
void main(){
  float h = vP.y;
  vec3 c = mix(hor, mid, smoothstep(-0.02, 0.22, h));
  c = mix(c, top, smoothstep(0.18, 0.72, h));
  float s = max(dot(vP, sunDir), 0.);
  float sunGlow = 1.0 - uStorm * 0.65;
  c += vec3(1., .78, .48) * pow(s, 22.) * 0.75 * sunGlow + vec3(1., .95, .78) * pow(s, 750.) * 5.2 * sunGlow;
  // Soft high-altitude cirrus cloud ribbons
  float wisp = sin(vP.x * 5.2 + vP.z * 3.1 + uT * 0.04) * cos(vP.z * 4.4 - uT * 0.03);
  c += vec3(0.08, 0.07, 0.06) * smoothstep(0.35, 0.85, wisp) * smoothstep(0.04, 0.35, h) * smoothstep(0.75, 0.35, h);
  // Dramatic distant storm lightning flicker in Ch. 3
  if (uStorm > 0.01) {
    float bolt = pow(max(0.0, sin(uT * 2.3) * sin(uT * 7.9 + 1.4)), 14.0) * uStorm;
    c += vec3(0.45, 0.75, 1.0) * bolt * smoothstep(0.45, 0.02, abs(h - 0.14));
  }
  c = mix(c, hor * 0.82, smoothstep(0.0, -0.22, h));
  gl_FragColor = vec4(c, 1.);
}`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(320, 32, 16), m);
  sky.renderOrder = -10;
  return sky;
}

const MAX_ISLES = 12;
function makeOcean() {
  const isles = Array.from({ length: MAX_ISLES }, () => new THREE.Vector4(9999, 9999, 0, 0));
  const mat = new THREE.ShaderMaterial({
    fog: true,
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        t: { value: 0 },
        sunDir: { value: new THREE.Vector3(0.55, 0.3, -0.82).normalize() },
        isles: { value: isles },
        uDeep: { value: new THREE.Vector3(0.010, 0.145, 0.310) },
        uShallow: { value: new THREE.Vector3(0.032, 0.590, 0.585) },
      },
    ]),
    vertexShader: `varying vec3 vW;
#include <fog_pars_vertex>
void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vec4 mvPosition = viewMatrix*w; gl_Position = projectionMatrix*mvPosition;
#include <fog_vertex>
}`,
    fragmentShader: `uniform float t; uniform vec3 sunDir, uDeep, uShallow; uniform vec4 isles[${MAX_ISLES}]; varying vec3 vW;
#include <fog_pars_fragment>
float h(vec2 p){ return sin(p.x*.35+t*1.1)*.5+sin(p.y*.42-t*.9)*.5+sin((p.x+p.y)*.9+t*1.7)*.25; }
float caustic(vec2 p){
  float a = sin(p.x*1.45 + t*1.3 + sin(p.y*1.2 - t*0.9));
  float b = cos(p.y*1.55 - t*1.1 + cos(p.x*1.1 + t*0.8));
  return pow(clamp(1.0 - abs(a + b)*0.55, 0.0, 1.0), 3.2);
}
void main(){
  float d = 1e3;
  for(int i=0;i<${MAX_ISLES};i++){ vec2 q = abs(vW.xz-isles[i].xy)-isles[i].zw+1.5; d = min(d, length(max(q,0.))+min(max(q.x,q.y),0.)-1.5); }
  d += sin(vW.x*1.3)*.25+sin(vW.z*1.7+vW.x*.4)*.25;
  vec3 c = mix(uShallow, uDeep, smoothstep(0., 8.5, d));
  float dist = length(cameraPosition.xz - vW.xz);
  float nearFade = smoothstep(85., 14., dist);
  float n = h(vW.xz) * nearFade;
  c += vec3(.014, .038, .048) * n;
  // Shimmering underwater reef caustics around every island's turquoise shallows!
  float reef = (1.0 - smoothstep(0.4, 5.8, d)) * nearFade;
  c += vec3(0.24, 0.52, 0.44) * caustic(vW.xz * 0.72) * reef * 0.55;
  // Crisp dual-band animated shoreline surf foam
  float foam = smoothstep(.36, .0, abs(d - 0.16 - 0.2*sin(t*1.6+vW.x*.5))) * 0.92
             + smoothstep(.15, .0, abs(d - 1.35 - 0.45*sin(t*1.2+vW.z*.7+vW.x*.3))) * .26 * (.5+.5*sin(vW.x*1.7+vW.z*1.3));
  c = mix(c, vec3(1., .98, .94), clamp(foam, 0., 1.));
  vec3 V = normalize(cameraPosition - vW); vec3 N = normalize(vec3(-.095*n, 1., -.095*n));
  float spec = pow(max(dot(reflect(-sunDir, N), V), 0.), 260.) * .65;
  float sparkle = pow(max(dot(reflect(-sunDir, normalize(vec3(-.22*h(vW.xz*2.6), 1., -.22*h(vW.zx*2.4)))), V), 0.), 90.) * .25 * nearFade;
  float fres = pow(1. - max(dot(N, V), 0.), 4.2);
  c = mix(c, vec3(.82, .72, .62), fres * .36) + vec3(1., .88, .64) * (spec * 1.6 + sparkle);
  gl_FragColor = vec4(c, 1.);
#include <fog_fragment>
}`,
  });
  const geo = new THREE.PlaneGeometry(650, 650, 1, 1); geo.rotateX(-Math.PI / 2);
  const ocean = new THREE.Mesh(geo, mat);
  ocean.position.y = OCEAN_Y;
  ocean.userData.setIsles = (platforms) => {
    let k = 0;
    for (const pl of platforms) {
      if (k >= MAX_ISLES) break;
      if (pl.kind === 'light' || pl.kind === 'float' || pl.dark || pl.y > 1.2) continue;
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
      const vy = g.attributes.position.getY(k);
      // Smooth vertex-baked Ambient Occlusion (darkens deep crevices & under-deck crevices)
      const ao = THREE.MathUtils.clamp(0.58 + (vy - (top - depth)) / Math.max(0.6, depth) * 0.58, 0.52, 1.18);
      cols.set([base.r * ao, base.g * ao, base.b * ao], k * 3);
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

// Reusable arched botanical palm-frond geometry (curved midrib + tapered tropical blade!)
const frondGeo = (() => {
  const segs = 6, len = 2.25, maxW = 0.44;
  const pos = [], idx = [];
  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const z = u * len;
    const y = Math.sin(u * Math.PI * 0.78) * 0.44 - u * u * 0.62;
    const w = Math.sin(Math.pow(u, 0.65) * Math.PI) * maxW + 0.025 * (1 - u);
    pos.push(-w, y - 0.04 * (1 - u), z, 0, y + 0.05, z, w, y - 0.04 * (1 - u), z);
    if (i < segs) {
      const a = i * 3, b = a + 3;
      idx.push(a, b, a + 1, a + 1, b, b + 1, a + 1, b + 1, a + 2, a + 2, b + 1, b + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
})();

function palm(rng, h = 3.4, lean = 0.22) {
  const g = new THREE.Group();
  const seg = 7; let px = 0, py = 0;
  for (let i = 0; i < seg; i++) {
    const u = i / seg;
    const rTop = 0.135 - u * 0.05, rBot = 0.165 - u * 0.05;
    const s = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h / seg + 0.06, 9), woodStd(i % 2 ? '#9c6b3f' : '#b27f4e', 0.78));
    const stepLean = lean * (0.12 + u * 0.24);
    px += stepLean; py += h / seg;
    s.position.set(px, py - h / seg / 2, 0);
    s.rotation.z = -stepLean * 1.15;
    g.add(s);
  }
  // Clustered coconuts tucked beneath the frond crown
  const cocoMat = std('#5c381c', 0.72);
  for (let i = 0; i < 3; i++) {
    const ca = (i / 3) * Math.PI * 2 + 0.4;
    const coco = new THREE.Mesh(new THREE.SphereGeometry(0.115, 8, 6), cocoMat);
    coco.position.set(px + Math.cos(ca) * 0.14, py - 0.1, Math.sin(ca) * 0.14);
    g.add(coco);
  }
  // 8 lush curved botanical fronds (two tiers) swaying in the coastal breeze
  for (let i = 0; i < 8; i++) {
    const mat = windToon(i % 2 ? '#3aa856' : '#58c966', 0.085);
    mat.side = THREE.DoubleSide;
    const leaf = new THREE.Mesh(frondGeo, mat);
    leaf.position.set(px, py, 0);
    leaf.rotation.y = (i / 8) * Math.PI * 2 + rng() * 0.25;
    leaf.rotation.x = (i % 2 ? 0.18 : -0.06);
    g.add(leaf);
  }
  return shadowed(g);
}

// Wrought-iron & brass harbor lantern with glowing warm glass cage
function lantern(withLight) {
  const g = new THREE.Group();
  const iron = std('#362e42', 0.55, { metalness: 0.4 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 0.22, 8), iron); base.position.y = 0.11; g.add(base);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.065, 1.55, 8), iron); pole.position.y = 0.95; g.add(pole);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 0.05), iron); arm.position.set(0.12, 1.72, 0); g.add(arm);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.18, 8), brassStd('#d9a441', 0.34, 0.6)); cap.position.set(0.24, 1.66, 0); g.add(cap);
  const l = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.28, 8), glow('#ffd16e', 3.2)); l.position.set(0.24, 1.46, 0); g.add(l);
  if (withLight) { const pl = new THREE.PointLight('#ffb050', 5.5, 5.5, 2); pl.position.set(0.24, 1.46, 0); g.add(pl); }
  return shadowed(g);
}

function harborBarrel() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.62, 10), woodStd('#9a6234', 0.74));
  body.position.y = 0.31; g.add(body);
  for (const y of [0.14, 0.48]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.02, 5, 12), std('#3e3846', 0.5, { metalness: 0.5 }));
    hoop.rotation.x = Math.PI / 2; hoop.position.y = y; g.add(hoop);
  }
  return shadowed(g);
}

function makeSeagull() {
  const g = new THREE.Group();
  const wingMat = new THREE.MeshBasicMaterial({ color: '#fffaf0', side: THREE.DoubleSide });
  const body = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.48, 6), wingMat);
  body.rotation.x = Math.PI / 2; g.add(body);
  const wings = [];
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group();
    const w = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.22), wingMat);
    w.rotation.x = -Math.PI / 2;
    w.position.x = s * 0.31;
    pivot.add(w); g.add(pivot); wings.push(pivot);
  }
  g.userData.wings = wings;
  return g;
}

// Distant lighthouse landmark with a slow sweeping beam.
function lighthouse(rng) {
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
  lh.userData.pivot = pivot;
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

// Sky, ocean, far islands, lighthouse, soaring seagulls and the chapter-reactive light rig. Call once.
export function buildBackdrop(scene) {
  const rng = seeded(11);
  const group = new THREE.Group();
  const sky = makeSky(); group.add(sky);
  const ocean = makeOcean(); group.add(ocean);
  const lh = lighthouse(rng); lh.position.set(-24, OCEAN_Y + 0.1, -96); lh.scale.setScalar(0.66); group.add(lh);
  for (const [x, z, s] of [[-45, -70, 1.6], [70, -80, 2], [-80, -40, 1.2], [8, -95, 1.4], [40, -60, 1.0]]) {
    const r = rockCluster(rng, 0, 0, 8, 8, 3, 0.2); r.position.set(x, OCEAN_Y, z); r.scale.setScalar(s); r.castShadow = false; group.add(r);
    const t = palm(rng, 5, 0.22); t.position.set(x + 2, OCEAN_Y + 0.6, z); t.scale.setScalar(s); group.add(t);
  }
  for (const [x, y, z, s] of [[-60, 38, -150, 4], [40, 48, -170, 5], [110, 30, -130, 3.5], [-120, 26, -120, 3]]) {
    const c = cloud(rng, s); c.position.set(x, y, z); group.add(c);
  }
  // Soaring coastal seagulls circling the archipelago & lighthouse
  const gulls = Array.from({ length: 7 }, (_, i) => {
    const bird = makeSeagull();
    bird.scale.setScalar(0.9 + (i % 3) * 0.22);
    bird.userData.cx = -22 + (i - 3) * 14;
    bird.userData.cz = -38 - (i % 4) * 18;
    bird.userData.y = 7.5 + (i % 4) * 2.8;
    bird.userData.r = 9 + (i % 3) * 5;
    bird.userData.spd = 0.28 + (i % 3) * 0.08;
    bird.userData.ph = i * 1.3;
    group.add(bird);
    return bird;
  });
  // Golden-hour drifting sea-breeze pollen / spray sparkles
  const breezeCnt = 85;
  const breezePos = new Float32Array(breezeCnt * 3);
  for (let i = 0; i < breezeCnt; i++) {
    breezePos[i * 3] = (rng() - 0.3) * 58;
    breezePos[i * 3 + 1] = 0.4 + rng() * 6.5;
    breezePos[i * 3 + 2] = (rng() - 0.5) * 20;
  }
  const breezeGeo = new THREE.BufferGeometry();
  breezeGeo.setAttribute('position', new THREE.BufferAttribute(breezePos, 3));
  const breezeMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uT: { value: 0 } },
    vertexShader: `uniform float uT; varying float vA;
      void main(){
        vec3 p = position;
        p.x += sin(uT * 0.45 + position.z * 0.6 + position.y) * 1.4;
        p.y += sin(uT * 0.8 + position.x * 0.4) * 0.45;
        vA = 0.35 + 0.45 * sin(uT * 1.9 + position.x * 1.3 + position.z);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(52.0 / max(1.0, -mv.z), 2.0, 6.5);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `varying float vA;
      void main(){
        float d = length(gl_PointCoord - 0.5) * 2.0;
        if (d > 1.0) discard;
        gl_FragColor = vec4(vec3(1.0, 0.91, 0.65), (1.0 - d * d) * max(0.0, vA));
      }`,
  });
  const breeze = new THREE.Points(breezeGeo, breezeMat);
  breeze.frustumCulled = false;
  group.add(breeze);
  scene.add(group);

  scene.background = null;
  scene.fog = new THREE.Fog(FOG.color, FOG.near, FOG.far);
  const hemi = new THREE.HemisphereLight('#fff1d9', '#1e7898', 0.98);
  const sun = new THREE.DirectionalLight('#ffdca4', 3.35);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 16, bottom: -16, near: 1, far: 90 });
  const fill = new THREE.DirectionalLight('#8ec8ff', 1.15); fill.position.set(26, 10, -18);
  scene.add(hemi, sun, sun.target, fill);

  return {
    ocean, sun,
    setIsles: ocean.userData.setIsles,
    setChapter(ch = 1) {
      const th = CHAPTER_THEMES[ch] || CHAPTER_THEMES[1];
      sky.material.uniforms.top.value.set(th.top);
      sky.material.uniforms.mid.value.set(th.mid);
      sky.material.uniforms.hor.value.set(th.hor);
      sky.material.uniforms.uStorm.value = th.storm;
      ocean.material.uniforms.uDeep.value.set(...th.deep);
      ocean.material.uniforms.uShallow.value.set(...th.shallow);
      scene.fog.color.set(th.fog);
      sun.color.set(th.sun);
      sun.intensity = th.sunInt;
      hemi.color.set(th.hemiSky);
      hemi.groundColor.set(th.hemiGnd);
    },
    // Keep the shadow box & ambient breeze centred on the action.
    follow(x, z) { sun.target.position.set(x, 0, z); sun.position.set(x - 16, 26, z + 18); breeze.position.set(x * 0.65, 0, z * 0.5); },
    update(t) {
      windTime.value = t;
      sky.material.uniforms.uT.value = t;
      ocean.material.uniforms.t.value = t;
      breezeMat.uniforms.uT.value = t;
      lh.userData.pivot.rotation.y = t * 0.35;
      for (const bird of gulls) {
        const a = t * bird.userData.spd + bird.userData.ph;
        bird.position.set(
          bird.userData.cx + Math.cos(a) * bird.userData.r,
          bird.userData.y + Math.sin(t * 1.1 + bird.userData.ph) * 0.55,
          bird.userData.cz + Math.sin(a) * bird.userData.r
        );
        bird.rotation.y = -a;
        const flap = Math.sin(t * 5.8 + bird.userData.ph * 2.1) * 0.42;
        bird.userData.wings[0].rotation.z = flap;
        bird.userData.wings[1].rotation.z = -flap;
      }
    },
  };
}

// ---------- islands ----------
const PLANK_COLS = ['#c78a4e', '#b87a42', '#d49a5a'];
export function buildPlatform(pl, all = []) {
  if (pl.kind === 'float') return buildFloatCrate(pl);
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
  // Sculpted two-tier grass & mossy turf lip under the walking surface
  const lip = new THREE.Mesh(new THREE.BoxGeometry(pl.w + 0.52, 0.24, pl.d + 0.52), toon('#6ac454'));
  lip.position.set(pl.x, top - 0.19, pl.z); g.add(lip);
  const underLip = new THREE.Mesh(new THREE.BoxGeometry(pl.w + 0.34, 0.22, pl.d + 0.34), toon('#4c983e'));
  underLip.position.set(pl.x, top - 0.36, pl.z); g.add(underLip);
  if (low) {
    // fill between the lip and the water so the island never looks hollow
    const body = new THREE.Mesh(new THREE.BoxGeometry(pl.w + 0.2, Math.max(0.1, top - 0.4 - OCEAN_Y), pl.d + 0.2), std('#9a8476', 0.9));
    body.position.set(pl.x, (top - 0.4 + OCEAN_Y) / 2, pl.z); g.add(body);
  }
  if (pl.kind === 'wood') {
    const n = Math.max(2, Math.floor(pl.w / 0.62));
    for (let i = 0; i < n; i++) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(pl.w / n - 0.06, 0.16, pl.d - 0.3), woodStd(PLANK_COLS[i % 3], 0.68));
      p.position.set(pl.x - pl.w / 2 + (i + 0.5) * (pl.w / n), top - 0.08 + (rng() - 0.5) * 0.02, pl.z); g.add(p);
    }
    for (const sz of [-1, 1]) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(pl.w, 0.22, 0.26), woodStd('#8a5a33', 0.74));
      beam.position.set(pl.x, top - 0.1, pl.z + sz * (pl.d / 2 - 0.1)); g.add(beam);
    }
    // Mooring bollards + draped nautical rope swags along the back edge (never blocking the camera)
    const posts = Math.max(1, Math.floor(pl.w / 2.4));
    const postZ = pl.z - pl.d / 2 - 0.22;
    const ropeMat = std('#e6cf9c', 0.85);
    let prevX = null;
    for (let i = 0; i <= posts; i++) {
      const x = pl.x - pl.w / 2 + 0.2 + i * (pl.w - 0.4) / posts;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.86, 8), woodStd('#7a4c2b', 0.8));
      post.position.set(x, top + 0.13, postZ); g.add(post);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.145, 8, 6), brassStd('#d6a240', 0.36, 0.58));
      cap.scale.y = 0.55; cap.position.set(x, top + 0.57, postZ); g.add(cap);
      if (prevX !== null) {
        const pts = [];
        for (let k = 0; k <= 6; k++) {
          const u = k / 6;
          pts.push(new THREE.Vector3(prevX + (x - prevX) * u, top + 0.44 - Math.sin(u * Math.PI) * 0.22, postZ));
        }
        const rope = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 8, 0.032, 5, false), ropeMat);
        g.add(rope);
      }
      prevX = x;
    }
  } else if (pl.kind === 'metal') {
    const plate = new THREE.Mesh(new THREE.BoxGeometry(pl.w - 0.1, 0.2, pl.d - 0.1), brassStd('#d49e3e', 0.36, 0.55));
    plate.position.set(pl.x, top - 0.1, pl.z); g.add(plate);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const rivet = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), brassStd('#8a642c', 0.4, 0.6));
      rivet.position.set(pl.x + sx * (pl.w / 2 - 0.35), top, pl.z + sz * (pl.d / 2 - 0.35)); g.add(rivet);
    }
  } else {
    // stone: chunky flagstones with chiseled trim texture & mortar relief
    const cols = Math.max(1, Math.round(pl.w / 1.6)), rows = Math.max(1, Math.round(pl.d / 1.6));
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(pl.w / cols - 0.08, 0.18, pl.d / rows - 0.08), stoneStd(rng() < 0.5 ? '#cbbca8' : '#bfae98', 0.82));
      s.position.set(pl.x - pl.w / 2 + (i + 0.5) * pl.w / cols, top - 0.09 + rng() * 0.02, pl.z - pl.d / 2 + (j + 0.5) * pl.d / rows); g.add(s);
    }
  }
  // grass tufts and flowers around the rim (gently swaying in the GPU wind!)
  for (let i = 0; i < Math.min(40, pl.w * 2); i++) {
    const side = rng() < 0.5 ? -1 : 1, along = rng() < 0.5;
    const x = along ? pl.x + (rng() - 0.5) * pl.w : pl.x + side * (pl.w / 2 + 0.1);
    const z = along ? pl.z + side * (pl.d / 2 + 0.12) : pl.z + (rng() - 0.5) * pl.d;
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.45, 5), windToon(rng() < 0.5 ? '#6cbf55' : '#8fd66e', 0.11));
    tuft.position.set(x, top + 0.05, z); tuft.rotation.z = (rng() - 0.5) * 0.6; g.add(tuft);
    if (rng() < 0.3) {
      const f = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 4), windToon(['#ff8fb1', '#fff27a', '#ffffff'][i % 3], 0.09));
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
      const prop = kind === 'palm' ? palm(rng, 2.9 + rng() * 1.0, (rng() - 0.5) * 0.5) : lantern(true);
      prop.position.set(x, top, kz); g.add(prop);
      if (kind === 'palm') {
        const brl = harborBarrel();
        brl.position.set(x + 0.42, top, kz + 0.18); brl.rotation.y = rng() * 2;
        g.add(brl);
      }
    }
  }
  return shadowed(g);
}

export function buildGear(gear) {
  const g = new THREE.Group();
  g.position.set(gear.x, gear.y, gear.z);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(gear.r, gear.r, 0.35, 24), brassStd('#e4b04e', 0.34, 0.6)); g.add(disc);
  const teeth = 12;
  for (let i = 0; i < teeth; i++) {
    const t = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.33, 0.45), brassStd('#c99438', 0.38, 0.58));
    const a = i / teeth * Math.PI * 2; t.position.set(Math.cos(a) * (gear.r + 0.15), 0, Math.sin(a) * (gear.r + 0.15)); t.rotation.y = -a; g.add(t);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.45, 12), woodStd('#7a4c2b', 0.72)); g.add(hub);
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
  head.add(eye(-0.15, 0.04, 0.37), eye(0.15, 0.04, 0.37));
  cheeks(head, -0.1, 0.37, '#ff9a7a');
  const crown = new THREE.Group(); crown.position.y = 1.62; body.add(crown);
  const rayMat = glow('#ffcf3a', 1.6);
  for (let i = 0; i < 7; i++) {
    const r = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.32, 6), rayMat);
    const a = (i - 3) * 0.33; r.position.set(Math.sin(a) * 0.3, Math.cos(a) * 0.1 + 0.08 - 0.1, -0.05); r.rotation.z = -a; crown.add(r);
  }
  const scarf = outlined(new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.08, 8, 20), toon('#e8442f'))); scarf.rotation.x = Math.PI / 2; scarf.position.y = 0.86; body.add(scarf);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.42, 0.06), toon('#e8442f')); tail.position.set(0.18, 0.68, -0.34); tail.rotation.set(0.5, 0, -0.3); body.add(tail);
  for (const s of [-1, 1]) { const a = outlined(new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.28, 4, 8), toon('#ffb83a'))); a.position.set(s * 0.44, 0.6, 0.05); a.rotation.z = s * 0.6; body.add(a); }
  const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.1, 6), std('#6b4a2e')); staff.position.set(0.58, 0.75, 0.18); staff.rotation.z = -0.25; body.add(staff);
  const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.17, 1), glow('#fff0a0', 2.5)); orb.position.set(0.72, 1.32, 0.18); body.add(orb);
  for (const s of [-1, 1]) { const f = outlined(new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), toon('#8a4a24'))); f.scale.set(1, 0.6, 1.3); f.position.set(s * 0.18, 0.08, 0.05); body.add(f); }
  g.userData = { body, orb, crown, head, color: '#ffc94a' };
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
  head.add(eye(-0.14, 0.02, 0.34), eye(0.14, 0.02, 0.34));
  cheeks(head, -0.11, 0.33, '#ff9fb4');
  const hood = outlined(new THREE.Mesh(new THREE.SphereGeometry(0.47, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.62), toon('#1f93c0')), 0.04); hood.position.y = 1.2; hood.rotation.x = -0.35; body.add(hood);
  const curl = outlined(new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.07, 8, 16, Math.PI * 1.5), toon('#e6fbff'))); curl.position.set(0, 1.72, -0.12); curl.rotation.set(0, Math.PI / 2, 0.6); body.add(curl);
  for (const s of [-1, 1]) { const a = outlined(new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.26, 4, 8), toon('#2fb6d6'))); a.position.set(s * 0.42, 0.62, 0.08); a.rotation.z = s * 0.7; body.add(a); }
  const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.2, 0.26, 14), new THREE.MeshStandardMaterial({ color: '#ffd25a', roughness: 0.35, metalness: 0.3, emissive: '#5fe6ff', emissiveIntensity: 0.4 }));
  bell.position.set(-0.64, 0.48, 0.22); body.add(bell);
  const shell = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.22, 8), toon('#ff9fb4')); shell.position.set(0.2, 1.45, 0.3); shell.rotation.z = -0.6; body.add(shell);
  g.userData = { body, bell, head, color: '#5fe6ff' };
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
const GradeShader = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv;\nvoid main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
void main(){ vec4 c = texture2D(tDiffuse,vUv);
  // Subtle filmic contrast & warm-highlight / cool-shadow studio split-grade
  c.rgb = mix(c.rgb, smoothstep(-0.02, 1.02, c.rgb), 0.18);
  float v = smoothstep(1.08, .34, length(vUv-.5)*1.22); c.rgb *= mix(.78,1.,v);
  c.rgb *= vec3(1.02,1.005,.985); gl_FragColor = c; }`,
};

// level 2 = glow + shadows, 1 = shadows only, 0 = neither. Steps down when the TV can't hold ~45 fps.
export function createLook(renderer, scene, camera, { quality } = {}) {
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  // Bake a Studio Golden-Hour IBL Environment Map so brass gears, bells, mirrors & crystals reflect sky & sunset!
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.add(makeSky());
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;
    scene.environmentIntensity = 0.72;
    pmrem.dispose();
  } catch {}

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(640, 360), 0.36, 0.50, 1.04);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  composer.addPass(new ShaderPass(GradeShader));
  let level = quality === 'low' ? 0 : quality === 'med' ? 1 : 2;
  let bloomBoost = 0;
  const locked = !!quality;
  let frames = 0, slow = 0, windowStart = 0;
  const apply = () => { renderer.shadowMap.enabled = level >= 1; scene.traverse((o) => { if (o.material && o.isMesh) o.material.needsUpdate = true; }); };
  if (level < 2) apply();
  return {
    get level() { return level; },
    pulseBloom(amount = 0.35) { bloomBoost = Math.max(bloomBoost, amount); },
    setSize(w, h) { composer.setSize(w, h); bloom.resolution.set(Math.max(1, w / 2), Math.max(1, h / 2)); },
    render(dt, now) {
      if (bloomBoost > 0) {
        bloomBoost = Math.max(0, bloomBoost - dt * 1.8);
        bloom.strength = 0.42 + bloomBoost;
      } else {
        bloom.strength = 0.42;
      }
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
      const b = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0 - 0.06, h / rows - 0.06, 0.45), stoneStd(['#b5a593', '#a8988a', '#c2b3a0'][Math.floor(rng() * 3)], 0.85));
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
    const wood = woodStd('#8a5a33', 0.74);
    const n = Math.max(2, Math.round(len / 1.6));
    for (let i = 0; i <= n; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1.1, 6), wood); const t = -len / 2 + i * len / n; p.position.set(along === 'z' ? 0 : t, 0.55, along === 'z' ? t : 0); g.add(p); }
    box(0.12, 0.12, len, wood, 0, 1.05); box(0.1, 0.1, len, wood, 0, 0.6);
    return shadowed(g);
  }
  if (w.kind === 'gate') {
    // brass portcullis between stone posts; the bars slide down into the deck when it opens
    posts(VIS_H - 0.2, stoneStd('#b7aa9a', 0.82), 0.28);
    const brass = brassStd('#d9a441', 0.34, 0.6);
    for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), brass); c.position.set(along === 'z' ? 0 : s * len / 2, VIS_H - 0.05, along === 'z' ? s * len / 2 : 0); g.add(c); }
    const bars = new THREE.Group(); g.add(bars);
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
  const body = new THREE.Mesh(new THREE.BoxGeometry(pl.w, 0.9, pl.d), woodStd('#c48a4b', 0.7)); body.position.set(pl.x, top - 0.45, pl.z); g.add(body);
  for (const y of [top - 0.14, top - 0.8]) { const band = new THREE.Mesh(new THREE.BoxGeometry(pl.w + 0.04, 0.1, pl.d + 0.04), woodStd('#7a4c2b', 0.78)); band.position.set(pl.x, y, pl.z); g.add(band); }
  for (const s of [-1, 1]) { const slat = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.85, pl.d + 0.04), woodStd('#8a5a33', 0.75)); slat.position.set(pl.x + s * (pl.w / 2 - 0.06), top - 0.45, pl.z); g.add(slat); }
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
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.3, 12), stoneStd('#b7aa9a', 0.82)); base.position.y = 0.15; g.add(base);
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 1.1, 12), brassStd('#d9a441', 0.34, 0.6)); tank.position.y = 0.85; g.add(tank);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.06, 6, 14), std('#e0504a', 0.5)); wheel.position.set(0, 1.55, 0); wheel.rotation.x = Math.PI / 2; g.add(wheel);
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.7, 8), brassStd('#c99438', 0.36, 0.58)); spout.position.set(0.45, 1.05, 0); spout.rotation.z = Math.PI / 2; g.add(spout);
  const gem = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), glow('#5fe6ff', 1)); gem.position.y = 1.55; g.add(gem);
  g.userData = { wheel, gem };
  return shadowed(g);
}

export function buildBellPost(b, floor) {
  const g = new THREE.Group(); g.position.set(b.x, floor, b.z);
  const wood = woodStd('#7a4c2b', 0.76);
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.9, 6), wood); p.position.set(s * 0.55, 0.95, 0); g.add(p); }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.12, 0.14), wood); beam.position.y = 1.9; g.add(beam);
  const pivot = new THREE.Group(); pivot.position.y = 1.85; g.add(pivot);
  const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.42, 0.6, 16, 1, true), new THREE.MeshStandardMaterial({ color: '#e2b04a', roughness: 0.28, metalness: 0.55, emissive: '#ffb000', emissiveIntensity: 0, side: THREE.DoubleSide }));
  bell.position.y = -0.32; pivot.add(bell);
  g.userData = { pivot, bell };
  return shadowed(g);
}

// Mirror on a turntable. o: 0 = '/', 1 = '\\' in the x-z plane (matches traceMirrorBeam).
export const mirrorYaw = (o) => (o === 0 ? Math.PI / 4 : -Math.PI / 4);
export function buildMirror(m, y, floor) {
  const g = new THREE.Group(); g.position.set(m.x, floor, m.z);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.3, 14), brassStd('#d9a441', 0.34, 0.6)); base.position.y = 0.15; g.add(base);
  const turn = new THREE.Group(); turn.position.y = 0.3; g.add(turn);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.7, 0.14), woodStd('#7a4c2b', 0.75)); frame.position.y = y - floor - 0.3; turn.add(frame);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.5, 0.16), new THREE.MeshStandardMaterial({ color: '#e8f8ff', roughness: 0.04, metalness: 0.85, emissive: '#9fdcff', emissiveIntensity: 0.22 })); glass.position.copy(frame.position); turn.add(glass);
  turn.rotation.y = mirrorYaw(m.o);
  g.userData = { turn };
  return shadowed(g);
}

// Glowing crystal sconce: gold lock target or purple storm crystal.
export function buildTargetCrystal(o, y, floor, storm) {
  const g = new THREE.Group(); g.position.set(o.x, floor, o.z);
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.55, y - floor - 0.4, 10), stoneStd(storm ? '#6a6080' : '#b7aa9a', 0.82)); ped.position.y = (y - floor - 0.4) / 2; g.add(ped);
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), new THREE.MeshStandardMaterial({ color: storm ? '#c8a0ff' : '#fff3b0', emissive: storm ? '#8a3cff' : '#ffb000', emissiveIntensity: 0.6, roughness: 0.15, metalness: 0.1 }));
  gem.scale.y = 1.4; gem.position.y = y - floor; g.add(gem);
  g.userData = { gem };
  return shadowed(g);
}

export function buildSunPad(rig, floor) {
  const g = new THREE.Group(); g.position.set(rig.padX, floor + 0.04, rig.padZ);
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.95, 0.12, 24), brassStd('#d9a441', 0.32, 0.6)); g.add(disc);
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

// ---------- Maelstrom Wave-Rider Co-op Set-Piece 3D Props ----------

// Curling Turquoise Tidal Wave-Sled ridden together by Tide (bow) & Lumie (stern turret)
export function buildWaveSled() {
  const g = new THREE.Group();
  const bodyMat = rimToon('#1fb4dc');
  const deepMat = rimToon('#147ea6');
  const foamMat = new THREE.MeshBasicMaterial({ color: '#effdff' });

  // Broad sculpted wave swell base
  const swell = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 2.05, 0.42, 24), deepMat);
  swell.scale.set(1.38, 1, 0.92);
  swell.position.set(-0.15, 0.14, 0);
  g.add(swell);

  // Sweeping curling wave crest deck
  const deck = new THREE.Mesh(new THREE.SphereGeometry(1.45, 24, 16), bodyMat);
  deck.scale.set(1.55, 0.34, 0.98);
  deck.position.set(0.05, 0.30, 0);
  g.add(deck);

  // Sculpted barrel curl lip rising behind Lumie at the stern!
  const curl = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.24, 10, 22, Math.PI * 0.85), bodyMat);
  curl.rotation.set(0, 0, Math.PI * 0.58);
  curl.scale.set(1, 1, 1.35);
  curl.position.set(-0.95, 0.55, 0);
  g.add(curl);

  // Crisp sea-foam bow curl & twin trailing V-wake ribbons
  const bowFoam = new THREE.Mesh(new THREE.TorusGeometry(1.32, 0.13, 8, 22, Math.PI * 1.05), foamMat);
  bowFoam.rotation.set(Math.PI / 2, 0, -Math.PI / 2);
  bowFoam.scale.set(1.05, 1.45, 1);
  bowFoam.position.set(0.55, 0.22, 0);
  g.add(bowFoam);

  const wakeFinL = new THREE.Mesh(new THREE.ConeGeometry(0.24, 2.6, 8), foamMat);
  wakeFinL.rotation.set(0, 0.26, Math.PI / 2);
  wakeFinL.position.set(-1.65, 0.12, -1.05);
  const wakeFinR = wakeFinL.clone();
  wakeFinR.rotation.set(0, -0.26, Math.PI / 2);
  wakeFinR.position.set(-1.65, 0.12, 1.05);
  g.add(wakeFinL, wakeFinR);

  // Lumie's 360-degree Golden Sun-Sight Aiming Laser & Reticle!
  const aimPivot = new THREE.Group();
  aimPivot.position.set(-0.86, 0.62, -0.34);
  const sightMat = new THREE.MeshBasicMaterial({ color: '#ffd84d', transparent: true, opacity: 0.52, depthWrite: false });
  const ray = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.035, 0.08), sightMat);
  ray.position.set(4.5, 0, 0);
  const reticle = new THREE.Mesh(
    new THREE.RingGeometry(0.42, 0.56, 24),
    new THREE.MeshBasicMaterial({ color: '#ffe875', transparent: true, opacity: 0.82, side: THREE.DoubleSide, depthWrite: false })
  );
  reticle.rotation.x = -Math.PI / 2;
  reticle.position.set(8.8, -0.35, 0);
  aimPivot.add(ray, reticle);
  g.add(aimPivot);

  // Bell Boost aura ring
  const boostRing = new THREE.Mesh(
    new THREE.RingGeometry(1.8, 2.25, 28),
    new THREE.MeshBasicMaterial({ color: '#7ef6ff', transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false })
  );
  boostRing.rotation.x = -Math.PI / 2;
  boostRing.position.y = 0.08;
  boostRing.visible = false;
  g.add(boostRing);

  g.userData = { aimPivot, reticle, boostRing, bowFoam, wakeFinL, wakeFinR };
  g.visible = false;
  return g;
}

// Jagged Basalt Storm-Reef Spire OR Grand Stone & Brass Solar Sea-Archway!
export function buildWaveObstacle(obs) {
  const g = new THREE.Group();
  g.position.set(obs.x, 0, obs.z);
  if (obs.kind === 'reef') {
    const rockMat = stoneStd('#46425a', 0.85);
    const s1 = new THREE.Mesh(new THREE.ConeGeometry(0.92, 2.05, 7), rockMat);
    s1.position.set(0, 0.55, 0); s1.rotation.z = -0.14;
    const s2 = new THREE.Mesh(new THREE.ConeGeometry(0.65, 1.45, 6), rockMat);
    s2.position.set(0.55, 0.35, 0.42); s2.rotation.set(0.2, 0.4, 0.18);
    const s3 = new THREE.Mesh(new THREE.ConeGeometry(0.58, 1.30, 6), rockMat);
    s3.position.set(-0.48, 0.28, -0.38); s3.rotation.z = 0.22;
    const foam = new THREE.Mesh(
      new THREE.RingGeometry(1.05, 1.52, 22),
      new THREE.MeshBasicMaterial({ color: '#e6fcff', transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false })
    );
    foam.rotation.x = -Math.PI / 2; foam.position.y = 0.04;
    const mine = new THREE.Mesh(new THREE.OctahedronGeometry(0.30, 0), glow('#ff4da6', 2.6));
    mine.position.set(0.08, 1.52, 0);
    g.add(s1, s2, s3, foam, mine);
    g.userData = { kind: 'reef', foam, mine };
    return shadowed(g);
  }

  // Grand Stone & Brass Solar Sea-Archway spanning the Maelstrom Strait!
  const stMat = stoneStd('#b8aba0', 0.82);
  const brMat = brassStd('#e2b04a', 0.30, 0.65);
  for (const s of [-1, 1]) {
    const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.05, 5.4, 10), stMat);
    pil.position.set(0, 2.1, s * 4.9);
    const trim = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.11, 8, 18), brMat);
    trim.rotation.x = Math.PI / 2; trim.position.set(0, 4.3, s * 4.9);
    g.add(pil, trim);
  }
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.65, 10.8), stMat);
  lintel.position.set(0, 4.75, 0);
  const gimbal = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.10, 8, 22), brMat);
  gimbal.rotation.y = Math.PI / 2; gimbal.position.set(0, 4.1, 0);
  const buoyMat = glow('#ffcf3a', 2.4);
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), buoyMat);
  crystal.scale.y = 1.35; crystal.position.set(0, 4.1, 0);

  // Crackling Storm-Lightning Barrier across the channel until Lumie BEAMs the Solar Buoy!
  const barrier = new THREE.Mesh(
    new THREE.PlaneGeometry(9.2, 3.8),
    new THREE.MeshBasicMaterial({ color: '#ff4da6', transparent: true, opacity: 0.36, side: THREE.DoubleSide, depthWrite: false })
  );
  barrier.rotation.y = Math.PI / 2;
  barrier.position.set(0, 1.9, 0);

  g.add(lintel, gimbal, crystal, barrier);
  g.userData = { kind: 'buoy', crystal, gimbal, buoyMat, barrier };
  return shadowed(g);
}

// Swooping Aerial Clockwork Storm-Skimmer Interceptor Drone
export function buildStormSkimmer() {
  const g = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.SphereGeometry(0.52, 16, 12), std('#4b5c88', 0.36, { metalness: 0.48 }));
  hull.scale.set(1.45, 0.72, 0.95);
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.50, 0.065, 6, 18), brassStd('#e2b04a', 0.28, 0.65));
  belt.rotation.x = Math.PI / 2;
  belt.scale.set(1.38, 0.92, 1);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 0.45, 8), brassStd('#e2b04a', 0.28, 0.65));
  mast.position.y = 0.42;
  const rotor = new THREE.Group();
  rotor.position.y = 0.64;
  const bladeMat = glow('#9ef4ff', 2.6);
  for (let i = 0; i < 2; i++) {
    const bl = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.035, 0.16), bladeMat);
    bl.rotation.y = (i * Math.PI) / 2;
    rotor.add(bl);
  }
  const eyeMat = glow('#ff4da6', 3.4);
  for (const s of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), eyeMat);
    eye.position.set(-0.62, 0.04, s * 0.20);
    g.add(eye);
  }
  g.add(hull, belt, mast, rotor);
  g.userData = { rotor };
  return shadowed(g);
}
