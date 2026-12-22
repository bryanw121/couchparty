// Deterministic 60 Hz co-op simulation for Lumen & Tide: The Clockwork Lighthouse.
// Features an intuitive, ramped-up onboarding flow (inspired by It Takes Two / Split Fiction),
// 3 handcrafted chapters, telegraphed 3-phase Tempest-9 boss, and compact wire snapshots.

import { updateGags, gag, gagsOut } from './coop-gags.js';
import { makeIsle, stanceSpeed, specialMove, openMove, tapBeam, tapWave, stepCombos, isleObjective, isleBot, combosOut } from './coop-combos.js';
export const GRAVITY = 24;
export const MOVE_SPEED = 6.6;
export const JUMP_SPEED = 10.4;
export const SPRING_SPEED = 14.8;
export const DASH_SPEED = 15.8;
// Second jump is weaker than the first so a double jump can't skip the seesaw / prism puzzles.
export const DOUBLE_JUMP_SPEED = 7.0;
export const RECALL_HOLD = 0.6; // seconds Lumen must hold ALT (standing still) to recall prisms
export const BOSS_BEAM_RANGE = 5.5;
const CP_MARGIN = 1.2; // respawn at least this far in from a ledge
export const BOSS_BEAM_ARC = 0.9; // radians either side of Lumen's facing
export const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, -1, 1) : 0);

export const VARIANTS = {
  coastal: { id: 'coastal', name: 'Coastal Diorama', speedMul: 1.0, gravMul: 1.0, springMul: 1.0 },
  neon: { id: 'neon', name: 'Split-Synth Neon', speedMul: 1.15, gravMul: 0.90, springMul: 1.05 },
  crafted: { id: 'crafted', name: 'Crafted Storybook', speedMul: 1.04, gravMul: 0.96, springMul: 1.14 },
};

export function cleanInput(m = {}) {
  let x = num(m.x), z = num(m.z);
  const len = Math.hypot(x, z);
  if (len > 1) { x /= len; z /= len; }
  return { x, z, jump: m.jump === true, power: m.power === true, alt: m.alt === true, dash: m.dash === true };
}

export const CHAPTER_INFO = {
  1: {
    title: 'Ch. 1 · Awakening at the Pier',
    intro: "The Starlight Beacon shattered! Let's test our powers — I'll aim my Sun-Beam at that golden crystal!",
    speaker: 'lumen',
    voiceId: 'ch1_intro',
  },
  2: {
    title: 'Ch. 2 · The Crystal Spiral',
    intro: "Tempest-9 froze the spiral stairs! Plant Light-Prisms in those glowing wall sockets, Lumen!",
    speaker: 'tide',
    voiceId: 'ch2_intro',
  },
  3: {
    title: 'Ch. 3 · The Storm Crown (Tempest-9)',
    intro: "THE SKY BELONGS TO THE STORM! You tiny sparks will never relight this tower!",
    speaker: 'boss',
    voiceId: 'ch3_intro',
  },
  4: { title: 'Lantern Isle', intro: '', speaker: 'lumen', voiceId: null },
};

function makeChapter(chapter) {
  if (chapter === 4) return makeIsle();
  if (chapter === 1) {
    // Ramped-up 4-beat onboarding chapter:
    // Beat 1: Jump onto the pier -> Lumen discovers BEAM on a solo Solar Crystal (raises Bridge 1)
    // Beat 2: Tide discovers WAVE on a solo Storm-Salt Crystal (clears path to Geyser Seesaw)
    // Beat 3: First co-op combo — Lumen stands on Seesaw tip, Tide rings WAVE to launch Lumen to Bell-Tower
    // Beat 4: Co-op Solar Sea-Gate — Lumen BEAM charges the lock, Tide WAVE rings it open -> Goal!
    return {
      spawn: [{ x: -11.5, y: 0.6, z: -1.3 }, { x: -11.5, y: 0.6, z: 1.3 }],
      checkpoint: { x: -11.5, y: 0.6, z: 0 },
      platforms: [
        { id: 'start', x: -10.0, y: -0.5, z: 0, w: 6.4, h: 1.0, d: 7.4, kind: 'wood' },
        { id: 'bridge0', x: -3.8, y: -0.21, z: 0, w: 6.2, h: 0.42, d: 4.4, kind: 'light', active: false },
        { id: 'mid', x: 5.2, y: -0.5, z: 0, w: 12.2, h: 1.0, d: 7.6, kind: 'wood' },
        { id: 'towerShelf', x: 10.8, y: 3.6, z: -1.4, w: 5.8, h: 0.7, d: 4.4, kind: 'stone' },
        { id: 'ramp1', x: 14.0, y: -0.21, z: 0, w: 5.8, h: 0.42, d: 4.4, kind: 'light', active: false },
        { id: 'gateDeck', x: 23.0, y: -0.5, z: 0, w: 12.5, h: 1.0, d: 7.6, kind: 'wood' },
        // Tide Lift: crates float up out of the tide pool for a few seconds after a WAVE at a pump.
        { id: 'float1', x: 30.8, y: -0.21, z: 0, w: 1.8, h: 0.42, d: 3.0, kind: 'float', active: false },
        { id: 'float2', x: 33.4, y: -0.21, z: 0, w: 1.8, h: 0.42, d: 3.0, kind: 'float', active: false },
        { id: 'float3', x: 36.0, y: -0.21, z: 0, w: 1.8, h: 0.42, d: 3.0, kind: 'float', active: false },
        { id: 'float4', x: 38.6, y: -0.21, z: 0, w: 1.8, h: 0.42, d: 3.0, kind: 'float', active: false },
        { id: 'float5', x: 41.2, y: -0.21, z: 0, w: 1.8, h: 0.42, d: 3.0, kind: 'float', active: false },
        { id: 'farPier', x: 45.25, y: -0.5, z: 0, w: 4.0, h: 1.0, d: 7.6, kind: 'wood' },
        // Split Pier: two lanes split by a tall railing. North lane (z < 0) is Lumen's, south lane is Tide's.
        { id: 'laneDeck', x: 56.0, y: -0.5, z: 0, w: 17.5, h: 1.0, d: 7.6, kind: 'wood' },
        { id: 'exitDeck', x: 69.4, y: -0.5, z: 0, w: 9.3, h: 1.0, d: 7.6, kind: 'wood' },
        // Storm wave chase: a narrow breakwater run seen from the side. Tide raises water bumps over the gaps.
        { id: 'run1', x: 80.025, y: -0.5, z: 0, w: 11.95, h: 1.0, d: 2.6, kind: 'stone' },
        { id: 'bump1', x: 94.0, y: -0.21, z: 0, w: 6.0, h: 0.42, d: 2.6, kind: 'bump', active: false, timer: 0, gap: [86.0, 102.0] },
        { id: 'run2', x: 108.5, y: -0.5, z: 0, w: 13.0, h: 1.0, d: 2.6, kind: 'stone' },
        { id: 'bump2', x: 123.0, y: -0.21, z: 0, w: 6.0, h: 0.42, d: 2.6, kind: 'bump', active: false, timer: 0, gap: [115.0, 131.0] },
        { id: 'run3', x: 137.5, y: -0.5, z: 0, w: 13.0, h: 1.0, d: 2.6, kind: 'stone' },
      ],
      pool: { x: 36.25, z: 0, w: 14.0, d: 7.6, y: -0.6 },
      liftTimer: 0,
      liftTime: 4.5,
      pumps: [
        { id: 'pumpA', x: 28.3, y: 0, z: 2.8 },
        { id: 'pumpB', x: 44.2, y: 0, z: 2.8 },
      ],
      // Solid walls. only: role that may walk through. breakBy: role whose power removes it.
      walls: [
        { id: 'seaGate', x: 27.7, y: 0, z: 0, w: 0.6, h: 8, d: 7.6, kind: 'gate', open: false },
        { id: 'divider', x: 56.0, y: 0, z: 0, w: 17.5, h: 8, d: 0.4, kind: 'rail' },
        { id: 'sunEntry', x: 47.6, y: 0, z: -2.0, w: 0.4, h: 8, d: 3.6, kind: 'sunGate', only: 'stitch' },
        { id: 'tideEntry', x: 47.6, y: 0, z: 2.0, w: 0.4, h: 8, d: 3.6, kind: 'tideGate', only: 'patch' },
        { id: 'ice1', x: 50.0, y: 0, z: -2.0, w: 0.6, h: 8, d: 3.6, kind: 'ice', breakBy: 'patch', open: false },
        { id: 'dark1', x: 54.0, y: 0, z: 2.0, w: 0.6, h: 8, d: 3.6, kind: 'dark', breakBy: 'stitch', open: false },
        { id: 'ice2', x: 58.0, y: 0, z: -2.0, w: 0.6, h: 8, d: 3.6, kind: 'ice', breakBy: 'patch', open: false },
        { id: 'dark2', x: 62.0, y: 0, z: 2.0, w: 0.6, h: 8, d: 3.6, kind: 'dark', breakBy: 'stitch', open: false },
        { id: 'chaseGate', x: 74.3, y: 0, z: 0, w: 0.5, h: 8, d: 7.6, kind: 'gate', open: false },
        // Two cages block the breakwater: Lumen's BEAM frees the turtle, Tide's WAVE frees the gull. Whoever acts first chooses.
        { id: 'cages', x: 78.0, y: 0, z: 0, w: 1.2, h: 6, d: 2.6, kind: 'cages', open: false },
        { id: 'rock1', x: 83.0, y: 0, z: 0, w: 1.1, h: 6, d: 2.6, kind: 'rock', breakBy: 'stitch', open: false },
        { id: 'rock2', x: 107.0, y: 0, z: 0, w: 1.1, h: 6, d: 2.6, kind: 'rock', breakBy: 'stitch', open: false },
        { id: 'rock3', x: 112.0, y: 0, z: 0, w: 1.1, h: 6, d: 2.6, kind: 'rock', breakBy: 'stitch', open: false },
        { id: 'rock4', x: 135.0, y: 0, z: 0, w: 1.1, h: 6, d: 2.6, kind: 'rock', breakBy: 'stitch', open: false },
      ],
      goalNeeds: ['ice1', 'dark1', 'ice2', 'dark2'],
      goalOpens: 'chaseGate',
      cages: [{ id: 'turtle', x: 78.0, z: -0.6, by: 'stitch' }, { id: 'gull', x: 78.0, z: 0.6, by: 'patch' }],
      noCheckpoint: [[29.0, 44.0], [47.0, 65.0], [73.0, 150.0]],
      // Camera sections: the TV switches rig when both heroes are past x0.
      views: [{ id: 'side', x0: 74.6, lane0: 74.05, dir: 0 }],
      // The storm wave starts once someone steps onto the breakwater and rolls right at `speed`.
      chase: { trigger: 75.6, startWave: 68.0, speed: 4.6, waveX: 68.0, active: false, done: false, caught: 0,
        restarts: [{ x: 76.5, wave: 66.0 }, { x: 104.0, wave: 93.5 }, { x: 133.0, wave: 122.5 }], endX: 139.0 },
      // Solo Lumen Beam tutorial crystal!
      crystals: [
        { id: 'sunTut', x: -7.2, y: 1.35, z: -1.4, r: 1.2, charged: false, opens: 'bridge0', label: 'LUMEN: TAP BEAM' },
      ],
      plates: [],
      seesaws: [
        { id: 's1', x: 6.2, y: 0.25, z: -1.4, w: 4.8, tilt: 0, cooldown: 0 },
      ],
      switches: [
        { id: 'bell1', x: 12.2, y: 4.2, z: -1.4, r: 1.2, triggered: false, opens: 'ramp1', label: 'RING TOWER BELL' },
      ],
      latches: [
        { id: 'gate1', x: 20.4, y: 1.65, z: 0, r: 1.3, pinned: false, locked: false, phase: 0, opens: 'seaGate' },
      ],
      springs: [
        { id: 'sp1', x: 10.2, y: 0.1, z: 2.2, r: 1.0, power: 13.4 },
      ],
      // Solo Tide Wave tutorial Storm-Salt barrier right after Bridge 0!
      crates: [
        { id: 'saltTut', x: 1.4, y: 0.85, z: 0.0, r: 1.35, broken: false, opens: null, label: 'TIDE: TAP WAVE' },
      ],
      gears: [
        { id: 'g1a', x: -3.8, y: -0.35, z: -3.4, r: 1.85, speed: 0.85, angle: 0 },
        { id: 'g1b', x: 14.0, y: -0.35, z: -3.4, r: 1.95, speed: -0.95, angle: 0.8 },
      ],
      motes: [
        { id: 'm1', x: -5.2, y: 1.1, z: 0, taken: false },
        { id: 'm2', x: -2.4, y: 1.1, z: 0, taken: false },
        { id: 'm3', x: 8.8, y: 3.8, z: -1.4, taken: false },
        { id: 'm4', x: 14.0, y: 1.3, z: 0, taken: false },
      ],
      enemies: [
        { id: 'crab1', x: 3.6, y: 0.0, z: 2.2, minX: 2.3, maxX: 5.0, vx: 1.65, facing: 0, state: 'patrol', timer: 0, shield: 'lumen' },
        { id: 'crab1b', x: 23.2, y: 0.0, z: 2.2, minX: 21.8, maxX: 24.8, vx: -1.8, facing: Math.PI, state: 'patrol', timer: 0, shield: 'tide' },
      ],
      pegSockets: [],
      pegWall: null,
      goal: { x: 141.0, y: 0.2, z: 0, r: 1.8, unlocked: false },
      boss: null,
    };
  }
  if (chapter === 2) {
    return {
      spawn: [{ x: -8.0, y: 0.6, z: -1.2 }, { x: -8.0, y: 0.6, z: 1.2 }],
      checkpoint: { x: -8.0, y: 0.6, z: 0 },
      platforms: [
        { id: 'start', x: -6.5, y: -0.5, z: 0, w: 6.8, h: 1.0, d: 7.2, kind: 'wood' },
        { id: 'pegBase', x: 1.2, y: -0.5, z: 0, w: 8.8, h: 1.0, d: 7.2, kind: 'wood' },
        { id: 'jarShelf', x: 6.4, y: 4.1, z: -1.8, w: 6.4, h: 0.7, d: 3.8, kind: 'stone' },
        { id: 'springIsle', x: 12.2, y: 0.2, z: 0, w: 6.0, h: 0.8, d: 6.4, kind: 'metal' },
        { id: 'bridge2', x: 18.2, y: 0.39, z: 0, w: 6.2, h: 0.42, d: 4.2, kind: 'light', active: false },
        { id: 'liftDeck', x: 25.0, y: 0.1, z: 0, w: 8.0, h: 1.0, d: 7.2, kind: 'wood' },
        // Mirror Turn room, then the dark Lantern Stairs up to the beacon.
        { id: 'mirrorDeck', x: 35.5, y: 0.1, z: 0, w: 13.0, h: 1.0, d: 8.4, kind: 'stone' },
        { id: 'darkBase', x: 44.2, y: 0.1, z: 0, w: 4.4, h: 1.0, d: 6.0, kind: 'stone' },
        { id: 's1', x: 48.0, y: 1.4, z: 0, w: 1.8, h: 0.4, d: 2.4, kind: 'dark', dark: true, lit: false, active: false },
        { id: 's2', x: 50.5, y: 2.4, z: 0, w: 1.8, h: 0.4, d: 2.4, kind: 'dark', dark: true, lit: false, active: false },
        { id: 's3', x: 53.0, y: 3.4, z: 0, w: 1.8, h: 0.4, d: 2.4, kind: 'dark', dark: true, lit: false, active: false },
        { id: 's4', x: 55.5, y: 4.4, z: 0, w: 1.8, h: 0.4, d: 2.4, kind: 'dark', dark: true, lit: false, active: false },
        { id: 'beaconTop', x: 61.5, y: 5.1, z: 0, w: 9.0, h: 1.0, d: 6.0, kind: 'stone' },
        // The Clockworks: tiny Lumen runs across the cogs inside the clock while they're wound; big Tide stays outside.
        { id: 'hallOut', x: 68.25, y: 5.1, z: 0, w: 4.5, h: 1.0, d: 8.0, kind: 'metal' },
        { id: 'cog1', x: 72.42, y: 5.3, z: 0, w: 3.84, h: 0.6, d: 2.4, kind: 'cog', active: false },
        { id: 'cog2', x: 76.25, y: 5.3, z: 0, w: 3.84, h: 0.6, d: 2.4, kind: 'cog', active: false },
        { id: 'cog3', x: 80.08, y: 5.3, z: 0, w: 3.84, h: 0.6, d: 2.4, kind: 'cog', active: false },
        { id: 'clockBridge', x: 76.25, y: 5.39, z: 0, w: 11.5, h: 0.42, d: 3.6, kind: 'light', active: false },
        { id: 'hallIn', x: 84.0, y: 5.1, z: 0, w: 4.0, h: 1.0, d: 8.0, kind: 'metal' },
        // Gear maze, seen from straight above.
        { id: 'mazeFloor', x: 98.0, y: 5.1, z: 0, w: 24.0, h: 1.0, d: 14.0, kind: 'metal' },
      ],
      // Section by section: camera rig + what BEAM and WAVE do there.
      views: [
        { id: 'tiny', x0: 66.5, dir: 0, powers: { stitch: 'shrink', patch: 'windup' } },
        { id: 'top', x0: 88.0, dir: 0 },
      ],
      cps: [{ x: 67.5, y: 6.1, z: 0 }, { x: 84.5, y: 6.1, z: 0 }, { x: 89.0, y: 6.1, z: 0 }, { x: 96.0, y: 6.1, z: 0 }, { x: 104.0, y: 6.1, z: 0 }],
      // Tide's WAVE winds a key: cogs turn and jammed cracks open for windTime seconds.
      keys: [{ id: 'key1', x: 68.5, y: 5.6, z: 3.0 }, { id: 'key2', x: 99.5, y: 5.6, z: -5.5 }],
      windTimer: 0, windTime: 5.0,
      // Anyone standing on a pad opens what it names (walls of kind 'turn' swing open).
      pads: [
        { id: 'pad1', x: 84.0, y: 5.6, z: 0, r: 1.0, done: false, opens: ['clockWall', 'clockBridge'] },
        { id: 'pad2', x: 96.5, y: 5.6, z: -4.5, r: 1.0, done: false, opens: ['tt1'] },
        { id: 'pad3', x: 104.5, y: 5.6, z: 4.0, r: 1.0, done: false, opens: ['tt2'] },
      ],
      walls: [
        { id: 'relayGate', x: 29.4, y: 0.6, z: 0, w: 0.6, h: 8, d: 8.4, kind: 'gate', open: false },
        { id: 'mirrorExit', x: 41.7, y: 0.6, z: 0, w: 0.6, h: 8, d: 8.4, kind: 'gate', open: false },
        // hole: [z0, z1] a tiny hero can slip through; jam: the hole only opens while the gears are wound.
        { id: 'clockWall', x: 70.5, y: 5.6, z: 0, w: 0.5, h: 8, d: 8.0, kind: 'clock', open: false, hole: [-0.8, 0.8] },
        { id: 'wA1', x: 94.0, y: 5.6, z: -4.25, w: 0.5, h: 8, d: 5.5, kind: 'maze', hole: [-5.5, -4.5] },
        { id: 'wA2', x: 94.0, y: 5.6, z: 4.25, w: 0.5, h: 8, d: 5.5, kind: 'maze' },
        { id: 'tt1', x: 94.0, y: 5.6, z: 0, w: 0.5, h: 8, d: 3.0, kind: 'turn', open: false },
        { id: 'wB1', x: 102.0, y: 5.6, z: -2.25, w: 0.5, h: 8, d: 9.5, kind: 'maze', hole: [-5.5, -4.5], jam: true },
        { id: 'wB2', x: 102.0, y: 5.6, z: 6.25, w: 0.5, h: 8, d: 1.5, kind: 'maze' },
        { id: 'tt2', x: 102.0, y: 5.6, z: 4.0, w: 0.5, h: 8, d: 3.0, kind: 'turn', open: false },
      ],
      // Lumen BEAMs from the sun-pad; mirrors bend it. o: 0 = '/', 1 = '\\'. Tide's WAVE flips the nearest mirror.
      mirrorRig: {
        padX: 30.6, padZ: 0, y: 1.6,
        mirrors: [
          { id: 'mA', x: 33.0, z: 0, o: 1 },
          { id: 'mB', x: 33.0, z: -3.0, o: 1 },
          { id: 'mC', x: 33.0, z: 3.0, o: 1 },
        ],
        lock: { x: 39.5, z: -3.0, lit: false, opens: 'mirrorExit' },
        storm: { x: 39.5, z: 3.0, tripped: false, spawns: 'stormCrab' },
      },
      lanternRadius: 4.8,
      bells: [
        { id: 'bell1', x: 50.5, y: 3.4, z: -1.0, rung: false, lights: ['s1', 's2'] },
        { id: 'bell2', x: 55.5, y: 5.4, z: -1.0, rung: false, lights: ['s3', 's4'] },
      ],
      goalNeeds: ['bell2'],
      crystals: [],
      plates: [],
      seesaws: [],
      switches: [],
      latches: [
        { id: 'relay2', x: 23.0, y: 1.85, z: -1.2, r: 1.3, pinned: false, locked: false, phase: 0, opens: 'relayGate' },
      ],
      springs: [
        { id: 'sp2a', x: 4.8, y: 0.1, z: 1.5, r: 1.1, power: 13.4 },
      ],
      crates: [
        { id: 'fuseJar', x: 7.4, y: 4.95, z: -1.8, r: 1.2, broken: false, opens: 'bridge2', label: 'TIDE: SHATTER ICE' },
      ],
      gears: [
        { id: 'g2a', x: 7.5, y: 0.25, z: 1.5, r: 1.9, speed: 0.95, angle: 0 },
        { id: 'g2b', x: 18.2, y: 0.25, z: -3.2, r: 1.85, speed: -1.05, angle: 1.1 },
      ],
      motes: [
        { id: 'm2a', x: 0.6, y: 2.6, z: -2.5, taken: false },
        { id: 'm2b', x: 2.7, y: 4.0, z: -2.5, taken: false },
        { id: 'm2c', x: 7.5, y: 2.8, z: 1.5, taken: false },
        { id: 'm2d', x: 18.2, y: 1.6, z: 0, taken: false },
      ],
      enemies: [
        { id: 'crab2a', x: 2.2, y: 0.0, z: 1.8, minX: -0.8, maxX: 3.6, vx: 1.75, facing: 0, state: 'patrol', timer: 0, shield: 'lumen' },
        { id: 'crab2b', x: 12.2, y: 0.6, z: -1.6, minX: 10.4, maxX: 14.0, vx: -1.85, facing: Math.PI, state: 'patrol', timer: 0, shield: 'tide' },
        // Wakes up if the mirror beam hits the storm crystal.
        { id: 'stormCrab', x: 37.0, y: 0.6, z: 1.6, minX: 34.6, maxX: 40.4, vx: 2.1, facing: 0, state: 'hidden', timer: 0, shield: 'lumen' },
      ],
      pegSockets: [
        { x: 0.6, y: 1.85, z: -2.65 },
        { x: 2.7, y: 3.25, z: -2.65 },
      ],
      pegWall: { xMin: -2.0, xMax: 5.2, yMin: 0.8, yMax: 4.4, z: -3.2 },
      goal: { x: 107.5, y: 5.8, z: 0, r: 1.8, unlocked: false },
      boss: null,
    };
  }
  // Chapter 3: Showdown with Tempest-9 (telegraphed lightning strikes + patrol minions + 2-step co-op takedown!)
  return {
    // Start on the sea cliff, glide through the storm to Tempest-9's arena.
    spawn: [{ x: -81.0, y: 8.65, z: -1.0 }, { x: -82.6, y: 8.65, z: 1.0 }],
    checkpoint: { x: -81.8, y: 8.65, z: 0 },
    platforms: [
      { id: 'cliff', x: -83.0, y: 8.1, z: 0, w: 10.0, h: 1.0, d: 6.0, kind: 'stone' },
      { id: 'arena', x: 0, y: -0.5, z: 0.5, w: 22.4, h: 1.0, d: 12.8, kind: 'stone' },
    ],
    views: [
      { id: 'chase', x0: -1000, dir: 0, powers: { stitch: 'kite', patch: 'gust' } },
      { id: 'orbit', x0: -11.0, dir: 0, powers: { stitch: 'beam', patch: 'wave' } },
    ],
    // Storm clouds knock gliders down; Tide's GUST blows away the ones just ahead.
    clouds: [
      { id: 'cl1', x: -62.0, y: 6.0, z: 0.0, w: 3.0, h: 3.0, d: 3.4, gone: false },
      { id: 'cl2', x: -45.0, y: 4.5, z: -1.4, w: 3.0, h: 3.0, d: 3.4, gone: false },
      { id: 'cl3', x: -30.0, y: 3.5, z: 1.4, w: 3.0, h: 3.0, d: 3.4, gone: false },
    ],
    gusts: [], // { x, y, z, r, ttl } updraft columns
    glide: { edge: -78.0, landX: -11.2, fails: 0 },
    keys: [{ id: 'bossKey', x: 0, y: 0.0, z: 4.6 }],
    windTimer: 0, windTime: 5.0,
    crystals: [],
    plates: [],
    seesaws: [],
    switches: [],
    latches: [],
    springs: [
      { id: 'spBossL', x: -4.4, y: 0.1, z: 0.6, r: 1.1, power: 14.0 },
      { id: 'spBossR', x: 4.4, y: 0.1, z: 0.6, r: 1.1, power: 14.0 },
    ],
    crates: [],
    gears: [
      { id: 'g3L', x: -8.6, y: -0.1, z: -2.0, r: 2.1, speed: 1.35, angle: 0 },
      { id: 'g3R', x: 8.6, y: -0.1, z: -2.0, r: 2.1, speed: -1.35, angle: 0.5 },
    ],
    motes: [
      { id: 'm3a', x: -4.4, y: 3.2, z: 0.6, taken: false },
      { id: 'm3b', x: 4.4, y: 3.2, z: 0.6, taken: false },
    ],
    enemies: [
      { id: 'crab3L', x: -6.2, y: 0.0, z: 3.2, minX: -8.2, maxX: -3.2, vx: 1.9, facing: 0, state: 'patrol', timer: 0, shield: 'lumen' },
      { id: 'crab3R', x: 6.2, y: 0.0, z: 3.2, minX: 3.2, maxX: 8.2, vx: -1.9, facing: Math.PI, state: 'patrol', timer: 0, shield: 'tide' },
    ],
    pegSockets: [],
    pegWall: null,
    goal: { x: 0, y: 0.2, z: -3.8, r: 2.0, unlocked: false },
    boss: {
      x: 0, y: 0, z: -2.6,
      hp: 3, maxHp: 3,
      awake: false, // wakes once both heroes land in the arena
      // One phase per chapter: what BEAM / WAVE do while the boss has this much hp left.
      phasePowers: { 3: { stitch: 'beam', patch: 'wave' }, 2: { stitch: 'shrink', patch: 'windup' }, 1: { stitch: 'kite', patch: 'gust' } },
      angle: 0,
      state: 'sweep', // sweep | jammed | hurt | defeated
      stateTimer: 0,
      suctionActive: true,
      latchX: 0, latchY: 1.25, latchZ: -0.7,
      coreY: 2.35,
      strikeTimer: 3.6,
      strikeCount: 0,
      big: null, // Save Your Partner: { target, x, z, r, ttl } big charged strike on one hero
      hazards: [], // { x, z, r, ttl, struck }
    },
  };
}

