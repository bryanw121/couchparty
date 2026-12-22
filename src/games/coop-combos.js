// Team powers and open-map rules for Lantern Isle (chapter 4, prototype; reached only through createAdventure(..., 4)).
//
// Same buttons as the rest of the game, more to do with them:
//   Lumen  tap = sun pulse (wakes sunflowers)   hold = SUN LANCE   hold in the air = glide on wings of light
//   Tide   tap = wave (pool, rows the raft, turns mirrors, spins the waterwheel)   hold = PRISM   swims in the sea
// Together:
//   PRISM LIGHT    lance into prism Tide leaves as rainbow light, bounces off mirrors and lights the rainbow lenses
//   STEAM GEYSER   lance on a pool boils it into a geyser that carries heroes up
//   WATERFALL      a wave at a ledge pours down and pools for the hero below
//   TOW            Tide hangs on to Lumen's glide; RAFT: Tide rows while Lumen steers
import { makeIsle, groundAt, SEA_Y } from './coop-isle.js';
export { makeIsle };
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
export const HOLD = 0.2;           // seconds before a press counts as a hold
export const LANCE_RANGE = 24;
export const GEYSER_LIFT = 8.2;    // height above the pool a geyser carries a hero to
export const POOL_TIME = 6;
const RAFT_TOP = -0.25, angDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const plat = (l, id) => l.platforms.find((p) => p.id === id);

// Runs before movement. Works out who is lancing / holding the prism and returns how much of the walking speed is left.
export function stanceSpeed(s, p, inp, dt) {
  if (!s.level.lenses) return 1;
  p.steer = { x: inp.x, z: inp.z };
  p.powerHold = inp.power && !(p.stun > 0) ? (p.powerHold || 0) + dt : 0;
  const on = p.powerHold > HOLD && p.grounded && !s.level.goal.unlocked;
  p.lance = on && p.role === 'stitch' && !p.swim;
  const prism = on && p.role === 'patch';
  // The press that starts a prism also rang a wave; Tide draws that fresh pool back up into their body.
  if (prism && !p.prism) s.level.pools = s.level.pools.filter((q) => q.from || q.ttl < POOL_TIME - HOLD - 0.15 || Math.hypot(q.x - p.x, q.z - p.z) > 0.8);
  p.prism = prism;
  if (on) p.jumpBuf = 0;
  return p.prism ? 0 : p.lance ? 0.35 : 1;
}

const spark = (s, x, y, z, color, ttl = 0.6) => s.sparks.push({ x, y, z, color, ttl });

