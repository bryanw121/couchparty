// Deterministic 60 Hz co-op simulation for Stitch & Patch (Nail & Hammer).
// Shared by the authoritative CouchParty room server and standalone /coop-solo.

export const GRAVITY = 24;
export const MOVE_SPEED = 6.2;
export const JUMP_SPEED = 9.8;
export const SPRING_SPEED = 14.6;
export const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, -1, 1) : 0);

export function cleanInput(m = {}) {
  let x = num(m.x), z = num(m.z);
  const len = Math.hypot(x, z);
  if (len > 1) { x /= len; z /= len; }
  return { x, z, jump: m.jump === true, power: m.power === true, alt: m.alt === true };
}

export const CHAPTER_INFO = {
  1: { title: 'Ch. 1 · The Foggy Pier', intro: "Lumen: 'The lighthouse beacon shattered!' · Tide: 'Ring the twin tide-bells together to raise the pier!'", goalX: 25.5 },
  2: { title: 'Ch. 2 · The Crystal Spiral', intro: "Lumen: 'Tempest-9 froze the stairs! I'll plant Light-Prisms!' · Tide: 'I'll shatter that Storm-Ice Shard!'", goalX: 26.5 },
  3: { title: 'Ch. 3 · The Storm Crown (Tempest-9)', intro: "Tempest-9: 'THE SKY BELONGS TO THE STORM!' · Lumen blinds its shield, Tide grounds the Thunder Core!", goalX: 0 },
};

