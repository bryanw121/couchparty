// Co-op puzzles (2026-12-12): Tide Lift, Split Pier, Mirror Turn, Lantern Stairs, Save Your Partner.
import assert from 'node:assert/strict';
import { createAdventure, setInput, step, traceMirrorBeam, VARIANTS, compactFrame, snapshot, skipToArena } from '../src/games/coop-sim.js';

const H = [{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }];
const adv = (s, n, f) => { for (let i = 0; i < n; i++) { f?.(); step(s, 1 / 60); } };
const tap = (s, id, m) => { setInput(s, id, m); step(s); setInput(s, id, {}); step(s); };
const hold = (s, id, m, n) => adv(s, n, () => setInput(s, id, m));
const put = (p, x, y, z) => { p.x = x; p.y = y; p.z = z; p.vx = p.vy = p.vz = 0; };
const wall = (s, id) => s.level.walls.find((w) => w.id === id);

// Tide Lift: the pool can't be crossed until Tide pumps; then the crates hold for a few seconds.
{
  const s = createAdventure(H, 1); const [L, T] = s.players; wall(s, 'seaGate').open = true;
  put(L, 28.8, 0.05, 0); adv(s, 5);
  hold(s, 'a', { x: 1 }, 60);
  assert.ok(L.x < 30 && L.stats.falls === 1, 'no crates: Lumen falls into the pool');
  put(L, 28.8, 0.05, 0); put(T, 28.3, 0.05, 2.8); adv(s, 5);
  tap(s, 'b', { power: true });
  assert.ok(s.level.liftTimer > 4, 'Tide WAVE at the pump raises the crates');
  hold(s, 'a', { x: 1 }, 60 * 3);
  assert.ok(L.x > 43.3 && L.grounded, 'Lumen crosses on the crates');
  adv(s, 60 * 2);
  assert.equal(s.level.platforms.find((p) => p.id === 'float3').active, false, 'crates sink again');
}

// Split Pier: lanes are role-locked and each hero clears the partner's block.
{
  const s = createAdventure(H, 1); const [L, T] = s.players; wall(s, 'seaGate').open = true;
  put(L, 46, 0.05, 1); adv(s, 2); hold(s, 'a', { x: 1 }, 60);
  assert.ok(L.x < 47.4, "Lumen can't enter Tide's lane");
  put(L, 46, 0.05, -1); put(T, 46, 0.05, 1); adv(s, 2);
  hold(s, 'a', { x: 1 }, 120); hold(s, 'b', { x: 1 }, 120);
  assert.ok(L.x < 49.5 && T.x < 53.5, 'each hero is blocked in their own lane');
  tap(s, 'a', { power: true });
  assert.equal(wall(s, 'dark1').open, false, "Lumen can't reach Tide's door from behind the ice");
  put(T, 50, 0.05, 0.6); adv(s, 2); tap(s, 'b', { power: true });
  assert.equal(wall(s, 'ice1').open, true, "Tide smashes Lumen's ice through the railing");
  put(L, 54, 0.05, -0.6); L.powerCd = 0; adv(s, 2); tap(s, 'a', { power: true });
  assert.equal(wall(s, 'dark1').open, true, "Lumen burns Tide's dark door through the railing");
  for (const id of ['ice2', 'dark2']) wall(s, id).open = true;
  step(s); put(L, 62, 0.05, -0.6); L.powerCd = 0; T.powerCd = 0;
  wall(s, 'dark2').open = false; tap(s, 'a', { power: true });
  assert.equal(s.level.goal.unlocked, true, 'clearing every block opens the portal');
}

