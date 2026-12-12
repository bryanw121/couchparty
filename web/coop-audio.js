// Zero-download Web Audio synthesizer & dynamic music engine for Lumen & Tide.
// Unlocks cleanly on first user gesture; mutes automatically when tab is hidden.

export function createCoopAudio() {
  let ctx = null, master = null, enabled = false, musicTimer = null;
  let mode = 'explore'; // explore | boss | victory
  let stepIdx = 0;

  const EXPLORE_NOTES = [293.66, 369.99, 440.0, 587.33, 440.0, 369.99, 329.63, 440.0, 523.25, 659.25, 523.25, 440.0, 293.66, 369.99, 493.88, 587.33];
  const EXPLORE_BASS = [146.83, 146.83, 110.0, 110.0, 130.81, 130.81, 98.0, 110.0];
  const BOSS_NOTES = [220.0, 261.63, 293.66, 311.13, 293.66, 261.63, 220.0, 196.0];
  const BOSS_BASS = [110.0, 110.0, 130.81, 146.83, 110.0, 98.0, 110.0, 82.41];

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.45;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return true;
  }

  function tone(freq, dur, type = 'triangle', vol = 0.16, endFreq = null, delay = 0) {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (endFreq) o.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  function noiseBurst(dur = 0.14, vol = 0.12, cutoff = 1200) {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const flt = ctx.createBiquadFilter(); flt.type = 'bandpass'; flt.frequency.value = cutoff;
    const g = ctx.createGain(); g.gain.value = vol;
    src.connect(flt).connect(g).connect(master);
    src.start();
  }

  function scheduleMusic() {
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    if (!enabled || document.hidden) return;
    const interval = mode === 'boss' ? 190 : 280;
    musicTimer = setInterval(() => {
      if (!enabled || !ctx || ctx.state !== 'running' || document.hidden) return;
      if (mode === 'victory') return;
      if (mode === 'boss') {
        const n = BOSS_NOTES[stepIdx % BOSS_NOTES.length];
        tone(n, 0.16, 'sawtooth', 0.055, n * 0.99);
        if (stepIdx % 2 === 0) tone(BOSS_BASS[(stepIdx / 2) % BOSS_BASS.length], 0.28, 'triangle', 0.09);
      } else {
        const n = EXPLORE_NOTES[stepIdx % EXPLORE_NOTES.length];
        tone(n, 0.34, 'sine', 0.065);
        tone(n * 2, 0.18, 'triangle', 0.022);
        if (stepIdx % 2 === 0) tone(EXPLORE_BASS[(stepIdx / 2) % EXPLORE_BASS.length], 0.52, 'sine', 0.06);
      }
      stepIdx++;
    }, interval);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    else if (!document.hidden && enabled) scheduleMusic();
  });

  return {
    unlock() {
      if (!ensure()) return false;
      enabled = true;
      scheduleMusic();
      return true;
    },
    setEnabled(val) {
      enabled = !!val;
      if (enabled) { ensure(); scheduleMusic(); }
      else if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    },
    isEnabled: () => enabled,
    setMode(nextMode) {
      if (mode === nextMode) return;
      mode = nextMode;
      stepIdx = 0;
      if (enabled) scheduleMusic();
    },
    play(kind) {
      if (!enabled) return;
      switch (kind) {
        case 'jump': tone(310, 0.12, 'triangle', 0.14, 560); break;
        case 'beam': tone(784, 0.18, 'sine', 0.14, 1175); tone(1046, 0.22, 'triangle', 0.09, 1568, 0.04); break;
        case 'recall': tone(880, 0.15, 'sine', 0.11, 440); break;
        case 'wave': tone(240, 0.34, 'sine', 0.18, 190); tone(480, 0.26, 'triangle', 0.11, 360); noiseBurst(0.18, 0.12, 950); break;
        case 'ping': tone(660, 0.12, 'sine', 0.13); tone(880, 0.18, 'sine', 0.13, null, 0.11); break;
        case 'spring': tone(260, 0.24, 'triangle', 0.17, 820); break;
        case 'switch': tone(440, 0.12, 'triangle', 0.14); tone(554, 0.14, 'triangle', 0.14, null, 0.09); tone(659, 0.24, 'sine', 0.16, null, 0.18); break;
        case 'shatter': noiseBurst(0.24, 0.18, 2800); tone(1200, 0.14, 'triangle', 0.12, 620); break;
        case 'blind': tone(640, 0.28, 'sawtooth', 0.13, 180); tone(980, 0.22, 'sine', 0.12, 1480, 0.06); break;
        case 'bossHit': tone(150, 0.32, 'sawtooth', 0.22, 55); noiseBurst(0.22, 0.2, 600); tone(587, 0.24, 'triangle', 0.15, 880, 0.1); break;
        case 'victory':
          [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.38, 'triangle', 0.16, null, i * 0.12));
          break;
      }
    },
  };
}
