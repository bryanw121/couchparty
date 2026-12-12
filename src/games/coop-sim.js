// Deterministic 60 Hz co-op simulation for Lumen & Tide: The Clockwork Lighthouse.
// Features an intuitive, ramped-up onboarding flow (inspired by It Takes Two / Split Fiction),
// 3 handcrafted chapters, telegraphed 3-phase Tempest-9 boss, and compact wire snapshots.

export const GRAVITY = 24;
export const MOVE_SPEED = 6.6;
export const JUMP_SPEED = 10.4;
export const SPRING_SPEED = 14.8;
export const DASH_SPEED = 15.8;
// Second jump is weaker than the first so a double jump can't skip the seesaw / prism puzzles.
export const DOUBLE_JUMP_SPEED = 7.0;
export const RECALL_HOLD = 0.6; // seconds Lumen must hold ALT (standing still) to recall prisms
export const BOSS_BEAM_RANGE = 5.5;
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
};

function makeChapter(chapter) {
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
      ],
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
        { id: 'gate1', x: 20.4, y: 1.65, z: 0, r: 1.3, pinned: false, locked: false, phase: 0 },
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
      goal: { x: 26.6, y: 0.2, z: 0, r: 1.8, unlocked: false },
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
      ],
      crystals: [],
      plates: [],
      seesaws: [],
      switches: [],
      latches: [
        { id: 'relay2', x: 23.0, y: 1.85, z: -1.2, r: 1.3, pinned: false, locked: false, phase: 0 },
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
      ],
      pegSockets: [
        { x: 0.6, y: 1.85, z: -2.65 },
        { x: 2.7, y: 3.25, z: -2.65 },
      ],
      pegWall: { xMin: -2.0, xMax: 5.2, yMin: 0.8, yMax: 4.4, z: -3.2 },
      goal: { x: 26.8, y: 0.7, z: 0, r: 1.8, unlocked: false },
      boss: null,
    };
  }
  // Chapter 3: Showdown with Tempest-9 (telegraphed lightning strikes + patrol minions + 2-step co-op takedown!)
  return {
    spawn: [{ x: -5.4, y: 0.6, z: 2.8 }, { x: 5.4, y: 0.6, z: 2.8 }],
    checkpoint: { x: 0, y: 0.6, z: 3.0 },
    platforms: [
      { id: 'arena', x: 0, y: -0.5, z: 0.5, w: 22.4, h: 1.0, d: 12.8, kind: 'stone' },
    ],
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
      angle: 0,
      state: 'sweep', // sweep | jammed | hurt | defeated
      stateTimer: 0,
      suctionActive: true,
      latchX: 0, latchY: 1.25, latchZ: -0.7,
      coreY: 2.35,
      strikeTimer: 3.6,
      hazards: [], // { x, z, r, ttl, struck }
    },
  };
}

export function createAdventure(humans = [], startChapter = 1, startVariant = 'coastal') {
  const ch = [1, 2, 3].includes(Number(startChapter)) ? Number(startChapter) : 1;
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
    input: cleanInput(), prev: cleanInput(), lastInput: -100,
    stats: { nails: 0, smashes: 0, combos: 0, falls: 0 },
  }));
  const info = CHAPTER_INFO[ch];
  return {
    kind: 'coop',
    variant,
    phase: 'playing', // playing | chapterClear | victory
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
  const info = CHAPTER_INFO[ch];
  s.chapterTitle = info.title;
  say(s, info.title, info.intro, info.speaker, info.voiceId);
  for (let i = 0; i < 2; i++) {
    const p = s.players[i];
    p.x = level.spawn[i].x; p.y = level.spawn[i].y; p.z = level.spawn[i].z;
    p.vx = p.vy = p.vz = 0; p.grounded = false; p.powerAnim = 0; p.dashTimer = 0; p.dashAnim = 0;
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
  if (s.phase === 'victory') return null;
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
    return { x: l.goal.x, y: l.goal.y + 2.2, z: l.goal.z, who: 'both', action: 'GO', label: 'BOTH: ENTER PORTAL' };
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
    return { x: l.goal.x, y: l.goal.y + 2.2, z: l.goal.z, who: 'both', action: 'GO', label: 'BOTH: RIDE BEACON LIFT' };
  }
  const b = l.boss;
  if (b && b.state !== 'defeated') {
    if (b.state === 'jammed') return { x: b.x, y: b.coreY + 1.2, z: b.z, who: 'tide', action: 'WAVE', label: 'TIDE: JUMP & WAVE THE CORE!' };
    if (b.state === 'hurt') return { x: b.x, y: b.coreY + 1.2, z: b.z, who: 'both', action: 'WAIT', label: 'TEMPEST-9 STUNNED — GET READY!' };
    return { x: b.latchX, y: b.latchY + 1.1, z: b.latchZ, who: 'lumen', action: 'BEAM', label: 'LUMEN: BEAM STORM-SHIELD!' };
  }
  return null;
}

