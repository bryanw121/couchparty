// Team powers + the Lighthouse Harbour level (chapter 4, reached only through createAdventure(..., 4)).
//
// Each hero's one power button now does two things:
//   Lumen  tap = sun pulse   hold = SUN LANCE, a steady beam that follows the stick
//   Tide   tap = wave, leaves a pool   hold = PRISM, stands still as clear water and bends light to where Tide faces
// Together they make:
//   PRISM LIGHT     lance into prism Tide leaves as a rainbow beam; only that lights rainbow lenses
//   STEAM GEYSER    lance on a pool boils it into a geyser that carries heroes up
//   WATERFALL POOL  a wave at the edge of a height pours down and makes a pool for the hero below
//   RAINBOW BRIDGE  a lens wired to a gap grows a bridge that lasts only a few seconds
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
export const HOLD = 0.2;           // seconds before a press counts as a hold
export const LANCE_RANGE = 17;
export const GEYSER_LIFT = 8.2;    // height above the pool a geyser carries a hero to
export const POOL_TIME = 6;
const angDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

export function makeHarbour() {
  return {
    spawn: [{ x: -11, y: 0.6, z: -1.4 }, { x: -11, y: 0.6, z: 1.4 }],
    checkpoint: { x: -10, y: 0.6, z: 0 },
    platforms: [
      { id: 'quay', x: -0.75, y: -0.5, z: 0, w: 25.5, h: 1, d: 10.4, kind: 'quay' },
      { id: 'cliff', x: 16, y: 3, z: 0, w: 8, h: 7, d: 10.4, kind: 'seawall' },
      { id: 'rainbow', x: 26, y: 6.29, z: 0, w: 12, h: 0.42, d: 3.4, kind: 'rainbow', active: false },
      { id: 'gallery', x: 38.5, y: 3, z: 0, w: 13, h: 7, d: 10.4, kind: 'seawall' },
    ],
    walls: [
      { id: 'gate', x: 3.5, y: 0, z: 0, w: 0.6, h: 8, d: 10.8, kind: 'gate', open: false },
      { id: 'cliffFace', x: 12.4, y: 0, z: 0, w: 0.8, h: 6.4, d: 10.8, kind: 'face', open: false },
    ],
    // Rainbow lenses. need = seconds of prism light, hold = seconds it stays lit (0 = for good)
    lenses: [
      { id: 'gateLens', x: 1.2, y: 1.3, z: -4.4, need: 1.0, hold: 0, charge: 0, lit: false, timer: 0 },
      { id: 'bridgeLens', x: 33.2, y: 7.8, z: 0, need: 0.8, hold: 9, charge: 0, lit: false, timer: 0 },
      { id: 'lamp0', x: 0, y: 7.8, z: 0, need: 0.7, hold: 14, charge: 0, lit: false, timer: 0, orbit: 0 },
      { id: 'lamp1', x: 0, y: 7.8, z: 0, need: 0.7, hold: 14, charge: 0, lit: false, timer: 0, orbit: (Math.PI * 2) / 3 },
      { id: 'lamp2', x: 0, y: 7.8, z: 0, need: 0.7, hold: 14, charge: 0, lit: false, timer: 0, orbit: (Math.PI * 4) / 3 },
    ],
    lampHub: { x: 39.5, z: 0, r: 4.1, angle: 0.5, speed: 0.22 },
    anchor: { x: 34.4, y: 6.5, z: 2.6, done: false },
    pools: [], geysers: [], nextPool: 1, lance: [],
    plates: [], seesaws: [], switches: [], latches: [], springs: [], crates: [],
    motes: [
      { x: -6, y: 0.8, z: 2.6 }, { x: -3.4, y: 0.8, z: -2.6 }, { x: 7.5, y: 0.8, z: 2.8 }, { x: 10.4, y: 3.4, z: 0 }, { x: 10.4, y: 5.4, z: 0 },
      { x: 16, y: 7.3, z: -3 }, { x: 23, y: 7.3, z: 0 }, { x: 26, y: 7.3, z: 0 }, { x: 29, y: 7.3, z: 0 },
    ].map((m, i) => ({ id: 'hm' + i, taken: false, ...m })),
    goal: { x: 39.5, y: 6.5, z: 0, r: 3, unlocked: false },
    noCheckpoint: [[-100, 100]], // placeCheckpoint() below handles it
  };
}

