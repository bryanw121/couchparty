// Multi-touch + keyboard + Bluetooth/USB Gamepad controls for Lumen & Tide (works on phones & desktop).
import '../public/touch-controls.js';
import { createChart } from './isle-chart.js';

export function sampleGamepad(gp) {
  if (!gp || !gp.connected) return null;
  const b = gp.buttons || [], ax = gp.axes || [];
  let x = Number(ax[0] || 0), z = Number(ax[1] || 0);
  const mag = Math.hypot(x, z);
  if (mag < 0.17) { x = 0; z = 0; }
  else if (mag > 1) { x /= mag; z /= mag; }
  const dpadX = Number(!!b[15]?.pressed) - Number(!!b[14]?.pressed);
  const dpadZ = Number(!!b[13]?.pressed) - Number(!!b[12]?.pressed);
  if (dpadX || dpadZ) { x = dpadX; z = dpadZ; }
  const jump = !!b[0]?.pressed;
  const power = !!(b[2]?.pressed || b[7]?.pressed || b[7]?.value > 0.35);
  const dash = !!(b[1]?.pressed || b[5]?.pressed);
  const alt = !!(b[3]?.pressed || b[6]?.pressed || b[6]?.value > 0.35);
  const swap = !!b[4]?.pressed;
  const active = Math.abs(x) > 0.01 || Math.abs(z) > 0.01 || jump || power || dash || alt || swap;
  return { x, z, jump, power, dash, alt, swap, active };
}

export function rumbleGamepads(duration = 70, strongMagnitude = 0.5, weakMagnitude = 0.35) {
  try {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const gp of pads || []) {
      gp?.vibrationActuator?.playEffect?.('dual-rumble', {
        startDelay: 0, duration, strongMagnitude, weakMagnitude,
      }).catch(() => {});
    }
  } catch {}
}

