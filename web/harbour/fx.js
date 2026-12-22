// Light beams, pools, geysers, waterfalls, sparks and footprints.
import * as THREE from 'three';
import { NOISE, uTime, ripple, uWave, SEA } from './gfx.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), rnd = (a, b) => a + Math.random() * (b - a);
// Premultiplied output: alpha 0 adds light, alpha 1 covers. One blend mode serves fire, foam and steam.
const blend = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
const shader = (uniforms, vertexShader, fragmentShader, extra) => new THREE.ShaderMaterial({ uniforms: { uT: uTime, ...uniforms }, vertexShader, fragmentShader: NOISE + fragmentShader, ...blend, ...extra });
const VERT = 'varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';

export function createFx(g) {
  const { scene } = g, UP = V(0, 1, 0);
  // ---- particles
  const N = 1100, P = Array.from({ length: N }, () => ({ life: 0 })); let pi = 0;
  const geo = new THREE.BufferGeometry(), aPos = new Float32Array(N * 3), aCol = new Float32Array(N * 4), aSize = new Float32Array(N);
  geo.setAttribute('position', new THREE.BufferAttribute(aPos, 3)); geo.setAttribute('aCol', new THREE.BufferAttribute(aCol, 4)); geo.setAttribute('aSize', new THREE.BufferAttribute(aSize, 1));
  const uScale = { value: 800 };
  const pts = new THREE.Points(geo, new THREE.ShaderMaterial({ uniforms: { uScale }, ...blend,
    vertexShader: 'attribute vec4 aCol; attribute float aSize; varying vec4 vC; uniform float uScale; void main(){ vC = aCol; vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = aSize * uScale / -mv.z; }',
    fragmentShader: 'varying vec4 vC; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., .1, d); gl_FragColor = vec4(vC.rgb * a, vC.a * a); }' })); pts.frustumCulled = false; pts.renderOrder = 5; scene.add(pts);
  const spawn = (x, y, z, vx, vy, vz, o) => { Object.assign(P[pi++ % N], { x, y, z, vx, vy, vz, g: 9, size: 0.1, grow: 0, life: 1, max: o.life || 1, r: 1, gr: 1, b: 1, a: 1, drag: 0.5 }, o); };
  const water = { r: 0.75, gr: 0.92, b: 0.97, a: 0.75 }, spark = { r: 2.4, gr: 1.5, b: 0.45, a: 0 }, steam = { r: 0.5, gr: 0.5, b: 0.52, a: 0.4 };
  const burst = (x, y, z, n, speed, o, up = 1) => { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = speed * rnd(0.3, 1); spawn(x, y, z, Math.cos(a) * s, up * rnd(0.4, 1.2) * speed, Math.sin(a) * s, { ...o, life: (o.life || 0.7) * rnd(0.6, 1.2), size: (o.size || 0.09) * rnd(0.6, 1.4) }); } };
  const hueCol = (h, k) => { const c = new THREE.Color().setHSL(h % 1, 1, 0.55); return { r: c.r * k, gr: c.g * k, b: c.b * k, a: 0 }; };

  // ---- beams
  const bg = new THREE.CylinderGeometry(1, 1, 1, 14, 1, true); bg.translate(0, 0.5, 0);
  const beams = Array.from({ length: 18 }, () => {
    const u = { uRain: { value: 0 }, uLen: { value: 1 }, uK: { value: 0 } };
    const m = new THREE.Mesh(bg, shader(u, 'varying vec2 vUv; varying vec3 vN, vV; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * vec3(position.x, 0., position.z)); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }', `
      varying vec2 vUv; varying vec3 vN, vV; uniform float uT, uRain, uLen, uK;
      void main(){ float f = abs(dot(normalize(vN), normalize(vV))); float s = fbm(vec3(vUv.x * 6., vUv.y * uLen * 1.5 - uT * 9., uT));
        float side = cross(normalize(vV), normalize(vN)).y * .5 + .5;
        vec3 c = mix(vec3(1., .62, .18), hue(side * .85 - uT * .1) * 1.15, uRain);
        float core = pow(f, 5.); vec3 col = c * (pow(f, 1.4) * (.7 + s * 1.1)) * 1.7 + vec3(1., .9, .6) * core * 1.4 * (1. - uRain);
        col = mix(col, (hue(side * .82 + .02) * 1.25 + .06) * (.55 + s * .5) + core * .12, uRain); gl_FragColor = vec4(col * uK * mix(1., smoothstep(0., .35, f), uRain), uRain * .8 * uK * smoothstep(0., .35, f)); }`, { side: THREE.DoubleSide })); m.visible = false; m.frustumCulled = false; m.renderOrder = 4; m.userData = u; scene.add(m); return m;
  });
  let bi = 0; const d = V();
  function beam(a, b, width, rain = 0, k = 1) {
    const m = beams[bi++]; if (!m) return; d.copy(b).sub(a); const len = d.length(); if (len < 0.05) return;
    m.visible = true; m.position.copy(a); m.quaternion.setFromUnitVectors(UP, d.normalize()); m.scale.set(width, len, width); m.userData.uRain.value = rain; m.userData.uLen.value = len; m.userData.uK.value = k;
  }

  // ---- pools, geysers, waterfalls
  const slot = (n, make) => Array.from({ length: n }, () => { const m = make(); m.visible = false; m.frustumCulled = false; scene.add(m); return m; });
  const disc = new THREE.CircleGeometry(1, 40); disc.rotateX(-Math.PI / 2);
  const pools = slot(3, () => { const u = { uHeat: { value: 0 }, uA: { value: 1 } }; const m = new THREE.Mesh(disc, shader(u, VERT, `
    varying vec3 vP; uniform float uT, uHeat, uA;
    void main(){ float r = length(vP.xz), edge = r + (vn(vec3(vP.xz * 3., uT * .7)) - .5) * .22; float in1 = smoothstep(.98, .9, edge);
      float rings = sin(r * 26. - uT * 6.) * .5 + .5; float ca = smoothstep(.12, 0., abs(fbm(vec3(vP.xz * 4., uT * .8)) - .5));
      float bub = smoothstep(.62, .75, vn(vec3(vP.xz * 9., uT * 6.))) * uHeat; vec3 cold = vec3(.03, .3, .38), hot = vec3(1.1, .45, .1);
      vec3 col = mix(cold, hot, uHeat * .6) * .7 + vec3(.5, .95, 1.) * (ca * .5 + rings * .1) + vec3(1.) * (bub + smoothstep(.12, 0., abs(edge - .9)) * .8);
      gl_FragColor = vec4(col * in1 * uA, .72 * in1 * uA); }`, { polygonOffset: true, polygonOffsetFactor: -2 })); m.userData = u; m.renderOrder = 2; return m; });
  const colG = new THREE.CylinderGeometry(1, 0.7, 1, 28, 14, true); colG.translate(0, 0.5, 0);
  const geysers = slot(3, () => { const u = { uA: { value: 1 } }; const m = new THREE.Mesh(colG, shader(u, `varying vec2 vUv; varying float vF; uniform float uT;
    void main(){ vUv = uv; vec3 p = position; float w = 1. + .16 * sin(p.y * 9. - uT * 13. + uv.x * 12.) + smoothstep(.75, 1., p.y) * .9; p.xz *= w; vec4 mv = modelViewMatrix * vec4(p, 1.); vF = abs(dot(normalize(normalMatrix * vec3(p.x, 0., p.z)), normalize(-mv.xyz))); gl_Position = projectionMatrix * mv; }`, `
    varying vec2 vUv; varying float vF; uniform float uT, uA;
    void main(){ float n = fbm(vec3(vUv.x * 9., vUv.y * 5. - uT * 5., uT * .5)), st = smoothstep(.38, .72, n); float a = (st * .85 + .1) * smoothstep(1., .7, vUv.y) * smoothstep(0., .07, vUv.y + n * .05) * smoothstep(.05, .6, vF) * uA;
      gl_FragColor = vec4(mix(vec3(.25, .62, .72), vec3(1.), st) * a, a * .8); }`, { side: THREE.DoubleSide })); m.userData = u; m.renderOrder = 3; return m; });
  const fallG = new THREE.PlaneGeometry(1, 1, 12, 20), FALL = 'varying vec2 vUv; uniform vec3 uA0, uB0; void main(){ vUv = uv; float t = 1. - uv.y; vec3 d = uB0 - uA0; vec2 n = normalize(vec2(-d.z, d.x)); vec3 p = vec3(uA0.xz + d.xz * t, uA0.y + d.y * t * t).xzy; p.xz += n * position.x * (1.8 + t * .9); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }';
  const falls = slot(3, () => { const u = { uK: { value: 0 }, uEnd: { value: 0 }, uA0: { value: V() }, uB0: { value: V() } }; const m = new THREE.Mesh(fallG, shader(u, FALL, `
    varying vec2 vUv; uniform float uT, uK, uEnd;
    void main(){ float t = 1. - vUv.y, e = min(vUv.x, 1. - vUv.x); float n = fbm(vec3(vUv.x * 14., vUv.y * 4. + uT * 5., 1.)), st = smoothstep(.36, .7, n);
      float a = (.35 + .6 * st) * smoothstep(0., .16, e + n * .12 - .05) * step(t, uK) * step(uEnd, t);
      gl_FragColor = vec4(mix(vec3(.12, .5, .6), vec3(1.), st) * a, a * .85); }`, { side: THREE.DoubleSide })); m.userData = u; m.renderOrder = 3; return m; });
  const rings = slot(6, () => { const u = { uA: { value: 0 } }; const m = new THREE.Mesh(disc, shader(u, VERT, `
    varying vec3 vP; uniform float uT, uA; void main(){ float r = length(vP.xz), an = atan(vP.z, vP.x); float n = fbm(vec3(vP.xz * 7., uT * 2.));
      float c = smoothstep(.62, .93, r + n * .1) * smoothstep(1., .95, r + n * .04); gl_FragColor = vec4(mix(vec3(.15, .6, .75), vec3(1.), smoothstep(.45, .65, n)) * c * uA, c * uA * .7); }`)); m.userData = u; m.renderOrder = 3; return m; });
  let ri = 0; const ringLive = rings.map(() => ({ t: 9 }));
  function wave(x, y, z, r) { const i = ri++ % rings.length; rings[i].position.set(x, y + 0.08, z); ringLive[i] = { t: 0, r }; uWave.value.set(x, z, 0, 1); burst(x, y + 0.2, z, 34, 3.6, { ...water, life: 0.6, size: 0.1 }, 0.8); }

  // ---- footprints: Tide's are wet, Lumen's glow
  const FN = 60, fm = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.13, 0.3).rotateX(-Math.PI / 2), shader({}, 'attribute vec4 aF; varying vec4 vF; varying vec2 vUv; void main(){ vF = aF; vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }',
    'varying vec4 vF; varying vec2 vUv; void main(){ vec2 p = (vUv - .5) * 2.; float a = smoothstep(1., .55, length(p * vec2(1. + p.y * .25, 1.))); gl_FragColor = vF * a; }', { polygonOffset: true, polygonOffsetFactor: -3 }), FN);
  const aF = new THREE.InstancedBufferAttribute(new Float32Array(FN * 4), 4); fm.geometry.setAttribute('aF', aF); fm.frustumCulled = false; scene.add(fm); const prints = Array.from({ length: FN }, () => ({ t: 99 })); let fi = 0;
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = V(1, 1, 1); for (let i = 0; i < FN; i++) fm.setMatrixAt(i, M.makeScale(0, 0, 0));
  function print(h) { const i = fi++ % FN, s = h.step ? 0.1 : -0.1, p = h.holder.position; M.compose(V(p.x + Math.cos(h.yaw) * s, p.y + 0.015, p.z - Math.sin(h.yaw) * s), Q.setFromAxisAngle(UP, h.yaw), S); fm.setMatrixAt(i, M); fm.instanceMatrix.needsUpdate = true; prints[i] = { t: 0, l: h.i === 0 }; }

  function update(dt, combo, sim) {
    g.camera.getWorldPosition(d); uScale.value = g.renderer.domElement.height / (2 * Math.tan((g.camera.fov * Math.PI) / 360));
    uWave.value.z += dt * 9; uWave.value.w = Math.max(0, uWave.value.w - dt * 1.6);
    pools.forEach((m, i) => { const q = combo.pools[i]; m.visible = !!q; if (!q) return; const grow = Math.min(1, (6 - q.ttl) * 2.4 - (q.from ? 0.9 : 0)); m.position.set(q.x, q.y + 0.03, q.z); m.scale.setScalar(Math.max(0.01, q.r * grow)); m.userData.uHeat.value = q.heat; m.userData.uA.value = Math.min(1, q.ttl);
      if (q.heat > 0.05) for (let k = 0; k < 2; k++) spawn(q.x + rnd(-1, 1), q.y + 0.1, q.z + rnd(-1, 1), 0, rnd(1, 3) * q.heat, 0, { ...steam, g: -0.5, life: 0.8, size: 0.25, grow: 0.8 }); });
    falls.forEach((m, i) => { const q = combo.pools[i], t = q ? 6 - q.ttl : 9; m.visible = !!q && !!q.from && t < 1.9; if (!m.visible) return; m.userData.uA0.value.set(q.from.x, q.from.y + 0.1, q.from.z); m.userData.uB0.value.set(q.x, q.y + 0.05, q.z); m.userData.uK.value = t * 2.6; m.userData.uEnd.value = Math.max(0, (t - 1.1) * 1.5); if (t > 0.35 && t < 1.6) burst(q.x, q.y + 0.1, q.z, 4, 2.4, { ...water, life: 0.5, size: 0.12 }); });
    geysers.forEach((m, i) => { const q = combo.geysers[i]; m.visible = !!q; if (!q) return; const t = 2.4 - q.ttl, h = 8.4 * Math.min(1, 1 - Math.pow(1 - Math.min(1, t * 2.2), 3)); m.position.set(q.x, q.y, q.z); m.scale.set(1.0, h, 1.0); m.userData.uA.value = Math.min(1, q.ttl * 2);
      for (let k = 0; k < 7; k++) { const a = Math.random() * 6.28, r = rnd(0.2, 1); spawn(q.x + Math.cos(a) * r, q.y + rnd(0, h * 0.8), q.z + Math.sin(a) * r, Math.cos(a) * 1.5, rnd(5, 11), Math.sin(a) * 1.5, { ...water, life: 0.7, size: rnd(0.05, 0.16) }); }
      for (let k = 0; k < 2; k++) spawn(q.x + rnd(-1, 1), q.y + h * rnd(0.3, 1), q.z + rnd(-1, 1), rnd(-0.6, 0.6), rnd(0.5, 2), rnd(-0.6, 0.6), { ...steam, g: -0.6, life: 1.6, size: 0.5, grow: 1.1 }); });
    rings.forEach((m, i) => { const q = ringLive[i]; q.t += dt; const k = q.t / 0.55; m.visible = k < 1; if (m.visible) { m.scale.setScalar(0.3 + q.r * (1 - (1 - k) ** 2)); m.userData.uA.value = 1 - k; } });
    prints.forEach((q, i) => { q.t += dt; const a = Math.max(0, 1 - q.t / 4.5); if (q.l) aF.setXYZW(i, 1.6 * a * a, 0.7 * a * a, 0.12 * a * a, 0); else aF.setXYZW(i, 0.01 * a, 0.04 * a, 0.05 * a, 0.5 * a); }); aF.needsUpdate = true;
    for (let i = 0; i < N; i++) { const p = P[i]; if (p.life <= 0) { aSize[i] = 0; continue; } p.life -= dt; if (p.t0 === undefined || p.life > p.t0) p.t0 = p.life;
      p.vy -= p.g * dt; const k = Math.exp(-p.drag * dt); p.vx *= k; p.vz *= k; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.size += p.grow * dt; if (p.y < SEA) p.life = 0;
      const f = Math.max(0, Math.min(1, (p.life / p.max) * 1.6)); aPos.set([p.x, p.y, p.z], i * 3); aCol.set([p.r * f, p.gr * f, p.b * f, p.a * f], i * 4); aSize[i] = p.size; }
    for (const k of ['position', 'aCol', 'aSize']) geo.attributes[k].needsUpdate = true;
  }
  return { update, beam, resetBeams() { bi = 0; beams.forEach((m) => { m.visible = false; }); }, wave, print, burst, spawn, water, spark, steam, hueCol,
    splash(x, z) { ripple(x, z, 1.4); burst(x, SEA + 0.1, z, 60, 5, { ...water, life: 1, size: 0.16 }, 1.4); } };
}