// opts.scenes: play the wordless cutscenes (the room turns them on; tests leave them off).
// opts.botSkip: bot-only runs skip each scene after a moment.
export function createAdventure(humans = [], startChapter = 1, startVariant = 'coastal', opts = {}) {
  const ch = [1, 2, 3, 4].includes(Number(startChapter)) ? Number(startChapter) : 1;
  const variant = VARIANTS[startVariant] ? startVariant : 'coastal';
  const level = makeChapter(ch);
  const players = [0, 1].map((i) => ({
    id: humans[i]?.id || (i === 0 ? 'bot-lumen' : 'bot-tide'),
    name: humans[i]?.name || (i === 0 ? 'Lumen' : 'Tide'),
    role: i === 0 ? 'stitch' : 'patch',
    color: i === 0 ? '#F5B841' : '#2CC4D6',
    bot: !humans[i],
    x: level.spawn[i].x, y: level.spawn[i].y, z: level.spawn[i].z,
    vx: 0, vy: 0, vz: 0,
    facing: 0,
    grounded: false, coyote: 0, jumpBuf: 0, canDoubleJump: true,
    powerCd: 0, powerAnim: 0,
    dashCd: 0, dashTimer: 0, dashAnim: 0, dashDx: 1, dashDz: 0, recallHold: 0,
    stun: 0, bubble: 0, lantern: false, lanternHold: 0,
    input: cleanInput(), prev: cleanInput(), lastInput: -100,
    stats: { nails: 0, smashes: 0, combos: 0, falls: 0 },
  }));
  const info = CHAPTER_INFO[ch];
  const s = {
    kind: 'coop',
    variant,
    phase: 'playing', // playing | chapterClear | cutscene | victory
    scenesOn: !!opts.scenes, botSkip: !!opts.botSkip, scene: null, sceneNext: null,
    view: 'diorama', viewAt: 0, viewDir: 0, // camera section for the TV
    friend: null, friendUsed: false, friendEvent: null, // Ch. 1 rescue choice, kept for the whole run
    paused: false,
    time: 0,
    phaseTime: 0,
    chapter: ch,
    chapterTitle: info.title,
    story: info.intro,
    speaker: info.speaker,
    voiceId: info.voiceId,
    event: 1,
    call: info.title,
    synergy: false,
    level,
    players,
    nails: [], // Light-Prisms planted by Lumen
    nextNailId: 1,
    beams: [], // { x0, y0, z0, x1, y1, z1, ttl }
    waves: [], // { x, y, z, r, maxR, ttl }
    trails: [], // { x, y, z, color, ttl }
    pings: [],
    sparks: [],
    fx: { beam: 0, wave: 0, spring: 0, dash: 0, mote: 0, ko: 0 },
  };
  if (s.scenesOn && ch === 1) startScene(s, 'intro', 'play');
  return s;
}

// ---------- Cutscenes (drawn by the TV; the sim just holds the clock) ----------
export const SCENES = { intro: 14, ch1to2: 6, ch2to3: 6, ending: 10 };
function startScene(s, id, next) {
  s.phase = 'cutscene';
  s.scene = { id, t: 0, dur: SCENES[id] };
  s.sceneNext = next; // 'play' | 'victory' | { load: chapter }
  for (const p of s.players) p.sceneReady = false;
}
function endScene(s) {
  const next = s.sceneNext;
  s.scene = null; s.sceneNext = null;
  for (const p of s.players) { p.prev = { ...p.input }; p.jumpBuf = 0; }
  if (next && next.load) loadChapter(s, next.load);
  else if (next === 'victory') { s.phase = 'victory'; s.phaseTime = 0; }
  else s.phase = 'playing';
}
function stepScene(s, dt) {
  const sc = s.scene;
  sc.t += dt;
  let skip = false;
  for (const p of s.players) {
    const i = p.input || {};
    const down = !!(i.jump || i.power || i.dash || i.alt);
    if (p.bot) { if (s.botSkip && sc.t > 1.2 && s.players.every((q) => q.bot)) skip = true; continue; }
    if (!down) p.sceneReady = true; // a button held from before the scene doesn't count
    else if (p.sceneReady && sc.t > 1.0) skip = true;
  }
  if (skip || sc.t >= sc.dur) endScene(s);
}

export function setVariant(s, variant) {
  if (VARIANTS[variant]) {
    s.variant = variant;
    s.event++;
  }
}

function say(s, call, story, speaker = 'lumen', voiceId = null) {
  s.event++;
  s.call = call;
  if (story) s.story = story;
  s.speaker = speaker;
  s.voiceId = voiceId;
}

function loadChapter(s, ch) {
  const level = makeChapter(ch);
  s.chapter = ch;
  s.level = level;
  s.nails = []; s.beams = []; s.waves = []; s.trails = []; s.pings = []; s.sparks = [];
  s.phase = 'playing';
  s.phaseTime = 0;
  s.view = 'diorama'; s.viewAt = Math.round((s.time || 0) * 100) / 100; s.viewDir = 0;
  const info = CHAPTER_INFO[ch];
  s.chapterTitle = info.title;
  say(s, info.title, info.intro, info.speaker, info.voiceId);
  for (let i = 0; i < 2; i++) {
    const p = s.players[i];
    p.x = level.spawn[i].x; p.y = level.spawn[i].y; p.z = level.spawn[i].z;
    p.vx = p.vy = p.vz = 0; p.grounded = false; p.powerAnim = 0; p.dashTimer = 0; p.dashAnim = 0;
    p.stun = 0; p.bubble = 0; p.lantern = false; p.lanternHold = 0; p.botClimb = null; p.tiny = false; p.kite = false; p.tow = false;
  }
}