export function installControls(send, { pauseButton = false, onSwap = null, onVariant = null } = {}) {
  const $ = (id) => document.getElementById(id);
  const stickInput = { x: 0, z: 0 }, touchActions = new Set(), keys = new Set(), bindings = [], listeners = [];
  let playing = true, role = 'stitch', stopped = false, curVariant = 'coastal', prevPadSwap = false, padActive = false;
  const mapping = { ' ': 'jump', j: 'power', k: 'alt', shift: 'dash' };
  const listen = (el, type, fn, opts) => { el.addEventListener(type, fn, opts); listeners.push(() => el.removeEventListener(type, fn, opts)); };

  function packet() {
    let x = Number(keys.has('d') || keys.has('arrowright')) - Number(keys.has('a') || keys.has('arrowleft'));
    let z = Number(keys.has('s') || keys.has('arrowdown')) - Number(keys.has('w') || keys.has('arrowup'));
    if (!x && !z) { x = stickInput.x; z = stickInput.z; }
    let pad = null;
    try {
      const pads = navigator.getGamepads ? navigator.getGamepads() : null;
      if (pads && pads[0]) pad = sampleGamepad(pads[0]);
    } catch {}
    if (pad) {
      if (pad.swap && !prevPadSwap && onSwap) onSwap();
      prevPadSwap = pad.swap;
      if (pad.active) padActive = true;
      if (!x && !z && (pad.x || pad.z)) { x = pad.x; z = pad.z; }
    } else {
      prevPadSwap = false;
    }
    const m = { t: 'coop:input', x: playing ? x : 0, z: playing ? z : 0, jump: false, power: false, alt: false, dash: false };
    if (playing) {
      for (const k of ['jump', 'power', 'alt']) m[k] = touchActions.has(k);
      for (const [key, action] of Object.entries(mapping)) if (keys.has(key)) m[action] = true;
      if (pad) {
        if (pad.jump) m.jump = true;
        if (pad.power) m.power = true;
        if (pad.dash) m.dash = true;
        if (pad.alt) m.alt = true;
      }
    }
    return m;
  }
  const emit = (explicitReset = false) => { if (!stopped) send(explicitReset ? { ...packet(), reset: true } : packet()); };

  let lastMoveEmit = 0;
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
      down(e); lastMoveEmit = performance.now(); emit();
    });
    listen(el, 'pointermove', (e) => {
      if (e.pointerId !== owner) return;
      if (e.pointerType === 'mouse' && e.buttons === 0) { if (release()) emit(); return; }
      if (move) {
        e.preventDefault(); move(e);
        const now = performance.now();
        if (now - lastMoveEmit >= 33) { lastMoveEmit = now; emit(); }
      }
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

  const accepted = ['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ', 'j', 'k', 'shift', 'v', 'tab', 'r'];
  function key(e, held) {
    if (held && e.repeat) return;
    const k = e.key.toLowerCase();
    if (!playing || !accepted.includes(k)) return;
    e.preventDefault();
    if (k === 'tab') { if (held && onSwap) onSwap(); return; }
    if (k === 'v') { if (held && onVariant) onVariant(); return; }
    if (k === 'r') { if (held) reset(true); return; }
    if (held) keys.add(k); else keys.delete(k);
    emit();
  }
  listen(window, 'keydown', (e) => key(e, true));
  listen(window, 'keyup', (e) => key(e, false));
  const timer = setInterval(() => { if (playing && !document.hidden) { bindings.forEach((b) => b.check()); emit(); } }, 100);
  let lastPadSig = '';
  const pollPad = () => {
    if (stopped) return;
    if (playing && !document.hidden && navigator.getGamepads) {
      const gp = navigator.getGamepads()?.[0];
      const s = sampleGamepad(gp);
      if (s && (s.active || padActive)) {
        const sig = `${s.x.toFixed(2)},${s.z.toFixed(2)},${+s.jump}${+s.power}${+s.dash}${+s.alt}${+s.swap}`;
        if (sig !== lastPadSig) { lastPadSig = sig; emit(); }
        if (!s.active) padActive = false;
      }
    }
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(pollPad);
  };
  if (typeof requestAnimationFrame === 'function') requestAnimationFrame(pollPad);

  const head = $('controls').querySelector('.control-head');
  const chart = pauseButton ? createChart({
    after: head.querySelector('[data-controller-fullscreen]'), src: `/game-assets/public/isle-assets/chart.webp?ref=${window.__COOP_REF__ || ''}`,
    travel: (to) => send({ t: 'coop:travel', to }), toggled: (on) => { reset(true); send({ t: 'coop:map', open: on }); },
  }) : null;
  const styleBtn = document.createElement('button');
  styleBtn.type = 'button'; styleBtn.textContent = 'Style: Coastal'; styleBtn.hidden = true;
  const order = ['coastal', 'neon', 'crafted'];
  styleBtn.onclick = () => {
    const next = order[(order.indexOf(curVariant) + 1) % order.length];
    send({ t: 'coop:variant', variant: next });
  };
  head.appendChild(styleBtn);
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
      curVariant = g.variant || 'coastal';
      const vNames = { coastal: 'Coastal', neon: 'Neon', crafted: 'Crafted' };
      styleBtn.textContent = `Style: ${vNames[curVariant] || 'Coastal'}`;
      styleBtn.hidden = true;
      end.hidden = !you?.isHost;
      if (pause) pause.disabled = !playing;
      chart?.update(g.map, playing && g.phase === 'playing');
      $('controls').classList.toggle('spectator', !playing);
      const isLumen = role === 'stitch';
      $('identity').textContent = p ? (isLumen ? '☀️ LUMEN' : '🔔 TIDE') : '👁';
      $('power').textContent = isLumen ? '☀️ BEAM' : '🔔 WAVE';
      $('power').classList.toggle('patch', !isLumen);
      $('alt').textContent = '⚡ DASH';
    },
    stop() {
      if (stopped) return;
      reset(true); stopped = true; unprotect(); unbindGaps(); clearInterval(timer);
      listeners.forEach((fn) => fn()); styleBtn.remove(); end.remove(); pause?.remove(); chart?.remove();
    },
  };
}

export function startController() {
  document.body.className = 'controller';
  let last = performance.now();
  const controls = installControls((m) => parent.postMessage(m, location.origin), { pauseButton: true });
  window.addEventListener('message', (e) => {
    if (e.source !== parent || e.origin !== location.origin) return;
    if (e.data?.t === 'coop:state') { last = performance.now(); controls.update(e.data.g, e.data.you); }
    if (e.data?.t === 'coop:reset') controls.reset(true);
  });
  setInterval(() => { if (performance.now() - last > 4000) controls.reset(true); }, 500);
  parent.postMessage({ t: 'coop:ready' }, location.origin);
}
