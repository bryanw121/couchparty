// Multi-touch + keyboard controls for Stitch & Patch (works on phones & desktop without WebGL).
import '../public/touch-controls.js';

export function installControls(send, { pauseButton = false, onSwap = null } = {}) {
  const $ = (id) => document.getElementById(id);
  const stickInput = { x: 0, z: 0 }, touchActions = new Set(), keys = new Set(), bindings = [], listeners = [];
  let playing = true, role = 'stitch', stopped = false;
  const mapping = { ' ': 'jump', j: 'power', k: 'alt' };
  const listen = (el, type, fn, opts) => { el.addEventListener(type, fn, opts); listeners.push(() => el.removeEventListener(type, fn, opts)); };

  function packet() {
    let x = Number(keys.has('d') || keys.has('arrowright')) - Number(keys.has('a') || keys.has('arrowleft'));
    let z = Number(keys.has('s') || keys.has('arrowdown')) - Number(keys.has('w') || keys.has('arrowup'));
    if (!x && !z) { x = stickInput.x; z = stickInput.z; }
    const m = { t: 'coop:input', x: playing ? x : 0, z: playing ? z : 0, jump: false, power: false, alt: false };
    if (playing) {
      for (const k of ['jump', 'power', 'alt']) m[k] = touchActions.has(k);
      for (const [key, action] of Object.entries(mapping)) if (keys.has(key)) m[action] = true;
    }
    return m;
  }
  const emit = (explicitReset = false) => { if (!stopped) send(explicitReset ? { ...packet(), reset: true } : packet()); };

  function bind(el, down, move, up) {
    let owner = null, captured = false;
    function release() {
      if (owner === null) return false;
      const id = owner; owner = null; captured = false; up();
      try { el.releasePointerCapture(id); } catch {}
      return true;
    }
    listen(el, 'pointerdown', (e) => {
      if (owner !== null || !playing || el.disabled) return;
      e.preventDefault(); owner = e.pointerId;
      try { el.setPointerCapture(owner); captured = true; } catch {}
      down(e); emit();
    });
    listen(el, 'pointermove', (e) => {
      if (e.pointerId !== owner) return;
      if (e.pointerType === 'mouse' && e.buttons === 0) { if (release()) emit(); return; }
      if (move) { e.preventDefault(); move(e); emit(); }
    });
    const end = (e) => { if (e.pointerId === owner && release()) emit(); };
    for (const n of ['pointerup', 'pointercancel']) listen(window, n, end, true);
    listen(el, 'lostpointercapture', end);
    bindings.push({ release, check() { if (owner !== null && captured && el.hasPointerCapture && !el.hasPointerCapture(owner) && release()) emit(); } });
  }

  const stick = $('move'), base = stick.querySelector('.stick-base'), knob = stick.querySelector('.stick-knob'), origin = { x: 0, y: 0 };
  let radius = 48;
  const move = (e) => {
    const sample = globalThis.CPThumb.sample(e.clientX, e.clientY, origin, radius), r = stick.getBoundingClientRect();
    stickInput.x = sample.x; stickInput.z = sample.y;
    base.style.left = (origin.x - r.left) + 'px'; base.style.top = (origin.y - r.top) + 'px';
    knob.style.transform = `translate(${sample.dx}px,${sample.dy}px)`;
  };
  bind(stick, (e) => {
    const r = stick.getBoundingClientRect();
    origin.x = e.clientX; origin.y = e.clientY;
    radius = Math.min(64, Math.max(44, r.width * 0.24));
    stickInput.x = stickInput.z = 0;
    base.style.left = (origin.x - r.left) + 'px'; base.style.top = (origin.y - r.top) + 'px';
  }, move, () => {
    stickInput.x = stickInput.z = 0; knob.style.transform = ''; base.style.left = '50%'; base.style.top = '50%';
  });

  for (const el of document.querySelectorAll('[data-action]')) {
    const k = el.dataset.action;
    bind(el, () => { touchActions.add(k); el.classList.add('held'); try { navigator.vibrate?.(8); } catch {} }, null, () => { touchActions.delete(k); el.classList.remove('held'); });
  }
  const unbindGaps = globalThis.CPThumb.fillActionGaps($('controls').querySelector('.actions'), [...document.querySelectorAll('[data-action]')]);
  const clearHeld = () => { bindings.forEach((b) => b.release()); touchActions.clear(); stickInput.x = stickInput.z = 0; };
  const reset = (explicit = true) => { clearHeld(); keys.clear(); for (const el of document.querySelectorAll('[data-action]')) el.classList.remove('held'); emit(explicit); };
  const unprotect = globalThis.CPThumb.protect($('controls'), () => reset(true));
  for (const e of ['blur', 'pagehide', 'resize', 'orientationchange']) listen(window, e, () => reset(true));
  for (const e of ['touchend', 'touchcancel']) listen(window, e, (ev) => { if (!ev.touches?.length) { clearHeld(); emit(false); } }, true);
  listen(document, 'visibilitychange', () => { if (document.hidden) reset(true); });

  const accepted = ['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ', 'j', 'k', 'tab', 'r'];
  function key(e, held) {
    if (held && e.repeat) return;
    const k = e.key.toLowerCase();
    if (!playing || !accepted.includes(k)) return;
    e.preventDefault();
    if (k === 'tab') { if (held && onSwap) onSwap(); return; }
    if (k === 'r') { if (held) reset(true); return; }
    if (held) keys.add(k); else keys.delete(k);
    emit();
  }
  listen(window, 'keydown', (e) => key(e, true));
  listen(window, 'keyup', (e) => key(e, false));
  const timer = setInterval(() => { if (playing && !document.hidden) { bindings.forEach((b) => b.check()); emit(); } }, 100);

  const head = $('controls').querySelector('.control-head');
  const end = document.createElement('button');
  end.textContent = 'End'; end.hidden = true; end.onclick = () => { reset(true); send({ t: 'coop:quit' }); };
  head.appendChild(end);
  const pause = pauseButton ? document.createElement('button') : null;
  if (pause) { pause.type = 'button'; pause.textContent = 'Pause'; pause.onclick = () => { reset(true); send({ t: 'game:pause', paused: true }); }; head.appendChild(pause); }

  return {
    reset,
    update(g, you) {
      const p = g.players.find((q) => q.id === you?.id);
      const next = !!p && !p.bot && !g.paused;
      if (playing && !next) reset(true);
      playing = next;
      role = p?.role || 'stitch';
      end.hidden = !you?.isHost;
      if (pause) pause.disabled = !playing;
      $('controls').classList.toggle('spectator', !playing);
      const isLumen = role === 'stitch';
      $('identity').textContent = p ? (isLumen ? `${p.name} · LUMEN (SUN-BEAM)` : `${p.name} · TIDE (TIDAL BELL)`) : 'SPECTATING · 2 PLAYERS MAX';
      $('roleHint').textContent = isLumen ? 'PLANT LIGHT-PRISMS & BLIND TEMPEST-9' : 'RING WAVE GEYSERS, SHATTER ICE & DOUSE CORE';
      $('power').textContent = isLumen ? 'BEAM' : 'WAVE';
      $('power').classList.toggle('patch', !isLumen);
      $('alt').textContent = isLumen ? 'RECALL' : 'PING';
    },
    stop() {
      if (stopped) return;
      reset(true); stopped = true; unprotect(); unbindGaps(); clearInterval(timer);
      listeners.forEach((fn) => fn()); end.remove(); pause?.remove();
    },
  };
}

