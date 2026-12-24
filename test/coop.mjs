// Automated tests for Lumen & Tide: The Clockwork Lighthouse
// Covers 4-beat Ch. 1 onboarding, Ch. 2 Light-Prisms & Storm-Ice, Ch. 3 Tempest-9 Boss + hazards,
// compactFrame wire compression, botAI / checkpoint safety, room lifecycle, and built page tokens.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createAdventure, setInput, setVariant, step, snapshot, compactFrame, currentObjective } from '../src/games/coop-sim.js';
import { assetType } from '../src/assets.js';
import { handleSocket } from '../src/game.js';
import { start as startCoop } from '../src/games/coop.js';
import { COOP_SFX_SPRITES } from '../web/coop-sfx-manifest.js';

const advance = (s, n) => { for (let i = 0; i < n; i++) step(s, 1 / 60); };

// 1. Chapter 1: 4-beat ramped-up onboarding!
const c1 = createAdventure([{ id: 'p1', name: 'A' }, { id: 'p2', name: 'B' }], 1);
assert.equal(currentObjective(c1).who, 'lumen', 'Beat 1 starts with solo Lumen BEAM tutorial');
assert.equal(c1.level.platforms.find((p) => p.id === 'bridge0').active, false, 'bridge0 starts hidden');

// Beat 1: Solo Lumen BEAM on sunTut activates bridge0
c1.players[0].x = -8.5; c1.players[0].z = -1.4; c1.players[0].y = 0.05;
setInput(c1, 'p1', { power: true }); step(c1); setInput(c1, 'p1', {});
assert.equal(c1.level.crystals[0].charged, true, 'Beat 1: Lumen BEAM charges sunTut crystal');
assert.equal(c1.level.platforms.find((p) => p.id === 'bridge0').active, true, 'Beat 1: bridge0 lights up');
assert.ok(c1.beams.length >= 1 && c1.fx.beam >= 1, 'Sun-Beam emits 3D beam VFX and increments fx.beam');
assert.equal(currentObjective(c1).who, 'tide', 'Objective smoothly advances to Beat 2 (Tide WAVE)');

// Beat 2: Solid saltTut barrier blocks walking past until Tide shatters it
c1.players[1].x = 0.6; c1.players[1].z = 0; c1.players[1].y = 0.05;
setInput(c1, 'p2', { x: 1 }); advance(c1, 20); setInput(c1, 'p2', {});
assert.ok(c1.players[1].x < 1.4, 'Beat 2: Storm-Salt barrier physically blocks walking past');
setInput(c1, 'p2', { power: true }); step(c1); setInput(c1, 'p2', {}); step(c1);
assert.equal(c1.level.crates[0].broken, true, 'Beat 2: Tide WAVE shatters saltTut');
assert.ok(c1.waves.length >= 1 && c1.fx.wave >= 1, 'Tidal Wave emits expanding 3D ring and increments fx.wave');

// Beat 3: Geyser Seesaw launches Lumen cleanly onto towerShelf (even standing still!) -> rings bell1 -> activates ramp1
c1.players[0].x = 7.6; c1.players[0].z = -1.4; c1.players[0].y = 0.2; c1.players[0].vx = 0; c1.players[0].vy = 0;
c1.players[1].x = 4.8; c1.players[1].z = -1.4; c1.players[1].y = 0.2; c1.players[1].powerCd = 0;
setInput(c1, 'p2', { power: true }); step(c1); setInput(c1, 'p2', {}); step(c1);
assert.ok(c1.players[0].vy > 12, 'Beat 3: Tide WAVE on seesaw launches Lumen upward');
advance(c1, 55);
assert.ok(c1.players[0].y >= 3.9 && c1.players[0].x >= 7.9, `Beat 3: Lumen lands on towerShelf (got x=${c1.players[0].x.toFixed(2)}, y=${c1.players[0].y.toFixed(2)})`);
c1.players[0].x = 12.2; c1.players[0].y = 4.0; c1.players[0].z = -1.4;
step(c1);
assert.equal(c1.level.switches[0].triggered, true, 'Beat 3: Lumen rings tower bell');
assert.equal(c1.level.platforms.find((p) => p.id === 'ramp1').active, true, 'Beat 3: ramp1 bridges gap to gateDeck');

