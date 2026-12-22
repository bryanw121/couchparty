// Playable Lighthouse Harbour: runs the game's real rules (coop-sim) in the page and draws them in the realistic look.
import * as THREE from 'three';
import { createAdventure, step, setInput, currentObjective } from '../../src/games/coop-sim.js';
import { combosOut } from '../../src/games/coop-combos.js';
import { createCoopAudio } from '../coop-audio.js';
import { createGfx, uTime, uHeroes, SEA } from './gfx.js';
import { createHeroes } from './heroes.js';
import { createFx } from './fx.js';
import { createMap } from './map.js';
const $ = (id) => document.getElementById(id), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), damp = THREE.MathUtils.damp, clamp = THREE.MathUtils.clamp;
const qs = new URLSearchParams(location.search), FILM = qs.has('film');
const touch = matchMedia('(pointer: coarse)').matches;
const audio = createCoopAudio({});

const g = await createGfx($('view'), 'a/', (k) => { $('bar').style.width = Math.round(k * 100) + '%'; });
const fx = createFx(g), [heroes, map] = await Promise.all([createHeroes(g), createMap(g, fx)]);
if (FILM) g.dprCap = +(qs.get('dpr') || 1);
g.setQuality(qs.get('q') || (touch ? 'med' : 'high'));
const fit = () => g.size(innerWidth, innerHeight); addEventListener('resize', fit); fit();

// ===== game =====
const ME = 'me', TWO = 'two';
let s, mode = 'demo', me = 0, wonT = 0;
function start(m, who = 0) { mode = m; me = who; wonT = 0; s = createAdventure(m === 'two' ? [{ id: ME }, { id: TWO }] : m === 'solo' ? (who ? [null, { id: ME }] : [{ id: ME }, null]) : [], 4); map.reset(); cam.cut = true; seen.fx = { ...s.fx }; seen.falls = [0, 0]; document.body.dataset.mode = m; document.body.dataset.me = who; $('end').hidden = true; }
function swap() { if (mode !== 'solo') return; const a = s.players[me], b = s.players[1 - me]; [a.id, b.id] = [b.id, a.id]; [a.bot, b.bot] = [b.bot, a.bot]; me = 1 - me; document.body.dataset.me = me; focusT = 0.8; }

// ===== input: thumb stick and buttons, or keyboard =====
const keys = new Set(), pad = { x: 0, z: 0, jump: false, power: false, dash: false };
const GAME_KEYS = /^(Arrow|Space|Key[WASDEFGJ]|Shift|Enter|Period|Slash)/;
addEventListener('keydown', (e) => { if (mode !== 'demo' && GAME_KEYS.test(e.code)) e.preventDefault(); if (e.code === 'KeyQ' && !e.repeat) swap(); keys.add(e.code); });
addEventListener('keyup', (e) => keys.delete(e.code)); addEventListener('blur', () => { keys.clear(); Object.assign(pad, { x: 0, z: 0, jump: false, power: false, dash: false }); });
const any = (...k) => k.some((c) => keys.has(c));
const axis = (l, r, u, d) => { const x = any(...r) - any(...l), z = any(...d) - any(...u), k = x && z ? 0.7071 : 1; return { x: x * k, z: z * k }; };
function inputs() {
  if (mode === 'solo') { const k = axis(['KeyA', 'ArrowLeft'], ['KeyD', 'ArrowRight'], ['KeyW', 'ArrowUp'], ['KeyS', 'ArrowDown']); setInput(s, ME, { x: k.x || pad.x, z: k.z || pad.z, jump: any('Space') || pad.jump, power: any('KeyE', 'KeyF', 'KeyJ') || pad.power, dash: any('ShiftLeft', 'ShiftRight') || pad.dash, alt: false }); }
  if (mode === 'two') { setInput(s, ME, { ...axis(['KeyA'], ['KeyD'], ['KeyW'], ['KeyS']), jump: any('Space'), power: any('KeyF', 'KeyE'), dash: any('ShiftLeft', 'KeyG'), alt: false }); setInput(s, TWO, { ...axis(['ArrowLeft'], ['ArrowRight'], ['ArrowUp'], ['ArrowDown']), jump: any('ShiftRight', 'Slash'), power: any('Enter'), dash: any('Period'), alt: false }); }
}
{ const z = $('stick'), nub = $('nub'); let id = null, cx = 0, cy = 0;
  const move = (e) => { const r = 52, dx = e.clientX - cx, dy = e.clientY - cy, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / r); pad.x = (dx / d) * k; pad.z = (dy / d) * k; nub.style.transform = `translate(${(dx / d) * k * r}px,${(dy / d) * k * r}px)`; };
  z.addEventListener('pointerdown', (e) => { id = e.pointerId; z.setPointerCapture(id); const b = $('base').getBoundingClientRect(); cx = b.left + b.width / 2; cy = b.top + b.height / 2; if (Math.hypot(e.clientX - cx, e.clientY - cy) > 90) { cx = e.clientX; cy = e.clientY; } move(e); });
  z.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e); }); const up = (e) => { if (e.pointerId !== id) return; id = null; pad.x = pad.z = 0; nub.style.transform = ''; }; z.addEventListener('pointerup', up); z.addEventListener('pointercancel', up);
  for (const b of document.querySelectorAll('[data-btn]')) { const k = b.dataset.btn; b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); pad[k] = true; b.classList.add('on'); }); for (const ev of ['pointerup', 'pointercancel']) b.addEventListener(ev, () => { pad[k] = false; b.classList.remove('on'); }); } }