export function setInput(s, id, m) {
  if (s.paused) return;
  const p = s.players.find((q) => q.id === id);
  if (!p || p.bot) return;
  if (m?.reset === true) {
    p.input = cleanInput(); p.prev = cleanInput(); p.vx = p.vz = 0; p.jumpBuf = 0; p.lastInput = s.time;
    return;
  }
  const next = cleanInput(m);
  if (next.jump && !p.input.jump) p.jumpBuf = 0.14;
  p.input = next;
  p.lastInput = s.time;
}

// Compute the active world-space objective beacon so players ALWAYS see where to go & what to press!
export function currentObjective(s) {
  const l = s.level;
  if (s.phase === 'victory' || s.phase === 'cutscene') return null;
  if (l.lenses) return isleObjective(s);
  if (s.chapter === 1) {
    const sun = l.crystals[0];
    if (sun && !sun.charged) return { x: sun.x, y: sun.y + 1.0, z: sun.z, who: 'lumen', action: 'BEAM', label: '1. LUMEN: TAP BEAM' };
    const salt = l.crates[0];
    if (salt && !salt.broken) return { x: salt.x, y: salt.y + 1.2, z: salt.z, who: 'tide', action: 'WAVE', label: '2. TIDE: TAP WAVE' };
    if (!l.switches[0].triggered) {
      const lumenUp = s.players[0].y > 3.0;
      if (lumenUp) return { x: l.switches[0].x, y: l.switches[0].y + 1.1, z: l.switches[0].z, who: 'lumen', action: 'TOUCH', label: 'LUMEN: RING TOWER BELL' };
      const sw = l.seesaws[0];
      const lumenOnTip = Math.abs(s.players[0].x - (sw.x + 1.4)) < 2.2;
      return lumenOnTip
        ? { x: sw.x - 1.4, y: sw.y + 1.0, z: sw.z, who: 'tide', action: 'WAVE', label: 'TIDE: TAP WAVE TO LAUNCH!' }
        : { x: sw.x + 1.4, y: sw.y + 1.0, z: sw.z, who: 'lumen', action: 'STAND', label: 'LUMEN: STAND ON SEESAW' };
    }
    const g = l.latches[0];
    if (!g.pinned) return { x: g.x, y: g.y + 1.2, z: g.z, who: 'lumen', action: 'BEAM', label: 'LUMEN: BEAM THE LOCK' };
    if (!g.locked) return { x: g.x, y: g.y + 1.2, z: g.z, who: 'tide', action: 'WAVE', label: 'TIDE: WAVE THE LOCK!' };
    const p0 = s.players[0], p1 = s.players[1];
    if (Math.min(p0.x, p1.x) < 43.3) {
      if (l.liftTimer > 0) return { x: 45.25, y: 1.4, z: 0, who: 'both', action: 'GO', label: 'CRATES UP — CROSS NOW!' };
      const pump = p1.x > 43.3 ? l.pumps[1] : l.pumps[0];
      return { x: pump.x, y: 1.6, z: pump.z, who: 'tide', action: 'WAVE', label: 'TIDE: WAVE THE PUMP WHEN LUMEN IS READY' };
    }
    const next = l.walls.find((w) => w.breakBy && !w.open);
    if (next) return { x: next.x, y: 2.2, z: next.z, who: next.breakBy === 'patch' ? 'tide' : 'lumen', action: next.breakBy === 'patch' ? 'WAVE' : 'BEAM', label: next.breakBy === 'patch' ? "TIDE: SMASH LUMEN'S ICE" : "LUMEN: BURN TIDE'S DARK DOOR" };
    const cages = l.walls.find((w) => w.kind === 'cages' && !w.open);
    if (l.chase?.active && cages) return { x: cages.x, y: 2.4, z: 0, who: 'both', action: 'CHOOSE', label: 'FREE ONE: LUMEN BEAM = TURTLE · TIDE WAVE = GULL' };
    const rock = l.walls.find((w) => w.kind === 'rock' && !w.open && w.x > Math.min(p0.x, p1.x) - 1);
    const gap = l.platforms.find((pl) => pl.kind === 'bump' && pl.gap[1] > Math.min(p0.x, p1.x));
    if (l.chase?.active && gap && (!rock || gap.gap[0] < rock.x) && !gap.active) return { x: gap.x, y: 1.2, z: 0, who: 'tide', action: 'WAVE', label: 'TIDE: WAVE A WATER BUMP' };
    if (l.chase?.active && rock) return { x: rock.x, y: 2.4, z: 0, who: 'lumen', action: 'BEAM', label: 'LUMEN: BEAM THE ROCK' };
    return { x: l.goal.x, y: l.goal.y + 2.2, z: l.goal.z, who: 'both', action: 'GO', label: l.chase?.active ? 'RUN!' : 'BOTH: ENTER PORTAL' };
  }
  if (s.chapter === 2) {
    const jar = l.crates[0];
    if (jar && !jar.broken) {
      const pegCount = s.nails.filter((n) => n.targetId?.startsWith('peg-')).length;
      if (pegCount < 2) {
        const sock = l.pegSockets[pegCount] || l.pegSockets[0];
        return { x: sock.x, y: sock.y + 0.9, z: sock.z, who: 'lumen', action: 'BEAM', label: `LUMEN: BEAM SOCKET (${pegCount + 1}/2)` };
      }
      return { x: jar.x, y: jar.y + 1.2, z: jar.z, who: 'tide', action: 'WAVE', label: 'TIDE: CLIMB PRISMS & WAVE ICE!' };
    }
    const relay = l.latches[0];
    if (!relay.pinned) return { x: relay.x, y: relay.y + 1.2, z: relay.z, who: 'lumen', action: 'BEAM', label: 'LUMEN: BEAM THE RELAY' };
    if (!relay.locked) return { x: relay.x, y: relay.y + 1.2, z: relay.z, who: 'tide', action: 'WAVE', label: 'TIDE: WAVE THE RELAY!' };
    const rig = l.mirrorRig;
    if (rig && !rig.lock.lit) {
      const solved = traceMirrorBeam(rig).hit === 'lock';
      return solved
        ? { x: rig.padX, y: 1.8, z: rig.padZ, who: 'lumen', action: 'BEAM', label: 'LUMEN: BEAM FROM THE SUN-PAD' }
        : { x: 33.0, y: 2.6, z: 0, who: 'tide', action: 'WAVE', label: 'TIDE: TURN MIRRORS TO AIM THE BEAM' };
    }
    const bell = (l.bells || []).find((b) => !b.rung);
    if (bell) return { x: bell.x, y: bell.y + 0.8, z: bell.z, who: 'both', action: 'HOLD', label: 'LUMEN: HOLD BEAM FOR LIGHT · TIDE: CLIMB & RING' };
    const pads = l.pads || [];
    const L = s.players.find((q) => q.role === 'stitch');
    const wound = (l.windTimer || 0) > 0;
    if (pads.length && Math.max(...s.players.map((q) => q.x)) > 62) {
      const nextPad = pads.find((q) => !q.done);
      if (nextPad) {
        const key = nextPad.id === 'pad2' ? null : nextPad.id === 'pad1' ? l.keys[0] : l.keys[1];
        if (nextPad.id !== 'pad1' || L.x > 66) {
          if (!L.tiny) return { x: L.x, y: L.y + 2.0, z: L.z, who: 'lumen', action: 'BEAM', label: 'LUMEN: SHRINK' };
          if (key && !wound) return { x: key.x, y: key.y + 1.4, z: key.z, who: 'tide', action: 'WAVE', label: 'TIDE: WIND THE KEY' };
          return { x: nextPad.x, y: nextPad.y + 1.2, z: nextPad.z, who: 'lumen', action: 'GO', label: 'LUMEN: STAND ON THE PAD' };
        }
      }
    }
    return { x: l.goal.x, y: l.goal.y + 2.2, z: l.goal.z, who: 'both', action: 'GO', label: pads.length ? 'BOTH: REACH THE CLOCK HEART' : 'BOTH: REACH THE BEACON' };
  }
  const b = l.boss;
  if (b && b.state !== 'defeated') {
    if (b.big) {
      const t = s.players[b.big.target];
      return { x: t.x, y: t.y + 2.0, z: t.z, who: 'both', action: 'SAVE', label: t.role === 'stitch' ? 'SAVE LUMEN: TIDE BUBBLE OR LUMEN BEAM!' : 'SAVE TIDE: LUMEN BEAM OR TIDE BUBBLE!' };
    }
    if (b.state === 'jammed') return { x: b.x, y: b.coreY + 1.2, z: b.z, who: 'tide', action: 'WAVE', label: 'TIDE: JUMP & WAVE THE CORE!' };
    if (b.state === 'hurt') return { x: b.x, y: b.coreY + 1.2, z: b.z, who: 'both', action: 'WAIT', label: 'TEMPEST-9 STUNNED — GET READY!' };
    return { x: b.latchX, y: b.latchY + 1.1, z: b.latchZ, who: 'lumen', action: 'BEAM', label: 'LUMEN: BEAM STORM-SHIELD!' };
  }
  return null;
}

// ---------- Co-op puzzle helpers ----------
const wallSolidFor = (w, p, level) => !w.open && w.only !== p.role
  && !(w.hole && p.tiny && p.z > w.hole[0] && p.z < w.hole[1] && (!w.jam || (level?.windTimer || 0) > 0));
// Distance from a point to a wall's footprint (x/z), 0 when inside it.
function wallDist(w, x, z) {
  const dx = Math.max(0, Math.abs(x - w.x) - w.w / 2), dz = Math.max(0, Math.abs(z - w.z) - w.d / 2);
  return Math.hypot(dx, dz);
}
function openWall(s, id) {
  const w = (s.level.walls || []).find((q) => q.id === id);
  if (w) w.open = true;
  return w;
}
function goalCheck(s) {
  const l = s.level;
  if (!l.goalNeeds || l.goal.unlocked) return;
  const done = (id) => (l.walls || []).find((w) => w.id === id)?.open || (l.bells || []).find((b) => b.id === id)?.rung;
  if (l.goalNeeds.every(done)) { l.goal.unlocked = true; if (l.goalOpens) openWall(s, l.goalOpens); }
}
// Trace Lumen's beam from the sun-pad through the mirrors. Returns { segs, hit: 'lock' | 'storm' | null }.
export function traceMirrorBeam(rig) {
  let x = rig.padX, z = rig.padZ, dx = 1, dz = 0;
  const segs = [];
  for (let bounce = 0; bounce < 8; bounce++) {
    let best = null, bestT = 40;
    for (const m of rig.mirrors) {
      const t = dx ? (m.x - x) / dx : (m.z - z) / dz;
      const off = dx ? Math.abs(m.z - z) : Math.abs(m.x - x);
      if (t > 0.05 && off < 0.4 && t < bestT) { best = { kind: 'mirror', m }; bestT = t; }
    }
    for (const [kind, o] of [['lock', rig.lock], ['storm', rig.storm]]) {
      const t = dx ? (o.x - x) / dx : (o.z - z) / dz;
      const off = dx ? Math.abs(o.z - z) : Math.abs(o.x - x);
      if (t > 0.05 && off < 0.6 && t < bestT) { best = { kind }; bestT = t; }
    }
    const nx = x + dx * bestT, nz = z + dz * bestT;
    segs.push({ x0: x, z0: z, x1: nx, z1: nz });
    if (!best || best.kind !== 'mirror') return { segs, hit: best ? best.kind : null };
    x = nx; z = nz;
    [dx, dz] = best.m.o === 0 ? [-dz, -dx] : [dz, dx];
  }
  return { segs, hit: null };
}

function fireSunBeam(s, lumen) {
  if (lumen.powerCd > 0) return;
  if (tapBeam(s, lumen)) return;
  const lumenPower = s.level.boss?.big ? 'beam' : powerOf(s.level, lumen);
  if (lumenPower === 'kite') return; // KITE is held, see step()
  if (lumenPower === 'shrink') {
    lumen.powerCd = 0.4; lumen.powerAnim = 0.3;
    lumen.tiny = !lumen.tiny;
    s.sparks.push({ x: lumen.x, y: lumen.y + 0.5, z: lumen.z, color: '#ffe875', ttl: 0.5 });
    if (lumen.tiny) say(s, 'Tiny!', 'I can fit through there now!', 'lumen', null);
    return;
  }
  lumen.powerCd = 0.34;
  lumen.powerAnim = 0.34;
  lumen.stats.nails++;
  const level = s.level;
  let tx = lumen.x + Math.cos(lumen.facing) * 5.0;
  let ty = lumen.y + 0.7;
  let tz = lumen.z + Math.sin(lumen.facing) * 5.0;
  let targetId = null;

  // 0a. Save Your Partner: Lumen blinds Tempest-9's big strike, but the beam needs a long rest after.
  const boss = level.boss;
  if (boss && boss.big && Math.hypot(boss.x - lumen.x, boss.z - lumen.z) < 9.0) {
    const target = s.players[boss.big.target];
    s.beams.push({ x0: lumen.x, y0: lumen.y + 0.72, z0: lumen.z, x1: boss.x, y1: boss.coreY, z1: boss.z, ttl: 0.42 });
    s.sparks.push({ x: boss.big.x, y: 0.4, z: boss.big.z, color: '#ffe875', ttl: 0.6 });
    boss.big = null;
    lumen.powerCd = 2.5;
    lumen.stats.combos++;
    s.fx.beam++;
    say(s, 'Strike blinded!', target === lumen ? "Not today, Tempest!" : "I've got you, Tide! My beam needs a moment now.", 'lumen', null);
    return;
  }
  // 0b. Mirror Turn: BEAM from the sun-pad bounces through the mirrors.
  const rig = level.mirrorRig;
  if (rig && Math.hypot(rig.padX - lumen.x, rig.padZ - lumen.z) < 1.8) {
    const { segs, hit } = traceMirrorBeam(rig);
    for (const g of segs) s.beams.push({ x0: g.x0, y0: rig.y, z0: g.z0, x1: g.x1, y1: rig.y, z1: g.z1, ttl: 0.7 });
    const end = segs[segs.length - 1];
    s.sparks.push({ x: end.x1, y: rig.y, z: end.z1, color: hit === 'storm' ? '#ff466e' : '#ffe875', ttl: 0.6 });
    s.fx.beam++;
    if (hit === 'lock' && !rig.lock.lit) {
      rig.lock.lit = true; openWall(s, rig.lock.opens); lumen.stats.combos++;
      say(s, 'Mirror lock lit!', "The mirrors sent my light right into the lock! Door's open!", 'lumen', null);
    } else if (hit === 'storm' && !rig.storm.tripped) {
      rig.storm.tripped = true;
      const crab = (level.enemies || []).find((e) => e.id === rig.storm.spawns);
      if (crab) crab.state = 'patrol';
      say(s, 'Storm crystal hit!', "Oops, that was the storm crystal! Turn a different mirror, Tide!", 'lumen', null);
    } else if (!hit) {
      say(s, 'Beam went nowhere', "Tide, turn the mirrors so my beam reaches the lock!", 'lumen', null);
    }
    return;
  }
  if (freeFriend(s, 'turtle', lumen)) return;
  // 0c. Split Pier: burn away a dark door Lumen can reach (through the railing).
  for (const w of level.walls || []) {
    if (!w.open && w.breakBy === 'stitch' && wallDist(w, lumen.x, lumen.z) < 3.2) {
      w.open = true; lumen.stats.combos++;
      s.beams.push({ x0: lumen.x, y0: lumen.y + 0.72, z0: lumen.z, x1: w.x, y1: 1.2, z1: clamp(lumen.z, w.z - w.d / 2, w.z + w.d / 2), ttl: 0.42 });
      s.sparks.push({ x: w.x, y: 1.2, z: w.z, color: '#ffe875', ttl: 0.6 });
      s.fx.beam++;
      if (w.kind === 'rock') say(s, 'Rock blasted!', 'Rock gone! Keep running!', 'lumen', null);
      else say(s, 'Dark door burned!', "Your path's clear, Tide! Now get that ice for me!", 'lumen', null);
      goalCheck(s);
      return;
    }
  }

  // 1. Solo Tutorial Solar Crystal (Ch. 1)
  for (const cr of level.crystals || []) {
    if (!cr.charged && Math.hypot(cr.x - lumen.x, cr.z - lumen.z) < 8.0) {
      cr.charged = true;
      tx = cr.x; ty = cr.y; tz = cr.z; targetId = cr.id;
      const plat = level.platforms.find((pl) => pl.id === cr.opens);
      if (plat) plat.active = true;
      lumen.stats.combos++;
      say(s, 'Sun-Bridge lit!', "Whoa, my Sun-Beam lit the bridge! Tide, smash that salt wall ahead with your Tidal Bell!", 'lumen', 'ch1_bridge');
      break;
    }
  }
  // 2. Solar Locks / Relays
  if (!targetId) {
    for (const l of level.latches) {
      if (!l.locked && Math.hypot(l.x - lumen.x, l.z - lumen.z) < 8.0) {
        tx = l.x; ty = l.y; tz = l.z; targetId = l.id;
        l.pinned = true;
        say(s, 'Solar lock charged!', "Solar Lock charged! Tide, ring your Tidal Bell right next to it!", 'lumen', 'ch1_lock_charged');
        break;
      }
    }
  }
  // 3. Tempest-9 Boss Storm-Shield
  if (!targetId && level.boss && level.boss.awake && level.boss.state === 'sweep') {
    const b = level.boss;
    const ddx = b.latchX - lumen.x, ddz = b.latchZ - lumen.z;
    const off = Math.abs(Math.atan2(Math.sin(Math.atan2(ddz, ddx) - lumen.facing), Math.cos(Math.atan2(ddz, ddx) - lumen.facing)));
    if (Math.hypot(ddx, ddz) < BOSS_BEAM_RANGE && off < BOSS_BEAM_ARC) {
      tx = b.latchX; ty = b.latchY; tz = b.latchZ; targetId = 'boss-latch';
      b.state = 'jammed';
      b.stateTimer = 5.5;
      b.suctionActive = false;
      lumen.stats.combos++;
      say(s, 'Storm-shield blinded!', "Storm-shield blinded! Tide, bounce off a geyser and Wave that glowing pink core!", 'lumen', 'ch3_blind');
    }
  }
  // 4. Pegboard Wall Sockets (Ch. 2)
  if (!targetId && level.pegWall) {
    const pw = level.pegWall;
    if (lumen.x >= pw.xMin - 2.5 && lumen.x <= pw.xMax + 2.5 && Math.abs(lumen.z - pw.z) < 7.0) {
      const idx = s.nails.filter((n) => n.targetId?.startsWith('peg-')).length % 2;
      const sock = level.pegSockets[idx] || { x: 0.6 + idx * 2.1, y: 1.85 + idx * 1.4, z: -2.65 };
      tx = sock.x; ty = sock.y; tz = sock.z;
      targetId = 'peg-' + idx;
      s.nails = s.nails.filter((n) => n.targetId !== targetId);
      say(s, 'Light-Prism ledge placed!', "Light-Prism locked in! Hop right across my ledges, Tide!", 'lumen', 'ch2_prism');
    }
  }

  // 5. Stun / flip nearby patrolling Enemies (Co-op Tag-Team Step 1!)
  if (!targetId) {
    for (const e of level.enemies || []) {
      if (e.state === 'patrol' && Math.hypot(e.x - lumen.x, e.z - lumen.z) < 7.2) {
        if (s.variant === 'neon' && e.shield === 'tide') continue; // Neon polarity: cyan shields need Tide!
        tx = e.x; ty = e.y + 0.55; tz = e.z; targetId = e.id;
        e.state = 'stunned'; e.timer = 5.5;
        if (s.variant === 'neon') lumen.dashCd = 0;
        lumen.stats.combos++;
        s.sparks.push({ x: e.x, y: e.y + 0.6, z: e.z, color: '#ffe875', ttl: 0.55 });
        break;
      }
    }
  }

  // Keep the two wall prisms (Tide may be standing on them); only stray beam markers get recycled.
  if (!targetId?.startsWith('peg-')) {
    const loose = s.nails.filter((n) => !n.targetId?.startsWith('peg-'));
    if (loose.length >= 2) s.nails = s.nails.filter((n) => n !== loose[0]);
  }
  s.nails.push({ id: s.nextNailId++, x: tx, y: ty, z: tz, pinned: true, driven: false, targetId, age: 0 });
  s.beams.push({ x0: lumen.x, y0: lumen.y + 0.72, z0: lumen.z, x1: tx, y1: ty, z1: tz, ttl: 0.42 });
  s.sparks.push({ x: tx, y: ty, z: tz, color: '#ffe875', ttl: 0.45 });
  s.fx.beam++;
}

