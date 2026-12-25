// Lantern Isle, the open world of Lumen & Tide. On the TV (?role=tv) it draws what the room sends; opened by itself it runs the same rules in the page.
import * as THREE from 'three';
import { createIsle, step, setInput, currentObjective } from '../../src/games/isle-sim.js';
import { readSave, writeSave } from './save.js';
import { combosOut, travel, lit, keepExploring, saveIsle, loadIsle } from '../../src/games/isle-rules.js';
import { landAt, landGrid, LAND, roadDist } from '../../src/games/isle-land.js';
import { createCoopAudio } from '../coop-audio.js';
import { createGfx, uTime, uHeroes, ripple, SEA, ORDER } from './gfx.js';
import { createHeroes } from './heroes.js';
import { createFx } from './fx.js';
import { createMap } from './map.js';
import { createTour } from './tour.js';
import { makeIsle } from '../../src/games/isle-map.js';
import { ICON, TINT } from './icons.js';
import { createOpening } from './opening.js';
import { createFeed } from '../../src/games/isle-wire.js';
(async () => {
const $ = (id) => document.getElementById(id), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), damp = THREE.MathUtils.damp, clamp = THREE.MathUtils.clamp;
const qs = new URLSearchParams(location.search), FILM = qs.has('film'), TV = qs.get('role') === 'tv';
const ref = window.__ISLE_REF__ ? '?ref=' + window.__ISLE_REF__ : '', AUDIO = new Set(['sfx_bank', 'amb_ocean', 'music_ch1', 'music_synergy']);
let feed = null, paused = false, firstFrame = null;
if (TV) { document.body.classList.add('tv'); addEventListener('message', (e) => { if (e.origin !== location.origin || e.source !== parent || e.data?.t !== 'coop:state') return; paused = !!e.data.g.paused; const f = e.data.g.f; if (!f) return; if (feed) feed.push(f, performance.now()); else firstFrame = f; }); }
const touch = matchMedia('(pointer: coarse)').matches;
const audio = createCoopAudio({ voiceUrl: (id) => (AUDIO.has(id) ? `/game-assets/public/coop-audio/${id}.mp3${ref}` : null) });

const g = await createGfx($('view'), window.__ISLE_ART__ || 'a/', ref, (k) => { $('bar').style.width = Math.round(k * 100) + '%'; });
const fx = createFx(g), [heroes, map] = await Promise.all([createHeroes(g), createMap(g, fx, makeIsle())]);
if (FILM) g.dprCap = +(qs.get('dpr') || 1);
g.setQuality(qs.get('q') || (touch ? 'med' : 'high'));
const fit = () => g.size(innerWidth, innerHeight); addEventListener('resize', fit); fit();

// ===== game =====
const opening = createOpening(fx);
const s0 = makeIsle(), ME = 'me', TWO = 'two';
let s, tour, mode = 'demo', me = 0, wonT = 0;
function start(m, who = 0) { mode = m; me = who; wonT = 0; s = createIsle(m === 'two' ? [{ id: ME }, { id: TWO }] : who ? [null, { id: ME }] : [{ id: ME }, null]); tour = createTour(who ? 'patch' : 'stitch'); map.reset(s.level); found.clear(); gifts(); openChart(false); cam.cut = true; cam.yaw = cam.tilt = 0; cam.intro = m === 'demo' ? 1 : 0; if (m === 'demo') opening.stop(); else opening.start(); focus.t = 0; stars = -1; seen.fx = { ...s.fx }; seen.falls = [0, 0]; seen.saves = [0, 0]; lastKept = ''; document.body.dataset.mode = m; document.body.dataset.me = who; $('end').hidden = true; }
function swap() { if (mode !== 'solo') return; const a = s.players[me], b = s.players[1 - me]; [a.id, b.id] = [b.id, a.id]; [a.bot, b.bot] = [b.bot, a.bot]; me = 1 - me; document.body.dataset.me = me; focusT = 0.8; }

// ===== input: thumb stick and buttons, or keyboard =====
const keys = new Set(), pad = { x: 0, z: 0, jump: false, power: false, dash: false };
const GAME_KEYS = /^(Arrow|Space|Key[WASDEFGJ]|Shift|Enter|Period|Slash)/;
addEventListener('keydown', (e) => { if (mode !== 'demo' && GAME_KEYS.test(e.code)) e.preventDefault(); if (e.code === 'KeyQ' && !e.repeat) swap(); keys.add(e.code); });
addEventListener('keyup', (e) => keys.delete(e.code)); addEventListener('blur', () => { keys.clear(); Object.assign(pad, { x: 0, z: 0, jump: false, power: false, dash: false }); });
const any = (...k) => k.some((c) => keys.has(c));
// the stick pushes the way the camera sees it
const turned = (q) => { const c = Math.cos(cam.head), n = Math.sin(cam.head); return { ...q, x: q.x * c + q.z * n, z: q.z * c - q.x * n }; };
const axis = (l, r, u, d) => { const x = any(...r) - any(...l), z = any(...d) - any(...u), k = x && z ? 0.7071 : 1; return { x: x * k, z: z * k }; };
function inputs() {
  if (mode === 'demo') setInput(s, ME, tour(s));
  if (mode === 'solo') { const k = axis(['KeyA', 'ArrowLeft'], ['KeyD', 'ArrowRight'], ['KeyW', 'ArrowUp'], ['KeyS', 'ArrowDown']); setInput(s, ME, turned({ x: k.x || pad.x, z: k.z || pad.z, jump: any('Space') || pad.jump, power: any('KeyE', 'KeyF', 'KeyJ') || pad.power, dash: any('ShiftLeft', 'ShiftRight') || pad.dash, alt: false })); }
  if (mode === 'two') { setInput(s, ME, turned({ ...axis(['KeyA'], ['KeyD'], ['KeyW'], ['KeyS']), jump: any('Space'), power: any('KeyF', 'KeyE'), dash: any('ShiftLeft', 'KeyG'), alt: false })); setInput(s, TWO, turned({ ...axis(['ArrowLeft'], ['ArrowRight'], ['ArrowUp'], ['ArrowDown']), jump: any('ShiftRight', 'Slash'), power: any('Enter'), dash: any('Period'), alt: false })); }
}
{ const z = $('stick'), nub = $('nub'); let id = null, cx = 0, cy = 0;
  const move = (e) => { const r = 52, dx = e.clientX - cx, dy = e.clientY - cy, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / r); pad.x = (dx / d) * k; pad.z = (dy / d) * k; nub.style.transform = `translate(${(dx / d) * k * r}px,${(dy / d) * k * r}px)`; };
  z.addEventListener('pointerdown', (e) => { id = e.pointerId; z.setPointerCapture(id); const b = $('base').getBoundingClientRect(); cx = b.left + b.width / 2; cy = b.top + b.height / 2; if (Math.hypot(e.clientX - cx, e.clientY - cy) > 90) { cx = e.clientX; cy = e.clientY; } move(e); });
  z.addEventListener('pointermove', (e) => { if (e.pointerId === id) move(e); }); const up = (e) => { if (e.pointerId !== id) return; id = null; pad.x = pad.z = 0; nub.style.transform = ''; }; z.addEventListener('pointerup', up); z.addEventListener('pointercancel', up);
  for (const b of document.querySelectorAll('[data-btn]')) { const k = b.dataset.btn; b.addEventListener('pointerdown', (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); pad[k] = true; b.classList.add('on'); }); for (const ev of ['pointerup', 'pointercancel']) b.addEventListener(ev, () => { pad[k] = false; b.classList.remove('on'); }); } }
