// Studio Recorded Score, Field Ambience & 3D Multi-Layer Foley Engine for Lumen & Tide.
// - 5 real studio recorded orchestral/acoustic stems (Matthew Pablo, Snabisch, CC0 Chest of Adventure + 1:1 phase-locked Synergy halo)
// - 3 real field-recorded stereo ambience loops (Alki Beach shoreline FLAC waves, rushing Wave-Rider wake, Storm-Crown rain & gale)
// - 75 real recorded CC0 physical foley & non-verbal human vocal takes in sfx_bank.mp3 (27 round-robin multi-sample pools)
// - FMOD-style 3-4 layer physical sound containers + 3D distance air-absorption lowpass & chapter-specific convolution acoustics
// - Real-time music & voice envelope analysers driving 60 FPS 3D skeletal Mouth/Brows, lantern groove & crystal glow.

import { COOP_SFX_SPRITES } from './coop-sfx-manifest.js';

export function createCoopAudio({ voiceUrl = null } = {}) {
  let ctx = null, master = null, compressor = null;
  let musicBus = null, musicFilter = null, musicPresence = null;
  let sfxBus = null, voiceBus = null, ambientBus = null;
  let reverbSend = null, convolver = null;
  let irCoastal = null, irCathedral = null, irStorm = null;
  let enabled = false;
  let mode = 'explore'; // explore | surf | mystic | boss | victory

  // Real-time analysers for 60 FPS audio-synced 3D animations
  let voiceAnalyser = null, voicePcm = null;
  let musicAnalyser = null, musicBins = null;
  let sfxAnalyser = null, sfxPcm = null;
  let activeSpeaker = null, speakerUntil = 0, lastVoiceAt = -10;

  // Decoded AudioBuffer cache (music stems, ambiences, and sfx_bank sprite)
  const bufCache = new Map();
  const bufPending = new Map();
  let activeStem = null; // { id, src, gain, startedAt, duration }
  let synergyStem = null, synergyWanted = false;

  // Continuous real field-recorded 60 Hz layers
  let oceanNode = null;   // { src, gain, filter }
  let surfNode = null;    // { src, gain, filter, panner, wasAirborne }
  let stormNode = null;   // { src, gain, filter }
  let ambiencesBooting = false;

  // Round-robin anti-repetition state + per-cue micro-cooldown guard
  const rrState = new Map();
  const lastCueAt = new Map();

  const rand = (min, max) => min + Math.random() * (max - min);
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

  // Build natural stereo acoustic impulse responses with early reflections + warm high-frequency air damping
  function buildAcousticIR(ac, duration, decay, earlyReflections, dampStart = 0.34) {
    const rate = ac.sampleRate;
    const len = Math.floor(rate * duration);
    const buf = ac.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      // Discrete early reflections give genuine physical room walls / cliff depth!
      for (const [ms, amp] of earlyReflections) {
        const idx = Math.min(len - 1, Math.floor(((ms + (ch ? 3.7 : 0)) / 1000) * rate));
        data[idx] += amp * (ch ? -0.92 : 1.0);
      }
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const u = i / len;
        const pre = Math.min(1, i / (rate * 0.016));
        const env = pre * Math.pow(1 - u, decay);
        const w = Math.random() * 2 - 1;
        const damp = Math.min(0.93, dampStart + u * 0.54);
        lp = lp * damp + w * (1 - damp);
        data[i] += lp * env * 0.78;
      }
    }
    return buf;
  }

  function applyAcousticSpace(targetMode) {
    if (!ctx || !convolver || !reverbSend) return;
    const t = ctx.currentTime;
    if (targetMode === 'mystic') {
      if (convolver.buffer !== irCathedral) convolver.buffer = irCathedral;
      reverbSend.gain.setTargetAtTime(0.38, t, 0.25);
    } else if (targetMode === 'boss') {
      if (convolver.buffer !== irStorm) convolver.buffer = irStorm;
      reverbSend.gain.setTargetAtTime(0.30, t, 0.25);
    } else {
      if (convolver.buffer !== irCoastal) convolver.buffer = irCoastal;
      reverbSend.gain.setTargetAtTime(targetMode === 'surf' ? 0.20 : 0.24, t, 0.25);
    }
    // Muffle outdoor ocean waves naturally through thick lighthouse stone walls in Chapter 2!
    if (oceanNode && oceanNode.filter) {
      const wantOceanCut = targetMode === 'mystic' ? 560 : targetMode === 'surf' ? 5800 : 3800;
      const wantOceanVol = targetMode === 'mystic' ? 0.26 : targetMode === 'surf' ? 0.62 : 0.48;
      oceanNode.filter.frequency.setTargetAtTime(wantOceanCut, t, 0.4);
      oceanNode.gain.gain.setTargetAtTime(wantOceanVol, t, 0.4);
    }
  }

  async function loadAudioBuffer(id) {
    if (!voiceUrl || !id || !ctx || !voiceUrl(id)) return null; // no address = this game doesn't use it
    if (bufCache.has(id)) return bufCache.get(id);
    if (bufPending.has(id)) return bufPending.get(id);
    const p = fetch(voiceUrl(id))
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((ab) => (ab && ctx ? ctx.decodeAudioData(ab.slice(0)) : null))
      .then((buf) => {
        bufPending.delete(id);
        if (buf) bufCache.set(id, buf);
        return buf;
      })
      .catch(() => { bufPending.delete(id); return null; });
    bufPending.set(id, p);
    return p;
  }

  function preloadBuffers(ids) {
    if (!voiceUrl || !ctx) return;
    for (const id of ids) loadAudioBuffer(id);
  }

  async function bootRecordedAmbiences() {
    if (!ctx || ambiencesBooting) return;
    ambiencesBooting = true;

    const [oceanBuf, surfBuf, stormBuf] = await Promise.all([
      loadAudioBuffer('amb_ocean'),
      loadAudioBuffer('amb_surf'),
      loadAudioBuffer('amb_storm'),
    ]);
    if (!ctx) return;

    if (oceanBuf && !oceanNode) {
      const src = ctx.createBufferSource();
      src.buffer = oceanBuf;
      src.loop = true;
      const flt = ctx.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.value = mode === 'mystic' ? 560 : 3800;
      const g = ctx.createGain();
      g.gain.value = 0.0001;
      g.gain.setTargetAtTime(mode === 'mystic' ? 0.26 : 0.48, ctx.currentTime, 0.6);
      src.connect(flt).connect(g).connect(ambientBus);
      src.start(ctx.currentTime);
      oceanNode = { src, gain: g, filter: flt };
    }

    if (surfBuf && !surfNode) {
      const src = ctx.createBufferSource();
      src.buffer = surfBuf;
      src.loop = true;
      const flt = ctx.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.value = 1400;
      flt.Q.value = 0.65;
      const g = ctx.createGain();
      g.gain.value = 0.0001;
      let tail = g;
      let panner = null;
      if (ctx.createStereoPanner) {
        panner = ctx.createStereoPanner();
        g.connect(panner);
        tail = panner;
      }
      src.connect(flt).connect(g);
      tail.connect(sfxBus);
      src.start(ctx.currentTime);
      surfNode = { src, gain: g, filter: flt, panner, wasAirborne: false };
    }

    if (stormBuf && !stormNode) {
      const src = ctx.createBufferSource();
      src.buffer = stormBuf;
      src.loop = true;
      const flt = ctx.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.value = 1600;
      const g = ctx.createGain();
      g.gain.value = 0.0001;
      src.connect(flt).connect(g).connect(ambientBus);
      src.start(ctx.currentTime);
      stormNode = { src, gain: g, filter: flt };
    }
  }

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();

      compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -12;
      compressor.knee.value = 18;
      compressor.ratio.value = 3.2;
      compressor.attack.value = 0.008;
      compressor.release.value = 0.20;

      master = ctx.createGain();
      master.gain.value = 0.88;
      compressor.connect(master).connect(ctx.destination);

      musicFilter = ctx.createBiquadFilter();
      musicFilter.type = 'lowpass';
      musicFilter.frequency.value = 18500;
      musicFilter.Q.value = 0.5;

      musicPresence = ctx.createBiquadFilter();
      musicPresence.type = 'highshelf';
      musicPresence.frequency.value = 3200;
      musicPresence.gain.value = 0.5;

      musicBus = ctx.createGain();
      musicBus.gain.value = 0.54;
      musicAnalyser = ctx.createAnalyser();
      musicAnalyser.fftSize = 128;
      musicAnalyser.smoothingTimeConstant = 0.76;
      musicBins = new Uint8Array(musicAnalyser.frequencyBinCount);
      musicBus.connect(musicPresence).connect(musicFilter);
      musicFilter.connect(musicAnalyser);
      musicFilter.connect(compressor);

      sfxBus = ctx.createGain();
      sfxBus.gain.value = 0.86;
      sfxAnalyser = ctx.createAnalyser();
      sfxAnalyser.fftSize = 128;
      sfxPcm = new Uint8Array(sfxAnalyser.fftSize);
      sfxBus.connect(sfxAnalyser);
      sfxBus.connect(compressor);

      voiceBus = ctx.createGain();
      voiceBus.gain.value = 0.88;
      voiceAnalyser = ctx.createAnalyser();
      voiceAnalyser.fftSize = 128;
      voicePcm = new Uint8Array(voiceAnalyser.fftSize);
      voiceBus.connect(voiceAnalyser);
      voiceBus.connect(compressor);

      ambientBus = ctx.createGain();
      ambientBus.gain.value = 0.22;
      ambientBus.connect(compressor);

      // 3 distinct physical acoustic environments (Coastal Harbor, Crystal Lighthouse Interior, Storm Summit)
      irCoastal = buildAcousticIR(ctx, 1.35, 2.9, [[14, 0.26], [29, 0.18], [52, 0.11]], 0.36);
      irCathedral = buildAcousticIR(ctx, 2.35, 2.2, [[19, 0.34], [38, 0.27], [67, 0.21], [104, 0.15]], 0.28);
      irStorm = buildAcousticIR(ctx, 1.85, 2.5, [[16, 0.28], [41, 0.20], [78, 0.14]], 0.33);

      convolver = ctx.createConvolver();
      convolver.buffer = irCoastal;
      reverbSend = ctx.createGain();
      reverbSend.gain.value = 0.24;
      reverbSend.connect(convolver).connect(compressor);
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return true;
  }

  // Pick a round-robin sample region from COOP_SFX_SPRITES without ever repeating the same take twice in a row
  function pickSprite(group) {
    const pool = COOP_SFX_SPRITES[group];
    if (!pool || !pool.length) return null;
    if (pool.length === 1) return pool[0];
    const last = rrState.get(group) ?? -1;
    let idx = Math.floor(Math.random() * pool.length);
    if (idx === last) idx = (idx + 1) % pool.length;
    rrState.set(group, idx);
    return pool[idx];
  }

  // Play a single real recorded sample layer from sfx_bank.mp3 with 3D spatial panning, distance air-absorption, and wet/dry depth
  function playSample(group, {
    vol = 0.5, rate = 1.0, pan = 0, dist = 0, delay = 0,
    cutoff = 0, highpass = 0, reverb = 0.16, bus = sfxBus, attack = 0.002, maxDur = 0,
  } = {}) {
    if (!enabled || !ctx || ctx.state !== 'running') return 0;
    const bank = bufCache.get('sfx_bank');
    if (!bank) {
      loadAudioBuffer('sfx_bank');
      return 0;
    }
    const region = pickSprite(group);
    if (!region) return 0;

    const [offset, rawDur] = region;
    const playDur = maxDur > 0 ? Math.min(rawDur, maxDur) : rawDur;
    const d = clamp(dist, 0, 1);
    const distAtten = 1 / (1 + d * 1.25);
    const finalVol = vol * distAtten;
    if (finalVol < 0.003) return 0;

    const t = ctx.currentTime + Math.max(0, delay);
    const safeRate = clamp(rate, 0.45, 2.4);
    const realDur = playDur / safeRate;

    const src = ctx.createBufferSource();
    src.buffer = bank;
    src.playbackRate.setValueAtTime(safeRate, t);

    let chain = src;

    if (highpass > 20) {
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(highpass, t);
      chain.connect(hp);
      chain = hp;
    }

    // Distance air-absorption lowpass + velocity brightness sculpting
    const airCut = d > 0.03 ? (17500 * Math.pow(0.14, d)) : 20000;
    const finalCut = cutoff > 0 ? Math.min(cutoff, airCut) : (d > 0.03 ? airCut : 0);
    if (finalCut > 0 && finalCut < 19500) {
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.Q.value = 0.6;
      lp.frequency.setValueAtTime(Math.max(180, finalCut), t);
      chain.connect(lp);
      chain = lp;
    }

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(finalVol, t + Math.min(attack, realDur * 0.3));
    g.gain.setValueAtTime(finalVol, t + Math.max(attack, realDur - 0.024));
    g.gain.linearRampToValueAtTime(0.0001, t + realDur);
    chain.connect(g);

    let tail = g;
    if (ctx.createStereoPanner && Math.abs(pan) > 0.015) {
      const p = ctx.createStereoPanner();
      p.pan.value = clamp(pan, -0.88, 0.88);
      g.connect(p);
      tail = p;
    }

    const targetBus = bus || sfxBus;
    tail.connect(targetBus);

    // Wet/Dry ratio expands naturally with 3D distance for authentic spatial depth
    const wetSend = clamp(reverb + d * 0.24, 0, 0.85);
    if (wetSend > 0.01 && reverbSend) {
      const rs = ctx.createGain();
      rs.gain.value = wetSend;
      tail.connect(rs).connect(reverbSend);
    }

    src.start(t, offset, playDur);
    return realDur;
  }

  function throttleCue(key, minGapSec) {
    if (!ctx) return false;
    const now = ctx.currentTime;
    const prev = lastCueAt.get(key) ?? -99;
    if (now - prev < minGapSec) return true;
    lastCueAt.set(key, now);
    return false;
  }

  // Real recorded non-verbal human character vocalizations & Tempest-9 titan roars (synced to 3D Mouth/Brows!)
  function playCharacterExpression(cue = '', speaker = 'lumen', pan = 0) {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if (now - lastVoiceAt < 0.42 && speaker !== 'boss') return;
    lastVoiceAt = now;

    if (speaker === 'boss') {
      const dur = playSample('bossRoar', {
        vol: 0.62, rate: rand(0.86, 0.98), pan, reverb: 0.52, bus: voiceBus,
      });
      playSample('boom', { vol: 0.28, rate: 0.72, cutoff: 420, delay: 0.03, pan, reverb: 0.45, bus: voiceBus });
      activeSpeaker = 'boss';
      speakerUntil = Math.max(speakerUntil, now + (dur || 0.55) + 0.08);
      return;
    }

    const isCheer = /clear|victory|open|lit|bridge|launch|reached|slam|restored/i.test(cue);
    const isCast = /cast|prism|ice|salt|blind|core|lock/i.test(cue);
    let group;
    if (speaker === 'tide') {
      group = isCheer ? 'tideCheer' : isCast ? 'tideCast' : 'tideHop';
    } else {
      group = isCheer ? 'lumenCheer' : isCast ? 'lumenCast' : 'lumenHop';
    }
    const dur = playSample(group, {
      vol: isCheer ? 0.44 : 0.36,
      rate: rand(0.96, 1.05),
      pan,
      reverb: 0.22,
      bus: voiceBus,
    });
    if (dur > 0) {
      activeSpeaker = speaker;
      speakerUntil = Math.max(speakerUntil, now + dur + 0.05);
    }
  }

  // ---------- Seamless Phase-Locked Studio MP3 Stem Loader & Equal-Power Cross-Fader ----------
  const MODE_STEM = { explore: 'music_ch1', surf: 'music_surf', mystic: 'music_ch2', boss: 'music_ch3', victory: null };

  function stopStemNode(st, fade = 0.95) {
    if (!st || !ctx) return;
    try {
      const t = ctx.currentTime;
      st.gain.gain.cancelScheduledValues(t);
      st.gain.gain.setValueAtTime(Math.max(0.0001, st.gain.gain.value), t);
      st.gain.gain.linearRampToValueAtTime(0.0001, t + fade);
      st.src.stop(t + fade + 0.08);
    } catch {}
  }

  function stopSynergyNode(fade = 0.65) {
    if (!synergyStem) return;
    stopStemNode(synergyStem, fade);
    synergyStem = null;
  }

  function startPhaseLockedSynergy() {
    if (!ctx || !enabled || mode !== 'explore' || !activeStem || activeStem.id !== 'music_ch1' || synergyStem) return;
    const buf = bufCache.get('music_synergy');
    if (!buf) {
      loadAudioBuffer('music_synergy').then(() => startPhaseLockedSynergy());
      return;
    }
    const t = ctx.currentTime;
    const offset = Math.max(0, (t - activeStem.startedAt) % buf.duration);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.setTargetAtTime(synergyWanted ? 0.38 : 0.0001, t, 0.38);
    src.connect(g).connect(musicBus);
    src.start(t, offset);
    synergyStem = { id: 'music_synergy', src, gain: g };
  }

  function syncStem() {
    if (!enabled || !ctx || !voiceUrl || document.hidden) return;
    const wantId = MODE_STEM[mode] || null;
    if (mode !== 'explore') stopSynergyNode(0.6);
    if (!wantId) {
      if (activeStem) { stopStemNode(activeStem, 0.6); activeStem = null; }
      return;
    }
    if (activeStem?.id === wantId) {
      if (mode === 'explore') startPhaseLockedSynergy();
      return;
    }
    const startBuf = (buf) => {
      if (!buf || !enabled || !ctx || MODE_STEM[mode] !== wantId || activeStem?.id === wantId) return;
      if (activeStem) stopStemNode(activeStem, 1.05);
      const t = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.94, t + 1.05);
      src.connect(g).connect(musicBus);
      src.start(t);
      activeStem = { id: wantId, src, gain: g, startedAt: t, duration: buf.duration };
      if (mode === 'explore') startPhaseLockedSynergy();
    };
    const cached = bufCache.get(wantId);
    if (cached) startBuf(cached);
    else loadAudioBuffer(wantId).then(startBuf);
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
      if (master) master.gain.setTargetAtTime(0.88, ctx.currentTime, 0.05);
      preloadBuffers(['sfx_bank', 'amb_ocean', 'amb_surf', 'amb_storm', 'music_ch1', 'music_synergy', 'music_surf']);
      bootRecordedAmbiences();
      applyAcousticSpace(mode);
      syncStem();
      return true;
    },
    setEnabled(v) {
      enabled = !!v;
      if (!enabled) {
        stopSynergyNode(0.18);
        if (activeStem) { stopStemNode(activeStem, 0.18); activeStem = null; }
        if (master && ctx) master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05);
      } else if (ensure()) {
        if (master) master.gain.setTargetAtTime(0.88, ctx.currentTime, 0.05);
        preloadBuffers(['sfx_bank', 'amb_ocean', 'amb_surf', 'amb_storm']);
        bootRecordedAmbiences();
        applyAcousticSpace(mode);
        syncStem();
      }
    },
    isEnabled() { return enabled; },
    setMode(next) {
      if (mode === next) return;
      mode = next;
      if (next === 'boss') preloadBuffers(['sfx_bank', 'music_ch3', 'amb_storm']);
      else if (next === 'mystic') preloadBuffers(['sfx_bank', 'music_ch2']);
      else if (next === 'surf') preloadBuffers(['sfx_bank', 'music_surf', 'amb_surf']);
      else if (next === 'explore') preloadBuffers(['sfx_bank', 'music_ch1', 'music_synergy', 'amb_ocean']);
      applyAcousticSpace(next);
      if (enabled) syncStem();
    },
    setSynergy(on) {
      const next = !!on;
      if (synergyWanted === next) return;
      synergyWanted = next;
      if (musicPresence && ctx) {
        musicPresence.gain.setTargetAtTime(next ? 2.6 : 0.5, ctx.currentTime, 0.3);
      }
      if (mode === 'explore') {
        if (!synergyStem && next) startPhaseLockedSynergy();
        else if (synergyStem && ctx) {
          synergyStem.gain.gain.setTargetAtTime(next ? 0.38 : 0.0001, ctx.currentTime, 0.38);
        }
      }
    },
    // Continuous 60 Hz physics-reactive modulation of real recorded water-carving & storm-gale beds
    updateFluid({
      surfing = false, surfSpeed = 0, surfCarve = 0, surfAirborne = false,
      lanternOn = false, bossGale = 0, paused = false, pan = 0,
    } = {}) {
      if (!enabled || !ctx || ctx.state !== 'running') return;
      const t = ctx.currentTime;
      if (musicFilter) {
        const targetCut = paused ? 620 : (surfing && surfSpeed > 9 ? 20000 : 18500);
        musicFilter.frequency.setTargetAtTime(targetCut, t, 0.12);
      }
      if (surfNode) {
        if (surfing && !paused) {
          const carveAmt = Math.min(1, Math.abs(surfCarve) / 6.2);
          const spdAmt = Math.min(1.35, surfSpeed / 7.5);
          const waterVol = surfAirborne ? 0.04 : (0.24 * spdAmt + 0.20 * carveAmt);
          const cutoff = surfAirborne ? 850 : (1150 + carveAmt * 3200 + spdAmt * 700);
          const rate = surfAirborne ? 0.88 : (0.94 + spdAmt * 0.12 + carveAmt * 0.14);
          surfNode.gain.gain.setTargetAtTime(waterVol, t, 0.05);
          surfNode.filter.frequency.setTargetAtTime(cutoff, t, 0.055);
          surfNode.src.playbackRate.setTargetAtTime(rate, t, 0.07);
          if (surfNode.panner) surfNode.panner.pan.setTargetAtTime(clamp(pan, -0.75, 0.75), t, 0.06);
          if (surfNode.wasAirborne && !surfAirborne) {
            this.play('splash', pan);
          }
          surfNode.wasAirborne = surfAirborne;
        } else {
          surfNode.gain.gain.setTargetAtTime(0.0001, t, 0.14);
          surfNode.wasAirborne = false;
        }
      }
      if (stormNode) {
        const stormBase = mode === 'boss' ? 0.28 : 0.0;
        const galeAdd = bossGale > 0 ? Math.min(0.45, bossGale * 0.26) : 0;
        const wantVol = !paused && (stormBase + galeAdd > 0) ? (stormBase + galeAdd) : 0.0001;
        stormNode.gain.gain.setTargetAtTime(wantVol, t, 0.18);
        if (stormBase + galeAdd > 0) {
          stormNode.filter.frequency.setTargetAtTime(1250 + galeAdd * 2800 + Math.sin(t * 1.9) * 280, t, 0.14);
        }
      }
      // Subtle organic crystal resonance chime pulse when entering/moving with glowing Lantern in Ch. 2
      if (lanternOn && !paused && !throttleCue('lanternPulse', 2.4)) {
        playSample('shimmer', { vol: 0.06, rate: rand(1.18, 1.32), cutoff: 3400, pan, reverb: 0.55 });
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
      return { speaker: activeSpeaker || 'lumen', mouth: Math.min(1, rms * 6.8) };
    },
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
        sfxEnergy = Math.min(1, Math.sqrt(s / sfxPcm.length) * 4.6);
      }
      return { musicPulse, bassBeat, sfxEnergy };
    },
    preloadChapter(ch) {
      preloadBuffers(['sfx_bank', 'amb_ocean']);
      if (ch === 1 || ch === 4) preloadBuffers(['music_ch1', 'music_synergy', 'music_surf', 'amb_surf']);
      else if (ch === 2) preloadBuffers(['music_ch2']);
      else if (ch === 3) preloadBuffers(['music_ch3', 'amb_storm']);
      if (enabled) {
        bootRecordedAmbiences();
        syncStem();
      }
    },
    speak(voiceId, speaker = 'lumen', pan = 0) {
      playCharacterExpression(voiceId || '', speaker, pan);
    },
    voice(who, pan = 0) {
      playCharacterExpression('hop', who, pan);
    },

    // 4-Layer FMOD-Style Physical Footstep Container synced to exact Left/Right Run keyframes!
    // Layers: [Surface Wood/Stone/Metal Round-Robin] + [Boot Weight Sub-Thud] + [Tunic/Rain-Cape Cloth] + [Subtle Brass Lantern/Bell Micro-Jingle]
    step(surface = 'wood', pan = 0, rightFoot = false, speedNorm = 1.0, dist = 0) {
      if (!enabled || !ctx) return;
      const vel = clamp(speedNorm, 0.35, 1.2);
      const p = (rightFoot ? 0.95 : 1.04) * rand(0.95, 1.05);
      const bright = 2600 + vel * 12500;

      if (surface === 'light') {
        playSample('stone', { vol: 0.24 * vel, rate: 1.12 * p, cutoff: bright, pan, dist, reverb: 0.28 });
        playSample('glass', { vol: 0.14 * vel, rate: 1.25 * p, delay: 0.008, pan, dist, reverb: 0.42 });
      } else if (surface === 'metal' || surface === 'gear') {
        playSample('metal', { vol: 0.28 * vel, rate: 1.05 * p, cutoff: bright, pan, dist, reverb: 0.20 });
      } else if (surface === 'stone') {
        playSample('stone', { vol: 0.34 * vel, rate: p, cutoff: bright, pan, dist, reverb: 0.26 });
      } else {
        // Warm hollow pier boardwalk timber
        playSample('wood', { vol: 0.38 * vel, rate: p, cutoff: bright, pan, dist, reverb: 0.16 });
      }
      // Physical boot weight + cloth movement + tiny 5% equipment clink
      playSample('thud', { vol: 0.12 * vel, rate: 1.32 * p, cutoff: 420, pan, dist, reverb: 0.08 });
      playSample('cloth', { vol: 0.13 * vel, rate: rand(0.95, 1.14), delay: 0.012, pan, dist, reverb: 0.10 });
      if (vel > 0.72) {
        playSample('jingle', { vol: 0.045 * vel, rate: (rightFoot ? 1.14 : 1.22) * rand(0.97, 1.03), delay: 0.02, cutoff: 6500, pan, dist, reverb: 0.14 });
      }
    },

    // Weighted Multi-Layer Landing Container scaled by actual downward fall speed & floor surface!
    land(surface = 'wood', pan = 0, intensity = 0.85) {
      if (!enabled || !ctx) return;
      const k = clamp(intensity, 0.35, 1.3);
      const surfGroup = (surface === 'metal' || surface === 'gear') ? 'metal' : (surface === 'stone' || surface === 'light') ? 'stone' : 'wood';
      playSample('thud', { vol: 0.42 * k, rate: rand(0.88, 0.98), cutoff: 950 + k * 2400, pan, reverb: 0.18 });
      playSample(surfGroup, { vol: 0.36 * k, rate: rand(0.86, 0.95), delay: 0.008, pan, reverb: 0.20 });
      playSample('cloth', { vol: 0.22 * k, rate: rand(0.92, 1.06), delay: 0.022, pan, reverb: 0.14 });
      if (k > 0.65) {
        playSample('jingle', { vol: 0.11 * k, rate: rand(1.0, 1.12), delay: 0.034, pan, reverb: 0.22 });
      }
    },

    // Multi-Layer Spatial Sound Events (100% real recorded multi-sample layers)
    play(name, pan = 0, dist = 0) {
      if (!enabled || !ctx) return;
      const p = rand(0.95, 1.05);

      if (name === 'jump') {
        playSample('wood', { vol: 0.24, rate: 1.12 * p, pan, dist, reverb: 0.14 });
        playSample('thud', { vol: 0.22, rate: 1.38 * p, cutoff: 650, pan, dist, reverb: 0.10 });
        playSample('whoosh', { vol: 0.24, rate: 1.32 * p, delay: 0.01, pan, dist, reverb: 0.18 });
        playSample('cloth', { vol: 0.22, rate: 1.16 * p, delay: 0.015, pan, dist, reverb: 0.14 });
      } else if (name === 'doubleJump') {
        playSample('whoosh', { vol: 0.32, rate: 1.48 * p, pan, dist, reverb: 0.24 });
        playSample('cloth', { vol: 0.24, rate: 1.28 * p, delay: 0.01, pan, dist, reverb: 0.18 });
        playSample('glass', { vol: 0.16, rate: 1.35 * p, delay: 0.02, pan, dist, reverb: 0.38 });
      } else if (name === 'land') {
        this.land('wood', pan, 0.85);
      } else if (name === 'staffSwing') {
        playSample('whoosh', { vol: 0.30, rate: 1.06 * p, pan, dist, reverb: 0.20 });
        playSample('cloth', { vol: 0.18, rate: 1.08 * p, delay: 0.012, pan, dist, reverb: 0.14 });
        playSample('jingle', { vol: 0.14, rate: 1.15 * p, delay: 0.024, pan, dist, reverb: 0.26 });
      } else if (name === 'bellSwing') {
        playSample('whoosh', { vol: 0.28, rate: 1.16 * p, pan, dist, reverb: 0.20 });
        playSample('cloth', { vol: 0.18, rate: 1.12 * p, delay: 0.01, pan, dist, reverb: 0.14 });
        playSample('bell', { vol: 0.15, rate: 1.62 * p, maxDur: 0.45, delay: 0.018, pan, dist, reverb: 0.36 });
      } else if (name === 'crabStep') {
        if (throttleCue('crabStep', 0.055)) return;
        playSample('crab', { vol: 0.17, rate: rand(0.92, 1.16), pan, dist, reverb: 0.14 });
      } else if (name === 'gearTick') {
        if (throttleCue('gearTick', 0.065)) return;
        playSample('latch', { vol: 0.13, rate: 1.48 * p, maxDur: 0.16, cutoff: 4800, pan, dist, reverb: 0.16 });
      } else if (name === 'splash') {
        playSample('splash', { vol: 0.56, rate: p, pan, dist, reverb: 0.32 });
        playSample('splashLight', { vol: 0.34, rate: 1.12 * p, delay: 0.05, pan, dist, reverb: 0.36 });
        playSample('bubble', { vol: 0.26, rate: p, delay: 0.09, pan, dist, reverb: 0.28 });
        playSample('thud', { vol: 0.24, rate: 0.72, cutoff: 320, pan, dist, reverb: 0.18 });
      } else if (name === 'wakeSkim') {
        if (throttleCue('wakeSkim', 0.24)) return;
        playSample('splashLight', { vol: 0.30, rate: rand(0.96, 1.20), pan, dist, reverb: 0.26 });
        playSample('bubble', { vol: 0.18, rate: rand(1.0, 1.25), delay: 0.03, pan, dist, reverb: 0.22 });
      } else if (name === 'reefPass') {
        if (throttleCue('reefPass', 0.32)) return;
        playSample('whoosh', { vol: 0.32, rate: 0.78 * p, pan, dist, reverb: 0.28 });
        playSample('splashLight', { vol: 0.28, rate: 0.92 * p, delay: 0.03, pan, dist, reverb: 0.32 });
      } else if (name === 'buoyancy') {
        playSample('bubble', { vol: 0.42, rate: 0.92 * p, pan, dist, reverb: 0.28 });
        playSample('splashLight', { vol: 0.32, rate: 0.96 * p, delay: 0.025, pan, dist, reverb: 0.30 });
        playSample('wood', { vol: 0.22, rate: 0.82, delay: 0.04, pan, dist, reverb: 0.20 });
      } else if (name === 'creak') {
        playSample('creak', { vol: 0.36, rate: p, pan, dist, reverb: 0.24 });
        playSample('latch', { vol: 0.18, rate: 1.15 * p, delay: 0.02, pan, dist, reverb: 0.20 });
      } else if (name === 'doorOpen') {
        playSample('door', { vol: 0.50, rate: 0.92 * p, pan, dist, reverb: 0.36 });
        playSample('latch', { vol: 0.32, rate: 0.95, pan, dist, reverb: 0.28 });
        playSample('thud', { vol: 0.30, rate: 0.72, delay: 0.12, pan, dist, reverb: 0.30 });
      } else if (name === 'latch') {
        playSample('latch', { vol: 0.38, rate: 1.04 * p, pan, dist, reverb: 0.26 });
        playSample('glass', { vol: 0.20, rate: 1.18 * p, delay: 0.025, pan, dist, reverb: 0.38 });
      } else if (name === 'bellPost') {
        playSample('bell', { vol: 0.46, rate: 1.18 * p, pan, dist, reverb: 0.52 });
        playSample('jingle', { vol: 0.18, rate: 1.05 * p, delay: 0.02, pan, dist, reverb: 0.32 });
      } else if (name === 'beam') {
        // Solar Prism Sun-Beam: staff air-whoosh + dual harmonic crystal chime + acoustic magic shimmer
        playSample('whoosh', { vol: 0.32, rate: 1.15 * p, pan, dist, reverb: 0.24 });
        playSample('glass', { vol: 0.38, rate: 1.0 * p, delay: 0.012, pan, dist, reverb: 0.45 });
        playSample('glass', { vol: 0.28, rate: 1.498 * p, delay: 0.042, pan, dist, reverb: 0.52 });
        playSample('shimmer', { vol: 0.28, rate: 1.06 * p, delay: 0.02, pan, dist, reverb: 0.55 });
      } else if (name === 'recall') {
        playSample('shimmer', { vol: 0.26, rate: 1.32 * p, maxDur: 0.45, pan, dist, reverb: 0.48 });
        playSample('glass', { vol: 0.28, rate: 1.25 * p, pan, dist, reverb: 0.45 });
        playSample('glass', { vol: 0.24, rate: 0.94 * p, delay: 0.065, pan, dist, reverb: 0.48 });
      } else if (name === 'wave') {
        // Mariner Bell Tidal Wave: real bronze ship's bell + foaming ocean crest splash + deep sub water surge
        playSample('bell', { vol: 0.54, rate: 0.98 * p, pan, dist, reverb: 0.54 });
        playSample('splash', { vol: 0.44, rate: 0.94 * p, delay: 0.018, pan, dist, reverb: 0.38 });
        playSample('splashLight', { vol: 0.26, rate: 1.14 * p, delay: 0.075, pan, dist, reverb: 0.42 });
        playSample('thud', { vol: 0.28, rate: 0.64, cutoff: 290, pan, dist, reverb: 0.24 });
      } else if (name === 'ping') {
        playSample('bell', { vol: 0.30, rate: 1.45, maxDur: 0.55, pan, dist, reverb: 0.48 });
        playSample('glass', { vol: 0.24, rate: 1.5, delay: 0.075, pan, dist, reverb: 0.52 });
      } else if (name === 'spring') {
        // Pressurized Water-Geyser Seesaw Launch
        playSample('thud', { vol: 0.46, rate: 0.78 * p, pan, dist, reverb: 0.22 });
        playSample('creak', { vol: 0.32, rate: 1.12 * p, pan, dist, reverb: 0.24 });
        playSample('splash', { vol: 0.46, rate: 1.18 * p, delay: 0.015, pan, dist, reverb: 0.36 });
        playSample('bubble', { vol: 0.34, rate: 1.15 * p, delay: 0.05, pan, dist, reverb: 0.32 });
      } else if (name === 'switch') {
        playSample('latch', { vol: 0.42, rate: 0.98, pan, dist, reverb: 0.30 });
        playSample('door', { vol: 0.44, rate: 0.96, delay: 0.025, pan, dist, reverb: 0.36 });
        playSample('bell', { vol: 0.32, rate: 1.26, maxDur: 0.75, delay: 0.06, pan, dist, reverb: 0.52 });
      } else if (name === 'shatter') {
        // Heavy Storm-Ice / Salt Wall Fracture + stereo scattering ice shards
        playSample('shatter', { vol: 0.58, rate: 0.96 * p, pan, dist, reverb: 0.38 });
        playSample('thud', { vol: 0.38, rate: 0.76, pan, dist, reverb: 0.24 });
        playSample('glass', { vol: 0.34, rate: 1.28 * p, delay: 0.035, pan: clamp(pan - 0.22, -0.85, 0.85), dist, reverb: 0.46 });
        playSample('glass', { vol: 0.28, rate: 1.52 * p, delay: 0.08, pan: clamp(pan + 0.22, -0.85, 0.85), dist, reverb: 0.50 });
      } else if (name === 'blind') {
        playSample('shimmer', { vol: 0.44, rate: 1.18, pan, dist, reverb: 0.52 });
        playSample('glass', { vol: 0.36, rate: 1.12, delay: 0.02, pan, dist, reverb: 0.48 });
        playSample('latch', { vol: 0.30, rate: 0.85, delay: 0.04, pan, dist, reverb: 0.32 });
      } else if (name === 'bossHit') {
        playSample('boom', { vol: 0.68, rate: 0.92, pan: 0, reverb: 0.48 });
        playSample('metal', { vol: 0.48, rate: 0.68, delay: 0.015, pan: 0, reverb: 0.38 });
        playSample('shatter', { vol: 0.42, rate: 0.88, delay: 0.03, pan: 0, reverb: 0.42 });
        playCharacterExpression('hurt', 'boss', 0);
      } else if (name === 'bossSweep') {
        if (throttleCue('bossSweep', 0.45)) return;
        playSample('whoosh', { vol: 0.38, rate: 0.62 * p, cutoff: 2600, pan, dist, reverb: 0.34 });
        playSample('creak', { vol: 0.22, rate: 0.76 * p, delay: 0.02, pan, dist, reverb: 0.28 });
      } else if (name === 'dash') {
        // 360° Spin Air-Dash: layered double aerodynamic swish + cape snap + subtle harmonic trail
        playSample('whoosh', { vol: 0.42, rate: 0.94 * p, pan, dist, reverb: 0.26 });
        playSample('whoosh', { vol: 0.32, rate: 1.38 * p, delay: 0.042, pan, dist, reverb: 0.30 });
        playSample('cloth', { vol: 0.26, rate: 1.24 * p, delay: 0.015, pan, dist, reverb: 0.18 });
        playSample('shimmer', { vol: 0.16, rate: 1.42 * p, maxDur: 0.35, delay: 0.03, pan, dist, reverb: 0.42 });
      } else if (name === 'mote') {
        playSample('glass', { vol: 0.34, rate: 1.32 * p, pan, dist, reverb: 0.52 });
        playSample('shimmer', { vol: 0.26, rate: 1.48 * p, maxDur: 0.5, delay: 0.048, pan, dist, reverb: 0.58 });
      } else if (name === 'ko') {
        // Nautilus-Crab / Storm-Skimmer Tag-Team KO: brass shell crunch + spring latch pop + reward chime
        playSample('metal', { vol: 0.46, rate: 0.84 * p, pan, dist, reverb: 0.28 });
        playSample('thud', { vol: 0.38, rate: 0.92 * p, pan, dist, reverb: 0.22 });
        playSample('latch', { vol: 0.32, rate: 1.28 * p, delay: 0.025, pan, dist, reverb: 0.28 });
        playSample('glass', { vol: 0.28, rate: 1.22 * p, delay: 0.06, pan, dist, reverb: 0.48 });
      } else if (name === 'thunder') {
        playSample('boom', { vol: 0.58, rate: rand(0.84, 1.04), pan, dist, reverb: 0.54 });
        playSample('shatter', { vol: 0.22, rate: 1.38, cutoff: 4600, delay: 0.015, pan, dist, reverb: 0.42 });
      } else if (name === 'victory') {
        playSample('bell', { vol: 0.52, rate: 1.0, pan: -0.18, reverb: 0.62 });
        playSample('bell', { vol: 0.44, rate: 1.25, delay: 0.14, pan: 0.18, reverb: 0.65 });
        playSample('shimmer', { vol: 0.42, rate: 1.05, delay: 0.08, pan: 0, reverb: 0.65 });
        playSample('groupCheer', { vol: 0.46, rate: 1.0, delay: 0.18, pan: 0, reverb: 0.38, bus: voiceBus });
      }
    },
  };
}