function ringTidalWave(s, tide) {
  if (tide.powerCd > 0) return;
  if (tapWave(s, tide)) return;
  const tidePower = s.level.boss?.big ? 'wave' : powerOf(s.level, tide);
  if (tidePower === 'gust') {
    tide.powerCd = 1.3; tide.powerAnim = 0.4;
    const fx = Math.cos(tide.facing), fz = Math.sin(tide.facing);
    const kiteL = s.players.find((q) => q.role === 'stitch');
    // On the rope, Tide blows straight up under the kite and the gust travels with them.
    const g = tide.tow
      ? { x: kiteL.x, y: tide.y - 0.5, z: kiteL.z, r: 2.0, ttl: 0.6, vx: kiteL.vx, vz: kiteL.vz }
      : { x: tide.x + fx * 1.4, y: tide.y, z: tide.z + fz * 1.4, r: 2.4, ttl: 1.2, vx: 0, vz: 0 };
    s.level.gusts.push(g);
    s.fx.gust = (s.fx.gust || 0) + 1;
    for (const c of s.level.clouds || []) {
      if (!c.gone && c.x - tide.x > -1.5 && c.x - tide.x < 9.0 && Math.abs(c.z - tide.z) < 3.5 && Math.abs(c.y - tide.y) < 4.5) {
        c.gone = true; tide.stats.combos++;
        s.sparks.push({ x: c.x, y: c.y, z: c.z, color: '#9cf6ff', ttl: 0.7 });
      }
    }
    return;
  }
  if (tidePower === 'windup') {
    tide.powerCd = 0.4; tide.powerAnim = 0.36;
    const key = (s.level.keys || []).find((k) => Math.hypot(k.x - tide.x, k.z - tide.z) < 2.2);
    if (key) {
      if (s.level.windTimer <= 0) { tide.stats.combos++; say(s, 'Wound up!', 'Gears are turning, go!', 'tide', null); }
      s.level.windTimer = s.level.windTime || 5;
      s.fx.wave++;
      s.sparks.push({ x: key.x, y: key.y + 0.8, z: key.z, color: '#5ce8ff', ttl: 0.6 });
    }
    return;
  }
  tide.powerCd = 0.40;
  tide.powerAnim = 0.36;
  tide.stats.smashes++;
  s.fx.wave++;
  s.waves.push({ x: tide.x, y: tide.y + 0.25, z: tide.z, r: 0.4, maxR: 3.4, ttl: 0.42 });
  s.sparks.push({ x: tide.x, y: tide.y + 0.3, z: tide.z, color: '#5ce8ff', ttl: 0.45 });
  const level = s.level;
  const lumen = s.players[0];

  // 0a. Save Your Partner: a bubble over whoever Tempest-9 is aiming at (if Tide can reach them).
  const boss = level.boss;
  if (boss && boss.big) {
    const target = s.players[boss.big.target];
    if (target === tide || Math.hypot(target.x - tide.x, target.z - tide.z) < 3.2) {
      target.bubble = 2.8;
      tide.powerCd = 2.5;
      tide.stats.combos++;
      s.sparks.push({ x: target.x, y: target.y + 0.8, z: target.z, color: '#5ce8ff', ttl: 0.7 });
      say(s, 'Bubble shield!', target === tide ? "Bubble up! Can't touch me!" : "Bubble's on you, Lumen! I'll catch the next core.", 'tide', null);
      return;
    }
  }
  // 0b. Tide Lift pumps.
  for (const pump of level.pumps || []) {
    if (Math.hypot(pump.x - tide.x, pump.z - tide.z) < 2.2) {
      level.liftTimer = level.liftTime || 4.5;
      tide.stats.combos++;
      say(s, 'Crates up!', "Crates are up! Go go go!", 'tide', null);
    }
  }
  if (freeFriend(s, 'gull', tide)) return;
  // 0b2. Storm wave chase: raise a water bump in the gap just ahead of Tide.
  for (const pl of level.platforms) {
    if (pl.kind === 'bump' && tide.x > pl.gap[0] - 3.5 && tide.x < pl.gap[1] + 0.5 && Math.abs(tide.z) < 2) {
      if (pl.timer <= 0) { tide.stats.combos++; say(s, 'Water bump!', 'Hop on, quick!', 'tide', null); }
      pl.timer = level.bumpTime || 3.2;
      s.sparks.push({ x: pl.x, y: 0.4, z: pl.z, color: '#9cf6ff', ttl: 0.6 });
    }
  }
  // 0c. Mirror Turn: flip the nearest mirror.
  if (level.mirrorRig) {
    let best = null, bd = 2.0;
    for (const m of level.mirrorRig.mirrors) { const d = Math.hypot(m.x - tide.x, m.z - tide.z); if (d < bd) { bd = d; best = m; } }
    if (best) { best.o = 1 - best.o; tide.stats.combos++; s.sparks.push({ x: best.x, y: 1.6, z: best.z, color: '#9cf6ff', ttl: 0.45 }); }
  }
  // 0d. Split Pier: shatter ice Tide can reach (through the railing).
  for (const w of level.walls || []) {
    if (!w.open && w.breakBy === 'patch' && wallDist(w, tide.x, tide.z) < 2.2) {
      w.open = true; tide.stats.combos++;
      s.sparks.push({ x: w.x, y: 1.0, z: w.z, color: '#9cf6ff', ttl: 0.6 });
      say(s, 'Ice smashed!', "Ice is gone, Lumen! Now light up my dark door!", 'tide', null);
      goalCheck(s);
    }
  }
  // 0e. Lantern Stairs bells.
  for (const b of level.bells || []) {
    if (!b.rung && Math.hypot(b.x - tide.x, b.z - tide.z) < 2.4 && Math.abs(b.y - (tide.y + 0.8)) < 1.6) {
      b.rung = true;
      for (const id of b.lights) { const st = level.platforms.find((pl) => pl.id === id); if (st) st.lit = true; }
      tide.stats.combos++;
      s.sparks.push({ x: b.x, y: b.y, z: b.z, color: '#ffe875', ttl: 0.7 });
      say(s, 'Lantern rest lit!', b.id === 'bell1' ? "Bell rung! Those steps stay lit now. Come up, Lumen!" : "Last bell! The way to the beacon is lit!", 'tide', null);
      goalCheck(s);
    }
  }

  // 1. Geyser Seesaw launch!
  for (const sw of level.seesaws) {
    if (sw.cooldown <= 0 && Math.abs(tide.x - (sw.x - 1.4)) < 2.4 && Math.abs(tide.z - sw.z) < 2.2) {
      sw.tilt = 1; sw.cooldown = 0.75;
      if (Math.abs(lumen.x - (sw.x + 1.4)) < 2.6 && Math.abs(lumen.z - sw.z) < 2.4) {
        lumen.vy = 15.4; lumen.vx = 5.6; lumen.grounded = false;
        tide.stats.combos++; lumen.stats.combos++;
        say(s, 'Geyser launch!', "Up you go, Lumen! Ring that Bell-Tower switch!", 'tide', 'ch1_launch');
      } else {
        say(s, 'Geyser rung!', "Stand on the far end of the seesaw, Lumen, and I'll launch you!", 'tide', 'ch1_seesaw_miss');
      }
    }
  }

  // 2. Ring charged Solar Locks open!
  for (const l of level.latches) {
    if (l.pinned && !l.locked && Math.hypot(l.x - tide.x, l.z - tide.z) < 3.8) {
      l.locked = true;
      if (l.opens) openWall(s, l.opens); else level.goal.unlocked = true;
      tide.stats.combos++; lumen.stats.combos++;
      for (const n of s.nails) if (n.targetId === l.id) n.driven = true;
      if (l.opens === 'seaGate') say(s, 'Sea-Gate open!', "Gate's open! The tide pool's next — I'll work the pump!", 'tide', null);
      else if (l.opens === 'relayGate') say(s, 'Relay open!', "Relay's lit! Mirrors ahead — you aim, I'll turn them!", 'tide', null);
      else say(s, 'Star-Shard recovered!', "Gate unlocked! Race you into the portal!", 'tide', 'ch1_gate_open');
    }
  }

  // 3. Shatter Storm-Salt / Storm-Ice crystals!
  for (const c of level.crates) {
    if (!c.broken && Math.hypot(c.x - tide.x, c.z - tide.z) < 3.0 && Math.abs(c.y - tide.y) < 2.4) {
      c.broken = true;
      if (c.opens) {
        const plat = level.platforms.find((pl) => pl.id === c.opens);
        if (plat) plat.active = true;
        say(s, 'Storm-Ice shattered!', "Storm-Ice shattered! The crystal bridge is back — onward to the relay!", 'tide', 'ch2_ice');
      } else {
        say(s, 'Salt Crystal shattered!', "Haha! My Tidal Bell smashed right through it! Hop onto the seesaw tip, Lumen!", 'tide', 'ch1_salt');
      }
      tide.stats.combos++;
      s.sparks.push({ x: c.x, y: c.y, z: c.z, color: '#9cf6ff', ttl: 0.6 });
    }
  }

  // 4. Douse blinded Tempest-9 Thunder Core!
  const b = level.boss;
  if (b && b.state === 'jammed' && Math.hypot(b.x - tide.x, b.z - tide.z) < 3.8 && tide.y > 0.65) {
    tide.vy = 8.8; tide.vz = 5.2;
    bossHit(s);
  }

  // 5. Smash / launch stunned Enemies (or cyan-shielded Neon enemies!)
  smashEnemies(s, tide);
}

// Tests/tools: skip the Ch. 3 glide and start the boss fight on the arena.
export function skipToArena(s) {
  const l = s.level;
  if (!l.boss) return;
  const at = [{ x: -5.4, z: 2.8 }, { x: 5.4, z: 2.8 }];
  s.players.forEach((p, i) => { p.x = at[i].x; p.y = 0.05; p.z = at[i].z; p.vx = p.vy = p.vz = 0; p.kite = p.tow = false; });
  l.checkpoint = { x: 0, y: 0.6, z: 3.0 };
  l.boss.awake = true; l.boss.strikeTimer = 3.6;
  s.view = 'orbit'; s.viewAt = Math.round(s.time * 100) / 100; s.viewDir = 0;
}

// Tempest-9 takes a hit; each hit starts the next chapter's phase.
function bossHit(s) {
  const level = s.level, b = level.boss;
  const [lumen, tide] = [s.players.find((q) => q.role === 'stitch'), s.players.find((q) => q.role === 'patch')];
  {
    b.hp = Math.max(0, b.hp - 1);
    tide.stats.combos++; lumen.stats.combos++;
    s.nails = s.nails.filter((n) => n.targetId !== 'boss-latch');
    s.sparks.push({ x: b.x, y: b.coreY, z: b.z, color: '#ff4da6', ttl: 0.8 });
    if (b.hp === 1) b.coreY = 5.0; // storm phase: the core floats up out of reach
    if (b.hp <= 0) {
      b.state = 'defeated';
      b.suctionActive = false;
      b.hazards = [];
      level.goal.unlocked = true;
      s.phase = 'victory';
      s.phaseTime = 0;
      if (s.scenesOn) startScene(s, 'ending', 'victory');
      say(s, 'Lighthouse Beacon Restored!', "Tempest-9 is calmed! The Starlight Beacon shines across the sea again!", 'lumen', 'ch3_victory');
    } else {
      b.state = 'hurt';
      b.stateTimer = 1.9;
      say(s, `Thunder Core struck! (${b.hp} left)`, b.hp === 2 ? "Splashdown! Two more hits to calm the storm!" : "Bullseye! One last wave and the lighthouse is ours!", 'tide', b.hp === 2 ? 'ch3_hit1' : 'ch3_hit2');
    }
  }
}

function smashEnemies(s, tide) {
  const level = s.level, lumen = s.players[0];
  for (const e of level.enemies || []) {
    if (e.state !== 'ko' && e.state !== 'hidden' && Math.hypot(e.x - tide.x, e.z - tide.z) < 3.4) {
      if (e.state === 'stunned' || (s.variant === 'neon' && e.shield === 'tide')) {
        e.state = 'ko'; e.timer = 9.0;
        tide.stats.combos += 2; lumen.stats.combos++;
        if (s.variant === 'neon') tide.dashCd = 0;
        s.fx.ko++;
        s.sparks.push({ x: e.x, y: e.y + 0.7, z: e.z, color: '#5ce8ff', ttl: 0.7 });
      } else if (e.state === 'patrol') {
        e.state = 'stunned'; e.timer = 4.5;
      }
    }
  }
}