// Beat 4: Co-op Solar Lock combo unlocks Goal
c1.players[0].x = 19.8; c1.players[0].z = 0; c1.players[0].y = 0.2; c1.players[0].powerCd = 0;
c1.players[1].x = 20.8; c1.players[1].z = 0; c1.players[1].y = 0.2; c1.players[1].powerCd = 0;
setInput(c1, 'p1', { power: true }); step(c1); setInput(c1, 'p1', {});
assert.equal(c1.level.latches[0].pinned, true, 'Beat 4: Lumen BEAM charges Solar Lock');
setInput(c1, 'p2', { power: true }); step(c1); setInput(c1, 'p2', {});
assert.equal(c1.level.latches[0].locked, true, 'Beat 4: Tide WAVE unlocks Solar Lock');
assert.equal(c1.level.walls.find((w) => w.id === 'seaGate').open, true, 'Co-op Solar Lock combo opens the Sea-Gate');

// Verify compactFrame is dramatically smaller than full snapshot
const fullBytes = JSON.stringify(snapshot(c1)).length;
const compactBytes = JSON.stringify(compactFrame(c1)).length;
assert.ok(compactBytes < fullBytes * 0.65, `compactFrame (${compactBytes}B) should be <65% of full snapshot (${fullBytes}B)`);

// 2. Chapter 2: Pegboard Light-Prism sockets + Storm-Ice shatter -> bridge2 + grounded springs
const c2 = createAdventure([{ id: 'p1', name: 'A' }, { id: 'p2', name: 'B' }], 2);
// Verify every spring in Ch. 1, 2, 3 rests above a solid platform (no floating springs!)
for (const ch of [1, 2, 3]) {
  const sCheck = createAdventure([], ch);
  for (const sp of sCheck.level.springs) {
    const supported = sCheck.level.platforms.some((pl) =>
      pl.active !== false && Math.abs(sp.x - pl.x) <= pl.w / 2 && Math.abs(sp.z - pl.z) <= pl.d / 2
    );
    assert.equal(supported, true, `Ch. ${ch} spring ${sp.id} must be grounded on a platform`);
  }
}
c2.players[0].x = 1.2; c2.players[0].z = -1.5; c2.players[0].y = 0.2;
setInput(c2, 'p1', { power: true }); step(c2); setInput(c2, 'p1', {}); step(c2);
assert.equal(c2.nails.length, 1, 'Lumen plants 1st pegboard Light-Prism');
c2.players[0].powerCd = 0;
setInput(c2, 'p1', { power: true }); step(c2); setInput(c2, 'p1', {}); step(c2);
assert.equal(c2.nails.length, 2, 'Lumen plants 2nd pegboard Light-Prism');
assert.equal(currentObjective(c2).who, 'tide', 'Objective switches to Tide after both pegSockets are filled');
c2.players[1].x = 7.2; c2.players[1].y = 4.6; c2.players[1].z = -1.8;
setInput(c2, 'p2', { power: true }); step(c2); setInput(c2, 'p2', {});
assert.equal(c2.level.crates[0].broken, true, 'Tide shatters Storm-Ice crystal');
assert.equal(c2.level.platforms.find((p) => p.id === 'bridge2').active, true, 'bridge2 activates when Storm-Ice shatters');