// A tap of BEAM. Returns true when it handled the press.
export function tapBeam(s, lumen) {
  const l = s.level;
  if (!l.lenses) return false;
  lumen.powerCd = 0.3; lumen.powerAnim = 0.34; lumen.stats.nails++; s.fx.beam++;
  const c = Math.cos(lumen.facing), n = Math.sin(lumen.facing);
  s.beams.push({ x0: lumen.x, y0: lumen.y + 1, z0: lumen.z, x1: lumen.x + c * 4, y1: lumen.y + 1, z1: lumen.z + n * 4, ttl: 0.25 });
  for (const b of l.blooms) if (Math.hypot(b.x - lumen.x, b.z - lumen.z) < 4.2 && Math.abs(b.y - lumen.y) < 1.5) { b.ttl = 11; s.fx.spring++; }
  return true;
}
export function tapWave(s, tide) {
  const l = s.level;
  if (!l.lenses) return false;
  tide.powerCd = 0.45; tide.powerAnim = 0.36; tide.stats.smashes++; s.fx.wave++;
  s.waves.push({ x: tide.x, y: tide.y + 0.25, z: tide.z, r: 0.4, maxR: 3.4, ttl: 0.42 });
  const near = (o, r) => Math.hypot(o.x - tide.x, o.z - tide.z) < r && Math.abs(o.y - tide.y - 1) < 2.2;
  // on the raft, or swimming beside it, a wave drives it the way Tide faces
  const raft = plat(l, 'raft');
  if (Math.hypot(raft.x - tide.x, raft.z - tide.z) < 2.6 && tide.y < 0.6 && (tide.onRaft || tide.swim)) { l.raft.vx += Math.cos(tide.facing) * 3.6; l.raft.vz += Math.sin(tide.facing) * 3.6; return true; }
  const mirror = l.mirrors.find((m) => near(m, m.reach));
  if (mirror) { mirror.step++; tide.stats.combos++; return true; }
  if (near(l.wheel, l.wheel.reach)) { l.wheel.spin = Math.min(1, l.wheel.spin + 0.55); return true; }
  if (!tide.grounded) return true;
  // at a ledge the wave pours over and pools on whatever is below
  const ex = tide.x + Math.cos(tide.facing) * 1.7, ez = tide.z + Math.sin(tide.facing) * 1.7, low = groundAt(l, ex, ez, tide.y), here = groundAt(l, tide.x, tide.z, tide.y);
  if (low && here && low.top < here.top - 2) {
    const q = low.p, m = 1.2; addPool(s, clamp(tide.x + Math.cos(tide.facing) * 2.2, q.x - q.w / 2 + m, q.x + q.w / 2 - m), low.top, clamp(tide.z + Math.sin(tide.facing) * 2.2, q.z - q.d / 2 + m, q.z + q.d / 2 - m), { x: tide.x, y: tide.y, z: tide.z });
    tide.stats.combos++;
  } else addPool(s, tide.x, tide.y, tide.z, null);
  return true;
}
function addPool(s, x, y, z, from) {
  const l = s.level;
  l.pools = l.pools.filter((q) => Math.hypot(q.x - x, q.z - z) > 1.5 || Math.abs(q.y - y) > 1).slice(-2);
  l.pools.push({ id: l.nextPool++, x, y, z, r: 1.5, ttl: POOL_TIME, heat: 0, from });
}

