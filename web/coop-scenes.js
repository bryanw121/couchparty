// Lumen & Tide: wordless in-engine cutscenes (intro, two chapter bridges, ending).
// The sim owns timing (state.scene = { id, t, dur }); this module stages a small set near the origin,
// hides the level, drives the camera and poses the real hero models. Audio cues live in coop-audio (audio.scene).
import * as THREE from 'three';
import { lighthouse, buildShip, buildShard, makeBoss, softDot, OCEAN_Y, toon, std, glow } from './coop-look.js';

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const k = (t, a, b) => clamp01((t - a) / (b - a));
const sm = (x) => x * x * (3 - 2 * x);
const inOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const outBack = (x) => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const outBounce = (x) => {
  const n = 7.5625, d = 2.75;
  if (x < 1 / d) return n * x * x;
  if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75;
  if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375;
  return n * (x -= 2.625 / d) * x + 0.984375;
};
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// camera keyframes: [t, pos, look, fov]; eased in-out between neighbours, with a gentle handheld drift
function camAt(keys, t, now, outPos, outLook) {
  let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)];
  const e = b[0] > a[0] ? inOut(k(t, a[0], b[0])) : 1;
  outPos.lerpVectors(a[1], b[1], e); outLook.lerpVectors(a[2], b[2], e);
  outPos.x += Math.sin(now * 0.0007) * 0.08; outPos.y += Math.sin(now * 0.0009 + 1) * 0.06;
  return a[3] + ((b[3] ?? a[3]) - a[3]) * e;
}

const LH = V(15, OCEAN_Y, -24); // set lighthouse base
const LAMP_Y = 19.5 + OCEAN_Y;