function botAI(s, p) {
  if (s.level.lenses) return isleBot(s, p);
  const other = s.players.find((q) => q !== p);
  const level = s.level;
  let gx = other.x + (p.role === 'stitch' ? -1.4 : 1.4);
  let gz = other.z;
  let wantJump = false, wantPower = false, aim = null, holdPower = false;

  if (s.chapter === 1) {
    const sun = level.crystals[0];
    const salt = level.crates[0];
    if (sun && !sun.charged) {
      if (p.role === 'stitch') { gx = sun.x - 1.5; gz = sun.z; if (Math.hypot(p.x - sun.x, p.z - sun.z) < 6.5) wantPower = true; }
      else { gx = -8.5; gz = 1.4; }
    } else if (salt && !salt.broken) {
      if (p.role === 'patch') { gx = salt.x - 1.2; gz = salt.z; if (Math.hypot(p.x - salt.x, p.z - salt.z) < 2.6) wantPower = true; }
      else { gx = -0.5; gz = -1.2; }
    } else if (!level.switches[0].triggered) {
      const sw = level.seesaws[0];
      if (p.role === 'stitch') {
        if (p.y > 3.0) { gx = level.switches[0].x; gz = level.switches[0].z; }
        else { gx = sw.x + 1.4; gz = sw.z; }
      } else {
        gx = sw.x - 1.4; gz = sw.z;
        if (Math.abs(other.x - (sw.x + 1.4)) < 2.4 && Math.abs(p.x - gx) < 1.5) wantPower = true;
      }
    } else if (!level.latches[0].locked) {
      const l = level.latches[0];
      gx = l.x - 1.8; gz = l.z;
      if (p.role === 'stitch' && !l.pinned && Math.abs(p.x - l.x) < 6.0) wantPower = true;
      if (p.role === 'patch' && l.pinned && Math.abs(p.x - l.x) < 3.0) wantPower = true;
    } else if (Math.min(p.x, other.x) < 43.3) {
      // Tide Lift: Lumen waits at the edge; Tide pumps when Lumen is ready, then both cross.
      const edgeNear = 28.7, edgeFar = 44.0;
      if (level.liftTimer > 0.6 || (level.liftTimer > 0 && p.x > 29.2)) {
        // Line up with the crates before stepping off the edge.
        gz = 0; gx = Math.abs(p.z) > 0.7 && (p.x < 29.4 || (p.x > 43.0 && p.x < 44.4)) ? (p.x < 36 ? 28.9 : 43.6) : (p.x < 36 ? 45.4 : 45.4);
        if (other.x < 29 && p.x > 43.3) gx = 45.4; // already across: wait on the far pier
      }
      else if (p.role === 'stitch') { gx = p.x > 43.3 ? 45.4 : edgeNear; gz = 0; }
      else {
        const pump = p.x > 43.3 ? level.pumps[1] : level.pumps[0];
        const lumenReady = Math.abs(other.x - edgeNear) < 0.8 && other.grounded;
        if (p.x > 43.3 && other.x > 43.3) { gx = 45.4; gz = 0.6; }
        else { gx = pump.x; gz = pump.z; if (Math.hypot(p.x - pump.x, p.z - pump.z) < 1.2 && (lumenReady || p.x > 43.3 || other.x > 43.3)) wantPower = true; }
        if (p.x > 43.3 && other.x < 43.3 && level.liftTimer <= 0) { gx = level.pumps[1].x; gz = level.pumps[1].z; if (Math.hypot(p.x - gx, p.z - gz) < 1.2) wantPower = true; }
        void edgeFar;
      }
    } else if (!level.goal.unlocked) {
      // Split Pier leapfrog: each hero clears the partner's next block, then waits at their own.
      const lane = p.role === 'stitch' ? -1 : 1;
      const mine = level.walls.filter((w) => w.breakBy && Math.sign(w.z) === lane && !w.open);
      const theirs = level.walls.filter((w) => w.breakBy && Math.sign(w.z) === -lane && !w.open);
      const myBlock = mine.length ? Math.min(...mine.map((w) => w.x)) : 64.5;
      const help = theirs.find((w) => w.x < myBlock);
      gz = lane * 0.6;
      if (help) { gx = help.x; if (Math.abs(p.x - help.x) < 1.0 && Math.abs(p.z - gz) < 0.5) wantPower = true; }
      else gx = myBlock - 0.9;
      if (p.x < 47.0 && Math.abs(p.z - gz) > 0.4) gx = 46.4; // line up with your own lane first
    } else if (level.chase && !level.chase.done && Math.min(p.x, other.x) > 73.0) {
      ({ gx, gz, wantJump, wantPower } = botChase(level, p, other));
    } else {
      gx = level.goal.x; gz = level.goal.z;
    }
  } else if (s.chapter === 2) {
    const jar = level.crates[0];
    const pegNails = s.nails.filter((n) => n.targetId?.startsWith('peg-'));
    if (jar && !jar.broken) {
      if (p.role === 'stitch') {
        gx = 1.4; gz = -1.4;
        if (pegNails.length < 2 && Math.abs(p.x - gx) < 2.4) wantPower = true;
      } else if (pegNails.length >= 2) {
        const [lo, hi] = pegNails[0].y <= pegNails[1].y ? pegNails : [pegNails[1], pegNails[0]];
        if (p.y < 1.5) { gx = lo.x; gz = lo.z; wantJump = p.grounded ? Math.hypot(p.x - gx, p.z - gz) < 0.5 : p.vy < 0 && p.y < lo.y - 0.1; }
        else if (p.y < 3.0) {
          gx = hi.x; gz = hi.z;
          // Settle on the low prism first, then hop up to the high one.
          const onLo = p.grounded && Math.abs(p.y - lo.y) < 0.2;
          if (onLo && p.botClimb !== 'up') p.botClimb = 'onLo';
          if (!p.grounded && p.botClimb !== 'up') { gx = lo.x; gz = lo.z; } // still arriving: land on the low prism
          else if (onLo && Math.hypot(p.x - lo.x, p.z - lo.z) >= 0.3) { gx = lo.x; gz = lo.z; }
          else if (onLo) { wantJump = true; p.botClimb = 'up'; }
          else if (!p.grounded && p.vy < 0 && p.y < hi.y - 0.1) wantJump = true;
          else if (p.grounded) p.botClimb = null; // landed somewhere else: start over
        }
        else if (p.y < 4.0) { gx = jar.x - 1.6; gz = jar.z; wantJump = p.grounded || p.vy < 0; }
        else { gx = jar.x - 0.8; gz = jar.z; if (Math.hypot(p.x - jar.x, p.z - jar.z) < 2.2) wantPower = true; }
      }
    } else if (!level.latches[0].locked) {
      const l = level.latches[0];
      if (p.x < 9.0 && p.y < 2.0) { gx = level.springs[0].x; gz = level.springs[0].z; }
      else {
        gx = l.x - 1.6; gz = l.z;
        if (p.role === 'stitch' && !l.pinned && Math.abs(p.x - l.x) < 6.0) wantPower = true;
        if (p.role === 'patch' && l.pinned && Math.abs(p.x - l.x) < 3.0) wantPower = true;
      }
    } else if (level.mirrorRig && !level.mirrorRig.lock.lit) {
      // Mirror Turn: Tide flips the wrong mirrors (A and B must be '/'), Lumen fires from the pad once it's right.
      const rig = level.mirrorRig;
      const solved = traceMirrorBeam(rig).hit === 'lock';
      if (p.role === 'stitch') {
        gx = rig.padX; gz = rig.padZ;
        if (solved && Math.hypot(p.x - gx, p.z - gz) < 0.6) wantPower = true;
      } else {
        const wrong = solved ? null : rig.mirrors.slice(0, 2).find((m) => m.o !== 0);
        if (wrong) { gx = wrong.x - 1.2; gz = wrong.z; if (Math.hypot(p.x - gx, p.z - gz) < 0.4) wantPower = true; }
        else { gx = rig.padX + 1.0; gz = 1.4; }
      }
    } else if ((level.bells || []).some((b) => !b.rung)) {
      // Lantern Stairs: Lumen holds the light at the top of the lit part; Tide climbs and rings the next bell.
      const steps = level.platforms.filter((pl) => pl.dark);
      const bell = level.bells.find((b) => !b.rung);
      const top = (pl) => pl.y + pl.h / 2;
      const litSteps = steps.filter((pl) => pl.lit);
      const perch = litSteps.length ? litSteps[litSteps.length - 1] : { x: 44.2, y: 0.1, h: 1.0, w: 4.4 };
      if (p.role === 'stitch') {
        const spotX = perch.x + perch.w / 2 - 0.25;
        if (Math.abs(p.y - top(perch)) > 0.3) { const r = botClimb(p, steps.filter((pl) => pl.lit), perch); gx = r.gx; gz = 0; wantJump = r.jump; }
        else { gx = spotX; gz = 0; if (Math.abs(p.x - spotX) < 0.35 && p.grounded) holdPower = true; }
      } else {
        const target = steps.find((pl) => pl.id === bell.lights[bell.lights.length - 1]);
        const lanternOn = other.lantern || target.lit;
        if (Math.abs(p.y - top(target)) < 0.3 && p.grounded) { gx = bell.x; gz = target.z; if (Math.hypot(p.x - bell.x, p.z - bell.z) < 2.2) wantPower = true; }
        else if (!lanternOn && p.y < top(perch) + 0.3) { gx = perch.x + Math.min(0.3, perch.w / 2 - 0.4); gz = 0.8; }
        else { const r = botClimb(p, steps.filter((pl) => pl.active), target); gx = r.gx; gz = 0; wantJump = r.jump; }
      }
    } else {
      gx = level.goal.x; gz = level.goal.z;
      if (level.keys && p.y > 4.8 && p.x > 57) ({ gx, gz, wantJump, wantPower } = botClock(level, p, other));
      else if (p.y < 5.0 && p.x > 44) { const steps = level.platforms.filter((pl) => pl.dark && pl.active); const top = level.platforms.find((pl) => pl.id === 'beaconTop'); const r = botClimb(p, steps, top); gx = r.gx > 57 ? level.goal.x : r.gx; gz = 0; wantJump = r.jump; }
    }
  } else if (s.chapter === 3 && level.glide && Math.min(p.x, other.x) < -11.0) {
    ({ gx, gz, wantJump, wantPower, holdPower } = botGlide(level, p, other));
  } else if (s.chapter === 3 && level.boss && level.boss.awake && !level.boss.big && level.boss.hp < 3 && level.boss.state === 'sweep') {
    const b = level.boss, wind = level.windTimer || 0;
    if (b.hp === 2) {
      // Clockwork phase: Tide winds the key, tiny Lumen dashes into the vent.
      if (p.role === 'stitch') {
        gx = b.x + 0.4; gz = b.z + 3.2;
        if (!p.tiny && p.grounded) wantPower = true;
        else if (p.tiny && wind > 1.0) { gx = b.x; gz = b.z; }
      } else {
        const k = level.keys[0];
        gx = k.x; gz = k.z - 0.6;
        if (Math.hypot(p.x - gx, p.z - gz) < 0.8 && other.tiny && Math.hypot(other.x - b.x, other.z - b.z) < 4.2 && wind <= 0.3) wantPower = true;
      }
    } else {
      // Storm phase: Tide gusts an updraft beside the boss, Lumen jumps in and kites up to the core.
      const ux = b.x, uz = b.z + 1.5;
      if (p.role === 'patch') {
        gx = ux; gz = uz + 1.4; aim = { x: ux, z: b.z };
        if (Math.hypot(p.x - gx, p.z - gz) < 0.5 && !other.grounded && other.y > 0.8) wantPower = true;
      } else {
        gx = ux; gz = uz;
        if (Math.hypot(p.x - gx, p.z - gz) < 0.6 && p.grounded && other.powerCd <= 0 && Math.hypot(other.x - ux, other.z - (uz + 1.4)) < 0.7) wantJump = true;
        if (!p.grounded) { holdPower = true; gz = b.z + 0.4; }
      }
    }
  } else if (s.chapter === 3 && level.boss && level.boss.big) {
    // Save Your Partner: Lumen blinds strikes aimed at itself; Tide bubbles Lumen... or itself if Lumen can't help.
    const b = level.boss, target = s.players[b.big.target];
    if (p.role === 'stitch') {
      if (target === p || other.bubble <= 0) { gx = p.x; gz = p.z; if (Math.hypot(p.x - b.x, p.z - b.z) < 8.5 && p.powerCd <= 0) wantPower = true; else { gx = b.x - 4; gz = b.z + 4; } }
    } else if (target !== p) { gx = target.x + 1.0; gz = target.z; if (Math.hypot(p.x - target.x, p.z - target.z) < 2.6 && (other.bot ? other.powerCd > 0.5 : b.big.ttl < 1.3)) wantPower = true; }
    else { gx = p.x; gz = p.z; }
  } else if (s.chapter === 3 && level.boss) {
    const b = level.boss;
    if (p.role === 'stitch') {
      gx = -3.8; gz = 2.4;
      if (b.state === 'sweep') {
        gx = b.latchX - 2.6; gz = b.latchZ + 2.6; aim = { x: b.latchX, z: b.latchZ };
        if (Math.hypot(p.x - gx, p.z - gz) < 0.6) wantPower = true;
      }
    } else {
      if (b.state === 'jammed') {
        gx = b.x; gz = b.z + 1.4;
        if (Math.hypot(p.x - b.x, p.z - b.z) < 3.2) {
          if (p.y < 1.0) wantJump = true;
          else wantPower = true;
        }
      } else {
        gx = 4.2; gz = 2.5;
      }
    }
  }

  const dx = gx - p.x, dz = gz - p.z, d = Math.hypot(dx, dz);
  // In the air, steer against current speed so the bot lands on small prisms instead of sailing past.
  const lead = p.grounded ? 0 : 0.3;
  const ex = dx - p.vx * lead, ez = dz - p.vz * lead, ed = Math.hypot(ex, ez);
  let ix = d > 0.35 || !p.grounded ? clamp(ex / Math.max(1, ed), -1, 1) : 0;
  let iz = d > 0.35 || !p.grounded ? clamp(ez / Math.max(1, ed), -1, 1) : 0;
  if (aim && d <= 0.35) { const a = Math.atan2(aim.z - p.z, aim.x - p.x); ix = Math.cos(a) * 0.2; iz = Math.sin(a) * 0.2; }
  const jumpWanted = wantJump || (d > 1.2 && Math.abs(dx) > 0.5 && Math.abs(p.vx) < 0.05 && p.grounded);
  // Bots tap buttons like a person would: a fresh press each time, never a held button.
  return {
    x: ix,
    z: iz,
    jump: jumpWanted && !p.prev.jump && (p.grounded || p.coyote > 0 || (p.canDoubleJump && p.vy < 1.5)),
    power: holdPower || (wantPower && !p.prev.power),
    alt: false,
  };
}

// Bot helper: the Clockworks (tiny room + gear maze).
function botClock(level, p, other) {
  const out = { gx: level.goal.x, gz: 0, wantJump: false, wantPower: false };
  const pad = (id) => level.pads.find((q) => q.id === id);
  const wall = (id) => level.walls.find((q) => q.id === id);
  const lumen = p.role === 'stitch';
  const near = (x, z, r = 0.4) => Math.hypot(p.x - x, p.z - z) < r;
  const wind = level.windTimer || 0;
  // Hop from cog to cog: jump at the end of whatever we stand on when heading right.
  const hop = () => {
    const under = level.platforms.find((pl) => pl.active !== false && Math.abs(p.x - pl.x) < pl.w / 2 && Math.abs(p.z - pl.z) < pl.d / 2 && Math.abs(p.y - (pl.y + pl.h / 2)) < 0.2);
    return !!under && p.grounded && p.x > under.x + under.w / 2 - 0.45 && under.id !== 'mazeFloor' && under.id !== 'beaconTop';
  };
  if (!pad('pad1').done) {
    if (lumen) {
      if (p.x < 70.0) {
        out.gx = 69.7; out.gz = 0;
        if (near(69.7, 0, 0.6) && !p.tiny) out.wantPower = true;
        if (p.tiny && wind > 3.2) out.gx = 84.0;
      } else { out.gx = 84.0; out.gz = 0; if (p.x < 82.5 && wind <= 0.4) out.gx = Math.min(p.x, 70.2); out.wantJump = hop(); }
    } else {
      out.gx = 68.5; out.gz = 2.4;
      if (near(68.5, 2.4, 0.8) && other.tiny && other.x > 69.2 && other.x < 70.4 && wind <= 0.3) out.wantPower = true;
    }
    return out;
  }
  if (p.x < 88.5) { out.gx = p.x < 70.8 && Math.abs(p.z) > 0.6 ? 70.0 : 90.0; out.gz = 0; return out; }
  if (!wall('tt1').open) {
    if (lumen) {
      if (!p.tiny) { out.gx = p.x; out.gz = p.z; out.wantPower = true; return out; }
      if (p.x < 93.4) { out.gx = 93.2; out.gz = -5.0; if (near(93.2, -5.0, 0.35)) out.gx = 96.5; }
      else { out.gx = 96.5; out.gz = -4.5; }
    } else { out.gx = 92.0; out.gz = 0; }
    return out;
  }
  if (!wall('tt2').open) {
    if (lumen) {
      if (p.x < 101.4) { out.gx = 101.2; out.gz = -5.0; if (near(101.2, -5.0, 0.35) && wind > 0.8) out.gx = 104.0; }
      else { out.gx = 104.5; out.gz = 4.0; }
    } else {
      out.gx = 99.5; out.gz = -4.6;
      if (p.x < 95) out.gz = 0;
      if (near(99.5, -4.6, 0.9) && Math.hypot(other.x - 101.2, other.z + 5.0) < 1.2 && other.tiny && wind <= 0.3) out.wantPower = true;
    }
    return out;
  }
  if (p.x < 102.8) { out.gx = p.x < 101.2 && Math.abs(p.z - 4.0) > 0.6 ? 100.8 : 103.6; out.gz = 4.0; return out; }
  out.gx = level.goal.x; out.gz = 0;
  return out;
}

