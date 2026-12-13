// Regression tests for the Lumen & Tide review fixes (2026-12-12):
// solo Ch. 2 softlock, stray BEAM deleting prisms, double jump skipping puzzles,
// accidental RECALL, and the boss needing Lumen to get close and aim.
import assert from 'node:assert/strict';
import { createAdventure, setInput, step, VARIANTS, skipToArena } from '../src/games/coop-sim.js';

const advance = (s, n, feed) => { for (let i = 0; i < n; i++) { feed?.(); step(s, 1 / 60); } };
const tap = (s, id, m) => { setInput(s, id, m); step(s); setInput(s, id, {}); step(s); };

// 1. Double jump can't reach the Ch. 1 bell tower or the Ch. 2 ice shelf from the ground.
for (const [ch, who, id, x, z, top] of [[1, 0, 'a', 9.5, -1.4, 3.95], [2, 1, 'b', 5.5, -1.8, 4.45]]) {
  for (const v of Object.keys(VARIANTS)) {
    const s = createAdventure([{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }], ch, v);
    const p = s.players[who];
    p.x = x; p.z = z; p.y = 0.05; advance(s, 10);
    let peak = 0, second = false;
    setInput(s, id, { jump: true }); advance(s, 2); setInput(s, id, {});
    for (let i = 0; i < 120; i++) {
      step(s); peak = Math.max(peak, p.y);
      if (!second && p.vy < 0.3) { second = true; tap(s, id, { jump: true }); }
    }
    assert.ok(peak < top, `Ch.${ch} ${v}: double jump peaks at ${peak.toFixed(2)}, below the ${top} shelf`);
  }
}

// 2. A stray BEAM elsewhere keeps both wall prisms.
{
  const s = createAdventure([{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }], 2);
  const L = s.players[0];
  L.x = 1.4; L.z = -1.4; L.y = 0.05; advance(s, 5);
  tap(s, 'a', { power: true }); advance(s, 30); tap(s, 'a', { power: true }); advance(s, 30);
  L.x = 12; L.y = 1.0; L.z = 0; advance(s, 30);
  tap(s, 'a', { power: true }); advance(s, 30); tap(s, 'a', { power: true });
  const pegs = s.nails.filter((n) => n.targetId?.startsWith('peg-')).length;
  assert.equal(pegs, 2, 'both prisms survive BEAMs fired away from the wall');
}

// 3. Solo Ch. 2: the computer Tide climbs the prisms and breaks the ice in every style.
for (const v of Object.keys(VARIANTS)) {
  const s = createAdventure([{ id: 'a', name: 'Solo' }], 2, v);
  const L = s.players[0];
  L.x = 1.4; L.z = -1.4; L.y = 0.05; advance(s, 10, () => setInput(s, 'a', {}));
  tap(s, 'a', { power: true }); advance(s, 20, () => setInput(s, 'a', {}));
  tap(s, 'a', { power: true });
  advance(s, 60 * 20, () => setInput(s, 'a', {}));
  assert.equal(s.level.crates[0].broken, true, `solo ${v}: bot Tide reaches and breaks the ice`);
}

// 4. A quick RECALL tap does nothing; a hold recalls, but never the prism Tide stands on.
{
  const s = createAdventure([{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }], 2);
  const L = s.players[0], T = s.players[1];
  L.x = 1.4; L.z = -1.4; L.y = 0.05; T.x = -6; T.z = 1; T.y = 0.05; advance(s, 10);
  tap(s, 'a', { power: true }); advance(s, 20); tap(s, 'a', { power: true }); advance(s, 20);
  tap(s, 'a', { alt: true });
  assert.equal(s.nails.length, 2, 'tapping ALT while still does not recall prisms');
  const peg = s.nails.find((n) => n.targetId === 'peg-0');
  T.x = peg.x; T.z = peg.z; T.y = peg.y + 0.3; T.vy = 0; advance(s, 20);
  assert.ok(T.grounded && Math.abs(T.y - peg.y) < 0.05, 'Tide stands on the low prism');
  advance(s, 45, () => setInput(s, 'a', { alt: true }));
  setInput(s, 'a', {}); step(s);
  assert.deepEqual(s.nails.map((n) => n.targetId), ['peg-0'], 'holding ALT recalls only the prism Tide is not on');
}

// 5. Boss: BEAM from spawn does nothing; Lumen must get close and face the shield.
{
  const s = createAdventure([{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }], 3);
  const L = s.players[0], b = s.level.boss;
  skipToArena(s);
  advance(s, 5);
  tap(s, 'a', { power: true });
  assert.equal(b.state, 'sweep', 'BEAM from spawn is out of range');
  L.x = b.latchX - 2.5; L.z = b.latchZ + 2.5; L.y = 0.05; L.vx = L.vz = 0; L.facing = Math.atan2(-1, -1); L.powerCd = 0; // facing away
  tap(s, 'a', { power: true });
  assert.equal(b.state, 'sweep', 'BEAM facing away misses');
  L.x = b.latchX - 2.5; L.z = b.latchZ + 2.5; L.vx = L.vz = 0; L.facing = Math.atan2(-1, 1); L.powerCd = 0;
  tap(s, 'a', { power: true });
  assert.equal(b.state, 'jammed', 'close, aimed BEAM blinds the shield');
}

// 6. Two computer players still finish every chapter in every style.
for (const v of Object.keys(VARIANTS)) for (const ch of [1, 2, 3]) {
  const s = createAdventure([], ch, v);
  let t = 0;
  while (s.phase === 'playing' && t < 60 * 120) { step(s, 1 / 60); t++; }
  assert.notEqual(s.phase, 'playing', `bots finish ${v} chapter ${ch}`);
}

console.log('PASS Lumen & Tide fixes: no puzzle skips, prisms stay, solo Ch. 2 finishes, safe recall, aimed boss beam');
