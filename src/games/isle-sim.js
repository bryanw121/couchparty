// Lantern Isle: the 60 Hz rules of the open world of Lumen & Tide. Movement and touching things live here;
// the team powers, the computer partner and getting back after a fall are in isle-rules.js, the map in isle-map.js.
import { makeIsle, stanceSpeed, specialMove, openMove, tapBeam, tapWave, stepCombos, isleObjective, isleBot } from './isle-rules.js';
const GRAVITY = 24, MOVE_SPEED = 6.6, JUMP_SPEED = 10.4, DOUBLE_JUMP_SPEED = 7, DASH_SPEED = 15.8;
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, -1, 1) : 0);

// The phone's DASH button is called `alt` (coop-controls.js); a keyboard or gamepad sends `dash`.
export function cleanInput(m = {}) {
  let x = num(m.x), z = num(m.z); const len = Math.hypot(x, z);
  if (len > 1) { x /= len; z /= len; }
  return { x, z, jump: m.jump === true, power: m.power === true, dash: m.dash === true || m.alt === true };
}

// humans: up to two { id, name }; an empty seat is played by the computer. Seat 0 is Lumen, seat 1 is Tide.
export function createIsle(humans = []) {
  const level = makeIsle();
  return {
    phase: 'playing', paused: false, time: 0, phaseTime: 0, event: 1, synergy: false, level, beams: [], waves: [], sparks: [],
    players: [0, 1].map((i) => ({
      id: humans[i]?.id || (i ? 'bot-tide' : 'bot-lumen'), name: humans[i]?.name || (i ? 'Tide' : 'Lumen'), role: i ? 'patch' : 'stitch', color: i ? '#2CC4D6' : '#F5B841', bot: !humans[i],
      ...level.spawn[i], vx: 0, vy: 0, vz: 0, facing: 0, grounded: false, coyote: 0, jumpBuf: 0, canDoubleJump: true,
      powerCd: 0, powerAnim: 0, dashCd: 0, dashTimer: 0, dashAnim: 0, dashDx: 1, dashDz: 0,
      input: cleanInput(), prev: cleanInput(), lastInput: -100, stats: { nails: 0, smashes: 0, combos: 0, falls: 0 },
    })),
    fx: { beam: 0, wave: 0, spring: 0, dash: 0, mote: 0 },
  };
}

export function setInput(s, id, m) {
  if (s.paused) return;
  const p = s.players.find((q) => q.id === id); if (!p || p.bot) return;
  p.lastInput = s.time;
  if (m?.reset === true) { p.input = cleanInput(); p.prev = cleanInput(); p.vx = p.vz = 0; p.jumpBuf = 0; return; }
  const next = cleanInput(m); if (next.jump && !p.input.jump) p.jumpBuf = 0.14;
  p.input = next;
}
// What the pair could do right where they are (null = nothing nearby)
export const currentObjective = (s) => (s.phase === 'victory' ? null : isleObjective(s));

export function step(s, dt = 1 / 60) {
  if (s.paused) return;
  dt = clamp(dt, 0, 1 / 30); s.time += dt;
  for (const k of ['beams', 'waves', 'sparks']) { for (const q of s[k]) q.ttl -= dt; s[k] = s[k].filter((q) => q.ttl > 0); }
  if (s.phase === 'victory') { s.phaseTime += dt; return; }
  const level = s.level, [a, b] = s.players, boxes = level.platforms.filter((p) => p.active !== false);
  // a touch faster while the pair stays close
  s.synergy = Math.hypot(a.x - b.x, a.z - b.z) < 4.2 && Math.abs(a.y - b.y) < 2.5;
  for (const p of s.players) move(s, p, p === a ? b : a, boxes, MOVE_SPEED * (s.synergy ? 1.12 : 1), dt);
  stepCombos(s, dt);
}