// Bot helper: Ch. 3 storm glide. Lumen kites and steers round clouds; Tide rides the rope and gusts for height.
function botGlide(level, p, other) {
  const out = { gx: -6.0, gz: 0, wantJump: false, wantPower: false, holdPower: false };
  const gl = level.glide, L = p.role === 'stitch' ? p : other, T = p.role === 'stitch' ? other : p;
  const onCliff = p.grounded && p.x < gl.edge + 0.5;
  if (onCliff) {
    // Lumen jumps first; Tide follows right behind to grab the rope.
    if (p.role === 'stitch') { out.gx = gl.edge + 2; out.gz = 0; if (p.x > gl.edge - 0.7 && Math.abs(T.x - p.x) < 2.6) out.wantJump = true; if (p.x > gl.edge - 1.5 && Math.abs(T.x - p.x) > 2.6) out.gx = p.x; }
    else { out.gx = gl.edge + 2; out.gz = 0; if (!L.grounded && L.x > gl.edge - 0.5 && p.x > gl.edge - 0.8) out.wantJump = true; if (L.grounded && p.x > L.x - 1.2) out.gx = L.x - 1.4; }
    return out;
  }
  if (p.grounded) return out; // landed: walk on into the arena
  const cloud = (level.clouds || []).find((c) => !c.gone && c.x - p.x > -1 && c.x - p.x < 9 && Math.abs(c.y - p.y) < c.h / 2 + 1.6);
  if (p.role === 'stitch') {
    out.holdPower = true;
    out.gz = cloud ? cloud.z + (cloud.z <= 0 ? 1 : -1) * (cloud.d / 2 + 1.3) : 0;
    out.gx = p.x + 6;
  } else {
    // Height needed to reach the arena at the glide sink rate, plus a margin.
    const need = ((gl.landX - L.x) / 7.2) * 1.3 + 1.2;
    if (T.tow && L.x < gl.landX - 2 && (L.y < need || (cloud && Math.abs(cloud.z - L.z) < cloud.d / 2 + 0.8))) out.wantPower = true;
    out.gx = L.x - 1.3; out.gz = L.z;
  }
  return out;
}

// Bot helper: storm wave chase. Lumen blasts rocks, Tide raises bumps, both hop the gaps.
function botChase(level, p, other) {
  const back = Math.min(p.x, other.x);
  const rock = level.walls.find((w) => (w.kind === 'rock' || w.kind === 'cages') && !w.open && w.x > back - 1);
  const gap = level.platforms.find((pl) => pl.kind === 'bump' && pl.gap[1] > p.x - 0.3);
  const out = { gx: level.goal.x, gz: 0, wantJump: false, wantPower: false };
  if (rock && (!gap || rock.x < gap.gap[0])) {
    out.gx = rock.x - (p.role === 'stitch' ? 2.2 : 1.2);
    if (p.role === 'stitch' && Math.abs(p.x - out.gx) < 1.0) out.wantPower = true;
    return out;
  }
  if (!gap) return out;
  const [g0, g1] = gap.gap, half = gap.w / 2;
  if (p.x < g0) {
    // Wait at the edge for the bump; Tide raises it once Lumen is close.
    // Wait a few steps back from the edge so the jump gets a running start.
    out.gx = g0 - (p.role === 'stitch' ? 2.2 : 3.0);
    if (p.role === 'patch' && gap.timer < 0.6 && p.x > g0 - 3.5 && other.x > g0 - 3.0 && other.grounded) out.wantPower = true;
    if (gap.timer > 0.9) { out.gx = gap.x; if (p.grounded && p.x > g0 - 0.45) out.wantJump = true; }
  } else if (p.x < gap.x + half + 0.2 && p.y > -0.4) {
    out.gx = g1 + 1.5;
    if (p.grounded && p.x > gap.x + half - 0.7) out.wantJump = true;
  } else {
    out.gx = g1 + 1.5;
    if (!p.grounded && p.vy < 0 && p.y < 0.2) out.wantJump = true; // save a short hop with the double jump
  }
  return out;
}

// Bot helper: hop up a staircase of platforms toward `goal`, one step at a time.
function botClimb(p, steps, goal) {
  const top = (pl) => pl.y + pl.h / 2;
  const next = [...steps, goal].filter((pl) => top(pl) > p.y + 0.3).sort((a, b) => top(a) - top(b))[0] || goal;
  const near = Math.abs(p.x - next.x) < next.w / 2 + 1.9;
  const jump = (p.grounded && near) || (!p.grounded && p.vy < 0 && p.y < top(next) - 0.1 && near);
  return { gx: next.x, jump };
}

// ---------- Camera sections + storm wave chase ----------
// What BEAM / WAVE do for this hero right now (set per section).
export function powerOf(level, p) {
  let pw = p.role === 'stitch' ? 'beam' : 'wave';
  for (const v of level.views || []) if (v.powers && p.x > v.x0 - 0.5) pw = v.powers[p.role] || pw;
  const b = level.boss;
  if (b && b.awake && b.state !== 'defeated' && p.x > -12) pw = b.phasePowers?.[b.hp]?.[p.role] || pw;
  return pw;
}
function sideLane(level, p) {
  const v = (level.views || []).find((q) => q.id === 'side');
  return v && p.x > v.x0 - 2.6 ? v : null;
}
function updateView(s) {
  const views = s.level.views || [];
  let want = 'diorama', dir = 0;
  for (const v of views) if (s.players.every((p) => p.x > v.x0)) { want = v.id; dir = v.dir || 0; }
  // Leave a section only once both heroes are clearly back out of it.
  if (want === 'diorama' && s.view !== 'diorama') {
    const cur = views.find((v) => v.id === s.view);
    if (cur && s.players.some((p) => p.x > cur.x0 - 1.0)) { want = s.view; dir = s.viewDir; }
  }
  if (want !== s.view) { s.view = want; s.viewDir = dir; s.viewAt = Math.round(s.time * 100) / 100; }
}
function updateGlide(s, dt) {
  const level = s.level, gl = level.glide;
  for (let i = (level.gusts || []).length - 1; i >= 0; i--) {
    const g = level.gusts[i];
    g.ttl -= dt; g.x += (g.vx || 0) * dt; g.z += (g.vz || 0) * dt;
    if (g.ttl <= 0) level.gusts.splice(i, 1);
  }
  if (!gl) return;
  if (!s.players.some((p) => p.x < gl.landX - 0.3 && p.y < -3.0)) return;
  // The turtle you saved surfaces and bounces you back up (once).
  if (s.friend === 'turtle' && !s.friendUsed) {
    const L = s.players.find((q) => q.role === 'stitch');
    friendHelp(s, 'catch', L.x, -1.0, L.z);
    for (const p of s.players) { p.y = Math.max(p.y, -1.0); p.vy = 13; p.stun = 0; p.vx = Math.max(p.vx, 6); }
    say(s, 'The turtle!', 'Our turtle caught us! Up we go!', 'tide', null);
    return;
  }
  // Someone dropped into the sea: both back to the cliff, clouds roll back in.
  gl.fails++;
  for (const p of s.players) {
    const sp = level.spawn[p.role === 'stitch' ? 0 : 1];
    p.x = sp.x; p.y = sp.y; p.z = sp.z; p.vx = p.vy = p.vz = 0; p.stun = 0; p.stats.falls++;
  }
  for (const c of level.clouds || []) c.gone = false;
  level.gusts.length = 0;
  say(s, 'Into the sea!', 'Hold on tight, Tide. Again!', 'lumen', null);
}

// Ch. 1 rescue: the friend you free comes back to help once later (gull: Ch. 2 maze, turtle: Ch. 3 glide).
function freeFriend(s, who, hero) {
  const level = s.level, w = (level.walls || []).find((q) => q.id === 'cages');
  if (!w || w.open || s.friend) return false;
  if (wallDist(w, hero.x, hero.z) > (hero.role === 'stitch' ? 3.2 : 2.6)) return false;
  s.friend = who; s.friendUsed = false; w.open = true; hero.stats.combos++;
  s.friendEvent = { kind: 'freed', who, x: w.x, y: 1.0, z: who === 'turtle' ? -0.6 : 0.6, at: Math.round(s.time * 100) / 100 };
  s.sparks.push({ x: w.x, y: 1.0, z: 0, color: who === 'turtle' ? '#7be39a' : '#ffd86b', ttl: 0.9 });
  say(s, who === 'turtle' ? 'Turtle freed!' : 'Gull freed!', who === 'turtle' ? "Go on, little one!" : "Fly, gull! Fly!", hero.role === 'stitch' ? 'lumen' : 'tide', null);
  return true;
}
function friendHelp(s, kind, x, y, z) {
  s.friendUsed = true;
  s.friendEvent = { kind, who: s.friend, x, y, z, at: Math.round(s.time * 100) / 100 };
  s.sparks.push({ x, y, z, color: s.friend === 'turtle' ? '#7be39a' : '#ffd86b', ttl: 0.9 });
}

function updatePads(s) {
  const level = s.level;
  for (const pad of level.pads || []) {
    if (pad.done) continue;
    if (!s.players.some((p) => p.grounded && Math.hypot(p.x - pad.x, p.z - pad.z) < pad.r && Math.abs(p.y - pad.y) < 0.6)) continue;
    pad.done = true;
    for (const id of pad.opens) {
      const w = (level.walls || []).find((q) => q.id === id);
      if (w) { w.open = true; if (w.kind === 'turn') w.turned = true; }
      const pl = level.platforms.find((q) => q.id === id);
      if (pl) pl.active = true;
    }
    s.sparks.push({ x: pad.x, y: pad.y + 0.4, z: pad.z, color: '#ffe875', ttl: 0.7 });
    say(s, 'Click!', pad.id === 'pad1' ? 'Door open, come on in!' : 'That turned it! Your way is open!', 'lumen', null);
  }
  // The gull you saved pecks the jammed crack open for tiny Lumen (once).
  if (s.friend === 'gull' && !s.friendUsed) {
    const L = s.players.find((q) => q.role === 'stitch');
    for (const w of level.walls || []) {
      if (w.jam && L.tiny && Math.abs(L.x - w.x) < 1.6 && L.z > w.hole[0] - 0.6 && L.z < w.hole[1] + 0.6) {
        w.jam = false; friendHelp(s, 'peck', w.x, w.y + 1.0, (w.hole[0] + w.hole[1]) / 2);
        say(s, 'The gull!', 'Our gull! It pecked the gears loose!', 'lumen', null);
      }
    }
  }
  // Section checkpoints up high (the normal ones only count near sea level).
  for (const cp of level.cps || []) {
    if (cp.x > level.checkpoint.x && s.players.some((p) => p.grounded && p.x > cp.x && Math.abs(p.y - cp.y) < 1.2)) level.checkpoint = { ...cp };
  }
  // Tiny only lasts inside the Clockworks.
  for (const p of s.players) if (p.tiny && powerOf(level, p) !== 'shrink') p.tiny = false;
}
function updateChase(s, dt) {
  const level = s.level, c = level.chase;
  if (!c || c.done) return;
  if (!c.active) {
    if (level.goal.unlocked && s.players.some((p) => p.x > c.trigger)) {
      c.active = true; c.waveX = c.startWave;
      say(s, 'Storm wave!', 'Wave! Run, Tide!', 'lumen', null);
    }
    return;
  }
  if (s.players.every((p) => p.x > c.endX)) {
    c.done = true; c.active = false;
    // The water bumps only rise during the chase, so a fall after it must not send anyone back behind the gaps.
    level.checkpoint = { x: c.endX, y: 0.6, z: 0 };
    return;
  }
  c.waveX += c.speed * dt;
  const caught = s.players.some((p) => p.x < c.waveX + 0.4 || p.y < -3.0);
  if (!caught) return;
  // Back to the last breakwater both heroes reached; the wave pulls back behind it.
  const lead = Math.min(...s.players.map((p) => p.x));
  const r = [...c.restarts].reverse().find((q) => lead > q.x - 0.5) || c.restarts[0];
  c.waveX = r.wave; c.caught++;
  for (const p of s.players) {
    p.x = r.x + (p.role === 'stitch' ? 0.6 : -0.6); p.y = 0.6; p.z = p.role === 'stitch' ? -0.8 : 0.8;
    p.vx = p.vy = p.vz = 0; p.dashTimer = 0; p.stats.falls++;
  }
  for (const pl of level.platforms) if (pl.kind === 'bump') { pl.timer = 0; pl.active = false; }
  level.checkpoint = { x: r.x, y: 0.6, z: 0 };
  s.sparks.push({ x: r.x, y: 1.0, z: 0, color: '#9cf6ff', ttl: 0.8 });
  say(s, 'Wave got us!', 'Again! Stay together!', 'tide', null);
}

function activeColliders(s) {
  const boxes = [];
  for (const pl of s.level.platforms) {
    if (pl.active === false) continue;
    boxes.push({ x: pl.x, y: pl.y, z: pl.z, w: pl.w, h: pl.h, d: pl.d });
  }
  for (const n of s.nails) {
    if (n.pinned && n.targetId?.startsWith('peg-')) {
      boxes.push({ x: n.x, y: n.y - 0.12, z: n.z, w: 1.75, h: 0.24, d: 1.45 });
    }
  }
  return boxes;
}

