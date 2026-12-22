// Lantern Isle: the open map can be finished from either hero's side, each shared power needs both heroes, and nobody gets stuck.
import assert from 'node:assert/strict';
import { createAdventure, step, setInput, snapshot, compactFrame } from '../src/games/coop-sim.js';
import { createTour } from '../web/harbour/tour.js';
import { solidAt, groundAt, SEA_Y } from '../src/games/coop-isle.js';
import { landAt, ROAD } from '../src/games/coop-land.js';
import { keepExploring, travel, saveIsle, loadIsle } from '../src/games/coop-combos.js';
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
{ // both can swim, Tide much faster, and either can climb back out over a quay
  const s = pair(), [L, T] = s.players; put(T, -17, -1, 6); put(L, -17, -1, 9); run(s, 0.6); assert.ok(T.swim && L.swim && Math.abs(T.y - SEA_Y) < 0.5);
  const a = [L.x, T.x]; run(s, 0.5, () => { setInput(s, 'a', { x: 1 }); setInput(s, 'b', { x: 1 }); }); assert.ok(T.x - a[1] > (L.x - a[0]) * 1.7);
  run(s, 4, (_, i) => { for (const [id, p] of [['a', L], ['b', T]]) setInput(s, id, { x: p.x < -10 ? 1 : 0, jump: p.x > -13.8 && p.y < -0.1 && i % 14 < 5 }); }); assert.ok(L.y > -0.05 && T.y > -0.05, `${L.y} ${T.y}`);
}
{ // zip-lines, awnings
  const s = pair(), [L, T] = s.players; put(T, 0, 0, 7); put(L, 22.4, 8, -23); run(s, 0.1); setInput(s, 'a', { jump: true }); run(s, 0.1); assert.ok(L.zip); setInput(s, 'a', {}); run(s, 4); assert.ok(!L.zip && L.grounded && Math.abs(L.y) < 0.1 && L.x > 25, JSON.stringify([L.x, L.y, L.z]));
  for (const q of s.level.springs) { put(L, q.x, 3, q.z); let top = 0; run(s, 1.6, () => { top = Math.max(top, L.y); }); assert.ok(top > 4.5, 'awning lifts to ' + top); }
}
{ // the road can be walked all the way round, west gate to east gate, with the partner along
  const s = createAdventure([{ id: 'a' }, null], 4), [L, T] = s.players; put(L, -40, 0.1, 0); put(T, -39, 0.1, 1); let k = 1, t = 0;
  while (k < ROAD.length && t < 120) { const [x, z] = ROAD[k], d = Math.hypot(x - L.x, z - L.z); if (d < 2) { k++; continue; } setInput(s, 'a', { x: (x - L.x) / d, z: (z - L.z) / d }); step(s); t += 1 / 60; assert.ok(L.y > landAt(L.x, L.z) - 0.05, 'under the ground'); }
  assert.equal(k, ROAD.length, `stopped at ${k} ${L.x} ${L.z}`); assert.ok(Math.hypot(T.x - L.x, T.z - L.z) < 16); console.log('road walked in', t.toFixed(0), 's');
}
for (const human of [0, 1]) { // every wonder can be solved by one person of either role plus the partner, using only its own station
  const s = createAdventure(human ? [null, { id: 'a' }] : [{ id: 'a' }, null], 4), me = s.players[human];
  for (const q of s.level.lenses.filter((n) => n.gift)) {
    const st = s.level.stations.find((n) => n.lens === q.id), mine = human ? st.tide : st.lumen; s.players.forEach((p) => { p.orb = null; }); put(me, mine[0], st.y, mine[1]); put(s.players[1 - human], mine[0] - 1, st.y, mine[1] + 1); const m = s.level.mirrors.find((n) => n.id === st.to); let t = 0;
    while (!q.lit && t < 25) { const o = s.players[1 - human], inp = {}; if (human && m && m.step % 4 !== m.want % 4) { const d = Math.hypot(m.x - me.x, m.z - me.z); if (d > m.reach - 0.5) { inp.x = (m.x - me.x) / d; inp.z = (m.z - me.z) / d; } else inp.power = !me.prev.power; } else { const d = Math.hypot(mine[0] - me.x, mine[1] - me.z), aim = human ? m || q : o; if (d > (me.powerHold ? 1.5 : 0.3)) { inp.x = (mine[0] - me.x) / d * 0.6; inp.z = (mine[1] - me.z) / d * 0.6; } else if (human || o.prism) { const a = Math.atan2(aim.z - me.z, aim.x - me.x); inp.x = Math.cos(a) * 0.2; inp.z = Math.sin(a) * 0.2; inp.power = true; } } setInput(s, 'a', inp); step(s); t += 1 / 60; }
    assert.ok(q.lit, `${q.id} as ${human ? 'Tide' : 'Lumen'} ` + JSON.stringify(s.players.map((p) => [p.x, p.y, p.z, p.prism, p.lance])) + (m ? m.step : '')); assert.ok(s.level.gifts[q.gift]);
  }
  assert.ok(travel(s, 'peak')); run(s, 3.5); assert.ok(s.players.every((p) => p.y > 33 && Math.hypot(p.x - 12, p.z + 114) < 9)); assert.equal(travel(s, 'lampA'), false);
}
{ // chests need both heroes
  const s = pair(), [L, T] = s.players, c = s.level.chests[3]; put(L, c.x + 1, c.y + 0.2, c.z); run(s, 1); assert.equal(c.open, false); put(T, c.x - 1, c.y + 0.2, c.z); run(s, 1); assert.equal(c.open, true);
}
{ // cliffs can't be climbed without the path; the world edge holds
  const s = pair(), [L] = s.players; put(L, 12, 9, -84); L.y = landAt(12, -84); let top = 0; run(s, 14, (_, i) => { setInput(s, 'a', { z: -1, x: Math.sin(i / 40) * 0.4, jump: i % 20 < 5, dash: i % 50 === 0 }); top = Math.max(top, L.y); }); assert.ok(top < 28, 'climbed the face to ' + top);
}
{ // Tide holding in the air calls a computer Lumen, and the pair glides where Tide steers
  const s = createAdventure([null, { id: 'b' }], 4), [L, T] = s.players; put(T, 12, 34.1, -106); put(L, 14, 34, -112); let t = 0, far = 0; run(s, 0.1);
  while (t < 14 && !(t > 1 && T.grounded)) { setInput(s, 'b', { z: 1, jump: t < 0.1, power: t > 0.4 }); step(s); t += 1 / 60; } assert.ok(t > 5 && T.z > -70, `glided ${t.toFixed(1)} s to ${T.z.toFixed(0)}`);
}
{ // two people never end up in different places: the straggler joins the one on the move
  const s = pair(), [L, T] = s.players; put(L, -60, landAt(-60, 0) + 0.2, 0); put(T, 0, 0.3, 8); run(s, 3, () => setInput(s, 'a', { x: -1 })); assert.ok(Math.hypot(L.x - T.x, L.z - T.z) < 20 && L.x < -60, `apart ${Math.hypot(L.x - T.x, L.z - T.z)}`);
}
{ // the isle stays open after the ending
  const s = pair(); s.level.goal.unlocked = true; s.phase = 'victory'; keepExploring(s); run(s, 2, () => setInput(s, 'a', { x: 1 })); assert.equal(s.phase, 'playing'); assert.ok(s.players[0].x > 2);
}
for (const seed of [3, 11, 29]) { // mashing every button never throws, leaves the map or strands anyone
  const s = createAdventure([{ id: 'a' }, null], 4); let n = seed; const rnd = () => (n = (n * 16807) % 2147483647) / 2147483647; let inp = {};
  run(s, 100, (_, i) => { if (i % 25 === 0) { const a = rnd() * 6.28; inp = { x: Math.cos(a), z: Math.sin(a), jump: rnd() < 0.5, power: rnd() < 0.4, dash: rnd() < 0.2 }; } setInput(s, 'a', inp); for (const p of s.players) assert.ok(Number.isFinite(p.x + p.y + p.z) && p.y > -2.5 && Math.abs(p.x) <= 126, JSON.stringify(p)); });
  run(s, 6, () => setInput(s, 'a', {})); for (const p of s.players) assert.ok(p.swim || p.onRaft || groundAt(s.level, p.x, p.z, p.y + 0.2) || p.zip || p.orb, 'stranded ' + JSON.stringify([p.x, p.y, p.z]));
}
{ // wire: other chapters carry no isle fields
  assert.equal(snapshot(createAdventure([], 1)).combo, null); assert.equal(compactFrame(createAdventure([], 4)).combo.lenses.length, 14);
}
{ // wherever a hero ends up, they are back on their feet within a few seconds
  for (const [why, x, y, z] of [['off the east rim', 400, 0, 0], ['off the south rim', 0, 0, 400], ['far below', 20, -300, 10], ['no position', NaN, 0, 0], ['inside a house', -22, 7.5, -79], ['under the hill', 12, 5, -114]]) for (const i of [0, 1]) {
    const s = pair(), p = s.players[i]; run(s, 1); Object.assign(p, { x, y, z }); run(s, 10); // long enough for the pair to rejoin
     assert.ok(Number.isFinite(p.x + p.y + p.z) && (p.grounded || p.swim) && p.y > -2 && Math.abs(p.x) < 140 && !solidAt(s.level, p.x, p.z, p.y + 0.4), `${why}: ${[p.x, p.y, p.z]}`);
  }
  const s = pair(), [, T] = s.players; put(T, 143, -1.4, 20); let t = 0; while (t < 8 && !(T.saves && T.grounded)) { setInput(s, 'b', T.saves ? {} : { x: 1 }); step(s); t += 1 / 60; } assert.ok(t < 4 && T.x < 132, `rim took ${t}`);
  const f = pair(), r = f.level.platforms.find((q) => q.id === 'raft'); run(f, 1); const x0 = r.x; r.x += 60; run(f, 8); assert.ok(Math.abs(r.x - x0) < 8, 'raft came home');
}
{ // a saved game comes back whole, and a damaged one is ignored
  const s = pair(); s.level.lenses[0].lit = s.level.lenses[8].lit = true; s.level.gifts.wings = true; s.level.chests[2].open = true; put(s.players[0], -80, 6.2, 14); run(s, 2); const d = JSON.parse(JSON.stringify(saveIsle(s))), n = pair(); assert.ok(loadIsle(n, d)); assert.ok(n.level.lenses[0].lit && n.level.lenses[8].lit && n.level.gifts.wings && n.level.chests[2].open && n.players[0].x < -70);
  for (const bad of [null, {}, { v: 1 }, { v: 1, lit: 'x', at: [{ x: 'a' }] }, { v: 1, lit: [], at: [{ x: 1e9, y: 0, z: 0 }] }]) { const q = pair(); loadIsle(q, bad); run(q, 1); assert.ok(q.players.every((p) => p.grounded)); }
}
console.log('coop-harbour ok');
