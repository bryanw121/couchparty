// Camera sections + new set pieces (2026-12-13). Ch. 1: storm wave chase, seen side-on.
import assert from 'node:assert/strict';
import { createAdventure, setInput, step, VARIANTS, compactFrame, snapshot } from '../src/games/coop-sim.js';

const H = [{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }];
const adv = (s, n, f) => { for (let i = 0; i < n; i++) { f?.(); step(s, 1 / 60); } };
const tap = (s, id, m) => { setInput(s, id, m); step(s); setInput(s, id, {}); step(s); };
const hold = (s, id, m, n) => adv(s, n, () => setInput(s, id, m));
const put = (p, x, y, z) => { p.x = x; p.y = y; p.z = z; p.vx = p.vy = p.vz = 0; };
const wall = (s, id) => s.level.walls.find((w) => w.id === id);
const plat = (s, id) => s.level.platforms.find((p) => p.id === id);
const ch1Lanes = (s) => { for (const id of ['seaGate', 'ice1', 'dark1', 'ice2', 'dark2']) wall(s, id).open = true; s.level.goal.unlocked = true; wall(s, 'chaseGate').open = true; };

// The chase gate stays shut until the Split Pier is solved.
{
  const s = createAdventure(H, 1);
  assert.equal(wall(s, 'chaseGate').open, false);
  for (const id of ['seaGate', 'ice1', 'dark1', 'ice2']) wall(s, id).open = true;
  const [L] = s.players; put(L, 62.5, 0.05, 2); adv(s, 2);
  // Lumen burns the last dark door from its own lane.
  put(L, 62.5, 0.05, -1.0); adv(s, 2); tap(s, 'a', { power: true });
  assert.ok(wall(s, 'dark2').open && s.level.goal.unlocked && wall(s, 'chaseGate').open, 'solving the lanes opens the breakwater');
}

// Side view: entering the breakwater switches the camera and locks the lane.
{
  const s = createAdventure(H, 1); ch1Lanes(s); const [L, T] = s.players;
  put(L, 70, 0.05, 2); put(T, 70, 0.05, -2); adv(s, 2);
  assert.equal(compactFrame(s).view, 'diorama');
  adv(s, 60 * 2, () => { setInput(s, 'a', { x: 1, z: 1 }); setInput(s, 'b', { x: 1, z: -1 }); });
  const f = compactFrame(s);
  assert.equal(f.view, 'side', 'both on the breakwater: side view');
  assert.ok(f.viewAt > 0 && typeof f.viewDir === 'number', 'viewAt/viewDir sent');
  assert.equal(snapshot(s).view, 'side');
  assert.ok(Math.abs(L.z) <= 0.7 && Math.abs(T.z) <= 0.7, 'one lane: stick up/down is ignored');
  assert.ok(s.level.chase.active, 'the wave is coming');
}

// Rocks need Lumen's BEAM; gaps need Tide's water bump.
{
  const s = createAdventure(H, 1); ch1Lanes(s); const [L, T] = s.players;
  put(L, 79, 0.05, 0); put(T, 78, 0.05, 0); s.level.chase.done = true; adv(s, 2);
  hold(s, 'a', { x: 1 }, 60);
  assert.ok(L.x < 83, 'rock blocks the way');
  tap(s, 'a', { power: true });
  assert.ok(wall(s, 'rock1').open, 'Lumen blasts the rock');
  // No bump: the gap is too wide even with a double jump and dash.
  put(L, 84, 0.05, 0); adv(s, 2);
  let jumped = 0;
  adv(s, 120, () => { const i = { x: 1 }; if (L.x > 85.7 && jumped === 0) { i.jump = true; jumped = 1; } else if (jumped === 1 && L.vy < 2) { i.jump = true; i.dash = true; jumped = 2; } setInput(s, 'a', i); });
  assert.ok(L.stats.falls >= 1 || L.y < -1, 'can not jump the gap alone');
  put(L, 83.5, 0.05, 0.3); put(T, 84.5, 0.05, -0.3); adv(s, 2);
  tap(s, 'b', { power: true });
  assert.ok(plat(s, 'bump1').active, 'Tide raises a water bump');
  jumped = 0;
  adv(s, 200, () => { const i = { x: 1 }; if (L.grounded && L.x > 85.6 && L.x < 86) i.jump = true; if (L.grounded && L.x > 96.4 && L.x < 96.9) i.jump = true; setInput(s, 'a', i); });
  assert.ok(L.x > 102 && L.y > -0.5, 'hop the bump to the next breakwater');
  adv(s, 60 * 4);
  assert.equal(plat(s, 'bump1').active, false, 'the bump sinks again');
}

// The wave catches stragglers and sends both back to the last breakwater.
{
  const s = createAdventure(H, 1); ch1Lanes(s); const [L, T] = s.players;
  put(L, 76, 0.05, 0); put(T, 76.5, 0.05, 0); adv(s, 2);
  assert.ok(s.level.chase.active);
  adv(s, 60 * 6);
  assert.ok(s.level.chase.caught >= 1, 'standing still: the wave gets you');
  assert.ok(Math.abs(L.x - 77.1) < 1.5 && s.level.chase.waveX < 72, 'restart at the start of the breakwater');
}

// Bots finish Ch. 1 including the chase in every style, without getting caught.
for (const v of Object.keys(VARIANTS)) {
  const s = createAdventure([], 1, v);
  for (let i = 0; i < 60 * 60 && s.phase === 'playing'; i++) step(s, 1 / 60);
  assert.equal(s.phase, 'chapterClear', `bots clear Ch. 1 (${v})`);
  assert.equal(s.level.chase.caught, 0, `bots outrun the wave (${v})`);
}
console.log('coop-views: all tests passed');