// Runs before movement. Works out who is lancing / holding the prism and returns how much of the walking speed is left.
export function stanceSpeed(s, p, inp, dt) {
  if (!s.level.lenses) return 1;
  p.powerHold = inp.power && !(p.stun > 0) ? (p.powerHold || 0) + dt : 0;
  const on = p.powerHold > HOLD && p.grounded && !s.level.goal.unlocked;
  p.lance = on && p.role === 'stitch';
  const prism = on && p.role === 'patch';
  // The press that starts a prism also rang a wave; Tide draws that fresh pool back up into their body.
  if (prism && !p.prism) s.level.pools = s.level.pools.filter((q) => q.fall || q.ttl < POOL_TIME - HOLD - 0.15 || Math.hypot(q.x - p.x, q.z - p.z) > 0.8);
  p.prism = prism;
  if (on) p.jumpBuf = 0;
  return p.prism ? 0 : p.lance ? 0.35 : 1;
}

const spark = (s, x, y, z, color, ttl = 0.6) => s.sparks.push({ x, y, z, color, ttl });

// A tap of BEAM in the harbour. Returns true when it handled the press.
export function tapBeam(s, lumen) {
  const l = s.level;
  if (!l.lenses) return false;
  lumen.powerCd = 0.3; lumen.powerAnim = 0.34; lumen.stats.nails++; s.fx.beam++;
  const c = Math.cos(lumen.facing), n = Math.sin(lumen.facing);
  s.beams.push({ x0: lumen.x, y0: lumen.y + 1, z0: lumen.z, x1: lumen.x + c * 4, y1: lumen.y + 1, z1: lumen.z + n * 4, ttl: 0.25 });
  pinAnchor(s, lumen);
  return true;
}
export function tapWave(s, tide) {
  const l = s.level;
  if (!l.lenses) return false;
  tide.powerCd = 0.45; tide.powerAnim = 0.36; tide.stats.smashes++; s.fx.wave++;
  s.waves.push({ x: tide.x, y: tide.y + 0.25, z: tide.z, r: 0.4, maxR: 3.4, ttl: 0.42 });
  if (pinAnchor(s, tide) || !tide.grounded) return true;
  // At the seaward edge of the wall the wave pours over and pools on the quay below.
  if (tide.y > 5 && tide.x < 14.4) { addPool(s, 10.9, 0, clamp(tide.z, -4, 4), true); tide.stats.combos++; }
  else addPool(s, tide.x, tide.y, tide.z, false);
  return true;
}
function addPool(s, x, y, z, fall) {
  const l = s.level;
  l.pools = l.pools.filter((q) => Math.hypot(q.x - x, q.z - z) > 1.5 || Math.abs(q.y - y) > 1).slice(-2);
  l.pools.push({ id: l.nextPool++, x, y, z, r: 1.5, ttl: POOL_TIME, heat: 0, fall });
}
function pinAnchor(s, p) {
  const a = s.level.anchor;
  if (!a || a.done || Math.hypot(a.x - p.x, a.z - p.z) > 2.4 || Math.abs(a.y - p.y) > 1.5) return false;
  a.done = true; p.stats.combos++; spark(s, a.x, a.y + 1, a.z, '#ffe875', 0.8);
  return true;
}

// Where a ray from (x,z) first meets a closed wall, up to `max` units away.
function wallStop(level, x, y, z, c, n, max) {
  let best = max;
  for (const w of level.walls || []) {
    if (w.open || y < w.y || y > w.y + w.h) continue;
    let t0 = 0, t1 = best;
    for (const [o, d, m, half] of [[x, c, w.x, w.w / 2], [z, n, w.z, w.d / 2]]) {
      if (Math.abs(d) < 1e-6) { if (Math.abs(o - m) > half) { t0 = 1; t1 = 0; } continue; }
      const a = (m - half - o) / d, b = (m + half - o) / d;
      t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b));
    }
    if (t0 <= t1) best = Math.min(best, t0);
  }
  return best;
}
// Aim help: pull a facing onto the nearest target inside `cone` radians.
function assist(x, z, facing, targets, cone, range) {
  let best = null, bd = cone;
  for (const t of targets) {
    const d = Math.hypot(t.x - x, t.z - z);
    if (d < 0.4 || d > range) continue;
    const a = Math.abs(angDiff(Math.atan2(t.z - z, t.x - x), facing));
    if (a < bd) { bd = a; best = t; }
  }
  return best;
}