function makeChapter(chapter) {
  if (chapter === 1) {
    return {
      spawn: [{ x: -7.5, y: 0.6, z: -1.4 }, { x: -7.5, y: 0.6, z: 1.4 }],
      checkpoint: { x: -7.5, y: 0.6 },
      platforms: [
        { id: 'start', x: -6.5, y: -0.5, z: 0, w: 7.5, h: 1.0, d: 7.6, kind: 'wood' },
        { id: 'bridge1', x: 0.5, y: -0.5, z: 0, w: 6.5, h: 0.4, d: 4.2, kind: 'ruler', active: false },
        { id: 'mid', x: 9.0, y: -0.5, z: 0, w: 10.8, h: 1.0, d: 7.6, kind: 'wood' },
        { id: 'toolboxShelf', x: 13.8, y: 3.4, z: -1.4, w: 5.6, h: 0.7, d: 4.4, kind: 'toolbox' },
        { id: 'ramp1', x: 11.0, y: 1.6, z: 1.8, w: 4.8, h: 0.4, d: 2.6, kind: 'ruler', active: false },
        { id: 'gateDeck', x: 22.8, y: -0.5, z: 0, w: 9.6, h: 1.0, d: 7.6, kind: 'wood' },
      ],
      plates: [
        { id: 'p1', x: -4.4, y: 0.05, z: -1.8, r: 1.05, pressed: false, group: 'bridge1' },
        { id: 'p2', x: -4.4, y: 0.05, z: 1.8, r: 1.05, pressed: false, group: 'bridge1' },
      ],
      seesaws: [
        { id: 's1', x: 9.2, y: 0.25, z: -1.4, w: 4.6, tilt: 0, cooldown: 0 },
      ],
      switches: [
        { id: 'rope1', x: 15.2, y: 4.0, z: -1.4, r: 1.1, triggered: false, opens: 'ramp1', label: 'Lower Ramp' },
      ],
      latches: [
        { id: 'gate1', x: 19.6, y: 1.6, z: 0, r: 1.2, pinned: false, locked: false, phase: 0 },
      ],
      springs: [
        { id: 'sp1', x: 16.5, y: 0.1, z: 2.0, r: 0.95, power: 13.2 },
      ],
      crates: [],
      pegWall: null,
      goal: { x: 25.5, y: 0.2, z: 0, r: 1.7, unlocked: false },
      boss: null,
    };
  }
  if (chapter === 2) {
    return {
      spawn: [{ x: -7.5, y: 0.6, z: -1.2 }, { x: -7.5, y: 0.6, z: 1.2 }],
      checkpoint: { x: -7.5, y: 0.6 },
      platforms: [
        { id: 'start', x: -6.2, y: -0.5, z: 0, w: 6.8, h: 1.0, d: 7.2, kind: 'wood' },
        { id: 'pegBase', x: 1.2, y: -0.5, z: 0, w: 7.6, h: 1.0, d: 7.2, kind: 'wood' },
        { id: 'jarShelf', x: 6.2, y: 4.1, z: -1.8, w: 6.2, h: 0.7, d: 3.6, kind: 'toolbox' },
        { id: 'springIsle', x: 13.5, y: 0.2, z: 0, w: 5.2, h: 0.8, d: 6.4, kind: 'metal' },
        { id: 'bridge2', x: 18.8, y: 0.2, z: 0, w: 5.2, h: 0.4, d: 3.8, kind: 'ruler', active: false },
        { id: 'liftDeck', x: 25.2, y: -0.3, z: 0, w: 7.8, h: 1.0, d: 7.2, kind: 'wood' },
      ],
      plates: [],
      seesaws: [],
      switches: [],
      latches: [
        { id: 'relay2', x: 22.8, y: 1.5, z: -1.6, r: 1.25, pinned: false, locked: false, phase: 0 },
      ],
      springs: [
        { id: 'sp2a', x: 9.2, y: 0.1, z: 1.5, r: 1.05, power: 14.5 },
        { id: 'sp2b', x: 15.2, y: 0.7, z: 0.0, r: 1.05, power: 13.8 },
      ],
      crates: [
        { id: 'fuseJar', x: 7.4, y: 4.95, z: -1.8, r: 1.05, broken: false, opens: 'bridge2', label: 'Power Fuse Jar' },
      ],
      pegWall: { xMin: -2.0, xMax: 5.2, yMin: 0.8, yMax: 4.4, z: -3.2 },
      goal: { x: 26.5, y: 0.4, z: 0, r: 1.7, unlocked: false },
      boss: null,
    };
  }
  // Chapter 3: Showdown with Suck-O-Matic 3000
  return {
    spawn: [{ x: -5.2, y: 0.6, z: 2.8 }, { x: 5.2, y: 0.6, z: 2.8 }],
    checkpoint: { x: 0, y: 0.6 },
    platforms: [
      { id: 'arena', x: 0, y: -0.5, z: 0.5, w: 22.0, h: 1.0, d: 12.6, kind: 'wood' },
    ],
    plates: [],
    seesaws: [],
    switches: [],
    latches: [],
    springs: [
      { id: 'spBossL', x: -4.2, y: 0.1, z: 0.8, r: 1.0, power: 13.8 },
      { id: 'spBossR', x: 4.2, y: 0.1, z: 0.8, r: 1.0, power: 13.8 },
    ],
    crates: [],
    pegWall: null,
    goal: { x: 0, y: 0.2, z: -3.8, r: 2.0, unlocked: false },
    boss: {
      x: 0, y: 0, z: -2.6,
      hp: 3, maxHp: 3,
      angle: 0,
      state: 'sweep', // sweep | jammed | hurt | defeated
      stateTimer: 0,
      suctionActive: true,
      latchX: 0, latchY: 1.15, latchZ: -0.6,
      coreY: 2.25,
    },
  };
}

export function createAdventure(humans = [], startChapter = 1) {
  const ch = [1, 2, 3].includes(Number(startChapter)) ? Number(startChapter) : 1;
  const level = makeChapter(ch);
  const players = [0, 1].map((i) => ({
    id: humans[i]?.id || (i === 0 ? 'bot-lumen' : 'bot-tide'),
    name: humans[i]?.name || (i === 0 ? 'Lumen' : 'Tide'),
    role: i === 0 ? 'stitch' : 'patch',
    color: i === 0 ? '#F5B841' : '#2CC4D6',
    bot: !humans[i],
    x: level.spawn[i].x, y: level.spawn[i].y, z: level.spawn[i].z,
    vx: 0, vy: 0, vz: 0,
    facing: 0, // radians, 0 = +X, PI/2 = +Z
    grounded: false, coyote: 0, jumpBuf: 0, canDoubleJump: true,
    powerCd: 0, powerAnim: 0,
    input: cleanInput(), prev: cleanInput(), lastInput: -100,
    stats: { nails: 0, smashes: 0, combos: 0, falls: 0 },
  }));
  const info = CHAPTER_INFO[ch];
  return {
    kind: 'coop',
    phase: 'playing', // loading | playing | chapterClear | victory
    paused: false,
    time: 0,
    phaseTime: 0,
    chapter: ch,
    chapterTitle: info.title,
    story: info.intro,
    event: 1,
    call: info.title,
    level,
    players,
    nails: [], // { id, x, y, z, vx, vz, pinned, driven, targetId, age }
    nextNailId: 1,
    pings: [], // { x, y, z, color, ttl }
    sparks: [], // { x, y, z, color, ttl }
  };
}