document.addEventListener('contextmenu', (e) => e.preventDefault());
const begin = (m, who) => { audio.unlock(); start(m, who); $('menu').hidden = true; };
$('asLumen').onclick = () => begin('solo', 0); $('asTide').onclick = () => begin('solo', 1); $('asTwo').onclick = () => begin('two', 0); $('swap').onclick = swap;
$('again').onclick = () => start(mode, me); $('home').onclick = () => { start('demo'); $('menu').hidden = false; };
let sound = true; $('sound').onclick = () => { sound = !sound; audio.setEnabled(sound); $('sound').setAttribute('aria-pressed', sound); $('sound').classList.toggle('off', !sound); };

// ===== in-world hints: an icon over the hero who should act; a filling ring means hold =====
const hint = [0, 1].map((i) => { const c = document.createElement('canvas'); c.width = c.height = 128; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, toneMapped: false, opacity: 0 })); m.scale.setScalar(0.72); m.renderOrder = 20; g.scene.add(m); return { c: c.getContext('2d'), t, m, i, a: 0 }; });
function drawHint(h, hold, k) { const x = h.c, col = h.i ? '#58d8f5' : '#ffc44d'; x.clearRect(0, 0, 128, 128); x.fillStyle = 'rgba(10,22,30,.62)'; x.beginPath(); x.arc(64, 64, 50, 0, 7); x.fill(); x.fillStyle = x.strokeStyle = col; x.lineCap = 'round'; x.lineWidth = 6;
  if (h.i) { x.beginPath(); x.moveTo(64, 32); x.bezierCurveTo(92, 66, 90, 92, 64, 92); x.bezierCurveTo(38, 92, 36, 66, 64, 32); x.fill(); } else { x.beginPath(); x.arc(64, 64, 14, 0, 7); x.fill(); for (let i = 0; i < 8; i++) { const a = i * 0.785; x.beginPath(); x.moveTo(64 + Math.cos(a) * 22, 64 + Math.sin(a) * 22); x.lineTo(64 + Math.cos(a) * 31, 64 + Math.sin(a) * 31); x.stroke(); } }
  x.lineWidth = 8; if (hold) { x.beginPath(); x.arc(64, 64, 54, -1.571, -1.571 + Math.min(1, k * 1.5) * 6.283); x.stroke(); } else { x.globalAlpha = 1 - k; x.beginPath(); x.arc(64, 64, 38 + k * 22, 0, 7); x.stroke(); x.globalAlpha = 1; } h.t.needsUpdate = true; }
const mark = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 4).rotateX(Math.PI), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.9, 1.1), depthTest: false, transparent: true })); mark.renderOrder = 19; g.scene.add(mark);
function hints(dt) { const o = mode === 'demo' ? null : currentObjective(s), t = uTime.value; mark.visible = !!o && o.action !== 'WAVE'; if (o) { mark.position.set(o.x, o.y + 0.3 + Math.sin(t * 3) * 0.12, o.z); mark.rotation.y = t * 2; }
  for (const h of hint) { const p = s.players[h.i], hold = o && (o.action === 'PRISM' || o.action === 'BEAM'), mine = o && o.action !== 'GO' && (o.who === 'both' || o.who === (h.i ? 'tide' : 'lumen')) && !(p.lance || p.prism) && p.grounded && !p.bot; h.a = damp(h.a, mine ? 1 : 0, 7, dt); h.m.material.opacity = h.a; h.m.visible = h.a > 0.02; if (!h.m.visible) continue; h.m.position.set(p.x, p.y + 2.5 + Math.sin(t * 2.5) * 0.05, p.z); drawHint(h, hold, (t % 1.4) / 1.4); } }

