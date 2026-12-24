// Lumen (living sunstone) and Tide (living water): looks, blended animation and physical follow-through.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { NOISE, uTime } from './gfx.js';
const clamp = THREE.MathUtils.clamp, damp = THREE.MathUtils.damp;
const angDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

// Patterns live in body space so they stick to the skin while it moves. uJig makes the body wobble after impacts.
function skin(mat, frag, uni, more = {}) {
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { uT: uTime }, uni, more);
    sh.vertexShader = 'varying vec3 vBody; uniform float uT, uJig;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vBody = position; transformed += normal * uJig * sin(position.y * 13.0 - uT * 22.0) * 0.03;`);
    sh.fragmentShader = 'uniform float uT, uPower; varying vec3 vBody;\n' + NOISE + '\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + frag);
  };
  return mat;
}
const glow = (c, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) });
const bone = (root, name) => { let b = null; root.traverse((o) => { if (o.isBone && o.name === name) b = o; }); return b; };

// clip: [loops, playback rate]
const CLIPS = { idle: [1, 1], walk: [1, 1], run: [1, 1], dash: [0, 1.3], jump: [0, 1.5], flip: [0, 1.4], fall: [1, 1], land: [0, 1.9], beam: [0, 2.2], wave: [0, 2.2], gust: [0, 1.8], cheer: [1, 1], tumble: [1, 1.2], kite: [1, 0.8] };

