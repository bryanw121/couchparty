// Renderer, sky, sea, materials and the quality ladder for the realistic harbour.
import * as THREE from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { Water } from 'three/addons/objects/Water.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export const SEA = -1.6;
export const uTime = { value: 0 };
// Things the scenery reacts to: both heroes (xyz) and the last wave (x, z, radius, strength)
export const uHeroes = { value: [new THREE.Vector3(0, -99, 0), new THREE.Vector3(0, -99, 0)] };
export const uWave = { value: new THREE.Vector4(0, 0, 0, 0) };
const RIPPLES = 8;
const uRip = { value: Array.from({ length: RIPPLES }, () => new THREE.Vector4(0, 0, 99, 0)) };
let ripNext = 0;
export function ripple(x, z, power = 1) { uRip.value[ripNext++ % RIPPLES].set(x, z, 0, power); }

export const NOISE = /* glsl */`
float h31(vec3 p){ p = fract(p * 0.3183099 + .1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * vn(p); p *= 2.03; a *= .5; } return s; }
vec3 hue(float h){ return clamp(abs(fract(h + vec3(0., .667, .333)) * 6. - 3.) - 1., 0., 1.); }`;

// The same soft noise, baked once into a tiling picture: one lookup instead of dozens of sums per pixel.
const bakeNoise = () => {
  const N = 512, C = 16, d = new Uint8Array(N * N); let n = 91; const R = () => (n = (n * 16807) % 2147483647) / 2147483647, oct = [0, 1, 2, 3].map((o) => Float32Array.from({ length: (C << o) ** 2 }, R));
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let s = 0, a = 0.5; for (let o = 0; o < 4; o++, a *= 0.5) { const c = C << o, u = (x / N) * c, v = (y / N) * c, i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, p = f * f * (3 - 2 * f), q = g * g * (3 - 2 * g), l = oct[o], i1 = (i + 1) % c, j1 = (j + 1) % c; s += a * ((l[j * c + i] * (1 - p) + l[j * c + i1] * p) * (1 - q) + (l[j1 * c + i] * (1 - p) + l[j1 * c + i1] * p) * q); } d[y * N + x] = s * 255; }
  const t = new THREE.DataTexture(d, N, N, THREE.RedFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
};
let baked = null;
export const uNoise = { get value() { return (baked ||= bakeNoise()); } };

export const LEVELS = {
  high: { dpr: 1.5, shadow: 2048, reflect: true, bloom: true, glass: true, grass: 900, rocks: 1 },
  med: { dpr: 1.25, shadow: 1024, reflect: false, bloom: true, glass: false, grass: 600, rocks: 1 },
  low: { dpr: 0.9, shadow: 1024, reflect: false, bloom: false, glass: false, grass: 250, rocks: 0.6 },
  min: { dpr: 0.6, shadow: 1024, reflect: false, bloom: false, glass: false, grass: 120, rocks: 0.6 },
};
export const ORDER = Object.keys(LEVELS);