// ===== camera =====
const cam = { p: V(-12, 6, 14), t: V(-10, 1, 0), pv: V(), cut: true }; let focusT = 0; const focus = { p: V(), t: 0, dur: 1, far: 9 };
const look = (p, dur, far) => { focus.p.copy(p); focus.t = focus.dur = dur; focus.far = far; };
function camera(dt, c) {
  const [a, b] = s.players, mx = (a.x + b.x) / 2, my = Math.max(Math.min(a.y, b.y) * 0.45 + Math.max(a.y, b.y) * 0.55, -0.5), portrait = innerHeight > innerWidth ? 1.5 : 1;
  const sep = Math.max(Math.abs(a.x - b.x) / g.camera.aspect * 1.3, Math.abs(a.y - b.y) * 1.25, Math.abs(a.z - b.z)); const hall = clamp((mx - 33) / 4, 0, 1), wall = clamp((mx - 5) / 4, 0, 1) * clamp((13 - mx) / 3, 0, 1);
  const dist = (9.6 + sep * 0.95 + hall * 3.2 + wall * 2.2) * portrait, pitch = 0.36 + hall * 0.2 - wall * 0.14, yaw = -0.24 + hall * 0.24 + wall * 0.05;
  const tx = mx + 0.9 - hall * 0.5 + (hall ? (39.5 - mx) * 0.5 * hall : 0), ty = my + 1.15 + wall * 0.6, tz = -0.6 - hall * 0.6;
  let T = V(tx, ty, tz), P = V(tx + Math.sin(yaw) * Math.cos(pitch) * dist, ty + Math.sin(pitch) * dist, tz + Math.cos(yaw) * Math.cos(pitch) * dist);
  if (c.done) { const k = clamp(wonT / 3, 0, 1), e = k * k * (3 - 2 * k), o = uTime.value * 0.05; T.lerp(V(39.5, 10.6, -5), e); P.lerp(V(39.5 - 8 + Math.sin(o) * 3, 9.6, 21 * portrait), e); }
  else if (focus.t > 0) { focus.t -= dt; const u = 1 - focus.t / focus.dur, e = Math.sin(Math.min(1, Math.max(0, u)) * Math.PI) ** 0.7 * 0.62; T.lerp(focus.p, e); P.lerp(V(focus.p.x - 3, focus.p.y + 3.2, focus.p.z + focus.far * portrait), e); }
  if (cam.cut) { cam.p.copy(P); cam.t.copy(T); cam.pv.set(0, 0, 0); cam.cut = false; }
  const k = 1 - Math.exp(-3.6 * dt); cam.t.lerp(T, k); cam.pv.addScaledVector(P.sub(cam.p), 14 * dt).multiplyScalar(Math.exp(-7.4 * dt)); cam.p.addScaledVector(cam.pv, dt);
  const sh = map.shake, t = uTime.value; g.camera.position.copy(cam.p).add(V(Math.sin(t * 61) * sh * 0.5, Math.sin(t * 53) * sh * 0.5, 0)); g.camera.lookAt(cam.t); map.shake = damp(map.shake, 0, 6, dt); g.follow(cam.t.x, Math.max(0, cam.t.y - 1));
}

// ===== events: what the rules did this frame, turned into sound and effects =====
const seen = { fx: {}, falls: [0, 0] }; let thunk = 0;
map.emit = (e, i) => { if (mode === 'demo') return; const now = uTime.value;
  if (e === 'lens') { audio.play(i > 1 ? 'mote' : 'switch'); heroes.list.forEach((h) => { h.cheerT = 1.1; }); if (i === 0) look(V(3.2, 2.6, -2.5), 2.6, 9.5); if (i === 1) look(V(27, 7, 0), 2.0, 13); if (i > 1) { map.shake = 0.08; audio.play('ping'); } }
  else if (e === 'lamp') audio.play('mote'); else if (e === 'splash') audio.play('land'); else if (now - thunk > 0.08) { thunk = now; if (e === 'plank' || e === 'tink') audio.play('land'); if (e === 'gull') audio.play('whoosh'); } };