// drag anywhere else to look around
{ let id = null, x = 0, y = 0; const v = $('view'); v.addEventListener('pointerdown', (e) => { id = e.pointerId; x = e.clientX; y = e.clientY; v.setPointerCapture(id); }); v.addEventListener('pointermove', (e) => { if (e.pointerId !== id) return; cam.yaw -= (e.clientX - x) * 0.006; cam.tilt = clamp(cam.tilt + (e.clientY - y) * 0.004, -0.3, 0.6); x = e.clientX; y = e.clientY; }); for (const k of ['pointerup', 'pointercancel']) v.addEventListener(k, () => { id = null; }); }
document.addEventListener('contextmenu', (e) => e.preventDefault());
const begin = (m, who) => { audio.unlock(); start(m, who); away.fill(0); $('menu').hidden = true; };
$('asLumen').onclick = () => begin('solo', 0); $('asTide').onclick = () => begin('solo', 1); $('asTwo').onclick = () => begin('two', 0); $('swap').onclick = swap;
// ===== picking up where they left off =====
let kept = null, lastKept = '', keepT = 0;
const progress = (d) => d.lit.length + d.chests.length + d.stars.length;
function keep(force) { if (mode === 'demo') return; const d = { ...saveIsle(s), mode, me }, k = JSON.stringify([d.lit, d.chests, d.stars.length, d.won]); if (!progress(d) || (!force && k === lastKept)) return; lastKept = k; kept = d; writeSave(d); }
function offer() { $('go').hidden = !kept; }
$('go').onclick = () => { const d = kept; begin(d.mode === 'two' && !touch ? 'two' : 'solo', d.me ? 1 : 0); loadIsle(s, d); gifts(); seen.fx = { ...s.fx }; seenVictory.v = !!d.won; opening.stop(); cam.cut = true; };
readSave().then((d) => { if (d && progress(d)) { kept ||= d; offer(); } });
addEventListener('pagehide', () => keep(true)); document.addEventListener('visibilitychange', () => { if (document.hidden) keep(true); });
// a graphics reset (sleeping laptop, driver hiccup) loses the picture's light maps: keep the game and draw afresh
g.renderer.domElement.addEventListener('webglcontextlost', () => keep(true)); g.renderer.domElement.addEventListener('webglcontextrestored', () => setTimeout(g.relight));
$('stay').onclick = () => { keepExploring(s); wonT = 0; $('end').hidden = true; };
$('again').onclick = () => start(mode, me); $('home').onclick = () => { keep(true); start('demo'); $('menu').hidden = false; offer(); };
let sound = true; $('sound').onclick = () => { sound = !sound; audio.setEnabled(sound); $('sound').setAttribute('aria-pressed', sound); $('sound').classList.toggle('off', !sound); };

// ===== in-world hints: an icon over the hero who should act; a filling ring means hold =====
const hint = [0, 1].map((i) => { const c = document.createElement('canvas'); c.width = c.height = 128; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, toneMapped: false, opacity: 0 })); m.scale.setScalar(0.72); m.renderOrder = 20; g.scene.add(m); return { c: c.getContext('2d'), t, m, i, a: 0 }; });
function drawHint(h, hold, k) { const x = h.c, col = h.i ? '#58d8f5' : '#ffc44d'; x.clearRect(0, 0, 128, 128); x.fillStyle = 'rgba(10,22,30,.62)'; x.beginPath(); x.arc(64, 64, 50, 0, 7); x.fill(); x.fillStyle = x.strokeStyle = col; x.lineCap = 'round'; x.lineWidth = 6;
  if (h.i) { x.beginPath(); x.moveTo(64, 32); x.bezierCurveTo(92, 66, 90, 92, 64, 92); x.bezierCurveTo(38, 92, 36, 66, 64, 32); x.fill(); } else { x.beginPath(); x.arc(64, 64, 14, 0, 7); x.fill(); for (let i = 0; i < 8; i++) { const a = i * 0.785; x.beginPath(); x.moveTo(64 + Math.cos(a) * 22, 64 + Math.sin(a) * 22); x.lineTo(64 + Math.cos(a) * 31, 64 + Math.sin(a) * 31); x.stroke(); } }
  x.lineWidth = 8; if (hold) { x.beginPath(); x.arc(64, 64, 54, -1.571, -1.571 + Math.min(1, k * 1.5) * 6.283); x.stroke(); } else { x.globalAlpha = 1 - k; x.beginPath(); x.arc(64, 64, 38 + k * 22, 0, 7); x.stroke(); x.globalAlpha = 1; } h.t.needsUpdate = true; }