export function step(s, dt = 1 / 60) {
  if (s.paused) return;
  dt = clamp(dt, 0, 1 / 30);
  s.time += dt;
  const rules = VARIANTS[s.variant] || VARIANTS.coastal;

  // Decay visual FX
  for (const arr of [s.beams, s.waves, s.trails, s.pings, s.sparks]) {
    for (let i = arr.length - 1; i >= 0; i--) {
      arr[i].ttl -= dt;
      if (arr[i].maxR) arr[i].r = arr[i].maxR * (1 - Math.max(0, arr[i].ttl) / 0.42);
      if (arr[i].ttl <= 0) arr.splice(i, 1);
    }
  }

  if (s.phase === 'cutscene') { stepScene(s, dt); return; }
  if (s.phase === 'chapterClear') {
    s.phaseTime -= dt;
    if (s.phaseTime <= 0) {
      if (s.scenesOn) startScene(s, s.chapter === 1 ? 'ch1to2' : 'ch2to3', { load: s.chapter + 1 });
      else loadChapter(s, s.chapter + 1);
    }
    return;
  }
  if (s.phase === 'victory') {
    s.phaseTime += dt;
    return;
  }

  const level = s.level;

  // Tide Lift crates and Lantern Stairs steps come and go.
  if (level.liftTimer > 0) level.liftTimer = Math.max(0, level.liftTimer - dt);
  if (level.windTimer > 0) level.windTimer = Math.max(0, level.windTimer - dt);
  const lumenP = s.players.find((q) => q.role === 'stitch');
  for (const pl of level.platforms) {
    if (pl.kind === 'float') pl.active = level.liftTimer > 0;
    if (pl.kind === 'bump') { pl.timer = Math.max(0, pl.timer - dt); pl.active = pl.timer > 0; }
    if (pl.kind === 'cog') pl.active = (level.windTimer || 0) > 0;
    if (pl.dark) pl.active = !!pl.lit || (!!lumenP?.lantern && Math.hypot(pl.x - lumenP.x, pl.z - lumenP.z) < (level.lanternRadius || 4.2));
  }
  const boxes = activeColliders(s);

  // Spin rideable Clockwork Gears
  for (const g of level.gears || []) g.angle += g.speed * dt;
  for (const l of level.latches) if (!l.pinned && !l.locked) l.phase += dt * 2.2;
  for (const sw of level.seesaws) { sw.cooldown = Math.max(0, sw.cooldown - dt); sw.tilt *= Math.exp(-6 * dt); }

  // Co-op Synergy Tether when Lumen & Tide stay close together!
  const p0 = s.players[0], p1 = s.players[1];
  s.synergy = Math.hypot(p0.x - p1.x, p0.z - p1.z) < 4.2 && Math.abs(p0.y - p1.y) < 2.5;
  const moveSpd = MOVE_SPEED * rules.speedMul * (s.synergy ? 1.12 : 1.0);

  // Update patrolling 3D Enemies
  for (const e of level.enemies || []) {
    if (e.state === 'patrol') {
      e.x += e.vx * dt;
      if (e.x >= e.maxX) { e.x = e.maxX; e.vx = -Math.abs(e.vx); }
      if (e.x <= e.minX) { e.x = e.minX; e.vx = Math.abs(e.vx); }
      e.facing = e.vx >= 0 ? 0 : Math.PI;
    } else if (e.state === 'stunned') {
      e.timer -= dt;
      if (e.timer <= 0) e.state = 'patrol';
    } else if (e.state === 'ko') {
      e.timer -= dt;
      if (e.timer <= 0) { e.state = 'patrol'; e.x = (e.minX + e.maxX) / 2; }
    }
  }

  for (const p of s.players) {
    const other = s.players.find((q) => q !== p);
    let inp = p.bot ? botAI(s, p) : (s.time - p.lastInput > 0.7 ? cleanInput() : p.input);
    p.stun = Math.max(0, (p.stun || 0) - dt);
    p.bubble = Math.max(0, (p.bubble || 0) - dt);
    if (p.stun > 0) inp = cleanInput();
    // Chase camera sits behind the heroes: stick up means "forward" along the run.
    if (s.view === 'chase' && !p.bot) {
      const c = Math.cos(s.viewDir || 0), sn = Math.sin(s.viewDir || 0);
      inp = { ...inp, x: -inp.z * c - inp.x * sn, z: -inp.z * sn + inp.x * c };
    }
    // Side-on sections: one lane, the stick only moves left and right.
    const lane = sideLane(level, p);
    if (lane) inp = { ...inp, z: 0 };
    // Lantern: Lumen holding BEAM in a dark area becomes a slow-moving light that makes dark steps solid.
    if (p.role === 'stitch' && level.bells?.length) {
      p.lanternHold = inp.power && p.grounded ? p.lanternHold + dt : (inp.power && p.lantern ? p.lanternHold : 0);
      p.lantern = p.lanternHold > 0.3;
    } else { p.lantern = false; p.lanternHold = 0; }
    const stance = stanceSpeed(s, p, inp, dt);
    if (specialMove(s, p, inp, dt)) { p.prev = { ...inp }; continue; }
    p.powerCd = Math.max(0, p.powerCd - dt);
    p.powerAnim = Math.max(0, p.powerAnim - dt);
    p.dashCd = Math.max(0, (p.dashCd || 0) - dt);
    p.dashAnim = Math.max(0, (p.dashAnim || 0) - dt);
    p.coyote = p.grounded ? 0.12 : Math.max(0, p.coyote - dt);
    p.jumpBuf = Math.max(0, p.jumpBuf - dt);
    if (p.bot && inp.jump && !p.prev.jump) p.jumpBuf = 0.14;

    const moving = Math.hypot(inp.x, inp.z) > 0.15;
    if (moving) p.facing = Math.atan2(inp.z, inp.x);

    // Snappy Air-Dash / Wave-Surf (dedicated dash key OR pressing ALT while moving/airborne!)
    const wantDash = !p.lantern && stance === 1 && ((inp.dash && !p.prev.dash) || (inp.alt && !p.prev.alt && (moving || !p.grounded)));
    if (wantDash && p.dashCd <= 0) {
      p.dashCd = 0.52;
      p.dashTimer = level.gifts?.dash ? 0.3 : 0.17;
      p.dashAnim = 0.26;
      p.dashDx = Math.cos(p.facing);
      p.dashDz = Math.sin(p.facing);
      p.vy = Math.max(p.vy, 1.5);
      s.fx.dash++;
      // Neon magnetic partner slingshot boost!
      if (s.variant === 'neon' && s.synergy) {
        p.vy = 7.5;
        p.dashTimer = 0.22;
      }
    }

    if (p.dashTimer > 0) {
      p.dashTimer -= dt;
      p.vx = p.dashDx * DASH_SPEED * rules.speedMul;
      p.vz = p.dashDz * DASH_SPEED * rules.speedMul;
      s.trails.push({ x: p.x, y: p.y + 0.45, z: p.z, color: p.color, ttl: 0.24 });
    } else {
      const rate = 1 - Math.exp((p.grounded ? -16 : -4.5) * dt);
      const spd = stance < 1 ? moveSpd * stance : p.lantern ? moveSpd * 0.45 : p.tiny ? moveSpd * 0.85 : moveSpd * (level.open ? p.pace : 1);
      p.vx += (inp.x * spd - p.vx) * rate;
      p.vz += (inp.z * spd - p.vz) * rate;
    }

    // Boss gale pull
    const b = level.boss;
    if (b && b.awake && b.suctionActive && b.state === 'sweep' && p.dashTimer <= 0) {
      const dx = b.x - p.x, dz = b.z - p.z, dist = Math.hypot(dx, dz);
      if (dist > 1.6 && dist < 11) {
        const pull = (1.4 + (3 - b.hp) * 0.55) * dt;
        p.vx += (dx / dist) * pull * 2.2;
        p.vz += (dz / dist) * pull * 2.2;
      }
    }

    if (p.lantern) p.jumpBuf = 0;
    if (p.jumpBuf > 0 && (p.coyote > 0 || p.canDoubleJump)) {
      const second = p.coyote <= 0;
      if (second) p.canDoubleJump = false;
      p.vy = second ? Math.max(p.vy, DOUBLE_JUMP_SPEED) : JUMP_SPEED; p.grounded = false; p.coyote = 0; p.jumpBuf = 0;
    }

    if (inp.power && !p.prev.power) {
      if (p.role === 'stitch') fireSunBeam(s, p);
      else ringTidalWave(s, p);
    }
    if (p.role === 'stitch') {
      const holding = inp.alt && !moving && p.grounded;
      const before = p.recallHold;
      p.recallHold = holding ? p.recallHold + dt : 0;
      if (holding && before < RECALL_HOLD && p.recallHold >= RECALL_HOLD && s.nails.length) {
        const under = (n) => s.players.some((q) => q !== p && q.grounded && Math.abs(q.x - n.x) < 1.2 && Math.abs(q.z - n.z) < 1.0 && Math.abs(q.y - n.y) < 0.3);
        s.nails = s.nails.filter(under);
        say(s, 'Prisms recalled!', "Light-Prisms recalled!", 'lumen', 'ch2_recall');
      }
    }
    if (inp.alt && !p.prev.alt && !moving && p.grounded) {
      if (p.role === 'stitch') {
        // Recall needs a hold (handled above) so a stray tap can't drop Tide.
      } else {
        s.pings.push({ x: p.x, y: p.y + 1.3, z: p.z, color: p.color, ttl: 1.8 });
        say(s, `${p.name}: Over here!`, null, 'tide', 'tide_ping');
      }
    }

    // KITE: hold BEAM in the air to glide (forward over the open sea). Tide hangs on the rope behind.
    p.kite = (level.open ? p.role === 'stitch' : powerOf(level, p) === 'kite') && !!inp.power && !p.grounded && !(p.stun > 0);
    if (p.kite && !level.open && p.x < -11.5) p.vx = Math.max(p.vx, 7.2);
    const kiteL = s.players.find((q) => q.role === 'stitch');
    p.tow = p.role === 'patch' && !!kiteL?.kite && !p.grounded && Math.hypot(kiteL.x - p.x, kiteL.y - p.y, kiteL.z - p.z) < 5.5;
    if (p.tow) {
      p.vx = kiteL.vx + (kiteL.x - 1.3 - p.x) * 4; p.vy = kiteL.vy + (kiteL.y - 1.2 - p.y) * 4; p.vz = kiteL.vz + (kiteL.z - p.z) * 4;
    }
    const prevY = p.y;
    p.x += p.vx * dt;
    p.z = level.open ? p.z + p.vz * dt : clamp(p.z + p.vz * dt, -5.2, 5.2);
    if (p.dashTimer <= 0 && !p.tow) p.vy -= GRAVITY * rules.gravMul * dt;
    if (p.kite && p.vy < (level.gifts?.wings ? -0.9 : -1.3)) p.vy = level.gifts?.wings ? -0.9 : -1.3;
    // GUST updrafts lift anyone gliding (or hanging on the kite rope) inside them.
    if (p.kite || p.tow) for (const g of level.gusts || []) {
      if (Math.hypot(p.x - g.x, p.z - g.z) < g.r && p.y > g.y - 2.5 && p.y < g.y + 6.5) p.vy = Math.max(p.vy, 5.0);
    }
    // Storm clouds knock you down.
    for (const c of level.clouds || []) {
      if (!c.gone && Math.abs(p.x - c.x) < c.w / 2 && Math.abs(p.z - c.z) < c.d / 2 && Math.abs(p.y + 0.5 - c.y) < c.h / 2 && !(p.stun > 0)) {
        p.stun = 0.5; p.vy = -4; s.sparks.push({ x: p.x, y: p.y + 0.6, z: p.z, color: '#68e8ff', ttl: 0.5 });
      }
    }
    p.y += p.vy * dt;
    p.grounded = false;

    // Solid Storm-Salt barrier in Ch. 1 spans the pier until Tide shatters it!
    for (const c of level.crates) {
      if (!c.broken && c.id === 'saltTut' && Math.abs(p.x - c.x) < 1.1 && p.y < 4.8) {
        if (p.x < c.x) p.x = c.x - 1.1;
      }
    }

    // Solid walls (gates, railings, ice, dark doors). Push out along the shallower side.
    for (const w of level.walls || []) {
      if (!wallSolidFor(w, p, level) || p.y > w.y + w.h || p.y + 1.2 < w.y) continue;
      const ox = w.w / 2 + 0.3 - Math.abs(p.x - w.x), oz = w.d / 2 + 0.3 - Math.abs(p.z - w.z);
      if (ox > 0 && oz > 0) {
        if (ox < oz) { p.x += Math.sign(p.x - w.x || -1) * ox; p.vx = 0; }
        else { p.z += Math.sign(p.z - w.z || 1) * oz; p.vz = 0; }
      }
    }
    // Tempest-9's body is solid below its core.
    const bb = level.boss;
    if (bb && bb.state !== 'defeated' && p.y < bb.coreY - 0.3 && !(p.tiny && level.windTimer > 0)) {
      const dx = p.x - bb.x, dz = p.z - bb.z, d = Math.hypot(dx, dz);
      if (d < 1.3) { const k = d > 0.01 ? 1.3 / d : 0; p.x = bb.x + (d > 0.01 ? dx * k : 1.3); p.z = bb.z + dz * k; }
    }
    // Funnel onto the lane as you reach it (the deck before it is wide), then hold it.
    // Each hero keeps its own half of the lane so neither hides the other from the side camera.
    if (lane) { const zc = p.role === 'stitch' ? -0.8 : 0.8; p.z = p.x > (lane.lane0 ?? lane.x0) ? zc : p.z + (zc - p.z) * Math.min(1, dt * 9); }
    // Heroes don't stand inside each other.
    if (other && Math.abs(p.y - other.y) < 0.9) {
      const dx = p.x - other.x, dz = p.z - other.z, d = Math.hypot(dx, dz);
      if (d < 0.6) { const push = (0.6 - d) / 2, ux = d > 0.01 ? dx / d : (p.role === 'stitch' ? -1 : 1), uz = d > 0.01 ? dz / d : 0; p.x += ux * push; p.z += uz * push; }
    }

    for (const box of boxes) {
      const top = box.y + box.h / 2;
      if (Math.abs(p.x - box.x) <= box.w / 2 + 0.28 && Math.abs(p.z - box.z) <= box.d / 2 + 0.28) {
        if (p.vy <= 0 && prevY >= top - 0.35 && p.y <= top) {
          p.y = top; p.vy = 0; p.grounded = true; p.canDoubleJump = true; p.groundBox = box;
        }
      }
    }

    openMove(s, p, inp, dt);

    // Rideable spinning Clockwork Gears (stand & rotate along with the gear teeth!)
    for (const g of level.gears || []) {
      const top = g.y + 0.22;
      const dist = Math.hypot(p.x - g.x, p.z - g.z);
      if (dist <= g.r + 0.25 && p.vy <= 0 && prevY >= top - 0.38 && p.y <= top) {
        p.y = top; p.vy = 0; p.grounded = true; p.canDoubleJump = true;
        const rx = p.x - g.x, rz = p.z - g.z;
        const da = g.speed * dt;
        p.x = g.x + rx * Math.cos(da) - rz * Math.sin(da);
        p.z = clamp(g.z + rx * Math.sin(da) + rz * Math.cos(da), -5.2, 5.2);
      }
    }

    // Joyful Partner Head-Bounce (Mario / It Takes Two co-op springboard!)
    // In the harbour lower, and only off a partner who is standing, so two heroes can't bounce each other over the sea wall.
    if (!p.grounded && p.vy < -1.0 && other && (!level.lenses || other.grounded) && Math.hypot(p.x - other.x, p.z - other.z) < 0.75 && p.y > other.y + 0.5 && p.y < other.y + 1.35) {
      p.vy = JUMP_SPEED * (level.lenses ? 0.95 : 1.28) * rules.springMul;
      p.canDoubleJump = !level.lenses;
      s.fx.spring++;
      s.sparks.push({ x: p.x, y: p.y, z: p.z, color: '#68ffcf', ttl: 0.4 });
      gag(s, 'bonk', s.players.indexOf(p), s.players.indexOf(other));
    }

    // Collectible Star-Motes along jump arcs
    for (const m of level.motes || []) {
      const pullR = s.synergy ? 2.2 : 1.35;
      if (!m.taken && Math.hypot(p.x - m.x, p.z - m.z) < pullR && Math.abs(p.y + 0.5 - m.y) < 1.6) {
        m.taken = true;
        p.stats.combos++;
        if (s.variant === 'neon') p.dashCd = 0;
        s.fx.mote++;
        s.sparks.push({ x: m.x, y: m.y, z: m.z, color: '#ffe875', ttl: 0.45 });
      }
    }

    // Enemy interactions: Dash-stun, Head-stomp KO, or gentle bump!
    for (const e of level.enemies || []) {
      if (e.state === 'ko' || e.state === 'hidden') continue;
      const d = Math.hypot(p.x - e.x, p.z - e.z);
      if (d < 1.05 && Math.abs(p.y - e.y) < 1.25) {
        const stomping = p.vy < -1.2 && prevY > e.y + 0.55;
        if (p.dashTimer > 0) {
          if (e.state === 'stunned' || s.variant === 'crafted') {
            e.state = 'ko'; e.timer = 9.0; p.stats.combos += 2; s.fx.ko++;
          } else {
            e.state = 'stunned'; e.timer = 5.0; p.stats.combos++;
          }
          s.sparks.push({ x: e.x, y: e.y + 0.6, z: e.z, color: p.color, ttl: 0.55 });
        } else if (stomping) {
          p.vy = JUMP_SPEED * 1.18 * rules.springMul;
          p.canDoubleJump = true;
          if (e.state === 'stunned' || s.variant === 'crafted') {
            e.state = 'ko'; e.timer = 9.0; p.stats.combos += 2; s.fx.ko++;
          } else {
            e.state = 'stunned'; e.timer = 5.0; p.stats.combos++;
          }
          s.fx.spring++;
          s.sparks.push({ x: e.x, y: e.y + 0.6, z: e.z, color: '#68ffcf', ttl: 0.5 });
        } else if (e.state === 'patrol') {
          const pushX = d > 0.05 ? (p.x - e.x) / d : -1;
          const pushZ = d > 0.05 ? (p.z - e.z) / d : 0;
          p.vx = pushX * 5.8; p.vz = pushZ * 5.8; p.vy = 5.2; p.grounded = false;
        }
      }
    }

    for (const sp of level.springs) {
      if (Math.hypot(p.x - sp.x, p.z - sp.z) < sp.r && Math.abs(p.y - sp.y) < 0.85 && p.vy <= 1) {
        p.vy = (sp.power || SPRING_SPEED) * rules.springMul; p.grounded = false; p.canDoubleJump = false;
        s.fx.spring++;
        s.sparks.push({ x: sp.x, y: sp.y + 0.3, z: sp.z, color: '#68f0ff', ttl: 0.45 });
      }
    }

    for (const sw of level.switches) {
      if (!sw.triggered && Math.hypot(p.x - sw.x, p.z - sw.z) < sw.r && Math.abs(p.y - sw.y) < 1.2) {
        sw.triggered = true;
        const plat = level.platforms.find((pl) => pl.id === sw.opens);
        if (plat) plat.active = true;
        say(s, 'Walkway lowered!', "Tower bell rung! The walkway is down — let's unlock the Solar Sea-Gate together!", 'lumen', 'ch1_walkway');
      }
    }

    const cpBlocked = (level.noCheckpoint || []).some(([a, b]) => p.x > a && p.x < b) || (other && other.x < p.x - 8);
    if (p.grounded && p.y < 1.5 && p.x > level.checkpoint.x + 6 && !cpBlocked) {
      // Keep the respawn point back from the edge of the ground you stood on, so you don't drop straight off it again.
      const g = p.groundBox && Math.abs(p.groundBox.y + p.groundBox.h / 2 - p.y) < 0.05 ? p.groundBox : null;
      const inside = (v, c, half) => (half > CP_MARGIN ? clamp(v, c - half + CP_MARGIN, c + half - CP_MARGIN) : c);
      level.checkpoint = { x: g ? inside(p.x, g.x, g.w / 2) : p.x, y: p.y + 0.5, z: clamp(g ? inside(p.z, g.z, g.d / 2) : p.z, -1.8, 1.8) };
    }

    if (p.y < -5.5 && !level.open) {
      p.stats.falls++;
      p.x = level.checkpoint.x; p.y = level.checkpoint.y + 1.0;
      p.z = clamp((level.checkpoint.z || 0) + (p.role === 'stitch' ? -0.9 : 0.9), -2.4, 2.4);
      p.vx = p.vy = p.vz = 0;
    }
    p.prev = { ...inp };
  }

  stepCombos(s, dt);
  updateChase(s, dt);
  updateView(s);
  updateGags(s, dt);
  updatePads(s);

  updateGlide(s, dt);
  // Boss AI + telegraphed lightning strikes (Ch. 3)
  const b = level.boss;
  if (b && !b.awake && s.players.every((p) => p.x > -11.0 && p.grounded)) {
    b.awake = true; b.strikeTimer = 2.5;
    say(s, 'Tempest-9!', 'We made it! Now for the storm machine!', 'lumen', null);
  }
  if (b && b.awake && b.state === 'sweep') {
    const L = s.players.find((q) => q.role === 'stitch');
    // Clockwork phase: tiny Lumen runs into the vent while Tide keeps the boss's gears wound.
    if (b.hp === 2 && L.tiny && level.windTimer > 0 && Math.hypot(L.x - b.x, L.z - b.z) < 1.0 && L.y < 1.0) { L.tiny = false; L.vz = 6; L.vy = 7; bossHit(s); }
    // Storm phase: Lumen rides Tide's updraft on the kite up to the floating core.
    else if (b.hp === 1 && Math.hypot(L.x - b.x, L.y + 0.5 - b.coreY, L.z - b.z) < 1.7) bossHit(s);
  }
  if (b && b.awake && b.state !== 'defeated') {
    if (b.state === 'sweep') {
      b.angle = Math.sin(s.time * (1.2 + (3 - b.hp) * 0.45)) * 0.9;
      b.suctionActive = true;
      b.strikeTimer -= dt;
      if (b.strikeTimer <= 0 && !b.big) {
        b.strikeTimer = Math.max(1.8, 3.4 - (3 - b.hp) * 0.65);
        b.strikeCount = (b.strikeCount || 0) + 1;
        const ti = Math.floor(s.time) % 2, target = s.players[ti];
        if (b.strikeCount % 3 === 0) {
          // Save Your Partner: a big charged strike that follows its target until the last moment.
          b.big = { target: ti, x: target.x, z: target.z, r: 2.4, ttl: 2.4 };
          say(s, `Big strike on ${target.role === 'stitch' ? 'Lumen' : 'Tide'}!`, target.role === 'stitch' ? "Lumen, it's charging at you! Tide — bubble or beam, quick!" : "It's aiming at Tide! Lumen, blind it — or Tide, bubble up!", 'boss', null);
        } else {
          b.hazards.push({ x: clamp(target.x, -8, 8), z: clamp(target.z, -1, 4.5), r: 1.5, ttl: 1.35, struck: false });
        }
      }
    } else {
      b.stateTimer -= dt;
      if (b.stateTimer <= 0) {
        b.state = 'sweep'; b.suctionActive = true;
        s.nails = s.nails.filter((n) => n.targetId !== 'boss-latch');
      }
    }
    if (b.big) {
      const big = b.big, target = s.players[big.target];
      big.ttl -= dt;
      if (big.ttl > 0.8) { big.x = target.x; big.z = target.z; }
      if (big.ttl <= 0) {
        b.big = null;
        if (target.bubble > 0) {
          s.sparks.push({ x: target.x, y: target.y + 0.8, z: target.z, color: '#5ce8ff', ttl: 0.6 });
          say(s, 'Blocked!', "The bubble held!", 'tide', null);
        } else if (Math.hypot(target.x - big.x, target.z - big.z) < big.r && target.y < 1.6) {
          target.stun = 1.6; target.vy = 7.5; target.vz = 5.5;
          if (b.hp < b.maxHp && b.state === 'sweep') b.hp++;
          s.sparks.push({ x: big.x, y: 0.4, z: big.z, color: '#ff466e', ttl: 0.7 });
          say(s, 'Direct hit!', "HA! The storm feeds on your mistakes!", 'boss', null);
        }
      }
    }
    for (let i = b.hazards.length - 1; i >= 0; i--) {
      const h = b.hazards[i];
      h.ttl -= dt;
      if (h.ttl <= 0.25 && !h.struck) {
        h.struck = true;
        s.sparks.push({ x: h.x, y: 0.4, z: h.z, color: '#68e8ff', ttl: 0.4 });
        for (const p of s.players) {
          if (Math.hypot(p.x - h.x, p.z - h.z) < h.r && p.y < 1.2) {
            p.vy = 6.5; p.vz = 4.5; // gentle knockback, never frustrating instant death
          }
        }
      }
      if (h.ttl <= 0) b.hazards.splice(i, 1);
    }
  }

  if (s.chapter < 3 && level.goal.unlocked) {
    const bothAtGoal = s.players.every((p) => Math.hypot(p.x - level.goal.x, p.z - level.goal.z) < level.goal.r + 1.5);
    if (bothAtGoal) {
      s.phase = 'chapterClear'; s.phaseTime = 2.6;
      say(s, `Chapter ${s.chapter} Complete!`, s.chapter === 1 ? "Star-Shard secured! Higher up the lighthouse we go!" : "Two shards down — only Tempest-9 left at the Storm Crown!", 'lumen', s.chapter === 1 ? 'ch1_clear' : 'ch2_clear');
    }
  }
}