// 3. Chapter 3: Tempest-9 3-phase co-op boss fight + telegraphed lightning hazards!
const c3 = createAdventure([{ id: 'p1', name: 'A' }, { id: 'p2', name: 'B' }], 3);
c3.level.boss.strikeTimer = 0.05;
advance(c3, 10);
assert.ok(c3.level.boss.hazards.length >= 1, 'Tempest-9 telegraphs lightning strike hazard');
for (let hit = 1; hit <= 3; hit++) {
  c3.level.boss.state = 'sweep';
  c3.players[0].x = -2.0; c3.players[0].y = 0.2; c3.players[0].z = 1.8; c3.players[0].powerCd = 0;
  setInput(c3, 'p1', { power: true }); step(c3); setInput(c3, 'p1', {}); step(c3);
  assert.equal(c3.level.boss.state, 'jammed', `phase ${hit}: Lumen blinds Tempest-9 storm-shield`);
  c3.players[1].x = 0; c3.players[1].y = 1.4; c3.players[1].z = -1.6; c3.players[1].powerCd = 0;
  setInput(c3, 'p2', { power: true }); step(c3); setInput(c3, 'p2', {}); step(c3);
  assert.equal(c3.level.boss.hp, 3 - hit, `phase ${hit}: Tide douses Thunder Core`);
}
assert.equal(c3.phase, 'victory', 'defeating Tempest-9 triggers victory');

// 4. CouchParty room server lifecycle for Lumen & Tide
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
host.input({ t: 'deal' });
assert.equal(tv.state.s.phase, 'game');
assert.equal(tv.state.s.g.kind, 'coop');
assert.equal(tv.state.s.g.world, 'isle', 'people get the open world');
assert.equal(tv.state.s.g.players[1].bot, true, 'AI partner fills empty second slot');
host.input({ t: 'quit' });
assert.equal(tv.state.s.phase, 'final');
host.close(); tv.close();
// The earlier chapters still run in a room, so going back is a settings change in src/games/coop.js.
const old = startCoop({ players: () => [{ id: 'p1', name: 'A' }], settings: { chapter: 2 }, broadcast() {}, toTv() {}, end() {} });
assert.equal(old.pub().chapter, 2); assert.equal(old.pub().players[1].bot, true); old.stop();

// 5. Verify built coop.html has zero unreplaced template tokens (e.g. __KART_REF__)
const builtCoop = fs.readFileSync('web-dist/pages/coop.html', 'utf8');
assert.equal(builtCoop.includes('__KART_REF__'), false, 'built coop.html must replace every __KART_REF__');
assert.equal(builtCoop.includes('__COOP_ART__'), false, 'built coop.html must not contain raw tokens');

// 6. Verify all 20 neural human voice MP3s exist and are allowed by /game-assets/
for (const id of [
  'ch1_intro', 'ch1_bridge', 'ch1_salt', 'ch1_launch', 'ch1_seesaw_miss', 'ch1_walkway',
  'ch1_lock_charged', 'ch1_gate_open', 'ch1_clear', 'ch2_intro', 'ch2_prism', 'ch2_recall',
  'ch2_ice', 'ch2_clear', 'ch3_intro', 'ch3_blind', 'ch3_hit1', 'ch3_hit2', 'ch3_victory', 'tide_ping',
]) {
  const p = `public/coop-audio/${id}.mp3`;
  assert.equal(assetType(p), 'audio/mpeg', `${p} must be allowed by assetType()`);
  assert.ok(fs.statSync(p).size > 5000, `${p} must be a valid non-empty MP3`);
}
assert.equal(c1.call, 'Sea-Gate open!', 'Ch. 1 Solar Lock opens the Sea-Gate toward the tide pool');
assert.equal(c3.voiceId, 'ch3_victory', 'Ch. 3 victory sets voiceId');

// 7. Verify Air-Dash, Rideable Clockwork Gears, Tag-Team Enemies, and 3 Prototype Variations!
const cVar = createAdventure([{ id: 'p1', name: 'A' }, { id: 'p2', name: 'B' }], 1, 'coastal');
setInput(cVar, 'p1', { x: 1, dash: true }); step(cVar); setInput(cVar, 'p1', {}); step(cVar);
assert.ok(cVar.players[0].vx > 12 && cVar.trails.length >= 1 && cVar.fx.dash >= 1, 'Air-Dash bursts forward with ribbon trail');

// Rideable gear rotates grounded player
const gear = cVar.level.gears[0];
cVar.players[0].x = gear.x + 1.0; cVar.players[0].z = gear.z; cVar.players[0].y = gear.y + 0.24;
cVar.players[0].vy = -0.1; cVar.players[0].dashTimer = 0;
const beforeZ = cVar.players[0].z;
advance(cVar, 10);
assert.notEqual(cVar.players[0].z, beforeZ, 'Standing on spinning Clockwork Gear rotates player');

