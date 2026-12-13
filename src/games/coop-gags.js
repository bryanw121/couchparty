// Lumen & Tide humor layer: spots funny co-op moments and reports them as short-lived events.
// Purely cosmetic: nothing here changes movement, puzzles or powers.
//   splash  {who, x, z}        a hero fell in the sea (the TV fizzles/sputters them, partner laughs)
//   bonk    {who, on}          `who` bounced off `on`'s head (squash + dizzy stars)
//   zap     {who, on}          Lumen's beam went through Tide (Tide steams)
//   soak    {who, on}          Tide's wave drenched Lumen (Lumen drips and shakes dry)
//   offer   {who}              a hero raised a hand for a high five (ALT next to the partner)
//   hi5     {who, on}          both raised hands in time: slap!
//   hang    {who}              nobody answered the high five: hand droops
const KEEP = 3.0; // seconds an event stays in the list (the TV dedupes by id)
const FF_CD = 10.0; // one friendly-fire gag per hero per 10 s so it never gets noisy
const HI5_RANGE = 2.2, HI5_WINDOW = 1.6, HANG_AFTER = 2.4;

export function initGags(s) {
  s.gags = [];
  s.gagSeq = s.gagSeq || 0;
  s.gagMem = { falls: s.players.map((p) => p.stats.falls), pos: s.players.map((p) => ({ x: p.x, y: p.y, z: p.z })), alt: s.players.map(() => false), offer: s.players.map(() => null), ffCd: s.players.map(() => 0) };
}

export function gag(s, type, who, on = null, at = null) {
  if (!s.gags) initGags(s);
  const p = s.players[who];
  s.gags.push({ id: ++s.gagSeq, type, who, on, t: s.time, x: at ? at.x : p.x, y: at ? at.y : p.y, z: at ? at.z : p.z });
}

const segDist = (b, p) => {
  const dx = b.x1 - b.x0, dy = b.y1 - b.y0, dz = b.z1 - b.z0;
  const L2 = dx * dx + dy * dy + dz * dz || 1;
  const k = Math.max(0, Math.min(1, ((p.x - b.x0) * dx + (p.y + 0.7 - b.y0) * dy + (p.z - b.z0) * dz) / L2));
  return Math.hypot(b.x0 + dx * k - p.x, b.y0 + dy * k - p.y - 0.7, b.z0 + dz * k - p.z);
};

// Call once per step, after the players moved.
export function updateGags(s, dt) {
  if (!s.gags || !s.gagMem || s.gagMem.falls.length !== s.players.length) initGags(s);
  const m = s.gagMem;
  for (let i = s.gags.length - 1; i >= 0; i--) if (s.time - s.gags[i].t > KEEP) s.gags.splice(i, 1);
  const L = s.players.findIndex((p) => p.role === 'stitch'), T = s.players.findIndex((p) => p.role === 'patch');

  s.players.forEach((p, i) => {
    m.ffCd[i] = Math.max(0, m.ffCd[i] - dt);
    // falls: stats.falls goes up on every respawn (sea, wave chase, glide drop); splash where they were
    if (p.stats.falls > m.falls[i]) gag(s, 'splash', i, null, { x: m.pos[i].x, y: -0.75, z: m.pos[i].z });
    m.falls[i] = p.stats.falls;
    m.pos[i] = { x: p.x, y: p.y, z: p.z };
  });

  // friendly fire: a fresh beam passing through Tide, a fresh wave right on top of Lumen
  if (L >= 0 && T >= 0) {
    const lum = s.players[L], tide = s.players[T];
    for (const b of s.beams) {
      if (b._g) continue; b._g = true;
      if (b.ttl > 0.4 && m.ffCd[T] <= 0 && segDist(b, tide) < 0.75 && Math.hypot(b.x1 - tide.x, b.z1 - tide.z) > 1.2 && Math.hypot(b.x0 - lum.x, b.z0 - lum.z) < 0.5) { gag(s, 'zap', T, L); m.ffCd[T] = FF_CD; }
    }
    for (const w of s.waves) {
      if (w._g) continue; w._g = true;
      if (w.ttl > 0.4 && m.ffCd[L] <= 0 && Math.hypot(w.x - lum.x, w.z - lum.z) < 2.0 && Math.abs(w.y - lum.y) < 1.2 && lum.grounded && lum.vy < 3) { gag(s, 'soak', L, T); m.ffCd[L] = FF_CD; }
    }
  }

  // high fives: ALT while standing next to your partner raises a hand; both within the window = slap
  s.players.forEach((p, i) => {
    const alt = !!(p.prev && p.prev.alt);
    const o = s.players[1 - i];
    if (alt && !m.alt[i] && o && p.grounded && Math.hypot(p.x - o.x, p.z - o.z) < HI5_RANGE && Math.abs(p.y - o.y) < 0.8) {
      const theirs = m.offer[1 - i];
      if (theirs !== null && s.time - theirs < HI5_WINDOW) {
        gag(s, 'hi5', i, 1 - i, { x: (p.x + o.x) / 2, y: Math.max(p.y, o.y), z: (p.z + o.z) / 2 });
        m.offer[0] = m.offer[1] = null;
      } else if (m.offer[i] === null) {
        m.offer[i] = s.time; gag(s, 'offer', i);
      }
    }
    m.alt[i] = alt;
    if (m.offer[i] !== null && s.time - m.offer[i] > HANG_AFTER) { gag(s, 'hang', i); m.offer[i] = null; }
  });
}

const r2 = (v) => Math.round(v * 100) / 100;
export function gagsOut(s) {
  return (s.gags || []).map((g) => ({ id: g.id, type: g.type, who: g.who, on: g.on, x: r2(g.x), y: r2(g.y), z: r2(g.z) }));
}
