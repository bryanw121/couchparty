// The harbour itself: stonework, gate and gears, lighthouse, and everything that moves when players pass.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { NOISE, SEA, uTime, uHeroes, uWave, ripple } from './gfx.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), clamp = THREE.MathUtils.clamp, damp = THREE.MathUtils.damp;
const rng = (() => { let s = 11; return (a = 0, b = 1) => { s = (s * 16807) % 2147483647; return a + (s / 2147483647) * (b - a); }; })();

export async function createMap(g, fx) {
  const { scene, mats } = g, lib = await new GLTFLoader(g.manager).loadAsync(g.base + 'boulder_01.glb');
  let rock = null; lib.scene.updateMatrixWorld(true); lib.scene.traverse((m) => { if (m.isMesh) rock = { geo: m.geometry.clone().applyMatrix4(m.matrixWorld), mat: mats.rock }; });
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), one = V(1, 1, 1);
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = scene) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  const inst = (geo, mat, list, shadow = true) => { const m = new THREE.InstancedMesh(geo, mat, list.length); list.forEach((t, i) => m.setMatrixAt(i, t)); m.castShadow = m.receiveShadow = shadow; m.frustumCulled = false; scene.add(m); return m; };
  const T = (x, y, z, ry = 0, sx = 1, sy = sx, sz = sx, rx = 0, rz = 0) => new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(sx, sy, sz));
  // Box whose texture keeps real-world size; `top` swaps the material on the upper face
  const texBox = (w, h, d, scale, x, y, z, side, top = side, parent = scene) => {
    const geo = new THREE.BoxGeometry(w, h, d), uv = geo.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) uv.setXY(f * 4 + k, (uv.getX(f * 4 + k) * dims[f][0]) / scale, (uv.getY(f * 4 + k) * dims[f][1]) / scale);
    if (side === top) geo.clearGroups();
    else { const ix = [...geo.index.array], up = ix.splice(12, 6); geo.setIndex([...ix, ...up]); geo.clearGroups(); geo.addGroup(0, 30, 0); geo.addGroup(30, 6, 1); }
    const m = add(geo, side === top ? side : [side, top], x, y, z, parent); if (parent === scene) statics.push(m); return m;
  };
  const statics = [];
  // Fixed scenery is merged per material once everything is placed, so the whole harbour costs a handful of draws
  const mergeStatics = () => { const by = new Map(); for (const m of statics) { m.updateMatrix(); const geo = m.geometry, all = Array.isArray(m.material) ? m.material : [m.material];
      all.forEach((mat, k) => { const part = geo.clone(); if (geo.groups.length) part.setIndex([...geo.index.array].slice(geo.groups[k].start, geo.groups[k].start + geo.groups[k].count)); part.clearGroups(); const flat = part.toNonIndexed().applyMatrix4(m.matrix); by.set(mat, [...(by.get(mat) || []), flat]); }); scene.remove(m); }
    for (const [mat, list] of by) add(mergeGeometries(list), mat); };
  const std = (color, roughness = 0.6, metalness = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  const iron = std('#4a4d50', 0.45, 0.9), brass = std('#c99a4a', 0.3, 1), rope = std('#b59a6e', 0.9), dark = mats.plank.clone(); dark.color.set('#7a5a40');
  const lit = (c, k = 2.5) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) });
  const tick = []; // everything animated registers here

  // ===== stonework =====
  const slab = (x0, x1, top, topMat, scale) => { texBox(x1 - x0, top + 4, 11.2, 3, (x0 + x1) / 2, (top - 4) / 2, 0, mats.wall, topMat); void scale;
    for (const z of [-5.55, 5.55]) texBox(x1 - x0 + 0.3, 0.32, 0.5, 2, (x0 + x1) / 2, top + (z < 0 ? 0.1 : -0.1), z, mats.block); };
  slab(-13.7, 12.2, 0, mats.tiles); slab(12, 20.05, 6.5, mats.floor); slab(31.95, 45.2, 6.5, mats.floor);
  const rocks = [];
  const ringRocks = (x0, x1, y, s0, s1, step) => { for (let x = x0; x <= x1; x += step) for (const z of [-6.1, 6.1]) rocks.push(T(x + rng(-0.4, 0.4), y + rng(-0.3, 0.2), z + rng(-0.2, 0.5) * Math.sign(z), rng(0, 6), rng(s0, s1), rng(s0, s1) * 0.8, rng(s0, s1))); };
  ringRocks(-14, 12, SEA - 0.3, 0.8, 1.7, 1.5); ringRocks(12.5, 20, SEA - 0.2, 1.4, 2.6, 1.6); ringRocks(32, 45, SEA - 0.2, 1.4, 2.8, 1.7);
  for (let z = -5; z <= 5; z += 1.7) rocks.push(T(-14.2, SEA, z, rng(0, 6), rng(0.9, 1.5)), T(20.6, SEA - 0.2, z, rng(0, 6), rng(1.3, 2.3)), T(31.5, SEA - 0.2, z, rng(0, 6), rng(1.3, 2.3)));
  for (let i = 0; i < 9; i++) rocks.push(T(rng(22, 30), SEA - 0.4, rng(-6, 5), rng(0, 6), rng(0.8, 1.8)));
  for (let i = 0; i < 10; i++) rocks.push(T(39.5 + Math.cos(i * 0.63) * 3.6, rng(-1, 1.5), -10.2 + Math.sin(i * 0.63) * 3.2, rng(0, 6), rng(2.4, 3.8)));
  const rockM = inst(rock.geo, rock.mat, rocks); g.onQuality((q) => { rockM.count = Math.round(rocks.length * q.rocks); });
  // foam where the sea meets stone
  const foamM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: uTime }, vertexShader: 'varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: NOISE + 'varying vec2 vUv; varying vec3 vW; uniform float uT; void main(){ float e = min(min(vUv.x, 1. - vUv.x) * 9., min(vUv.y, 1. - vUv.y) * 6.); float n = fbm(vec3(vW.xz * 1.6, uT * .35)); float a = smoothstep(.48, .62, n + sin(uT * 1.1 + vW.x * .4) * .05) * smoothstep(0., 1., e + n * .8 - .5); gl_FragColor = vec4(vec3(.95, .97, .95), a * .75); }' });
  for (const [x, w] of [[-0.8, 31], [16, 13], [38.5, 19]]) { const m = add(new THREE.PlaneGeometry(w, 17), foamM, x, SEA + 0.06, 0); m.rotation.x = -Math.PI / 2; m.castShadow = false; m.renderOrder = 1; }

  // ===== grass that parts around the heroes and flattens under a wave =====
  const blade = new THREE.BufferGeometry(); { const p = [], c = []; for (let k = 0; k < 5; k++) { const a = k * 1.3, x = Math.cos(a) * 0.05 * k, z = Math.sin(a) * 0.05 * k, w = 0.018, h = 0.22 + 0.05 * (k % 3); p.push(x - w, 0, z, x + w, 0, z, x + Math.cos(a) * 0.05, h, z + Math.sin(a) * 0.05); c.push(0.2, 0.26, 0.1, 0.2, 0.26, 0.1, 0.62, 0.62, 0.26); } blade.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); blade.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); blade.computeVertexNormals(); const n = blade.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0); }
  const grassM = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide });
  grassM.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, { uT: uTime, uH: uHeroes, uW: uWave }); sh.vertexShader = 'uniform float uT; uniform vec3 uH[2]; uniform vec4 uW;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    { vec3 b = (modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.)).xyz; float k = position.y * position.y * 9.; vec2 o = vec2(sin(uT * 1.7 + b.x * .8 + b.z) * .12, cos(uT * 1.3 + b.z) * .06);
      for (int i = 0; i < 2; i++) { vec2 dv = b.xz - uH[i].xz; float dl = length(dv); o += dv / max(dl, .05) * smoothstep(1.1, .2, dl) * smoothstep(1.2, .2, abs(uH[i].y - b.y)) * .9; }
      vec2 wv = b.xz - uW.xy; float wl = length(wv); o += wv / max(wl, .05) * exp(-pow((wl - uW.z) * .8, 2.)) * uW.w * 1.1; transformed.xz += o * k; transformed.y -= dot(o, o) * k * .25; }`); };
  const tufts = []; for (let i = 0; i < 900; i++) { const zone = i % 3, back = rng() < 0.7, x = zone === 0 ? rng(-13.4, 11.8) : zone === 1 ? rng(12.4, 19.8) : rng(32.2, 45), z = zone === 0 ? (back ? rng(-5.7, -4.7) : rng(5.0, 5.6)) : back ? rng(-5.6, -3.2) : rng(3.6, 5.6); tufts.push(T(x, zone ? 6.5 : 0, z, rng(0, 6), rng(0.8, zone ? 2 : 1.3))); }
  const grass = inst(blade, grassM, tufts, false); grass.receiveShadow = true; g.onQuality((q) => { grass.count = q.grass; });

  // ===== ropes: a small verlet rope system drawn as one instanced mesh =====
  const ropes = [], SEG = 420, segM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.022, 0.022, 1, 5), rope, SEG); segM.castShadow = true; segM.frustumCulled = false; scene.add(segM);
  const mkRope = (a, b, n, slack = 1.08, pinB = true) => { const len = (a.distanceTo(b) * slack) / n, p = Array.from({ length: n + 1 }, (_, i) => { const q = a.clone().lerp(b, i / n); return { q, o: q.clone() }; }); const r = { p, len, a, b: pinB ? b : null }; ropes.push(r); return r; };
  const dq = V(), vh = V();
  function stepRopes(dt) {
    const dt2 = Math.min(dt, 0.033) ** 2, W = uWave.value; let k = 0;
    for (const r of ropes) {
      for (const [i, n] of r.p.entries()) {
        const vx = (n.q.x - n.o.x) * 0.985, vy = (n.q.y - n.o.y) * 0.985, vz = (n.q.z - n.o.z) * 0.985; n.o.copy(n.q);
        const gust = Math.sin(uTime.value * 1.3 + n.q.x * 0.5) * 1.1 + Math.sin(uTime.value * 3.1 + n.q.x) * 0.5; let fx1 = gust * 0.6, fz = gust;
        const wl = Math.hypot(n.q.x - W.x, n.q.z - W.y), push = Math.exp(-(((wl - W.z) * 0.6) ** 2)) * W.w * 60; if (push > 0.1 && Math.abs(n.q.y - uHeroes.value[1].y) < 4) { fx1 += ((n.q.x - W.x) / (wl + 0.1)) * push; fz += ((n.q.z - W.y) / (wl + 0.1)) * push; }
        n.q.x += vx + fx1 * dt2; n.q.y += vy - 14 * dt2; n.q.z += vz + fz * dt2;
        for (const h of uHeroes.value) { vh.set(h.x, clamp(n.q.y, h.y + 0.3, h.y + 1.7), h.z); dq.copy(n.q).sub(vh); const d = dq.length(); if (d < 0.38) n.q.addScaledVector(dq, (0.38 - d) / (d + 0.01)); }
        void i;
      }
      for (let it = 0; it < 4; it++) { r.p[0].q.copy(r.a); if (r.b) r.p.at(-1).q.copy(r.b);
        for (let i = 0; i < r.p.length - 1; i++) { const a = r.p[i].q, b = r.p[i + 1].q; dq.copy(b).sub(a); const d = dq.length() || 0.001, e = (d - r.len) / d / 2; if (d > r.len) { a.addScaledVector(dq, e); b.addScaledVector(dq, -e); } } }
      r.p[0].q.copy(r.a); if (r.b) r.p.at(-1).q.copy(r.b);
      for (let i = 0; i < r.p.length - 1 && k < SEG; i++, k++) { const a = r.p[i].q, b = r.p[i + 1].q; dq.copy(b).sub(a); const d = dq.length(); M.compose(vh.copy(a).add(b).multiplyScalar(0.5), Q.setFromUnitVectors(one.set(0, 1, 0), dq.normalize()), one.set(1, d, 1)); segM.setMatrixAt(k, M); }
    }
    segM.count = k; segM.instanceMatrix.needsUpdate = true;
  }
  // poles, bunting and hanging lanterns along the back edge
  const poles = [], poleTops = []; for (const [x, y] of [[-13, 0], [-9.6, 0], [-6.2, 0], [-2.8, 0], [6, 0], [9.4, 0], [13, 6.5], [16.2, 6.5], [19.4, 6.5], [33, 6.5], [44.4, 6.5]]) { poles.push(T(x, y + 1.6, -5.35, 0, 1, 1)); poleTops.push(V(x, y + 3.1, -5.35)); }
  inst(new THREE.CylinderGeometry(0.07, 0.1, 3.3, 8), dark, poles);
  const flags = []; for (const i of [0, 1, 2, 4, 6, 7]) { const r = mkRope(poleTops[i], poleTops[i + 1], 12, 1.12); for (let k = 1; k < 12; k += 1) flags.push([r, k]); }
  const flagG = new THREE.BufferGeometry(); flagG.setAttribute('position', new THREE.Float32BufferAttribute([-0.11, 0, 0, 0.11, 0, 0, 0, -0.32, 0], 3)); flagG.computeVertexNormals();
  const flagM = new THREE.InstancedMesh(flagG, std('#ffffff', 0.85, 0, { side: THREE.DoubleSide }), flags.length); flagM.frustumCulled = false; flagM.castShadow = true; scene.add(flagM);
  flags.forEach((_, i) => flagM.setColorAt(i, new THREE.Color(['#c8553d', '#e9c46a', '#f1ead9', '#2a7f8e'][i % 4])));
  tick.push(() => { flags.forEach(([r, k], i) => { const n = r.p[k]; const sx = (n.q.x - n.o.x) * 14, sz = (n.q.z - n.o.z) * 14; M.compose(n.q, Q.setFromEuler(E.set(clamp(-sz + Math.sin(uTime.value * 5 + i) * 0.22, -1.3, 1.3), Math.sin(i) * 0.2, clamp(sx, -1, 1))), one.set(1, 1, 1)); flagM.setMatrixAt(i, M); }); flagM.instanceMatrix.needsUpdate = true; });
  // lanterns: Lumen wakes them by walking past
  const lamps = poleTops.map((p) => { const a = p.clone().add(V(0, -0.05, 0.42)), r = mkRope(a, a.clone().add(V(0, -0.42, 0)), 2, 1, false); return { a, r, on: 0, lit: false }; });
  const armG = new THREE.BoxGeometry(0.05, 0.05, 0.5); inst(armG, iron, poleTops.map((p) => T(p.x, p.y, p.z + 0.2)));
  const cageG = mergeGeometries([new THREE.CylinderGeometry(0.05, 0.13, 0.08, 6).translate(0, 0.17, 0), new THREE.CylinderGeometry(0.12, 0.12, 0.04, 6).translate(0, -0.16, 0), ...[0, 1, 2, 3, 4, 5].map((k) => new THREE.BoxGeometry(0.014, 0.32, 0.014).translate(Math.cos(k * 1.047) * 0.11, 0, Math.sin(k * 1.047) * 0.11))]);
  const cages = inst(cageG, iron, lamps.map(() => M.clone())), bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.075, 12, 8), new THREE.MeshBasicMaterial(), lamps.length); bulbs.frustumCulled = false; scene.add(bulbs);
  const lampLight = [0, 1].map(() => { const l = new THREE.PointLight('#ffb35a', 0, 7); scene.add(l); return l; }), lc = new THREE.Color();
  tick.push((dt) => {
    lamps.forEach((l, i) => { const h = uHeroes.value[0]; if (!l.lit && Math.abs(h.x - l.a.x) < 1.9 && Math.abs(h.y + 2.6 - l.a.y) < 2) { l.lit = true; fx.burst(l.a.x, l.a.y - 0.5, l.a.z, 10, 1.4, { ...fx.spark, life: 0.7, size: 0.05 }); map.emit('lamp'); }
      l.on = damp(l.on, l.lit ? 1 : 0, 5, dt); const e = l.r.p.at(-1).q; dq.copy(e).sub(l.a).normalize(); Q.setFromUnitVectors(vh.set(0, -1, 0), dq); M.compose(dq.copy(e), Q, one.set(1, 1, 1)); cages.setMatrixAt(i, M); bulbs.setMatrixAt(i, M); const k = 0.12 + l.on * (2.6 + Math.sin(uTime.value * 9 + i * 2) * 0.25); bulbs.setColorAt(i, lc.setRGB(1 * k, 0.66 * k, 0.26 * k)); });
    cages.instanceMatrix.needsUpdate = bulbs.instanceMatrix.needsUpdate = bulbs.instanceColor.needsUpdate = true;
    const near = lamps.filter((l) => l.lit).sort((a, b) => Math.abs(a.a.x - map.cx) - Math.abs(b.a.x - map.cx)); lampLight.forEach((l, i) => { const n = near[i]; l.intensity = damp(l.intensity, n ? 9 : 0, 4, dt); if (n) l.position.copy(n.a).add(vh.set(0, -0.5, 0.2)); });
  });

  // ===== the lock gate: prism light charges the lens, gears turn, chains haul the portcullis up =====
  const gear = (r, teeth, depth = 0.18) => { const s = new THREE.Shape(), n = teeth * 4; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, k = r + (i % 4 < 2 ? 0.09 : -0.03); s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * k, Math.sin(a) * k); }
    for (let h = 0; h < 5; h++) { const a = (h / 5) * Math.PI * 2, p = new THREE.Path(); p.absarc(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, r * 0.2, 0, Math.PI * 2); s.holes.push(p); } return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1, curveSegments: 8 }); };
  texBox(4.6, 4.6, 0.9, 3, 1.9, 2.3, -6.0, mats.block); texBox(1.5, 5.9, 1.3, 3, 3.9, 2.95, -6.0, mats.block); // machine wall, big gatepost
  texBox(1.7, 0.35, 1.5, 2, 3.9, 6.0, -6.0, mats.block); const post = texBox(0.42, 5.2, 0.42, 2, 3.5, 2.6, 5.75, dark); void post;
  texBox(0.6, 0.5, 12, 2, 3.5, 5.35, 0, dark);
  const gears = [[gear(1.0, 18), 2.0, 3.0, 1, brass], [gear(0.56, 10), 3.32, 3.95, -1.8, iron], [gear(0.44, 8), 0.72, 3.74, -2.25, iron], [gear(0.3, 6), 3.05, 2.05, -3, brass]].map(([geo, x, y, k, m], i) => { const o = add(geo, m, x, y, -5.5 + (i % 2) * 0.02); o.userData.k = k; return o; });
  const bars = []; for (let z = -5.1; z <= 5.4; z += 0.62) bars.push(new THREE.BoxGeometry(0.1, 4.7, 0.1).translate(0, 2.35, z), new THREE.ConeGeometry(0.09, 0.3, 4).rotateX(Math.PI).translate(0, -0.13, z)); for (let y = 0.6; y < 4.8; y += 1.0) bars.push(new THREE.BoxGeometry(0.07, 0.16, 10.8).translate(0, y, 0.1));
  const port = add(mergeGeometries(bars.map((b) => b.index ? b.toNonIndexed() : b)), std('#6b5a48', 0.6, 0.75), 3.5, 0.05, 0);
  const linkG = new THREE.TorusGeometry(0.075, 0.022, 5, 10).scale(0.7, 1.15, 1), chainM = new THREE.InstancedMesh(linkG, iron, 60); chainM.frustumCulled = false; chainM.castShadow = true; scene.add(chainM);
  let gateY = 0, gateV = 0, spin = 0;
  tick.push((dt, c) => {
    const lens = c.lenses[0], goal = c.gate ? 3.9 : lens.charge * 0.35; const before = gateY;
    gateV += ((goal - gateY) * (c.gate ? 9 : 30) - gateV * (c.gate ? 5.4 : 9)) * dt; gateV = clamp(gateV, -3, 2.6); gateY += gateV * dt; port.position.y = 0.05 + gateY + (c.gate && gateY < 3.6 ? Math.sin(uTime.value * 45) * 0.012 : 0);
    spin += (gateY - before) * 1.2 + (lens.charge > 0 && !c.gate ? dt * lens.charge * 0.6 : 0); gears.forEach((o) => { o.rotation.z = spin * o.userData.k; });
    if (c.gate && gateY < 3.5) { map.shake = Math.max(map.shake, 0.05); if (Math.random() < 0.5) fx.burst(3.5, 0.1, (Math.random() - 0.5) * 10, 2, 1.2, { ...fx.steam, g: 1, life: 0.9, size: 0.2, grow: 0.5 }); }
    for (let i = 0; i < 60; i++) { const s = i % 30, two = i >= 30, z = two ? 4.6 : -4.7, y = 5.1 - s * 0.16 + ((gateY * 0.99) % 0.16); const show = y > 4.7 + gateY - 0.05 || !two; M.compose(vh.set(two ? 3.5 : 3.05, show ? (two ? y : 5.4 - s * 0.115 + (spin % 0.115)) : -50, two ? z : -5.35), Q.setFromEuler(E.set(0, s % 2 ? Math.PI / 2 : 0, 0)), one.set(1, 1, 1)); chainM.setMatrixAt(i, M); } chainM.instanceMatrix.needsUpdate = true;
  });

  // ===== rainbow lenses =====
  const rainM = (extra = '') => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uT: uTime, uC: { value: 0 }, uL: { value: 0 } }, vertexShader: 'varying vec3 vP, vN, vV; void main(){ vP = position; vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader: NOISE + `varying vec3 vP, vN, vV; uniform float uT, uC, uL; void main(){ float r = length(vP.xy) / .5, a = atan(vP.y, vP.x) / 6.2832 + .5; float f = pow(clamp(1. - abs(dot(normalize(vN), normalize(vV))), 0., 1.), 2.);
      vec3 h = hue(r * .7 - uT * .15 + a * .2); float fr = smoothstep(.0, .06, uC - r * .95); vec3 col = vec3(.16, .24, .28) + h * .16 + f * .5; col = mix(col, h * 1.1 + .25, max(fr * .85, uL)); col += pow(max(0., 1. - r), 3.) * (uL * 1.6 + uC); ${extra} gl_FragColor = vec4(col, .55 + .4 * max(fr, uL) + f * .3); }` });
  const lensG = new THREE.SphereGeometry(0.5, 32, 16).scale(1, 1, 0.22), ringG = new THREE.TorusGeometry(0.58, 0.07, 10, 40), arcG = new THREE.RingGeometry(0.69, 0.76, 64);
  const frameG = mergeGeometries([ringG, ...[0, 1, 2, 3].map((k) => new THREE.BoxGeometry(0.12, 0.2, 0.12).rotateZ(k * 1.571 - 0.79).translate(Math.cos(k * 1.571 + 0.78) * 0.62, Math.sin(k * 1.571 + 0.78) * 0.62, 0))]), lenses = [0, 1, 2, 3, 4].map((i) => { const o = new THREE.Group(), glass = new THREE.Mesh(lensG, rainM()), frame = add(frameG, brass, 0, 0, 0, o), arc = new THREE.Mesh(arcG, new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, uniforms: { uK: { value: 0 } }, vertexShader: 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 vP; uniform float uK; void main(){ if (atan(vP.x, vP.y) / 6.28319 + .5 > uK) discard; gl_FragColor = vec4(2.2, 2.1, 1.9, 1.); }' })); o.add(glass, arc);
    const stand = add(new THREE.CylinderGeometry(0.07, 0.24, 0.75, 10), i > 1 ? brass : mats.block, 0, -0.95, 0, o); void frame; void stand; scene.add(o); return { o, glass, arc, pop: 0, was: false }; });
  tick.push((dt, c) => lenses.forEach((l, i) => { const q = c.lenses[i]; l.o.position.set(q.x, q.y, q.z); l.o.rotation.y = i > 1 ? Math.atan2(39.5 - q.x, -q.z) : i ? -Math.PI / 2 : Math.atan2(-4.2, 4.4);
    if (q.lit && !l.was) { l.pop = 1; for (let k = 0; k < 40; k++) { const a = k / 40; fx.spawn(q.x, q.y, q.z, Math.cos(a * 6.28) * 4, Math.sin(a * 6.28) * 4 + 1.5, (Math.random() - 0.5) * 3, { ...fx.hueCol(a, 2.2), life: 0.9, size: 0.12, g: 5 }); } map.emit('lens', i); } l.was = q.lit;
    l.pop = damp(l.pop, 0, 4, dt); l.o.scale.setScalar(1 + Math.sin(l.pop * 9) * l.pop * 0.25); const u = l.glass.material.uniforms; u.uC.value = q.charge; u.uL.value = damp(u.uL.value, q.lit ? (q.hold && q.timer < 3 && !c.done && !(i === 1 && c.anchor) ? 0.55 + 0.45 * Math.sin(uTime.value * 14) : 1) : 0, 12, dt);
    l.arc.material.uniforms.uK.value = q.lit ? (q.hold && !c.done && !(i === 1 && c.anchor) ? q.timer / q.hold : 1.01) : q.charge; })); // ring fills, then drains while the light lasts

  // ===== rainbow bridge, and the real one that replaces it =====
  const bG = new THREE.PlaneGeometry(12, 3.4, 48, 10).rotateX(-Math.PI / 2), bM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uT: uTime, uH: uHeroes, uGrow: { value: 0 }, uFade: { value: 1 } },
    vertexShader: 'varying vec3 vP; varying float vS; uniform float uT; uniform vec3 uH[2]; void main(){ vec3 p = position; vec3 w = (modelMatrix * vec4(p, 1.)).xyz; float s = 0.; for (int i = 0; i < 2; i++) { float d = distance(w.xz, uH[i].xz); s += smoothstep(1.8, 0., d) * smoothstep(1.5, 0., abs(uH[i].y - w.y)); } vS = s; p.y += -s * .07 + sin(p.x * 2. - uT * 3.) * .02; vP = p; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }',
    fragmentShader: NOISE + 'varying vec3 vP; varying float vS; uniform float uT, uGrow, uFade; void main(){ float k = (6. - vP.x) / 12.; float n = fbm(vec3(vP.x * 1.5 + uT * 1.6, vP.z * 5., uT * .3)); float on = smoothstep(0., .04, uGrow - k - n * .06); float edge = smoothstep(.1, 0., abs(uGrow - k - .03)) * step(uGrow, 1.05); vec3 h = hue((vP.z + 1.7) / 3.4 * .82); float band = .75 + .25 * smoothstep(.35, .7, n); float e = smoothstep(1.7, 1.5, abs(vP.z)); vec3 col = mix(h, vec3(1.), .22) * band * .95 + vec3(1.) * (edge * .7 + vS * .35 + smoothstep(.62, .75, n) * .5); gl_FragColor = vec4(col, (on * (.5 + .22 * n + vS * .15) + edge) * e * uFade); }' });
  const bridge = new THREE.Mesh(bG, bM); bridge.position.set(26, 6.52, 0); bridge.renderOrder = 3; scene.add(bridge);
  const planks = 26, plankM = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 0.1, 3.3), mats.plank, planks); plankM.castShadow = plankM.receiveShadow = true; plankM.frustumCulled = false; scene.add(plankM);
  for (const x of [20.2, 31.8]) for (const z of [-1.9, 1.9]) texBox(0.3, 1.9, 0.3, 1.5, x, 7.2, z, dark); // posts mark where the crossing goes
  const rails = [-1.9, 1.9].map((z) => mkRope(V(20.2, 7.9, z), V(20.2, 7.9, z).add(V(1, -3, 0)), 12, 1, false));
  const winch = new THREE.Group(); winch.position.set(34.4, 6.5, 2.6); scene.add(winch); for (const z of [-0.45, 0.45]) texBox(0.18, 1.15, 0.18, 1.5, 0, 0.57, z, dark, dark, winch);
  const drum = add(new THREE.CylinderGeometry(0.2, 0.2, 0.8, 14).rotateX(Math.PI / 2), rope, 0, 1.0, 0, winch), wheel = add(gear(0.5, 12, 0.08), brass, 0, 1.0, 0.58, winch); let wind = 0, laid = 0;
  tick.push((dt, c) => { const l = c.lenses[1]; bM.uniforms.uGrow.value = c.bridge && !c.anchor ? Math.min(1.2, bM.uniforms.uGrow.value + dt * 2.2) : c.anchor ? Math.max(0, bM.uniforms.uGrow.value - dt * (laid > 0.9 ? 1.4 : 0)) : 0; bM.uniforms.uFade.value = c.bridge && l.timer < 2.6 && !c.anchor ? 0.55 + 0.45 * Math.sin(uTime.value * 16) : 1; bridge.visible = bM.uniforms.uGrow.value > 0.01;
    if (c.anchor && laid < 1.4) { laid += dt * 0.7; wind += dt * 7; if (Math.floor(laid * planks) !== Math.floor((laid - dt * 0.7) * planks) && laid < 1.1) map.emit('plank'); } else if (!c.anchor && laid) { laid = 0; rails.forEach((r) => { r.b = null; }); }
    if (laid > 0.5) rails.forEach((r, i) => { if (!r.b) { r.b = V(31.8, 7.9, i ? 1.9 : -1.9); r.len = (11.6 * 1.05) / 12; } });
    drum.rotation.z = wheel.rotation.z = -wind;
    for (let i = 0; i < planks; i++) { const k = clamp(laid * 1.5 - (i / planks) * 1.0, 0, 1), e = 1 - (1 - k) ** 3, x = 31.72 - i * 0.4585; let sag = 0; for (const h of uHeroes.value) sag += Math.max(0, 1 - Math.abs(h.x - x) / 1.4) * (Math.abs(h.y - 6.5) < 0.4 ? 0.06 : 0); M.compose(vh.set(x, 6.46 - (1 - e) * 5 - sag * e + Math.sin(uTime.value * 1.6 + x) * 0.01, 0), Q.setFromEuler(E.set((1 - e) * 2.5, 0, (1 - e) * 1.5)), one.setScalar(k > 0 ? 1 : 0)); plankM.setMatrixAt(i, M); } plankM.instanceMatrix.needsUpdate = true; });

  // ===== lighthouse gallery =====
  const hub = new THREE.Group(); hub.position.set(39.5, 6.52, 0); scene.add(hub);
  for (const [r, w] of [[4.1, 0.09], [1.5, 0.05]]) add(new THREE.TorusGeometry(r, w, 6, 80).rotateX(Math.PI / 2), brass, 0, 0, 0, hub);
  { const s = new THREE.Shape(); for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI * 2, r = i % 2 ? 0.45 : i % 4 ? 0.95 : 1.35; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } const m = add(new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false }).rotateX(-Math.PI / 2), brass, 0, -0.02, 0, hub); hub.userData.rose = m; }
  const spokes = add(mergeGeometries([0, 1, 2].map((k) => new THREE.BoxGeometry(2.5, 0.04, 0.1).translate(2.8, 0, 0).rotateY((k * Math.PI * 2) / 3))), iron, 0, 0, 0, hub);
  const white = mats.block.clone(); white.color.set('#fff6ea'); const red = mats.block.clone(); red.color.set('#b5452f');
  const LX = 39.5, LZ = -10.2; const drumAt = (y0, y1, r0, r1, mat) => { const geo = new THREE.CylinderGeometry(r1, r0, y1 - y0, 40, 1, true), uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 4, (uv.getY(i) * (y1 - y0)) / 3); const m = add(geo, mat, LX, (y0 + y1) / 2, LZ); statics.push(m); return m; };
  const R = (y) => 2.7 - y * 0.075; [[0, 5, white], [5, 8.4, red], [8.4, 11.8, white], [11.8, 13.6, red]].forEach(([a, b, m]) => drumAt(a, b, R(a), R(b), m));
  add(new THREE.CylinderGeometry(2.3, 1.9, 0.4, 40), mats.block, LX, 13.8, LZ); inst(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 6), iron, Array.from({ length: 20 }, (_, i) => T(LX + Math.cos(i * 0.314) * 2.15, 14.4, LZ + Math.sin(i * 0.314) * 2.15))); add(new THREE.TorusGeometry(2.15, 0.04, 6, 50).rotateX(Math.PI / 2), iron, LX, 14.85, LZ);
  add(new THREE.CylinderGeometry(1.25, 1.25, 2, 12, 1, true), new THREE.MeshPhysicalMaterial({ color: '#dff4ff', roughness: 0.05, transparent: true, opacity: 0.25, side: THREE.DoubleSide }), LX, 15, LZ).castShadow = false; add(new THREE.ConeGeometry(1.6, 1.2, 24), std('#8c2f20', 0.5, 0.3), LX, 16.6, LZ); add(new THREE.SphereGeometry(0.16, 12, 8), brass, LX, 17.3, LZ);
  for (const [y, a] of [[3, 0.3], [7, -0.2], [10.5, 0.25]]) { const w = add(new THREE.BoxGeometry(0.5, 0.95, 0.3), lit('#ffcf87', 0.35), LX + Math.sin(a) * R(y), y, LZ + Math.cos(a) * R(y) - 0.05); w.castShadow = false; }
  const core = add(new THREE.SphereGeometry(0.42, 20, 14), new THREE.MeshBasicMaterial(), LX, 15, LZ), rayM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uK: { value: 0 } }, vertexShader: 'varying float vL; varying vec3 vN, vV; void main(){ vL = -position.x / 60.; vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }', fragmentShader: 'varying float vL; varying vec3 vN, vV; uniform float uK; void main(){ float f = pow(clamp(abs(dot(normalize(vN), normalize(vV))), 0., 1.), 1.5); gl_FragColor = vec4(vec3(1., .86, .58) * f * pow(clamp(1. - vL, 0., 1.), 1.6) * uK, 1.); }' });
  const rays = new THREE.Group(); rays.position.set(LX, 15, LZ); scene.add(rays); for (const s of [0, Math.PI]) { const m = new THREE.Mesh(new THREE.ConeGeometry(5, 60, 32, 1, true).rotateZ(-Math.PI / 2).translate(-30, 0, 0), rayM); m.rotation.y = s; rays.add(m); }
  let blaze = 0; const from = V(), to = V(LX, 15, LZ);
  tick.push((dt, c) => { const n = c.lenses.slice(2).filter((q) => q.lit).length; blaze = damp(blaze, c.done ? 1 : 0, 1.2, dt); const k = 0.08 + n * 0.5 + blaze * 4; core.material.color.setRGB(k, k * 0.86, k * 0.55); core.scale.setScalar(1 + blaze * 0.6); rayM.uniforms.uK.value = blaze * 0.9; rays.visible = blaze > 0.01; rays.rotation.y += dt * 0.7; spokes.rotation.y = -c.hub; hub.userData.rose.rotation.y += dt * (0.05 + n * 0.15 + blaze);
    c.lenses.slice(2).forEach((q) => { if (q.lit) fx.beam(from.set(q.x, q.y, q.z), to, 0.07 + blaze * 0.08, 1, 0.6); }); map.dusk = blaze; });

  // ===== small life: gulls, floats, boats, crates =====
  const wing = (s) => { const sh = new THREE.BufferGeometry(); sh.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.09, 0, 0, -0.09, s * 0.3, 0.03, 0.05, s * 0.3, 0.03, 0.05, 0, 0, -0.09, s * 0.28, 0.03, -0.08, s * 0.3, 0.03, 0.05, s * 0.28, 0.03, -0.08, s * 0.62, 0, -0.1], 3)); sh.setAttribute('uv', new THREE.Float32BufferAttribute(new Array(18).fill(0), 2)); sh.computeVertexNormals(); return sh; };
  const tint = (geo, c) => { geo = geo.index ? geo.toNonIndexed() : geo; const k = new THREE.Color(c), a = []; for (let i = 0; i < geo.attributes.position.count; i++) a.push(k.r, k.g, k.b); geo.setAttribute('color', new THREE.Float32BufferAttribute(a, 3)); return geo; };
  const gullG = mergeGeometries([tint(new THREE.SphereGeometry(0.1, 10, 8).scale(0.85, 0.8, 2), '#f6f4ee'), tint(new THREE.SphereGeometry(0.065, 8, 6).translate(0, 0.09, 0.2), '#ffffff'), tint(new THREE.ConeGeometry(0.02, 0.09, 5).rotateX(Math.PI / 2).translate(0, 0.08, 0.3), '#f0a030'), tint(new THREE.BoxGeometry(0.09, 0.015, 0.14).translate(0, 0.01, -0.22), '#d9d9d6'), tint(wing(1), '#aab4ba'), tint(wing(-1), '#aab4ba')]);
  const gullM = std('#ffffff', 0.8, 0, { vertexColors: true, side: THREE.DoubleSide }); gullM.onBeforeCompile = (sh) => { sh.vertexShader = 'attribute float aFlap;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n{ float w = max(0., abs(position.x) - .08); if (aFlap < -5.) { transformed.x = sign(position.x) * min(abs(position.x), .1 + w * .05); transformed.y += -w * .06 + .02; transformed.z -= w * .45; } else transformed.y += w * aFlap; }'); };
  const spots = [[-11.6, 0.42, -5.6], [-7.4, 0.42, -5.55], [-4.5, 0.42, -5.6], [0.2, 4.6, -5.9], [7.6, 0.42, -5.6], [14.6, 6.92, -5.55], [18, 6.92, -5.6], [35.4, 6.92, -5.55], [43, 6.92, -5.6]];
  const gulls = spots.map((s, i) => ({ home: V(...s), p: V(...s), yaw: rng(0, 6), fly: -1, ph: i })), aFlap = new THREE.InstancedBufferAttribute(new Float32Array(gulls.length), 1); gullG.setAttribute('aFlap', aFlap); const gm = new THREE.InstancedMesh(gullG, gullM, gulls.length); gm.castShadow = true; gm.frustumCulled = false; scene.add(gm);
  tick.push((dt) => { gulls.forEach((b, i) => { const t = uTime.value;
      if (b.fly < 0) { const near = uHeroes.value.some((h) => h.distanceTo(b.p) < 2.4) || (uWave.value.w > 0.3 && Math.hypot(b.p.x - uWave.value.x, b.p.z - uWave.value.y) < 4.5 && Math.abs(b.p.y - uHeroes.value[1].y) < 3); if (near) { b.fly = 0; b.dir = b.p.x < map.cx ? -1 : 1; map.emit('gull'); fx.burst(b.p.x, b.p.y, b.p.z, 4, 0.8, { r: 0.8, gr: 0.8, b: 0.8, a: 0.8, g: 0.6, life: 1.6, size: 0.05, drag: 2 }); } b.yaw += Math.sin(t * 0.7 + i * 3) > 0.96 ? dt * 3 : 0; aFlap.setX(i, -10); }
      else { b.fly += dt; const T1 = 13, k = b.fly / T1, a = b.fly * 0.75 * b.dir, r = 7 * Math.sin(Math.min(1, k) * Math.PI) + 0.01, nx = b.home.x + Math.sin(a) * r * b.dir, ny = b.home.y + Math.sin(Math.min(1, k) * Math.PI) * 4.6, nz = b.home.z - (1 - Math.cos(a)) * r * 0.8; b.yaw = Math.atan2(nx - b.p.x, nz - b.p.z); b.p.set(nx, ny, nz); aFlap.setX(i, Math.sin(b.fly * (k < 0.25 ? 19 : 9)) * (k > 0.3 && Math.sin(b.fly) > 0.2 ? 0.25 : 1.1)); if (k >= 1) { if (uHeroes.value.some((h) => h.distanceTo(b.home) < 3)) b.fly = 1; else { b.fly = -1; b.p.copy(b.home); } } }
      M.compose(b.p, Q.setFromEuler(E.set(0, b.yaw, 0)), one.setScalar(1.25)); gm.setMatrixAt(i, M); }); gm.instanceMatrix.needsUpdate = aFlap.needsUpdate = true; });
  // glass net floats: kick them, wash them away, watch them bob
  const fl = [[-8.5, 3.6], [-7.8, 3.2], [-7.9, 4.1], [-1.2, 2.8], [-0.6, 3.4], [8, -2.8], [8.6, -3.2], [8.2, 3.4]].map(([x, z]) => ({ p: V(x, 0.24, z), v: V(), q: new THREE.Quaternion() })); const fl2 = [[17, 3.6], [17.6, 3.2], [36, 3.8], [43, 3.6]].map(([x, z]) => ({ p: V(x, 6.74, z), v: V(), q: new THREE.Quaternion() })); fl.push(...fl2);
  const floatM = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.08, clearcoat: 1, transparent: true, opacity: 0.88 }), fm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.24, 20, 14), floatM, fl.length); fm.castShadow = true; fm.frustumCulled = false; scene.add(fm); fl.forEach((_, i) => fm.setColorAt(i, new THREE.Color(['#1f8a70', '#2a9db0', '#d98e2b', '#5aa85a'][i % 4])));
  const netM = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.25, 1), std('#8d7650', 1, 0, { wireframe: true }), fl.length); netM.frustumCulled = false; scene.add(netM);
  const ground = (x, z) => (Math.abs(z) > 5.75 ? SEA : x > -13.8 && x < 12 ? 0 : (x >= 12 && x < 20.1) || (x > 31.9 && x < 45.3) ? 6.5 : SEA);
  tick.push((dt) => { fl.forEach((b, i) => { const gy = ground(b.p.x, b.p.z), sea = gy === SEA, W = uWave.value;
      for (const [k, h] of uHeroes.value.entries()) { dq.copy(b.p).sub(h); dq.y = 0; const d = dq.length(); if (d < 0.55 && Math.abs(h.y - b.p.y) < 1) { const hv = map.hv[k], s = Math.max(1, Math.hypot(hv.x, hv.z)); b.v.addScaledVector(dq.normalize(), s * 0.9 - Math.min(s * 0.9, Math.max(0, b.v.dot(dq)))); b.v.y = Math.max(b.v.y, s * 0.22); b.p.addScaledVector(dq, 0.56 - d); if (s > 2) map.emit('tink'); } }
      const wl = Math.hypot(b.p.x - W.x, b.p.z - W.y); if (W.w > 0.2 && Math.abs(wl - W.z) < 0.6 && wl < 5 && Math.abs(b.p.y - uHeroes.value[1].y) < 1.5) { b.v.x += ((b.p.x - W.x) / (wl + 0.1)) * 40 * dt; b.v.z += ((b.p.z - W.y) / (wl + 0.1)) * 40 * dt; b.v.y = Math.max(b.v.y, 1.6); }
      for (const o of fl) if (o !== b) { dq.copy(b.p).sub(o.p); const d = dq.length(); if (d < 0.48 && d > 0.01) { dq.multiplyScalar(1 / d); b.p.addScaledVector(dq, (0.48 - d) / 2); const rel = b.v.dot(dq) - o.v.dot(dq); if (rel < 0) { b.v.addScaledVector(dq, -rel * 0.9); o.v.addScaledVector(dq, rel * 0.9); } } }
      b.v.y -= 14 * dt; const x0 = b.p.x, z0 = b.p.z, wasUp = b.p.y; b.p.addScaledVector(b.v, dt); if (ground(b.p.x, b.p.z) > b.p.y + 0.1) { b.p.x = x0; b.p.z = z0; b.v.x *= -0.5; b.v.z *= -0.5; }
      if (sea) { const f = SEA + 0.08 + Math.sin(uTime.value * 1.5 + i) * 0.06; if (b.p.y < f) { if (wasUp > f && b.v.y < -3) { fx.splash(b.p.x, b.p.z); map.emit('splash'); } b.v.y += (f - b.p.y) * 60 * dt; b.v.multiplyScalar(Math.exp(-2.2 * dt)); b.v.z += Math.sign(b.p.z) * 0.12 * dt; } } else if (b.p.y < gy + 0.24) { b.p.y = gy + 0.24; b.v.y = Math.abs(b.v.y) > 1 ? Math.abs(b.v.y) * 0.45 : 0; b.v.x *= Math.exp(-0.9 * dt); b.v.z *= Math.exp(-0.9 * dt); }
      if (b.p.y < SEA - 3) b.p.y = SEA; const s = Math.hypot(b.v.x, b.v.z); if (s > 0.02) b.q.premultiply(Q.setFromAxisAngle(dq.set(b.v.z / s, 0, -b.v.x / s), (s * dt) / 0.24)); M.compose(b.p, b.q, one.set(1, 1, 1)); fm.setMatrixAt(i, M); netM.setMatrixAt(i, M); }); fm.instanceMatrix.needsUpdate = netM.instanceMatrix.needsUpdate = true; });
  // rowing boats on moorings
  const hull = (() => { const geo = new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); p.setXYZ(i, x * 1.75, y * 0.5 + 0.12 * x * x, z * 0.62 * (1 - 0.25 * Math.max(0, x))); } geo.computeVertexNormals(); return geo; })();
  const boats = [[-5.5, -8.2, 0.15, '#3c7f8f', -6.2], [7.6, 7.9, -0.1, '#b4543c', 7.4], [-10.5, 8.0, 0.1, '#d9c49a', -10]].map(([x, z, yaw, c, px], i) => { const b = new THREE.Group(), hm = mats.plank.clone(); hm.color.set(c); hm.side = THREE.DoubleSide; add(hull, hm, 0, 0.3, 0, b); add(new THREE.TorusGeometry(1, 0.045, 6, 40).rotateX(Math.PI / 2).scale(1.75, 1, 0.6), dark, 0, 0.36, 0, b); for (const s of [-0.6, 0.4]) texBox(0.28, 0.05, 1.05, 1, s, 0.24, 0, mats.plank, mats.plank, b); b.position.set(x, SEA, z); b.rotation.y = yaw; scene.add(b); const end = V(x, SEA + 0.6, z - Math.sign(z) * 0.5), r = mkRope(V(px, 0.3, Math.sign(z) * 5.6), end, 8, 1.25); return { b, x, z, yaw, r, i, kick: 0 }; });
  inst(new THREE.CylinderGeometry(0.13, 0.17, 0.5, 12), iron, boats.map((b) => T(b.r.a.x, 0.22, b.r.a.z)));
  tick.push((dt) => boats.forEach((o) => { const t = uTime.value + o.i * 2, W = uWave.value; if (W.w > 0.8 && Math.abs(W.x - o.x) < 5) o.kick = 1; o.kick = damp(o.kick, 0, 0.8, dt); o.b.position.set(o.x + Math.sin(t * 0.5) * 0.15, SEA + 0.02 + Math.sin(t * 1.4) * 0.07, o.z + Math.cos(t * 0.6) * 0.12); o.b.rotation.set(Math.sin(t * 1.2) * 0.05 + Math.sin(t * 5) * o.kick * 0.16, o.yaw + Math.sin(t * 0.4) * 0.06, Math.sin(t * 1.5 + 1) * 0.035); o.r.b.set(o.b.position.x, o.b.position.y + 0.42, o.b.position.z - Math.sign(o.z) * 0.55); if (Math.random() < dt * 0.4) ripple(o.b.position.x, o.b.position.z, 0.35); }));
  // barrels and crates that rattle when someone lands or washes past
  const stack = [[-12.6, 0, -4.9, 'b'], [-11.9, 0, -5.1, 'b'], [-12.3, 0.78, -5.0, 'b'], [-0.9, 0, -5.2, 'c'], [-1.7, 0, -5.15, 'c'], [-1.3, 0.62, -5.2, 'c'], [6.9, 0, -5.2, 'b'], [10.6, 0, -5.1, 'c'], [13.2, 6.5, -4.9, 'b'], [44.3, 6.5, -4.6, 'c'], [44.3, 6.5, 4.8, 'b'], [32.7, 6.5, -4.9, 'c']];
  const barrelG = (() => { const p = []; for (let i = 0; i <= 8; i++) { const t = i / 8; p.push(new THREE.Vector2(0.27 + Math.sin(t * Math.PI) * 0.07, t * 0.78)); } p.unshift(new THREE.Vector2(0, 0)); p.push(new THREE.Vector2(0.24, 0.76), new THREE.Vector2(0, 0.74)); return new THREE.LatheGeometry(p, 18); })();
  const jigs = stack.map(([x, y, z, k], i) => { const o = new THREE.Group(); o.position.set(x, y, z); o.rotation.y = i * 1.7 % 0.7; scene.add(o); if (k === 'b') { add(barrelG, dark, 0, 0, 0, o); for (const h of [0.16, 0.6]) add(new THREE.TorusGeometry(0.315, 0.014, 5, 24).rotateX(Math.PI / 2), iron, 0, h, 0, o); } else texBox(0.62, 0.62, 0.62, 0.7, 0, 0.31, 0, mats.plank, mats.plank, o); return { o, k: 0, y }; });
  tick.push((dt) => jigs.forEach((j, i) => { const p = j.o.position, W = uWave.value; if (W.w > 0.5 && Math.hypot(p.x - W.x, p.z - W.y) < 4.5 && Math.abs(p.y - uHeroes.value[1].y) < 1.5) j.k = 1; if (map.thud && Math.hypot(p.x - map.thud.x, p.z - map.thud.z) < 3.2) j.k = Math.max(j.k, map.thud.k * 0.7); j.k = damp(j.k, 0, 3, dt); j.o.rotation.z = Math.sin(uTime.value * 26 + i) * j.k * 0.09; p.y = j.y + Math.abs(Math.sin(uTime.value * 20 + i)) * j.k * 0.05; }));
  // star motes
  const moteM = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.13, 0), lit('#ffe08a', 2.6), 12); moteM.frustumCulled = false; scene.add(moteM);

  // ===== ivy on the walls: sways in the breeze, shivers when a wave or a hero brushes past =====
  const leaf = new THREE.BufferGeometry(); leaf.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -0.07, -0.07, 0.02, 0, -0.17, 0.05, 0, 0, 0, 0, -0.17, 0.05, 0.07, -0.07, 0.02], 3)); leaf.computeVertexNormals();
  const ivyM = std('#ffffff', 0.65, 0, { side: THREE.DoubleSide }); ivyM.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, { uT: uTime, uW: uWave, uH: uHeroes }); sh.vertexShader = 'uniform float uT; uniform vec4 uW; uniform vec3 uH[2];\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    { vec3 b = instanceMatrix[3].xyz; float w = exp(-pow((length(b.xz - uW.xy) - uW.z) * .7, 2.)) * uW.w; for (int i = 0; i < 2; i++) w += smoothstep(1.4, .4, distance(b, uH[i] + vec3(0., 1., 0.))) * .5; transformed.z += position.y * (sin(uT * 1.6 + b.x + b.y * 2.) * .25 + sin(uT * 23. + b.y * 9.) * w * .9); }`); };
  const leaves = [], tone = []; const vine = (x, z, nx, nz, top, len) => { let a = 0; for (let y = 0; y < len; y += 0.055) { a += rng(-0.05, 0.05); const spread = rng(-0.2, 0.2) * (1 - (y / len) * 0.6), px = x + (nx ? nx * rng(0.02, 0.09) : a + spread), pz = z + (nz ? nz * rng(0.02, 0.09) : a + spread); leaves.push(T(px, top - y, pz, Math.atan2(nx, nz) + rng(-0.6, 0.6), rng(0.8, 1.7), undefined, undefined, rng(-0.3, 0.2), rng(-0.6, 0.6))); tone.push(rng()); } };
  for (const z of [-5.2, -4.8, -4.3, -2.6, 2.3, 2.7, 3.6, 4.4, 4.9, 5.3]) vine(11.98, z, -1, 0, 6.6, rng(1.2, 4.6)); for (let i = 0; i < 12; i++) vine(rng(12.4, 19.8), 5.63, 0, 1, 6.5, rng(0.8, 3.4)); for (let i = 0; i < 14; i++) vine(rng(32.4, 45), 5.63, 0, 1, 6.5, rng(0.8, 3.6)); for (const x of [-0.1, 0.2, 0.6, 3.2, 4.4]) vine(x, x > 3 ? -5.33 : -5.53, 0, 1, x > 3 ? 5.8 : 4.6, rng(0.6, 1.7));
  const ivy = inst(leaf, ivyM, leaves), ic = new THREE.Color(); tone.forEach((k, i) => ivy.setColorAt(i, ic.setHSL(0.24 + k * 0.05, 0.42, 0.13 + k * 0.14)));
  // the sea wall: buttresses, a carved spout where water pours over, and a broken ladder that says "not this way"
  for (const z of [-3.6, 3.2]) { texBox(0.7, 4.6, 0.9, 3, 11.75, 2.3, z, mats.block); texBox(0.45, 1.2, 0.7, 3, 11.8, 5.1, z, mats.block); }
  for (const z of [-1.35, 1.35]) texBox(0.5, 0.5, 0.35, 2, 11.95, 6.6, z, mats.block); texBox(0.75, 0.18, 2.4, 2, 11.8, 6.36, 0, mats.tiles);
  { const lad = []; for (const z of [-2.75, -2.25]) lad.push(new THREE.BoxGeometry(0.05, 2.3, 0.05).translate(11.85, 5.3, z)); for (let y = 4.4; y < 6.4; y += 0.36) lad.push(new THREE.BoxGeometry(0.04, 0.04, 0.5).translate(11.85, y, -2.5)); add(mergeGeometries(lad), iron); }
  mergeStatics();
  // the sea's mirror skips small and hidden things (the main camera sees layer 1 as well)
  g.camera.layers.enable(1); for (const m of [rockM, grass, ivy, fm, netM, segM, chainM, moteM, plankM, cages]) m.layers.set(1); for (const j of jigs) j.o.traverse((m) => m.layers.set(1)); hub.traverse((m) => m.layers.set(1)); g.scene.traverse((l) => { if (l.isLight) l.layers.enableAll(); });

  const map = { cx: 0, shake: 0, thud: null, dusk: 0, hv: [V(), V()], emit() {}, reset() { lamps.forEach((l) => { l.lit = false; }); gateY = gateV = laid = 0; },
    update(dt, c, level) { stepRopes(dt); tick.forEach((f) => f(dt, c)); map.thud = null;
      moteM.count = level.motes.length; level.motes.forEach((m, i) => { M.compose(vh.set(m.x, m.y + Math.sin(uTime.value * 2 + i) * 0.1, m.z), Q.setFromEuler(E.set(0, uTime.value * 2 + i, 0)), one.setScalar(m.taken ? 0 : 1).multiply(dq.set(1, 1.5, 1))); moteM.setMatrixAt(i, M); }); moteM.instanceMatrix.needsUpdate = true; } };
  return map;
}
