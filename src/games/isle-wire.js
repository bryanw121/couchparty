// What travels from the room to the TV, 30 times a second, for Lantern Isle: only what moves or changes.
// The TV builds the same isle from isle-map.js and writes these small frames into it (every frame is complete, so losing one is fine).
const r2 = (v) => Math.round(v * 100) / 100, r3 = (v) => Math.round(v * 1000) / 1000;
const STANCES = ['', 'orb', 'zip', 'lance', 'prism', 'swim', 'kite', 'tow', 'onRaft'];
const plat = (l, id) => l.platforms.find((p) => p.id === id);
const bits = (list) => { let out = ''; for (let i = 0; i < list.length; i += 5) out += list.slice(i, i + 5).reduce((n, v, k) => n | (v ? 1 << k : 0), 0).toString(32); return out; };
const bit = (text, i) => !!((parseInt(text[Math.floor(i / 5)], 32) >> (i % 5)) & 1);
const mix = (a, b, k) => a + (b - a) * k, turn = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;

export function encode(s, head = 0) {
  const l = s.level, raft = plat(l, 'raft');
  return {
    t: r3(s.time), ph: s.phase, h: r3(head),
    p: s.players.map((p) => [r2(p.x), r2(p.y), r2(p.z), r2(p.vx), r2(p.vy), r2(p.vz), r2(p.facing), Math.max(0, STANCES.findIndex((k) => k && p[k])), (p.grounded ? 1 : 0) | (p.canDoubleJump ? 2 : 0) | (p.bot ? 4 : 0) | (p.onLand ? 8 : 0), r2(p.powerAnim), r2(p.dashAnim), r2(p.run || 0), p.stats.falls, p.saves || 0]),
    q: l.lenses.map((q) => (q.lit ? 101 : Math.round(q.charge * 100))), qx: r2(l.lenses.find((q) => q.slide).x), qt: l.lenses.filter((q) => q.hold).map((q) => r2(q.timer)), hub: r3(l.lampHub.angle),
    o: l.pools.map((q) => [q.id, r2(q.x), r2(q.y), r2(q.z), r2(q.ttl), r2(q.heat), ...(q.from ? [r2(q.from.x), r2(q.from.y), r2(q.from.z)] : [])]),
    g: l.geysers.map((q) => [r2(q.x), r2(q.y), r2(q.z), r2(q.ttl)]),
    l: l.lance.map((q) => [r2(q.x0), r2(q.y0), r2(q.z0), r2(q.x1), r2(q.y1), r2(q.z1), q.rainbow ? 1 : 0]),
    m: l.mirrors.map((q) => q.step), w: [r2(raft.x), r2(raft.z), r3(l.wheel.turn), r2(l.wheel.spin), r2(l.lift.y)], b: l.blooms.map((q) => r2(q.ttl)),
    f: (l.openedAt ? 1 : 0) | (l.goal.unlocked ? 2 : 0), gi: Object.keys(l.gifts), c: bits(l.chests.map((q) => q.open)), s: bits(l.motes.map((q) => q.taken)),
    x: ['beam', 'wave', 'spring', 'dash', 'mote', 'orb', 'gift', 'chest', 'lens'].map((k) => s.fx[k] || 0),
    k: s.beams.map((q) => [r2(q.x1), r2(q.y1), r2(q.z1), r2(q.ttl)]),
  };
}

