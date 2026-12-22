// The wide land around the town: ground, woods, grass that follows the heroes, and everything built at the far places.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { NOISE, uNoise, SEA, uTime, uHeroes, uWave } from './gfx.js';
import { LAND, landGrid, landAt, slopeAt, roadDist, SPOTS, fbm2 } from '../../src/games/coop-land.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), clamp = THREE.MathUtils.clamp, damp = THREE.MathUtils.damp, rnd = Math.random;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// Leafy cards: a painted sprig with see-through gaps, so a tree is a few dozen quads instead of thousands of leaves.
function sprig(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); let n = kind ? 77 : 31; const R = () => (n = (n * 16807) % 2147483647) / 2147483647;
  if (kind) { // a fir bough: a stem with side twigs, each thick with short needles of mixed greens
    const twig = (px, py, dir, len, w) => { x.strokeStyle = '#3d3122'; x.lineWidth = w; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.sin(dir) * len, py - Math.cos(dir) * len); x.stroke(); for (let k = 2; k < len; k += 1.5) for (const s of [-1, 1]) { const a = dir + s * (0.55 + R() * 0.55), l = 9 + R() * 9, g = 58 + R() * R() * 95, bx = px + Math.sin(dir) * k, by = py - Math.cos(dir) * k; x.strokeStyle = `rgb(${g * (0.5 + R() * 0.2) | 0},${g | 0},${g * 0.5 | 0})`; x.lineWidth = 1.5 + R(); x.beginPath(); x.moveTo(bx, by); x.lineTo(bx + Math.sin(a) * l, by - Math.cos(a) * l); x.stroke(); } };
    twig(128, 254, 0, 225, 5); for (let k = 0; k < 9; k++) for (const s of [-1, 1]) twig(128, 236 - k * 22 - (s > 0 ? 9 : 0), s * (1.0 - k * 0.035 + (R() - 0.5) * 0.2), (1 - k / 10.5) * 112 * (0.8 + R() * 0.3), 2.5);
  } else for (let k = 0; k < 330; k++) { const a = R() * 6.28, r = Math.sqrt(R()) * 108, g = 95 + R() * 90; x.save(); x.translate(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); x.rotate(R() * 6.28); x.fillStyle = `rgb(${g * 0.72 | 0},${g | 0},${g * 0.4 | 0})`; x.beginPath(); x.ellipse(0, 0, 5.4, 13, 0, 0, 7); x.fill(); x.restore(); }
  // spread colour under the clear pixels so edges don't turn black at a distance
  const d = x.getImageData(0, 0, 256, 256); for (let i = 0; i < d.data.length; i += 4) if (d.data[i + 3] < 40) { d.data[i] = kind ? 34 : 88; d.data[i + 1] = kind ? 66 : 118; d.data[i + 2] = kind ? 30 : 48; d.data[i + 3] = 1; }
  x.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

// Leaves and trunks between the camera and a hero thin out, so a forest never hides them.
const CLEAR = `#include <alphatest_fragment>
      { float cut = 1.4 - distance(vWp, cameraPosition) * .4; for (int i = 0; i < 2; i++) { vec3 a = uH[i] + vec3(0., 1., 0.) - cameraPosition, w = vWp - cameraPosition; float t = dot(w, a) / dot(a, a); if (t > 0. && t < .97) cut = max(cut, 1.5 - length(w - a * t) * .75); } if (cut > .02 && cut > fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584))))) discard; }`;