function drawPhoneView(g, youId) {
  const cv = document.getElementById('miniMap');
  if (!cv || !g?.level) return;
  const chEl = document.getElementById('pvChapter'), callEl = document.getElementById('pvCall'), stEl = document.getElementById('pvStory');
  const bossBox = document.getElementById('pvBoss'), bossFill = document.getElementById('pvBossFill');
  if (chEl) chEl.textContent = g.chapterTitle || 'Lumen & Tide';
  if (callEl) callEl.textContent = g.call || '';
  if (stEl) stEl.textContent = g.story || '';
  const b = g.level.boss;
  if (bossBox) bossBox.hidden = !b;
  if (b && bossFill) bossFill.style.width = `${Math.round((b.hp / b.maxHp) * 100)}%`;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(200, Math.round(cv.clientWidth * dpr)), h = Math.max(90, Math.round(cv.clientHeight * dpr));
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  const ctx = cv.getContext('2d');
  if (!ctx) return;

  // Twilight lighthouse sky & sea backdrop
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#0f1d30'); grad.addColorStop(1, '#1a3852');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);

  // Camera centered between Lumen & Tide
  const ps = g.players || [];
  const cx = ps.length >= 2 ? (ps[0].x + ps[1].x) / 2 : (ps[0]?.x || 0);
  const cy = ps.length >= 2 ? Math.max(1.2, (ps[0].y + ps[1].y) / 2 + 1.1) : 1.5;
  const spanX = g.chapter === 3 ? 26 : 24;
  const scale = w / spanX;
  const sx = (x) => w / 2 + (x - cx) * scale;
  const sy = (y) => h * 0.72 - (y - cy) * scale * 0.85;

  // Platforms & bridges
  for (const pl of g.level.platforms || []) {
    if (pl.active === false) {
      ctx.strokeStyle = 'rgba(242,193,68,0.28)'; ctx.setLineDash([5, 5]);
      ctx.strokeRect(sx(pl.x - pl.w / 2), sy(pl.y + pl.h / 2), pl.w * scale, Math.max(5, pl.h * scale * 0.6));
      ctx.setLineDash([]); continue;
    }
    ctx.fillStyle = pl.kind === 'ruler' ? '#f2c144' : pl.kind === 'toolbox' ? '#c84b3e' : pl.kind === 'metal' ? '#7a8ea3' : '#8a5d36';
    ctx.fillRect(sx(pl.x - pl.w / 2), sy(pl.y + pl.h / 2), pl.w * scale, Math.max(6, pl.h * scale * 0.75));
  }

  // Pegboard wall (Ch. 2)
  if (g.level.pegWall) {
    const pw = g.level.pegWall;
    ctx.fillStyle = 'rgba(122,82,48,0.45)';
    ctx.fillRect(sx(pw.xMin), sy(pw.yMax), (pw.xMax - pw.xMin) * scale, (pw.yMax - pw.yMin) * scale * 0.85);
  }

  // Pressure plates, seesaws, switches, latches, springs, crates
  for (const p of g.level.plates || []) {
    ctx.fillStyle = p.pressed ? '#6effb0' : '#e6b842';
    ctx.fillRect(sx(p.x - p.r * 0.7), sy(p.y + 0.12), p.r * 1.4 * scale, 5);
  }
  for (const sw of g.level.seesaws || []) {
    ctx.save(); ctx.translate(sx(sw.x), sy(sw.y)); ctx.rotate(-sw.tilt * 0.3);
    ctx.fillStyle = '#ffd36b'; ctx.fillRect(-sw.w * scale / 2, -3, sw.w * scale, 6); ctx.restore();
  }
  for (const sw of g.level.switches || []) {
    ctx.fillStyle = sw.triggered ? '#6effb0' : '#ffd36b';
    ctx.beginPath(); ctx.arc(sx(sw.x), sy(sw.y), 6, 0, Math.PI * 2); ctx.fill();
  }
  for (const l of g.level.latches || []) {
    ctx.fillStyle = l.locked ? '#52e088' : l.pinned ? '#68e8ff' : '#e89038';
    ctx.fillRect(sx(l.x) - 5, sy(l.y) - 10, 10, 20);
  }
  for (const sp of g.level.springs || []) {
    ctx.fillStyle = '#7ef58a'; ctx.fillRect(sx(sp.x) - 7, sy(sp.y) - 4, 14, 6);
  }
  for (const c of g.level.crates || []) {
    if (c.broken) continue;
    ctx.fillStyle = '#8ef0ff'; ctx.fillRect(sx(c.x) - 7, sy(c.y) - 10, 14, 16);
    ctx.fillStyle = '#ffd94a'; ctx.fillRect(sx(c.x) - 3, sy(c.y) - 6, 6, 8);
  }

  // Goal portal
  if (g.level.goal) {
    ctx.strokeStyle = g.level.goal.unlocked ? '#68ffcf' : '#65758a';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(sx(g.level.goal.x), sy(g.level.goal.y + 1.1), 11, 0, Math.PI * 2); ctx.stroke();
  }

  // Light-Prisms
  for (const n of g.nails || []) {
    ctx.fillStyle = '#ffe978';
    ctx.beginPath(); ctx.moveTo(sx(n.x), sy(n.y) - 7); ctx.lineTo(sx(n.x) + 6, sy(n.y)); ctx.lineTo(sx(n.x), sy(n.y) + 7); ctx.lineTo(sx(n.x) - 6, sy(n.y)); ctx.closePath(); ctx.fill();
  }

  // Tempest-9 Boss (Ch. 3)
  if (b && b.state !== 'defeated') {
    const bx = sx(b.x), by = sy(b.y + 1.3);
    if (b.suctionActive && b.state === 'sweep') {
      ctx.fillStyle = 'rgba(92,232,255,0.18)';
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.arc(bx, by, 58, Math.PI * 0.25 + b.angle * 0.4, Math.PI * 0.75 + b.angle * 0.4); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = '#364458'; ctx.beginPath(); ctx.arc(bx, by, 18, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = b.state === 'jammed' ? '#68e8ff' : '#e6b842'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#ff3868'; ctx.beginPath(); ctx.arc(bx, by - 16, 7, 0, Math.PI * 2); ctx.fill();
  }

  // Lumen & Tide characters + YOU ring
  for (const p of ps) {
    const px = sx(p.x), py = sy(p.y + 0.55);
    const isLumen = p.role === 'stitch';
    if (p.id === youId) {
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(px, py, 12, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = isLumen ? '#ffd659' : '#3cd6ea';
    ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = `bold ${Math.round(9 * dpr)}px system-ui`; ctx.textAlign = 'center';
    ctx.fillText(isLumen ? 'Lumen' : 'Tide', px, py - 14);
  }
}

export function startController() {
  document.body.className = 'controller';
  let last = performance.now();
  const controls = installControls((m) => parent.postMessage(m, location.origin), { pauseButton: true });
  window.addEventListener('message', (e) => {
    if (e.source !== parent || e.origin !== location.origin) return;
    if (e.data?.t === 'coop:state') {
      last = performance.now();
      controls.update(e.data.g, e.data.you);
      drawPhoneView(e.data.g, e.data.you?.id);
    }
    if (e.data?.t === 'coop:reset') controls.reset(true);
  });
  setInterval(() => { if (performance.now() - last > 1500) controls.reset(true); }, 500);
  parent.postMessage({ t: 'coop:ready' }, location.origin);
}