const mark = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 4).rotateX(Math.PI), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.9, 1.1), depthTest: false, transparent: true })); mark.renderOrder = 19; g.scene.add(mark);
function hints(dt) { const o = mode === 'demo' || !opening.hud ? null : currentObjective(s), t = uTime.value; mark.visible = !!o; if (o) { mark.position.set(o.x, o.y + 0.3 + Math.sin(t * 3) * 0.12, o.z); mark.rotation.y = t * 2; }
  for (const h of hint) { const p = s.players[h.i], hold = o && (o.action === 'PRISM' || o.action === 'BEAM'), mine = o && o.action !== 'GO' && (o.who === 'both' || o.who === (h.i ? 'tide' : 'lumen')) && !(p.lance || p.prism) && p.grounded && !p.bot; h.a = damp(h.a, mine ? 1 : 0, 7, dt); h.m.material.opacity = h.a; h.m.visible = h.a > 0.02; if (!h.m.visible) continue; h.m.position.set(p.x, p.y + 2.5 + Math.sin(t * 2.5) * 0.05, p.z); drawHint(h, hold, (t % 1.4) / 1.4); } }

// ===== camera =====
const cam = { p: V(0, 9, 26), t: V(0, 1, 6), pv: V(), cut: true, intro: 0, yaw: 0, tilt: 0, head: 0, lift: 0, lean: 0.62, rush: 1 }; let focusT = 0, stars = -1; const focus = { p: V(), t: 0, dur: 1, far: 9 };
const look = (p, dur, far = 0) => { focus.p.copy(p); focus.t = focus.dur = dur; focus.far = far; };
// How far along the line from a to b the first solid thing is (1 = clear view).
function clearTo(a, b) { let best = 1; for (const w of s.level.walls) { if ((w.light === false && w.prop) || (w.w < 2 && w.d < 2)) continue; let t0 = 0, t1 = best; for (const [o, d, lo, hi] of [[a.x, b.x - a.x, w.x - w.w / 2 - 0.4, w.x + w.w / 2 + 0.4], [a.y, b.y - a.y, w.y, w.y + w.h + (w.prop ? 1 : 0.4)], [a.z, b.z - a.z, w.z - w.d / 2 - 0.4, w.z + w.d / 2 + 0.4]]) { if (Math.abs(d) < 1e-6) { if (o < lo || o > hi) { t0 = 1; t1 = 0; } continue; } const p = (lo - o) / d, q = (hi - o) / d; t0 = Math.max(t0, Math.min(p, q)); t1 = Math.min(t1, Math.max(p, q)); } if (t0 < t1) best = Math.min(best, t0); } return best; }
const landClear = (a, b) => { for (let k = 0.12; k <= 1; k += 0.08) if (landAt(a.x + (b.x - a.x) * k, a.z + (b.z - a.z) * k) > a.y + (b.y - a.y) * k - 0.5) return false; return true; };
const spot = V(), eye = V(), from = V(); let wide = 0;
function camera(dt, c) {
  const [a, b] = s.players, portrait = innerHeight > innerWidth ? 1.45 : 1, lead = mode === 'two' ? null : s.players[mode === 'solo' ? me : 0], far = Math.hypot(a.x - b.x, a.z - b.z);
  // one person: the camera belongs to them and only widens for a partner nearby. two: frame both.
  const quick = Math.hypot(a.vx, a.vz) > Math.hypot(b.vx, b.vz) ? 0.85 : 0.15; cam.lean = damp(cam.lean, !lead ? (far > 40 ? quick : 0.5) : far > 14 || Math.abs(a.y - b.y) > 5 ? 0.96 : 0.7, 2.5, dt); const w = lead === b ? 1 - cam.lean : cam.lean, mx = a.x * w + b.x * (1 - w), my = Math.max(a.y * w + b.y * (1 - w), -0.9), mz = a.z * w + b.z * (1 - w);
  const sep = Math.max(Math.abs(a.x - b.x) / g.camera.aspect * 1.4, Math.abs(a.y - b.y) * 1.2, Math.abs(a.z - b.z) * 0.9), air = c.stance.some((q) => q === 'zip' || q === 'glide'), aiming = c.lance.length > 0 || a.prism || b.prism;
  cam.head = feed ? feed.head : damp(cam.head, clamp(mx * 0.009, -0.32, 0.32) - 0.08 + cam.yaw, 3, dt); wide = damp(wide, Math.max(Math.abs(mx) - 42, -52 - mz, mz - 36, 0) > 0 ? 1 : 0, 0.8, dt); const dist = (12.6 + wide * 2.4 + (lead && lead.run > 1.4 ? 1.5 : 0) + Math.min(sep, lead ? 10 : 32) * 0.85 + (air ? 4 : 0) + (aiming ? 3 : 0)) * portrait;
  spot.set(mx + Math.sin(cam.head) * -1.4, my + 1.3, mz - Math.cos(cam.head) * 1.4); let up = 0; const base = clamp(0.35 + cam.tilt + (air ? 0.06 : 0), 0.1, 1.3), h = lead || a, P = (k, d) => V(spot.x + Math.sin(cam.head) * Math.cos(k) * d, spot.y + Math.sin(k) * d, spot.z + Math.cos(cam.head) * Math.cos(k) * d);
  from.set(h.x, h.y + 1.2, h.z); while (up < 0.84) { const q = P(base + up, dist); if (clearTo(from, q) >= 1 && landClear(from, q)) break; up += 0.12; } cam.lift = damp(cam.lift, up, 2.6, dt); eye.copy(P(base + cam.lift, dist)); const T = spot.clone();
  if (c.done) { const k = clamp(wonT / 3.5, 0, 1), e = k * k * (3 - 2 * k), o = uTime.value * 0.05; T.lerp(V(28, 15.5, -44), e); eye.lerp(V(16 + Math.sin(o) * 5, 15, -10 + (portrait - 1) * 20), e); }
  else if (focus.t > 0) { focus.t -= dt; const u = 1 - focus.t / focus.dur, e = Math.sin(clamp(u, 0, 1) * Math.PI) ** 0.7; T.lerp(focus.p, e * (focus.far ? 0.75 : 0.3)); if (focus.far) eye.lerp(V(focus.p.x - 6, focus.p.y + 6, focus.p.z + focus.far * portrait), e * 0.75); }
  if (opening.on) opening.frame(eye, T, s.players, portrait);
  else if (cam.intro > 0) { // the picture behind the menu opens high over the whole isle, then swoops down to the heroes
    cam.intro = Math.max(0, cam.intro - dt / 5); const k = cam.intro, e = k * k * (3 - 2 * k); T.lerp(V(2, 2, -26), e); eye.lerp(V(-30 + (1 - k) * 26, 47, 72 + (portrait - 1) * 40), e); }
  if (cam.cut) { g.cut = true; cam.p.copy(eye); cam.t.copy(T); cam.pv.set(0, 0, 0); cam.cut = false; }
  // flying across the isle together: a tighter camera, so the pair stays in the picture
  cam.rush = damp(cam.rush, a.orb && b.orb ? 2.2 : 1, a.orb && b.orb ? 8 : 2, dt); const r = cam.rush;
  const k = 1 - Math.exp(-4.2 * r * dt); cam.t.lerp(T, k); cam.pv.addScaledVector(eye.sub(cam.p), 16 * r * r * dt).multiplyScalar(Math.exp(-7.6 * r * dt)); cam.p.addScaledVector(cam.pv, dt);
  cam.p.y = Math.max(cam.p.y, landAt(cam.p.x, cam.p.z) + 0.8, SEA + 0.6); const sh = map.shake, t = uTime.value; g.camera.position.copy(cam.p).add(V(Math.sin(t * 61) * sh * 0.5, Math.sin(t * 53) * sh * 0.5, 0)); g.camera.lookAt(cam.t); map.shake = damp(map.shake, 0, 6, dt); g.follow(cam.t.x, Math.max(0, cam.t.y - 1), cam.t.z - 2);
}
// lamps and stars found so far
function tally(c) { const n = s.level.motes.filter((m) => m.taken).length, k = n * 1000 + c.chests.filter(Boolean).length * 10 + c.lenses.filter((q, i) => s.level.lenses[i].lamp && q.lit).length; if (k === stars) return; stars = k; $('stars').textContent = n; $('chests').textContent = c.chests.filter(Boolean).length + '/' + c.chests.length; [...$('lamps').children].forEach((o, i) => o.classList.toggle('on', c.lenses[i].lit)); }

