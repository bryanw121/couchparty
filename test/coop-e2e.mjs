// End-to-end Lumen & Tide checks (2026-12-13): whole-game runs through the human input path,
// random-button stress runs that must never softlock, respawn regressions, the room wrapper and the phone controller.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';

// The bot brain isn't exported; load the sim with it exposed so "human" players can be driven like phones.
const simUrl = new URL('../src/games/coop-sim.js', import.meta.url);
const simSrc = fs.readFileSync(simUrl, 'utf8')
  .replace(/from '\.\/([^']+)'/g, (_, f) => `from '${new URL(f, simUrl).href}'`) // data: URLs can't resolve relative imports
  + '\nexport { botAI };\n';
const sim = await import('data:text/javascript;base64,' + Buffer.from(simSrc).toString('base64'));
const { createAdventure, setInput, step, snapshot, compactFrame, botAI, powerOf } = sim;
const DT = 1 / 60;

// What a phone sends for the bot's world-space intent (the chase camera rotates the stick).
const toStick = (s, w) => {
  if (s.view !== 'chase') return w;
  const c = Math.cos(s.viewDir || 0), sn = Math.sin(s.viewDir || 0);
  return { ...w, x: -w.x * sn + w.z * c, z: -w.x * c - w.z * sn };
};
const finite = (p) => { for (const k of ['x', 'y', 'z', 'vx', 'vy', 'vz']) assert.ok(Number.isFinite(p[k]), `${p.role}.${k} is ${p[k]}`); };

function playThrough(humans, skip) {
  const s = createAdventure(humans, 1, 'coastal', { scenes: true });
  const seen = { scenes: [], views: new Set(), powers: new Set() };
  while (s.phase !== 'victory' && s.time < 400) {
    for (const p of s.players) {
      if (p.bot) continue;
      if (s.phase === 'cutscene') { setInput(s, p.id, { jump: skip === 'hold' || (skip === 'tap' && s.scene.t > 1.3 && s.scene.t < 1.4) }); continue; }
      setInput(s, p.id, toStick(s, botAI(s, p)));
    }
    step(s, DT);
    if (s.scene && seen.scenes.at(-1)?.id !== s.scene.id) seen.scenes.push({ id: s.scene.id });
    if (s.scene) seen.scenes.at(-1).len = s.scene.t;
    seen.views.add(`${s.chapter}:${s.view}`);
    for (const p of s.players) { finite(p); seen.powers.add(powerOf(s.level, p)); }
    if (Math.round(s.time * 60) % 30 === 0) { JSON.stringify(snapshot(s)); JSON.stringify(compactFrame(s)); }
  }
  return { s, seen };
}

// 1. The whole game, three ways: solo Lumen (taps to skip scenes), solo Tide (watches them), two players (hold a button: no skip).
{
  const runs = [
    [[{ id: 'a', name: 'A' }], 'tap'],
    [[{ id: 'a', name: 'A' }, { id: 'b', name: 'B' }], 'hold'],
  ];
  for (const [i, [humans, skip]] of runs.entries()) {
    const { s, seen } = playThrough(humans, skip);
    assert.equal(s.phase, 'victory', `run ${i} reaches the victory`);
    assert.deepEqual(seen.scenes.map((x) => x.id), ['intro', 'ch1to2', 'ch2to3', 'ending']);
    for (const sc of seen.scenes) {
      if (skip === 'tap') assert.ok(sc.len < 1.6, `${sc.id} skipped by a tap (${sc.len.toFixed(2)}s)`);
      else assert.ok(sc.len > 5.5, `${sc.id} plays out while a button is held from before (${sc.len.toFixed(2)}s)`);
    }
    for (const v of ['1:diorama', '1:side', '2:tiny', '2:top', '3:chase', '3:orbit']) assert.ok(seen.views.has(v), `camera section ${v}`);
    for (const pw of ['beam', 'wave', 'shrink', 'windup', 'kite', 'gust']) assert.ok(seen.powers.has(pw), `power ${pw}`);
  }
  // Solo Tide with a computer Lumen.
  const s = createAdventure([{ id: 'x' }, { id: 'b', name: 'B' }], 1, 'coastal', { scenes: true });
  s.players[0].bot = true;
  while (s.phase !== 'victory' && s.time < 400) {
    const p = s.players[1];
    setInput(s, p.id, s.phase === 'cutscene' ? {} : toStick(s, botAI(s, p)));
    step(s, DT);
  }
  assert.equal(s.phase, 'victory', 'solo Tide finishes with a computer Lumen');
}