const say = (n) => { if (mode !== 'demo') audio.play(n); };
function onHero(e, h, k) { const p = h.holder.position;
  if (e === 'step') { fx.print(h); if (h.i) fx.burst(p.x, p.y + 0.03, p.z, 3, 0.9 * k, { ...fx.water, life: 0.35, size: 0.045 }); else if (k > 0.8) fx.burst(p.x, p.y + 0.05, p.z, 2, 0.7, { ...fx.spark, life: 0.5, size: 0.035, g: 2 }); }
  if (e === 'land') { map.thud = { x: p.x, z: p.z, k }; say('land'); fx.burst(p.x, p.y + 0.05, p.z, h.i ? 22 : 12, 1.2 + k * 2, h.i ? { ...fx.water, life: 0.5, size: 0.08 } : { r: 0.55, gr: 0.48, b: 0.38, a: 0.35, g: 1, life: 0.6, size: 0.18, grow: 0.5 }, 0.5); }
  if (e === 'jump') say('jump'); if (e === 'flip') { say('jump'); fx.burst(p.x, p.y + 0.5, p.z, 16, 2, h.i ? { ...fx.water, life: 0.5 } : { ...fx.spark, life: 0.6, size: 0.06 }); } }

const A = V(), B = V(), prevY = [0, 0]; let geyserOn = 0, beamHum = 0;
function draw(dt) {
  const c = combosOut(s); uTime.value += dt; const t = uTime.value; map.cx = cam.t.x;
  s.players.forEach((p, i) => { uHeroes.value[i].set(p.x, p.y, p.z); map.hv[i].set(p.vx, p.vy, p.vz);
    if (p.y < SEA + 0.2 && prevY[i] >= SEA + 0.2) { fx.splash(p.x, p.z); say('wave'); } prevY[i] = p.y;
    const f = p.stats.falls; if (f > seen.falls[i]) { seen.falls[i] = f; fx.burst(p.x, p.y + 1, p.z, 40, 2.5, i ? { ...fx.water, life: 0.8 } : { ...fx.spark, life: 0.9 }); say('recall'); } });
  for (const k of ['wave', 'beam', 'dash', 'mote', 'spring']) { if ((s.fx[k] || 0) > (seen.fx[k] || 0)) { say(k); const T = s.players[1]; if (k === 'wave') fx.wave(T.x, T.y, T.z, 3.6); if (k === 'spring') { map.shake = 0.18; geyserOn = 1; } if (k === 'mote') { const p = s.players.find((q) => s.level.motes.some((m) => m.taken && !m.done && Math.hypot(m.x - q.x, m.z - q.z) < 3)); s.level.motes.forEach((m) => { if (m.taken && !m.done) { m.done = true; fx.burst(m.x, m.y, m.z, 22, 2.4, { ...fx.spark, life: 0.8, size: 0.06 }); } }); void p; } } seen.fx[k] = s.fx[k]; }
  const ob = currentObjective(s);
  s.players.forEach((p, i) => { const riding = c.geysers.some((q) => Math.hypot(q.x - p.x, q.z - p.z) < 1.8) && !p.grounded; const target = c.lance.length && i === 0 && p.lance ? A.set(c.lance[0].x1, c.lance[0].y1 + 0.6, c.lance[0].z1) : ob && ob.action === 'PRISM' && !p.prism ? A.set(ob.x, ob.y + 0.6, ob.z) : null;
    heroes.update(heroes.list[i], p, s.players[1 - i], dt, { riding, won: c.done, look: target }, onHero);
    if (p.dashAnim > 0) for (let k = 0; k < 3; k++) fx.spawn(p.x, p.y + 0.4 + Math.random(), p.z, -p.vx * 0.15, 0, -p.vz * 0.15, i ? { ...fx.water, life: 0.45, size: 0.1, g: 3 } : { ...fx.spark, life: 0.45, size: 0.08, g: 0 }); });
  // light: from the staff, through Tide, out in every colour
  fx.resetBeams(); const flick = 1 + Math.sin(t * 47) * 0.08;
  c.lance.forEach((q, i) => { if (i === 0) heroes.tipOf(0, A); else A.set(q.x0, q.y0 + 0.15, q.z0); B.set(q.x1, q.y1 + (c.lance.length > 1 && i === 0 ? 0.15 : 0), q.z1); fx.beam(A, B, (q.rainbow ? 0.15 : 0.075) * flick, q.rainbow ? 1 : 0, 1.05);
    for (let k = 0; k < 2; k++) fx.spawn(B.x, B.y, B.z, (Math.random() - 0.5) * 3, Math.random() * 2.5, (Math.random() - 0.5) * 3, q.rainbow ? { ...fx.hueCol(Math.random(), 1.8), life: 0.45, size: 0.07 } : { ...fx.spark, life: 0.4, size: 0.05 }); });
  if (c.lance.length && t - beamHum > 0.42) { beamHum = t; if (c.lance[1]) say('mote'); }
  for (const q of s.beams) if (q.ttl > 0.05) { heroes.tipOf(0, A); B.set(q.x1, q.y1, q.z1); fx.beam(A, A.clone().lerp(B, Math.min(1, (0.25 - q.ttl) * 9)), 0.08, 0, q.ttl * 5); }
  // prism Tide shows where light would leave, so aiming reads before the beam arrives
  const T = s.players[1]; if (T.prism && c.lance.length < 2) { A.set(T.x, T.y + 1.15, T.z); B.set(T.x + Math.cos(T.facing) * 3.4, T.y + 1.15, T.z + Math.sin(T.facing) * 3.4); fx.beam(A, B, 0.05, 1, 0.22); }
  if (c.done) { wonT += dt; if (Math.random() < dt * 9) { const h = Math.random(); fx.burst(39.5 + (Math.random() - 0.5) * 10, 12 + Math.random() * 4, -8 + Math.random() * 4, 46, 4.5, { ...fx.hueCol(h, 1.9), life: 1.5, size: 0.11, g: 4 }, 0.6); } if (wonT > 5 && mode !== 'demo') $('end').hidden = false; if (wonT > 9 && mode === 'demo') start('demo'); }
  const dusk = map.dusk; g.uDusk.value = dusk; g.renderer.toneMappingExposure = 0.85 - dusk * 0.36; g.sun.intensity = 3.2 - dusk * 1.7; g.scene.fog.color.setRGB(0.58 - dusk * 0.36, 0.49 - dusk * 0.27, 0.39 - dusk * 0.08);
  map.update(dt, c, s.level); fx.update(dt, c, s); hints(dt); camera(dt, c); g.render(dt);
  if (geyserOn) geyserOn = 0; focusT -= dt;
}
const seenVictory = { v: false };
function tickSim() { inputs(); step(s, 1 / 60); if (s.phase === 'victory' && !seenVictory.v) { seenVictory.v = true; say('victory'); } if (s.phase === 'playing') seenVictory.v = false; }