// ===== map: a small round chart, and a big one that also carries the pair to any light they have lit =====
const chartImg = (() => { const { h, NX, NZ } = landGrid(), W = NX * 2, H = NZ * 2, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), d = x.createImageData(W, H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const wx = LAND.x0 + i, wz = LAND.z0 + j, y = landAt(wx, wz), e = landAt(wx + 2, wz) - landAt(wx - 2, wz) + landAt(wx, wz + 2) - landAt(wx, wz - 2), l = clamp(1 - e * 0.07, 0.6, 1.4), road = y > -0.6 && roadDist(wx, wz) < 1.5; let q = y < -1.6 ? [24, 78, 100] : road ? [214, 176, 116] : y < 0.3 ? [222, 196, 142] : y > 17 ? [150, 138, 120] : [104 - y, 128 + y, 66]; if (y >= -1.6) q = q.map((v) => v * l); d.data.set([...q, 255], (j * W + i) * 4); } void h;
  x.putImageData(d, 0, 0); x.fillStyle = '#d9b98f'; for (const p of s0.platforms) if (p.h >= 1 && p.kind !== 'boulder' && Math.abs(p.x) < 40) { x.fillStyle = p.kind === 'wood' ? '#7a5a40' : p.y + p.h / 2 > 6 ? '#c8684a' : p.y + p.h / 2 > 3 ? '#cda27c' : p.kind === 'grass' ? '#86984a' : '#bfae95'; x.fillRect(p.x - p.w / 2 - LAND.x0, p.z - p.d / 2 - LAND.z0, p.w, p.d); } return c; })();
