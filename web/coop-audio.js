// Multi-track Web Audio music, character voice chirps & juicy co-op SFX for Lumen & Tide.
// Zero external MP3 downloads; unlocks cleanly on first gesture and pauses when tab is hidden.

export function createCoopAudio() {
  let ctx = null, master = null, noiseBuf = null, enabled = false, musicTimer = null;
  let mode = 'explore'; // explore | boss | victory
  let stepIdx = 0;

  // D major maritime adventure progression (melody + harmony + bass)
  const EXP_MEL = [293.66, 369.99, 440.0, 587.33, 554.37, 440.0, 369.99, 440.0, 329.63, 440.0, 523.25, 659.25, 587.33, 493.88, 440.0, 369.99];
  const EXP_PAD = [146.83, 146.83, 110.0, 110.0, 130.81, 130.81, 98.0, 110.0];
  const BOSS_MEL = [220.0, 261.63, 293.66, 329.63, 311.13, 293.66, 261.63, 196.0];
  const BOSS_BASS = [110.0, 110.0, 130.81, 146.83, 110.0, 98.0, 110.0, 82.41];

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.48;
      master.connect(ctx.destination);
      const len = Math.floor(ctx.sampleRate * 0.35);
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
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
    g.gain.linearRampToValueAtTime(vol, t + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  function noiseBurst(dur = 0.14, vol = 0.12, cutoff = 1200, delay = 0) {
    if (!enabled || !ctx || !noiseBuf || ctx.state !== 'running') return;
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource(); src.buffer = noiseBuf;
    const flt = ctx.createBiquadFilter(); flt.type = 'bandpass'; flt.frequency.value = cutoff;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt).connect(g).connect(master);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  function scheduleMusic() {
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    if (!enabled || document.hidden) return;
    const interval = mode === 'boss' ? 185 : 270;
    musicTimer = setInterval(() => {
      if (!enabled || !ctx || ctx.state !== 'running' || document.hidden || mode === 'victory') return;
      if (mode === 'boss') {
        const n = BOSS_MEL[stepIdx % BOSS_MEL.length];
        tone(n, 0.15, 'sawtooth', 0.052, n * 0.985);
        tone(n * 1.5, 0.10, 'triangle', 0.025);
        if (stepIdx % 2 === 0) {
          const b = BOSS_BASS[(stepIdx / 2) % BOSS_BASS.length];
          tone(b, 0.26, 'triangle', 0.095);
          tone(90, 0.09, 'sine', 0.11, 42); // soft pulse kick
        } else {
          noiseBurst(0.04, 0.035, 3600); // crisp hi-hat tick
        }
      } else {
        const n = EXP_MEL[stepIdx % EXP_MEL.length];
        tone(n, 0.34, 'sine', 0.068);
        tone(n * 2, 0.16, 'triangle', 0.020);
        if (stepIdx % 2 === 0) {
          const root = EXP_PAD[(stepIdx / 2) % EXP_PAD.length];
          tone(root, 0.56, 'sine', 0.062);
          tone(root * 1.5, 0.50, 'sine', 0.028); // warm fifth pad
        }
        if (stepIdx % 4 === 2) noiseBurst(0.035, 0.02, 4200); // gentle maritime shaker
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
    voice(speaker) {
      if (!enabled) return;
      if (speaker === 'lumen') {
        tone(680, 0.08, 'sine', 0.09, 880, 0);
        tone(880, 0.11, 'triangle', 0.08, 1020, 0.07);
      } else if (speaker === 'tide') {
        tone(420, 0.09, 'triangle', 0.10, 560, 0);
        tone(520, 0.11, 'sine', 0.09, 640, 0.08);
      } else if (speaker === 'boss') {
        tone(115, 0.22, 'sawtooth', 0.13, 82, 0);
        noiseBurst(0.18, 0.10, 420, 0.04);
      }
    },
    play(kind) {
      if (!enabled) return;
      switch (kind) {
        case 'jump': tone(310, 0.11, 'triangle', 0.13, 580); break;
        case 'land': tone(120, 0.06, 'sine', 0.09, 65); break;
        case 'beam':
          tone(784, 0.22, 'sine', 0.14, 1175);
          tone(1046, 0.26, 'triangle', 0.09, 1568, 0.04);
          tone(1568, 0.18, 'sine', 0.06, 2093, 0.09);
          break;
        case 'recall': tone(920, 0.15, 'sine', 0.11, 440); break;
        case 'wave':
          tone(250, 0.38, 'sine', 0.18, 195);
          tone(500, 0.28, 'triangle', 0.11, 380);
          noiseBurst(0.20, 0.13, 980);
          break;
        case 'ping': tone(660, 0.12, 'sine', 0.13); tone(880, 0.18, 'sine', 0.13, null, 0.11); break;
        case 'spring': tone(260, 0.25, 'triangle', 0.17, 860); noiseBurst(0.14, 0.09, 1400); break;
        case 'switch':
          tone(440, 0.12, 'triangle', 0.14);
          tone(554.37, 0.14, 'triangle', 0.14, null, 0.09);
          tone(659.25, 0.26, 'sine', 0.16, null, 0.18);
          break;
        case 'shatter':
          noiseBurst(0.26, 0.19, 3000);
          tone(1320, 0.14, 'triangle', 0.12, 620);
          tone(1760, 0.12, 'sine', 0.08, 920, 0.05);
          break;
        case 'blind':
          tone(640, 0.30, 'sawtooth', 0.13, 175);
          tone(980, 0.24, 'sine', 0.12, 1520, 0.06);
          break;
        case 'bossHit':
          tone(145, 0.34, 'sawtooth', 0.22, 52);
          noiseBurst(0.24, 0.20, 620);
          tone(587.33, 0.26, 'triangle', 0.15, 880, 0.10);
          break;
        case 'victory':
          [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, 0.42, 'triangle', 0.16, null, i * 0.11));
          break;
      }
    },
  };
}
