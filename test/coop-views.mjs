// Camera sections + new set pieces (2026-12-13). Ch. 1: storm wave chase, seen side-on.
import assert from 'node:assert/strict';
import { createAdventure, setInput, step, VARIANTS, compactFrame, snapshot, powerOf, skipToArena } from '../src/games/coop-sim.js';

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
  assert.ok(Math.abs(L.z) <= 0.85 && Math.abs(T.z) <= 0.85, 'one lane: stick up/down is ignored');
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
// ---------- Ch. 3 Storm: KITE + GUST glide (chase view), then a 3-phase boss (orbit view) ----------
{
  const s = createAdventure(H, 3); const [L, T] = s.players;
  adv(s, 2);
  assert.equal(compactFrame(s).view, 'chase', 'Ch. 3 opens behind the heroes');
  assert.equal(powerOf(s.level, L), 'kite'); assert.equal(powerOf(s.level, T), 'gust');
  // Chase camera: stick up means forward (+x).
  hold(s, 'a', { z: -1 }, 20);
  assert.ok(L.x > -80.5 && Math.abs(L.z + 1) < 0.3, 'stick up moves forward');
  // Jumping off without the kite drops you in the sea and both restart on the cliff.
  put(L, -78.3, 8.65, 0); adv(s, 2);
  adv(s, 60 * 2, () => setInput(s, 'a', { z: -1, jump: L.grounded }));
  assert.ok(s.level.glide.fails >= 1 && L.x < -78, 'no kite: into the sea, back to the cliff');
  // Kite alone sinks before the arena; with Tide on the rope gusting, you make it.
  const sinkTest = createAdventure(H, 3); const [L2] = sinkTest.players;
  put(L2, -77.5, 9.5, 0); L2.vx = 7; adv(sinkTest, 2);
  adv(sinkTest, 60 * 12, () => setInput(sinkTest, 'a', { power: true }));
  assert.ok(sinkTest.level.glide.fails >= 1, 'kite alone does not reach the arena');
}
{
  const s = createAdventure(H, 3); const [L, T] = s.players;
  put(L, -60, 6, 4.5); put(T, -61.3, 4.8, 4.5); L.vx = 7.2; adv(s, 1);
  let gusts = 0;
  adv(s, 60 * 10, () => {
    setInput(s, 'a', { power: !L.grounded, x: 0 });
    const need = ((-11.2 - L.x) / 7.2) * 1.3 + 1.2;
    const g = T.tow && L.x < -13 && L.y < need && T.powerCd <= 0;
    if (g) gusts++;
    setInput(s, 'b', { power: g });
  });
  assert.ok(T.tow || T.grounded, 'Tide hangs on the kite rope');
  assert.ok(gusts >= 1 && s.level.glide.fails === 0 && L.x > -11 && L.grounded, 'gusts keep the kite up all the way to the arena');
  assert.equal(compactFrame(s).view, 'orbit', 'arena: orbit view');
}
{
  // Gust clears a storm cloud ahead; flying into one knocks you down.
  const s = createAdventure(H, 3); const [L, T] = s.players; const c = s.level.clouds[0];
  put(T, c.x - 5, c.y, c.z); T.facing = 0; adv(s, 1); tap(s, 'b', { power: true });
  assert.ok(c.gone, 'GUST blows the cloud away');
  const c2 = s.level.clouds[1]; put(L, c2.x - 0.2, c2.y - 0.5, c2.z); adv(s, 2);
  assert.ok(L.stun > 0, 'hitting a cloud stuns');
}
{
  // Boss phases: 1 shore (BEAM+WAVE), 2 clockwork (SHRINK+WIND-UP), 3 storm (KITE+GUST).
  const s = createAdventure(H, 3); const [L, T] = s.players; const b = s.level.boss;
  assert.equal(b.awake, false, 'boss sleeps during the glide');
  skipToArena(s); adv(s, 2);
  assert.equal(powerOf(s.level, L), 'beam');
  b.state = 'jammed'; b.stateTimer = 5; put(T, 0, 1.4, -1.6); T.powerCd = 0; tap(s, 'b', { power: true });
  assert.equal(b.hp, 2);
  assert.equal(powerOf(s.level, L), 'shrink'); assert.equal(powerOf(s.level, T), 'windup');
  b.state = 'sweep'; b.big = null; b.strikeTimer = 99;
  put(L, 0, 0.05, 1.0); L.powerCd = 0; tap(s, 'a', { power: true }); adv(s, 25);
  assert.ok(L.tiny, 'Lumen shrinks in the clockwork phase');
  hold(s, 'a', { z: -1 }, 40);
  assert.equal(b.hp, 2, 'vent is shut until the gears are wound');
  const k = s.level.keys[0]; put(T, k.x, 0.05, k.z - 0.5); T.powerCd = 0; tap(s, 'b', { power: true });
  assert.ok(s.level.windTimer > 4, 'Tide winds the boss key');
  put(L, 0, 0.05, 0.2); hold(s, 'a', { z: -1 }, 40);
  assert.equal(b.hp, 1, 'tiny Lumen runs into the vent');
  assert.equal(powerOf(s.level, L), 'kite'); assert.equal(powerOf(s.level, T), 'gust');
  assert.ok(b.coreY >= 4.9, 'storm phase: the core floats out of jump reach');
  b.state = 'sweep'; b.big = null; b.strikeTimer = 99; s.level.windTimer = 0;
  // Jumping alone can't reach it.
  put(L, 0, 0.05, -1.2); adv(s, 2); adv(s, 60, () => setInput(s, 'a', { jump: L.grounded, power: true }));
  assert.equal(b.hp, 1, 'jump + kite alone falls short');
  put(L, 0, 0.05, -1.2); put(T, 0, 0.05, 0.6); T.facing = -Math.PI / 2; T.powerCd = 0; adv(s, 30);
  adv(s, 60 * 2, () => { setInput(s, 'a', { jump: L.grounded, power: true }); if (!L.grounded && L.y > 1 && T.powerCd <= 0) setInput(s, 'b', { power: true }); else setInput(s, 'b', {}); });
  assert.equal(s.phase, 'victory', "Lumen kites up Tide's updraft to the core: victory");
}
for (const v of Object.keys(VARIANTS)) {
  const s = createAdventure([], 3, v);
  for (let i = 0; i < 60 * 90 && s.phase === 'playing'; i++) step(s, 1 / 60);
  assert.equal(s.phase, 'victory', `bots glide in and beat all 3 boss phases (${v})`);
  assert.equal(s.level.glide.fails, 0, `bots make the glide first try (${v})`);
}