const mini = $('mini').getContext('2d'), big = $('chart').getContext('2d'), found = new Set(); let chartT = 0, chartOpen = false;
function sketch(x, W, scale, cx, cz, c, all) { const X = (v) => (v - cx) * scale + W / 2, H = x.canvas.height, Z = (v) => (v - cz) * scale + H / 2; x.imageSmoothingEnabled = true; x.fillStyle = 'rgb(24,78,100)'; x.fillRect(0, 0, W, H); x.drawImage(chartImg, X(LAND.x0), Z(LAND.z0), chartImg.width * scale, chartImg.height * scale);
  const dot = (px, pz, r, col, ring) => { x.beginPath(); x.arc(px, pz, r, 0, 7); x.fillStyle = col; x.fill(); if (ring) { x.lineWidth = r * 0.45; x.strokeStyle = ring; x.stroke(); } }, u = W / 100 * (all ? 0.62 : 1), edge = (px, pz) => { if (all) return [px, pz]; const a = px - W / 2, b = pz - H / 2, d = Math.hypot(a, b), m = W / 2 - 5 * u; return d > m ? [W / 2 + a / d * m, H / 2 + b / d * m] : [px, pz]; };
  s.level.chests.forEach((q) => { if (found.has(q.id) && !q.open) { x.fillStyle = '#ffd25a'; x.fillRect(X(q.x) - 2 * u, Z(q.z) - 1.6 * u, 4 * u, 3.2 * u); } });
  s.level.lenses.forEach((q) => { if (!q.lamp && !(q.gift && (found.has(q.id) || q.lit)) && !(q.id === 'ring0' && c.open)) return; const [a, b] = edge(X(q.x), Z(q.z)); if (q.gift && !all && a !== X(q.x)) return; dot(a, b, (q.lamp ? 3.4 : 3) * u, q.lit ? '#fff' : 'rgba(13,39,51,.75)', q.gift ? TINT[q.gift] : '#fff'); });
  [1, 0].forEach((i) => { const p = s.players[i]; dot(X(p.x), Z(p.z), 3.2 * u, i ? '#58d8f5' : '#ffb52e', '#08222e'); }); return [X, Z]; }
function chart(dt, c) { const p = s.players[mode === 'solo' ? me : 0]; for (const q of s.level.lenses) if (q.gift && !found.has(q.id) && Math.hypot(q.x - p.x, q.z - p.z) < 55) found.add(q.id); for (const q of s.level.chests) if (!found.has(q.id) && Math.hypot(q.x - p.x, q.z - p.z) < 26) found.add(q.id);
  if ((chartT -= dt) > 0) return; chartT = 0.1; if (chartOpen) sketch(big, 792, 3, 0, -30, c, true); else sketch(mini, 220, 2.1, p.x, p.z, c, false); }
function openChart(on) { chartOpen = on; $('atlas').hidden = !on; chartT = 0; if (!on) return; chart(0, combosOut(s)); const box = $('spots'); box.replaceChildren(); for (const id of ['home', 'lampA', 'lampB', 'lampC', 'windmill', 'stones', 'peak', 'temple', 'grove', 'farIsle']) if (lit(s.level, id)) { const q = s.level.lenses.find((n) => n.id === id) || { x: 0, z: 4 }, b = document.createElement('button'); b.style.left = ((q.x + 132) / 264) * 100 + '%'; b.style.top = ((q.z + 160) / 260) * 100 + '%'; b.setAttribute('aria-label', 'Travel to ' + (id === 'home' ? 'the square' : id)); b.onclick = () => { if (travel(s, id)) openChart(false); }; box.append(b); } }
$('mini').onclick = () => openChart(true); $('shut').onclick = () => openChart(false); $('atlas').onclick = (e) => { if (e.target === $('atlas')) openChart(false); };
addEventListener('keydown', (e) => { if (e.code === 'KeyM' && !e.repeat && mode !== 'demo') openChart(!chartOpen); if (e.code === 'Escape') openChart(false); });
// a new power: its picture swells in the middle, then joins the row
const badge = (id) => `<svg viewBox="0 0 24 24" fill="${id === 'dash' ? 'none' : 'currentColor'}" stroke="currentColor" stroke-width="${id === 'dash' ? 3 : 0}" stroke-linejoin="round" stroke-linecap="round"><path d="${ICON[id]}"/></svg>`;
function gained(id) { if (mode === 'demo') return; map.shake = 0.2; heroes.list.forEach((h, i) => { h.cheerT = 2; const p = s.players[i]; for (let k = 0; k < 3; k++) fx.burst(p.x, p.y + 1, p.z, 30, 3 + k, { ...fx.hueCol(k / 3 + i * 0.1, 1.8), life: 1.2, size: 0.09, g: 2 }); }); const b = $('boon'); b.style.color = TINT[id]; b.innerHTML = badge(id); b.classList.remove('go'); void b.offsetWidth; b.classList.add('go'); gifts(); }
function gifts() { $('gifts').innerHTML = Object.keys(s.level.gifts).map((id) => `<i style="color:${TINT[id]}">${badge(id)}</i>`).join(''); }

// ===== events: what the rules did this frame, turned into sound and effects =====
const seen = { fx: {}, falls: [0, 0] }; let thunk = 0;
map.emit = (e, i) => { if (mode === 'demo') return; const now = uTime.value;
  if (e === 'lens') { audio.play(i > 1 ? 'mote' : 'switch'); heroes.list.forEach((h) => { h.cheerT = 1.1; }); map.shake = 0.08; audio.play('ping'); if (i > 7) return; if (i < 3) look(V(29, 17, -46), 2.6); if (i === 3) look(V(-3.5, 8, -26), 2.2, 13); }
  else if (e === 'open') { map.shake = 0.3; audio.play('spring'); look(V(25, 9, -28), 4.6, 24); }
  else if (e === 'bell') audio.play('ping');
  else if (e === 'lamp') audio.play('mote'); else if (e === 'splash') audio.play('land'); else if (now - thunk > 0.08) { thunk = now; if (e === 'plank' || e === 'tink') audio.play('land'); if (e === 'gull') audio.play('whoosh'); } };
