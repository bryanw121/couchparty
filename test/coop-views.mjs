// Camera sections + new set pieces (2026-12-13). Ch. 1: storm wave chase, seen side-on.
import assert from 'node:assert/strict';
import { createAdventure, setInput, step, VARIANTS, compactFrame, snapshot, powerOf } from '../src/games/coop-sim.js';

const H = [{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }];
const adv = (s, n, f) => { for (let i = 0; i < n; i++) { f?.(); step(s, 1 / 60); } };
const tap = (s, id, m) => { setInput(s, id, m); step(s); setInput(s, id, {}); step(s); };
const hold = (s, id, m, n) => adv(s, n, () => setInput(s, id, m));
const put = (p, x, y, z) => { p.x = x; p.y = y; p.z = z; p.vx = p.vy = p.vz = 0; };
const clamp1 = (v) => Math.max(-1, Math.min(1, v * 1.5));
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

// ---------- Ch. 2 Clockworks: SHRINK + WIND-UP, tiny view, top-down gear maze ----------
const ch2Top = (s) => { for (const b of s.level.bells) b.rung = true; for (const c of s.level.crates) c.broken = true; for (const l of s.level.latches) { l.pinned = l.locked = true; } s.level.mirrorRig.lock.lit = true; s.level.goal.unlocked = true; };
{
  const s = createAdventure(H, 2); ch2Top(s); const [L, T] = s.players;
  put(L, 60, 5.65, -1); put(T, 60, 5.65, 1); adv(s, 2);
  assert.equal(powerOf(s.level, L), 'beam'); assert.equal(powerOf(s.level, T), 'wave');
  tap(s, 'a', { power: true });
  assert.equal(!!L.tiny, false, 'no shrinking before the Clockworks');
  put(L, 69.6, 5.65, 0); put(T, 68.5, 5.65, 2.6); adv(s, 2);
  assert.equal(powerOf(s.level, L), 'shrink'); assert.equal(powerOf(s.level, T), 'windup');
  assert.equal(compactFrame(s).view, 'tiny', 'both in the Clockworks: tiny view');
  // Big heroes can't get through the clock wall.
  hold(s, 'a', { x: 1 }, 40);
  assert.ok(L.x < 70.3, 'big Lumen is blocked');
  tap(s, 'a', { power: true }); adv(s, 25);
  assert.ok(L.tiny && compactFrame(s).players[0].tiny, 'BEAM shrinks Lumen');
  // Tiny Lumen slips through the hole but the cog pit needs Tide to wind the key.
  hold(s, 'a', { x: 1 }, 30);
  assert.ok(L.x > 70.6, 'tiny Lumen fits through the hole');
  put(L, 71.0, 5.65, 0); adv(s, 2);
  hold(s, 'a', { x: 1 }, 100);
  assert.ok(L.stats.falls >= 1, 'no wind: the cogs are down and Lumen falls');
  put(L, 70.0, 5.65, 0); adv(s, 2);
  tap(s, 'b', { power: true });
  assert.ok(s.level.windTimer > 4.5 && s.level.platforms.find((p) => p.id === 'cog1').active, 'WAVE at the key winds the cogs');
  const falls = L.stats.falls;
  hold(s, 'a', { x: 1 }, 60 * 3);
  assert.ok(L.stats.falls === falls && L.x > 82, 'Lumen runs across the cogs while they turn');
  adv(s, 60);
  assert.ok(s.level.pads[0].done && wall(s, 'clockWall').open && s.level.platforms.find((p) => p.id === 'clockBridge').active, 'pad opens the door and bridge for Tide');
  // Leaving the Clockworks returns Lumen to normal size.
  put(L, 60, 5.65, 0); adv(s, 3);
  assert.equal(!!L.tiny, false);
}
{
  const s = createAdventure(H, 2); ch2Top(s); const [L, T] = s.players;
  s.level.pads[0].done = true; wall(s, 'clockWall').open = true;
  put(L, 90, 5.65, -1); put(T, 90, 5.65, 1); adv(s, 2);
  assert.equal(compactFrame(s).view, 'top', 'gear maze: top-down view');
  hold(s, 'b', { x: 1 }, 60);
  assert.ok(T.x < 94, 'turntable blocks Tide');
  tap(s, 'a', { power: true }); adv(s, 25);
  put(L, 93.0, 5.65, -5.0); adv(s, 2);
  hold(s, 'a', { x: 1 }, 40);
  assert.ok(L.x > 94.3, 'tiny Lumen squeezes through the crack');
  hold(s, 'a', { x: 0.3, z: 0.3 }, 30);
  put(L, 96.5, 5.65, -4.5); adv(s, 5);
  assert.ok(wall(s, 'tt1').open && wall(s, 'tt1').turned, 'Lumen on the pad turns the first turntable');
  // The second crack is jammed until Tide winds key2.
  put(L, 101.2, 5.65, -5.0); adv(s, 2); hold(s, 'a', { x: 1 }, 30);
  assert.ok(L.x < 101.9, 'jammed crack');
  put(T, 99.5, 5.65, -4.6); put(L, 101.2, 5.65, -5.0); adv(s, 2);
  tap(s, 'b', { power: true });
  hold(s, 'a', { x: 1 }, 30);
  assert.ok(L.x > 102.3, 'wound: the crack opens');
  put(L, 104.5, 5.65, 4.0); adv(s, 5);
  assert.ok(wall(s, 'tt2').open, 'second pad turns the second turntable');
}
for (const v of Object.keys(VARIANTS)) {
  const s = createAdventure([], 2, v);
  for (let i = 0; i < 60 * 90 && s.phase === 'playing'; i++) step(s, 1 / 60);
  assert.equal(s.phase, 'chapterClear', `bots clear Ch. 2 with the Clockworks (${v})`);
}
// Solo: a human Lumen with a bot Tide gets through the Clockworks.
{
  const s = createAdventure([{ id: 'a', name: 'A' }], 2); ch2Top(s); const [L] = s.players; const T = s.players[1];
  put(L, 69.6, 5.65, 0); put(T, 67, 5.65, 2); adv(s, 30);
  tap(s, 'a', { power: true }); adv(s, 25);
  hold(s, 'a', { x: 1 }, 6); hold(s, 'a', {}, 60 * 2);
  assert.ok(s.level.windTimer > 0, 'bot Tide winds the key when tiny Lumen waits at the hole');
}
console.log('coop-views: all tests passed');