// ===== loop, with a quality ladder that steps down when frames run long =====
start('demo');
if (FILM) {
  // fixed-step rendering for stills and clips: advance(n) runs n sim steps and draws once
  window.advance = (n, drawIt = true) => { for (let i = 0; i < n; i++) tickSim(); if (drawIt) draw(n / 60); };
  window.skip = (sec) => { for (let i = 0; i < sec * 15; i++) { for (let k = 0; k < 4; k++) tickSim(); const r = g.render; g.render = () => {}; draw(4 / 60); g.render = r; } };
  window.state = () => ({ t: s.time, phase: s.phase, p: s.players.map((p) => [p.x, p.y, p.z, p.facing]) }); window.g = g; window.begin = begin; window.pad = pad; window.S = () => s; window.THREE_ = THREE;
  $('menu').hidden = !qs.has('menu');
} else {
  let last = performance.now(), acc = 0, slow = 0, n = 0; const order = ['high', 'med', 'low'];
  g.renderer.setAnimationLoop((now) => { const raw = (now - last) / 1000; last = now; const dt = Math.min(raw, 0.05); acc += dt; let k = 0; while (acc >= 1 / 60 && k++ < 4) { tickSim(); acc -= 1 / 60; } if (acc > 0.1) acc = 0; draw(dt);
    if (++n > 90 && raw < 0.5 && !qs.has('q')) { slow = slow * 0.97 + raw * 0.03; if (slow > 0.024) { const i = order.indexOf(g.level); if (i < 2) { g.setQuality(order[i + 1]); } n = 0; slow = 0.016; } } else if (n <= 90) slow = 0.016; });
}
$('loading').remove(); document.body.classList.add('ready'); window.ready = true;