// ---------- Early choice: free the turtle (Lumen BEAM) or the gull (Tide WAVE) in Ch. 1 ----------
{
  const s = createAdventure(H, 1); ch1Lanes(s); const [L, T] = s.players;
  put(L, 77.0, 0.05, -0.5); put(T, 76.0, 0.05, 0.5); adv(s, 2);
  hold(s, 'a', { x: 1 }, 30);
  assert.ok(L.x < 77.5, 'the cages block the breakwater');
  tap(s, 'b', { power: true });
  assert.equal(s.friend, 'gull', 'Tide acted first: the gull is free');
  assert.ok(wall(s, 'cages').open && compactFrame(s).friend === 'gull' && compactFrame(s).friendEvent.kind === 'freed');
  L.powerCd = 0; tap(s, 'a', { power: true });
  assert.equal(s.friend, 'gull', 'the choice is final');
  // Carried into Ch. 2: the gull pecks the jammed crack open once, no wind-up needed.
  for (let i = 0; i < 2; i++) { s.phase = 'chapterClear'; s.phaseTime = 0.01; adv(s, 2); if (s.chapter === 2) break; }
  assert.equal(s.chapter, 2); assert.equal(s.friend, 'gull');
  ch2Top(s); s.level.pads[0].done = true; s.level.pads[1].done = true; wall(s, 'clockWall').open = true; wall(s, 'tt1').open = true;
  put(L, 99, 5.65, -5.0); put(T, 97, 5.65, 0); adv(s, 2); L.powerCd = 0; tap(s, 'a', { power: true }); adv(s, 25);
  put(L, 100.8, 5.65, -5.0); hold(s, 'a', { x: 1 }, 40);
  assert.ok(L.x > 102.3 && s.friendUsed && s.friendEvent.kind === 'peck', 'the gull opens the crack');
}
{
  const s = createAdventure(H, 1); ch1Lanes(s); const [L] = s.players;
  put(L, 76.5, 0.05, -0.5); adv(s, 2); tap(s, 'a', { power: true });
  assert.equal(s.friend, 'turtle', 'Lumen acted first: the turtle is free');
  // Ch. 3: the turtle catches one fall during the glide, the second fall restarts.
  s.phase = 'chapterClear'; s.phaseTime = 0.01; adv(s, 2); s.phase = 'chapterClear'; s.phaseTime = 0.01; adv(s, 2);
  assert.equal(s.chapter, 3);
  put(L, -50, -3.2, 0); L.vy = -5; adv(s, 3);
  assert.ok(s.level.glide.fails === 0 && L.vy > 5 && s.friendEvent.kind === 'catch', 'the turtle bounces you back up');
  assert.equal(compactFrame(s).glideFails, 0);
  put(L, -50, -3.2, 0); L.vy = -5; adv(s, 3);
  assert.equal(s.level.glide.fails, 1, 'only once');
}