function fireSunBeam(s, lumen) {
  if (lumen.powerCd > 0) return;
  lumen.powerCd = 0.34;
  lumen.powerAnim = 0.34;
  lumen.stats.nails++;
  const level = s.level;
  let tx = lumen.x + Math.cos(lumen.facing) * 5.0;
  let ty = lumen.y + 0.7;
  let tz = lumen.z + Math.sin(lumen.facing) * 5.0;
  let targetId = null;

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
  if (!targetId && level.boss && level.boss.state === 'sweep') {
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
  tide.powerCd = 0.40;
  tide.powerAnim = 0.36;
  tide.stats.smashes++;
  s.fx.wave++;
  s.waves.push({ x: tide.x, y: tide.y + 0.25, z: tide.z, r: 0.4, maxR: 3.4, ttl: 0.42 });
  s.sparks.push({ x: tide.x, y: tide.y + 0.3, z: tide.z, color: '#5ce8ff', ttl: 0.45 });
  const level = s.level;
  const lumen = s.players[0];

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
      level.goal.unlocked = true;
      tide.stats.combos++; lumen.stats.combos++;
      for (const n of s.nails) if (n.targetId === l.id) n.driven = true;
      say(s, 'Star-Shard recovered!', "Gate unlocked! Race you into the portal!", 'tide', 'ch1_gate_open');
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
    b.hp = Math.max(0, b.hp - 1);
    tide.stats.combos++; lumen.stats.combos++;
    s.nails = s.nails.filter((n) => n.targetId !== 'boss-latch');
    s.sparks.push({ x: b.x, y: b.coreY, z: b.z, color: '#ff4da6', ttl: 0.8 });
    tide.vy = 8.8; tide.vz = 5.2;
    if (b.hp <= 0) {
      b.state = 'defeated';
      b.suctionActive = false;
      b.hazards = [];
      level.goal.unlocked = true;
      s.phase = 'victory';
      s.phaseTime = 0;
      say(s, 'Lighthouse Beacon Restored!', "Tempest-9 is calmed! The Starlight Beacon shines across the sea again!", 'lumen', 'ch3_victory');
    } else {
      b.state = 'hurt';
      b.stateTimer = 1.9;
      say(s, `Thunder Core struck! (${b.hp} left)`, b.hp === 2 ? "Splashdown! Two more hits to calm the storm!" : "Bullseye! One last wave and the lighthouse is ours!", 'tide', b.hp === 2 ? 'ch3_hit1' : 'ch3_hit2');
    }
  }

  // 5. Smash / launch stunned Enemies (or cyan-shielded Neon enemies!)
  for (const e of level.enemies || []) {
    if (e.state !== 'ko' && Math.hypot(e.x - tide.x, e.z - tide.z) < 3.4) {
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
  const other = s.players.find((q) => q !== p);
  const level = s.level;
  let gx = other.x + (p.role === 'stitch' ? -1.4 : 1.4);
  let gz = other.z;
  let wantJump = false, wantPower = false, aim = null;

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
    } else {
      gx = level.goal.x; gz = level.goal.z;
    }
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
    power: wantPower && !p.prev.power,
    alt: false,
  };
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

  if (s.phase === 'chapterClear') {
    s.phaseTime -= dt;
    if (s.phaseTime <= 0) loadChapter(s, s.chapter + 1);
    return;
  }
  if (s.phase === 'victory') {
    s.phaseTime += dt;
    return;
  }

  const level = s.level;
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
    const inp = p.bot ? botAI(s, p) : (s.time - p.lastInput > 0.7 ? cleanInput() : p.input);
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
    const wantDash = (inp.dash && !p.prev.dash) || (inp.alt && !p.prev.alt && (moving || !p.grounded));
    if (wantDash && p.dashCd <= 0) {
      p.dashCd = 0.52;
      p.dashTimer = 0.17;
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
      p.vx += (inp.x * moveSpd - p.vx) * rate;
      p.vz += (inp.z * moveSpd - p.vz) * rate;
    }

    // Boss gale pull
    const b = level.boss;
    if (b && b.suctionActive && b.state === 'sweep' && p.dashTimer <= 0) {
      const dx = b.x - p.x, dz = b.z - p.z, dist = Math.hypot(dx, dz);
      if (dist > 1.6 && dist < 11) {
        const pull = (1.4 + (3 - b.hp) * 0.55) * dt;
        p.vx += (dx / dist) * pull * 2.2;
        p.vz += (dz / dist) * pull * 2.2;
      }
    }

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

    const prevY = p.y;
    p.x += p.vx * dt;
    p.z = clamp(p.z + p.vz * dt, -5.2, 5.2);
    if (p.dashTimer <= 0) p.vy -= GRAVITY * rules.gravMul * dt;
    p.y += p.vy * dt;
    p.grounded = false;

    // Solid Storm-Salt barrier in Ch. 1 spans the pier until Tide shatters it!
    for (const c of level.crates) {
      if (!c.broken && c.id === 'saltTut' && Math.abs(p.x - c.x) < 1.1 && p.y < 4.8) {
        if (p.x < c.x) p.x = c.x - 1.1;
      }
    }

    for (const box of boxes) {
      const top = box.y + box.h / 2;
      if (Math.abs(p.x - box.x) <= box.w / 2 + 0.28 && Math.abs(p.z - box.z) <= box.d / 2 + 0.28) {
        if (p.vy <= 0 && prevY >= top - 0.35 && p.y <= top) {
          p.y = top; p.vy = 0; p.grounded = true; p.canDoubleJump = true;
        }
      }
    }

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
    if (!p.grounded && p.vy < -1.0 && other && Math.hypot(p.x - other.x, p.z - other.z) < 0.75 && p.y > other.y + 0.5 && p.y < other.y + 1.35) {
      p.vy = JUMP_SPEED * 1.28 * rules.springMul;
      p.canDoubleJump = true;
      s.fx.spring++;
      s.sparks.push({ x: p.x, y: p.y, z: p.z, color: '#68ffcf', ttl: 0.4 });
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
      if (e.state === 'ko') continue;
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

    if (p.grounded && p.y < 1.5 && p.x > level.checkpoint.x + 6) {
      level.checkpoint = { x: p.x, y: p.y + 0.5, z: clamp(p.z, -1.8, 1.8) };
    }

    if (p.y < -5.5) {
      p.stats.falls++;
      p.x = level.checkpoint.x; p.y = level.checkpoint.y + 1.0;
      p.z = clamp((level.checkpoint.z || 0) + (p.role === 'stitch' ? -0.9 : 0.9), -2.4, 2.4);
      p.vx = p.vy = p.vz = 0;
    }
    p.prev = { ...inp };
  }

  // Boss AI + telegraphed lightning strikes (Ch. 3)
  const b = level.boss;
  if (b && b.state !== 'defeated') {
    if (b.state === 'sweep') {
      b.angle = Math.sin(s.time * (1.2 + (3 - b.hp) * 0.45)) * 0.9;
      b.suctionActive = true;
      b.strikeTimer -= dt;
      if (b.strikeTimer <= 0) {
        b.strikeTimer = Math.max(1.8, 3.4 - (3 - b.hp) * 0.65);
        const target = s.players[Math.floor(s.time) % 2];
        b.hazards.push({ x: clamp(target.x, -8, 8), z: clamp(target.z, -1, 4.5), r: 1.5, ttl: 1.35, struck: false });
      }
    } else {
      b.stateTimer -= dt;
      if (b.stateTimer <= 0) {
        b.state = 'sweep'; b.suctionActive = true;
        s.nails = s.nails.filter((n) => n.targetId !== 'boss-latch');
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
    players: s.players.map(({ id, name, role, color, bot, x, y, z, vx, vy, vz, facing, grounded, powerAnim, dashAnim, stats }) => ({
      id, name, role, color, bot, x, y, z, vx, vy, vz, facing, grounded, powerAnim, dashAnim: dashAnim || 0, stats: { ...stats },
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
      boss: s.level.boss ? { ...s.level.boss, hazards: s.level.boss.hazards.map((h) => ({ ...h })) } : null,
    },
    nails: s.nails.map((n) => ({ ...n })),
    beams: s.beams.map((b) => ({ ...b })),
    waves: s.waves.map((w) => ({ ...w })),
    trails: (s.trails || []).map((t) => ({ ...t })),
    pings: s.pings.map((p) => ({ ...p })),
    sparks: s.sparks.map((p) => ({ ...p })),
    fx: { ...s.fx },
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
    players: s.players.map((p) => ({
      id: p.id, role: p.role, bot: p.bot,
      x: r(p.x), y: r(p.y), z: r(p.z), vx: r(p.vx), vy: r(p.vy), vz: r(p.vz),
      facing: r(p.facing), grounded: p.grounded, powerAnim: r(p.powerAnim), dashAnim: r(p.dashAnim || 0),
    })),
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
      hp: s.level.boss.hp, maxHp: s.level.boss.maxHp, angle: r(s.level.boss.angle),
      state: s.level.boss.state, suctionActive: s.level.boss.suctionActive,
      hazards: s.level.boss.hazards.map((h) => ({ x: r(h.x), z: r(h.z), r: h.r, ttl: r(h.ttl), struck: h.struck })),
    } : null,
    nails: s.nails.map((n) => ({ id: n.id, x: r(n.x), y: r(n.y), z: r(n.z) })),
    beams: s.beams.map((b) => ({ x0: r(b.x0), y0: r(b.y0), z0: r(b.z0), x1: r(b.x1), y1: r(b.y1), z1: r(b.z1), ttl: r(b.ttl) })),
    waves: s.waves.map((w) => ({ x: r(w.x), y: r(w.y), z: r(w.z), r: r(w.r), ttl: r(w.ttl) })),
    trails: (s.trails || []).slice(-8).map((t) => ({ x: r(t.x), y: r(t.y), z: r(t.z), color: t.color, ttl: r(t.ttl) })),
    pings: s.pings.map((p) => ({ x: r(p.x), y: r(p.y), z: r(p.z), color: p.color, ttl: r(p.ttl) })),
    sparks: s.sparks.map((p) => ({ x: r(p.x), y: r(p.y), z: r(p.z), color: p.color, ttl: r(p.ttl) })),
    fx: { ...s.fx },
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
