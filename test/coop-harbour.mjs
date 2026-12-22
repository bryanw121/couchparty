// Lighthouse Harbour: every team power needs both heroes, and the level can be finished by bots or by one person + bot.
import assert from 'node:assert/strict';
import { createAdventure, step, setInput, snapshot, compactFrame } from '../src/games/coop-sim.js';
const run = (s, sec, fn) => { for (let i = 0; i < sec * 60; i++) { fn?.(s, i); step(s); } };
const lens = (s, id) => s.level.lenses.find((q) => q.id === id);
const pair = () => createAdventure([{ id: 'a' }, { id: 'b' }], 4);
const put = (p, x, y, z, facing) => Object.assign(p, { x, y, z, vx: 0, vy: 0, vz: 0, facing });

{ // bots finish it
  const s = createAdventure([], 4); const log = []; let last = '';
  for (let i = 0; i < 180 * 60 && s.phase === 'playing'; i++) {
    step(s); const st = JSON.stringify([lens(s, 'gateLens').lit, s.players.map((p) => p.y > 6), s.level.platforms[2].active, s.level.anchor.done]);
    if (st !== last) { log.push(s.time.toFixed(1) + ' ' + st); last = st; }
  }
  assert.equal(s.phase, 'victory', 'bots finish: ' + log.join(' | ') + JSON.stringify(s.players.map((p) => [p.x, p.y, p.z])));
  console.log('bots finish in', s.time.toFixed(1), 's; falls', s.players.map((p) => p.stats.falls).join());
}
{ // a lance alone never lights a lens, even point blank
  const s = pair(), [L, T] = s.players; put(L, 1.2, 0, 0, -Math.PI / 2); put(T, -11, 0, 3, 0);
  run(s, 4, () => { setInput(s, 'a', { power: true, z: -0.2 }); setInput(s, 'b', {}); });
  assert.ok(L.lance); assert.equal(lens(s, 'gateLens').lit, false); assert.equal(s.level.walls[0].open, false);
}
{ // through Tide it does, and only while Tide faces it
  const s = pair(), [L, T] = s.players; put(L, -8, 0, 0, 0); put(T, -3, 0, 0, Math.PI / 2);
  run(s, 2, () => { setInput(s, 'a', { power: true, x: 0.2 }); setInput(s, 'b', { power: true, z: 0.2 }); });
  assert.equal(lens(s, 'gateLens').lit, false, 'facing away');
  const a = Math.atan2(-4.4, 4.2);
  run(s, 2, () => { setInput(s, 'a', { power: true, x: 0.2 }); setInput(s, 'b', { power: true, x: Math.cos(a) * 0.3, z: Math.sin(a) * 0.3 }); });
  assert.equal(lens(s, 'gateLens').lit, true); assert.equal(s.level.walls[0].open, true);
}
{ // the sea wall can't be jumped, dashed or head-bounced over
  const s = pair(), [L, T] = s.players; s.level.walls[0].open = true; let top = 0;
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  put(L, 11.2, 0, 0, 0); put(T, 11.2, 2, 0, 0);
  const mash = () => ({ x: rnd() < 0.8 ? 0.5 : -0.3, z: clampZ(rnd() - 0.5), jump: rnd() < 0.4, dash: rnd() < 0.15 }), clampZ = (v) => v * 0.6;
  let a = {}, b = {};
  run(s, 240, (_, i) => { if (i % 5 === 0) { a = mash(); b = mash(); } setInput(s, 'a', a); setInput(s, 'b', b); top = Math.max(top, L.y, T.y); });
  assert.ok(top < 6.15, 'highest reached ' + top); assert.ok(L.x < 12.2 && T.x < 12.2);
}
{ // both can ride one geyser if they stand in the pool together
  const s = pair(), [L, T] = s.players; s.level.walls[0].open = true; put(L, 10.2, 0, 0.5, 0); put(T, 10.6, 0, -0.5, 0);
  run(s, 0.3); setInput(s, 'b', { power: true }); run(s, 0.1); setInput(s, 'b', {});
  run(s, 1, () => { setInput(s, 'a', { power: true }); setInput(s, 'b', {}); });
  run(s, 2.6, () => { setInput(s, 'a', { x: L.y > 6.7 ? 1 : 0 }); setInput(s, 'b', { x: T.y > 6.7 ? 1 : 0 }); });
  assert.ok(L.y > 6 && T.y > 6, `${L.y} ${T.y}`);
}
{ // the rainbow bridge fades, unless someone reaches the anchor
  const s = pair(); put(s.players[0], 16, 6.5, 0, 0); put(s.players[1], 18, 6.5, 0, 0);
  const q = lens(s, 'bridgeLens'); q.lit = true; q.timer = q.hold; run(s, 0.1); assert.ok(s.level.platforms[2].active);
  run(s, 9.2); assert.equal(s.level.platforms[2].active, false);
}
for (const human of [0, 1]) { // one person + the computer partner: drive the person with the bot's own play
  const mirror = createAdventure([], 4), s = createAdventure(human ? [null, { id: 'me' }] : [{ id: 'me' }], 4);
  const { harbourBot } = await import('../src/games/coop-combos.js');
  for (let i = 0; i < 180 * 60 && s.phase === 'playing'; i++) { setInput(s, 'me', harbourBot(s, s.players[human])); step(s); }
  assert.equal(s.phase, 'victory', 'solo ' + human); assert.equal(mirror.players[0].bot, true);
}
{ // wire: other chapters carry no harbour fields
  assert.equal(snapshot(createAdventure([], 1)).combo, null); assert.ok(compactFrame(createAdventure([], 4)).combo.lenses.length === 5);
}
console.log('coop-harbour ok');