export async function createHeroes(g) {
  const load = (u) => new GLTFLoader(g.manager).loadAsync(g.base + u + g.suffix);
  const files = await Promise.all([load('lumen.glb'), load('tide.glb')]);
  const uni = [0, 1].map(() => ({ uJig: { value: 0 }, uPower: { value: 0 } }));
  const sunstone = skin(new THREE.MeshPhysicalMaterial({ color: '#d4913c', roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.25, emissive: '#ff8a1e' }), `
    { float n = fbm(vBody * 7.0 + vec3(0., uT * .25, 0.));
      float vein = smoothstep(.055 + uPower * .05, .0, abs(n - .5)) * (.65 + .35 * sin(uT * (3.0 + uPower * 9.0) + vBody.y * 9.0));
      float rim = pow(1.0 - clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0., 1.), 2.5);
      totalEmissiveRadiance = vec3(1.0, .42, .06) * (.04 + uPower * .22 + vein * (1.5 + uPower * 2.0)) + vec3(1., .62, .25) * rim * (.6 + uPower); }`, uni[0]);
  const wn = g.wn.clone(); wn.repeat.set(5, 5); wn.needsUpdate = true;
  const waterFrag = (solid) => `
    { float n = fbm(vBody * 9.0 + vec3(0., -uT * .9, uT * .3));
      float rim = pow(1.0 - clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0., 1.), 3.0);
      float caustic = smoothstep(.35, .0, abs(fbm(vBody * 14.0 + uT * .6) - .5)) * .35;
      totalEmissiveRadiance = vec3(.05, .35, .5) * (${solid ? '.06' : '.12'} + caustic) + vec3(.85, 1., 1.) * (rim * .55 + smoothstep(.62, .78, n) * rim * 1.2);
      totalEmissiveRadiance += hue(vBody.y * .55 + n * .5 - uT * .25) * uPower * (.25 + rim * 1.1); }`;
  const clear = skin(new THREE.MeshPhysicalMaterial({ color: '#bff3ff', ior: 1.33, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.05, normalMap: wn, normalScale: new THREE.Vector2(0.35, 0.35), emissive: '#1fb8e0' }), waterFrag(false), uni[1], { transmission: { value: 1 }, thickness: { value: 0.45 }, attenuationColor: { value: new THREE.Color('#0b86a8') }, attenuationDistance: { value: 0.35 }, ...g.uGrab });
  clear.defines.USE_TRANSMISSION = ''; // three's glass, fed with our own copy of the picture
  // lower quality: no refraction pass, a glossy see-through body instead
  const glossy = skin(new THREE.MeshPhysicalMaterial({ color: '#2fa3c4', roughness: 0.08, clearcoat: 1, normalMap: wn, normalScale: new THREE.Vector2(0.35, 0.35), emissive: '#1fb8e0', transparent: true, opacity: 0.86 }), waterFrag(true), uni[1]);
  const brass = new THREE.MeshStandardMaterial({ color: '#c99a4a', metalness: 1, roughness: 0.32 });
  const wood = g.mats.plank.clone(); wood.color.set('#5a3b22');
  const tideParts = [];

  const heroes = files.map((f, i) => {
    const o = f.scene, isL = i === 0;
    o.traverse((m) => { if (!m.isMesh) return; m.castShadow = true; m.receiveShadow = isL; m.frustumCulled = false;
      if (/low-poly/.test(m.name)) m.material = glow(isL ? '#fff3c4' : '#d8fbff', 2.1); else { m.material = isL ? sunstone : clear; if (!isL) tideParts.push(m); } });
    const holder = new THREE.Group(), pivot = new THREE.Group(); // pivot = hips, so flips turn around the middle
    o.position.y = -new THREE.Box3().setFromObject(o).min.y - 0.95; pivot.position.y = 0.95; pivot.add(o); holder.add(pivot); g.scene.add(holder);
    const mixer = new THREE.AnimationMixer(o), acts = {};
    for (const c of f.animations) if (CLIPS[c.name]) { const a = mixer.clipAction(c); a.play(); a.paused = true; a.setEffectiveWeight(0); acts[c.name] = { a, w: 0, t: 0, d: c.duration }; }
    const head = bone(o, 'head'), hand = bone(o, 'wristR'), hair = new THREE.Group(); head.add(hair);
    const tool = new THREE.Group(); hand.add(tool); let tip;
    if (isL) {
      const shard = new THREE.OctahedronGeometry(0.035, 0), sm = glow('#ffd88a', 3);
      for (let k = 0; k < 9; k++) { const a = -1.15 + k * 0.2875, m = new THREE.Mesh(shard, sm), len = 1.6 + 1.6 * Math.cos(a * 1.1); m.scale.set(0.7, len, 0.7); m.position.set(Math.sin(a) * 0.11, 0.17 + Math.cos(a) * 0.05 + len * 0.02, -0.04 - Math.cos(a) * 0.04); m.rotation.set(-0.35, 0, -a * 0.9); hair.add(m); }
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 1.5, 10), wood); pole.position.y = 0.3; pole.castShadow = true;
      const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(0.085, 0), new THREE.MeshStandardMaterial({ color: '#c99a4a', metalness: 1, roughness: 0.3, wireframe: true })); cage.position.y = 1.1;
      tip = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 12), glow('#ffe2a0', 4)); tip.position.y = 1.1;
      const l = new THREE.PointLight('#ffb85a', 2, 4.5); l.position.y = 1.1; tool.add(pole, cage, tip, l); tool.userData = { cage, light: l };
      tool.rotation.x = Math.PI; tool.position.set(0, 0.07, 0.02);
    } else {
      for (let k = 0; k < 4; k++) { const s = (k - 1.5) * 0.045, pts = []; for (let n = 0; n <= 16; n++) { const t = n / 16; pts.push(new THREE.Vector3(s * (1 - t * 0.4), 0.14 + Math.sin(t * Math.PI * 1.35) * 0.12 + t * 0.03, 0.08 - t * 0.32)); }
        const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.045 - Math.abs(s) * 0.25, 8), clear); tideParts.push(m); hair.add(m); }
      const prof = []; for (let n = 0; n <= 12; n++) { const t = n / 12; prof.push(new THREE.Vector2(0.025 + 0.1 * Math.pow(t, 1.8), -t * 0.17)); }
      const bell = new THREE.Mesh(new THREE.LatheGeometry(prof, 24), new THREE.MeshStandardMaterial({ color: '#7fb3b0', metalness: 1, roughness: 0.35, side: THREE.DoubleSide })); bell.position.y = -0.06; bell.castShadow = true;
      tip = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 8), glow('#9ff4ff', 2)); tip.position.y = -0.2;
      tool.add(bell, new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.012, 8, 20), brass), tip); tool.rotation.x = Math.PI; tool.position.set(0, 0.09, 0);
    }
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.26, 18, 12), glow(isL ? '#ffcf6a' : '#8fecff', 2.6)); ball.position.y = 0.95; ball.visible = false; holder.add(ball);
    let wings = null; if (isL) { // glide: two sheets of sunlight, feathered in the shader
      wings = new THREE.Group(); wings.position.set(0, 0.42, -0.1); pivot.add(wings); const wm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uT: uTime }, vertexShader: 'varying vec2 vUv; uniform float uT; void main(){ vUv = uv; vec3 p = position; p.y += sin(uv.x * 2.6) * .28 + sin(uT * 7. - uv.x * 5.) * .06 * uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }',
        fragmentShader: NOISE + 'varying vec2 vUv; uniform float uT; void main(){ float tip = mix(1., .25 + .75 * abs(fract(vUv.x * 6.) - .5) * 2., vUv.x); float a = smoothstep(0., .08, vUv.y - (1. - tip) * .5) * smoothstep(1., .85, vUv.x) ; float f = smoothstep(.1, 0., abs(fract(vUv.x * 6.) - .5) - .38); float n = fbm(vec3(vUv.x * 5., vUv.y * 9. - uT * 1.5, uT * .4)); gl_FragColor = vec4(vec3(1.7, .85, .22) * a * (.35 + n * .7 + (1. - f) * .7 + smoothstep(.85, 1., vUv.y) * 1.2), a); }' });
      for (let k = 0; k < 2; k++) wings.add(new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.95, 20, 4).translate(0.95, 0, 0).rotateX(-Math.PI / 2), wm)); }
    return { ball, wings, swim: 0, orb: 0, fly: 0, i, holder, pivot, o, mixer, acts, head, hand, hair, tool, tip, uni: uni[i], yaw: Math.PI / 2, cur: 'idle', lean: new THREE.Vector2(), leanV: new THREE.Vector2(), last: new THREE.Vector3(), lv: new THREE.Vector3(), squash: 0, squashV: 0, hairA: new THREE.Vector2(), hairV: new THREE.Vector2(), toolA: 0, landT: 0, cheerT: 0, flipT: 9, step: 0, lookY: 0, lookP: 0, wasGround: true, gait: 0 };
  });
  let glass = true; g.glass = (on) => tideParts.forEach((m) => { m.material = on && glass ? clear : glossy; });
  g.onQuality((q) => { glass = q.glass; g.glass(true); });
  tideParts.forEach((m, i) => { m.renderOrder = 9; if (!i) m.onBeforeRender = (r, sc, cam, geo, mat) => { if (mat === clear) g.takeGrab(); }; });

  const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), v1 = new THREE.Vector3();

  // Chooses the clip for what the game says the hero is doing.
  function choose(h, p, sp, riding, won, st) {
    if (st === 'zip' || st === 'glide' || st === 'tow') return 'kite';
    if (st === 'orb') return 'tumble';
    if (st === 'swim') return p.powerAnim > 0 ? 'wave' : sp > 0.8 ? 'run' : 'walk';
    if (won && p.grounded) return 'cheer';
    if (p.lance) return 'beam';
    if (p.prism) return 'gust';
    if (p.dashAnim > 0) return 'dash';
    if (p.powerAnim > 0) return p.role === 'stitch' ? 'beam' : 'wave';
    if (riding) return 'kite';
    if (!p.grounded) return h.flipT < 0.42 ? 'flip' : p.vy > 0.5 ? 'jump' : 'fall';
    if (h.landT > 0 && sp < 1.5) return 'land';
    if (h.cheerT > 0 && sp < 0.6) return 'cheer';
    return sp > 3.4 ? 'run' : sp > 0.5 ? 'walk' : 'idle';
  }

  function update(h, p, partner, dt, { riding, won, look, st }, emit) {
    const pos = h.holder.position; const sp = Math.hypot(p.vx, p.vz);
    if (pos.distanceTo(p) > 3) { h.last.copy(p); h.lv.set(0, 0, 0); }
    h.swim = damp(h.swim, st === 'swim' ? 1 : 0, 9, dt); h.orb = damp(h.orb, st === 'orb' ? 1 : 0, 16, dt); h.fly = damp(h.fly, st === 'glide' || st === 'zip' || st === 'tow' ? 1 : 0, 8, dt);
    pos.set(p.x, p.y - h.swim * (0.86 + Math.sin(uTime.value * 2.2) * 0.05), p.z);
    h.landT -= dt; h.cheerT -= dt; h.flipT += dt;
    if (p.grounded && !h.wasGround) { const hit = clamp(-h.lv.y / 14, 0.15, 1); h.squashV -= 5 * hit; h.uni.uJig.value = Math.max(h.uni.uJig.value, hit); h.landT = 0.3; emit('land', h, hit); }
    if (!p.grounded && h.wasGround && p.vy > 3) { h.squashV += 3; emit('jump', h, 1); }
    if (h.canDJ && !p.canDoubleJump && !p.grounded && p.vy > 3 && !riding) { h.flipT = 0; emit('flip', h, 1); }
    h.canDJ = p.canDoubleJump; h.wasGround = p.grounded;

    // body turns toward where it is going instead of snapping
    const want = Math.PI / 2 - p.facing, turn = angDiff(want, h.yaw); h.yaw += turn * (1 - Math.exp(-14 * dt)); h.holder.rotation.y = h.yaw + (riding ? Math.sin(uTime.value * 3) * 0.5 : 0);

    // spring-driven lean into speed changes, hair and staff lag behind
    const ax = clamp((p.vx - h.lv.x) / Math.max(dt, 1e-3), -40, 40), az = clamp((p.vz - h.lv.z) / Math.max(dt, 1e-3), -40, 40), ay = clamp((p.vy - h.lv.y) / Math.max(dt, 1e-3), -60, 60); h.lv.set(p.vx, p.vy, p.vz);
    const c = Math.cos(h.yaw), s = Math.sin(h.yaw), fwd = ax * s + az * c, side = ax * c - az * s;
    const spr = (o, v, key, target, k, d) => { v[key] += ((target - o[key]) * k - v[key] * d) * dt; o[key] += v[key] * dt; };
    spr(h.lean, h.leanV, 'x', clamp(fwd * 0.012 + (p.grounded ? sp * 0.02 : 0), -0.35, 0.35), 160, 18); spr(h.lean, h.leanV, 'y', clamp(-side * 0.012 - turn * 0.22, -0.35, 0.35), 160, 18);
    h.squashV += (-h.squash * 260 - h.squashV * 17) * dt; h.squash = clamp(h.squash + h.squashV * dt, -0.22, 0.2);
    { const k = Math.max(0.02, 1 - h.orb); h.pivot.scale.set((1 - h.squash * 0.5) * k, (1 + h.squash) * k, (1 - h.squash * 0.5) * k); } h.ball.visible = h.orb > 0.05; h.ball.scale.setScalar(h.orb * (1 + Math.sin(uTime.value * 30) * 0.1));
    if (h.wings) { h.wings.visible = h.fly > 0.03 && st !== 'zip'; h.wings.children.forEach((w, k) => { const sgn = k ? -1 : 1; w.scale.set(sgn * h.fly, 1, h.fly); w.rotation.z = sgn * (0.12 + Math.sin(uTime.value * 5) * 0.1 + clamp(p.vy * 0.03, -0.2, 0.3)); }); } h.pivot.position.y = 0.95 * (1 + h.squash);
    h.pivot.rotation.set(h.lean.x + h.swim * (0.35 + Math.min(sp, 3) * 0.3) + (st === 'glide' ? 0.75 : st === 'zip' ? -0.35 : st === 'tow' ? 0.5 + Math.sin(uTime.value * 4) * 0.12 : 0) * h.fly + (h.flipT < 0.42 ? (h.flipT / 0.42) * Math.PI * 2 : 0), 0, h.lean.y);
    spr(h.hairA, h.hairV, 'x', clamp(-fwd * 0.012 - sp * 0.02 + ay * 0.004, -0.3, 0.3), 90, 7); spr(h.hairA, h.hairV, 'y', clamp(side * 0.012 + turn * 0.3, -0.3, 0.3), 90, 7);
    h.hair.rotation.set(h.hairA.x + Math.sin(uTime.value * 2.1) * 0.03, 0, h.hairA.y);
    h.uni.uJig.value = damp(h.uni.uJig.value, h.i ? 0.12 : 0, 3.5, dt);
    h.uni.uPower.value = damp(h.uni.uPower.value, p.lance || p.prism || won ? 1 : p.powerAnim > 0 ? 0.7 : 0, 9, dt);

    // clip blending: weights glide, feet stay in step with ground speed
    const name = choose(h, p, sp, riding, won, st);
    if (name !== h.cur) { if (!CLIPS[name][0] && h.acts[name].w < 0.3) h.acts[name].t = 0; h.cur = name; }
    const loco = name === 'walk' || name === 'run'; h.gait = (h.gait + dt * (st === 'swim' ? 0.9 + sp * 0.12 : sp > 3.4 ? sp / 4.1 : Math.max(sp, 0.9) / 1.5)) % 1;
    let sum = 0;
    for (const [n, k] of Object.entries(h.acts)) {
      let t = n === name ? 1 : 0; if (loco && (n === 'walk' || n === 'run')) { const r = clamp((sp - 2) / 2.6, 0, 1); t = n === 'run' ? r : 1 - r; }
      k.w = damp(k.w, t, name === 'flip' || name === 'dash' ? 24 : 13, dt); if (k.w < 0.002) k.w = 0; sum += k.w;
      if (n === 'walk' || n === 'run') k.t = h.gait * k.d;
      else { k.t += dt * CLIPS[n][1]; if (CLIPS[n][0]) k.t %= k.d; else k.t = Math.min(k.t, k.d * 0.995); }
      if ((n === 'beam' && p.lance) || (n === 'gust' && p.prism)) k.t = Math.min(k.t, k.d * 0.45) + 0.0001; // hold the pose
    }
    for (const k of Object.values(h.acts)) { k.a.setEffectiveWeight(sum ? k.w / sum : 0); k.a.time = k.t; }
    h.mixer.update(0);
    const foot = Math.floor(h.gait * 2); if (loco && p.grounded && foot !== h.step) { h.step = foot; emit('step', h, sp > 3.4 ? 1 : 0.5); }

    // staff swings up to fire, hangs otherwise
    h.toolA = damp(h.toolA, h.i === 0 && (p.lance || p.powerAnim > 0) ? 1 : 0, 16, dt); if (h.i === 0) { h.tool.rotation.x = Math.PI * (1 - h.toolA); h.tool.userData.cage.rotation.y += dt * (1 + h.toolA * 12); h.tool.userData.light.intensity = 2 + h.toolA * 6; h.tip.scale.setScalar(1 + h.toolA * (0.8 + Math.sin(uTime.value * 40) * 0.15)); }
    else h.tool.rotation.z = h.hairA.y * 1.5 + (p.powerAnim > 0 ? Math.sin(uTime.value * 50) * 0.5 : 0);

    // eyes follow what matters: the target, or the partner
    v1.copy(look || partner).sub(pos); const ly = clamp(angDiff(Math.atan2(v1.x, v1.z), h.yaw), -1.5, 1.5), lp = clamp(-Math.atan2(v1.y + (look ? -1.6 : 0), Math.hypot(v1.x, v1.z) + 0.01), -0.5, 0.4), on = h.flipT > 0.5 && Math.abs(ly) < 1.45 ? 1 : 0;
    h.lookY = damp(h.lookY, clamp(ly, -1, 1) * on * 0.8, 6, dt); h.lookP = damp(h.lookP, lp * on * 0.7, 6, dt);
    h.holder.updateMatrixWorld(true); h.head.parent.getWorldQuaternion(q1); q2.setFromAxisAngle(UP, h.lookY).multiply(new THREE.Quaternion().setFromAxisAngle(v1.set(Math.cos(h.yaw), 0, -Math.sin(h.yaw)), h.lookP));
    h.head.quaternion.premultiply(q1.clone().invert().multiply(q2).multiply(q1)); h.holder.updateMatrixWorld(true);
  }
  return { list: heroes, update, tipOf: (i, out) => heroes[i].tip.getWorldPosition(out) };
}