// Bends the lance through Tide and returns the segments; `rainbow` marks light that has been through the prism.
export function traceLance(s) {
  const l = s.level, L = s.players.find((p) => p.role === 'stitch'), T = s.players.find((p) => p.role === 'patch');
  if (!L.lance) return { segs: [], lens: null, pool: null };
  const y = L.y + 1;
  const prismUp = T.prism && Math.abs(T.y - L.y) < 1.2;
  const under = l.pools.find((q) => Math.hypot(q.x - L.x, q.z - L.z) < q.r && Math.abs(q.y - L.y) < 0.6);
  let a = L.facing;
  const target = assist(L.x, L.z, a, [...(prismUp ? [T] : []), ...l.pools.filter((q) => Math.abs(q.y - L.y) < 0.6 && q !== under)], 0.4, LANCE_RANGE);
  if (target) a = Math.atan2(target.z - L.z, target.x - L.x);
  let c = Math.cos(a), n = Math.sin(a);
  const reach = wallStop(l, L.x, y, L.z, c, n, LANCE_RANGE);
  // through Tide?
  if (prismUp) {
    const rx = T.x - L.x, rz = T.z - L.z, along = rx * c + rz * n;
    if (along > 0.3 && along < reach && Math.abs(rx * n - rz * c) < 0.75) {
      const out = assist(T.x, T.z, T.facing, l.lenses.filter((q) => Math.abs(q.y - T.y - 1.3) < 1.2), 0.3, LANCE_RANGE);
      const b = out ? Math.atan2(out.z - T.z, out.x - T.x) : T.facing;
      c = Math.cos(b); n = Math.sin(b);
      let d = wallStop(l, T.x, T.y + 1, T.z, c, n, LANCE_RANGE), lens = null;
      for (const q of l.lenses) {
        if (Math.abs(q.y - T.y - 1.3) > 1.2) continue;
        const qx = q.x - T.x, qz = q.z - T.z, t = qx * c + qz * n;
        if (t > 0.2 && t < d && Math.abs(qx * n - qz * c) < 0.6) { d = t; lens = q; }
      }
      return { lens, pool: null, segs: [
        { x0: L.x, y0: y, z0: L.z, x1: T.x, y1: T.y + 1, z1: T.z, rainbow: false },
        { x0: T.x, y0: T.y + 1, z0: T.z, x1: T.x + c * d, y1: lens ? lens.y : T.y + 1, z1: T.z + n * d, rainbow: true },
      ] };
    }
  }
  // onto a pool: the one Lumen stands in, or the first one along the beam
  let pool = under || null, d = reach;
  if (!pool) for (const q of l.pools) {
    const rx = q.x - L.x, rz = q.z - L.z, along = rx * c + rz * n;
    if (Math.abs(q.y - L.y) < 0.6 && along > 0 && along < d && Math.abs(rx * n - rz * c) < q.r * 0.6) { pool = q; d = along; }
  }
  const end = pool ? { x: pool === under ? L.x + c * 0.7 : pool.x, y: pool.y + 0.05, z: pool === under ? L.z + n * 0.7 : pool.z } : { x: L.x + c * d, y, z: L.z + n * d };
  return { lens: null, pool, segs: [{ x0: L.x, y0: y, z0: L.z, x1: end.x, y1: end.y, z1: end.z, rainbow: false }] };
}