// ---------- Cutscenes: intro, between chapters, ending (TV draws them; the sim holds the clock) ----------
{
  const s = createAdventure(H, 1, 'coastal', { scenes: true }); const [L] = s.players;
  assert.equal(s.phase, 'cutscene'); assert.deepEqual(compactFrame(s).scene, { id: 'intro', t: 0, dur: 14 });
  const x0 = L.x;
  hold(s, 'a', { x: 1 }, 30);
  assert.ok(L.x === x0 && s.phase === 'cutscene', 'no movement during the intro');
  hold(s, 'a', {}, 2); tap(s, 'a', { jump: true });
  assert.equal(s.phase, 'cutscene', 'no skipping in the first second');
  adv(s, 40); tap(s, 'b', { power: true });
  assert.equal(s.phase, 'playing', 'a button press after 1 s skips');
  assert.equal(compactFrame(s).scene, null);
  // Chapter clear plays the 6 s bridge scene, then loads the next chapter.
  s.phase = 'chapterClear'; s.phaseTime = 0.01; adv(s, 2);
  assert.equal(snapshot(s).scene.id, 'ch1to2');
  adv(s, 60 * 6 + 5);
  assert.equal(s.chapter, 2); assert.equal(s.phase, 'playing', 'scene plays out on its own');
}
{
  const s = createAdventure(H, 3, 'coastal', { scenes: true }); skipToArena(s); const [L] = s.players; const b = s.level.boss;
  assert.equal(s.phase, 'playing', 'no intro when starting at Ch. 3');
  b.hp = 1; b.coreY = 5.0; b.state = 'sweep'; b.strikeTimer = 99; put(L, b.x, 4.5, b.z); adv(s, 1);
  assert.equal(s.scene?.id, 'ending'); assert.equal(s.phase, 'cutscene');
  adv(s, 60 * 10 + 5);
  assert.equal(s.phase, 'victory', 'ending scene, then victory');
}
{
  const s = createAdventure([], 1, 'coastal', { scenes: true, botSkip: true });
  adv(s, 80);
  assert.equal(s.phase, 'playing', 'bot-only clips can skip scenes');
  assert.equal(createAdventure(H, 1).phase, 'playing', 'scenes are off unless asked for');
}
console.log('coop-views: all tests passed');