// Mirror Turn: the starting mirrors hit the storm crystal; Tide fixes two of them.
{
  const s = createAdventure(H, 2); const [L, T] = s.players; const rig = s.level.mirrorRig;
  assert.equal(traceMirrorBeam(rig).hit, 'storm');
  put(L, rig.padX, 0.65, rig.padZ); adv(s, 3); tap(s, 'a', { power: true });
  assert.equal(rig.storm.tripped, true, 'wrong mirrors hit the storm crystal');
  assert.equal(s.level.enemies.find((e) => e.id === 'stormCrab').state, 'patrol', 'and wake a crab');
  put(T, 31.8, 0.65, 0); adv(s, 3); tap(s, 'b', { power: true });
  put(T, 31.8, 0.65, -3); adv(s, 30); tap(s, 'b', { power: true });
  assert.equal(traceMirrorBeam(rig).hit, 'lock', 'Tide turns two mirrors to aim the beam at the lock');
  L.powerCd = 0; put(L, rig.padX, 0.65, rig.padZ); adv(s, 3); tap(s, 'a', { power: true });
  assert.equal(wall(s, 'mirrorExit').open, true, 'lit lock opens the mirror room exit');
}

// Lantern Stairs: dark steps are only solid in Lumen's light, until Tide rings a bell.
{
  const s = createAdventure(H, 2); const [L, T] = s.players; s.level.walls.forEach((w) => { w.open = true; });
  put(L, 46.1, 0.65, 0); adv(s, 3);
  const active = () => s.level.platforms.filter((p) => p.dark && p.active).map((p) => p.id);
  assert.deepEqual(active(), [], 'no light, no steps');
  hold(s, 'a', { power: true }, 40);
  assert.ok(L.lantern, 'holding BEAM makes Lumen a lantern');
  assert.deepEqual(active(), ['s1', 's2'], 'the lantern lights the two nearest steps');
  hold(s, 'a', { power: true, jump: true, x: 1 }, 30);
  assert.ok(L.y < 1 && Math.abs(L.x - 46.1) < 1.7, 'lantern Lumen moves slowly and cannot jump');
  put(T, 50.5, 2.7, 0); adv(s, 10, () => setInput(s, 'a', { power: true }));
  adv(s, 2, () => { setInput(s, 'a', { power: true }); setInput(s, 'b', { power: true }); });
  setInput(s, 'a', {}); setInput(s, 'b', {}); adv(s, 30);
  assert.equal(s.level.bells[0].rung, true, 'Tide rings the bell');
  assert.deepEqual(active(), ['s1', 's2'], 'rung bell keeps its steps lit without the lantern');
}

// Save Your Partner: big strikes stun unless blinded (Lumen) or bubbled (Tide).
{
  const s = createAdventure(H, 3); const [L, T] = s.players; const b = s.level.boss;
  skipToArena(s);
  const bigOn = () => { b.strikeCount = 2; b.strikeTimer = 0.01; b.state = 'sweep'; adv(s, 2); return s.players[b.big.target]; };
  let t = bigOn(); adv(s, 60 * 2.5);
  assert.ok(t.stun > 0, 'an unanswered big strike stuns its target');
  adv(s, 120);
  t = bigOn(); put(T, t.x + 1, 0.05, t.z); T.powerCd = 0; adv(s, 2); tap(s, 'b', { power: true });
  assert.ok(t.bubble > 0 && T.powerCd > 2, 'Tide bubbles the target and pays with a long cooldown');
  adv(s, 60 * 2.5);
  assert.equal(t.stun, 0, 'the bubble blocks the strike');
  adv(s, 180);
  bigOn(); put(L, -2, 0.05, 0.5); L.powerCd = 0; adv(s, 2); tap(s, 'a', { power: true });
  assert.ok(b.big === null && L.powerCd > 2, 'Lumen blinds the strike and pays with a long cooldown');
  const f = compactFrame(s); const snap = snapshot(s);
  assert.ok('big' in f.boss && 'bubble' in f.players[0] && Array.isArray(snap.level.walls), 'new state goes to the TV');
}

// Two computer heroes finish every chapter in every style (solo partner can do all of it).
for (const v of Object.keys(VARIANTS)) for (const ch of [1, 2, 3]) {
  const s = createAdventure([], ch, v);
  let t = 0;
  while (s.phase === 'playing' && t < 60 * 120) { step(s, 1 / 60); t++; }
  assert.notEqual(s.phase, 'playing', `bots finish ${v} chapter ${ch}`);
}

console.log('PASS Lumen & Tide co-op puzzles: Tide Lift, Split Pier, Mirror Turn, Lantern Stairs, Save Your Partner');
