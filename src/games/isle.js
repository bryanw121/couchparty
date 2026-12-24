// Lantern Isle in a Couchparty room: phones send the stick and buttons, the room runs the rules, the TV draws.
import { createIsle, cleanInput, setInput, step } from './isle-sim.js';
import { saveIsle, loadIsle, travel } from './isle-rules.js';
import { PLACES } from './isle-places.js';
import { encode, cameraTurn } from './isle-wire.js';
const TV_WAIT = 45000;   // start anyway if the TV never says it has loaded
const FINALE = 11;       // seconds of fireworks before the results
const NEAR = 55;         // how close someone comes before a place shows on the phone's map
const IDLE = 30;         // the computer covers for someone who puts the phone down this long while the other plays on

export function start(ctx) {
  const s = createIsle(ctx.players().slice(0, 2));
  if (ctx.again?.isle) loadIsle(s, ctx.again.isle); // Play again after stopping early carries on from the same lights
  const seen = new Set(ctx.again?.seen), spots = PLACES.filter((q) => q.gift), isLit = (id) => s.level.lenses.find((q) => q.id === id).lit; let trip = null, marks = '';
  // What the phone's map shows. `lit` also names the town's lamps: the button waits for the first light of any kind.
  const chart = () => ({ lit: s.level.lenses.filter((q) => q.lit && (q.lamp || q.gift)).map((q) => q.id), seen: [...seen], at: s.players.map((p) => [Math.round(p.x), Math.round(p.z)]) });
  const seats = s.players.map(() => ({ idle: 0, cover: false }));
  let stopped = false, loading = true, head = cameraTurn(s.players), last = performance.now(), next = last, accumulator = 0, lastPhone = 0; const began = last;
  const turned = (m) => { const c = Math.cos(head), n = Math.sin(head), q = cleanInput(m); return { ...m, x: q.x * c + q.z * n, z: q.z * c - q.x * n }; };
  const busy = (m) => { const q = cleanInput(m); return !m.reset && (Math.hypot(q.x, q.z) > 0.2 || q.jump || q.power || q.dash); };
  const timer = setInterval(() => {
    if (stopped) return;
    const now = performance.now(), elapsed = (now - last) / 1000; last = now;
    if (loading) { if (now - began < TV_WAIT) return; loading = false; ctx.broadcast(); }
    if (s.paused) return;
    if (elapsed > 0.6) for (const p of s.players) if (!p.bot) p.lastInput = -100;
    accumulator += Math.min(0.25, elapsed);
    while (accumulator >= 1 / 60) {
      accumulator -= 1 / 60; step(s); head += (cameraTurn(s.players) - head) * (1 - Math.exp(-3 / 60));
      seats.forEach((q, i) => { q.idle += 1 / 60; if (!s.players[i].bot && q.idle > IDLE && !s.players[1 - i].bot && seats[1 - i].idle < 3) { s.players[i].bot = q.cover = true; s.players[i].input = cleanInput(); } });
    }
    for (const q of spots) if (!seen.has(q.id) && (isLit(q.id) || s.players.some((p, i) => !p.bot && !seats[i].cover && Math.hypot(p.x - q.x, p.z - q.z) < NEAR))) seen.add(q.id);
    if (trip && (travel(s, trip.id) || now > trip.until)) trip = null; // someone mid-flight or on a zip line lands first
    const m = chart(), key = m.lit.length + ':' + m.seen.length; if (key !== marks) { marks = key; lastPhone = 0; }
    if (now >= next) { next = Math.max(next + 1000 / 30, now - 1000 / 15); ctx.toTv({ t: 'coop:frame', g: { kind: 'coop', world: 'isle', compact: true, f: encode(s, head) } }); }
    if (now - lastPhone >= 2000) { lastPhone = now; ctx.broadcast(); }
    if (s.phase === 'victory' && s.phaseTime > FINALE) { stop(); ctx.end(results()); }
  }, 1000 / 60);
  timer.unref?.();
  function stop() { stopped = true; clearInterval(timer); }
  function results() {
    const l = s.level, lights = l.lenses.filter((q) => q.lit && (q.lamp || q.gift)).length, chests = l.chests.filter((q) => q.open).length, stars = l.motes.filter((q) => q.taken).length;
    return s.players.map((p, i) => ({
      id: p.id, name: p.name, color: p.color, bot: p.bot && !seats[i].cover, score: p.stats.combos, unit: 'co-op pts',
      stats: { ...p.stats, lights, chests, stars, seconds: Math.round(s.time), won: s.phase === 'victory' },
    }));
  }
  const seat = (id) => s.players.findIndex((p) => p.id === id);
  const wake = (i) => { const p = s.players[i]; p.bot = seats[i].cover = false; seats[i].idle = 0; p.lastInput = -100; p.input = cleanInput(); };
  return {
    pub(full) {
      const g = { kind: 'coop', world: 'isle', loading, phase: s.phase, players: s.players.map((p, i) => ({ id: p.id, name: p.name, role: p.role, color: p.color, bot: p.bot && !seats[i].cover })) };
      return full ? { ...g, f: encode(s, head) } : { ...g, map: chart() };
    },
    priv: (p) => ({ playing: seat(p.id) >= 0, role: s.players[seat(p.id)]?.role || null }),
    input(p, m) {
      const i = seat(p.id); if (i < 0) return;
      if (m.t === 'coop:travel') { if (!loading && s.phase === 'playing' && PLACES.some((q) => q.id === m.to) && (m.to === 'home' || isLit(m.to))) { if (seats[i].cover) wake(i); seats[i].idle = 0; trip = { id: m.to, until: performance.now() + 4000 }; } return; }
      if (m.t !== 'coop:input') return; if (busy(m)) { if (seats[i].cover) wake(i); seats[i].idle = 0; } setInput(s, p.id, turned(m));
    },
    tvInput(m) { if (m.a === 'coop:ready' && loading) { loading = false; last = performance.now(); ctx.broadcast(); } },
    leave(p) { const i = seat(p.id); if (i >= 0) { s.players[i].bot = true; seats[i].cover = false; s.players[i].input = cleanInput(); } },
    join(p) { // back in their own seat, or into one the computer has been playing from the start
      let i = seat(p.id); if (i < 0) { i = s.players.findIndex((q) => q.id.startsWith('bot-')); if (i < 0) return; s.players[i].id = p.id; s.players[i].name = p.name; }
      wake(i);
    },
    again: () => (s.phase === 'victory' ? null : { isle: saveIsle(s), seen: [...seen] }),
    quit() { stop(); ctx.end(results()); },
    stop,
    setPaused(value) { s.paused = value; last = performance.now(); accumulator = 0; for (const p of s.players) { p.input = cleanInput(); p.lastInput = -100; p.vx = p.vz = 0; } },
  };
}