export function snapshot(s) {
  return {
    kind: 'coop',
    variant: s.variant || 'coastal',
    synergy: !!s.synergy,
    phase: s.phase,
    paused: !!s.paused,
    time: s.time,
    chapter: s.chapter,
    chapterTitle: s.chapterTitle,
    story: s.story,
    speaker: s.speaker,
    voiceId: s.voiceId,
    event: s.event,
    call: s.call,
    objective: currentObjective(s),
    view: s.view || 'diorama', viewAt: s.viewAt || 0, viewDir: s.viewDir || 0,
    friend: s.friend || null, friendUsed: !!s.friendUsed, friendEvent: s.friendEvent ? { ...s.friendEvent } : null,
    scene: s.scene ? { id: s.scene.id, t: s.scene.t, dur: s.scene.dur } : null,
    chase: s.level.chase ? { active: s.level.chase.active, done: s.level.chase.done, waveX: s.level.chase.waveX, caught: s.level.chase.caught } : null,
    players: s.players.map((p) => ({
      id: p.id, name: p.name, role: p.role, color: p.color, bot: p.bot, x: p.x, y: p.y, z: p.z, vx: p.vx, vy: p.vy, vz: p.vz,
      facing: p.facing, grounded: p.grounded, powerAnim: p.powerAnim, dashAnim: p.dashAnim || 0, stats: { ...p.stats },
      stun: p.stun || 0, bubble: p.bubble || 0, lantern: !!p.lantern, tiny: !!p.tiny, power: powerOf(s.level, p),
      kite: !!p.kite, tow: !!p.tow,
    })),
    level: {
      platforms: s.level.platforms.map((p) => ({ ...p })),
      crystals: (s.level.crystals || []).map((p) => ({ ...p })),
      plates: s.level.plates.map((p) => ({ ...p })),
      seesaws: s.level.seesaws.map((p) => ({ ...p })),
      switches: s.level.switches.map((p) => ({ ...p })),
      latches: s.level.latches.map((p) => ({ ...p })),
      springs: s.level.springs.map((p) => ({ ...p })),
      crates: s.level.crates.map((p) => ({ ...p })),
      gears: (s.level.gears || []).map((g) => ({ ...g })),
      motes: (s.level.motes || []).map((m) => ({ ...m })),
      enemies: (s.level.enemies || []).map((e) => ({ ...e })),
      pegSockets: (s.level.pegSockets || []).map((p) => ({ ...p })),
      pegWall: s.level.pegWall ? { ...s.level.pegWall } : null,
      goal: { ...s.level.goal },
      walls: (s.level.walls || []).map((w) => ({ ...w })),
      pumps: (s.level.pumps || []).map((q) => ({ ...q })),
      pool: s.level.pool ? { ...s.level.pool } : null,
      liftTimer: s.level.liftTimer || 0,
      liftTime: s.level.liftTime || 0,
      mirrorRig: s.level.mirrorRig ? {
        ...s.level.mirrorRig, mirrors: s.level.mirrorRig.mirrors.map((m) => ({ ...m })),
        lock: { ...s.level.mirrorRig.lock }, storm: { ...s.level.mirrorRig.storm },
      } : null,
      bells: (s.level.bells || []).map((b) => ({ ...b, lights: [...b.lights] })),
      lanternRadius: s.level.lanternRadius || 0,
      keys: (s.level.keys || []).map((k) => ({ ...k })),
      pads: (s.level.pads || []).map((q) => ({ ...q, opens: [...q.opens] })),
      windTimer: s.level.windTimer || 0, windTime: s.level.windTime || 0,
      views: (s.level.views || []).map((v) => ({ id: v.id, x0: v.x0, dir: v.dir || 0 })),
      clouds: (s.level.clouds || []).map((c) => ({ ...c })),
      cages: (s.level.cages || []).map((c) => ({ ...c })),
      gusts: (s.level.gusts || []).map((g) => ({ ...g })),
      boss: s.level.boss ? { ...s.level.boss, big: s.level.boss.big ? { ...s.level.boss.big } : null, hazards: s.level.boss.hazards.map((h) => ({ ...h })) } : null,
    },
    nails: s.nails.map((n) => ({ ...n })),
    beams: s.beams.map((b) => ({ ...b })),
    waves: s.waves.map((w) => ({ ...w })),
    trails: (s.trails || []).map((t) => ({ ...t })),
    pings: s.pings.map((p) => ({ ...p })),
    sparks: s.sparks.map((p) => ({ ...p })),
    fx: { ...s.fx },
    gags: gagsOut(s), combo: combosOut(s),
  };
}

// Compact 30 Hz wire frame: omits static geometry so TV frames are ~70% smaller & faster!
export function compactFrame(s) {
  const r = (v) => Math.round(v * 100) / 100;
  return {
    kind: 'coop',
    compact: true,
    variant: s.variant || 'coastal',
    synergy: !!s.synergy,
    phase: s.phase,
    paused: !!s.paused,
    chapter: s.chapter,
    event: s.event,
    call: s.call,
    story: s.story,
    speaker: s.speaker,
    voiceId: s.voiceId,
    objective: currentObjective(s),
    view: s.view || 'diorama', viewAt: s.viewAt || 0, viewDir: s.viewDir || 0,
    friend: s.friend || null, friendUsed: !!s.friendUsed, friendEvent: s.friendEvent ? { ...s.friendEvent } : null,
    scene: s.scene ? { id: s.scene.id, t: r(s.scene.t), dur: s.scene.dur } : null,
    chase: s.level.chase ? { active: s.level.chase.active, done: s.level.chase.done, waveX: r(s.level.chase.waveX), caught: s.level.chase.caught } : null,
    players: s.players.map((p) => ({
      id: p.id, role: p.role, bot: p.bot,
      x: r(p.x), y: r(p.y), z: r(p.z), vx: r(p.vx), vy: r(p.vy), vz: r(p.vz),
      facing: r(p.facing), grounded: p.grounded, powerAnim: r(p.powerAnim), dashAnim: r(p.dashAnim || 0),
      stun: r(p.stun || 0), bubble: r(p.bubble || 0), lantern: !!p.lantern, tiny: !!p.tiny, power: powerOf(s.level, p),
      kite: !!p.kite, tow: !!p.tow,
    })),
    clouds: (s.level.clouds || []).map((c) => c.gone),
    glideFails: s.level.glide?.fails ?? null,
    gusts: (s.level.gusts || []).map((g) => ({ x: r(g.x), y: r(g.y), z: r(g.z), r: g.r, ttl: r(g.ttl) })),
    wind: r(s.level.windTimer || 0),
    pads: (s.level.pads || []).map((q) => q.done),
    walls: (s.level.walls || []).map((w) => !!w.open),
    liftTimer: r(s.level.liftTimer || 0),
    mirrors: s.level.mirrorRig ? s.level.mirrorRig.mirrors.map((m) => m.o) : [],
    mirrorLock: s.level.mirrorRig ? [s.level.mirrorRig.lock.lit, s.level.mirrorRig.storm.tripped] : null,
    bells: (s.level.bells || []).map((b) => b.rung),
    activePlats: s.level.platforms.filter((p) => p.active !== false).map((p) => p.id),
    crystals: (s.level.crystals || []).map((c) => c.charged),
    seesaws: s.level.seesaws.map((sw) => r(sw.tilt)),
    switches: s.level.switches.map((sw) => sw.triggered),
    latches: s.level.latches.map((l) => [l.pinned, l.locked, r(l.phase)]),
    crates: s.level.crates.map((c) => c.broken),
    gears: (s.level.gears || []).map((g) => r(g.angle)),
    motes: (s.level.motes || []).map((m) => m.taken),
    enemies: (s.level.enemies || []).map((e) => [r(e.x), r(e.y), r(e.z), r(e.facing), e.state]),
    goalOpen: s.level.goal.unlocked,
    boss: s.level.boss ? {
      hp: s.level.boss.hp, maxHp: s.level.boss.maxHp, angle: r(s.level.boss.angle), awake: !!s.level.boss.awake, coreY: s.level.boss.coreY,
      state: s.level.boss.state, suctionActive: s.level.boss.suctionActive,
      big: s.level.boss.big ? { target: s.level.boss.big.target, x: r(s.level.boss.big.x), z: r(s.level.boss.big.z), r: s.level.boss.big.r, ttl: r(s.level.boss.big.ttl) } : null,
      hazards: s.level.boss.hazards.map((h) => ({ x: r(h.x), z: r(h.z), r: h.r, ttl: r(h.ttl), struck: h.struck })),
    } : null,
    nails: s.nails.map((n) => ({ id: n.id, x: r(n.x), y: r(n.y), z: r(n.z) })),
    beams: s.beams.map((b) => ({ x0: r(b.x0), y0: r(b.y0), z0: r(b.z0), x1: r(b.x1), y1: r(b.y1), z1: r(b.z1), ttl: r(b.ttl) })),
    waves: s.waves.map((w) => ({ x: r(w.x), y: r(w.y), z: r(w.z), r: r(w.r), ttl: r(w.ttl) })),
    trails: (s.trails || []).slice(-8).map((t) => ({ x: r(t.x), y: r(t.y), z: r(t.z), color: t.color, ttl: r(t.ttl) })),
    pings: s.pings.map((p) => ({ x: r(p.x), y: r(p.y), z: r(p.z), color: p.color, ttl: r(p.ttl) })),
    sparks: s.sparks.map((p) => ({ x: r(p.x), y: r(p.y), z: r(p.z), color: p.color, ttl: r(p.ttl) })),
    fx: { ...s.fx },
    gags: gagsOut(s), combo: combosOut(s),
  };
}

export function adventureResults(s) {
  const totalCombos = s.players.reduce((n, p) => n + p.stats.combos, 0);
  return s.players.map((p) => ({
    id: p.id,
    name: `${p.name} (${p.role === 'stitch' ? 'Sun-Beam' : 'Tidal Bell'})`,
    color: p.color,
    bot: p.bot,
    score: p.stats.combos + p.stats.nails + p.stats.smashes,
    unit: 'co-op pts',
    stats: { ...p.stats, totalCombos, seconds: Math.round(s.time), chapter: s.chapter },
  }));
}
