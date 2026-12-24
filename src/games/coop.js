import { createAdventure, cleanInput, setInput, setVariant, step, snapshot, compactFrame, adventureResults } from './coop-sim.js';
import * as isle from './isle.js';

export const meta = { id: 'coop', name: 'Lumen & Tide', min: 1, max: 2, blurb: 'Co-op adventure' };
// People get Lantern Isle, the open world (isle.js). The earlier chapters are still here: to bring them back, put
// chapter: [1, 4, 2, 3] in OPTIONS and chapter: 1 in DEFAULTS.
export const OPTIONS = {};
export const DEFAULTS = { chapter: 'isle' };

export function start(ctx) {
  if (ctx.settings?.chapter === 'isle') return isle.start(ctx);
  const s = createAdventure(ctx.players().slice(0, 2), ctx.settings?.chapter || 1, ctx.settings?.style || 'coastal');
  let stopped = false, last = performance.now(), nextBroadcast = last, lastEvent = -1, lastPhone = 0, accumulator = 0, resultsAt = null;
  const results = () => adventureResults(s);
  const timer = setInterval(() => {
    if (stopped) return;
    const now = performance.now(), elapsed = (now - last) / 1000;
    last = now;
    if (s.paused) return;
    if (elapsed > 0.6) for (const p of s.players) if (!p.bot) p.lastInput = -100;
    accumulator += Math.min(0.25, elapsed);
    while (accumulator >= 1 / 60) { step(s, 1 / 60); accumulator -= 1 / 60; }
    if (now >= nextBroadcast) {
      if (now - nextBroadcast > 1000 / 15) nextBroadcast = now;
      nextBroadcast += 1000 / 30;
      if (s.event !== lastEvent || now - lastPhone >= 750) {
        lastEvent = s.event; lastPhone = now;
        ctx.broadcast();
      } else {
        ctx.toTv({ t: 'coop:frame', g: compactFrame(s) });
      }
    }
    if (s.phase === 'victory') {
      if (resultsAt === null) resultsAt = now + 4200;
      if (now >= resultsAt) { stop(); ctx.end(results()); }
    }
  }, 1000 / 60);
  timer.unref?.();
  function stop() { stopped = true; clearInterval(timer); }
  return {
    pub: () => snapshot(s),
    priv: (p) => {
      const q = s.players.find((r) => r.id === p.id);
      return { playing: !!q, role: q?.role || null };
    },
    input(p, m) {
      if (m.t === 'coop:input') setInput(s, p.id, m);
      if (m.t === 'coop:variant') { setVariant(s, m.variant); ctx.broadcast(); }
    },
    leave(p) { const q = s.players.find((r) => r.id === p.id); if (q) { q.bot = true; q.input = cleanInput(); } },
    join(p) { const q = s.players.find((r) => r.id === p.id); if (q) { q.bot = false; q.lastInput = -100; q.input = cleanInput(); } },
    quit() { stop(); ctx.end(results()); },
    stop,
    setPaused(value) {
      s.paused = value; last = performance.now(); accumulator = 0; resultsAt = null;
      for (const p of s.players) { p.input = cleanInput(); p.lastInput = -100; p.vx = p.vz = 0; }
    },
  };
}