// Where a ray from (x,z) first meets a closed wall, up to `max` units away.
function wallStop(level, x, y, z, c, n, max) {
  let best = max;
  for (const w of level.walls || []) {
    if (w.open || w.light === false || y < w.y || y > w.y + w.h) continue;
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

const normalOf = (m) => m.step * (Math.PI / 4);
// Bends the lance through Tide and off mirrors. `rainbow` marks light that has been through the prism.
export function traceLance(s) {
  const l = s.level, L = s.players[0], T = s.players[1], segs = [];
  if (!L.lance) return { segs, lens: null, pool: null };
  let x = L.x, y = L.y + 1, z = L.z, a = L.facing, rainbow = false, skip = null;
  const under = l.pools.find((q) => Math.hypot(q.x - L.x, q.z - L.z) < q.r && Math.abs(q.y - L.y) < 0.6);
  const level = (q) => Math.abs(q.y - 0.3 - y) < 1.2;
  for (let hop = 0; hop < 6; hop++) {
    // everything this stretch of light could hit, each with how close it must pass
    const prism = !rainbow && T.prism && Math.abs(T.y - L.y) < 1.2 ? [{ x: T.x, z: T.z, r: 0.75, kind: 'tide' }] : [];
    const things = [...prism, ...l.mirrors.filter((m) => m !== skip && level(m)).map((m) => ({ x: m.x, z: m.z, r: 0.8, kind: 'mirror', m })),
      ...l.lenses.filter((q) => level(q) && (rainbow || q.sun)).map((q) => ({ x: q.x, z: q.z, r: 0.65, kind: 'lens', q })),
      ...(rainbow ? [] : l.pools.filter((q) => q !== under && Math.abs(q.y - L.y) < 0.6).map((q) => ({ x: q.x, z: q.z, r: q.r * 0.6, kind: 'pool', q })))];
    const t = assist(x, z, a, things, hop ? 0.3 : 0.38, LANCE_RANGE); if (t) a = Math.atan2(t.z - z, t.x - x);
    const c = Math.cos(a), n = Math.sin(a); let d = wallStop(l, x, y, z, c, n, LANCE_RANGE), hit = null;
    if (under && !hop && !(t && t.kind === 'tide')) { segs.push({ x0: x, y0: y, z0: z, x1: x + c * 0.7, y1: under.y + 0.05, z1: z + n * 0.7, rainbow }); return { segs, lens: null, pool: under }; }
    for (const q of things) { const rx = q.x - x, rz = q.z - z, along = rx * c + rz * n; if (along > 0.3 && along < d && Math.abs(rx * n - rz * c) < q.r) { d = along; hit = q; } }
    const y1 = hit?.kind === 'pool' ? hit.q.y + 0.05 : hit?.kind === 'lens' ? hit.q.y : y;
    const ex = hit ? hit.x : x + c * d, ez = hit ? hit.z : z + n * d;
    segs.push({ x0: x, y0: y, z0: z, x1: ex, y1, z1: ez, rainbow });
    if (!hit) break;
    if (hit.kind === 'lens') return { segs, lens: hit.q, pool: null };
    if (hit.kind === 'pool') return { segs, lens: null, pool: hit.q };
    x = ex; z = ez;
    if (hit.kind === 'tide') { rainbow = true; a = T.facing; skip = null; } else { skip = hit.m; const k = normalOf(hit.m), dn = c * Math.cos(k) + n * Math.sin(k); a = Math.atan2(n - 2 * dn * Math.sin(k), c - 2 * dn * Math.cos(k)); }
  }
  return { segs, lens: null, pool: null };
}

// Orb flight and zip-lines replace normal movement for that hero this step. Returns true when it did.
export function specialMove(s, p, inp, dt) {
  const l = s.level; if (!l.open) return false;
  if (p.orb) {
    const o = p.orb, lift = plat(l, 'lift'), to = o.lift ? { x: lift.x + 0.9, y: l.lift.y, z: lift.z - 0.5 } : s.players.find((q) => q !== p); o.t += dt / 0.75; const k = Math.min(1, o.t), e = k * k * (3 - 2 * k);
    p.x = o.x + (to.x - 0.9 - o.x) * e; p.z = o.z + (to.z + 0.5 - o.z) * e; p.y = o.y + (to.y + 0.3 - o.y) * e + Math.sin(k * Math.PI) * 3; p.vx = p.vy = p.vz = 0; p.grounded = false; p.canDoubleJump = true;
    if (k >= 1) { p.orb = null; p.y = to.y + 0.35; const g = groundAt(l, p.x, p.z, p.y); if (!g || g.top < to.y - 1) { p.x = to.x; p.z = to.z; } }
    return true;
  }
  if (p.zip) {
    const q = l.zips[p.zip.i], len = Math.hypot(q.b[0] - q.a[0], q.b[1] - q.a[1], q.b[2] - q.a[2]);
    p.zip.v = Math.min(15, p.zip.v + 14 * dt); p.zip.t += (p.zip.v * dt) / len; const t = Math.min(1, p.zip.t), sag = Math.sin(t * Math.PI) * 0.5;
    p.x = q.a[0] + (q.b[0] - q.a[0]) * t; p.y = q.a[1] + (q.b[1] - q.a[1]) * t - sag; p.z = q.a[2] + (q.b[2] - q.a[2]) * t; p.facing = Math.atan2(q.b[2] - q.a[2], q.b[0] - q.a[0]);
    p.vx = ((q.b[0] - q.a[0]) / len) * p.zip.v; p.vz = ((q.b[2] - q.a[2]) / len) * p.zip.v; p.vy = 0; p.grounded = false;
    if (t >= 1 || (inp.jump && !p.prev.jump && t > 0.08)) { p.zip = null; p.vy = 6; p.canDoubleJump = true; p.jumpBuf = 0; p.zipCd = 0.6; }
    return true;
  }
  p.zipCd = Math.max(0, (p.zipCd || 0) - dt);
  if (inp.jump && !p.prev.jump && p.zipCd <= 0) { const i = l.zips.findIndex((q) => Math.hypot(q.a[0] - p.x, q.a[2] - p.z) < 1.5 && Math.abs(q.a[1] - p.y) < 1.4); if (i >= 0) { p.zip = { i, t: 0, v: 5 }; p.jumpBuf = 0; s.fx.dash++; return true; } }
  return false;
}
export function flyToPartner(s, p, lift = false) { if (!p.orb && !p.zip) { p.orb = { x: p.x, y: p.y, z: p.z, t: 0, lift }; s.fx.orb = (s.fx.orb || 0) + 1; } }

// After normal movement: raft rails, swimming, falling in, map edge.
export function openMove(s, p, inp, dt) {
  const l = s.level; if (!l.open) return;
  const b = l.bounds, raft = plat(l, 'raft'); p.x = clamp(p.x, b.x0, b.x1); p.z = clamp(p.z, b.z0, b.z1);
  p.onRaft = p.grounded && Math.abs(p.y - RAFT_TOP) < 0.12 && Math.abs(p.x - raft.x) < raft.w / 2 + 0.3 && Math.abs(p.z - raft.z) < raft.d / 2 + 0.3;
  if (p.onRaft) { p.x = clamp(p.x, raft.x - 1.35, raft.x + 1.35); p.z = clamp(p.z, raft.z - 1.35, raft.z + 1.35); } // a low rail: jump to get off
  p.swim = p.role === 'patch' && p.y <= SEA_Y + 0.35 && p.vy <= 0.5;
  if (p.swim) { p.y += (SEA_Y + 0.25 - p.y) * Math.min(1, dt * 9); p.vy = 0; p.coyote = 0.12; p.canDoubleJump = true; }
  else if (p.role === 'stitch' && p.y < SEA_Y - 0.4) { p.stats.falls++; const c = p.safe || l.checkpoint; Object.assign(p, { x: c.x, y: c.y + 0.4, z: c.z, vx: 0, vy: 0, vz: 0, kite: false }); }
  if (p.grounded && !p.onRaft) { const g = groundAt(l, p.x, p.z, p.y, 0.7); if (g && !['lift', 'leaf', 'rainbow', 'raft'].includes(g.p.kind) && Math.abs(g.top - p.y) < 0.1) p.safe = { x: p.x, y: p.y, z: p.z }; }
}

const carry = (s, q, dx, dy, dz, top) => { for (const p of s.players) if (p.grounded && Math.abs(p.y - top) < 0.15 && Math.abs(p.x - q.x) < q.w / 2 + 0.3 && Math.abs(p.z - q.z) < q.d / 2 + 0.3) { p.x += dx; p.y += dy; p.z += dz; } };
function stepRaft(s, dt) {
  const l = s.level, r = l.raft, q = plat(l, 'raft'), R = 1.62, k = Math.exp(-0.55 * dt), sp = Math.hypot(r.vx, r.vz); if (sp > 7.5) { r.vx *= 7.5 / sp; r.vz *= 7.5 / sp; } r.vx *= k; r.vz *= k;
  // left alone, it drifts over to whoever is standing at the water's edge
  if (!s.players.some((p) => p.onRaft)) { const n = s.players.filter((p) => p.grounded && p.y < 0.7).map((p) => ({ p, d: Math.hypot(p.x - q.x, p.z - q.z) })).sort((a, b) => a.d - b.d)[0]; if (n && n.d < 13 && n.d > 1.5) { r.vx += ((n.p.x - q.x) / n.d) * 3 * dt; r.vz += ((n.p.z - q.z) / n.d) * 3 * dt; } }
  let nx = q.x + r.vx * dt, nz = q.z + r.vz * dt;
  for (const w of l.platforms) { // shores push it off softly
    if (w.h < 1 || w.kind === 'step') continue; const ox = w.w / 2 + R - Math.abs(nx - w.x), oz = w.d / 2 + R - Math.abs(nz - w.z); if (ox <= 0 || oz <= 0) continue;
    if (ox < oz) { nx += Math.sign(nx - w.x || 1) * ox; r.vx *= -0.2; } else { nz += Math.sign(nz - w.z || 1) * oz; r.vz *= -0.2; }
  }
  nx = clamp(nx, l.bounds.x0 + 3, l.bounds.x1 - 3); nz = clamp(nz, l.bounds.z0 + 3, l.bounds.z1 - 3);
  carry(s, q, nx - q.x, 0, nz - q.z, RAFT_TOP); q.x = nx; q.z = nz;
}
function stepMachines(s, dt) {
  const l = s.level, w = l.wheel, lift = plat(l, 'lift'), locked = l.lenses.find((q) => q.id === 'brake').lit;
  w.spin = Math.max(0, w.spin - dt / 5.5); const drive = locked ? 1 : w.spin; w.turn += drive * dt * 2.2;
  let y = l.lift.y;
  if (locked) { if (l.lift.wait > 0) l.lift.wait -= dt; else { y += l.lift.dir * dt * 2.6; if (y > 8 || y < 0.05) { l.lift.dir = y > 8 ? -1 : 1; l.lift.wait = 2; } } }
  else y += (w.spin > 0 ? 2.8 : -1.6) * dt;
  y = clamp(y, 0.05, 8); carry(s, lift, 0, y - l.lift.y, 0, l.lift.y); lift.y += y - l.lift.y; l.lift.y = y;
  for (const b of l.blooms) { b.ttl = Math.max(0, b.ttl - dt); for (const id of b.leaves) plat(l, id).active = b.ttl > 0; }
}

export function stepCombos(s, dt) {
  const l = s.level;
  if (!l.lenses) return;
  stepRaft(s, dt); stepMachines(s, dt);
  const hub = l.lampHub;
  hub.angle += hub.speed * dt * (l.goal.unlocked ? 6 : 1);
  for (const q of l.lenses) {
    if (q.orbit !== undefined) { q.x = hub.x + Math.cos(hub.angle + q.orbit) * hub.r; q.z = hub.z + Math.sin(hub.angle + q.orbit) * hub.r; }
    if (q.slide && !q.lit) { q.phase += dt * 0.55 * (q.charge > 0 ? 0.6 : 1); q.x = (q.slide[0] + q.slide[1]) / 2 + (Math.sin(q.phase) * (q.slide[1] - q.slide[0])) / 2; }
  }

  const { segs, lens, pool } = traceLance(s);
  l.lance = segs;
  const [L, T] = s.players, asleep = (q) => q.orbit !== undefined && !l.openedAt;
  for (const q of l.lenses) {
    if (asleep(q)) continue;
    if (q === lens && !q.lit) {
      q.charge = Math.min(1, q.charge + dt / q.need);
      if (q.charge >= 1) { q.lit = true; q.timer = q.hold; L.stats.combos++; T.stats.combos++; s.fx.lens = (s.fx.lens || 0) + 1; }
    } else if (q === lens) q.timer = q.hold;
    else if (!q.lit) q.charge = Math.max(0, q.charge - dt * 0.6);
    if (q.lit && q.hold && !l.goal.unlocked) { q.timer -= dt; if (q.timer <= 0) { q.lit = false; q.charge = 0; } }
  }
  plat(l, 'rainbow').active = l.lenses.find((q) => q.id === 'bridge').lit;
  if (!l.openedAt && l.lenses.every((q) => !q.lamp || q.lit)) { l.openedAt = s.time; plat(l, 'causeW').active = plat(l, 'causeS').active = true; }

  for (const q of l.pools) {
    q.ttl -= dt;
    q.heat = clamp(q.heat + (q === pool ? dt / 0.45 : -dt), 0, 1);
    if (q.heat >= 1) { q.ttl = 0; l.geysers.push({ x: q.x, y: q.y, z: q.z, ttl: 2.4 }); L.stats.combos++; T.stats.combos++; s.fx.spring++; }
  }
  l.pools = l.pools.filter((q) => q.ttl > 0);
  for (const g of l.geysers) {
    g.ttl -= dt;
    for (const p of s.players) {
      if (p.orb || p.zip || Math.hypot(p.x - g.x, p.z - g.z) > 1.7 || p.y > g.y + GEYSER_LIFT + 1 || p.y < g.y - 0.5) continue;
      p.vy = clamp((g.y + GEYSER_LIFT - p.y) * 4, -2, 10.5); p.grounded = false; p.canDoubleJump = true;
    }
  }
  l.geysers = l.geysers.filter((g) => g.ttl > 0);

  if (!l.goal.unlocked && l.openedAt && l.lenses.filter((q) => q.orbit !== undefined).every((q) => q.lit)) {
    for (const p of s.players) p.lance = p.prism = false;
    l.lance = []; l.goal.unlocked = true; s.phase = 'victory'; s.phaseTime = 0; s.event++; s.call = 'The lighthouse is lit!';
  }
}

const stationFor = (l, id) => l.stations.find((q) => q.lens === (id.startsWith('ring') ? 'ring' : id));
const pending = (l) => l.lenses.filter((q) => !q.lit && (q.lamp || (q.orbit !== undefined && l.openedAt)));
// Nothing is ordered here, so the hint only names what the pair could do right where they are.
export function isleObjective(s) {
  const l = s.level, [L, T] = s.players, me = L.bot && !T.bot ? T : L, at = (x, y, z, who, action) => ({ x, y, z, who, action, label: '' });
  const d = (x, z, y) => (Math.abs(y - me.y) < 1.6 ? Math.hypot(x - me.x, z - me.z) : 99);
  for (const st of l.stations) {
    const q = st.lens === 'ring' ? l.lenses.find((k) => k.orbit !== undefined && !k.lit) : l.lenses.find((k) => k.id === st.lens);
    if (!q || q.lit || (q.orbit !== undefined && !l.openedAt)) continue;
    const m = l.mirrors.find((k) => k.id === st.to), near = d(st.tide[0], st.tide[1], st.y) < 7 || d(q.x, q.z, st.y) < 5 || (m && d(m.x, m.z, st.y) < 6);
    if (near) return m && m.step % 4 !== m.want % 4 ? at(m.x, m.y + 0.8, m.z, 'tide', 'WAVE') : at(q.x, q.y + 1, q.z, 'both', 'PRISM');
  }
  const brake = l.lenses.find((q) => q.sun); if (!brake.lit && d(brake.x, brake.z, 8) < 9) return at(brake.x, brake.y + 1, brake.z, 'lumen', 'BEAM');
  for (const b of l.blooms) if (b.ttl <= 0 && d(b.x, b.z, b.y) < 4.5) return at(b.x, b.y + 2, b.z, 'lumen', 'TAP');
  for (const v of l.vents) if (d(v.x, v.z, v.y) < 3.6) return l.pools.some((q) => Math.hypot(q.x - v.x, q.z - v.z) < 2.5) ? at(v.x, v.y + 1.4, v.z, 'lumen', 'BEAM') : at(v.x, v.y + 1.4, v.z, 'tide', 'WAVE');
  if (!brake.lit && (d(l.wheel.x, l.wheel.z, 0) < 6 || d(31, -6.5, 0) < 3.5)) return at(l.wheel.x, 4.2, l.wheel.z, 'tide', 'WAVE');
  if (T.onRaft) return at(T.x, T.y + 2.4, T.z, 'tide', 'WAVE');
  return null;
}
// Lamps still dark, for beacons that can be seen from anywhere.
export const beacons = (s) => pending(s.level);

const idle = () => ({ x: 0, z: 0, jump: false, power: false, alt: false, dash: false });
// Computer partner: stays with the person, flies over as a spark when the way is blocked, and does its half of whatever is close by.
export function isleBot(s, p) {
  const l = s.level, o = s.players.find((q) => q !== p), tide = p.role === 'patch', out = idle();
  if (s.phase !== 'playing' || p.orb || p.zip) return out;
  const D = (x, z) => Math.hypot(p.x - x, p.z - z), O = (x, z, y) => (Math.abs(o.y - y) < 1.4 ? Math.hypot(o.x - x, o.z - z) : 99);
  let gx = null, gz = null, aim = null, hold = false, tap = false, reach = 0.35;
  const go = (x, z, r = 0.35) => { gx = x; gz = z; reach = r; }, at = (x, z, r = 0.5) => D(x, z) < (p.powerHold > 0 ? r + 0.7 : r);
  const follow = () => { const dd = D(o.x, o.z); if (dd > 2.6) go(o.x, o.z, 2.2); };
  p.away = Math.abs(o.y - p.y) > 1.2 || D(o.x, o.z) > 9 || (p.stuck || 0) > 0.9 || (o.onRaft && !p.onRaft) ? (p.away || 0) + 1 / 60 : 0;
  const g = l.geysers.some((q) => Math.hypot(q.x - p.x, q.z - p.z) < 1.8 && p.y > q.y - 0.5);
  if (g && !p.grounded) return out;

  let busy = false;
  // light a lens together
  for (const st of l.stations) {
    const qs = st.lens === 'ring' ? l.lenses.filter((k) => k.orbit !== undefined) : l.lenses.filter((k) => k.id === st.lens);
    const want = qs.filter((k) => !k.lit), q = want.sort((a, b) => b.charge - a.charge)[0]; if (!q || (q.orbit !== undefined && !l.openedAt)) continue;
    const mine = tide ? st.tide : st.lumen, his = tide ? st.lumen : st.tide, m = l.mirrors.find((k) => k.id === st.to);
    if (O(his[0], his[1], st.y) > (st.lens === 'ring' ? 8 : 6.5)) continue;
    if (Math.abs(p.y - st.y) > 1.2) break; // fly over first
    busy = true;
    if (tide) {
      if (m && m.step % 4 !== m.want % 4) { if (D(m.x, m.z) < m.reach - 0.5) tap = true; else go(m.x, m.z, m.reach - 0.8); }
      else { go(...mine); if (at(...mine)) { hold = true; aim = m || q; } }
    } else { // Lumen lines up behind whichever way Tide stands, then lights them
      const a = o.prism ? null : mine; if (o.prism) { hold = D(o.x, o.z) < 14 && Math.abs(o.y - p.y) < 1.1; aim = o; if (!hold) go(...mine); } else go(...a);
    }
    break;
  }
  if (!busy && tide) {
    const near = (q, r) => O(q.x, q.z, q.y) < r, v = l.vents.find((k) => near(k, 3.4)), raft = plat(l, 'raft');
    if (o.onRaft) { busy = true; if (p.onRaft) { const ix = o.steer?.x || 0, iz = o.steer?.z || 0; if (Math.hypot(ix, iz) > 0.3) { out.x = ix * 0.3; out.z = iz * 0.3; out.power = !p.prev.power && p.powerCd <= 0; } return out; } }
    else if (l.lenses.find((q) => q.id === 'brake').lit === false && Math.abs(o.x - 31) < 2 && Math.abs(o.z + 6.5) < 2.2) { busy = true; p.away = 0; go(l.wheel.x + 1.6, l.wheel.z + 2.4); if (D(l.wheel.x, l.wheel.z) < 3.9 && l.wheel.spin < 0.6) tap = true; if (Math.abs(p.y) > 1) p.away = 0; }
    else if (v && o.grounded) { busy = true; go(v.x, v.z, 0.8); if (at(v.x, v.z, 0.9) && !l.pools.some((q) => Math.hypot(q.x - v.x, q.z - v.z) < 1.4) && !l.geysers.length) tap = true; }
    void raft;
  } else if (!busy) {
    const pool = l.pools.find((q) => Math.abs(q.y - p.y) < 0.6 && D(q.x, q.z) < 9 && Math.hypot(o.x - q.x, o.z - q.z) < 1.5 && !(q.ttl > POOL_TIME - 0.4)), b = l.blooms.find((k) => k.ttl <= 0 && O(k.x, k.z, k.y) < 4), brake = l.lenses.find((q) => q.id === 'brake');
    if (pool) { busy = true; if (D(pool.x, pool.z) < 1.2) { hold = true; aim = { x: p.x + 1, z: p.z }; } else { hold = true; aim = pool; } }
    else if (!brake.lit && p.y > 7.4 && p.x > 25 && p.z > -18.4) { busy = true; p.away = 0; go(32, -10); if (D(32, -10) < 0.9) { hold = true; aim = brake; } }
    else if (!brake.lit && O(l.wheel.x, l.wheel.z, 0) < 5 && o.grounded) { busy = true; p.away = 0; if (l.lift.y > 2.5 && p.y < 1) { flyToPartner(s, p, true); return out; } if (l.lift.y < 1 || p.y > 1) go(31, l.lift.y > 7.6 ? -9.6 : -6.5, 0.3); }
    else if (b) { busy = true; if (D(b.x, b.z) < 3.4) tap = true; else go(b.x, b.z, 3); }
  }
  if (!busy) follow();
  if (p.away > (o.kite || o.orb || o.zip ? 9 : 0.7) && (o.grounded || o.swim) && (!o.swim || tide)) { p.away = 0; p.stuck = 0; flyToPartner(s, p); return out; }

  if (hold && aim) { const a = Math.atan2(aim.z - p.z, aim.x - p.x); out.x = Math.cos(a) * 0.2; out.z = Math.sin(a) * 0.2; out.power = true; return out; }
  if (gx !== null && D(gx, gz) > reach) { const d = D(gx, gz), k = Math.min(1, d / 1.1) / d; out.x = (gx - p.x) * k; out.z = (gz - p.z) * k; p.stuck = Math.hypot(p.vx, p.vz) < 0.8 ? (p.stuck || 0) + 1 / 60 : 0; } else p.stuck = 0;
  if (tap) out.power = !p.prev.power && p.powerCd <= 0;
  return out;
}

const r2 = (v) => Math.round(v * 100) / 100;
// Extra wire fields (null outside the harbour, so other chapters are unchanged).
export function combosOut(s) {
  const l = s.level;
  if (!l.lenses) return null;
  const raft = plat(l, 'raft');
  return {
    lenses: l.lenses.map((q) => ({ id: q.id, x: r2(q.x), y: q.y, z: r2(q.z), charge: r2(q.charge), lit: q.lit, timer: r2(q.timer), hold: q.hold })),
    pools: l.pools.map((q) => ({ id: q.id, x: r2(q.x), y: r2(q.y), z: r2(q.z), r: q.r, ttl: r2(q.ttl), heat: r2(q.heat), from: q.from && { x: r2(q.from.x), y: r2(q.from.y), z: r2(q.from.z) } })),
    geysers: l.geysers.map((g) => ({ x: r2(g.x), y: r2(g.y), z: r2(g.z), ttl: r2(g.ttl) })),
    lance: l.lance.map((g) => ({ x0: r2(g.x0), y0: r2(g.y0), z0: r2(g.z0), x1: r2(g.x1), y1: r2(g.y1), z1: r2(g.z1), rainbow: g.rainbow })),
    mirrors: l.mirrors.map((m) => m.step), raft: [r2(raft.x), r2(raft.z)], wheel: r2(l.wheel.turn), lift: r2(l.lift.y), blooms: l.blooms.map((b) => r2(b.ttl)),
    hub: r2(l.lampHub.angle), rainbow: plat(l, 'rainbow').active, open: !!l.openedAt, done: l.goal.unlocked,
    stance: s.players.map((p) => (p.orb ? 'orb' : p.zip ? 'zip' : p.lance ? 'lance' : p.prism ? 'prism' : p.swim ? 'swim' : p.kite ? 'glide' : p.tow ? 'tow' : p.onRaft ? 'raft' : '')),
  };
}