const say = (n) => { if (mode !== 'demo') audio.play(n); };
function onHero(e, h, k) { const p = h.holder.position;
  if (e === 'step') { fx.print(h); if (h.i) fx.burst(p.x, p.y + 0.03, p.z, 3, 0.9 * k, { ...fx.water, life: 0.35, size: 0.045 }); else if (k > 0.8) fx.burst(p.x, p.y + 0.05, p.z, 2, 0.7, { ...fx.spark, life: 0.5, size: 0.035, g: 2 }); }
  if (e === 'land') { map.thud = { x: p.x, z: p.z, k }; say('land'); fx.burst(p.x, p.y + 0.05, p.z, h.i ? 22 : 12, 1.2 + k * 2, h.i ? { ...fx.water, life: 0.5, size: 0.08 } : { r: 0.55, gr: 0.48, b: 0.38, a: 0.35, g: 1, life: 0.6, size: 0.18, grow: 0.5 }, 0.5); }
  if (e === 'jump') say('jump'); if (e === 'flip') { say('jump'); fx.burst(p.x, p.y + 0.5, p.z, 16, 2, h.i ? { ...fx.water, life: 0.5 } : { ...fx.spark, life: 0.6, size: 0.06 }); } }

const A = V(), B = V(), prevY = [0, 0]; let geyserOn = 0, beamHum = 0;
function draw(dt, real = dt) { // `real` keeps the opening on time on a slow screen, where dt is capped
  const moving = s.players.some((p) => !p.bot && (p.orb || Math.hypot(p.vx, p.vz) > 1)), unstage = opening.on ? opening.stage(s.players, real, moving, say, (i) => { heroes.list[i].cheerT = 1.5; }) : null; document.body.classList.toggle('opening', !opening.hud);
  const c = combosOut(s); uTime.value += dt; const t = uTime.value; map.cx = cam.t.x; map.cz = cam.t.z;
  s.players.forEach((p, i) => { uHeroes.value[i].set(p.x, p.y, p.z); map.hv[i].set(p.vx, p.vy, p.vz);
    if (p.y < SEA + 0.2 && prevY[i] >= SEA + 0.2) { fx.splash(p.x, p.z); say('wave'); } prevY[i] = p.y;
    const f = p.stats.falls; if (f > seen.falls[i]) { seen.falls[i] = f; fx.burst(p.x, p.y + 1, p.z, 40, 2.5, i ? { ...fx.water, life: 0.8 } : { ...fx.spark, life: 0.9 }); say('recall'); } });
  for (const k of ['wave', 'beam', 'dash', 'mote', 'spring', 'orb', 'gift', 'chest']) { if ((s.fx[k] || 0) > (seen.fx[k] || 0)) { say(k === 'orb' ? 'whoosh' : k === 'gift' ? 'victory' : k === 'chest' ? 'switch' : k); const T = s.players[1]; if (k === 'gift') gained(c.gifts.at(-1)); if (k === 'chest') { const q = s.level.chests.filter((n) => n.open).sort((m, n) => Math.hypot(m.x - T.x, m.z - T.z) - Math.hypot(n.x - T.x, n.z - T.z))[0]; for (let i = 0; i < 4; i++) fx.burst(q.x, q.y + 0.8, q.z, 26, 3.6, { ...fx.hueCol(i / 4, 1.8), life: 1.3, size: 0.09, g: 5 }, 1.5); heroes.list.forEach((h) => { h.cheerT = 1.4; }); } if (k === 'wave') fx.wave(T.x, T.y, T.z, s.level.gifts.wave ? 6.2 : 3.6); if (k === 'spring') { map.shake = 0.18; geyserOn = 1; } if (k === 'mote') { const p = s.players.find((q) => s.level.motes.some((m) => m.taken && !m.done && Math.hypot(m.x - q.x, m.z - q.z) < 3)); s.level.motes.forEach((m) => { if (m.taken && !m.done) { m.done = true; fx.burst(m.x, m.y, m.z, 22, 2.4, { ...fx.spark, life: 0.8, size: 0.06 }); } }); void p; } } seen.fx[k] = s.fx[k]; }
  const ob = currentObjective(s);
  s.players.forEach((p, i) => { const riding = c.geysers.some((q) => Math.hypot(q.x - p.x, q.z - p.z) < 1.8) && !p.grounded; const target = c.lance.length && i === 0 && p.lance ? A.set(c.lance[0].x1, c.lance[0].y1 + 0.6, c.lance[0].z1) : ob && ob.action === 'PRISM' && !p.prism ? A.set(ob.x, ob.y + 0.6, ob.z) : null;
    heroes.update(heroes.list[i], p, s.players[1 - i], dt, { riding, won: c.done, look: target, st: c.stance[i] }, onHero);
    if (p.dashAnim > 0) for (let k = 0; k < 3; k++) fx.spawn(p.x, p.y + 0.4 + Math.random(), p.z, -p.vx * 0.15, 0, -p.vz * 0.15, i ? { ...fx.water, life: 0.45, size: 0.1, g: 3 } : { ...fx.spark, life: 0.45, size: 0.08, g: 0 }); });
  s.players.forEach((p, i) => { if ((p.saves || 0) > seen.saves[i]) { seen.saves[i] = p.saves; if (p.y < 1) { fx.wave(p.x, SEA + 0.1, p.z, 5); fx.burst(p.x, SEA + 0.4, p.z, 40, 6, { ...fx.water, life: 0.9, size: 0.12 }, 2); ripple(p.x, p.z, 2); } say('wave'); } });
  c.stance.forEach((st, i) => { const p = s.players[i], sp = Math.hypot(p.vx, p.vz); // trails
    if (st === 'orb') for (let k = 0; k < 4; k++) fx.spawn(p.x + (Math.random() - 0.5) * 0.3, p.y + 0.95 + (Math.random() - 0.5) * 0.3, p.z, 0, 0, 0, i ? { r: 0.3, gr: 1.4, b: 1.9, a: 0, g: 0, life: 0.6, size: 0.16, grow: -0.15 } : { ...fx.spark, g: 0, life: 0.6, size: 0.16, grow: -0.15 });
    if (st === 'glide') for (const q of [-1, 1]) fx.spawn(p.x - Math.sin(p.facing) * 1.4 * q, p.y + 1.4, p.z + Math.cos(p.facing) * 1.4 * q, 0, -0.3, 0, { ...fx.spark, g: 0.4, life: 0.9, size: 0.06 });
    if (st === 'zip' && Math.random() < 0.7) fx.spawn(p.x, p.y + 2.25, p.z, -p.vx * 0.2, 1, -p.vz * 0.2, { ...fx.spark, life: 0.4, size: 0.05 });
    if (st === 'swim' && sp > 1) { fx.spawn(p.x + (Math.random() - 0.5) * 0.6, SEA + 0.12, p.z + (Math.random() - 0.5) * 0.6, p.vx * 0.2, 1 + Math.random(), p.vz * 0.2, { ...fx.water, life: 0.4, size: 0.08 }); if (Math.random() < dt * 4) ripple(p.x, p.z, 0.5); } });
  // light: from the staff, through Tide, out in every colour
  fx.resetBeams(); const flick = 1 + Math.sin(t * 47) * 0.08;
  c.lance.forEach((q, i) => { if (i === 0) heroes.tipOf(0, A); else A.set(q.x0, q.y0 + 0.15, q.z0); B.set(q.x1, q.y1 + (c.lance.length > 1 && i === 0 ? 0.15 : 0), q.z1); fx.beam(A, B, (q.rainbow ? 0.15 : 0.075) * flick, q.rainbow ? 1 : 0, 1.05);
    for (let k = 0; k < 2; k++) fx.spawn(B.x, B.y, B.z, (Math.random() - 0.5) * 3, Math.random() * 2.5, (Math.random() - 0.5) * 3, q.rainbow ? { ...fx.hueCol(Math.random(), 1.8), life: 0.45, size: 0.07 } : { ...fx.spark, life: 0.4, size: 0.05 }); });
  if (c.lance.length && t - beamHum > 0.42) { beamHum = t; if (c.lance[1]) say('mote'); }
  for (const q of s.beams) if (q.ttl > 0.05) { heroes.tipOf(0, A); B.set(q.x1, q.y1, q.z1); fx.beam(A, A.clone().lerp(B, Math.min(1, (0.25 - q.ttl) * 9)), 0.08, 0, q.ttl * 5); }
  // prism Tide shows where light would leave, so aiming reads before the beam arrives
  const T = s.players[1]; if (T.prism && c.lance.length < 2) { A.set(T.x, T.y + 1.15, T.z); B.set(T.x + Math.cos(T.facing) * 3.4, T.y + 1.15, T.z + Math.sin(T.facing) * 3.4); fx.beam(A, B, 0.05, 1, 0.22); }
  if (c.done) { wonT += dt; if (Math.random() < dt * 9) { const h = Math.random(); fx.burst(28 + (Math.random() - 0.5) * 20, 18 + Math.random() * 7, -42 + Math.random() * 6, 46, 5.5, { ...fx.hueCol(h, 1.9), life: 1.5, size: 0.11, g: 4 }, 0.6); } if (wonT > 5 && mode !== 'demo' && !feed) $('end').hidden = false; if (wonT > 9 && mode === 'demo') start('demo'); }
  if (mode === 'demo' && s.time > 120) start('demo');
  const dusk = map.dusk; g.uDusk.value = dusk; g.renderer.toneMappingExposure = 0.85 - dusk * 0.36; g.sun.intensity = 3.2 - dusk * 1.7; g.scene.fog.color.setRGB(0.58 - dusk * 0.36, 0.49 - dusk * 0.27, 0.39 - dusk * 0.08);
  map.update(dt, c); fx.update(dt, c, s); unstage?.(); hints(dt); tally(c); if (mode !== 'demo') chart(dt, c); camera(dt, c); g.render(dt);
  if (geyserOn) geyserOn = 0; focusT -= dt;
}
const seenVictory = { v: false };
// On one keyboard, when someone walks away the computer plays their hero until they touch a key again.
const away = [0, 0];
function cover() { if (mode !== 'two') return; const on = [ONE, TWOS].map((l) => l.some((k) => keys.has(k))); on.forEach((v, i) => { away[i] = v ? 0 : away[i] + 1 / 60; }); on.forEach((v, i) => { const p = s.players[i]; if (v) p.bot = false; else if (away[i] > 30 && away[1 - i] < 3) p.bot = true; }); }
const ONE = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'KeyF', 'KeyE', 'ShiftLeft', 'KeyG'], TWOS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftRight', 'Slash', 'Enter', 'Period'];
function tickSim() { inputs(); cover(); if ((keepT += 1 / 60) > 2) { keepT = 0; keep(false); } step(s, 1 / 60); if (s.phase === 'victory' && !seenVictory.v) { seenVictory.v = true; say('victory'); } if (s.phase === 'playing') seenVictory.v = false; }