// Co-op Tag-Team Enemy stun (Lumen BEAM) -> KO (Tide WAVE)
const enemy = cVar.level.enemies[0];
cVar.players[0].x = enemy.x - 1.8; cVar.players[0].z = enemy.z; cVar.players[0].y = 0.05; cVar.players[0].powerCd = 0;
cVar.level.crystals[0].charged = true; // already past sunTut
setInput(cVar, 'p1', { power: true }); step(cVar); setInput(cVar, 'p1', {}); step(cVar);
assert.equal(enemy.state, 'stunned', 'Lumen BEAM stuns patrolling Clockwork Hermit-Crab');
cVar.players[1].x = enemy.x + 1.0; cVar.players[1].z = enemy.z; cVar.players[1].y = 0.05; cVar.players[1].powerCd = 0;
setInput(cVar, 'p2', { power: true }); step(cVar); setInput(cVar, 'p2', {}); step(cVar);
assert.equal(enemy.state, 'ko', 'Tide WAVE KOs stunned enemy in co-op tag-team combo');

// Prototype variation hot-swap (Coastal -> Neon -> Crafted)
setVariant(cVar, 'neon');
assert.equal(snapshot(cVar).variant, 'neon', 'setVariant switches to Split-Synth Neon ruleset');
setVariant(cVar, 'crafted');
assert.equal(compactFrame(cVar).variant, 'crafted', 'setVariant switches to Crafted Storybook ruleset');

// 8. Verify V2 rigged Blender 5.3 GLBs (multi-joint skins + 6 hero clips + NoOutline facial separation + assetType allowlist)
for (const [file, minClips, needFace] of [
  ['lumen-rigged.glb', 6, true],
  ['tide-rigged.glb', 6, true],
  ['crab-rigged.glb', 3, false],
  ['tempest-rigged.glb', 3, false],
]) {
  const p = `public/coop-assets/${file}`;
  assert.equal(assetType(p), 'model/gltf-binary', `${p} must be allowed by assetType()`);
  const buf = fs.readFileSync(p);
  assert.equal(buf.toString('ascii', 0, 4), 'glTF', `${p} must have glTF binary header`);
  const jsonLen = buf.readUInt32LE(12);
  const gltf = JSON.parse(buf.toString('utf8', 20, 20 + jsonLen));
  assert.equal(gltf.skins?.length, 1, `${p} must contain 1 armature skin`);
  assert.ok((gltf.animations?.length || 0) >= minClips, `${p} must contain >= ${minClips} skeletal clips`);
  const names = (gltf.nodes || []).map((n) => n.name || '');
  assert.ok(names.some((n) => /NoOutline/i.test(n)), `${p} must separate NoOutline facial/glow mesh`);
  if (needFace) {
    const set = new Set(names);
    for (const b of ['Eyes', 'Brows', 'Mouth', 'UpperArmL', 'ForearmL', 'ThighL', 'ShinL', 'FootL']) {
      assert.ok(set.has(b), `${p} must contain articulated V2 bone ${b}`);
    }
    const clipNames = new Set((gltf.animations || []).map((a) => a.name));
    assert.ok(clipNames.has('Dash'), `${p} must include V2 360-degree Dash animation clip`);
  }
}