export function createScenes({ scene, camera, levelGroup, playerGroups, playerVisuals, heroes, backdrop, audio, makeGlyph, flash, shake }) {
  // the set is authored facing +x and mirrored so the camera looks across the sun (golden side light, no glare)
  const set = new THREE.Group(); set.visible = false; set.scale.x = -1; scene.add(set);
  const lh = lighthouse(); lh.position.copy(LH); set.add(lh);
  const lhu = lh.userData;
  lhu.cone.material = lhu.cone.material.clone(); lhu.cone.material.fog = false; lhu.cone.material.opacity = 0.1;
  // windows that light up as the heroes climb (one per chapter)
  const winMat = () => new THREE.MeshStandardMaterial({ color: '#3e3346', emissive: '#ffcf6a', emissiveIntensity: 0 });
  const windows = [6.2, 12.2].map((y) => { const w = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.3, 0.3), winMat()); w.position.set(LH.x, LH.y + y, LH.z + 2.15 - (y > 8 ? 0.35 : 0.1)); set.add(w); return w; });
  // frost creeping over the upper tower (Ch. 2 tease)
  const ice = new THREE.Group(); set.add(ice);
  const iceM = new THREE.MeshStandardMaterial({ color: '#c8f6ff', emissive: '#5fd6e8', emissiveIntensity: 0.35, roughness: 0.1, transparent: true, opacity: 0.9 });
  for (let i = 0; i < 16; i++) {
    const a = -0.9 + (i % 8) * 0.26, y = 10 + (i / 8 | 0) * 2.6 + (i % 3) * 0.5;
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.4 + (i % 4) * 0.35, 5), iceM);
    c.position.set(LH.x + Math.sin(a) * 2.0, LH.y + y, LH.z + Math.cos(a) * 2.0); c.rotation.set(Math.cos(a) * 0.6, 0, -Math.sin(a) * 0.6);
    c.userData.d = i * 0.06; ice.add(c);
  }
  // pier the heroes pop out on
  const pier = new THREE.Group(); set.add(pier);
  for (let i = 0; i < 12; i++) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.16, 3.2), std(['#c78a4e', '#b87a42', '#d49a5a'][i % 3], 0.7)); p.position.set(-3.6 + i * 0.68, -0.08, 0); pier.add(p); }
  for (const x of [-3.8, 0, 3.8]) for (const z of [-1.5, 1.5]) { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 2.2, 8), std('#7a4c2b')); post.position.set(x, -0.9, z); pier.add(post); }
  const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), new THREE.MeshStandardMaterial({ color: '#fff1b0', emissive: '#ffb84a', emissiveIntensity: 2 })); lantern.position.set(-3.8, 1.3, -1.5); pier.add(lantern);
  const lpost = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.2, 6), std('#3e3346')); lpost.position.set(-3.8, 0.6, -1.5); pier.add(lpost);
  // boats
  const ships = [V(-16, OCEAN_Y, -14), V(-9, OCEAN_Y, -20), V(-22, OCEAN_Y, -26)].map((p, i) => { const s = buildShip(); s.position.copy(p); s.rotation.y = 0.4 + i * 0.2; s.userData.p0 = p.clone(); s.scale.setScalar(1.1); set.add(s); return s; });
  // Tempest-9 and its storm puffs
  const boss = makeBoss(); boss.scale.setScalar(1.6); set.add(boss);
  const bossEyes = []; boss.traverse((o) => { if (o.material && o.material.emissive && o.material.emissive.getHexString() === 'ff4da6') bossEyes.push(o); });
  const puffM = new THREE.MeshLambertMaterial({ color: '#4a4560', emissive: '#2a2440', emissiveIntensity: 0.4, transparent: true, opacity: 0.95 });
  const puffs = Array.from({ length: 14 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), puffM); m.userData = { a: i / 14 * Math.PI * 2, r: 3 + (i % 3) * 1.4, y: (i % 4) * 0.7 - 1, s: 1.4 + (i % 5) * 0.35 }; set.add(m); return m; });
  // lightning bolt (rebuilt each strike)
  const boltM = new THREE.MeshBasicMaterial({ color: '#fffbe0', transparent: true, opacity: 1, toneMapped: false });
  let bolt = null;
  function strike(from, to) {
    if (bolt) set.remove(bolt);
    const pts = []; const n = 9;
    for (let i = 0; i <= n; i++) { const p = from.clone().lerp(to, i / n); if (i && i < n) p.add(V((Math.random() - 0.5) * 1.4, (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 1.4)); pts.push(p); }
    bolt = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.1), 40, 0.22, 6), boltM);
    bolt.userData.t = 0; set.add(bolt);
  }
  // shards
  const shardTargets = [V(-1.2, 0.05, 0.2), V(1.2, 0.05, -0.1), V(-30, OCEAN_Y + 3, -40), V(-12, OCEAN_Y + 2, -50), V(30, OCEAN_Y + 4, -45), V(40, OCEAN_Y + 2, -10), V(-35, OCEAN_Y + 3, 5), V(8, OCEAN_Y + 2, -60)];
  const shards = shardTargets.map((tg, i) => { const s = buildShard(i === 1 ? '#bff6ff' : '#fff1a0'); s.userData.tg = tg; s.userData.d = i < 2 ? 0.35 + i * 0.25 : 0.1 * i; set.add(s); return s; });
  // pop bursts + rainbow
  const burstM = new THREE.SpriteMaterial({ map: softDot(), color: '#fff3c0', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const bursts = [0, 1].map(() => { const b = new THREE.Sprite(burstM.clone()); b.visible = false; set.add(b); return b; });
  const rainbow = new THREE.Group(); set.add(rainbow);
  ['#ff8a8a', '#ffd452', '#68ffcf', '#7ab8ff'].forEach((c, i) => { const r = new THREE.Mesh(new THREE.TorusGeometry(5.4 - i * 0.42, 0.2, 8, 48, Math.PI), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.85, depthWrite: false })); rainbow.add(r); });
  rainbow.position.set(0.5, 0.2, -5);
  const rainM = new THREE.MeshBasicMaterial({ color: '#cfefff', transparent: true, opacity: 0.6 });
  const rain = Array.from({ length: 18 }, (_, i) => { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 3), rainM); d.userData.o = Math.random(); d.userData.x = (Math.random() - 0.5) * 1.6; d.userData.z = (Math.random() - 0.5) * 0.8; set.add(d); return d; });
  // power icons that pop over the heroes in the intro
  const icons = [makeGlyph('sun', 1.0), makeGlyph('wave', 1.0)]; icons.forEach((g) => { g.visible = false; set.add(g); });
  // intro gag: a stray little shard that both heroes dive for (they bonk heads, it floats off)
  const miniShard = buildShard('#fff1a0'); miniShard.scale.setScalar(0.55); miniShard.visible = false; set.add(miniShard);
  const bonkStarGeo = new THREE.OctahedronGeometry(1, 0), bonkStarMat = glow('#fff26a', 2.2);
  const bonkStars = Array.from({ length: 12 }, (_, i) => { const m = new THREE.Mesh(bonkStarGeo, bonkStarMat); m.visible = false; m.userData = { a: (i / 12) * Math.PI * 2 + Math.random() * 0.4, v: 2 + Math.random() * 1.6, up: 2 + Math.random() * 2 }; set.add(m); return m; });

  const skyU = backdrop.sky?.material?.uniforms;
  const sky0 = skyU ? { top: skyU.top.value.clone(), mid: skyU.mid.value.clone(), hor: skyU.hor.value.clone() } : null;
  const skyStorm = { top: new THREE.Color('#1c1d3a'), mid: new THREE.Color('#4a4560'), hor: new THREE.Color('#7a6f86') };
  const sun0 = backdrop.sun.intensity;
  function storm(amount) {
    if (skyU) for (const key of ['top', 'mid', 'hor']) skyU[key].value.copy(sky0[key]).lerp(skyStorm[key], amount);
    backdrop.sun.intensity = sun0 * (1 - amount * 0.7);
  }

  const camP = new THREE.Vector3(), camL = new THREE.Vector3();
  let active = null, t0 = 0, lastT = 0, cues = {}, wasStrike = false;
  const saved = [];

  function begin(id) {
    active = id; cues = {};
    miniShard.visible = false; bonkStars.forEach((m) => { m.visible = false; });
    set.visible = true;
    // hide every gameplay object (keep the sky/sea, lights, the set and the two hero rigs)
    saved.length = 0;
    for (const o of scene.children) if (o !== set && o !== backdrop.group && !o.isLight && !playerGroups.includes(o)) { saved.push([o, o.visible]); o.visible = false; }
    playerGroups.forEach((g, i) => g.children.forEach((c) => { if (c !== playerVisuals[i]) { saved.push([c, c.visible]); c.visible = false; } }));
    playerVisuals.forEach((v) => { v.scale.setScalar(1); v.rotation.set(0, 0, 0); });
    document.body.classList.add('scene');
    audio.scene?.(id);
  }
  function end() {
    set.visible = false;
    for (const [o, v] of saved) o.visible = v;
    document.body.classList.remove('scene');
    storm(0); lhu.lamp.material.emissiveIntensity = 4; lhu.cone.visible = true;
    playerGroups.forEach((g) => { g.visible = true; g.scale.setScalar(1); });
    heroes.forEach((h) => { h.userData.body.scale.set(1, 1, 1); h.userData.body.rotation.set(0, 0, 0); });
    audio.stopScene?.();
    const dip = document.getElementById('dip'); if (dip) { dip.classList.remove('on'); dip.classList.add('hold'); } // the view fades it once the first play frame is drawn
    active = null;
  }
  const once = (key, t, at, fn) => { if (t >= at && !cues[key]) { cues[key] = true; fn(); } };

  // pose helper for the real hero models
  function pose(i, { x = 0, y = 0, z = 0, yaw = 0, s = 1, armL = 0, armR = 0, armUp = 0, head = 0, nod = 0, mouth = 0, hop = 0 }) {
    const g = playerGroups[i], u = heroes[i].userData;
    g.visible = s > 0.01; g.position.set(-x, y + hop, z); g.rotation.set(0, -yaw, 0); g.scale.setScalar(Math.max(0.001, s));
    if (u.arms) { u.arms[0].rotation.x = armL; u.arms[1].rotation.x = armR; u.arms.forEach((a) => { a.rotation.z = a.userData.z0 * (1 + armUp); }); }
    u.head.rotation.y = head; u.head.rotation.x = nod;
    if (u.mouth) u.mouth.scale.y = 0.35 + mouth * 0.9;
    if (u.feet) u.feet.forEach((f) => f.position.copy(f.userData.base));
  }
  const hideHeroes = () => playerGroups.forEach((g) => { g.visible = false; });

  const SHOTS = {
    intro(t, now) {
      const fov = camAt([
        [0, V(-20, 7, 24), V(12, 11, -24), 42], [3.0, V(-10, 5, 14), V(14, 14, -24), 40],
        [5.6, V(-6, 4, 12), V(14, 17, -24), 44], [6.6, V(-4, 5, 13), V(12, 16, -22), 46],
        [9.2, V(0, 2.6, 8), V(0, 1.0, 0), 40], [14, V(0, 1.9, 6.2), V(0, 1.1, 0), 36]], t, now, camP, camL);
      // storm rolls in 3-5 s, eases off once the heroes appear
      storm(sm(k(t, 3, 4.6)) * (1 - sm(k(t, 10.5, 13.5)) * 0.85));
      ice.visible = false; windows.forEach((w) => { w.material.emissiveIntensity = 0; });
      const lit = t < 5.2 ? 1 : 0;
      lhu.lamp.material.emissiveIntensity = lit ? 4 : 0.15; lhu.cone.visible = !!lit; lhu.pivot.rotation.y = t * 0.6;
      ships.forEach((sh, i) => { sh.userData.setLit(lit); sh.position.copy(sh.userData.p0).add(V(t * 0.35, Math.sin(now * 0.002 + i) * 0.08, t * 0.1)); sh.rotation.z = Math.sin(now * 0.0016 + i) * 0.05; });
      // Tempest-9 descends over the tower
      boss.visible = t > 2.6 && t < 9.5;
      const bd = outBack(k(t, 2.8, 4.4));
      boss.position.set(LH.x - 3, LH.y + 34 - bd * 9, LH.z + 1); boss.scale.setScalar(1.6 * (1 - sm(k(t, 8.2, 9.4)) * 0.6));
      boss.rotation.y = Math.sin(now * 0.001) * 0.2 + 0.4;
      bossEyes.forEach((e) => { e.material.emissiveIntensity = t > 4.4 ? 6 : 1; });
      puffs.forEach((p) => { const u = p.userData, a = u.a + now * 0.0003; p.visible = boss.visible; p.position.set(boss.position.x + Math.cos(a) * u.r * 1.2, boss.position.y + u.y + 0.8, boss.position.z - 3.5 + Math.sin(a) * u.r * 0.4); p.scale.setScalar(u.s * 0.75 * bd); });
      once('bolt', t, 5.2, () => { strike(boss.position.clone().add(V(0, -1, 0)), V(LH.x, LAMP_Y, LH.z)); flash(); shake(0.6); });
      // lens shatters into star shards (6.0 s): two of them arc down onto the pier
      shards.forEach((sh) => {
        const u = sh.userData, st = 6.0 + u.d * 0.5, dur = u.tg.y > -0.5 && Math.abs(u.tg.x) < 3 ? 3.0 : 1.8, p = k(t, st, st + dur);
        sh.visible = t > st && (p < 1 || Math.abs(u.tg.x) < 3) && t < (Math.abs(u.tg.x) < 3 ? 10.0 + (u.tg.x > 0 ? 0.3 : 0) : 99);
        const from = V(LH.x, LAMP_Y, LH.z), arc = Math.sin(p * Math.PI) * (u.tg.distanceTo(from) * 0.35);
        sh.position.lerpVectors(from, u.tg, inOut(p)).add(V(0, arc, 0));
        if (p >= 1 && Math.abs(u.tg.x) < 3) sh.position.y = u.tg.y + 0.3 + Math.abs(Math.sin((t - st - dur) * 9)) * 0.3 * Math.max(0, 1 - (t - st - dur) * 1.5);
        sh.rotation.y = now * 0.004; u.halo.material.opacity = 0.5 + Math.sin(now * 0.02) * 0.2;
      });
      // pop! two sparks become Lumen and Tide
      // gag (10.8-13.2): a stray little shard drifts down between them; both dive for it, bonk heads,
      // reel back seeing stars while it floats away, then crack up laughing
      const ms = k(t, 10.8, 11.4), away = k(t, 11.95, 13.2);
      miniShard.visible = t > 10.8 && away < 1;
      miniShard.position.set(away * 1.8, 2.8 - sm(ms) * 1.2 + Math.sin(now * 0.004) * 0.06 + sm(away) * 3.2, 0.2);
      miniShard.rotation.y = now * 0.004; miniShard.userData.halo.material.opacity = (0.5 + Math.sin(now * 0.02) * 0.2) * (1 - away);
      bonkStars.forEach((m) => {
        const bt = t - 11.95, u = m.userData;
        m.visible = bt > 0 && bt < 0.75;
        if (m.visible) { m.position.set(Math.cos(u.a) * u.v * bt, 1.65 + u.up * bt - 4 * bt * bt, Math.sin(u.a) * u.v * 0.5 * bt); m.scale.setScalar(0.12 * (1 - bt / 0.9)); m.rotation.set(now * 0.006, now * 0.004, 0); }
      });
      [0, 1].forEach((i) => {
        const pt = 10.0 + i * 0.3, b = bursts[i], bp = k(t, pt, pt + 0.5), sd = i ? 1 : -1;
        b.visible = t > pt && bp < 1; b.position.set(i ? 1.2 : -1.2, 0.8, 0); b.scale.setScalar(0.5 + bp * 3.5); b.material.opacity = 1 - bp;
        const s = t < pt ? 0 : outBack(k(t, pt, pt + 0.45));
        const lunge = sm(k(t, 11.5, 11.95)), knock = outBack(k(t, 11.95, 12.35)), recover = sm(k(t, 12.5, 12.9));
        const x = sd * (1.2 - lunge * 0.78 + (t > 11.95 ? knock * 0.5 - recover * 0.1 : 0));
        const look = sm(k(t, 10.9, 11.3)) * (1 - sm(k(t, 13.0, 13.4)));
        const dazed = t > 11.95 && t < 12.6;
        const laughK = sm(k(t, 12.55, 12.8)) * (1 - sm(k(t, 13.3, 13.6)));
        pose(i, {
          x, z: 0, s,
          yaw: -sd * look * (t < 11.95 ? 1.2 : 0.9) + sd * 0.15 * (1 - look),
          hop: (t > pt ? Math.abs(Math.sin(k(t, pt, pt + 0.6) * Math.PI)) * 0.5 : 0) + Math.sin(lunge * Math.PI) * 0.55 + Math.abs(Math.sin(now * 0.016)) * 0.08 * laughK,
          head: -sd * look * 0.3 + (dazed ? Math.sin(now * 0.02) * 0.25 : 0), nod: t < 11.95 ? -0.45 * sm(k(t, 11.0, 11.3)) * (1 - lunge) : 0,
          [i ? 'armL' : 'armR']: -lunge * (t < 11.95 ? 2.4 : 0),
          armUp: t < 11.95 ? lunge * 1.2 : t > 12.8 ? sm(k(t, 12.8, 13.2)) * 0.6 : laughK * 1.4,
          mouth: t > pt && t < pt + 0.5 ? 1 : t < 11.4 && t > 10.95 ? 0.8 : dazed ? 0.15 : laughK * (0.8 + Math.sin(now * 0.016) * 0.2),
        });
        const u = heroes[i].userData;
        // squash on the bonk, a little wobble, then settle
        const bt = t - 11.95, sq = bt > 0 && bt < 0.8 ? 1 - 0.3 * Math.exp(-bt * 6) * Math.cos(bt * 24) : 1;
        u.body.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
        u.body.rotation.z = dazed ? Math.sin(now * 0.012 + i) * 0.12 : 0;
        if (u.eyes && (dazed || laughK > 0.2)) u.eyes.forEach((e) => { e.scale.y = dazed ? 0.25 : 1 - 0.7 * laughK; });
        if (u.mouth) u.mouth.scale.x = dazed ? 1.6 : 1.3;
        const ic = icons[i], ip = k(t, 12.8 + i * 0.15, 13.2 + i * 0.15);
        ic.visible = ip > 0; ic.position.set(i ? 1.2 : -1.2, 2.6 + Math.sin(now * 0.004 + i) * 0.06, 0); ic.scale.setScalar(outBack(ip) * 0.9);
      });
      once('bonk', t, 11.95, () => shake(0.25));
      once('pop0', t, 10.0, () => shake(0.15));
      return fov;
    },
    ch1to2(t, now) {
      // over the heroes' shoulders, crane up the tower: a window lights, frost creeps over the stairs above
      const fov = camAt([[0, V(-3, 2.2, 7), V(LH.x, LH.y + 3, LH.z), 44], [2.0, V(-2, 5, 4), V(LH.x, LH.y + 7, LH.z), 40], [6, V(2, 12, -6), V(LH.x, LH.y + 12.5, LH.z), 36]], t, now, camP, camL);
      storm(0.25); lhu.lamp.material.emissiveIntensity = 0.15; lhu.cone.visible = false;
      ships.forEach((sh) => sh.userData.setLit(0));
      boss.visible = false; puffs.forEach((p) => { p.visible = false; });
      windows[0].material.emissiveIntensity = sm(k(t, 1.6, 2.2)) * 3; windows[1].material.emissiveIntensity = 0;
      ice.visible = true; ice.children.forEach((c) => c.scale.setScalar(outBack(k(t, 3.0 + c.userData.d, 3.6 + c.userData.d))));
      [0, 1].forEach((i) => pose(i, { x: i ? 0.8 : -0.8, z: 1.2, yaw: Math.PI + (i ? 0.15 : -0.15), head: 0, nod: -0.35 * sm(k(t, 0.5, 2)), hop: i === 0 ? Math.abs(Math.sin(k(t, 2.0, 2.5) * Math.PI)) * 0.4 : 0, armUp: k(t, 2, 2.3) * (1 - k(t, 2.8, 3.2)) }));
      once('win', t, 1.9, () => shake(0.05));
      return fov;
    },
    ch2to3(t, now) {
      // top of the tower: Tempest-9 drops onto the beacon, eyes snap open, thunder
      const fov = camAt([[0, V(LH.x - 11, LAMP_Y + 1.5, LH.z + 12), V(LH.x, LAMP_Y + 1.5, LH.z), 44], [3.4, V(LH.x - 9, LAMP_Y + 2.2, LH.z + 11), V(LH.x, LAMP_Y + 3.2, LH.z), 40], [4.2, V(LH.x - 8, LAMP_Y + 3.2, LH.z + 10), V(LH.x, LAMP_Y + 3.6, LH.z), 38], [6, V(LH.x - 7.4, LAMP_Y + 3.4, LH.z + 9.2), V(LH.x, LAMP_Y + 3.8, LH.z), 37]], t, now, camP, camL);
      storm(0.6 + sm(k(t, 3.5, 4.2)) * 0.4); lhu.lamp.material.emissiveIntensity = 0.15; lhu.cone.visible = false;
      windows.forEach((w) => { w.material.emissiveIntensity = 3; }); ice.visible = true; ice.children.forEach((c) => c.scale.setScalar(1));
      hideHeroes();
      boss.visible = true; boss.scale.setScalar(1.3);
      const d = outBounce(k(t, 0.8, 2.4));
      boss.position.set(LH.x, LAMP_Y + 16 - d * 13.4, LH.z + 0.4); boss.rotation.y = -0.6 + sm(k(t, 3.2, 3.6)) * 0.6;
      bossEyes.forEach((e) => { e.material.emissiveIntensity = t < 3.5 ? 0.2 : 8 + Math.sin(now * 0.03) * 2; e.scale.y = t < 3.5 ? 0.15 : 0.7 * outBack(k(t, 3.5, 3.8)); });
      puffs.forEach((p) => { const u = p.userData, a = u.a + now * 0.0005; p.visible = t > 3.6; p.position.set(boss.position.x + Math.cos(a) * u.r * 1.3, boss.position.y + u.y + 1.5, boss.position.z - 4 + Math.sin(a) * u.r * 0.5); p.scale.setScalar(u.s * 0.5 * outBack(k(t, 3.6, 4.4))); });
      once('land', t, 1.55, () => shake(0.3));
      once('eyes', t, 3.5, () => { flash(); shake(0.7); });
      once('b1', t, 4.3, () => strike(boss.position.clone().add(V(-1, 1, 0)), V(LH.x - 9, OCEAN_Y, LH.z + 2)));
      once('b2', t, 5.0, () => strike(boss.position.clone().add(V(1, 1, 0)), V(LH.x + 8, OCEAN_Y, LH.z - 3)));
      return fov;
    },
    ending(t, now) {
      // pays off the intro: beacon relit, the boats light up and turn for home; then a happy little cloud and a rainbow
      const fov = camAt([[0, V(-14, 5, 18), V(14, 14, -24), 42], [5.6, V(-10, 6, 15), V(10, 12, -22), 40], [6.4, V(0, 2.4, 8.5), V(0, 1.6, -1), 42], [10, V(0, 2.1, 7.2), V(0, 1.7, -1), 38]], t, now, camP, camL);
      storm(1 - sm(k(t, 0, 1.2)));
      const relit = sm(k(t, 0.6, 1.0));
      lhu.lamp.material.emissiveIntensity = 0.15 + relit * 6 - k(t, 1.0, 2.0) * 2; lhu.cone.visible = relit > 0.5; lhu.pivot.rotation.y = t * 0.8;
      once('relit', t, 0.7, () => flash());
      windows.forEach((w) => { w.material.emissiveIntensity = 3; }); ice.visible = false;
      ships.forEach((sh, i) => {
        const lt = 1.6 + i * 0.7; sh.userData.setLit(sm(k(t, lt, lt + 0.3)));
        const turn = sm(k(t, lt + 0.3, lt + 1.6));
        sh.rotation.y = 0.4 + i * 0.2 - turn * 1.6; sh.position.copy(sh.userData.p0).add(V(-turn * t * 0.6, Math.sin(now * 0.002 + i) * 0.08, -turn * t * 0.4));
        sh.rotation.z = Math.sin(now * 0.0016 + i) * 0.05;
      });
      const pierShot = t > 6.0;
      boss.visible = pierShot; puffs.forEach((p) => { p.visible = false; });
      boss.scale.setScalar(0.42); boss.position.set(0.3 + Math.sin(now * 0.001) * 0.3, 3.0 + Math.sin(now * 0.002) * 0.15, -2.6);
      bossEyes.forEach((e) => { e.material.emissiveIntensity = 1.5; e.scale.y = 0.3; });
      rainbow.visible = pierShot; rainbow.children.forEach((r, i) => { r.material.opacity = 0.85 * sm(k(t, 6.6 + i * 0.12, 7.4 + i * 0.12)); });
      rain.forEach((d) => { const u = d.userData, q = (now * 0.0015 + u.o) % 1; d.visible = pierShot; d.position.set(boss.position.x + u.x, boss.position.y - 0.6 - q * 3.2, boss.position.z + u.z); });
      // heroes wave at the camera, freeze-frame at the end
      const ft = Math.min(t, 9.3);
      [0, 1].forEach((i) => pose(i, { x: i ? 1.1 : -1.1, z: 0.4, s: pierShot ? 1 : 0.001, yaw: (i ? -0.2 : 0.2), hop: Math.abs(Math.sin(ft * 5 + i)) * 0.25 * k(ft, 6.8, 7.2), armUp: 0.2, [i ? 'armL' : 'armR']: -2.6 + Math.sin(ft * 14 + i) * 0.4, mouth: 0.8, head: Math.sin(ft * 2 + i) * 0.1 }));
      return fov;
    },
  };

  return {
    get active() { return !!active; },
    // returns true while a scene owns the picture
    update(sc, dt, now) {
      if (!sc) { if (active) end(); return false; }
      if (sc.id !== active) { if (active) end(); begin(sc.id); t0 = now - sc.t * 1000; }
      let t = (now - t0) / 1000;
      if (Math.abs(t - sc.t) > 0.6) { t0 = now - sc.t * 1000; t = sc.t; }
      t = Math.min(t, sc.dur || 99); lastT = t;
      for (const sh of shards) sh.visible = false;
      icons.forEach((g) => { g.visible = false; }); bursts.forEach((b) => { b.visible = false; });
      rainbow.visible = false; rain.forEach((d) => { d.visible = false; });
      const fov = (SHOTS[sc.id] || SHOTS.intro)(t, now);
      if (bolt) { bolt.userData.t += dt; boltM.opacity = Math.max(0, 1 - bolt.userData.t * 3) * (Math.sin(bolt.userData.t * 60) > -0.3 ? 1 : 0.2); if (bolt.userData.t > 0.4) { set.remove(bolt); bolt = null; } }
      camP.x = -camP.x; camL.x = -camL.x;
      camera.position.copy(camP); camera.lookAt(camL);
      if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
      backdrop.follow(camL.x, camL.z);
      return true;
    },
    get t() { return lastT; },
  };
}