export function createLand(g, fx, level, kit) {
  const { scene, mats } = g, { texBox, put, cells, inst, T, std, lit, bright, wash, tick, rock, dark, brass, iron, trim, blade, grassM, map } = kit;
  let seed = 9; const R = (a = 0, b = 1) => a + ((seed = (seed * 16807) % 2147483647) / 2147483647) * (b - a);

  // ===== ground =====
  const { h, NX, NZ } = landGrid(), C = 22;
  const groundM = new THREE.MeshStandardMaterial({ map: mats.grass.map, normalMap: mats.grass.normalMap, roughness: 0.95, normalScale: new THREE.Vector2(0.8, 0.8) });
  groundM.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { uT: uTime, tRock: { value: mats.rock.map }, tRoad: { value: mats.floor.map }, tN: uNoise });
    sh.vertexShader = 'attribute vec2 aMix; varying vec2 vMix; varying vec3 vWp, vWn;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vMix = aMix; vWp = position; vWn = normal;');
    sh.fragmentShader = 'uniform sampler2D tRock, tRoad, tN; uniform float uT; varying vec2 vMix; varying vec3 vWp, vWn;\n' + NOISE + '\n' + sh.fragmentShader.replace('#include <map_fragment>', `
      vec3 wn = normalize(vWn); float n1 = texture2D(tN, vWp.xz * .0069).r, n2 = texture2D(tN, (vWp.xz * mat2(.8, .6, -.6, .8)) * .056).r;
      vec3 gr = texture2D(map, vMapUv).rgb * .55 + texture2D(map, vMapUv * .23 + .37).rgb * .45; gr *= mix(vec3(1.05, 1.6, .75), vec3(1.75, 1.8, .85), smoothstep(.35, .65, n1)); gr *= .82 + n2 * .4;
      vec3 rk = texture2D(tRock, abs(wn.x) > abs(wn.z) ? vWp.zy * .13 : vWp.xy * .13).rgb * vec3(1.25, 1.15, 1.02);
      vec3 sd = vec3(.62, .47, .3) * (.8 + n2 * .35 + .1 * sin(vWp.x * 3. + n1 * 30.));
      vec3 rd = mix(texture2D(tRoad, vWp.xz * .28).rgb * vec3(2.1, 1.75, 1.35), sd * .85, .45);
      float steep = smoothstep(.83, .7, wn.y + (n2 - .5) * .16), beach = smoothstep(.75, .15, vWp.y + (n2 - .5) * .7), road = smoothstep(.35, .7, vMix.x + (n2 - .5) * .5);
      vec3 col = mix(gr, rd, road); col = mix(col, sd, beach * (1. - road * .6)); col = mix(col, rk, steep);
      float wet = smoothstep(-1.05, -1.5, vWp.y); col *= 1. - wet * .45;
      float edge = vWp.y + 1.6 - .16 - .1 * sin(uT * .9 + n1 * 14.); float foam = abs(edge) < .13 ? smoothstep(.13, .0, abs(edge)) * smoothstep(.36, .6, fbm(vec3(vWp.xz * 1.5, uT * .3))) : 0.;
      col = mix(col, vec3(.92, .95, .93), foam); diffuseColor.rgb *= col;`);
  };
  for (let cz = 0; cz < NZ - 1; cz += C) for (let cx = 0; cx < NX - 1; cx += C) {
    const w = Math.min(C, NX - 1 - cx), d = Math.min(C, NZ - 1 - cz), pos = [], nor = [], uv = [], mix = [], ix = []; let top = -9;
    for (let j = 0; j <= d; j++) for (let i = 0; i <= w; i++) { const x = LAND.x0 + (cx + i) * 2, z = LAND.z0 + (cz + j) * 2, y = h[(cz + j) * NX + cx + i], [sx, sz] = slopeAt(x, z), l = Math.hypot(sx, 1, sz); top = Math.max(top, y); pos.push(x, y, z); nor.push(-sx / l, 1 / l, -sz / l); uv.push(x * 0.22, z * 0.22); mix.push(1 - smooth(1.0, 2.9, roadDist(x, z)), 0); }
    if (top < -2.3) continue; // all sea bed
    for (let j = 0; j < d; j++) for (let i = 0; i < w; i++) { const a = j * (w + 1) + i, b = a + 1, c = a + w + 1, e = c + 1; if (Math.max(pos[a * 3 + 1], pos[b * 3 + 1], pos[c * 3 + 1], pos[e * 3 + 1]) > -2.6) ix.push(a, e, b, a, c, e); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setAttribute('aMix', new THREE.Float32BufferAttribute(mix, 2)); geo.setIndex(ix);
    const m = new THREE.Mesh(geo, groundM); m.receiveShadow = true; m.castShadow = top > 8; scene.add(m);
  }

  // ===== woods =====
  const leafM = [0, 1].map((k) => { const m = new THREE.MeshStandardMaterial({ map: sprig(k), alphaTest: 0.42, side: THREE.DoubleSide, roughness: 0.85, color: k ? '#c9d6b4' : '#e6e2b8' });
    m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, { uT: uTime, uW: uWave, uH: uHeroes }); sh.vertexShader = 'uniform float uT; uniform vec4 uW; varying vec3 vWp;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      { vec3 b = (instanceMatrix * vec4(0., 0., 0., 1.)).xyz; float k = max(position.y - .6, 0.), w = exp(-pow((length(b.xz - uW.xy) - uW.z) * .4, 2.)) * uW.w; transformed.x += (sin(uT * 1.1 + b.x + position.y) * .018 + sin(uT * 21. + position.y * 5.) * w * .05) * k; transformed.z += cos(uT * .9 + b.z) * .014 * k; vWp = (instanceMatrix * vec4(transformed, 1.)).xyz; }`);
      sh.fragmentShader = 'uniform vec3 uH[2]; varying vec3 vWp;\n' + sh.fragmentShader.replace('#include <alphatest_fragment>', CLEAR).replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n normal = normalize(vNormal);'); }; return m; });
  const card = (w, hh, mtx, nx, ny, nz) => { const p = new THREE.PlaneGeometry(w, hh).applyMatrix4(mtx), n = p.attributes.normal; for (let i = 0; i < 4; i++) { const q = V(p.attributes.position.getX(i) * 0.8 + nx, ny, p.attributes.position.getZ(i) * 0.8 + nz).normalize(); n.setXYZ(i, q.x, q.y, q.z); } return p; };
  const pine = (() => { const L = []; for (let t = 0; t < 12; t++) { const f = t / 11, y = 1.0 + f * 5.9, r = 1.95 * (1 - f * 0.88) * (t % 2 ? 0.86 : 1), n = t < 5 ? 6 : t < 9 ? 5 : 4; for (let k = 0; k < n; k++) { const a = (k / n) * 6.283 + t * 1.9 + Math.sin(k * 5 + t) * 0.2, m = new THREE.Matrix4().makeRotationY(a).multiply(new THREE.Matrix4().makeTranslation(0, y, 0)).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2 - 0.3 - (1 - f) * 0.28 + Math.sin(k * 3 + t * 2) * 0.1)).multiply(new THREE.Matrix4().makeTranslation(0, r * 0.5, 0)); L.push(card(r * 1.05, r * 1.08, m, 0, 0.35 + f * 0.4, 0)); } } for (let k = 0; k < 2; k++) L.push(card(0.6, 1.5, new THREE.Matrix4().makeRotationY(k * 1.57).multiply(new THREE.Matrix4().makeTranslation(0, 7.35, 0)), 0, 0.6, 0)); return mergeGeometries(L); })();
  const broad = (() => { const L = []; for (let k = 0; k < 34; k++) { const u = Math.acos(1 - 1.65 * ((k + 0.5) / 34)), a = k * 2.4, r = 1.15 + (k % 3) * 0.16, p = V(Math.sin(u) * Math.cos(a) * r * 1.25, 2.9 + Math.cos(u) * r * 0.9, Math.sin(u) * Math.sin(a) * r * 1.25), m = new THREE.Matrix4().makeTranslation(p.x, p.y, p.z).multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(k * 1.3, k * 2.1, k * 0.7))); L.push(card(1.35, 1.35, m, p.x * 0.4, (p.y - 2.5) * 0.7 + 0.35, p.z * 0.4)); } return mergeGeometries(L); })();
  const wild = level.trees.filter((t) => t.length > 4).slice(-level.wildTrees), lists = [[], []], cols = [[], []], trunk = [];
  for (const [x, y, z, s, k] of wild) { const p = k === 2 ? 1 : 0; lists[p].push(T(x, y - 0.1, z, R(0, 6.28), s, s * R(0.9, 1.25), s)); cols[p].push(new THREE.Color().setHSL(p ? R(0.24, 0.34) : R(0.13, 0.27), p ? 0.18 : 0.4, p ? R(0.62, 0.86) : R(0.62, 0.8))); trunk.push(T(x, y + (p ? 3.2 : 1.1) * s, z, R(0, 6), s * (p ? 0.85 : 1), s * (p ? 2.9 : 1.15), s * (p ? 0.85 : 1))); }
  const barkM = dark.clone(); barkM.onBeforeCompile = (sh) => { sh.uniforms.uH = uHeroes; sh.vertexShader = 'varying vec3 vWp;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vWp = (instanceMatrix * vec4(transformed, 1.)).xyz;'); sh.fragmentShader = 'uniform vec3 uH[2]; varying vec3 vWp;\n' + sh.fragmentShader.replace('#include <alphatest_fragment>', CLEAR); };
  const far = [cells(broad, leafM[0], lists[0], true, cols[0]), cells(pine, leafM[1], lists[1], true, cols[1]), cells(new THREE.CylinderGeometry(0.06, 0.19, 2.4, 7), barkM, trunk)];
  const lump = level.platforms.filter((p) => p.kind === 'boulder').map((p) => T(p.x, p.y + p.h / 2 - p.w * 0.36, p.z, R(0, 6), p.w * 0.66, p.w * 0.5, p.w * 0.66)); far.push(cells(rock.geo, rock.mat, lump));

  // ===== grass and flowers: one patch that travels with the camera =====
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = V(), P = V();
  const patch = (geo, mat, n, step, make) => { const m = new THREE.InstancedMesh(geo, mat, n * n); m.frustumCulled = false; m.receiveShadow = true; m.layers.set(1); scene.add(m); const at = new Int32Array(n * n * 2).fill(1e6); const o = { m, on: true, move(cx, cz) { const gx = Math.round(cx / step) - (n >> 1), gz = Math.round(cz / step) - (n >> 1); if (gx === o.gx && gz === o.gz) return; o.gx = gx; o.gz = gz; let ch = false;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const wx = gx + i, wz = gz + j, k = (((wz % n) + n) % n) * n + (((wx % n) + n) % n); if (at[k * 2] === wx && at[k * 2 + 1] === wz) continue; at[k * 2] = wx; at[k * 2 + 1] = wz; ch = true; make(m, k, wx * step, wz * step, wx, wz); } if (ch) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; } } }; return o; };
  const h2 = (a, b, k) => { const s = Math.sin(a * 12.9898 + b * 78.233 + k * 37.7) * 43758.5453; return s - Math.floor(s); };
  const place = (m, k, x, z, a, b, chance, s0, s1) => { const px = x + (h2(a, b, 1) - 0.5) * 1.2, pz = z + (h2(a, b, 2) - 0.5) * 1.2, y = landAt(px, pz); if (h2(a, b, 3) > chance(px, pz) || y < 0.35 || Math.hypot(...slopeAt(px, pz)) > 0.8 || roadDist(px, pz) < 1.9) { m.setMatrixAt(k, M.makeScale(0, 0, 0)); return false; } const s = s0 + h2(a, b, 4) * (s1 - s0); M.compose(P.set(px, y - 0.03, pz), Q.setFromEuler(E.set(0, h2(a, b, 5) * 6.28, 0)), S.set(s * 1.5, s, s * 1.5)); m.setMatrixAt(k, M); return true; };
  const tufts = patch(blade, grassM, 64, 0.62, (m, k, x, z, a, b) => place(m, k, x, z, a, b, (px, pz) => 0.35 + fbm2(px * 0.12, pz * 0.12) * 0.9, 1.1, 2.5));
  const flowerG = (() => { const L = []; const col = (g2, c) => { const n = g2.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set(c, i * 3); g2.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g2; }; for (let k = 0; k < 5; k++) L.push(col(new THREE.CircleGeometry(0.07, 5).translate(0.075, 0, 0).rotateX(-Math.PI / 2 + 0.3).rotateY(k * 1.2566).translate(0, 0.42, 0), [1, 1, 1])); L.push(col(new THREE.CircleGeometry(0.035, 6).rotateX(-Math.PI / 2).translate(0, 0.435, 0), [1.6, 1.1, 0.2]), col(new THREE.PlaneGeometry(0.016, 0.42).translate(0, 0.21, 0), [0.25, 0.4, 0.12]), col(new THREE.PlaneGeometry(0.016, 0.42).rotateY(1.57).translate(0, 0.21, 0), [0.25, 0.4, 0.12])); return mergeGeometries(L.map((q) => q.toNonIndexed())); })();
  const fc = new THREE.Color(), hues = ['#f4f0e6', '#e8c33a', '#c9405a', '#7a68c8', '#e98a4a'], flowers = patch(flowerG, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 }), 30, 1.25, (m, k, x, z, a, b) => { if (place(m, k, x, z, a, b, (px, pz) => smooth(0.5, 0.68, fbm2(px * 0.07 + 40, pz * 0.07)) * (px < 0 ? 1 : 0.5), 0.8, 1.35)) m.setColorAt(k, fc.set(hues[Math.floor((fbm2(x * 0.05, z * 0.05 + 90) * 7 + h2(a, b, 7) * 1.4)) % 5])); else m.setColorAt(k, fc.set('#fff')); });
  let lush = 1; g.onQuality((q) => { lush = q.grass / 900; tufts.m.count = Math.round(4096 * lush); flowers.m.visible = lush > 0.4; });
  let hop = 0; const lean = V(); tick.push(() => { g.camera.getWorldDirection(lean); const cx = map.cx + lean.x * 5, cz = map.cz + lean.z * 5; tufts.move(cx, cz); flowers.move(cx, cz);
    if (hop++ % 12 === 0) { const c = g.camera.position; for (const [k, q] of far.entries()) for (const m of q.all) m.visible = Math.hypot(m.boundingSphere.center.x - c.x, m.boundingSphere.center.z - c.z) < [190, 190, 80, 130][k]; } });

  // ===== the far places =====
  const Y = (x, z) => landAt(x, z), byId = (id) => level.walls.find((w) => w.id === id), spin = [];
  { // windmill: sails drift, and race once its lens is lit
    const w = byId('mill2'), white = wash('#e9dfca', mats.wall, 0.5); put(new THREE.CylinderGeometry(1.75, 2.45, 8.4, 20), white, w.x, w.y + 4.2, w.z); put(new THREE.CylinderGeometry(2.6, 2.6, 0.5, 20), trim, w.x, w.y + 0.02, w.z); put(new THREE.ConeGeometry(2.1, 1.9, 20), bright(mats.plank, 2.5, 0.92, 0.55), w.x, w.y + 9.3, w.z); texBox(0.95, 1.9, 0.3, 1.4, w.x, w.y + 0.95, w.z + 2.35, dark); for (const y of [4, 6.2]) put(new THREE.BoxGeometry(0.6, 0.8, 0.3), lit('#ffcf87', 0.9), w.x, w.y + y, w.z + 2.15 - y * 0.055);
    const hub = new THREE.Group(); hub.position.set(w.x, w.y + 8.1, w.z + 2.4); scene.add(hub); const sailM = std('#efe6d2', 0.9, 0, { side: THREE.DoubleSide }); for (let k = 0; k < 4; k++) { const a = new THREE.Group(); a.rotation.z = k * 1.5708; hub.add(a); const arm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 6, 0.16), dark); arm.position.y = 3; const cl = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 4.6, 1, 6), sailM); cl.position.set(0.68, 3.4, 0.04); cl.rotation.y = 0.25; arm.castShadow = cl.castShadow = true; a.add(arm, cl); for (let j = 0; j < 6; j++) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.05, 0.05), dark); b.position.set(0.66, 1.2 + j * 0.88, 0.08); a.add(b); } } const nose = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.8, 12).rotateX(Math.PI / 2), iron); hub.add(nose); spin.push([hub, 'windmill']); }
  // standing stones, with a worn ring in the grass
  for (const w of level.walls.filter((q) => /^stone\d/.test(q.id))) put(rock.geo.clone(), mats.rock, w.x, w.y + w.h * 0.42, w.z, R(0, 6)).scale.set(w.w * 0.62, w.h * 0.68, w.w * 0.5);
  // the ruin: columns, a fallen one, broken lintel
  { const pale = wash('#dcd0b6', mats.block, 0.8), drum = new THREE.CylinderGeometry(0.62, 0.7, 1, 18, 1); for (const w of level.walls.filter((q) => /^column/.test(q.id))) { texBox(1.7, 0.4, 1.7, 2, w.x, w.y + 0.15, w.z, pale); put(drum.clone().scale(1, w.h - 0.3, 1), pale, w.x, w.y + w.h / 2 + 0.2, w.z); if (w.h > 5) texBox(1.7, 0.45, 1.7, 2, w.x, w.y + w.h + 0.2, w.z, pale); }
    put(drum.clone().scale(1, 4, 1).rotateZ(Math.PI / 2 - 0.05), pale, 91, Y(91, -72) + 0.6, -72, 0.6); for (const [x, z] of [[73.8, -77.2], [83.2, -77.2]]) texBox(1.2, 1.4, 1.2, 2, x, 11.7, z, pale); for (let k = 0; k < 5; k++) texBox(R(0.6, 1.1), 0.5, R(0.6, 1), 2, 70 + R(0, 18), 7.0, -67 + R(-2, 2), pale); }
  // treetop deck: one giant tree carries it
  { const w = byId('trunk'), big = [], bc = []; put(new THREE.CylinderGeometry(0.75, 1.35, 4.6, 14), dark, w.x, 5.3, w.z); put(new THREE.CylinderGeometry(0.4, 0.62, 4.4, 10), dark, 84.7, 9.9, -26.1); for (const [dx, dy, dz, s] of [[0, 1.2, 0, 2.3], [2.4, 0.2, -1.6, 1.8], [-2.2, 0.6, -2.0, 1.7], [0.6, 2.4, -2.4, 1.9]]) { big.push(T(84.7 + dx, 9.2 + dy, -26.4 + dz, R(0, 6), s)); bc.push(new THREE.Color().setHSL(0.25, 0.4, 0.7)); } cells(broad, leafM[0], big, true, bc); for (let a = 0; a < 4; a++) put(new THREE.CylinderGeometry(0.12, 0.2, 3.4, 7), dark, 82 + [-2.2, 2.2, -2, 2][a], 6.3, -24 + [-1.6, -1.6, 1.6, 1.6][a], 0, [-0.5, -0.5, 0.5, 0.5][a], [0.75, -0.75, 0.75, -0.75][a]); }
  // Peak cairn
  for (let k = 0; k < 4; k++) put(rock.geo.clone(), mats.rock, 18.4, 34.2 + k * 0.62, -115, k * 1.4).scale.setScalar(0.85 - k * 0.17);

  // ===== chests: two pairs of hands lift the lid =====
  const chestM = [0, 1].map((k) => { const b = k ? mergeGeometries([new THREE.CylinderGeometry(0.42, 0.42, 1.24, 14, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateY(0)].map((q) => q.toNonIndexed())) : new THREE.BoxGeometry(1.24, 0.6, 0.84).translate(0, 0.3, 0).toNonIndexed(); const m = new THREE.InstancedMesh(b, bright(mats.plank, 1.7, 1.2, 0.8), level.chests.length); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; });
  const bandG = mergeGeometries([-0.5, 0, 0.5].map((x) => new THREE.BoxGeometry(0.09, 0.64, 0.9).translate(x, 0.31, 0))), band = inst(bandG, brass, level.chests.map((c) => T(c.x, c.y, c.z))), glow = level.chests.map((c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.02, 0.7), lit('#ffd25a', 3)); m.position.set(c.x, c.y + 0.58, c.z); m.visible = false; scene.add(m); return m; }); void band;
  const lid = level.chests.map(() => 0); let live = level; tick.push((dt) => { live.chests.forEach((c, i) => { lid[i] = damp(lid[i], c.open ? 1 : clamp(c.k, 0, 1) * 0.15, 8, dt); M.compose(P.set(c.x, c.y, c.z), Q.identity(), S.set(1, 1, 1)); chestM[0].setMatrixAt(i, M); M.compose(P.set(c.x, c.y + 0.6 + Math.sin(lid[i] * 1.9) * 0.42, c.z - (1 - Math.cos(lid[i] * 1.9)) * 0.42), Q.setFromEuler(E.set(-lid[i] * 1.9, 0, 0)), S.set(1, 0.8, 1)); chestM[1].setMatrixAt(i, M); glow[i].visible = lid[i] > 0.1; if (!c.open && rnd() < dt * 2.5 && Math.hypot(c.x - map.cx, c.z - map.cz) < 40) fx.spawn(c.x + rnd() - 0.5, c.y + 0.9, c.z + rnd() * 0.6 - 0.3, 0, 0.7, 0, { ...fx.spark, g: 0, life: 1.1, size: 0.06 }); }); chestM.forEach((m) => { m.instanceMatrix.needsUpdate = true; }); });

  // ===== rising air: slow golden spirals you can see from a distance =====
  const airM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT: uTime }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: NOISE + 'varying vec2 vUv; uniform float uT; void main(){ float s = fract(vUv.x * 3. + vUv.y * 2.2 - uT * .12); float a = smoothstep(.0, .07, s) * smoothstep(.16, .07, s) * (.35 + .65 * vn(vec3(vUv * vec2(30., 14.), uT))); a *= smoothstep(0., .12, vUv.y) * smoothstep(1., .6, vUv.y); gl_FragColor = vec4(vec3(1., .86, .55) * a * .42, a); }' });
  for (const t of level.thermals) { const y0 = Math.max(landAt(t.x, t.z), SEA), m = new THREE.Mesh(new THREE.CylinderGeometry(t.r * 1.05, t.r * 0.7, t.y1 - y0, 28, 1, true), airM); m.position.set(t.x, (t.y1 + y0) / 2, t.z); m.renderOrder = 3; m.layers.set(1); scene.add(m); }
  tick.push((dt) => { for (const t of level.thermals) if (rnd() < dt * 9 && Math.hypot(t.x - map.cx, t.z - map.cz) < 45) { const a = rnd() * 6.28; fx.spawn(t.x + Math.cos(a) * t.r * 0.7, Math.max(landAt(t.x, t.z), SEA) + rnd() * 12, t.z + Math.sin(a) * t.r * 0.7, -Math.sin(a) * 3, 6, Math.cos(a) * 3, { r: 0.8, gr: 0.75, b: 0.45, a: 0.2, g: -1, life: 1.6, size: 0.08 }); } });
  tick.push((dt, c) => { for (const [o, id] of spin) o.rotation.z -= dt * (c.lenses.find((q) => q.id === id).lit ? 1.7 : 0.35); });

  // charms: a small light circles the heroes for each power found
  const tint = ['#ffd76a', '#ff9a4a', '#c58bff', '#9fe8ff', '#8fe07a', '#58b8ff'], charm = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.07, 0), new THREE.MeshBasicMaterial(), 12); charm.frustumCulled = false; scene.add(charm); for (let i = 0; i < 12; i++) charm.setColorAt(i, fc.set(tint[i % 6]).multiplyScalar(2.2));
  tick.push((dt, c) => { for (let i = 0; i < 12; i++) { const n = i % 6, hr = uHeroes.value[i < 6 ? 0 : 1], a = uTime.value * 1.6 + (n / 6) * 6.283, on = n < c.gifts.length; if (on) M.compose(P.set(hr.x + Math.cos(a) * 0.75, hr.y + 1 + Math.sin(a * 2 + n) * 0.2, hr.z + Math.sin(a) * 0.75), Q.setFromEuler(E.set(0, a * 2, 0)), S.set(1, 1.5, 1)); else M.makeScale(0, 0, 0); charm.setMatrixAt(i, M); } charm.instanceMatrix.needsUpdate = true; });
  return { reset(l) { live = l; } };
}
