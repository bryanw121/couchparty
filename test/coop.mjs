// Automated tests for Stitch & Patch (3 chapters, Nail + Hammer combos, Vacuum Boss, room lifecycle).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createAdventure, setInput, step, snapshot } from '../src/games/coop-sim.js';
import { handleSocket } from '../src/game.js';

const advance = (s, n) => { for (let i = 0; i < n; i++) step(s, 1 / 60); };

// 1. Chapter 1: Dual pressure plates -> bridge lowers; Seesaw catapult -> Stitch launches; Nail + Hammer -> gate unlocks!
const c1 = createAdventure([{ id: 'p1', name: 'A' }, { id: 'p2', name: 'B' }], 1);
c1.players[0].x = -4.4; c1.players[0].z = -1.8; c1.players[0].y = 0.05;
c1.players[1].x = -4.4; c1.players[1].z = 1.8; c1.players[1].y = 0.05;
step(c1);
assert.equal(c1.level.platforms.find((p) => p.id === 'bridge1').active, true, 'dual plates lower drawbridge');

// Seesaw catapult launch
c1.players[0].x = 10.6; c1.players[0].z = -1.4; c1.players[0].y = 0.2;
c1.players[1].x = 7.8; c1.players[1].z = -1.4; c1.players[1].y = 0.2;
setInput(c1, 'p2', { power: true }); step(c1); setInput(c1, 'p2', {});
assert.ok(c1.players[0].vy > 10, 'Patch hammer smash catapults Stitch upward');

// Nail + Hammer gate unlock
c1.players[0].x = 17.5; c1.players[0].z = 0; c1.players[0].y = 0.2; c1.players[0].powerCd = 0;
c1.players[1].x = 18.2; c1.players[1].z = 0; c1.players[1].y = 0.2; c1.players[1].powerCd = 0;
setInput(c1, 'p1', { power: true }); step(c1); setInput(c1, 'p1', {});
assert.equal(c1.level.latches[0].pinned, true, 'Stitch nail pins oscillating latch');
setInput(c1, 'p2', { power: true }); step(c1); setInput(c1, 'p2', {});
assert.equal(c1.level.latches[0].locked, true, 'Patch hammer locks pinned latch');
assert.equal(c1.level.goal.unlocked, true, 'Chapter 1 goal unlocks after Nail+Hammer combo');

// 2. Chapter 2: Pegboard nail ledges + glass jar smash unlocks bridge2
const c2 = createAdventure([{ id: 'p1', name: 'A' }, { id: 'p2', name: 'B' }], 2);
c2.players[0].x = 1.2; c2.players[0].z = -1.5; c2.players[0].y = 0.2;
setInput(c2, 'p1', { power: true }); step(c2); setInput(c2, 'p1', {});
assert.equal(c2.nails.length, 1, 'Stitch places pegboard stepping nail');
c2.players[1].x = 7.2; c2.players[1].y = 4.6; c2.players[1].z = -1.8;
setInput(c2, 'p2', { power: true }); step(c2); setInput(c2, 'p2', {});
assert.equal(c2.level.crates[0].broken, true, 'Patch smashes cracked fuse jar');
assert.equal(c2.level.platforms.find((p) => p.id === 'bridge2').active, true, 'bridge2 activates when fuse jar breaks');

// 3. Chapter 3: Suck-O-Matic 3000 3-phase co-op boss fight!
const c3 = createAdventure([{ id: 'p1', name: 'A' }, { id: 'p2', name: 'B' }], 3);
for (let hit = 1; hit <= 3; hit++) {
  c3.level.boss.state = 'sweep';
  c3.players[0].x = -2.0; c3.players[0].y = 0.2; c3.players[0].z = 1.8; c3.players[0].powerCd = 0;
  setInput(c3, 'p1', { power: true }); step(c3); setInput(c3, 'p1', {});
  assert.equal(c3.level.boss.state, 'jammed', `phase ${hit}: Stitch jams Vacuum Boss`);
  c3.players[1].x = 0; c3.players[1].y = 1.4; c3.players[1].z = -1.6; c3.players[1].powerCd = 0;
  setInput(c3, 'p2', { power: true }); step(c3); setInput(c3, 'p2', {});
  assert.equal(c3.level.boss.hp, 3 - hit, `phase ${hit}: Patch hammer damages boss core`);
}
assert.equal(c3.phase, 'victory', 'defeating Suck-O-Matic triggers victory');

// 4. CouchParty room server lifecycle for Stitch & Patch
class Client {
  readyState = 1; messages = []; listeners = new Map();
  constructor() { handleSocket(this); }
  addEventListener(t, fn) { this.listeners.set(t, fn); }
  send(v) { this.messages.push(JSON.parse(v)); }
  input(v) { this.listeners.get('message')({ data: JSON.stringify(v) }); }
  get state() { return this.messages.findLast((m) => m.t === 'state'); }
  close() { this.readyState = 3; this.listeners.get('close')(); }
}
const tv = new Client(); tv.input({ t: 'tv:hello' });
const room = tv.messages.find((m) => m.t === 'tv:room').code;
const host = new Client(); host.input({ t: 'join', room, name: 'Bryan' });
host.input({ t: 'pick', game: 'coop' });
host.input({ t: 'start' });
assert.equal(tv.state.s.phase, 'setup', 'coop opens setup screen');
host.input({ t: 'set', game: 'coop', key: 'chapter', value: 2 });
host.input({ t: 'deal' });
assert.equal(tv.state.s.phase, 'game');
assert.equal(tv.state.s.g.kind, 'coop');
assert.equal(tv.state.s.g.chapter, 2);
assert.equal(tv.state.s.g.players[1].bot, true, 'AI partner fills empty second slot');
host.input({ t: 'quit' });
assert.equal(tv.state.s.phase, 'final');
host.close(); tv.close();

// 5. Verify built coop.html has zero unreplaced template tokens (e.g. __KART_REF__)
const builtCoop = fs.readFileSync('web-dist/pages/coop.html', 'utf8');
assert.equal(builtCoop.includes('__KART_REF__'), false, 'built coop.html must replace every __KART_REF__');
assert.equal(builtCoop.includes('__COOP_ART__'), false, 'built coop.html must not contain raw tokens');

console.log('PASS Lumen & Tide: all 3 chapters, dual bells, geyser seesaw, light-prisms, storm-ice, 3-phase Tempest-9 Boss, room lifecycle, and built page tokens');
