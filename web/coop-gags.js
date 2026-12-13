// Lumen & Tide humor on the TV: wordless slapstick layered on top of the hero animation.
// The sim reports moments (src/games/coop-gags.js); this file plays them:
//   splash  Lumen fizzles out in steam and comes back soggy + dim under a rain cloud, sneezes sparks;
//           Tide pops back up spouting water like a whale. The partner laughs.
//   bonk    whoever got landed on squashes like a spring and sees stars.
//   zap     Lumen's beam went through Tide: Tide jumps, steaming. Lumen giggles.
//   soak    Tide's wave drenched Lumen: wet + droopy, then shakes dry like a dog. Tide giggles.
//   offer / hi5 / hang   raised hand, slap with a star pop, or a slow droop under a gloomy cloud.
// Idle bits (TV-only, no sim): stand still ~7 s and Lumen juggles light (badly), Tide blows a bubble.
import * as THREE from 'three';
import { softDot, glow, toon, OCEAN_Y } from './coop-look.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const seg = (t, a, b) => ease((t - a) / (b - a));
const IDLE_START = 7, IDLE_EVERY = 12;

export function createGags({ scene, heroes, audio }) {
  let clock = 0;
  const seen = new Set();
  const fx = new THREE.Group(); scene.add(fx);

  // ---------- particles: a small pool of sprites and star meshes ----------
  const dot = softDot();
  const mkSprite = (add) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); s.visible = false; fx.add(s); return s; };
  const soft = Array.from({ length: 140 }, () => ({ o: mkSprite(false), life: 0 }));
  const shine = Array.from({ length: 40 }, () => ({ o: mkSprite(true), life: 0 }));
  const starGeo = new THREE.OctahedronGeometry(1, 0), starMat = glow('#fff26a', 2.2);
  const stars = Array.from({ length: 36 }, () => { const m = new THREE.Mesh(starGeo, starMat); m.visible = false; fx.add(m); return { o: m, life: 0 }; });
  let si = 0, hi = 0, ti = 0;
  function emit(pool, idx, { x, y, z, vx = 0, vy = 0, vz = 0, g = -9, life = 1, size = 0.3, color = '#ffffff', grow = 0 }) {
    const p = pool[idx % pool.length];
    Object.assign(p, { x, y, z, vx, vy, vz, g, life, max: life, size, grow });
    if (p.o.material.color && !p.o.isMesh) p.o.material.color.set(color);
    p.o.visible = true;
    return idx + 1;
  }
  const R = () => Math.random();
  function burst(kind, n, at, { speed = 3, up = 2, g = -9, life = 1, size = 0.3, color = '#ffffff', spread = 1, grow = 0 } = {}) {
    for (let i = 0; i < n; i++) {
      const a = R() * Math.PI * 2, s = speed * (0.4 + R() * 0.6);
      const o = { x: at.x, y: at.y, z: at.z, vx: Math.cos(a) * s * spread, vy: up * (0.5 + R()), vz: Math.sin(a) * s * 0.5, g, life: life * (0.7 + R() * 0.5), size: size * (0.6 + R() * 0.8), color, grow };
      if (kind === 'star') ti = emit(stars, ti, o); else if (kind === 'shine') hi = emit(shine, hi, o); else si = emit(soft, si, o);
    }
  }
  function stepPool(pool, dt, isStar) {
    for (const p of pool) {
      if (p.life <= 0) { p.o.visible = false; continue; }
      p.life -= dt; p.vy += p.g * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      const k = clamp(p.life / p.max, 0, 1);
      p.o.position.set(p.x, p.y, p.z);
      if (isStar) { p.o.scale.setScalar(p.size * (0.4 + 0.6 * k)); p.o.rotation.set(clock * 6, clock * 4, 0); }
      else { p.o.scale.setScalar(p.size * (1 + p.grow * (1 - k))); p.o.material.opacity = Math.min(1, k * 1.8); }
      if (p.life <= 0) p.o.visible = false;
    }
  }

  // ---------- props: rain/gloom clouds, juggling orbs, a bubble, dizzy stars ----------
  function cloud(col) {
    const g = new THREE.Group();
    for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.2 + (i % 2) * 0.06, 10, 8), toon(col)); c.position.set((i - 1.5) * 0.2, (i % 2) * 0.08, 0); g.add(c); }
    g.userData.drops = Array.from({ length: 6 }, () => { const d = new THREE.Mesh(new THREE.CapsuleGeometry(0.02, 0.08, 2, 4), new THREE.MeshBasicMaterial({ color: '#8fd8ff' })); g.add(d); return d; });
    g.scale.setScalar(1.5); g.visible = false; fx.add(g); return g;
  }
  const clouds = [cloud('#7d86a3'), cloud('#7d86a3')];
  const orbs = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.17, 1), glow('#fff0a0', 2.5)); m.visible = false; fx.add(m); return m; });
  const bubble = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshStandardMaterial({ color: '#bff6ff', transparent: true, opacity: 0.35, roughness: 0.05, emissive: '#5fe6ff', emissiveIntensity: 0.2, depthWrite: false }));
  bubble.visible = false; fx.add(bubble);
  const dizzy = [0, 1].map(() => Array.from({ length: 4 }, () => { const m = new THREE.Mesh(starGeo, starMat); m.visible = false; fx.add(m); return m; }));

  // ---------- per-hero wet tint + glow dimming (materials cloned once so nothing else changes colour) ----------
  const WET = new THREE.Color('#5d6f8a');
  const mats = heroes.map((h) => {
    const list = [];
    h.traverse((m) => {
      if (!m.isMesh || m.userData.outline || !m.material || !m.material.color) return;
      m.material = m.material.clone();
      list.push({ m: m.material, c0: m.material.color.clone(), e0: m.material.emissive ? m.material.emissiveIntensity : null });
    });
    return list;
  });
  function wet(i, k, dim) {
    for (const { m, c0, e0 } of mats[i]) {
      m.color.copy(c0).lerp(WET, k * 0.55);
      if (e0 !== null && dim !== undefined && m !== heroes[i].userData.orb?.material) m.emissiveIntensity = e0 * (1 - dim);
    }
  }

  const st = [0, 1].map(() => ({ soggy: -99, spout: -99, laugh: -99, laughFor: 0, bonk: -99, zap: -99, soak: -99, offer: -99, hang: -99, hi5: -99, idle: 0, bit: -99, sneezed: true, shook: true, popped: true, juggled: true, wasWet: false }));
  const giggle = (i, d = 0) => audio.play?.(i === 0 ? 'giggleLumen' : 'giggleTide', d);
  function laugh(i, at, dur = 2.2) { st[i].laugh = at; st[i].laughFor = dur; }

  // ---------- events from the sim ----------
  function events(state) {
    const list = state.gags || [];
    if (state.phase === 'cutscene') return;
    const fresh = list.filter((g) => !seen.has(g.id));
    for (const g of fresh) seen.add(g.id);
    if (seen.size > 400) { const keep = new Set(list.map((g) => g.id)); for (const id of seen) if (!keep.has(id)) seen.delete(id); }
    const bothFell = fresh.filter((g) => g.type === 'splash').length > 1;
    for (const g of fresh) {
      const i = g.who, o = 1 - i, s = st[i];
      if (g.type === 'splash') {
        burst('soft', 26, { x: g.x, y: OCEAN_Y, z: g.z }, { speed: 2, up: 5, g: -12, life: 1.1, size: 0.35, color: '#dff7ff' });
        audio.play?.('splash');
        if (i === 0) { burst('soft', 16, { x: g.x, y: OCEAN_Y + 0.2, z: g.z }, { speed: 0.6, up: 2.2, g: 1.2, life: 1.8, size: 0.9, color: '#ffffff', grow: 0.5 }); audio.play?.('fizzle'); s.soggy = clock; s.sneezed = false; }
        else { s.spout = clock + 0.7; }
        if (!bothFell) { laugh(o, clock + 0.35); giggle(o, 0.4); }
      } else if (g.type === 'bonk') {
        const on = g.on ?? o;
        st[on].bonk = clock; st[on].bonkKick = true;
        burst('star', 10, { x: g.x, y: g.y, z: g.z }, { speed: 3, up: 3, g: -8, life: 0.7, size: 0.13 });
        audio.play?.('bonk');
      } else if (g.type === 'zap') {
        s.zap = clock; s.zapKick = true; audio.play?.('sizzle'); laugh(o, clock + 0.5, 1.3); giggle(o, 0.5);
      } else if (g.type === 'soak') {
        s.soak = clock; s.shook = false; audio.play?.('drench'); laugh(o, clock + 0.4, 1.6); giggle(o, 0.45);
      } else if (g.type === 'offer') {
        s.offer = clock; s.hang = -99;
      } else if (g.type === 'hi5') {
        st[0].hi5 = st[1].hi5 = clock; st[0].offer = st[1].offer = -99;
        burst('star', 14, { x: g.x, y: g.y + 2.0, z: g.z }, { speed: 3.5, up: 2.5, g: -6, life: 0.8, size: 0.13 });
        burst('shine', 6, { x: g.x, y: g.y + 2.0, z: g.z }, { speed: 1, up: 0.5, g: 0, life: 0.35, size: 1.2, color: '#fff3c0' });
        audio.play?.('slap');
      } else if (g.type === 'hang') {
        s.hang = clock; s.offer = -99; audio.play?.('womp');
      }
    }
  }

  // ---------- per-hero overlay, called at the end of the hero loop ----------
  // i: hero index (0 Lumen, 1 Tide); p: sim player; g: hero's group (world position); an: coop-view anim state
  function hero(i, p, g, an, phase) {
    const u = heroes[i].userData, s = st[i], t = clock;
    const spd = Math.hypot(p.vx || 0, p.vz || 0);
    const calm = p.grounded && spd < 1.5;
    const head = new THREE.Vector3(g.position.x, g.position.y + 1.9, g.position.z);
    u.body.position.y = 0; u.body.rotation.y = 0;
    let wetK = 0, dim = 0;

    // splash aftermath
    const sg = t - s.soggy;
    if (i === 0 && sg > 0.3 && sg < 3.4) {
      const k = 1 - seg(sg, 2.8, 3.4);
      wetK = Math.max(wetK, k); dim = Math.max(dim, 0.75 * k);
      if (u.crown) { u.crown.scale.y = 1 - 0.65 * k; u.crown.rotation.x = 0.9 * k; }
      clouds[i].visible = true; rainOver(clouds[i], head, t);
      if (!s.sneezed && sg > 2.0) { s.sneezed = true; an.sqV -= 5; burst('shine', 14, { x: head.x, y: head.y - 0.5, z: head.z + 0.4 }, { speed: 4, up: 1.5, g: -6, life: 0.6, size: 0.22, color: '#ffd84a' }); audio.play?.('sneeze'); }
      if (sg > 1.9 && sg < 2.15) { u.body.rotation.x = -0.35; if (u.mouth) u.mouth.scale.y = 1.2; }
    } else if (i === 0) { clouds[i].visible = false; }
    if (i === 1 && t > s.spout && t - s.spout < 0.9) {
      if (Math.floor((t - s.spout) * 30) !== Math.floor((t - s.spout - 1 / 30) * 30)) burst('soft', 3, head, { speed: 0.6, up: 5.5, g: -12, life: 0.9, size: 0.22, color: '#bff2ff' });
      if (!s.spouted) { s.spouted = true; audio.play?.('spout'); }
      squint(u, 0.25); if (u.mouth) u.mouth.scale.y = 1.1;
    } else if (i === 1 && t - s.spout > 0.9) s.spouted = false;

    // bonked: spring squash + dizzy stars
    const bk = t - s.bonk;
    if (s.bonkKick) { s.bonkKick = false; an.sqV -= 9; }
    const dz = bk > 0 && bk < 1.8;
    dizzy[i].forEach((m, j) => { m.visible = dz; if (dz) { const a = t * 5 + (j / 4) * Math.PI * 2; m.position.set(head.x + Math.cos(a) * 0.7, head.y + 0.1 + Math.sin(t * 9 + j) * 0.06, head.z + Math.sin(a) * 0.45); m.scale.setScalar(0.13); m.rotation.y = t * 8; } });
    if (dz) { squint(u, 0.25); if (u.mouth) u.mouth.scale.set(1.6, 0.18, 0.4); if (u.crown) u.crown.scale.y = Math.min(u.crown.scale.y, 0.4 + 0.6 * seg(bk, 1.2, 1.8)); }

    // zapped (Tide): jump, wide eyes, steam off the head
    const zp = t - s.zap;
    if (s.zapKick) { s.zapKick = false; an.sqV += 7; }
    if (zp > 0 && zp < 1.5) {
      u.eyes.forEach((e) => e.scale.set(1.35, 1.35, 1)); if (u.mouth) u.mouth.scale.set(1.0, 1.1, 0.4);
      if (zp < 0.4) u.body.position.y = Math.sin((zp / 0.4) * Math.PI) * 0.7;
      if (Math.random() < 0.35) burst('soft', 1, head, { speed: 0.5, up: 1.8, g: 1, life: 1.3, size: 0.8, color: '#f4f4f4', grow: 0.8 });
    } else u.eyes.forEach((e) => { e.scale.x = 1; e.scale.z = 1; });

    // soaked (Lumen): dripping, droopy, then a dog shake that sprays water
    const sk = t - s.soak;
    if (sk > 0 && sk < 2.6) {
      const k = 1 - seg(sk, 2.0, 2.6);
      wetK = Math.max(wetK, k); dim = Math.max(dim, 0.6 * k);
      if (u.crown) { u.crown.scale.y = Math.min(u.crown.scale.y, 1 - 0.6 * k); u.crown.rotation.x = Math.max(u.crown.rotation.x, 0.8 * k); }
      if (sk < 1.4 && Math.random() < 0.3) burst('soft', 1, { x: head.x + (R() - 0.5) * 0.6, y: head.y - 0.8, z: head.z }, { speed: 0.1, up: 0, g: -8, life: 0.5, size: 0.12, color: '#9fe6ff' });
      if (sk > 1.4 && sk < 2.0) { u.body.rotation.y = Math.sin((sk - 1.4) * 40) * 0.5; if (!s.shook) { s.shook = true; burst('soft', 22, { x: head.x, y: head.y - 0.8, z: head.z }, { speed: 4.5, up: 1.6, g: -9, life: 0.8, size: 0.16, color: '#9fe6ff' }); audio.play?.('shake'); } }
      squint(u, 0.5 * k); if (u.mouth) u.mouth.scale.set(1.0, 0.2, 0.4);
    }

    // laughing at the partner
    const lg = t - s.laugh;
    if (lg > 0 && lg < s.laughFor) {
      const k = seg(lg, 0, 0.25) * (1 - seg(lg, s.laughFor - 0.4, s.laughFor));
      if (u.mouth) u.mouth.scale.y = 0.35 + k * (0.9 + Math.sin(t * 16) * 0.2);
      squint(u, 1 - 0.75 * k);
      if (calm) {
        u.body.position.y += Math.abs(Math.sin(t * 16)) * 0.08 * k; u.body.rotation.x = -0.15 * k;
        u.arms.forEach((a) => { a.rotation.z = a.userData.z0 + (Math.sign(a.userData.z0) * 2.4 - a.userData.z0) * k * 0.7; a.rotation.x = 0; });
      }
    } else if (!(sg > 1.9 && sg < 2.15)) u.body.rotation.x = 0;

    // high fives
    const hand = u.arms[i === 0 ? 1 : 0];
    const raise = (k) => { hand.rotation.z = hand.userData.z0 + (Math.sign(hand.userData.z0) * 2.8 - hand.userData.z0) * k; hand.rotation.x = 0; };
    const of = t - s.offer, h5 = t - s.hi5, hg = t - s.hang;
    if (of > 0 && of < 3) { raise(seg(of, 0, 0.2)); if (u.mouth) u.mouth.scale.y = 0.9; }
    if (h5 > 0 && h5 < 0.6) { raise(1); u.body.rotation.z = (i ? 1 : -1) * 0.15 * (1 - seg(h5, 0.1, 0.6)); if (u.mouth) u.mouth.scale.y = 1.1; squint(u, 0.35); }
    else u.body.rotation.z = 0;
    if (hg > 0 && hg < 2.8) {
      raise(1 - 0.85 * seg(hg, 0.2, 1.4));
      u.head.rotation.z = 0.25 * seg(hg, 0.4, 1.2);
      if (u.mouth) u.mouth.scale.y = 0.2; squint(u, 0.55);
      if (i === 1 || !clouds[i].visible) { clouds[i].visible = hg > 0.6; if (hg > 0.6) rainOver(clouds[i], head, t); }
    } else if (i === 1 && !(t - s.soggy < 3.4)) clouds[i].visible = false;

    // idle bits (TV only)
    const still = phase === 'playing' && p.grounded && spd < 0.3 && !(p.powerAnim > 0) && !(p.stun > 0) && !p.tiny && !p.kite;
    s.idle = still ? s.idle + clockDt : 0;
    if (s.idle > IDLE_START && t - s.bit > IDLE_EVERY) { s.bit = t; s.juggled = false; s.popped = false; }
    const bt = t - s.bit;
    if (i === 0) {
      const on = still && bt >= 0 && bt < 4.2;
      orbs.forEach((o, j) => {
        o.visible = on && bt < 3.6;
        if (!o.visible) return;
        const ph = bt * 2.2 + j / 3, kk = ph % 1, side = Math.floor(ph) % 2 ? 1 : -1;
        let x = g.position.x + side * (kk - 0.5) * 0.9, y = g.position.y + 1.4 + Math.sin(kk * Math.PI) * 1.2;
        if (bt > 2.6) { // one comes down on Lumen's head, the rest drop
          const f = bt - 2.6;
          if (j === 0) { x = g.position.x; y = Math.max(g.position.y + 2.05, g.position.y + 3.0 - f * 6); if (f > 0.25) y = g.position.y + 2.05 - (f - 0.25) * 2.5; }
          else { y = Math.max(g.position.y + 0.1, g.position.y + 1.4 - f * 3); x = g.position.x + (j === 1 ? -0.6 : 0.5); }
        }
        o.position.set(x, y, g.position.z + 0.5);
      });
      if (on && bt < 2.85) u.arms.forEach((a, j) => { a.rotation.z = (j ? 1 : -1) * (1.6 + Math.sin(t * 13 + j) * 0.25); a.rotation.x = 0; });
      if (on && !s.juggled && bt > 2.85) { s.juggled = true; an.sqV -= 7; burst('star', 8, head, { speed: 2, up: 2, g: -6, life: 0.6, size: 0.13 }); audio.play?.('bonk'); }
      if (on && bt > 2.85) { squint(u, 1 - seg(bt, 3.6, 4.0)); if (u.mouth) u.mouth.scale.set(1.5, 0.2, 0.4); }
    } else {
      const on = still && bt >= 0 && bt < 3.6;
      bubble.visible = on && bt < 2.4;
      if (bubble.visible) {
        const k = seg(bt, 0, 2.4);
        bubble.scale.setScalar(0.08 + k * 0.6);
        const fw = new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), g.rotation.y);
        bubble.position.set(g.position.x + fw.x * (0.4 + k * 0.55), g.position.y + 1.05, g.position.z + fw.z * (0.4 + k * 0.55));
        if (u.mouth) u.mouth.scale.set(0.8, 0.8, 0.4);
      }
      if (on && !s.popped && bt >= 2.4) { s.popped = true; burst('soft', 18, bubble.position, { speed: 3, up: 1, g: -6, life: 0.6, size: 0.14, color: '#bff6ff' }); audio.play?.('pop'); an.sqV -= 4; }
      if (on && bt > 2.4) { squint(u, 1 - seg(bt, 3.0, 3.4)); }
    }

    // wet look + glow
    if (wetK > 0 || s.wasWet) wet(i, wetK, dim);
    s.wasWet = wetK > 0;
    if (dim > 0 && u.orb) u.orb.material.emissiveIntensity *= 1 - dim;
    if (wetK <= 0 && u.crown && !dz) { u.crown.scale.y = 1; u.crown.rotation.x = 0; }
  }
  function squint(u, k) { u.eyes.forEach((e) => { e.scale.y = Math.min(e.scale.y, Math.max(0.08, k)); }); }
  function rainOver(c, head, t) {
    c.position.set(head.x, head.y + 0.75 + Math.sin(t * 3) * 0.04, head.z);
    c.userData.drops.forEach((d, j) => { const k = (t * 1.6 + j / 6) % 1; d.position.set((j - 2.5) * 0.12, -0.15 - k * 0.9, 0.05); d.visible = k < 0.9; });
  }

  let clockDt = 0;
  return {
    events,
    hero,
    tick(dt) { clockDt = dt; clock += dt; },
    update(dt) { stepPool(soft, dt); stepPool(shine, dt); stepPool(stars, dt, true); },
    hide(on) { fx.visible = !on; },
    // for clip recording / tests
    state: st,
  };
}