export function stepCombos(s, dt) {
  const l = s.level;
  if (!l.lenses) return;
  const hub = l.lampHub;
  hub.angle += hub.speed * dt * (l.goal.unlocked ? 6 : 1);
  for (const q of l.lenses) if (q.orbit !== undefined) { q.x = hub.x + Math.cos(hub.angle + q.orbit) * hub.r; q.z = hub.z + Math.sin(hub.angle + q.orbit) * hub.r; }

  const { segs, lens, pool } = traceLance(s);
  l.lance = segs;
  const [L, T] = s.players;
  for (const q of l.lenses) {
    if (q === lens && !q.lit) {
      q.charge = Math.min(1, q.charge + dt / q.need);
      if (q.charge >= 1) { q.lit = true; q.timer = q.hold; L.stats.combos++; T.stats.combos++; spark(s, q.x, q.y, q.z, '#ffffff', 0.8); lensLit(s, q); }
    } else if (q === lens) q.timer = q.hold;
    else if (!q.lit) q.charge = Math.max(0, q.charge - dt * 0.6);
    if (q.lit && q.hold && !l.goal.unlocked && !(q.id === 'bridgeLens' && l.anchor.done)) {
      q.timer -= dt;
      if (q.timer <= 0) { q.lit = false; q.charge = 0; }
    }
  }
  const bridge = l.platforms.find((p) => p.id === 'rainbow');
  bridge.active = l.anchor.done || l.lenses.find((q) => q.id === 'bridgeLens').lit;

  for (const q of l.pools) {
    q.ttl -= dt;
    q.heat = clamp(q.heat + (q === pool ? dt / 0.45 : -dt), 0, 1);
    if (q.heat >= 1) {
      q.ttl = 0;
      l.geysers.push({ x: q.x, y: q.y, z: q.z, ttl: 2.4 });
      L.stats.combos++; T.stats.combos++; s.fx.spring++;
    }
  }
  l.pools = l.pools.filter((q) => q.ttl > 0);
  for (const g of l.geysers) {
    g.ttl -= dt;
    for (const p of s.players) {
      if (Math.hypot(p.x - g.x, p.z - g.z) > 1.7 || p.y > g.y + GEYSER_LIFT + 1) continue;
      p.vy = clamp((g.y + GEYSER_LIFT - p.y) * 4, -2, 10.5); p.grounded = false; p.canDoubleJump = true;
    }
  }
  l.geysers = l.geysers.filter((g) => g.ttl > 0);

  // Respawn on the furthest part both heroes have reached.
  const both = (fn) => s.players.every((p) => p.grounded && fn(p));
  if (both((p) => p.y > 6 && p.x > 31.9)) l.checkpoint = { x: 36, y: 7, z: 0 };
  else if (both((p) => p.y > 6)) l.checkpoint = { x: 16, y: 7, z: 0 };

  if (!l.goal.unlocked && l.lenses.filter((q) => q.orbit !== undefined).every((q) => q.lit)) {
    for (const p of s.players) p.lance = p.prism = false;
    l.lance = []; l.goal.unlocked = true; s.phase = 'victory'; s.phaseTime = 0; s.event++; s.call = 'The lighthouse is lit!';
  }
}
function lensLit(s, q) {
  if (q.id === 'gateLens') { s.level.walls.find((w) => w.id === 'gate').open = true; s.level.checkpoint = { x: 1, y: 0.6, z: 0 }; }
}

// What the heroes should do next, for the in-world hint.
export function harbourObjective(s) {
  const l = s.level, [L, T] = s.players, up = (p) => p.y > 6;
  const at = (x, y, z, who, action) => ({ x, y, z, who, action, label: '' });
  const gl = l.lenses[0];
  if (!gl.lit) return at(gl.x, gl.y + 1, gl.z, 'both', 'PRISM');
  if (!up(T) && !up(L)) return l.pools.length ? at(l.pools[0].x, 1, l.pools[0].z, 'lumen', 'BEAM') : at(10.4, 1, 0, 'tide', 'WAVE');
  if (!up(L)) return l.pools.some((q) => q.y < 1) ? at(10.9, 1, 0, 'lumen', 'BEAM') : at(13, 7.6, 0, 'tide', 'WAVE');
  if (!up(T)) return at(10.4, 1, 0, 'tide', 'WAVE');
  if (Math.min(L.x, T.x) < 32) return l.platforms[2].active ? at(35, 7.8, 0, 'both', 'GO') : at(33.2, 8.8, 0, 'both', 'PRISM');
  const next = l.lenses.find((q) => q.orbit !== undefined && !q.lit);
  return next ? at(next.x, next.y + 1, next.z, 'both', 'PRISM') : null;
}