// ===== in a room: phones play, frames arrive, this page only draws =====
function startRoom() { start('two'); feed = createFeed(s); if (firstFrame) feed.push(firstFrame, performance.now()); seen.fx = { ...s.fx }; tickRoom(0); gifts(); window.CPCoopSound = () => audio.unlock(); }
let roomNew = true;
function tickRoom(dt) {
  if (!feed.advance(dt)) return;
  const people = s.players.filter((p) => !p.bot), m = people.length === 1 ? 'solo' : 'two', who = people.length === 1 ? s.players.indexOf(people[0]) : 0;
  if (m !== mode || who !== me) { mode = m; me = who; document.body.dataset.mode = m; }
  if (roomNew) { roomNew = false; cam.cut = true; seen.fx = { ...s.fx }; s.players.forEach((p, i) => { seen.falls[i] = p.stats.falls; seen.saves[i] = p.saves; }); s.level.motes.forEach((q) => { q.done = q.taken; }); gifts(); }
  audio.setSynergy(Math.hypot(s.players[0].x - s.players[1].x, s.players[0].z - s.players[1].z) < 4.2);
  if (s.phase === 'victory' && !seenVictory.v) { seenVictory.v = true; audio.setMode('victory'); say('victory'); } if (s.phase === 'playing') seenVictory.v = false;
}