// 2. Respawn points stay back from ledges: a checkpoint taken at the very edge of the Lantern Stairs base
//    used to drop heroes straight back into the sea, forever for the computer partner.
{
  const s = createAdventure([{ id: 'a' }, { id: 'b' }], 2);
  const base = s.level.platforms.find((p) => p.id === 'darkBase');
  const [L, T] = s.players;
  for (const p of [L, T]) { p.x = base.x + base.w / 2 + 0.2; p.y = base.y + base.h / 2; p.z = 0; p.vx = p.vy = p.vz = 0; }
  s.level.checkpoint = { x: 30, y: 1.1, z: 0 };
  step(s, DT);
  assert.ok(s.level.checkpoint.x <= base.x + base.w / 2 - 1.2 + 1e-9, `checkpoint pulled in from the edge (x ${s.level.checkpoint.x})`);
  T.x = 48; T.y = -6; step(s, DT); // fall
  let landed = false;
  for (let i = 0; i < 90 && !landed; i++) { setInput(s, 'a', {}); setInput(s, 'b', { x: 0.3 }); step(s, DT); landed = T.grounded; }
  assert.ok(landed && Math.abs(T.y - (base.y + base.h / 2)) < 0.05, 'a respawned hero lands on the deck');
}

// 3. A hero who dashes past the goal off the end of the breakwater ends the chase without clearing the chapter.
//    The fall used to respawn both heroes back before the gaps, where the water bumps no longer rise: a softlock.
{
  const s = createAdventure([{ id: 'a' }, { id: 'b' }], 1);
  const c = s.level.chase;
  s.level.goal.unlocked = true;
  for (const w of s.level.walls) w.open = true;
  c.active = true; c.waveX = 120;
  const [L, T] = s.players;
  for (const p of s.players) { p.y = 0; p.z = p.role === 'stitch' ? -0.8 : 0.8; p.vx = p.vy = p.vz = 0; }
  T.x = c.endX + 0.5; L.x = 146; L.y = -2; // Lumen overshot the end of the pier
  step(s, DT);
  assert.equal(c.done, true);
  assert.equal(s.phase, 'playing');
  L.y = -6; step(s, DT);
  assert.ok(L.x >= c.endX - 1, `respawned past the gaps (x ${L.x.toFixed(1)})`);
}