// Computer partner. Holds its half of each team power and lets the person do theirs.
export function harbourBot(s, p) {
  const l = s.level, o = s.players.find((q) => q !== p), tide = p.role === 'patch';
  const up = p.y > 6, oUp = o.y > 6;
  let gx = p.x, gz = p.z, aim = null, hold = false, tap = false, jump = false;
  // Once a hold has started, allow some drift so the bot doesn't let go and start over.
  const near = (x, z, r = 0.5) => Math.hypot(p.x - x, p.z - z) < (p.powerHold > 0 ? r + 0.6 : r);
  const go = (x, z) => { gx = x; gz = z; };
  const lampAim = () => {
    const q = l.lenses.filter((k) => k.orbit !== undefined).sort((a, b) => (a.lit - b.lit) || (b.charge - a.charge) || (a.timer - b.timer))[0];
    return q;
  };
  if (l.goal.unlocked) { /* celebrate */ }
  else if (!l.lenses[0].lit) {
    if (tide) { go(-3, 0); if (near(-3, 0)) { hold = true; aim = l.lenses[0]; } }
    else { go(-8, 0); if (o.prism) { hold = true; aim = o; } }
  } else if (!up && !oUp) {
    const mine = l.pools.find((q) => q.y < 1 && q.x > 8);
    if (tide) { go(10.6, 0); if (near(10.6, 0, 0.6) && !mine && !l.geysers.length) tap = true; }
    else { go(6, 0); if (mine && Math.hypot(o.x - mine.x, o.z - mine.z) < 1.2 && p.x > 4.5) { hold = true; aim = mine; } }
  } else if (!up) {
    // partner is on the wall already
    const pool = l.pools.find((q) => q.y < 1 && q.x > 8);
    if (tide) { go(10.6, 0); if (near(10.6, 0, 0.6) && !pool) tap = true; }
    else if (pool) { go(pool.x, pool.z); if (near(pool.x, pool.z, 0.8)) { hold = true; aim = { x: pool.x + 3, z: pool.z }; } } else go(8.6, 0);
  } else if (!oUp && o.x < 14) {
    if (tide) { go(13.6, clamp(o.z, -3.5, 3.5)); if (near(gx, gz, 0.7) && !l.pools.some((q) => q.y < 1) && !l.geysers.length) tap = true; }
    else go(15, -2);
  } else if (p.x < 32 || o.x < 32) {
    const open = l.platforms[2].active, t = l.lenses[1].timer;
    if (p.x > 31.9) { go(l.anchor.x, l.anchor.z - 0.8); if (near(gx, gz, 1.2) && !l.anchor.done) tap = true; }
    else if (open && (l.anchor.done || t > 2.2 || p.x > 20)) { if (Math.abs(p.z) > 1 && p.x < 20) go(18.6, 0); else go(34.6, p.x < 31 ? 0 : 1.6); }
    else if (tide) { go(18.8, 0); if (near(18.8, 0)) { hold = true; aim = l.lenses[1]; } }
    else { go(15, 0); if (o.prism) { hold = true; aim = o; } }
  } else if (tide) { go(39.5, 0); if (near(39.5, 0)) { hold = true; aim = lampAim(); } }
  else { go(36.6, 0); if (o.prism) { hold = true; aim = o; } }

  const g = l.geysers.find((q) => Math.hypot(q.x - p.x, q.z - p.z) < 1.8);
  if (!p.grounded && g && !up) { // ride the geyser, then steer onto the wall
    if (p.y > 0.5 && p.y < 6.7) return { x: 0, z: clamp(g.z - p.z, -0.3, 0.3), jump: false, power: false, alt: false, dash: false };
  }
  if (!p.grounded && p.y > 6.4 && p.x < 13.5 && p.x > 8) return { x: 1, z: 0, jump: false, power: false, alt: false, dash: false };
  let dx = gx - p.x, dz = gz - p.z; const d = Math.hypot(dx, dz);
  let x = 0, z = 0;
  if (hold && aim) { const a = Math.atan2(aim.z - p.z, aim.x - p.x); x = Math.cos(a) * 0.2; z = Math.sin(a) * 0.2; }
  else if (d > 0.3) { const k = Math.min(1, d / 1.2) / d; x = dx * k; z = dz * k; }
  return { x, z, jump, power: hold || (tap && !p.prev.power && p.powerCd <= 0), alt: false, dash: false };
}

const r2 = (v) => Math.round(v * 100) / 100;
// Extra wire fields (null outside the harbour, so other chapters are unchanged).
export function combosOut(s) {
  const l = s.level;
  if (!l.lenses) return null;
  return {
    lenses: l.lenses.map((q) => ({ id: q.id, x: r2(q.x), y: q.y, z: r2(q.z), charge: r2(q.charge), lit: q.lit, timer: r2(q.timer), hold: q.hold })),
    pools: l.pools.map((q) => ({ id: q.id, x: r2(q.x), y: r2(q.y), z: r2(q.z), r: q.r, ttl: r2(q.ttl), heat: r2(q.heat), fall: q.fall })),
    geysers: l.geysers.map((g) => ({ x: r2(g.x), y: r2(g.y), z: r2(g.z), ttl: r2(g.ttl) })),
    lance: l.lance.map((g) => ({ x0: r2(g.x0), y0: r2(g.y0), z0: r2(g.z0), x1: r2(g.x1), y1: r2(g.y1), z1: r2(g.z1), rainbow: g.rainbow })),
    hub: r2(l.lampHub.angle), anchor: l.anchor.done, bridge: l.platforms[2].active, gate: l.walls[0].open, done: l.goal.unlocked,
    stance: s.players.map((p) => (p.lance ? 'lance' : p.prism ? 'prism' : '')),
  };
}