export async function createGfx(host, base = 'a/', suffix = '', onProgress = () => {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  host.appendChild(renderer.domElement);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.85;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(43, 1, 0.3, 1600);
  const manager = new THREE.LoadingManager(); manager.onProgress = (_, n, total) => onProgress(n / total);

  // late golden hour, sun behind and left of the camera so faces are lit
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(68), THREE.MathUtils.degToRad(-32));
  // painted sky: warm horizon, deep blue overhead, slow streaky clouds; uDusk fades it to night for the ending
  const uDusk = { value: 0 };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { uT: uTime, uDusk, uSun: { value: sunDir } }, vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: NOISE + `varying vec3 vD; uniform float uT, uDusk; uniform vec3 uSun; void main(){ vec3 d = normalize(vD); float h = max(d.y, 0.); vec3 day = mix(vec3(.98, .74, .56), mix(vec3(.5, .64, .8), vec3(.1, .28, .6), smoothstep(.12, .7, h)), smoothstep(.0, .13, h));
      vec3 dusk = mix(vec3(.62, .25, .2), mix(vec3(.13, .12, .26), vec3(.012, .02, .07), smoothstep(.1, .6, h)), smoothstep(0., .22, h)); vec2 p = d.xz / (h + .14); float c = smoothstep(.46, .78, fbm(vec3(p.x * .9 + uT * .006, p.y * 2.2, 3.))) * smoothstep(.015, .16, h);
      day = mix(day, mix(vec3(1.05, .8, .62), vec3(1.05, .98, .92), smoothstep(.1, .5, h)), c * .8); dusk = mix(dusk, vec3(.5, .22, .22), c * .4); float st = step(.9985, h31(floor(d * 420.))) * smoothstep(.15, .5, h); vec3 col = mix(day, dusk + st * (1. - c), uDusk);
      col += vec3(1., .7, .4) * pow(max(dot(d, uSun), 0.), 90.) * 2. * (1. - uDusk); gl_FragColor = vec4(col, 1.); }` })); sky.frustumCulled = false; sky.renderOrder = 8; /* last, so only the visible sky is painted */ scene.add(sky);
  const sun = new THREE.DirectionalLight('#ffd8a8', 3.2); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -23, right: 23, top: 21, bottom: -19, near: 1, far: 150 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
  scene.add(sun, sun.target);
  scene.fog = new THREE.FogExp2('#c9b9a8', 0.004);

  const tl = new THREE.TextureLoader(manager);
  const tex = async (f, srgb) => { const t = await tl.loadAsync(base + f + suffix); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  const names = ['plank', 'grass', 'tiles', 'wall', 'block', 'floor', 'rock'];
  const [wn, hdr, ...sets] = await Promise.all([
    tex('waternormals.jpg'), new HDRLoader(manager).loadAsync(base + 'sky.hdr' + suffix),
    ...names.map((n) => Promise.all([tex(n + '_c.webp', true), tex(n + '_n.webp'), tex(n + '_r.webp')])),
  ]);
  hdr.mapping = THREE.EquirectangularReflectionMapping;
  const relight = () => { const pm = new THREE.PMREMGenerator(renderer), old = scene.environment; scene.environment = pm.fromEquirectangular(hdr).texture; pm.dispose(); old?.dispose(); }; relight(); scene.environmentIntensity = 0.45;
  const mats = {};
  names.forEach((n, i) => { const [map, normalMap, arm] = sets[i]; mats[n] = new THREE.MeshStandardMaterial({ map, normalMap, aoMap: arm, roughnessMap: arm, metalnessMap: arm }); });

  for (const k of ['map', 'normalMap', 'roughnessMap']) { mats.rock[k].flipY = false; mats.rock[k].needsUpdate = true; } // these came out of a glTF file

  // sea: planar reflections plus rings that spread from splashes; a cheap lit version for lower quality
  const seaGeo = new THREE.PlaneGeometry(1000, 1000);
  const water = new Water(seaGeo, { textureWidth: 512, textureHeight: 512, waterNormals: wn, sunDirection: sunDir.clone(), sunColor: 0xffe2b8, waterColor: 0x16697a, distortionScale: 2.4, fog: true });
  water.material.uniforms.size.value = 3.2; water.material.uniforms.uRip = uRip;
  water.material.fragmentShader = `uniform vec4 uRip[${RIPPLES}];\n` + water.material.fragmentShader.replace('vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );', `vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );
    for (int i = 0; i < ${RIPPLES}; i++) { vec2 rd = worldPosition.xz - uRip[i].xy; float rl = length(rd), age = uRip[i].z;
      float band = exp(-pow((rl - age * 3.2) * 1.3, 2.0)) * uRip[i].w * exp(-age * 0.9);
      surfaceNormal.xz += rd / max(rl, .01) * sin((rl - age * 3.2) * 6.0) * band * 1.4; }
    surfaceNormal = normalize(surfaceNormal);`);
  const wn2 = wn.clone(); wn2.repeat.set(160, 160); wn2.needsUpdate = true;
  const plainSea = new THREE.Mesh(seaGeo, new THREE.MeshStandardMaterial({ color: '#1d6678', roughness: 0.16, metalness: 0.1, normalMap: wn2, envMapIntensity: 1.6 }));
  for (const m of [water, plainSea]) { m.rotation.x = -Math.PI / 2; m.position.y = SEA; scene.add(m); }
  plainSea.receiveShadow = true;

  // The mirror image is redrawn every other frame (the ripples hide it) and never with real glass in it, which would redraw the scene again.
  const mirror = water.onBeforeRender; let turn = 0; water.onBeforeRender = (r, sc, cam) => { if (r.getRenderTarget() === grab) return; if (turn++ % 2 && !g.cut) { water.material.uniforms.eye.value.setFromMatrixPosition(cam.matrixWorld); return; } g.cut = false; g.glass?.(false); mirror.call(water, r, sc, cam); g.glass?.(true); };

  // What Tide's body bends: a copy of the picture so far, taken just before Tide is drawn. (three.js would draw the whole scene a second time.)
  const grab = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const uGrab = { transmissionSamplerMap: { value: grab.texture }, transmissionSamplerSize: { value: new THREE.Vector2() } };
  const takeGrab = () => {
    const rt = renderer.getRenderTarget(), props = renderer.properties, from = rt && props.get(rt); if (!rt || !from) return;
    if (grab.width !== rt.width || grab.height !== rt.height) { grab.setSize(rt.width, rt.height); uGrab.transmissionSamplerSize.value.set(rt.width, rt.height); }
    renderer.initRenderTarget(grab); const gl = renderer.getContext(), src = from.__webglMultisampledFramebuffer || from.__webglFramebuffer, dst = props.get(grab).__webglFramebuffer;
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, src); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, dst); gl.blitFramebuffer(0, 0, rt.width, rt.height, 0, 0, rt.width, rt.height, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    renderer.state.bindFramebuffer(gl.FRAMEBUFFER, null); renderer.state.bindFramebuffer(gl.FRAMEBUFFER, src);
    renderer.state.bindTexture(gl.TEXTURE_2D, props.get(grab.texture).__webglTexture); gl.generateMipmap(gl.TEXTURE_2D);
  };

  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { samples: 4, type: THREE.HalfFloatType }));
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.32, 0.45, 0.95); composer.addPass(bloom); composer.addPass(new OutputPass());

  const listeners = [];
  const g = { relight, uGrab, takeGrab,
    renderer, scene, camera, sun, sunDir, sky, mats, wn, manager, base, suffix, level: 'high', water, uDusk,
    onQuality(fn) { listeners.push(fn); fn(LEVELS[g.level]); },
    size(w, h) {
      const q = LEVELS[g.level], dpr = Math.min(g.dprCap || window.devicePixelRatio || 1, q.dpr, q.dpr * Math.sqrt((1920 * 1080) / (w * h))); // a 4K page draws no more pixels than an HD one
      renderer.setPixelRatio(dpr); renderer.setSize(w, h); composer.setPixelRatio(dpr); composer.setSize(w, h);
      camera.aspect = w / h; camera.updateProjectionMatrix(); g.w = w; g.h = h;
    },
    setQuality(level) {
      g.level = level; const q = LEVELS[level];
      water.visible = q.reflect; plainSea.visible = !q.reflect;
      if (sun.shadow.mapSize.x !== q.shadow) { sun.shadow.mapSize.set(q.shadow, q.shadow); sun.shadow.map?.dispose(); sun.shadow.map = null; }
      listeners.forEach((fn) => fn(q)); if (g.w) g.size(g.w, g.h);
    },
    follow(x, y, z) { const q = 0.5; sun.target.position.set(Math.round(x / q) * q, Math.round(y / q) * q, Math.round(z / q) * q); sun.position.copy(sun.target.position).addScaledVector(sunDir, 70); },
    render(dt) {
      water.material.uniforms.time.value = uTime.value * 0.6; wn2.offset.set(uTime.value * 0.006, uTime.value * 0.01);
      for (const r of uRip.value) r.z += dt;
      if (LEVELS[g.level].bloom) composer.render(dt); else renderer.render(scene, camera);
    },
  };
  g.setQuality('high');
  return g;
}
