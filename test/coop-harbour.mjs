// Lantern Isle: the open map can be finished from either hero's side, each shared power needs both heroes, and nobody gets stuck.
import assert from 'node:assert/strict';
import { createAdventure, step, setInput, snapshot, compactFrame } from '../src/games/coop-sim.js';
import { createTour } from '../web/harbour/tour.js';
import { groundAt, SEA_Y } from '../src/games/coop-isle.js';
const run = (s, sec, fn) => { for (let i = 0; i < sec * 60; i++) { fn?.(s, i); step(s); } };
const lens = (s, id) => s.level.lenses.find((q) => q.id === id), plat = (s, id) => s.level.platforms.find((q) => q.id === id);
const pair = () => createAdventure([{ id: 'a' }, { id: 'b' }], 4);
const put = (p, x, y, z, facing = 0) => Object.assign(p, { x, y, z, vx: 0, vy: 0, vz: 0, facing });

for (const T of [0, 1]) { // one person and the computer partner finish the whole isle, whoever the person plays
  const s = createAdventure(T ? [null, { id: 'me' }] : [{ id: 'me' }, null], 4), drive = createTour(T ? 'patch' : 'stitch');
  for (let i = 0; i < 150 * 60 && s.phase === 'playing'; i++) { setInput(s, 'me', drive(s)); step(s); }
  assert.equal(s.phase, 'victory', `route as ${T ? 'Tide' : 'Lumen'} stopped at ${drive.at()} ` + JSON.stringify(s.players.map((p) => [p.x, p.y, p.z])));
  console.log(T ? 'Tide' : 'Lumen', 'leads:', s.time.toFixed(1), 's, falls', s.players.map((p) => p.stats.falls).join());
}
for (const order of [['lampC', 'lampA', 'lampB'], ['lampB', 'lampC', 'lampA']]) { // the lamps have no order; only the last one opens the way
  const s = pair(); put(s.players[0], 0, 0.1, 8); put(s.players[1], 2, 0.1, 8);
  order.forEach((id, i) => { lens(s, id).lit = true; run(s, 0.1); assert.equal(plat(s, 'causeW').active, i === 2); assert.equal(plat(s, 'causeS').active, i === 2); });
}
{ // sunlight alone never lights a rainbow lens
  const s = pair(), [L, T] = s.players; put(L, 10.8, 8, -30); put(T, -5, 0, 5);
  run(s, 4, () => { setInput(s, 'a', { power: true, x: 0.2 }); }); assert.ok(L.lance); assert.equal(lens(s, 'lampB').lit, false);
}
{ // the ring lenses sleep until the lamps burn
  const s = pair(), [L, T] = s.players; put(L, 26.4, 8, -34); put(T, 29, 8, -34);
  const beam = () => { L.x = 26.4; L.z = -34; const q = s.level.lenses.find((k) => k.orbit !== undefined && !k.lit); if (!q) return; const a = Math.atan2(q.z - T.z, q.x - T.x); setInput(s, 'a', { power: true, x: 0.2 }); setInput(s, 'b', { power: true, x: Math.cos(a) * 0.2, z: Math.sin(a) * 0.2 }); };
  run(s, 6, beam); assert.ok(s.level.lenses.every((q) => !q.lit));
  s.level.lenses.forEach((q) => { if (q.lamp) q.lit = true; }); run(s, 20, beam); assert.equal(s.phase, 'victory');
}
{ // rainbow light through the roof lens lays the bridge between the roofs, and it holds a hero
  const s = pair(), [L, T] = s.players; put(L, -10.8, 8, -26); put(T, -15, 8, -26); const a = Math.atan2(-3.4, -3.6);
  run(s, 3, () => { setInput(s, 'a', { power: true, x: -0.2 }); setInput(s, 'b', { power: true, x: Math.cos(a) * 0.2, z: Math.sin(a) * 0.2 }); });
  assert.ok(lens(s, 'bridge').lit); setInput(s, 'b', {}); put(L, -9.6, 8, -26);
  run(s, 1.2, () => setInput(s, 'a', { x: L.x < -3.5 ? 1 : 0 })); assert.ok(L.x > -5 && Math.abs(L.y - 8) < 0.1, `${L.x} ${L.y}`);
}
{ // Lumen's tap wakes the sunflower; its leaves climb to the west roof
  const s = pair(), [L] = s.players; put(L, -10.6, 4, -18.6); run(s, 0.2);
  assert.equal(plat(s, 'leaf0').active, false); setInput(s, 'a', { power: true }); run(s, 0.05); setInput(s, 'a', {}); run(s, 0.2); assert.ok(plat(s, 'leaf0').active && plat(s, 'leaf1').active);
  const hops = [[-12.2, -20.6, 5.3], [-14.6, -20.4, 6.7], [-14.6, -24, 8]]; let k = 0;
  run(s, 8, (_, i) => { const h = hops[k]; if (!h) return setInput(s, 'a', {}); const d = Math.hypot(h[0] - L.x, h[1] - L.z); if (L.grounded && d < 0.8 && Math.abs(L.y - h[2]) < 0.1) { k++; return; } const m = Math.min(1, d) / (d || 1); setInput(s, 'a', { x: (h[0] - L.x) * m, z: (h[1] - L.z) * m, jump: L.grounded ? i % 6 < 3 : L.vy < 1 && L.canDoubleJump }); });
  assert.equal(k, 3, 'climbed ' + k); run(s, 12); assert.equal(plat(s, 'leaf0').active, false);
}
{ // holding BEAM in the air glides, much slower than falling
  const drop = (hold) => { const s = pair(), [L, T] = s.players; put(T, -5, 0, 5); put(L, 5, 9, -21); let t = 0; while (!L.grounded && t < 20) { setInput(s, 'a', { power: hold, z: 1 }); step(s); t += 1 / 60; } return [t, L.z]; };
  const [t1] = drop(false), [t2, z2] = drop(true); assert.ok(t2 > t1 * 1.6, `${t1} ${t2}`); assert.ok(z2 > -12);
}
{ // Tide swims; Lumen comes back to the last safe ground
  const s = pair(), [L, T] = s.players; run(s, 0.5); put(T, -17, 1, 6); put(L, 0, 0.1, 9.8); run(s, 2.5, () => setInput(s, 'a', { z: L.z > 9 && L.stats.falls < 1 ? 1 : 0 }));
  assert.ok(T.swim && Math.abs(T.y - SEA_Y) < 0.5); assert.equal(T.stats.falls, 0); assert.equal(L.stats.falls, 1); assert.ok(L.y > -0.3);
}
{ // zip-lines, awnings
  const s = pair(), [L, T] = s.players; put(T, 0, 0, 7); put(L, 22.4, 8, -23); run(s, 0.1); setInput(s, 'a', { jump: true }); run(s, 0.1); assert.ok(L.zip); setInput(s, 'a', {}); run(s, 4); assert.ok(!L.zip && L.grounded && Math.abs(L.y) < 0.1 && L.x > 25, JSON.stringify([L.x, L.y, L.z]));
  for (const q of s.level.springs) { put(L, q.x, 3, q.z); let top = 0; run(s, 1.6, () => { top = Math.max(top, L.y); }); assert.ok(top > 4.5, 'awning lifts to ' + top); }
}
for (const seed of [3, 11, 29]) { // mashing every button never throws, leaves the map or strands anyone
  const s = createAdventure([{ id: 'a' }, null], 4); let n = seed; const rnd = () => (n = (n * 16807) % 2147483647) / 2147483647; let inp = {};
  run(s, 100, (_, i) => { if (i % 25 === 0) { const a = rnd() * 6.28; inp = { x: Math.cos(a), z: Math.sin(a), jump: rnd() < 0.5, power: rnd() < 0.4, dash: rnd() < 0.2 }; } setInput(s, 'a', inp); for (const p of s.players) assert.ok(Number.isFinite(p.x + p.y + p.z) && p.y > -4 && Math.abs(p.x) <= 52, JSON.stringify(p)); });
  run(s, 6, () => setInput(s, 'a', {})); for (const p of s.players) assert.ok(p.swim || p.onRaft || groundAt(s.level, p.x, p.z, p.y + 0.2) || p.zip || p.orb, 'stranded ' + JSON.stringify([p.x, p.y, p.z]));
}
{ // wire: other chapters carry no isle fields
  assert.equal(snapshot(createAdventure([], 1)).combo, null); assert.equal(compactFrame(createAdventure([], 4)).combo.lenses.length, 8);
}
console.log('coop-harbour ok');