// ===== loop, with a quality ladder that steps down when frames run long =====
start('demo');
if (FILM) {
  // fixed-step rendering for stills and clips: advance(n) runs n sim steps and draws once
  window.advance = (n, drawIt = true) => { for (let i = 0; i < n; i++) tickSim(); if (drawIt) draw(n / 60); };
  window.skip = (sec) => { for (let i = 0; i < sec * 15; i++) { for (let k = 0; k < 4; k++) tickSim(); const r = g.render; g.render = () => {}; draw(4 / 60); g.render = r; } };
  window.state = () => ({ t: s.time, phase: s.phase, p: s.players.map((p) => [p.x, p.y, p.z, p.facing]) }); window.ghosts = (x0, x1, z0, z1, st) => { const R = new THREE.Raycaster(), out = [], ms = []; R.layers.enableAll(); g.scene.traverse((o) => { if (o.isMesh && o.visible && o.frustumCulled !== false && !o.material.transparent && !o.isSkinnedMesh && !(o.material.alphaTest > 0)) ms.push(o); }); for (let x = x0; x <= x1; x += st) for (let z = z0; z <= z1; z += st) for (const lv of [60, 5.5, 2.5]) { const q = groundAt(s.level, x, z, lv); if (!q || solidAt(s.level, x, z, q.top + 0.2)) continue; R.set(new THREE.Vector3(x, q.top + 1.1, z), new THREE.Vector3(0, -1, 0)); R.far = 0.75; const h = R.intersectObjects(ms, false)[0]; if (h) out.push([x.toFixed(1), (q.top).toFixed(1), z.toFixed(1), (h.point.y - q.top).toFixed(2)]); if (lv === 60 && q.top < 2.6) break; } return out; };
window.landY = landAt; window.camYaw = (v) => { cam.yaw = v; cam.cut = true; }; window.camHead = () => cam.head; window.camSnap = () => { cam.intro = 0; opening.stop(); cam.cut = true; }; window.g = g; window.begin = begin; window.pad = pad; window.S = () => s; window.THREE_ = THREE;
  $('menu').hidden = !qs.has('menu');
} else {
  const saved = (() => { try { return sessionStorage.getItem('isle-quality'); } catch { return null; } })(), keepLevel = () => { try { sessionStorage.setItem('isle-quality', g.level); } catch { /* private window */ } };
  if (TV) startRoom();
  // Time a few finished pictures behind the loading screen and start on the best level this screen can keep up with.
  if (!qs.has('q')) {
    const gl = g.renderer.getContext(), px = new Uint8Array(4), done = () => gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px), cost = (level) => { g.setQuality(level); for (let i = 0; i < 2; i++) draw(1 / 60); done(); const t0 = performance.now(); for (let i = 0; i < 4; i++) { draw(1 / 60); done(); } return (performance.now() - t0) / 4; };
    if (ORDER.includes(saved)) g.setQuality(saved); else { const med = cost('med'); if (med < 8) { if (cost('high') > 15) g.setQuality('med'); } else if (med > 20) { const low = cost('low'); if (low > 26) g.setQuality('min'); } }
    if (TV) opening.start(); else cam.intro = 1; cam.cut = true;
  }
  if (TV) { seen.fx = { ...s.fx }; parent.postMessage({ t: 'coop:ready' }, location.origin); }
  let last = performance.now(), acc = 0, slow = 0, n = 0;
  g.renderer.setAnimationLoop((now) => {
    const raw = Math.max(0, (now - last) / 1000), dt = Math.min(raw, 0.05); last = now; // the first picture can be stamped before `last`
    if (feed) { audio.updateFluid({ paused }); if (paused) { g.render(0); return; } tickRoom(Math.min(raw, 1)); }
    else { acc += dt; let k = 0; while (acc >= 1 / 60 && k++ < 4) { tickSim(); acc -= 1 / 60; } if (acc > 0.1) acc = 0; }
    draw(dt, Math.min(raw, 0.25));
    // step down a level when frames run long, and remember it for the next round
    if (cam.intro > 0 || opening.on) n = 0; if (++n > 90 && raw < 0.5 && !qs.has('q')) { slow = slow * 0.97 + raw * 0.03; if (slow > 0.024) { const i = ORDER.indexOf(g.level); if (i < ORDER.length - 1) { g.setQuality(ORDER[i + 1]); keepLevel(); } n = 0; slow = 0.016; } } else if (n <= 90) slow = 0.016; });
}
{ const l = $('loading'); l.classList.add('gone'); setTimeout(() => l.remove(), 900); } document.body.classList.add('ready'); window.ready = true; window.isleState = () => ({ level: g.level, at: s.players.map((p) => [p.x, p.y, p.z]), camera: cam.p.toArray(), time: s.time });
})().catch((e) => { console.error(e); const box = document.getElementById('loading'); if (box) box.textContent = window.WebGL2RenderingContext ? 'Could not load. Check the internet and try again.' : 'This screen can\u2019t show 3D games.'; });
