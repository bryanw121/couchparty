// Humor layer: funny co-op moments show up as gag events without touching gameplay.
import assert from 'node:assert/strict';
import { createAdventure, setInput, step, snapshot, compactFrame } from '../src/games/coop-sim.js';

const advance = (s, n) => { for (let i = 0; i < n; i++) step(s, 1 / 60); };
const tap = (s, id, m) => { setInput(s, id, m); step(s); setInput(s, id, {}); step(s); };
const fresh = () => { const s = createAdventure([{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }], 1); advance(s, 30); return s; };
const has = (s, type) => s.gags.filter((g) => g.type === type);
const start = (s) => s.level.platforms.find((p) => p.id === 'start');

// 1. Walking off into the sea: a splash where they fell, then the normal respawn.
{
  const s = fresh(); const L = s.players[0];
  L.x = -10; L.z = 6.0; L.y = -1; L.vy = -5; advance(s, 60);
  const sp = has(s, 'splash');
  assert.equal(sp.length, 1, 'one splash');
  assert.equal(sp[0].who, 0);
  assert.ok(sp[0].z > 4, 'splash is where Lumen fell, not at the checkpoint');
}

// 2. Landing on your partner's head: the existing spring bounce now also reports a bonk.
{
  const s = fresh(); const [L, T] = s.players;
  T.x = L.x; T.z = L.z; T.y = L.y + 1.6; T.vy = -4; T.grounded = false; advance(s, 20);
  const b = has(s, 'bonk');
  assert.ok(b.length >= 1, 'bonk fired');
  assert.equal(b[0].who, 1); assert.equal(b[0].on, 0);
}

// 3. Friendly fire: BEAM through Tide = zap; WAVE on Lumen = soak; both rate limited.
{
  const s = fresh(); const [L, T] = s.players; const st = start(s);
  L.x = st.x - 1.5; L.z = 0; T.x = st.x - 0.5; T.z = 0; L.facing = 0; advance(s, 10);
  tap(s, 'a', { power: true }); advance(s, 5);
  assert.equal(has(s, 'zap').length, 1, 'zap fired');
  advance(s, 30); tap(s, 'a', { power: true }); advance(s, 5);
  assert.equal(has(s, 'zap').length, 1, 'no second zap within the cooldown');
  T.x = L.x + 0.8; advance(s, 5);
  tap(s, 'b', { power: true }); advance(s, 5);
  assert.equal(has(s, 'soak').length, 1, 'soak fired');
}

// 4. High fives: ALT next to each other in time = hi5; alone = offer then hang.
{
  const s = fresh(); const [L, T] = s.players; const st = start(s);
  L.x = st.x - 0.6; T.x = st.x + 0.6; L.z = T.z = 0; advance(s, 20);
  tap(s, 'b', { alt: true }); advance(s, 20); tap(s, 'a', { alt: true }); advance(s, 5);
  assert.equal(has(s, 'offer').length, 1, 'Tide offered');
  assert.equal(has(s, 'hi5').length, 1, 'slap');
  advance(s, 200);
  assert.equal(has(s, 'hang').length, 0, 'no hang after a slap');
  tap(s, 'b', { alt: true }); advance(s, 170);
  assert.equal(has(s, 'hang').length, 1, 'left hanging');
  // far apart: no offer
  const before = s.gags.length; T.x = L.x + 5; advance(s, 10); tap(s, 'b', { alt: true }); advance(s, 5);
  assert.equal(s.gags.filter((g) => g.type === 'offer').length, has(s, 'offer').length);
  assert.ok(!s.gags.slice(before).some((g) => g.type === 'offer'), 'no offer when far apart');
}

// 5. Events ride along on the wire and age out.
{
  const s = fresh(); const L = s.players[0];
  L.x = -10; L.z = 6; L.y = -1; L.vy = -5; advance(s, 60);
  assert.ok(snapshot(s).gags.some((g) => g.type === 'splash'));
  assert.ok(compactFrame(s).gags.some((g) => g.type === 'splash'));
  advance(s, 60 * 4);
  assert.equal(compactFrame(s).gags.length, 0, 'events expire');
}
console.log('coop gags ok');