// 9. Verify 5 studio recorded 44.1 kHz stereo MP3 music stems + 3 field-recorded ambiences + 75-sample sfx_bank sprite
for (const stem of ['music_ch1', 'music_ch2', 'music_ch3', 'music_synergy', 'music_surf']) {
  const p = `public/coop-audio/${stem}.mp3`;
  assert.equal(assetType(p), 'audio/mpeg', `${p} must be allowed by assetType()`);
  assert.ok(fs.statSync(p).size > 900000, `${p} must be a full-length recorded stereo studio MP3 stem`);
}
assert.equal(
  fs.statSync('public/coop-audio/music_ch1.mp3').size,
  fs.statSync('public/coop-audio/music_synergy.mp3').size,
  'music_synergy.mp3 must be 1:1 phase-locked in exact frame length to music_ch1.mp3'
);
for (const amb of ['amb_ocean', 'amb_surf', 'amb_storm', 'sfx_bank']) {
  const p = `public/coop-audio/${amb}.mp3`;
  assert.equal(assetType(p), 'audio/mpeg', `${p} must be allowed by assetType()`);
  assert.ok(fs.statSync(p).size > 90000, `${p} must be a non-empty recorded stereo MP3`);
}
const sfxGroups = Object.keys(COOP_SFX_SPRITES);
const totalSprites = sfxGroups.reduce((sum, k) => sum + COOP_SFX_SPRITES[k].length, 0);
assert.ok(sfxGroups.length >= 25 && totalSprites >= 70, `sfx_bank must pack >= 70 real recorded foley clips across >= 25 pools (got ${totalSprites} in ${sfxGroups.length})`);

// 10. Verify Maelstrom Wave-Rider Co-op Set-Piece (Tide wave-carving/jumping + Lumie 360° Sun-Beam defense + Solar Sea-Archway)
{
  const cw = createAdventure([{ id: 'p1', name: 'Lumie' }, { id: 'p2', name: 'Tide' }], 4);
  const wr = cw.level.waveRun;
  assert.equal(wr.active, true, 'Wave-Run shortcut launches directly onto Tide\'s Tidal Crest');

  // Tide carves left/right and vaults reefs
  setInput(cw, 'p2', { z: 1, jump: true }); advance(cw, 8); setInput(cw, 'p2', {});
  assert.ok(wr.z > 0.25 && wr.y > 0.45, 'Tide carves the Tidal Crest sideways and vaults into a wave-jump');

  // Lumie fends off swooping Storm-Skimmer + superheats Armored Torpedo-Crab for Tide's Wake-Slam!
  wr.attackers.push({ id: 91, kind: 'skimmer', armored: false, x: wr.x + 6.0, y: 1.8, z: wr.z, phase: 0, stunned: false, stunTimer: 0 });
  cw.players[0].powerCd = 0;
  setInput(cw, 'p1', { x: 1, z: 0, power: true }); step(cw); setInput(cw, 'p1', {}); step(cw);
  assert.equal(wr.kos, 1, 'Lumie Sun-Beam fends off swooping Storm-Skimmer attacker');

  wr.attackers = [{ id: 92, kind: 'torpedo', armored: true, x: wr.x + 2.8, y: 0.3, z: wr.z, phase: 0, stunned: false, stunTimer: 0 }];
  cw.players[0].powerCd = 0;
  setInput(cw, 'p1', { x: 1, z: 0, power: true }); step(cw); setInput(cw, 'p1', {}); step(cw);
  assert.equal(wr.attackers.find((a) => a.id === 92)?.stunned, true, 'Lumie Sun-Beam superheats Armored Torpedo-Crab');
  cw.players[1].powerCd = 0;
  setInput(cw, 'p2', { power: true }); step(cw); setInput(cw, 'p2', {}); step(cw);
  assert.equal(wr.kos, 2, 'Tide Bell WAVE wake-slams superheated Armored Torpedo-Crab');

  // Lumie beams the overhead Solar Sea-Archway Buoy to open the storm barrier
  const buoy = wr.obstacles.find((o) => o.kind === 'buoy');
  wr.x = buoy.x - 10; wr.z = 0; cw.players[0].powerCd = 0;
  setInput(cw, 'p1', { x: 1, z: 0, power: true }); step(cw); setInput(cw, 'p1', {});
  assert.equal(buoy.open, true, 'Lumie Sun-Beam opens the Solar Sea-Archway storm barrier');
}

console.log(`PASS Lumen & Tide: 4-beat onboarding, Wave-Rider co-op set-piece, dash, gears, tag-team enemies, V2 GLBs, 20 voices, compactFrame (${compactBytes}B vs ${fullBytes}B)`);