function move(s, p, other, boxes, moveSpeed, dt) {
  const level = s.level, inp = p.bot ? isleBot(s, p) : s.time - p.lastInput > 0.7 ? cleanInput() : p.input;
  const stance = stanceSpeed(s, p, inp, dt);
  if (specialMove(s, p, inp, dt)) { p.prev = { ...inp }; return; }
  for (const k of ['powerCd', 'powerAnim', 'dashCd', 'dashAnim', 'jumpBuf']) p[k] = Math.max(0, p[k] - dt);
  p.coyote = p.grounded ? 0.12 : Math.max(0, p.coyote - dt);
  if (p.bot && inp.jump && !p.prev.jump) p.jumpBuf = 0.14;
  if (Math.hypot(inp.x, inp.z) > 0.15) p.facing = Math.atan2(inp.z, inp.x);

  if (inp.dash && !p.prev.dash && stance === 1 && p.dashCd <= 0) {
    p.dashCd = 0.52; p.dashTimer = level.gifts.dash ? 0.3 : 0.17; p.dashAnim = 0.26; p.dashDx = Math.cos(p.facing); p.dashDz = Math.sin(p.facing); p.vy = Math.max(p.vy, 1.5); s.fx.dash++;
  }
  if (p.dashTimer > 0) { p.dashTimer -= dt; p.vx = p.dashDx * DASH_SPEED; p.vz = p.dashDz * DASH_SPEED; }
  else {
    const rate = 1 - Math.exp((p.grounded ? -16 : -4.5) * dt), speed = moveSpeed * (stance < 1 ? stance : p.pace);
    p.vx += (inp.x * speed - p.vx) * rate; p.vz += (inp.z * speed - p.vz) * rate;
  }
  if (p.jumpBuf > 0 && (p.coyote > 0 || p.canDoubleJump)) {
    const second = p.coyote <= 0; if (second) p.canDoubleJump = false;
    p.vy = second ? Math.max(p.vy, DOUBLE_JUMP_SPEED) : JUMP_SPEED; p.grounded = false; p.coyote = 0; p.jumpBuf = 0;
  }
  if (inp.power && !p.prev.power && p.powerCd <= 0) (p.role === 'stitch' ? tapBeam : tapWave)(s, p);

  // Lumen holds BEAM in the air to glide; Tide hangs on behind
  p.kite = p.role === 'stitch' && !!inp.power && !p.grounded;
  const L = s.players[0]; p.tow = p.role === 'patch' && !!L.kite && !p.grounded && Math.hypot(L.x - p.x, L.y - p.y, L.z - p.z) < 5.5;
  if (p.tow) { p.vx = L.vx + (L.x - 1.3 - p.x) * 4; p.vy = L.vy + (L.y - 1.2 - p.y) * 4; p.vz = L.vz + (L.z - p.z) * 4; }
  const prevY = p.y;
  p.x += p.vx * dt; p.z += p.vz * dt;
  if (p.dashTimer <= 0 && !p.tow) p.vy -= GRAVITY * dt;
  if (p.kite) p.vy = Math.max(p.vy, level.gifts.wings ? -0.9 : -1.3);
  p.y += p.vy * dt; p.grounded = false;

  // solid walls: push out along the shallower side
  for (const w of level.walls) {
    if (w.open || p.y > w.y + w.h || p.y + 1.2 < w.y) continue;
    const ox = w.w / 2 + 0.3 - Math.abs(p.x - w.x), oz = w.d / 2 + 0.3 - Math.abs(p.z - w.z); if (ox <= 0 || oz <= 0) continue;
    if (ox < oz) { p.x += Math.sign(p.x - w.x || -1) * ox; p.vx = 0; } else { p.z += Math.sign(p.z - w.z || 1) * oz; p.vz = 0; }
  }
  if (Math.abs(p.y - other.y) < 0.9) { // heroes don't stand inside each other
    const dx = p.x - other.x, dz = p.z - other.z, d = Math.hypot(dx, dz);
    if (d < 0.6) { const push = (0.6 - d) / 2, ux = d > 0.01 ? dx / d : p.role === 'stitch' ? -1 : 1, uz = d > 0.01 ? dz / d : 0; p.x += ux * push; p.z += uz * push; }
  }
  for (const q of boxes) {
    const top = q.y + q.h / 2;
    if (p.vy <= 0 && prevY >= top - 0.35 && p.y <= top && Math.abs(p.x - q.x) <= q.w / 2 + 0.28 && Math.abs(p.z - q.z) <= q.d / 2 + 0.28) { p.y = top; p.vy = 0; p.grounded = true; p.canDoubleJump = true; }
  }
  openMove(s, p, inp, dt);

  // bounce off a partner who is standing
  if (!p.grounded && p.vy < -1 && other.grounded && Math.hypot(p.x - other.x, p.z - other.z) < 0.75 && p.y > other.y + 0.5 && p.y < other.y + 1.35) { p.vy = JUMP_SPEED * 0.95; p.canDoubleJump = false; s.fx.spring++; }
  for (const m of level.motes) if (!m.taken && Math.hypot(p.x - m.x, p.z - m.z) < (s.synergy ? 2.2 : 1.35) && Math.abs(p.y + 0.5 - m.y) < 1.6) { m.taken = true; p.stats.combos++; s.fx.mote++; }
  for (const q of level.springs) if (Math.hypot(p.x - q.x, p.z - q.z) < q.r && Math.abs(p.y - q.y) < 0.85 && p.vy <= 1) { p.vy = q.power; p.grounded = false; p.canDoubleJump = false; s.fx.spring++; }
  p.prev = { ...inp };
}