// Writes frame `a`, moved `k` of the way toward the next frame `b`, into the TV's copy of the isle.
export function apply(s, a, b = a, k = 0) {
  const l = s.level, L = (x, y) => mix(x, y, k); s.time = L(a.t, b.t); s.phase = a.ph;
  s.players.forEach((p, i) => {
    const m = a.p[i], n = Math.hypot(b.p[i][0] - m[0], b.p[i][2] - m[2]) < 4 ? b.p[i] : m, st = STANCES[m[7]];
    ['x', 'y', 'z', 'vx', 'vy', 'vz'].forEach((f, j) => { p[f] = L(m[j], n[j]); }); p.facing = turn(m[6], n[6], k);
    for (const f of STANCES) if (f) p[f] = f === st; if (st === 'orb') p.orb = { lift: false }; if (st === 'zip') p.zip = { i: 0 };
    p.grounded = !!(m[8] & 1); p.canDoubleJump = !!(m[8] & 2); p.bot = !!(m[8] & 4); p.onLand = !!(m[8] & 8);
    p.powerAnim = m[9]; p.dashAnim = m[10]; p.run = m[11]; p.stats.falls = m[12]; p.saves = m[13];
  });
  l.lampHub.angle = L(a.hub, b.hub); let held = 0;
  l.lenses.forEach((q, i) => {
    q.lit = a.q[i] === 101; q.charge = q.lit ? 1 : a.q[i] / 100; if (q.hold) q.timer = a.qt[held++];
    if (q.slide) q.x = L(a.qx, b.qx); if (q.orbit !== undefined) { q.x = l.lampHub.x + Math.cos(l.lampHub.angle + q.orbit) * l.lampHub.r; q.z = l.lampHub.z + Math.sin(l.lampHub.angle + q.orbit) * l.lampHub.r; }
  });
  l.pools = a.o.map(([id, x, y, z, ttl, heat, fx, fy, fz]) => ({ id, x, y, z, r: 1.5, ttl, heat, from: fx === undefined ? null : { x: fx, y: fy, z: fz } }));
  l.geysers = a.g.map(([x, y, z, ttl]) => ({ x, y, z, ttl }));
  l.lance = a.l.map((q, i) => { const n = b.l.length === a.l.length ? b.l[i] : q, v = q.map((e, j) => L(e, n[j])); return { x0: v[0], y0: v[1], z0: v[2], x1: v[3], y1: v[4], z1: v[5], rainbow: !!q[6] }; });
  l.mirrors.forEach((q, i) => { q.step = a.m[i]; }); l.blooms.forEach((q, i) => { q.ttl = a.b[i]; for (const id of q.leaves) plat(l, id).active = q.ttl > 0; });
  const raft = plat(l, 'raft'), lift = plat(l, 'lift'), y = L(a.w[4], b.w[4]); raft.x = L(a.w[0], b.w[0]); raft.z = L(a.w[1], b.w[1]); l.wheel.turn = L(a.w[2], b.w[2]); l.wheel.spin = a.w[3]; lift.y += y - l.lift.y; l.lift.y = y;
  l.openedAt = a.f & 1 ? 1 : 0; l.goal.unlocked = !!(a.f & 2); plat(l, 'causeW').active = plat(l, 'causeS').active = !!l.openedAt; plat(l, 'rainbow').active = l.lenses.find((q) => q.id === 'bridge').lit;
  l.gifts = Object.fromEntries(a.gi.map((id) => [id, true])); l.chests.forEach((q, i) => { q.open = bit(a.c, i); }); l.motes.forEach((q, i) => { q.taken = bit(a.s, i); if (!q.taken) q.done = false; });
  ['beam', 'wave', 'spring', 'dash', 'mote', 'orb', 'gift', 'chest', 'lens'].forEach((f, i) => { s.fx[f] = a.x[i]; }); s.beams = a.k.map(([x1, y1, z1, ttl]) => ({ x1, y1, z1, ttl }));
  return turn(a.h, b.h, k);
}

// Plays frames back a moment behind the room, smoothly, however unevenly they arrive.
export function createFeed(s) {
  let list = [], t = null, delay = 0.08, last = 0, head = 0;
  return {
    get ready() { return list.length > 0; }, get head() { return head; },
    push(f, now) {
      const end = list[list.length - 1];
      if (end && f.t < end.t - 1) { list = []; t = null; } else if (end && f.t <= end.t) return; // a new game starts its clock over
      if (last && list.length) delay = Math.min(0.25, Math.max(0.05, delay * 0.995, (now - last) / 1000 * 1.15)); last = now;
      list.push(f); if (list.length > 30) list.shift();
    },
    advance(dt) {
      if (!list.length) return false; const end = list[list.length - 1], want = end.t - delay;
      if (t === null || Math.abs(want - t) > 0.6) t = want; else t += dt * Math.min(1.25, Math.max(0.75, 1 + (want - t) * 1.5));
      t = Math.min(t, end.t); while (list.length > 1 && list[1].t <= t) list.shift();
      const [a, b = a] = list; head = apply(s, a, b, b === a ? 0 : Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t)))); return true;
    },
  };
}
// How far the TV's camera is turned: it follows the pair round the bay. The room needs it too, so "up" on a phone is "up" on the TV.
export function cameraTurn(players) {
  const people = players.filter((p) => !p.bot), x = people.length === 1 ? people[0].x : (players[0].x + players[1].x) / 2;
  return Math.max(-0.32, Math.min(0.32, x * 0.009)) - 0.08;
}