// 4. Random-button stress: heroes mash for a while, then play properly; the game must always still be finishable.
{
  let r = 1;
  const rnd = () => ((r = (r * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (const humans of [1, 2]) {
    for (let seed = 1; seed <= 12; seed++) {
      r = seed * 7919 + humans;
      const s = createAdventure([{ id: 'h1' }, { id: 'h2' }].slice(0, humans), 1, 'coastal', { scenes: true });
      let mode = 'rand', until = 3 + rnd() * 15, cur = {}, stuck = 0, best = -1e9, ch = 1, evt = s.event;
      while (s.phase !== 'victory' && s.time < 1500) {
        if (s.time > until) { mode = mode === 'rand' ? 'play' : 'rand'; until = s.time + (mode === 'rand' ? 2 + rnd() * 14 : 4 + rnd() * 12); }
        for (const p of s.players) {
          if (p.bot) continue;
          if (mode === 'rand' || s.phase === 'cutscene') {
            if (rnd() < 0.08) cur[p.id] = { x: rnd() * 2 - 1, z: rnd() * 2 - 1, jump: rnd() < 0.3, power: rnd() < 0.25, alt: rnd() < 0.1, dash: rnd() < 0.1 };
            setInput(s, p.id, cur[p.id] || {});
          } else setInput(s, p.id, toStick(s, botAI(s, p)));
        }
        step(s, DT);
        for (const p of s.players) finite(p);
        if (mode === 'play') stuck += DT;
        const mx = Math.max(...s.players.map((p) => p.x));
        if (s.chapter !== ch) { ch = s.chapter; best = -1e9; }
        if (mx > best + 0.5 || s.event !== evt) { best = Math.max(best, mx); evt = s.event; stuck = 0; }
        assert.ok(stuck < 120, `seed ${seed} (${humans} human): stuck in ch${s.chapter} ${s.view} "${s.call}" at ${s.players.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' / ')}`);
      }
      assert.equal(s.phase, 'victory', `seed ${seed} (${humans} human) finishes`);
    }
  }
}

// 5. The room wrapper: only the shipped look, no style switch, drop-out/rejoin hands the hero to the computer and back.
{
  const coop = await import('../src/games/coop.js');
  assert.deepEqual(Object.keys(coop.OPTIONS), ['chapter'], 'setup offers the chapter only (Neon/Crafted changed the physics)');
  const sent = [];
  const people = [{ id: 'a', name: 'Ann' }, { id: 'b', name: 'Ben' }];
  const g = coop.start({ players: () => people, settings: { chapter: 1, style: 'neon' }, broadcast: () => sent.push('b'), toTv: () => {}, end: () => {} });
  try {
    assert.equal(g.pub().variant, 'coastal', 'an old saved style setting is ignored');
    g.input(people[0], { t: 'coop:variant', variant: 'neon' });
    assert.equal(g.pub().variant, 'coastal', 'phones cannot switch the style');
    g.leave(people[1]);
    assert.equal(g.pub().players[1].bot, true, 'a dropped phone hands Tide to the computer');
    g.join(people[1]);
    assert.equal(g.pub().players[1].bot, false, 'rejoining takes Tide back');
    assert.deepEqual(g.priv(people[1]), { playing: true, role: 'patch' });
  } finally { g.stop(); }
}

// 6. Phone controller: the power button names the hero's current power; no style button.
{
  const html = fs.readFileSync(new URL('../public/coop.html', import.meta.url), 'utf8');
  const dom = new JSDOM(html, { url: 'http://localhost/coop?role=controller', pretendToBeVisual: true });
  const w = dom.window;
  for (const k of ['window', 'document', 'navigator', 'HTMLElement', 'Element', 'Node', 'Event', 'KeyboardEvent', 'PointerEvent', 'MutationObserver', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', 'location', 'screen']) {
    try { Object.defineProperty(globalThis, k, { value: w[k] ?? globalThis[k], configurable: true, writable: true }); } catch {}
  }
  const { installControls } = await import('../web/coop-controls.js');
  const c = installControls(() => {}, { pauseButton: true });
  try {
    const btn = () => w.document.getElementById('power').textContent;
    const head = () => [...w.document.querySelectorAll('.control-head button')].map((b) => b.textContent);
    const you = { id: 'a', isHost: true };
    const game = (power, role = 'stitch') => ({ players: [{ id: 'a', name: 'Ann', role, bot: false, power }], paused: false, variant: 'coastal' });
    for (const [power, label] of [['beam', 'BEAM'], ['shrink', 'SHRINK'], ['kite', 'KITE']]) { c.update(game(power), you); assert.equal(btn(), label); }
    for (const [power, label] of [['wave', 'WAVE'], ['windup', 'WIND-UP'], ['gust', 'GUST']]) { c.update(game(power, 'patch'), you); assert.equal(btn(), label); }
    c.update(game(undefined, 'patch'), you); assert.equal(btn(), 'WAVE', 'older servers without power still read right');
    assert.ok(!head().some((t) => /style/i.test(t)), `no style button (${head().join(', ')})`);
  } finally { c.stop(); }
}

console.log('PASS Lumen & Tide end to end: whole game via phone inputs, scene skip, no softlocks under button mashing, safe respawns, room wrapper, phone power labels');
process.exit(0);
