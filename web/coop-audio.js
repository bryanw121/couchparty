// Studio-grade Web Audio engine for Lumen & Tide: The Clockwork Lighthouse.
// Features real neural human voice acting (with caching, auto-ducking & Tempest-9 reverb/echo),
// stereo hall reverb, master dynamics compressor, ambient ocean surf, lush multi-track music,
// and layered foley/ability SFX.

export function createCoopAudio({ voiceUrl = null } = {}) {
  let ctx = null, master = null, compressor = null;
  let musicBus = null, sfxBus = null, voiceBus = null, ambientBus = null, reverbSend = null, sceneBus = null;
  let noiseBuf = null, oceanNode = null, oceanFilter = null, oceanLfo = null;
  let enabled = false, musicTimer = null;
  let mode = 'explore'; // explore | boss | victory
  let stepIdx = 0;

  const voiceCache = new Map(); // id -> AudioBuffer
  const voicePending = new Map(); // id -> Promise<AudioBuffer | null>
  let activeVoice = null; // { src, gain }
  // Voice director: lines never talk over each other. A busy voice makes new lines wait (only the most
  // important waiting line is kept, and it is dropped if it waited too long); intros/clears/victory and
  // the boss may cut in; the same line is not repeated within a few seconds.
  let voiceBusyUntil = 0, voicePrio = 0, waiting = null, waitTimer = null;
  const lastSaid = new Map();
  const VOICE_GAP = 0.3, VOICE_STALE = 3.0, VOICE_REPEAT = 8.0;
  const voicePrioOf = (id, speaker) => (/_(intro|clear|victory)$/.test(id || '') ? 3 : speaker === 'boss' ? 2 : 1);
  function sayLine(id, buf, speaker) {
    if (!ctx || !buf) return;
    const now = ctx.currentTime, prio = voicePrioOf(id, speaker);
    if (now - (lastSaid.get(id) ?? -99) < VOICE_REPEAT) return;
    if (now >= voiceBusyUntil || prio > voicePrio) { startLine(id, buf, speaker, prio); return; }
    if (!waiting || prio >= waiting.prio) waiting = { id, buf, speaker, prio, at: now };
    if (waitTimer) clearTimeout(waitTimer);
    waitTimer = setTimeout(flushWaiting, Math.max(50, (voiceBusyUntil + VOICE_GAP - now) * 1000));
  }
  function flushWaiting() {
    waitTimer = null;
    const w = waiting; waiting = null;
    if (!w || !ctx || ctx.currentTime - w.at > VOICE_STALE) return;
    sayLine(w.id, w.buf, w.speaker);
  }
  function startLine(id, buf, speaker, prio) {
    lastSaid.set(id, ctx.currentTime);
    voicePrio = prio; voiceBusyUntil = ctx.currentTime + buf.duration;
    if (waiting && waiting.prio <= prio) waiting = null;
    playVoiceBuffer(buf, speaker);
  }
  let duckTimer = null;

  // Maritime D-major adventure progression (harp melody + warm string pad + bass)
  const EXP_MEL = [
    293.66, 369.99, 440.0, 587.33, 554.37, 440.0, 369.99, 440.0,
    329.63, 440.0, 523.25, 659.25, 587.33, 493.88, 440.0, 369.99,
  ];
  const EXP_CHORDS = [
    [146.83, 220.0, 293.66, 369.99], // Dmaj7
    [110.0, 164.81, 220.0, 277.18],  // A
    [123.47, 185.0, 246.94, 293.66], // Bm7
    [98.0, 146.83, 196.0, 246.94],   // G
  ];
  const BOSS_MEL = [220.0, 261.63, 293.66, 329.63, 311.13, 293.66, 261.63, 196.0];
  const BOSS_BASS = [110.0, 110.0, 130.81, 146.83, 110.0, 98.0, 110.0, 82.41];

  function makeImpulseResponse(ac, duration = 1.65, decay = 2.6) {
    const rate = ac.sampleRate;
    const len = Math.floor(rate * duration);
    const buf = ac.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, decay);
        data[i] = (Math.random() * 2 - 1) * env;
      }
    }
    return buf;
  }

  function startOceanAmbience() {
    if (!ctx || !noiseBuf || oceanNode) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    const flt = ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.value = 340;
    flt.Q.value = 0.8;
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.14; // gentle 7-second ocean wave swell
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 170;
    lfo.connect(lfoGain).connect(flt.frequency);
    src.connect(flt).connect(ambientBus);
    src.start();
    lfo.start();
    oceanNode = src;
    oceanFilter = flt;
    oceanLfo = lfo;
  }

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();

      compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.006;
      compressor.release.value = 0.18;

      master = ctx.createGain();
      master.gain.value = 0.82;
      compressor.connect(master).connect(ctx.destination);

      musicBus = ctx.createGain();
      musicBus.gain.value = 0.52;
      musicBus.connect(compressor);

      sfxBus = ctx.createGain();
      sfxBus.gain.value = 0.78;
      sfxBus.connect(compressor);

      voiceBus = ctx.createGain();
      voiceBus.gain.value = 1.15;
      voiceBus.connect(compressor);

      ambientBus = ctx.createGain();
      ambientBus.gain.value = 0.065;
      ambientBus.connect(compressor);

      sceneBus = ctx.createGain();
      sceneBus.gain.value = 1.0;
      sceneBus.connect(compressor);

      // Stereo hall reverb send
      const convolver = ctx.createConvolver();
      convolver.buffer = makeImpulseResponse(ctx, 1.55, 2.5);
      reverbSend = ctx.createGain();
      reverbSend.gain.value = 0.24;
      reverbSend.connect(convolver).connect(compressor);

      // Reusable 3-second noise buffer for ocean surf + crisp percussion/foley
      const len = Math.floor(ctx.sampleRate * 3.0);
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = noiseBuf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        ch[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + w * 0.18) * 1.4));
      }
      startOceanAmbience();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return true;
  }

  function tone(freq, dur, {
    type = 'triangle', vol = 0.15, endFreq = null, delay = 0,
    bus = sfxBus, reverb = 0, cutoff = 0, attack = 0.014,
  } = {}) {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (endFreq) o.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    let out = o;
    if (cutoff > 0) {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(cutoff, t);
      out.connect(f);
      out = f;
    }
    out.connect(g);
    g.connect(bus || sfxBus);
    if (reverb > 0 && reverbSend) {
      const rs = ctx.createGain();
      rs.gain.value = reverb;
      g.connect(rs).connect(reverbSend);
    }
    o.start(t);
    o.stop(t + dur + 0.03);
  }

  function noiseBurst(dur = 0.14, vol = 0.12, cutoff = 1200, delay = 0, bus = sfxBus, q = 1.0) {
    if (!enabled || !ctx || !noiseBuf || ctx.state !== 'running') return;
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.value = cutoff;
    flt.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt).connect(g).connect(bus || sfxBus);
    src.start(t, Math.random() * 1.5, dur + 0.02);
  }

  // ---------- humor gags (short wordless slapstick sounds, all procedural) ----------
  // little giggles in each hero's register: Lumen bright and bouncy, Tide lower and bubbly
  function giggleOn(base, d, wob) {
    [[1.4, 1.65, 0.07], [1.3, 1.55, 0.07], [1.45, 1.75, 0.08], [1.25, 1.5, 0.1]].forEach(([a, z, len], i) =>
      tone(base * a, len, { type: 'triangle', vol: 0.07, endFreq: base * z, delay: d + i * 0.085 + (wob ? Math.random() * 0.01 : 0), reverb: 0.25, attack: 0.008 }));
  }
  const GAG_SFX = {
    splash(d) { noiseBurst(0.45, 0.16, 900, d, sfxBus, 0.6); noiseBurst(0.25, 0.08, 3200, d + 0.05, sfxBus, 0.8); tone(320, 0.2, { type: 'sine', vol: 0.12, endFreq: 90, delay: d }); tone(700, 0.08, { type: 'sine', vol: 0.06, endFreq: 1400, delay: d + 0.22 }); },
    fizzle(d) { noiseBurst(0.9, 0.1, 5200, d + 0.05, sfxBus, 0.5); tone(900, 0.6, { type: 'sine', vol: 0.05, endFreq: 140, delay: d + 0.1, reverb: 0.3 }); },
    spout(d) { [0, 0.12, 0.24].forEach((o, i) => tone(380 + i * 120, 0.12, { type: 'sine', vol: 0.09, endFreq: 900 + i * 200, delay: d + o })); noiseBurst(0.5, 0.06, 2400, d, sfxBus, 0.7); },
    bonk(d) { tone(190, 0.09, { type: 'square', vol: 0.08, endFreq: 120, cutoff: 1400, delay: d }); tone(520, 0.35, { type: 'sine', vol: 0.12, endFreq: 260, delay: d + 0.02, reverb: 0.2 }); noiseBurst(0.05, 0.08, 1800, d); [0.1, 0.22, 0.34].forEach((o, i) => tone(1800 + i * 300, 0.12, { type: 'sine', vol: 0.03, delay: d + o, reverb: 0.5 })); },
    sizzle(d) { noiseBurst(0.7, 0.11, 6800, d, sfxBus, 0.4); noiseBurst(0.4, 0.06, 3800, d + 0.1, sfxBus, 1.5); tone(1200, 0.12, { type: 'triangle', vol: 0.06, endFreq: 1900, delay: d }); },
    drench(d) { noiseBurst(0.4, 0.14, 1100, d, sfxBus, 0.6); tone(250, 0.3, { type: 'sine', vol: 0.1, endFreq: 120, delay: d }); },
    shake(d) { for (let i = 0; i < 7; i++) noiseBurst(0.05, 0.07, 2600 + (i % 2) * 800, d + i * 0.07, sfxBus, 1.2); tone(300, 0.5, { type: 'triangle', vol: 0.05, endFreq: 500, delay: d }); },
    sneeze(d) { tone(700, 0.25, { type: 'triangle', vol: 0.06, endFreq: 1100, delay: d, attack: 0.15 }); noiseBurst(0.12, 0.14, 4200, d + 0.28, sfxBus, 0.8); tone(1500, 0.1, { type: 'triangle', vol: 0.08, endFreq: 600, delay: d + 0.28 }); for (let i = 0; i < 6; i++) tone(1800 + Math.random() * 2000, 0.2, { type: 'sine', vol: 0.025, delay: d + 0.32 + i * 0.04, reverb: 0.5 }); },
    slap(d) { noiseBurst(0.07, 0.2, 2600, d, sfxBus, 0.7); tone(880, 0.14, { type: 'triangle', vol: 0.1, delay: d + 0.04, reverb: 0.4 }); tone(1318.5, 0.22, { type: 'triangle', vol: 0.09, delay: d + 0.11, reverb: 0.45 }); for (let i = 0; i < 8; i++) tone(1800 + Math.random() * 2400, 0.22, { type: 'sine', vol: 0.025, delay: d + 0.05 + Math.random() * 0.3, reverb: 0.6 }); },
    womp(d) { [[392, 370], [370, 349], [349, 330]].forEach(([a, z], i) => tone(a, 0.32, { type: 'sawtooth', vol: 0.07, endFreq: z, cutoff: 900, delay: d + i * 0.34, reverb: 0.3 })); tone(330, 0.9, { type: 'sawtooth', vol: 0.07, endFreq: 262, cutoff: 800, delay: d + 1.02, reverb: 0.35 }); },
    pop(d) { tone(500, 0.06, { type: 'sine', vol: 0.12, endFreq: 1400, delay: d }); noiseBurst(0.06, 0.08, 3000, d); },
    giggleLumen(d) { giggleOn(620, d, true); },
    giggleTide(d) { giggleOn(470, d, true); tone(300, 0.2, { type: 'sine', vol: 0.04, endFreq: 520, delay: d + 0.36 }); },
  };

  // ---------- cutscene scores (wordless: music, foley and little voice chirps, all procedural) ----------
  const N = (n) => 440 * Math.pow(2, (n - 69) / 12); // midi -> Hz
  function sweep(f0, f1, dur, vol, delay, type = 'sine', reverb = 0.4) { tone(f0, dur, { type, vol, endFreq: f1, delay, bus: sceneBus, reverb }); }
  function pad(notes, dur, delay, vol = 0.03) { for (const n of notes) { tone(N(n), dur, { type: 'sawtooth', vol, delay, bus: sceneBus, cutoff: 900, reverb: 0.5, attack: Math.min(0.6, dur * 0.3) }); tone(N(n + 12), dur, { type: 'sine', vol: vol * 0.6, delay, bus: sceneBus, reverb: 0.5, attack: Math.min(0.6, dur * 0.3) }); } }
  function harp(notes, delay, step = 0.11, vol = 0.07) { notes.forEach((n, i) => tone(N(n), 0.9, { type: 'triangle', vol, delay: delay + i * step, bus: sceneBus, reverb: 0.55, attack: 0.006 })); }
  function bell(n, delay, vol = 0.06) { tone(N(n), 1.8, { type: 'sine', vol, delay, bus: sceneBus, reverb: 0.7, attack: 0.004 }); tone(N(n) * 2.76, 0.7, { type: 'sine', vol: vol * 0.3, delay, bus: sceneBus, reverb: 0.7, attack: 0.004 }); }
  function chirp(who, shape, delay) {
    // tiny wordless 'voice': Lumen bright and bouncy, Tide softer and lower
    const b = who === 'lumen' ? 620 : who === 'tide' ? 470 : 200, typ = who === 'boss' ? 'square' : 'triangle';
    const seq = { hm: [[1, 1.25, 0.16]], oh: [[1.3, 0.95, 0.22]], yes: [[1, 1.35, 0.1], [1.35, 1.5, 0.12]], hey: [[1.1, 1.5, 0.12], [1.4, 1.2, 0.14]], giggle: [[1.4, 1.6, 0.07], [1.3, 1.5, 0.07], [1.45, 1.7, 0.09]] }[shape];
    let d = delay; for (const [a, z, len] of seq) { tone(b * a, len, { type: typ, vol: 0.075, endFreq: b * z, delay: d, bus: sceneBus, reverb: 0.25, attack: 0.012, cutoff: who === 'boss' ? 900 : 0 }); d += len * 0.9; }
  }
  function boom(delay, vol = 0.22) { if (!ctx) return; tone(72, 0.9, { type: 'sawtooth', vol, endFreq: 30, cutoff: 360, delay, bus: sceneBus, reverb: 0.6 }); noiseBurst(0.9, vol * 0.9, 520, delay, sceneBus, 0.5); noiseBurst(0.12, vol * 0.6, 3200, delay, sceneBus, 0.8); }
  function sparkle(delay, n = 14, span = 0.6) { for (let i = 0; i < n; i++) tone(1800 + Math.random() * 2600, 0.25, { type: 'sine', vol: 0.03, delay: delay + Math.random() * span, bus: sceneBus, reverb: 0.6, attack: 0.003 }); }
  function pop(delay) { sweep(260, 900, 0.12, 0.12, delay, 'sine', 0.2); bell(84, delay + 0.05, 0.04); noiseBurst(0.06, 0.06, 2400, delay, sceneBus); }
  const SCORES = {
    intro() {
      pad([50, 54, 57], 3.0, 0); harp([62, 66, 69, 74, 78], 0.2, 0.16); bell(86, 0.6); bell(81, 1.8); sweep(146, 140, 1.1, 0.05, 1.6, 'sine', 0.5); // distant boat horn
      pad([46, 50, 53], 2.6, 2.9, 0.034); sweep(60, 90, 2.2, 0.05, 2.9, 'sawtooth', 0.4); noiseBurst(2.2, 0.05, 240, 2.9, sceneBus, 0.4);
      chirp('boss', 'hm', 4.4); boom(5.2, 0.26);
      noiseBurst(0.5, 0.09, 6500, 6.0, sceneBus, 0.7); sparkle(6.0, 22, 0.8);
      [6.3, 6.7, 7.1].forEach((d) => sweep(1900, 700, 1.2, 0.035, d));
      bell(93, 9.35, 0.03); bell(95, 9.6, 0.03);
      pop(10.0); pop(10.3); chirp('lumen', 'oh', 10.1); chirp('tide', 'oh', 10.4);
      // shard-grab gag: a stray shard twinkles down, both gasp, dive, BONK, it floats off, they giggle
      sparkle(10.8, 6, 0.5); chirp('lumen', 'oh', 11.0); chirp('tide', 'oh', 11.12);
      sweep(260, 760, 0.4, 0.06, 11.55, 'sine', 0.2); noiseBurst(0.3, 0.05, 2400, 11.55, sceneBus, 0.8);
      tone(190, 0.09, { type: 'square', vol: 0.1, endFreq: 120, cutoff: 1400, delay: 11.95, bus: sceneBus }); tone(540, 0.4, { type: 'sine', vol: 0.14, endFreq: 250, delay: 11.97, bus: sceneBus, reverb: 0.2 });
      noiseBurst(0.06, 0.1, 1800, 11.95, sceneBus); sparkle(12.0, 8, 0.35); sweep(900, 2400, 1.0, 0.03, 12.1, 'sine', 0.6);
      chirp('lumen', 'giggle', 12.6); chirp('tide', 'giggle', 12.72);
      bell(88, 12.8, 0.07); bell(83, 12.95, 0.07);
      harp([62, 66, 69, 74], 13.0, 0.1, 0.06); pad([50, 57, 62, 66], 1.6, 12.9, 0.028);
    },
    ch1to2() {
      pad([57, 61, 64], 5.5, 0, 0.026); harp([57, 59, 61, 62, 64, 66, 68, 69, 71, 73], 0.3, 0.42, 0.055);
      bell(81, 1.9, 0.07); sparkle(1.9, 6, 0.3); chirp('lumen', 'hey', 2.0);
      for (let i = 0; i < 10; i++) tone(N(96 - i), 0.5, { type: 'sine', vol: 0.025, delay: 3.0 + i * 0.12, bus: sceneBus, reverb: 0.7 });
      tone(2400, 1.6, { type: 'sine', vol: 0.012, delay: 3.1, bus: sceneBus, reverb: 0.8, attack: 0.4 });
      bell(76, 5.4, 0.05);
    },
    ch2to3() {
      sweep(55, 50, 1.6, 0.06, 0, 'sawtooth', 0.3); sweep(1400, 200, 0.75, 0.05, 0.8);
      tone(110, 0.4, { type: 'sine', vol: 0.24, endFreq: 40, delay: 1.55, bus: sceneBus }); tone(180, 0.15, { type: 'square', vol: 0.05, delay: 1.55, bus: sceneBus, cutoff: 1600 }); noiseBurst(0.2, 0.12, 2800, 1.55, sceneBus);
      [2.1, 2.55, 3.0].forEach((d) => tone(1400, 0.05, { type: 'square', vol: 0.02, delay: d, bus: sceneBus, cutoff: 3000 }));
      [N(45), N(46), N(51), N(52)].forEach((f) => tone(f, 1.2, { type: 'sawtooth', vol: 0.05, delay: 3.5, bus: sceneBus, cutoff: 1400, reverb: 0.5 }));
      chirp('boss', 'oh', 3.55); boom(3.5, 0.24); boom(4.3, 0.18); boom(5.0, 0.2);
      [4.0, 4.4, 4.8, 5.2, 5.6].forEach((d) => tone(N(33), 0.3, { type: 'sine', vol: 0.12, delay: d, bus: sceneBus }));
    },
    ending() {
      pad([50, 54, 57, 62], 3.5, 0.6, 0.03); bell(86, 0.7, 0.08); bell(90, 0.75, 0.05); sparkle(0.7, 16, 0.9);
      [1.6, 2.3, 3.0].forEach((d, i) => bell(79 + i * 4, d, 0.05));
      harp([74, 73, 71, 69, 71, 74, 78, 76], 2.2, 0.38, 0.05);
      pad([55, 59, 62], 2.0, 4.2, 0.026);
      noiseBurst(0.6, 0.05, 900, 6.0, sceneBus, 0.6);
      harp([62, 64, 66, 69, 71, 74, 76, 78, 81], 6.5, 0.1, 0.05);
      chirp('lumen', 'hey', 7.0); chirp('tide', 'hey', 7.25); chirp('boss', 'giggle', 7.7); chirp('lumen', 'giggle', 8.3); chirp('tide', 'yes', 8.6);
      pad([50, 57, 62, 66, 69], 1.8, 8.6, 0.03); bell(86, 9.3, 0.06); harp([62, 66, 69, 74], 9.3, 0.06, 0.05);
    },
  };

  // Smoothly duck background music while a human voice line is speaking
  function duckMusic(seconds) {
    if (!ctx || !musicBus) return;
    const t = ctx.currentTime;
    musicBus.gain.cancelScheduledValues(t);
    musicBus.gain.setValueAtTime(musicBus.gain.value, t);
    musicBus.gain.linearRampToValueAtTime(0.22, t + 0.08);
    if (duckTimer) clearTimeout(duckTimer);
    duckTimer = setTimeout(() => {
      if (!ctx || !musicBus) return;
      const t2 = ctx.currentTime;
      musicBus.gain.cancelScheduledValues(t2);
      musicBus.gain.setValueAtTime(musicBus.gain.value, t2);
      musicBus.gain.linearRampToValueAtTime(0.52, t2 + 0.45);
    }, Math.max(200, Math.round(seconds * 1000)));
  }

  async function loadVoiceBuffer(id) {
    if (!voiceUrl || !id || !ctx) return null;
    if (voiceCache.has(id)) return voiceCache.get(id);
    if (voicePending.has(id)) return voicePending.get(id);
    const p = fetch(voiceUrl(id))
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((ab) => (ab && ctx ? ctx.decodeAudioData(ab.slice(0)) : null))
      .then((buf) => {
        voicePending.delete(id);
        if (buf) voiceCache.set(id, buf);
        return buf;
      })
      .catch(() => { voicePending.delete(id); return null; });
    voicePending.set(id, p);
    return p;
  }

  function preloadVoices(ids = []) {
    if (!voiceUrl || !ctx) return;
    for (const id of ids) loadVoiceBuffer(id);
  }

  function playVoiceBuffer(buf, speaker) {
    if (!enabled || !ctx || ctx.state !== 'running' || !buf) return;
    const t = ctx.currentTime;
    // Cleanly fade out any previous line so characters never talk over each other
    if (activeVoice) {
      try {
        activeVoice.gain.gain.cancelScheduledValues(t);
        activeVoice.gain.gain.setValueAtTime(activeVoice.gain.gain.value, t);
        activeVoice.gain.gain.linearRampToValueAtTime(0.0001, t + 0.04);
        activeVoice.src.stop(t + 0.05);
      } catch {}
      activeVoice = null;
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(1.0, t + 0.025);

    if (speaker === 'boss') {
      // Colossal storm-automaton processing: warm low-shelf + slapback echo + cathedral reverb
      const low = ctx.createBiquadFilter();
      low.type = 'lowshelf';
      low.frequency.value = 180;
      low.gain.value = 6.5;
      const delay = ctx.createDelay(0.4);
      delay.delayTime.value = 0.095;
      const delayGain = ctx.createGain();
      delayGain.gain.value = 0.32;
      src.connect(low).connect(g);
      g.connect(voiceBus);
      g.connect(delay).connect(delayGain).connect(voiceBus);
      if (reverbSend) {
        const rs = ctx.createGain(); rs.gain.value = 0.55;
        g.connect(rs).connect(reverbSend);
      }
    } else {
      // Crisp, warm studio vocal presence with subtle maritime hall air
      const presence = ctx.createBiquadFilter();
      presence.type = 'peaking';
      presence.frequency.value = 2800;
      presence.gain.value = 2.5;
      presence.Q.value = 1.0;
      src.connect(presence).connect(g);
      g.connect(voiceBus);
      if (reverbSend) {
        const rs = ctx.createGain(); rs.gain.value = 0.14;
        g.connect(rs).connect(reverbSend);
      }
    }

    activeVoice = { src, gain: g };
    src.onended = () => { if (activeVoice?.src === src) activeVoice = null; };
    duckMusic(buf.duration);
    src.start(t);
  }

  function scheduleMusic() {
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    if (!enabled || document.hidden) return;
    const interval = mode === 'boss' ? 190 : 285;
    musicTimer = setInterval(() => {
      if (!enabled || !ctx || ctx.state !== 'running' || document.hidden || mode === 'victory' || mode === 'scene') return;
      if (oceanFilter) oceanFilter.frequency.setTargetAtTime(mode === 'boss' ? 620 : 320, ctx.currentTime, 0.5);
      if (ambientBus) ambientBus.gain.setTargetAtTime(mode === 'boss' ? 0.11 : 0.065, ctx.currentTime, 0.5);

      if (mode === 'boss') {
        const n = BOSS_MEL[stepIdx % BOSS_MEL.length];
        tone(n, 0.17, { type: 'sawtooth', vol: 0.065, endFreq: n * 0.99, bus: musicBus, cutoff: 1450, reverb: 0.3 });
        if (stepIdx % 2 === 0) {
          const b = BOSS_BASS[(stepIdx >> 1) % BOSS_BASS.length];
          tone(b, 0.34, { type: 'sawtooth', vol: 0.10, bus: musicBus, cutoff: 420 });
          tone(b * 0.5, 0.32, { type: 'sine', vol: 0.12, bus: musicBus });
          tone(95, 0.11, { type: 'sine', vol: 0.14, endFreq: 38, bus: musicBus }); // timpani thump
        }
        if (stepIdx % 4 === 2) noiseBurst(0.08, 0.07, 1900, 0, musicBus, 1.4);
      } else {
        // Lush maritime exploration soundtrack: Celtic harp + warm string chords + acoustic bass
        const n = EXP_MEL[stepIdx % EXP_MEL.length];
        tone(n, 0.38, { type: 'triangle', vol: 0.085, bus: musicBus, cutoff: 2600, reverb: 0.45, attack: 0.008 });
        tone(n * 2, 0.22, { type: 'sine', vol: 0.025, bus: musicBus, reverb: 0.5, attack: 0.006 }); // celesta sparkle
        if (stepIdx % 8 === 0) {
          const chord = EXP_CHORDS[(stepIdx >> 3) % EXP_CHORDS.length];
          for (const cFreq of chord) {
            tone(cFreq, 2.25, { type: 'sawtooth', vol: 0.024, bus: musicBus, cutoff: 760, reverb: 0.4, attack: 0.28 });
          }
          tone(chord[0] * 0.5, 1.1, { type: 'sine', vol: 0.11, bus: musicBus, attack: 0.04 });
        }
        if (stepIdx % 4 === 2) noiseBurst(0.055, 0.022, 3800, 0, musicBus, 1.8);
      }
      stepIdx++;
    }, interval);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
      if (ctx && ctx.state === 'running') ctx.suspend().catch(() => {});
    } else if (enabled) {
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
      scheduleMusic();
    }
  });

  return {
    unlock() {
      if (!ensure()) return false;
      enabled = true;
      if (master) master.gain.setTargetAtTime(0.82, ctx.currentTime, 0.05);
      preloadVoices(['ch1_intro', 'ch1_bridge', 'ch1_salt', 'ch1_launch']);
      scheduleMusic();
      return true;
    },
    setEnabled(v) {
      enabled = !!v;
      if (!enabled) {
        if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
        if (master && ctx) master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05);
      } else if (ensure()) {
        if (master) master.gain.setTargetAtTime(0.82, ctx.currentTime, 0.05);
        scheduleMusic();
      }
    },
    isEnabled() { return enabled; },
    scene(id) {
      // fresh bus per scene so a skip can fade it out cleanly
      mode = 'scene';
      if (!ctx || !enabled || ctx.state !== 'running') return;
      const old = sceneBus; sceneBus = ctx.createGain(); sceneBus.gain.value = 1; sceneBus.connect(compressor);
      if (old) { old.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05); setTimeout(() => old.disconnect(), 600); }
      (SCORES[id] || (() => {}))();
    },
    stopScene() {
      if (sceneBus && ctx) sceneBus.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.12);
      mode = '';
    },
    setMode(next) {
      if (mode === next) return;
      mode = next;
      if (next === 'boss') preloadVoices(['ch3_intro', 'ch3_blind', 'ch3_hit1', 'ch3_hit2', 'ch3_victory']);
      if (enabled) scheduleMusic();
    },
    preloadChapter(ch) {
      if (ch === 1) preloadVoices(['ch1_intro', 'ch1_bridge', 'ch1_salt', 'ch1_launch', 'ch1_walkway', 'ch1_lock_charged', 'ch1_gate_open']);
      else if (ch === 2) preloadVoices(['ch2_intro', 'ch2_prism', 'ch2_ice', 'ch2_clear']);
      else if (ch === 3) preloadVoices(['ch3_intro', 'ch3_blind', 'ch3_hit1', 'ch3_hit2', 'ch3_victory']);
    },
    speak(voiceId, speaker = 'lumen') {
      if (!enabled || !ctx) return;
      if (voiceId && voiceUrl) {
        const cached = voiceCache.get(voiceId);
        if (cached) { sayLine(voiceId, cached, speaker); return; }
        loadVoiceBuffer(voiceId).then((buf) => { if (buf) sayLine(voiceId, buf, speaker); });
        return;
      }
      // Subtle melodic chirp fallback only when no voiceId exists (and nobody is talking)
      if (ctx.currentTime >= voiceBusyUntil) this.voice(speaker);
    },
    voice(who) {
      if (!enabled || !ctx) return;
      if (who === 'lumen') {
        tone(680, 0.07, { type: 'sine', vol: 0.09, endFreq: 920, reverb: 0.25 });
        tone(880, 0.09, { type: 'triangle', vol: 0.07, endFreq: 1080, delay: 0.06, reverb: 0.25 });
      } else if (who === 'tide') {
        tone(340, 0.08, { type: 'triangle', vol: 0.10, endFreq: 440, reverb: 0.25 });
        tone(420, 0.11, { type: 'sine', vol: 0.09, endFreq: 370, delay: 0.07, reverb: 0.25 });
      } else if (who === 'boss') {
        tone(110, 0.22, { type: 'sawtooth', vol: 0.13, endFreq: 75, cutoff: 450, reverb: 0.45 });
        noiseBurst(0.18, 0.08, 420, 0.02);
      }
    },
    play(name, d = 0) {
      if (!enabled || !ctx) return;
      if (GAG_SFX[name]) { GAG_SFX[name](d); return; }
      if (name === 'jump') {
        tone(280, 0.13, { type: 'sine', vol: 0.14, endFreq: 590, reverb: 0.15 });
        noiseBurst(0.07, 0.04, 1800);
      } else if (name === 'land') {
        tone(125, 0.08, { type: 'sine', vol: 0.11, endFreq: 52 });
        noiseBurst(0.05, 0.045, 520);
      } else if (name === 'beam') {
        tone(660, 0.18, { type: 'triangle', vol: 0.15, endFreq: 1320, reverb: 0.45 });
        tone(990, 0.22, { type: 'sine', vol: 0.11, endFreq: 1760, delay: 0.02, reverb: 0.5 });
        noiseBurst(0.1, 0.045, 3200);
      } else if (name === 'recall') {
        tone(980, 0.18, { type: 'sine', vol: 0.12, endFreq: 420, reverb: 0.35 });
        tone(660, 0.16, { type: 'triangle', vol: 0.08, endFreq: 330, delay: 0.04, reverb: 0.35 });
      } else if (name === 'wave') {
        // Resonant bronze lighthouse bell + deep water sub-boom
        tone(246.94, 0.48, { type: 'sine', vol: 0.18, endFreq: 244, reverb: 0.55, attack: 0.005 });
        tone(592.6, 0.32, { type: 'triangle', vol: 0.09, reverb: 0.5, attack: 0.005 });
        tone(960.0, 0.20, { type: 'sine', vol: 0.05, reverb: 0.5, attack: 0.005 });
        tone(110, 0.22, { type: 'sine', vol: 0.16, endFreq: 52 });
        noiseBurst(0.22, 0.09, 1100, 0.02);
      } else if (name === 'ping') {
        tone(880, 0.12, { type: 'sine', vol: 0.12, reverb: 0.35 });
        tone(1174.66, 0.18, { type: 'sine', vol: 0.11, delay: 0.09, reverb: 0.4 });
      } else if (name === 'spring') {
        tone(210, 0.24, { type: 'sine', vol: 0.17, endFreq: 860, reverb: 0.3 });
        tone(420, 0.20, { type: 'triangle', vol: 0.10, endFreq: 1120, delay: 0.04, reverb: 0.35 });
        noiseBurst(0.18, 0.08, 1500);
      } else if (name === 'switch') {
        tone(440, 0.14, { type: 'triangle', vol: 0.15, reverb: 0.35 });
        tone(659.25, 0.18, { type: 'triangle', vol: 0.15, delay: 0.08, reverb: 0.4 });
        tone(880, 0.26, { type: 'sine', vol: 0.14, delay: 0.16, reverb: 0.45 });
      } else if (name === 'shatter') {
        noiseBurst(0.26, 0.16, 3200, 0, sfxBus, 0.7);
        [1568, 1318.5, 1046.5, 880].forEach((f, i) =>
          tone(f, 0.16, { type: 'triangle', vol: 0.11, delay: i * 0.032, reverb: 0.45 })
        );
      } else if (name === 'blind') {
        tone(523.25, 0.20, { type: 'sawtooth', vol: 0.13, endFreq: 1046.5, cutoff: 2400, reverb: 0.4 });
        tone(783.99, 0.28, { type: 'triangle', vol: 0.14, delay: 0.08, reverb: 0.45 });
      } else if (name === 'bossHit') {
        tone(150, 0.36, { type: 'sawtooth', vol: 0.20, endFreq: 44, cutoff: 650, reverb: 0.4 });
        noiseBurst(0.30, 0.18, 850);
        tone(587.33, 0.26, { type: 'triangle', vol: 0.13, delay: 0.10, reverb: 0.45 });
      } else if (name === 'dash') {
        tone(340, 0.14, { type: 'triangle', vol: 0.14, endFreq: 920, reverb: 0.25, attack: 0.005 });
        noiseBurst(0.13, 0.09, 2400, 0, sfxBus, 1.2);
      } else if (name === 'mote') {
        tone(1046.5, 0.14, { type: 'sine', vol: 0.12, endFreq: 1318.5, reverb: 0.45, attack: 0.005 });
        tone(1567.98, 0.18, { type: 'triangle', vol: 0.09, delay: 0.05, reverb: 0.5, attack: 0.005 });
      } else if (name === 'ko') {
        tone(190, 0.22, { type: 'sawtooth', vol: 0.17, endFreq: 65, cutoff: 800, reverb: 0.3 });
        tone(587.33, 0.18, { type: 'triangle', vol: 0.13, delay: 0.05, reverb: 0.4 });
        tone(880, 0.22, { type: 'sine', vol: 0.12, delay: 0.10, reverb: 0.45 });
        noiseBurst(0.16, 0.12, 1600);
      } else if (name === 'whoosh') {
        // camera swing: a soft airy sweep up and away, with a faint shimmer on top
        if (noiseBuf && ctx && ctx.state === 'running') {
          const t = ctx.currentTime, src = ctx.createBufferSource(); src.buffer = noiseBuf;
          const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.9;
          f.frequency.setValueAtTime(260, t); f.frequency.exponentialRampToValueAtTime(1500, t + 0.8); f.frequency.exponentialRampToValueAtTime(500, t + 1.6);
          const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.09, t + 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.7);
          src.connect(f).connect(g).connect(sfxBus);
          if (reverbSend) { const rs = ctx.createGain(); rs.gain.value = 0.4; g.connect(rs).connect(reverbSend); }
          src.start(t, Math.random(), 1.8);
        }
        [1318.5, 1760].forEach((fq, i) => tone(fq, 0.9, { type: 'sine', vol: 0.025, delay: 0.55 + i * 0.12, reverb: 0.7, attack: 0.2 }));
      } else if (name === 'impact') {
        // hit-stop thump under big hits
        tone(70, 0.3, { type: 'sine', vol: 0.22, endFreq: 38 });
        noiseBurst(0.08, 0.1, 2400);
      } else if (name === 'thunder') {
        tone(95, 0.42, { type: 'sawtooth', vol: 0.18, endFreq: 34, cutoff: 380, reverb: 0.5 });
        noiseBurst(0.36, 0.16, 680, 0.01, sfxBus, 0.6);
      } else if (name === 'victory') {
        [587.33, 739.99, 880, 1174.66, 1479.98].forEach((f, i) =>
          tone(f, 0.55, { type: 'triangle', vol: 0.16, delay: i * 0.11, reverb: 0.6 })
        );
        tone(293.66, 1.2, { type: 'sawtooth', vol: 0.09, cutoff: 900, delay: 0.22, reverb: 0.55 });
      }
    },
  };
}
