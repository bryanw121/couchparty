// Fluid Studio Web Audio Engine for Lumen & Tide: The Clockwork Lighthouse.
// - Humanized 160 kbps 44.1 kHz multi-stem acoustic score (explore, surf, mystic, boss + phase-locked synergy)
// - Non-verbal expressive character vocalizations (dual-formant vocal syllables + breath chiff driving 3D Mouth/Brows)
// - Continuous 60 Hz physics-reactive soundscapes (ocean wave-carving rush, lantern crystal aura, storm gale)
// - Frame-accurate animation-synced foley (L/R footsteps, cloth rustle, staff/bell swings, crab scuttle, gear teeth)
// - Real-time music & SFX envelope analyser driving 3D character groove & world crystal glow.

export function createCoopAudio({ voiceUrl = null } = {}) {
  let ctx = null, master = null, compressor = null;
  let musicBus = null, musicFilter = null, sfxBus = null, voiceBus = null, ambientBus = null, reverbSend = null;
  let pinkBuf = null, whiteBuf = null;
  let oceanStarted = false;
  let enabled = false;
  let mode = 'explore'; // explore | surf | mystic | boss | victory

  // Real-time analysers for 60 FPS audio-synced 3D animations!
  let voiceAnalyser = null, voicePcm = null;
  let musicAnalyser = null, musicBins = null;
  let sfxAnalyser = null, sfxPcm = null;
  let activeSpeaker = null, speakerUntil = 0, lastVoiceAt = -10;

  // Seamless studio MP3 stem cache & cross-fader
  const stemCache = new Map();
  const stemPending = new Map();
  let activeStem = null; // { id, src, gain, startedAt, duration }
  let synergyStem = null, synergyWanted = false;

  // Continuous 60 Hz fluid physics layers
  let surfLayer = null;    // { gain, filter, sprayGain, wasAirborne }
  let lanternLayer = null; // { gain, oscA, oscB }
  let galeLayer = null;    // { gain, filter }

  const rand = (min, max) => min + Math.random() * (max - min);

  function makeHallImpulse(ac, duration = 1.85, decay = 2.8) {
    const rate = ac.sampleRate;
    const len = Math.floor(rate * duration);
    const buf = ac.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const u = i / len;
        // Soft pre-delay bloom (18ms) + high-frequency air absorption so reverb sounds warm & natural, never harsh
        const pre = Math.min(1, i / (rate * 0.018));
        const env = pre * Math.pow(1 - u, decay);
        const w = Math.random() * 2 - 1;
        const damp = 0.35 + u * 0.52;
        lp = lp * damp + w * (1 - damp);
        data[i] = lp * env * 0.9;
      }
    }
    return buf;
  }

  function startOceanAndContinuousLayers() {
    if (!ctx || !pinkBuf || oceanStarted) return;
    oceanStarted = true;

    // 1. Stereo rolling shoreline surf (two independent gentle wave cycles left & right)
    const makeShoreWave = (lfoHz, baseFreq, panVal, offset) => {
      const src = ctx.createBufferSource();
      src.buffer = pinkBuf;
      src.loop = true;
      const flt = ctx.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.value = baseFreq;
      flt.Q.value = 0.7;
      const g = ctx.createGain();
      g.gain.value = 0.42;
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = lfoHz;
      const lfoF = ctx.createGain();
      lfoF.gain.value = 210;
      const lfoG = ctx.createGain();
      lfoG.gain.value = 0.22;
      lfo.connect(lfoF).connect(flt.frequency);
      lfo.connect(lfoG).connect(g.gain);
      src.connect(flt).connect(g);
      connectOut(g, ambientBus, panVal);
      src.start(ctx.currentTime, offset);
      lfo.start();
    };
    makeShoreWave(0.11, 420, -0.5, 0.0);
    makeShoreWave(0.145, 490, 0.5, 1.7);

    // 2. Continuous Wave-Rider Carving & Foam Wake Layer (modulated smoothly at 60 Hz!)
    {
      const src = ctx.createBufferSource();
      src.buffer = pinkBuf;
      src.loop = true;
      const flt = ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.value = 520;
      flt.Q.value = 0.85;
      const g = ctx.createGain();
      g.gain.value = 0.0001;
      src.connect(flt).connect(g).connect(sfxBus);
      src.start(ctx.currentTime, 0.4);

      const spSrc = ctx.createBufferSource();
      spSrc.buffer = whiteBuf;
      spSrc.loop = true;
      const spFlt = ctx.createBiquadFilter();
      spFlt.type = 'highpass';
      spFlt.frequency.value = 2200;
      const spG = ctx.createGain();
      spG.gain.value = 0.0001;
      spSrc.connect(spFlt).connect(spG).connect(sfxBus);
      spSrc.start(ctx.currentTime, 0.9);
      surfLayer = { gain: g, filter: flt, sprayGain: spG, wasAirborne: false };
    }

    // 3. Continuous Glowing Lantern Crystalline Hum (Ch. 2 dark stairs)
    {
      const g = ctx.createGain();
      g.gain.value = 0.0001;
      const o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
      o1.type = 'sine'; o1.frequency.value = 587.33; // D5
      o2.type = 'sine'; o2.frequency.value = 880.00; // A5
      const g2 = ctx.createGain(); g2.gain.value = 0.45;
      o1.connect(g); o2.connect(g2).connect(g);
      g.connect(sfxBus);
      if (reverbSend) { const rs = ctx.createGain(); rs.gain.value = 0.5; g.connect(rs).connect(reverbSend); }
      o1.start(); o2.start();
      lanternLayer = { gain: g, oscA: o1, oscB: o2 };
    }

    // 4. Continuous Tempest-9 Storm-Gale Vortex Layer (Ch. 3 boss suction)
    {
      const src = ctx.createBufferSource();
      src.buffer = pinkBuf;
      src.loop = true;
      const flt = ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.value = 280;
      flt.Q.value = 2.4;
      const g = ctx.createGain();
      g.gain.value = 0.0001;
      src.connect(flt).connect(g).connect(ambientBus);
      src.start(ctx.currentTime, 2.1);
      galeLayer = { gain: g, filter: flt };
    }
  }

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();

      compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -13;
      compressor.knee.value = 20;
      compressor.ratio.value = 3.5;
      compressor.attack.value = 0.008;
      compressor.release.value = 0.22;

      master = ctx.createGain();
      master.gain.value = 0.85;
      compressor.connect(master).connect(ctx.destination);

      musicFilter = ctx.createBiquadFilter();
      musicFilter.type = 'lowpass';
      musicFilter.frequency.value = 18500;
      musicFilter.Q.value = 0.5;

      musicBus = ctx.createGain();
      musicBus.gain.value = 0.56;
      musicAnalyser = ctx.createAnalyser();
      musicAnalyser.fftSize = 128;
      musicAnalyser.smoothingTimeConstant = 0.76;
      musicBins = new Uint8Array(musicAnalyser.frequencyBinCount);
      musicBus.connect(musicFilter);
      musicFilter.connect(musicAnalyser);
      musicFilter.connect(compressor);

      sfxBus = ctx.createGain();
      sfxBus.gain.value = 0.80;
      sfxAnalyser = ctx.createAnalyser();
      sfxAnalyser.fftSize = 128;
      sfxPcm = new Uint8Array(sfxAnalyser.fftSize);
      sfxBus.connect(sfxAnalyser);
      sfxBus.connect(compressor);

      voiceBus = ctx.createGain();
      voiceBus.gain.value = 0.92;
      voiceAnalyser = ctx.createAnalyser();
      voiceAnalyser.fftSize = 128;
      voicePcm = new Uint8Array(voiceAnalyser.fftSize);
      voiceBus.connect(voiceAnalyser);
      voiceBus.connect(compressor);

      ambientBus = ctx.createGain();
      ambientBus.gain.value = 0.075;
      ambientBus.connect(compressor);

      const convolver = ctx.createConvolver();
      convolver.buffer = makeHallImpulse(ctx, 1.75, 2.7);
      reverbSend = ctx.createGain();
      reverbSend.gain.value = 0.28;
      reverbSend.connect(convolver).connect(compressor);

      // 4-second pink & white noise buffers for organic water, breath, wood & cloth foley
      const len = Math.floor(ctx.sampleRate * 4.0);
      pinkBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      whiteBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const pCh = pinkBuf.getChannelData(0), wCh = whiteBuf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        wCh[i] = w;
        b0 = 0.99765 * b0 + w * 0.099046;
        b1 = 0.96300 * b1 + w * 0.2965164;
        b2 = 0.57000 * b2 + w * 1.0526913;
        pCh[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + w * 0.1848) * 0.22));
      }
      startOceanAndContinuousLayers();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return true;
  }

  function connectOut(node, targetBus, pan = 0, reverb = 0) {
    const dest = targetBus || sfxBus;
    let tail = node;
    if (ctx && ctx.createStereoPanner && Math.abs(pan) > 0.02) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-0.88, Math.min(0.88, pan));
      node.connect(p);
      tail = p;
    }
    tail.connect(dest);
    if (reverb > 0 && reverbSend) {
      const rs = ctx.createGain();
      rs.gain.value = reverb;
      tail.connect(rs).connect(reverbSend);
    }
  }

  // Smooth filtered partial helper with optional filter sweep (zero raw harsh oscillator clicks!)
  function partial(freq, dur, {
    type = 'sine', vol = 0.12, endFreq = null, delay = 0, attack = 0.008,
    cutoff = 0, endCutoff = 0, q = 0.8, bus = sfxBus, reverb = 0.18, pan = 0,
  } = {}) {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(Math.max(24, freq), t);
    if (endFreq) o.frequency.exponentialRampToValueAtTime(Math.max(24, endFreq), t + dur);

    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(dur * 0.45, attack));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    let out = o;
    if (cutoff > 0) {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.Q.value = q;
      f.frequency.setValueAtTime(cutoff, t);
      if (endCutoff > 0) f.frequency.exponentialRampToValueAtTime(Math.max(60, endCutoff), t + dur);
      o.connect(f);
      out = f;
    }
    out.connect(g);
    connectOut(g, bus, pan, reverb);
    o.start(t);
    o.stop(t + dur + 0.04);
  }

  // Sculpted noise foley burst with sweeping filter (water splashes, cloth rustle, wood/stone impacts, wind)
  function foleyNoise(dur, {
    vol = 0.1, freq = 1100, endFreq = 0, q = 1.1, filterType = 'bandpass',
    pink = true, attack = 0.004, delay = 0, bus = sfxBus, reverb = 0.12, pan = 0,
  } = {}) {
    if (!enabled || !ctx || !pinkBuf || ctx.state !== 'running') return;
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = pink ? pinkBuf : whiteBuf;
    const flt = ctx.createBiquadFilter();
    flt.type = filterType;
    flt.Q.value = q;
    flt.frequency.setValueAtTime(freq, t);
    if (endFreq > 0) flt.frequency.exponentialRampToValueAtTime(Math.max(50, endFreq), t + dur);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(dur * 0.4, attack));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    src.connect(flt).connect(g);
    connectOut(g, bus, pan, reverb);
    src.start(t, Math.random() * 2.4, dur + 0.04);
  }

  // Dual-Formant Expressive Character Vocal Syllable (warm human-like non-verbal expressions, zero robotic AI TTS!)
  function vocalSyllable(f0, f1End, dur, {
    f1 = 680, f2 = 1180, vol = 0.16, delay = 0, speaker = 'lumen', pan = 0, breath = 0.03,
  } = {}) {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const t = ctx.currentTime + delay;
    const glottal = ctx.createOscillator();
    glottal.type = 'sawtooth';
    glottal.frequency.setValueAtTime(f0, t);
    glottal.frequency.exponentialRampToValueAtTime(f1End, t + dur);

    // Gentle human vocal vibrato
    const vib = ctx.createOscillator(), vibG = ctx.createGain();
    vib.frequency.value = 5.4;
    vibG.gain.value = f0 * 0.018;
    vib.connect(vibG).connect(glottal.frequency);

    // Warm vocal tract F1 + F2 resonant formants
    const form1 = ctx.createBiquadFilter(), form2 = ctx.createBiquadFilter();
    form1.type = 'bandpass'; form1.frequency.setValueAtTime(f1, t); form1.Q.value = 4.2;
    form2.type = 'bandpass'; form2.frequency.setValueAtTime(f2, t); form2.Q.value = 5.0;
    const g2 = ctx.createGain(); g2.gain.value = 0.52;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(vol, t + Math.min(0.028, dur * 0.25));
    env.gain.setValueAtTime(vol * 0.88, t + dur * 0.55);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    glottal.connect(form1).connect(env);
    glottal.connect(form2).connect(g2).connect(env);
    connectOut(env, voiceBus, pan, speaker === 'boss' ? 0.55 : 0.20);

    if (breath > 0) {
      foleyNoise(Math.min(0.09, dur * 0.6), {
        vol: breath, freq: f2 * 1.15, q: 1.8, pink: false, attack: 0.006, delay, bus: voiceBus, reverb: 0.15, pan,
      });
    }

    glottal.start(t); vib.start(t);
    glottal.stop(t + dur + 0.03); vib.stop(t + dur + 0.03);

    activeSpeaker = speaker;
    speakerUntil = Math.max(speakerUntil, t + dur + 0.06);
  }

  // Expressive non-verbal character reactions (synced to 3D Mouth & Brows via voiceAnalyser!)
  function playCharacterExpression(cue = '', speaker = 'lumen', pan = 0) {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if (now - lastVoiceAt < 0.45 && speaker !== 'boss') return;
    lastVoiceAt = now;
    const p = rand(0.95, 1.06);

    if (speaker === 'boss') {
      // Tempest-9 Mechanical Storm-Titan Brass Horn & Boiler Roar!
      partial(92 * p, 0.46, { type: 'sawtooth', vol: 0.22, endFreq: 62 * p, cutoff: 520, endCutoff: 210, attack: 0.03, bus: voiceBus, reverb: 0.6 });
      partial(138 * p, 0.42, { type: 'sawtooth', vol: 0.15, endFreq: 93 * p, cutoff: 680, attack: 0.04, delay: 0.02, bus: voiceBus, reverb: 0.6 });
      foleyNoise(0.38, { vol: 0.11, freq: 340, endFreq: 140, q: 1.4, bus: voiceBus, reverb: 0.5 });
      activeSpeaker = 'boss';
      speakerUntil = Math.max(speakerUntil, now + 0.48);
      return;
    }

    const isCheer = /clear|victory|open|lit|bridge|launch|reached|slam/i.test(cue);
    const isEffort = /hop|jump|cast|prism|ice|salt/i.test(cue);

    if (speaker === 'lumen') {
      if (isCheer) {
        // Joyful 2-syllable warm adventurer cheer ("Ha-hoo!")
        vocalSyllable(310 * p, 355 * p, 0.13, { f1: 720, f2: 1240, vol: 0.17, speaker: 'lumen', pan });
        vocalSyllable(392 * p, 466 * p, 0.21, { f1: 540, f2: 960, vol: 0.19, delay: 0.14, speaker: 'lumen', pan });
      } else if (isEffort) {
        // Crisp hop/cast effort ("Hup!")
        vocalSyllable(330 * p, 420 * p, 0.11, { f1: 640, f2: 1180, vol: 0.15, breath: 0.04, speaker: 'lumen', pan });
      } else {
        // Warm curious callout ("Oh-ho!")
        vocalSyllable(294 * p, 349 * p, 0.12, { f1: 560, f2: 920, vol: 0.15, speaker: 'lumen', pan });
        vocalSyllable(370 * p, 392 * p, 0.15, { f1: 700, f2: 1220, vol: 0.15, delay: 0.13, speaker: 'lumen', pan });
      }
    } else {
      // Tide: playful breezy mariner vocalizations!
      if (isCheer) {
        vocalSyllable(370 * p, 440 * p, 0.12, { f1: 660, f2: 1550, vol: 0.16, speaker: 'tide', pan });
        vocalSyllable(493.88 * p, 554.37 * p, 0.20, { f1: 480, f2: 2050, vol: 0.18, delay: 0.13, speaker: 'tide', pan });
      } else if (isEffort) {
        vocalSyllable(392 * p, 494 * p, 0.10, { f1: 580, f2: 1420, vol: 0.14, breath: 0.038, speaker: 'tide', pan });
      } else {
        vocalSyllable(415 * p, 370 * p, 0.11, { f1: 520, f2: 1050, vol: 0.15, speaker: 'tide', pan });
        vocalSyllable(466 * p, 523 * p, 0.15, { f1: 680, f2: 1620, vol: 0.15, delay: 0.12, speaker: 'tide', pan });
      }
    }
  }

  // ---------- Seamless Phase-Locked Studio MP3 Stem Loader & Cross-Fader ----------
  const MODE_STEM = { explore: 'music_ch1', surf: 'music_surf', mystic: 'music_ch2', boss: 'music_ch3', victory: null };

  async function loadStemBuffer(id) {
    if (!voiceUrl || !id || !ctx) return null;
    if (stemCache.has(id)) return stemCache.get(id);
    if (stemPending.has(id)) return stemPending.get(id);
    const p = fetch(voiceUrl(id))
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((ab) => (ab && ctx ? ctx.decodeAudioData(ab.slice(0)) : null))
      .then((buf) => {
        stemPending.delete(id);
        if (buf) stemCache.set(id, buf);
        return buf;
      })
      .catch(() => { stemPending.delete(id); return null; });
    stemPending.set(id, p);
    return p;
  }

  function preloadStems(ids) {
    if (!voiceUrl || !ctx) return;
    for (const id of ids) loadStemBuffer(id);
  }

  function stopStemNode(st, fade = 0.75) {
    if (!st || !ctx) return;
    try {
      const t = ctx.currentTime;
      st.gain.gain.cancelScheduledValues(t);
      st.gain.gain.setValueAtTime(Math.max(0.0001, st.gain.gain.value), t);
      st.gain.gain.linearRampToValueAtTime(0.0001, t + fade);
      st.src.stop(t + fade + 0.06);
    } catch {}
  }

  function stopSynergyNode(fade = 0.5) {
    if (!synergyStem) return;
    stopStemNode(synergyStem, fade);
    synergyStem = null;
  }

  function startPhaseLockedSynergy() {
    if (!ctx || !enabled || mode !== 'explore' || !activeStem || activeStem.id !== 'music_ch1' || synergyStem) return;
    const buf = stemCache.get('music_synergy');
    if (!buf) {
      loadStemBuffer('music_synergy').then(() => startPhaseLockedSynergy());
      return;
    }
    const t = ctx.currentTime;
    const offset = Math.max(0, (t - activeStem.startedAt) % buf.duration);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.setTargetAtTime(synergyWanted ? 0.42 : 0.0001, t, 0.35);
    src.connect(g).connect(musicBus);
    src.start(t, offset);
    synergyStem = { id: 'music_synergy', src, gain: g };
  }

  function syncStem() {
    if (!enabled || !ctx || !voiceUrl || document.hidden) return;
    const wantId = MODE_STEM[mode] || null;
    if (mode !== 'explore') stopSynergyNode(0.55);
    if (!wantId) {
      if (activeStem) { stopStemNode(activeStem, 0.5); activeStem = null; }
      return;
    }
    if (activeStem?.id === wantId) {
      if (mode === 'explore') startPhaseLockedSynergy();
      return;
    }
    const startBuf = (buf) => {
      if (!buf || !enabled || !ctx || MODE_STEM[mode] !== wantId || activeStem?.id === wantId) return;
      if (activeStem) stopStemNode(activeStem, 0.85);
      const t = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.95, t + 0.85);
      src.connect(g).connect(musicBus);
      src.start(t);
      activeStem = { id: wantId, src, gain: g, startedAt: t, duration: buf.duration };
      if (mode === 'explore') startPhaseLockedSynergy();
    };
    const cached = stemCache.get(wantId);
    if (cached) startBuf(cached);
    else loadStemBuffer(wantId).then(startBuf);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (ctx && ctx.state === 'running') ctx.suspend().catch(() => {});
    } else if (enabled && ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
      syncStem();
    }
  });

  return {
    unlock() {
      if (!ensure()) return false;
      enabled = true;
      if (master) master.gain.setTargetAtTime(0.85, ctx.currentTime, 0.05);
      preloadStems(['music_ch1', 'music_synergy', 'music_surf']);
      syncStem();
      return true;
    },
    setEnabled(v) {
      enabled = !!v;
      if (!enabled) {
        stopSynergyNode(0.15);
        if (activeStem) { stopStemNode(activeStem, 0.15); activeStem = null; }
        if (master && ctx) master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05);
      } else if (ensure()) {
        if (master) master.gain.setTargetAtTime(0.85, ctx.currentTime, 0.05);
        syncStem();
      }
    },
    isEnabled() { return enabled; },
    setMode(next) {
      if (mode === next) return;
      mode = next;
      if (next === 'boss') preloadStems(['music_ch3']);
      else if (next === 'mystic') preloadStems(['music_ch2']);
      else if (next === 'surf') preloadStems(['music_surf']);
      else if (next === 'explore') preloadStems(['music_ch1', 'music_synergy']);
      if (ambientBus && ctx) {
        ambientBus.gain.setTargetAtTime(next === 'surf' ? 0.115 : next === 'boss' ? 0.10 : 0.072, ctx.currentTime, 0.45);
      }
      if (enabled) syncStem();
    },
    setSynergy(on) {
      const next = !!on;
      if (synergyWanted === next) return;
      synergyWanted = next;
      if (mode === 'explore') {
        if (!synergyStem && next) startPhaseLockedSynergy();
        else if (synergyStem && ctx) {
          synergyStem.gain.gain.setTargetAtTime(next ? 0.42 : 0.0001, ctx.currentTime, 0.35);
        }
      }
    },
    // Continuous 60 Hz fluid world audio modulation (wave-carving wake, lantern crystal hum, storm gale, pause filter)
    updateFluid({
      surfing = false, surfSpeed = 0, surfCarve = 0, surfAirborne = false,
      lanternOn = false, bossGale = 0, paused = false, pan = 0,
    } = {}) {
      if (!enabled || !ctx || ctx.state !== 'running') return;
      const t = ctx.currentTime;
      if (musicFilter) {
        musicFilter.frequency.setTargetAtTime(paused ? 650 : 18500, t, 0.12);
      }
      if (surfLayer) {
        if (surfing && !paused) {
          const carveAmt = Math.min(1, Math.abs(surfCarve) / 6.5);
          const spdAmt = Math.min(1.3, surfSpeed / 7.5);
          const waterVol = surfAirborne ? 0.025 : (0.095 * spdAmt + 0.085 * carveAmt);
          const sprayVol = surfAirborne ? 0.015 : (0.022 + 0.075 * carveAmt);
          const cutoff = surfAirborne ? 950 : (460 + carveAmt * 880 + spdAmt * 220);
          surfLayer.gain.gain.setTargetAtTime(waterVol, t, 0.055);
          surfLayer.sprayGain.gain.setTargetAtTime(sprayVol, t, 0.055);
          surfLayer.filter.frequency.setTargetAtTime(cutoff, t, 0.06);
          if (surfLayer.wasAirborne && !surfAirborne) {
            this.play('splash', pan);
          }
          surfLayer.wasAirborne = surfAirborne;
        } else {
          surfLayer.gain.gain.setTargetAtTime(0.0001, t, 0.12);
          surfLayer.sprayGain.gain.setTargetAtTime(0.0001, t, 0.12);
          surfLayer.wasAirborne = false;
        }
      }
      if (lanternLayer) {
        lanternLayer.gain.gain.setTargetAtTime(lanternOn && !paused ? 0.055 : 0.0001, t, 0.14);
      }
      if (galeLayer) {
        galeLayer.gain.gain.setTargetAtTime(!paused && bossGale > 0 ? Math.min(0.18, bossGale * 0.14) : 0.0001, t, 0.18);
        if (bossGale > 0) galeLayer.filter.frequency.setTargetAtTime(240 + Math.sin(t * 2.1) * 95 + bossGale * 110, t, 0.12);
      }
    },
    getVoiceState() {
      if (!enabled || !ctx || !voiceAnalyser || !voicePcm || ctx.currentTime > speakerUntil) {
        return { speaker: null, mouth: 0 };
      }
      voiceAnalyser.getByteTimeDomainData(voicePcm);
      let sum = 0;
      for (let i = 0; i < voicePcm.length; i++) {
        const v = (voicePcm[i] - 128) / 128;
        sum += v * v;
      }
      const rms = Math.sqrt(sum / voicePcm.length);
      return { speaker: activeSpeaker || 'lumen', mouth: Math.min(1, rms * 6.4) };
    },
    // Real-time beat & SFX envelope follower for 3D character groove & crystal shimmer!
    getAudioReactive() {
      if (!enabled || !ctx || !musicAnalyser || !musicBins) {
        return { musicPulse: 0, bassBeat: 0, sfxEnergy: 0 };
      }
      musicAnalyser.getByteFrequencyData(musicBins);
      let low = 0, mid = 0;
      for (let i = 0; i < 6; i++) low += musicBins[i];
      for (let i = 6; i < 24; i++) mid += musicBins[i];
      const bassBeat = Math.min(1, (low / (6 * 255)) * 1.45);
      const musicPulse = Math.min(1, (mid / (18 * 255)) * 1.75);
      let sfxEnergy = 0;
      if (sfxAnalyser && sfxPcm) {
        sfxAnalyser.getByteTimeDomainData(sfxPcm);
        let s = 0;
        for (let i = 0; i < sfxPcm.length; i++) { const v = (sfxPcm[i] - 128) / 128; s += v * v; }
        sfxEnergy = Math.min(1, Math.sqrt(s / sfxPcm.length) * 4.5);
      }
      return { musicPulse, bassBeat, sfxEnergy };
    },
    preloadChapter(ch) {
      if (ch === 1) preloadStems(['music_ch1', 'music_synergy', 'music_surf']);
      else if (ch === 2) preloadStems(['music_ch2']);
      else if (ch === 3) preloadStems(['music_ch3']);
      if (enabled) syncStem();
    },
    speak(voiceId, speaker = 'lumen', pan = 0) {
      playCharacterExpression(voiceId || '', speaker, pan);
    },
    voice(who, pan = 0) {
      playCharacterExpression('hop', who, pan);
    },
    // Frame-accurate alternating Left/Right boot foley + tunic/rain-cape cloth rustle!
    step(surface = 'wood', pan = 0, rightFoot = false) {
      if (!enabled || !ctx) return;
      const p = (rightFoot ? 0.94 : 1.05) * rand(0.96, 1.04);
      // Soft cloth/cape rustle synced to every stride
      foleyNoise(0.042, { vol: 0.016, freq: 2400 * p, q: 1.2, pink: false, attack: 0.008, pan });
      if (surface === 'light') {
        partial(1174.66 * p, 0.085, { type: 'sine', vol: 0.038, endFreq: 1318.5 * p, reverb: 0.35, attack: 0.004, pan });
        foleyNoise(0.025, { vol: 0.016, freq: 3400, q: 2.2, pink: false, pan });
      } else if (surface === 'metal' || surface === 'gear') {
        partial(460 * p, 0.055, { type: 'triangle', vol: 0.042, endFreq: 310 * p, cutoff: 1800, attack: 0.003, pan });
        partial(1120 * p, 0.032, { type: 'sine', vol: 0.02, attack: 0.002, pan });
        foleyNoise(0.026, { vol: 0.022, freq: 2900, q: 2.4, pink: false, pan });
      } else if (surface === 'stone') {
        partial(210 * p, 0.045, { type: 'sine', vol: 0.052, endFreq: 95, attack: 0.003, pan });
        foleyNoise(0.032, { vol: 0.034, freq: 1950 * p, endFreq: 900, q: 1.5, pink: false, pan });
      } else {
        // Warm hollow cedar pier plank thud + boot leather tap
        partial(138 * p, 0.062, { type: 'triangle', vol: 0.062, endFreq: 68, cutoff: 480, attack: 0.003, pan });
        foleyNoise(0.036, { vol: 0.030, freq: 720 * p, endFreq: 380, q: 1.6, pan });
      }
    },
    play(name, pan = 0) {
      if (!enabled || !ctx) return;
      const p = rand(0.96, 1.04);

      if (name === 'jump') {
        // Boot push-off thud + airy cloth whoosh + subtle upward breath harmonic
        partial(145 * p, 0.065, { type: 'sine', vol: 0.09, endFreq: 82, attack: 0.003, pan });
        foleyNoise(0.13, { vol: 0.055, freq: 750, endFreq: 2200, q: 1.1, attack: 0.012, reverb: 0.18, pan });
        partial(330 * p, 0.14, { type: 'sine', vol: 0.065, endFreq: 540 * p, attack: 0.014, reverb: 0.22, pan });
      } else if (name === 'land') {
        // Weighted heel-to-toe landing thud + tiny brass gear/lantern clink
        partial(118 * p, 0.09, { type: 'sine', vol: 0.13, endFreq: 46, attack: 0.003, pan });
        foleyNoise(0.065, { vol: 0.058, freq: 580, endFreq: 240, q: 1.2, pan });
        partial(1680 * p, 0.045, { type: 'sine', vol: 0.018, delay: 0.018, reverb: 0.25, pan });
      } else if (name === 'staffSwing') {
        // Synced to Lumen's Cast wind-up: wooden shepherd's-staff whoosh + brass lantern chain clink!
        foleyNoise(0.11, { vol: 0.052, freq: 620, endFreq: 1650, q: 1.3, attack: 0.015, pan });
        partial(2150 * p, 0.06, { type: 'sine', vol: 0.024, delay: 0.025, reverb: 0.3, pan });
      } else if (name === 'bellSwing') {
        // Synced to Tide's Cast follow-through: rain-cape swoosh + light bronze clapper grace-note
        foleyNoise(0.10, { vol: 0.046, freq: 840, endFreq: 1900, q: 1.2, attack: 0.014, pan });
        partial(1174.66 * p, 0.16, { type: 'sine', vol: 0.032, reverb: 0.4, attack: 0.004, pan });
      } else if (name === 'crabStep') {
        // Synced to nearby V2 Nautilus-Crab Run cycle: delicate clockwork brass leg tick
        partial(1450 * p, 0.026, { type: 'triangle', vol: 0.022, endFreq: 920, attack: 0.002, pan });
        foleyNoise(0.018, { vol: 0.015, freq: 3800, q: 2.8, pink: false, pan });
      } else if (name === 'gearTick') {
        // Synced to spinning rideable Clockwork Gear teeth!
        partial(820 * p, 0.032, { type: 'triangle', vol: 0.025, endFreq: 540, attack: 0.002, pan });
        foleyNoise(0.020, { vol: 0.018, freq: 2400, q: 2.6, pan });
      } else if (name === 'splash') {
        // Rich multi-band ocean wave splashdown & sparkling foam droplets!
        partial(105 * p, 0.22, { type: 'sine', vol: 0.14, endFreq: 42, attack: 0.005, pan });
        foleyNoise(0.32, { vol: 0.13, freq: 1450, endFreq: 420, q: 0.75, attack: 0.008, reverb: 0.35, pan });
        foleyNoise(0.24, { vol: 0.065, freq: 3600, endFreq: 1800, q: 1.2, pink: false, delay: 0.03, reverb: 0.4, pan });
      } else if (name === 'creak') {
        // Wooden Geyser Seesaw / Mirror turntable mechanical ratchet
        partial(240 * p, 0.12, { type: 'sawtooth', vol: 0.055, endFreq: 310 * p, cutoff: 750, attack: 0.01, pan });
        foleyNoise(0.06, { vol: 0.035, freq: 1200, q: 2.0, pan });
      } else if (name === 'beam') {
        // Solar Prism Sun-Beam: wooden staff whoosh + warm plasma focus + crystalline Dmaj9 refraction harmonics
        foleyNoise(0.14, { vol: 0.055, freq: 900, endFreq: 2800, q: 1.1, attack: 0.008, reverb: 0.25, pan });
        partial(293.66 * p, 0.26, { type: 'triangle', vol: 0.11, endFreq: 587.33 * p, cutoff: 1900, attack: 0.012, reverb: 0.38, pan });
        [587.33, 880.0, 1108.73, 1479.98].forEach((f, i) => {
          partial(f * p, 0.28 - i * 0.03, {
            type: 'sine', vol: 0.072 - i * 0.012, delay: i * 0.016, attack: 0.006, reverb: 0.52, pan,
          });
        });
      } else if (name === 'recall') {
        [1174.66, 880, 659.25, 587.33].forEach((f, i) => {
          partial(f * p, 0.18, { type: 'sine', vol: 0.075, delay: i * 0.032, reverb: 0.45, pan });
        });
      } else if (name === 'wave') {
        // Authentic Modal Bronze Ship's Bell (Rayleigh eigenmodes) + rolling ocean crest splash!
        const f0 = 329.63 * p; // Resonant E4 ship's bell
        const modes = [[1.0, 0.62, 0.15], [1.004, 0.58, 0.07], [2.0, 0.42, 0.075], [2.38, 0.30, 0.052], [2.99, 0.22, 0.038], [4.12, 0.12, 0.025]];
        for (const [ratio, dur, vol] of modes) {
          partial(f0 * ratio, dur, { type: 'sine', vol, attack: 0.003, reverb: 0.62, pan });
        }
        partial(102, 0.26, { type: 'sine', vol: 0.14, endFreq: 44, attack: 0.006, pan });
        foleyNoise(0.30, { vol: 0.10, freq: 1350, endFreq: 480, q: 0.8, delay: 0.012, reverb: 0.42, pan });
      } else if (name === 'ping') {
        partial(880, 0.16, { type: 'sine', vol: 0.10, reverb: 0.42, pan });
        partial(1318.5, 0.24, { type: 'sine', vol: 0.09, delay: 0.085, reverb: 0.48, pan });
      } else if (name === 'spring') {
        // Pressurized Water-Geyser Launch: deep hydraulic thump + foaming water jet + harmonic shimmer
        partial(115 * p, 0.22, { type: 'sine', vol: 0.16, endFreq: 52, attack: 0.004, pan });
        foleyNoise(0.28, { vol: 0.12, freq: 650, endFreq: 2600, q: 0.9, attack: 0.01, reverb: 0.35, pan });
        partial(293.66 * p, 0.24, { type: 'triangle', vol: 0.09, endFreq: 880 * p, cutoff: 2200, delay: 0.02, reverb: 0.38, pan });
      } else if (name === 'switch') {
        // Heavy stone/brass mechanism unlock + warm acoustic harp triad
        partial(140, 0.14, { type: 'triangle', vol: 0.10, endFreq: 78, cutoff: 520, pan });
        [587.33, 739.99, 880, 1174.66].forEach((f, i) => {
          partial(f, 0.32, { type: 'sine', vol: 0.09, delay: 0.03 + i * 0.055, reverb: 0.5, pan });
        });
      } else if (name === 'shatter') {
        // Crystalline ice/salt fracture + sparkling falling ice shards
        partial(145, 0.14, { type: 'sine', vol: 0.13, endFreq: 56, pan });
        foleyNoise(0.22, { vol: 0.15, freq: 3400, endFreq: 1400, q: 0.85, pink: false, reverb: 0.35, pan });
        [2093, 1760, 1479.98, 1174.66, 987.77].forEach((f, i) => {
          partial(f * rand(0.97, 1.03), 0.15, { type: 'sine', vol: 0.075, delay: 0.015 + i * 0.034, reverb: 0.5, pan: pan + (i - 2) * 0.08 });
        });
      } else if (name === 'blind') {
        foleyNoise(0.18, { vol: 0.08, freq: 1800, endFreq: 3800, q: 1.2, reverb: 0.35 });
        [587.33, 880, 1174.66].forEach((f, i) => partial(f, 0.28, { type: 'sine', vol: 0.10, delay: i * 0.045, reverb: 0.5 }));
      } else if (name === 'bossHit') {
        partial(135, 0.42, { type: 'sawtooth', vol: 0.22, endFreq: 38, cutoff: 680, endCutoff: 160, reverb: 0.45 });
        foleyNoise(0.34, { vol: 0.18, freq: 950, endFreq: 260, q: 0.8, reverb: 0.4 });
        playCharacterExpression('hurt', 'boss', 0);
      } else if (name === 'dash') {
        // Silky aerodynamic wind-ribbon spin whoosh (no harsh buzz!)
        foleyNoise(0.19, { vol: 0.11, freq: 680, endFreq: 2900, q: 1.0, attack: 0.016, reverb: 0.28, pan });
        partial(392 * p, 0.17, { type: 'sine', vol: 0.075, endFreq: 784 * p, attack: 0.015, reverb: 0.3, pan });
      } else if (name === 'mote') {
        // Delicate celesta star-chime ascending fifth
        partial(1174.66 * p, 0.22, { type: 'sine', vol: 0.095, reverb: 0.55, attack: 0.004, pan });
        partial(1760.0 * p, 0.28, { type: 'sine', vol: 0.08, delay: 0.055, reverb: 0.6, attack: 0.004, pan });
      } else if (name === 'ko') {
        // Clockwork spring pop + brass shell clatter + triumphant harmonic chime
        partial(175 * p, 0.20, { type: 'triangle', vol: 0.16, endFreq: 58, cutoff: 900, pan });
        foleyNoise(0.16, { vol: 0.11, freq: 1850, endFreq: 680, q: 1.1, reverb: 0.28, pan });
        partial(587.33 * p, 0.18, { type: 'sine', vol: 0.09, delay: 0.04, reverb: 0.42, pan });
        partial(880.0 * p, 0.24, { type: 'sine', vol: 0.085, delay: 0.085, reverb: 0.48, pan });
      } else if (name === 'thunder') {
        partial(88, 0.48, { type: 'sawtooth', vol: 0.16, endFreq: 32, cutoff: 340, reverb: 0.55 });
        foleyNoise(0.45, { vol: 0.15, freq: 520, endFreq: 160, q: 0.7, reverb: 0.5 });
      } else if (name === 'victory') {
        [587.33, 739.99, 880, 1174.66, 1479.98, 1760].forEach((f, i) => {
          partial(f, 0.75, { type: 'sine', vol: 0.11, delay: i * 0.095, attack: 0.01, reverb: 0.65, pan: (i - 2.5) * 0.16 });
        });
        partial(293.66, 1.35, { type: 'triangle', vol: 0.12, cutoff: 850, delay: 0.18, attack: 0.08, reverb: 0.6 });
      }
    },
  };
}