function say(s, call, story) {
  s.event++;
  s.call = call;
  if (story) s.story = story;
}

function loadChapter(s, ch) {
  const level = makeChapter(ch);
  s.chapter = ch;
  s.level = level;
  s.nails = [];
  s.pings = [];
  s.phase = 'playing';
  s.phaseTime = 0;
  const info = CHAPTER_INFO[ch];
  s.chapterTitle = info.title;
  say(s, info.title, info.intro);
  for (let i = 0; i < 2; i++) {
    const p = s.players[i];
    p.x = level.spawn[i].x; p.y = level.spawn[i].y; p.z = level.spawn[i].z;
    p.vx = p.vy = p.vz = 0; p.grounded = false; p.powerAnim = 0;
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

function fireNail(s, stitch) {
  if (stitch.powerCd > 0) return;
  stitch.powerCd = 0.35;
  stitch.powerAnim = 0.32;
  stitch.stats.nails++;
  if (s.nails.length >= 2) s.nails.shift();
  const level = s.level;
  // Auto-assist toward nearby latches, pegboard wall, or Vacuum Boss intake!
  let tx = stitch.x + Math.cos(stitch.facing) * 4.5;
  let ty = stitch.y + 0.65;
  let tz = stitch.z + Math.sin(stitch.facing) * 4.5;
  let targetId = null;

  for (const l of level.latches) {
    if (!l.locked && Math.hypot(l.x - stitch.x, l.z - stitch.z) < 7.5) {
      tx = l.x; ty = l.y; tz = l.z; targetId = l.id;
      l.pinned = true;
      say(s, 'Solar lock charged!', "Lumen: 'Charged the lock! Tide, ring your Tidal Bell to open it!'");
      break;
    }
  }
  if (!targetId && level.boss && level.boss.state === 'sweep') {
    const b = level.boss;
    if (Math.hypot(b.latchX - stitch.x, b.latchZ - stitch.z) < 9.5) {
      tx = b.latchX; ty = b.latchY; tz = b.latchZ; targetId = 'boss-latch';
      b.state = 'jammed';
      b.stateTimer = 7.0;
      b.suctionActive = false;
      stitch.stats.combos++;
      say(s, 'Storm-shield blinded!', "Lumen: 'Shield overloaded! Tide, leap up and douse the Thunder Core!'");
    }
  }
  if (!targetId && level.pegWall) {
    const pw = level.pegWall;
    if (stitch.x >= pw.xMin - 2 && stitch.x <= pw.xMax + 2 && Math.abs(stitch.z - pw.z) < 6.5) {
      const idx = s.nails.length;
      tx = idx === 0 ? 0.6 : 2.6;
      ty = idx === 0 ? 1.85 : 3.25;
      tz = pw.z + 0.55;
      targetId = 'peg-' + idx;
      say(s, 'Light-Prism placed!', "Lumen: 'Hop up my Light-Prisms, Tide!'");
    }
  }
  s.nails.push({ id: s.nextNailId++, x: tx, y: ty, z: tz, pinned: true, driven: false, targetId, age: 0 });
  s.sparks.push({ x: tx, y: ty, z: tz, color: '#8ef5ff', ttl: 0.45 });
}

function hammerSmash(s, patch) {
  if (patch.powerCd > 0) return;
  patch.powerCd = 0.42;
  patch.powerAnim = 0.36;
  patch.stats.smashes++;
  s.sparks.push({ x: patch.x, y: patch.y + 0.2, z: patch.z, color: '#ffd36b', ttl: 0.45 });
  const level = s.level;
  const stitch = s.players[0];

  // 1. Seesaw catapult launch!
  for (const sw of level.seesaws) {
    if (sw.cooldown <= 0 && Math.abs(patch.x - (sw.x - 1.4)) < 2.2 && Math.abs(patch.z - sw.z) < 2.0) {
      sw.tilt = 1; sw.cooldown = 0.8;
      if (Math.abs(stitch.x - (sw.x + 1.4)) < 2.5 && Math.abs(stitch.z - sw.z) < 2.2) {
        stitch.vy = 14.8; stitch.vx = 3.2; stitch.grounded = false;
        patch.stats.combos++; stitch.stats.combos++;
        say(s, 'Geyser launch!', "Tide: 'Ride the wave up to the Bell-Tower, Lumen!'");
      } else {
        say(s, 'Geyser rung!', "Tide: 'Stand on the far end of the plank, Lumen!'");
      }
    }
  }

  // 2. Ring charged Solar Locks open!
  for (const l of level.latches) {
    if (l.pinned && !l.locked && Math.hypot(l.x - patch.x, l.z - patch.z) < 3.4) {
      l.locked = true;
      level.goal.unlocked = true;
      patch.stats.combos++; stitch.stats.combos++;
      for (const n of s.nails) if (n.targetId === l.id) n.driven = true;
      say(s, 'Star-Shard recovered!', "Tide: 'Sea-gate is open! Let's climb higher!'");
    }
  }

  // 3. Shatter Storm-Ice crystal!
  for (const c of level.crates) {
    if (!c.broken && Math.hypot(c.x - patch.x, c.z - patch.z) < 2.6 && Math.abs(c.y - patch.y) < 2.2) {
      c.broken = true;
      const plat = level.platforms.find((pl) => pl.id === c.opens);
      if (plat) plat.active = true;
      patch.stats.combos++;
      say(s, 'Storm-Ice shattered!', "Tide: 'Shard freed! The crystal bridge is active!'");
    }
  }

  // 4. Douse blinded Tempest-9 Thunder Core!
  const b = level.boss;
  if (b && b.state === 'jammed' && Math.hypot(b.x - patch.x, b.z - patch.z) < 3.4 && patch.y > 0.7) {
    b.hp = Math.max(0, b.hp - 1);
    patch.stats.combos++; stitch.stats.combos++;
    s.nails = s.nails.filter((n) => n.targetId !== 'boss-latch');
    s.sparks.push({ x: b.x, y: b.coreY, z: b.z, color: '#ff4da6', ttl: 0.75 });
    patch.vy = 8.5; patch.vz = 5.0;
    if (b.hp <= 0) {
      b.state = 'defeated';
      b.suctionActive = false;
      level.goal.unlocked = true;
      s.phase = 'victory';
      s.phaseTime = 0;
      say(s, 'Lighthouse Beacon Restored!', "Lumen & Tide: 'Tempest-9 is calmed — the harbor ships are safe!'");
    } else {
      b.state = 'hurt';
      b.stateTimer = 1.8;
      say(s, `Thunder Core struck! (${b.hp} left)`, `Tide: 'Splashdown! ${b.hp} more wave${b.hp > 1 ? 's' : ''} to calm the storm!'`);
    }
  }
}

function botAI(s, p) {
  const other = s.players.find((q) => q !== p);
  const level = s.level;
  let gx = other.x + (p.role === 'stitch' ? -1.4 : 1.4);
  let gz = other.z;
  let wantJump = false, wantPower = false;

  if (s.chapter === 1) {
    const b1 = level.platforms.find((pl) => pl.id === 'bridge1');
    if (b1 && !b1.active) {
      const targetPlate = level.plates[p.role === 'stitch' ? 0 : 1];
      gx = targetPlate.x; gz = targetPlate.z;
    } else if (!level.switches[0].triggered) {
      const sw = level.seesaws[0];
      if (p.role === 'stitch') {
        if (p.y > 3.0) { gx = level.switches[0].x; gz = level.switches[0].z; }
        else { gx = sw.x + 1.4; gz = sw.z; }
      } else {
        gx = sw.x - 1.4; gz = sw.z;
        if (Math.abs(other.x - (sw.x + 1.4)) < 2.3 && Math.abs(p.x - gx) < 1.3) wantPower = true;
      }
    } else if (!level.latches[0].locked) {
      const l = level.latches[0];
      gx = l.x - 1.8; gz = l.z;
      if (p.role === 'stitch' && !l.pinned && Math.abs(p.x - l.x) < 5.5) wantPower = true;
      if (p.role === 'patch' && l.pinned && Math.abs(p.x - l.x) < 2.8) wantPower = true;
    } else {
      gx = level.goal.x; gz = level.goal.z;
    }
  } else if (s.chapter === 2) {
    const jar = level.crates[0];
    if (jar && !jar.broken) {
      if (p.role === 'stitch') {
        gx = 1.4; gz = -1.5;
        if (s.nails.length < 2 && Math.abs(p.x - gx) < 2.2) wantPower = true;
      } else if (s.nails.length >= 2) {
        if (p.y < 1.5) { gx = s.nails[0].x; gz = s.nails[0].z; wantJump = Math.abs(p.x - gx) < 1.5; }
        else if (p.y < 3.0) { gx = s.nails[1].x; gz = s.nails[1].z; wantJump = true; }
        else { gx = jar.x - 0.8; gz = jar.z; if (Math.hypot(p.x - jar.x, p.z - jar.z) < 2.0) wantPower = true; }
      }
    } else if (!level.latches[0].locked) {
      const l = level.latches[0];
      if (p.x < 11.5) { gx = level.springs[0].x; gz = level.springs[0].z; }
      else {
        gx = l.x - 1.6; gz = l.z;
        if (p.role === 'stitch' && !l.pinned && Math.abs(p.x - l.x) < 5.5) wantPower = true;
        if (p.role === 'patch' && l.pinned && Math.abs(p.x - l.x) < 2.8) wantPower = true;
      }
    } else {
      gx = level.goal.x; gz = level.goal.z;
    }
  } else if (s.chapter === 3 && level.boss) {
    const b = level.boss;
    if (p.role === 'stitch') {
      gx = -3.8; gz = 2.4;
      if (b.state === 'sweep' && Math.hypot(p.x - b.latchX, p.z - b.latchZ) < 8.5) wantPower = true;
    } else {
      if (b.state === 'jammed') {
        gx = b.x; gz = b.z + 1.4;
        if (Math.hypot(p.x - b.x, p.z - b.z) < 3.0) {
          if (p.y < 1.0) wantJump = true;
          else wantPower = true;
        }
      } else {
        gx = 4.2; gz = 2.5;
      }
    }
  }

  const dx = gx - p.x, dz = gz - p.z, d = Math.hypot(dx, dz);
  return {
    x: d > 0.35 ? clamp(dx / Math.max(1, d), -1, 1) : 0,
    z: d > 0.35 ? clamp(dz / Math.max(1, d), -1, 1) : 0,
    jump: wantJump || (d > 1.2 && Math.abs(dx) > 0.5 && p.vx === 0 && p.grounded),
    power: wantPower,
    alt: false,
  };
}

function activeColliders(s) {
  const boxes = [];
  for (const pl of s.level.platforms) {
    if (pl.active === false) continue;
    boxes.push({ x: pl.x, y: pl.y, z: pl.z, w: pl.w, h: pl.h, d: pl.d });
  }
  // Pinned nails on the pegboard act as solid stepping ledges!
  for (const n of s.nails) {
    if (n.pinned && n.targetId?.startsWith('peg-')) {
      boxes.push({ x: n.x, y: n.y - 0.12, z: n.z, w: 1.65, h: 0.24, d: 1.4 });
    }
  }
  return boxes;
}

export function step(s, dt = 1 / 60) {
  if (s.paused) return;
  dt = clamp(dt, 0, 1 / 30);
  s.time += dt;
  if (s.phase === 'loading') return;

  // Decay visual FX
  for (const arr of [s.pings, s.sparks]) {
    for (let i = arr.length - 1; i >= 0; i--) {
      arr[i].ttl -= dt;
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

  // Update latches & seesaws
  for (const l of level.latches) {
    if (!l.pinned && !l.locked) l.phase += dt * 2.2;
  }
  for (const sw of level.seesaws) {
    sw.cooldown = Math.max(0, sw.cooldown - dt);
    sw.tilt *= Math.exp(-6 * dt);
  }

  // Update players
  for (const p of s.players) {
    const inp = p.bot ? botAI(s, p) : (s.time - p.lastInput > 0.7 ? cleanInput() : p.input);
    p.powerCd = Math.max(0, p.powerCd - dt);
    p.powerAnim = Math.max(0, p.powerAnim - dt);
    p.coyote = p.grounded ? 0.12 : Math.max(0, p.coyote - dt);
    p.jumpBuf = Math.max(0, p.jumpBuf - dt);
    if (p.bot && inp.jump && !p.prev.jump) p.jumpBuf = 0.14;

    const rate = 1 - Math.exp(-16 * dt);
    p.vx += (inp.x * MOVE_SPEED - p.vx) * rate;
    p.vz += (inp.z * MOVE_SPEED - p.vz) * rate;
    if (Math.hypot(inp.x, inp.z) > 0.15) p.facing = Math.atan2(inp.z, inp.x);

    // Vacuum Boss gentle suction pull
    const b = level.boss;
    if (b && b.suctionActive && b.state === 'sweep') {
      const dx = b.x - p.x, dz = b.z - p.z, dist = Math.hypot(dx, dz);
      if (dist > 1.6 && dist < 11) {
        const pull = (1.6 + (3 - b.hp) * 0.65) * dt;
        p.vx += (dx / dist) * pull * 2.4;
        p.vz += (dz / dist) * pull * 2.4;
      }
    }

    // Jump & double jump
    if (p.jumpBuf > 0 && (p.coyote > 0 || p.canDoubleJump)) {
      if (p.coyote <= 0) p.canDoubleJump = false;
      p.vy = JUMP_SPEED;
      p.grounded = false;
      p.coyote = 0;
      p.jumpBuf = 0;
    }

    // Power & Alt actions
    if (inp.power && !p.prev.power) {
      if (p.role === 'stitch') fireNail(s, p);
      else hammerSmash(s, p);
    }
    if (inp.alt && !p.prev.alt) {
      if (p.role === 'stitch') {
        s.nails = [];
        say(s, 'Prisms recalled!', "Lumen: 'Light-Prisms returned!'");
      } else {
        s.pings.push({ x: p.x, y: p.y + 1.3, z: p.z, color: p.color, ttl: 1.8 });
        say(s, `${p.name}: Over here!`);
      }
    }

    // Integrate + resolve vertical landing on platforms
    const prevY = p.y;
    p.x += p.vx * dt;
    p.z = clamp(p.z + p.vz * dt, -5.2, 5.2);
    p.vy -= GRAVITY * dt;
    p.y += p.vy * dt;
    p.grounded = false;

    for (const box of boxes) {
      const top = box.y + box.h / 2;
      if (Math.abs(p.x - box.x) <= box.w / 2 + 0.28 && Math.abs(p.z - box.z) <= box.d / 2 + 0.28) {
        if (p.vy <= 0 && prevY >= top - 0.35 && p.y <= top) {
          p.y = top; p.vy = 0; p.grounded = true; p.canDoubleJump = true;
        }
      }
    }

    // Spring pads!
    for (const sp of level.springs) {
      if (Math.hypot(p.x - sp.x, p.z - sp.z) < sp.r && Math.abs(p.y - sp.y) < 0.85 && p.vy <= 1) {
        p.vy = sp.power || SPRING_SPEED;
        p.grounded = false;
        p.canDoubleJump = true;
        s.sparks.push({ x: sp.x, y: sp.y + 0.3, z: sp.z, color: '#a8ff8e', ttl: 0.4 });
      }
    }

    // Rope/floor switches
    for (const sw of level.switches) {
      if (!sw.triggered && Math.hypot(p.x - sw.x, p.z - sw.z) < sw.r && Math.abs(p.y - sw.y) < 1.2) {
        sw.triggered = true;
        const plat = level.platforms.find((pl) => pl.id === sw.opens);
        if (plat) plat.active = true;
        say(s, 'Walkway lowered!', "Lumen: 'The tower walkway is down — come on up, Tide!'");
      }
    }

    // Update checkpoint as team progresses
    if (p.grounded && p.x > level.checkpoint.x + 6) {
      level.checkpoint = { x: p.x, y: p.y + 0.5 };
    }

    // Fall recovery
    if (p.y < -5.5) {
      p.stats.falls++;
      p.x = level.checkpoint.x;
      p.y = level.checkpoint.y + 1.0;
      p.z = p.role === 'stitch' ? -1.0 : 1.0;
      p.vx = p.vy = p.vz = 0;
    }
    p.prev = { ...inp };
  }

  // Dual Pressure Plates (Chapter 1)
  if (level.plates.length) {
    for (const pl of level.plates) {
      pl.pressed = s.players.some((p) => Math.hypot(p.x - pl.x, p.z - pl.z) < pl.r && Math.abs(p.y - pl.y) < 0.7);
    }
    if (level.plates.every((pl) => pl.pressed)) {
      const bridge = level.platforms.find((pl) => pl.id === level.plates[0].group);
      if (bridge && !bridge.active) {
        bridge.active = true;
        s.players[0].stats.combos++; s.players[1].stats.combos++;
        say(s, 'Pier raised!', "Tide: 'Great teamwork! Now hop onto the Geyser Seesaw!'");
      }
    }
  }

  // Boss AI (Chapter 3)
  const b = level.boss;
  if (b && b.state !== 'defeated') {
    if (b.state === 'sweep') {
      b.angle = Math.sin(s.time * (1.2 + (3 - b.hp) * 0.45)) * 0.9;
      b.suctionActive = true;
    } else {
      b.stateTimer -= dt;
      if (b.stateTimer <= 0) {
        b.state = 'sweep';
        b.suctionActive = true;
        s.nails = s.nails.filter((n) => n.targetId !== 'boss-latch');
      }
    }
  }

  // Chapter goal check (Chapters 1 & 2)
  if (s.chapter < 3 && level.goal.unlocked) {
    const bothAtGoal = s.players.every((p) => Math.hypot(p.x - level.goal.x, p.z - level.goal.z) < level.goal.r + 1.4);
    if (bothAtGoal) {
      s.phase = 'chapterClear';
      s.phaseTime = 2.6;
      say(s, `Chapter ${s.chapter} Complete!`, "Lumen & Tide: 'Star-Shard secured! Higher up the lighthouse!'");
    }
  }
}

export function snapshot(s) {
  return {
    kind: 'coop',
    phase: s.phase,
    paused: !!s.paused,
    time: s.time,
    chapter: s.chapter,
    chapterTitle: s.chapterTitle,
    story: s.story,
    event: s.event,
    call: s.call,
    players: s.players.map(({ id, name, role, color, bot, x, y, z, vx, vy, vz, facing, grounded, powerAnim, stats }) => ({
      id, name, role, color, bot, x, y, z, vx, vy, vz, facing, grounded, powerAnim, stats: { ...stats },
    })),
    level: {
      platforms: s.level.platforms.map((p) => ({ ...p })),
      plates: s.level.plates.map((p) => ({ ...p })),
      seesaws: s.level.seesaws.map((p) => ({ ...p })),
      switches: s.level.switches.map((p) => ({ ...p })),
      latches: s.level.latches.map((p) => ({ ...p })),
      springs: s.level.springs.map((p) => ({ ...p })),
      crates: s.level.crates.map((p) => ({ ...p })),
      pegWall: s.level.pegWall ? { ...s.level.pegWall } : null,
      goal: { ...s.level.goal },
      boss: s.level.boss ? { ...s.level.boss } : null,
    },
    nails: s.nails.map((n) => ({ ...n })),
    pings: s.pings.map((p) => ({ ...p })),
    sparks: s.sparks.map((p) => ({ ...p })),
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
