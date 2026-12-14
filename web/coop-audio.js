// Studio-grade Web Audio engine for Lumen & Tide: The Clockwork Lighthouse.
// Features real neural human voice acting (with caching, auto-ducking & Tempest-9 reverb/echo),
// stereo hall reverb, master dynamics compressor, ambient ocean surf, lush multi-track music,
// and layered foley/ability SFX.

export function createCoopAudio({ voiceUrl = null } = {}) {
  let ctx = null, master = null, compressor = null;
  let musicBus = null, sfxBus = null, voiceBus = null, ambientBus = null, reverbSend = null;
  let noiseBuf = null, oceanNode = null, oceanFilter = null, oceanLfo = null;
  let enabled = false, musicTimer = null;
  let mode = 'explore'; // explore | boss | victory
  let stepIdx = 0;

  const voiceCache = new Map(); // id -> AudioBuffer
  const voicePending = new Map(); // id -> Promise<AudioBuffer | null>
  let activeVoice = null; // { src, gain, speaker }
  let voiceAnalyser = null, voicePcm = null;
  let activeStem = null; // { id, src, gain }
  let synergyStem = null, synergyWanted = false;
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
  let nextStepTime = 0;

  // 32-step evolving studio scores (0 = musical rest so phrases breathe naturally!)
  // Ch. 1: Sunlit Pier (D major maritime acoustic harp/guitar + wooden marimba + warm bass)
  const CH1_MEL = [
    587.33, 0, 659.25, 739.99, 880.00, 0, 739.99, 659.25,
    587.33, 493.88, 440.00, 0, 493.88, 587.33, 659.25, 0,
    739.99, 0, 880.00, 987.77, 880.00, 739.99, 659.25, 0,
    587.33, 659.25, 493.88, 440.00, 369.99, 440.00, 587.33, 0,
  ];
  const CH1_ARP = [
    293.66, 369.99, 440.00, 587.33, 293.66, 369.99, 440.00, 554.37,
    220.00, 329.63, 440.00, 554.37, 220.00, 329.63, 440.00, 659.25,
    246.94, 369.99, 493.88, 587.33, 246.94, 369.99, 440.00, 587.33,
    196.00, 293.66, 392.00, 493.88, 220.00, 329.63, 369.99, 440.00,
  ];
  const CH1_CHORDS = [
    [146.83, 220.00, 293.66, 369.99], // Dmaj7
    [110.00, 164.81, 220.00, 277.18], // A
    [123.47, 185.00, 246.94, 293.66], // Bm7
    [98.00,  146.83, 196.00, 246.94], // Gadd9
  ];

  // Ch. 2: Crystal Spiral (Enchanting Bm9 / Gmaj7 twilight celesta & shimmering harp)
  const CH2_MEL = [
    739.99, 0, 659.25, 587.33, 493.88, 0, 587.33, 659.25,
    739.99, 880.00, 987.77, 0, 880.00, 739.99, 659.25, 0,
    587.33, 0, 739.99, 659.25, 554.37, 0, 493.88, 440.00,
    493.88, 587.33, 739.99, 0, 659.25, 554.37, 493.88, 0,
  ];
  const CH2_CHORDS = [
    [123.47, 185.00, 246.94, 369.99], // Bm9
    [98.00,  146.83, 246.94, 369.99], // Gmaj7
    [146.83, 220.00, 329.63, 369.99], // Dadd9
    [110.00, 164.81, 277.18, 329.63], // A6
  ];

  // Ch. 3: Storm Crown (Heroic D-minor clockwork orchestral boss score)
  const BOSS_MEL = [
    293.66, 349.23, 440.00, 0, 466.16, 440.00, 349.23, 329.63,
    293.66, 0, 261.63, 293.66, 349.23, 329.63, 261.63, 220.00,
    293.66, 440.00, 587.33, 0, 523.25, 466.16, 440.00, 392.00,
    440.00, 466.16, 440.00, 349.23, 329.63, 261.63, 293.66, 0,
  ];
  const BOSS_BASS = [
    73.42, 73.42, 146.83, 73.42, 87.31, 87.31, 130.81, 110.00,
    58.27, 58.27, 116.54, 58.27, 65.41, 65.41, 82.41,  110.00,
  ];

  function makeImpulseResponse(ac, duration = 1.75, decay = 2.6) {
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

  // Dual-wave stereo shoreline surf so ocean waves roll gently left and right!
  function startOceanAmbience() {
    if (!ctx || !noiseBuf || oceanNode) return;
    const makeWave = (rate, baseFreq, panVal, offset) => {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      src.loop = true;
      const flt = ctx.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.value = baseFreq;
      flt.Q.value = 0.65;
      const g = ctx.createGain();
      g.gain.value = 0.55;
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = rate;
      const lfoF = ctx.createGain();
      lfoF.gain.value = 190;
      lfo.connect(lfoF).connect(flt.frequency);
      src.connect(flt).connect(g);
      connectOut(g, ambientBus, panVal);
      src.start(ctx.currentTime, offset);
      lfo.start();
      return { src, flt, lfo };
    };
    const left = makeWave(0.12, 340, -0.45, 0.0);
    makeWave(0.16, 410, 0.45, 1.3);
    oceanNode = left.src;
    oceanFilter = left.flt;
    oceanLfo = left.lfo;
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
      voiceAnalyser = ctx.createAnalyser();
      voiceAnalyser.fftSize = 128;
      voicePcm = new Uint8Array(voiceAnalyser.fftSize);
      voiceBus.connect(voiceAnalyser);
      voiceBus.connect(compressor);

      ambientBus = ctx.createGain();
      ambientBus.gain.value = 0.065;
      ambientBus.connect(compressor);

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

  function connectOut(node, targetBus, pan = 0) {
    const dest = targetBus || sfxBus;
    if (ctx && ctx.createStereoPanner && Math.abs(pan) > 0.02) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-0.85, Math.min(0.85, pan));
      node.connect(p).connect(dest);
    } else {
      node.connect(dest);
    }
  }

  function tone(freq, dur, {
    type = 'triangle', vol = 0.15, endFreq = null, delay = 0,
    bus = sfxBus, reverb = 0, cutoff = 0, attack = 0.014, pan = 0,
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
    connectOut(g, bus || sfxBus, pan);
    if (reverb > 0 && reverbSend) {
      const rs = ctx.createGain();
      rs.gain.value = reverb;
      g.connect(rs).connect(reverbSend);
    }
    o.start(t);
    o.stop(t + dur + 0.03);
  }

  function noiseBurst(dur = 0.14, vol = 0.12, cutoff = 1200, delay = 0, bus = sfxBus, q = 1.0, pan = 0) {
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
    src.connect(flt).connect(g);
    connectOut(g, bus || sfxBus, pan);
    src.start(t, Math.random() * 1.5, dur + 0.02);
  }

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

    activeVoice = { src, gain: g, speaker };
    src.onended = () => { if (activeVoice?.src === src) activeVoice = null; };
    duckMusic(buf.duration);
    src.start(t);
  }

  // FMOD-style seamless MP3 stem cross-fader + vertical Co-op Synergy stem!
  const MODE_STEM = { explore: 'music_ch1', mystic: 'music_ch2', boss: 'music_ch3', victory: null };
  function stopStemNode(st, fade = 0.65) {
    if (!st || !ctx) return;
    try {
      const t = ctx.currentTime;
      st.gain.gain.cancelScheduledValues(t);
      st.gain.gain.setValueAtTime(Math.max(0.0001, st.gain.gain.value), t);
      st.gain.gain.linearRampToValueAtTime(0.0001, t + fade);
      st.src.stop(t + fade + 0.05);
    } catch {}
  }

  function syncStem() {
    if (!enabled || !ctx || !voiceUrl || document.hidden) return;
    const wantId = MODE_STEM[mode] || null;
    if (!wantId) {
      if (activeStem) { stopStemNode(activeStem, 0.45); activeStem = null; }
      return;
    }
    if (activeStem?.id === wantId) return;
    const startBuf = (buf) => {
      if (!buf || !enabled || !ctx || MODE_STEM[mode] !== wantId || activeStem?.id === wantId) return;
      if (activeStem) stopStemNode(activeStem, 0.7);
      const t = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.92, t + 0.75);
      src.connect(g).connect(musicBus);
      src.start(t);
      activeStem = { id: wantId, src, gain: g };
    };
    const cached = voiceCache.get(wantId);
    if (cached) startBuf(cached);
    else loadVoiceBuffer(wantId).then(startBuf);

    // Ensure vertical Co-op Synergy celesta/harp layer is ready
    if (!synergyStem && !voicePending.has('music_synergy')) {
      loadVoiceBuffer('music_synergy').then((buf) => {
        if (!buf || !ctx || synergyStem) return;
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const g = ctx.createGain();
        g.gain.value = synergyWanted && mode !== 'boss' && mode !== 'victory' ? 0.36 : 0.0001;
        src.connect(g).connect(musicBus);
        src.start();
        synergyStem = { src, gain: g };
      });
    }
  }

  // Studio acoustic instrument voices (scheduled with sample-accurate lookahead `delay`)
  function pluck(freq, delay, dur = 0.48, vol = 0.068, pan = 0) {
    // Acoustic Celtic harp / nylon guitar: warm body + fast lowpass-decaying pluck harmonic
    tone(freq, dur, { type: 'triangle', vol, bus: musicBus, cutoff: freq * 4.2, reverb: 0.45, attack: 0.005, delay, pan });
    tone(freq * 2, dur * 0.42, { type: 'sine', vol: vol * 0.28, bus: musicBus, reverb: 0.45, attack: 0.004, delay, pan });
  }

  function marimba(freq, delay, dur = 0.28, vol = 0.072, pan = 0) {
    // Rosewood marimba / celesta: pure fundamental + short 4x woody mallet strike
    tone(freq, dur, { type: 'sine', vol, bus: musicBus, reverb: 0.38, attack: 0.005, delay, pan });
    tone(freq * 4, 0.038, { type: 'triangle', vol: vol * 0.32, bus: musicBus, attack: 0.002, delay, pan });
  }

  function stereoPad(chord, delay, dur = 2.1, vol = 0.022) {
    for (let i = 0; i < chord.length; i++) {
      const f = chord[i];
      const pan = (i / Math.max(1, chord.length - 1) - 0.5) * 0.55;
      tone(f * 0.998, dur, { type: 'sawtooth', vol, bus: musicBus, cutoff: 780, reverb: 0.5, attack: 0.32, delay, pan });
      tone(f * 1.002, dur, { type: 'triangle', vol: vol * 0.85, bus: musicBus, cutoff: 950, reverb: 0.5, attack: 0.36, delay, pan: -pan });
    }
  }

  function ambientFlourish(delay) {
    const pan = (Math.random() - 0.5) * 1.1;
    if (mode === 'explore') {
      if (Math.random() < 0.6) {
        // Distant coastal seagull call gliding over the pier
        tone(1420, 0.22, { type: 'sawtooth', vol: 0.018, endFreq: 980, cutoff: 2100, reverb: 0.7, attack: 0.04, delay, pan });
        tone(1520, 0.26, { type: 'sawtooth', vol: 0.016, endFreq: 910, cutoff: 2000, reverb: 0.7, attack: 0.04, delay: delay + 0.28, pan });
      } else {
        // Distant harbor buoy bell
        tone(587.33, 0.85, { type: 'sine', vol: 0.022, endFreq: 584, reverb: 0.75, attack: 0.005, delay, pan });
        tone(1408, 0.45, { type: 'triangle', vol: 0.01, reverb: 0.75, attack: 0.005, delay, pan });
      }
    } else if (mode === 'mystic') {
      // Crystalline twilight wind-chime glissando
      [1174.66, 1479.98, 1760, 2217.46].forEach((f, k) =>
        tone(f, 0.38, { type: 'sine', vol: 0.016, reverb: 0.7, attack: 0.006, delay: delay + k * 0.065, pan })
      );
    } else if (mode === 'boss') {
      // Distant rolling storm-cloud thunder
      noiseBurst(0.65, 0.045, 220, delay, ambientBus, 0.7, pan);
    }
  }

  function scheduleStep(idx, when) {
    const d = Math.max(0, when - ctx.currentTime);
    if (idx % 32 === 14) ambientFlourish(d);
    // Once the recorded 44.1 kHz studio MP3 stem is playing, skip procedural synth notes!
    if (activeStem && activeStem.id === MODE_STEM[mode]) return;

    if (mode === 'boss') {
      const mel = BOSS_MEL[idx % BOSS_MEL.length];
      if (mel > 0) {
        tone(mel, 0.21, { type: 'sawtooth', vol: 0.058, endFreq: mel * 0.996, bus: musicBus, cutoff: 1650, reverb: 0.35, attack: 0.01, delay: d, pan: -0.15 });
        tone(mel * 2, 0.14, { type: 'triangle', vol: 0.022, bus: musicBus, reverb: 0.4, attack: 0.008, delay: d, pan: 0.18 });
      }
      const b = BOSS_BASS[idx % BOSS_BASS.length];
      tone(b, 0.18, { type: 'sawtooth', vol: 0.088, bus: musicBus, cutoff: 440, attack: 0.008, delay: d });
      if (idx % 2 === 0) tone(b, 0.26, { type: 'sine', vol: 0.10, bus: musicBus, attack: 0.01, delay: d });
      if (idx % 4 === 0) tone(92, 0.14, { type: 'sine', vol: 0.13, endFreq: 38, bus: musicBus, attack: 0.004, delay: d }); // orchestral timpani
      if (idx % 4 === 2) noiseBurst(0.075, 0.055, 2100, d, musicBus, 1.5); // crisp snare
      if (idx % 2 === 1) noiseBurst(0.035, 0.022, 5200, d, musicBus, 2.4, (idx % 4 === 1 ? -0.3 : 0.3)); // clockwork tick
    } else if (mode === 'mystic') {
      // Ch. 2 Crystal Spiral: shimmering celesta + twilight harp + lush Bm9/Gmaj7 chorus strings
      const arp = CH1_ARP[(idx + 16) % CH1_ARP.length];
      pluck(arp, d, 0.52, 0.052, Math.sin(idx * 0.6) * 0.35);
      const mel = CH2_MEL[idx % CH2_MEL.length];
      if (mel > 0) {
        marimba(mel, d, 0.36, 0.058, 0.15);
        tone(mel * 2, 0.28, { type: 'sine', vol: 0.02, bus: musicBus, reverb: 0.65, attack: 0.005, delay: d, pan: -0.2 });
      }
      if (idx % 8 === 0) {
        const chord = CH2_CHORDS[(idx >> 3) % CH2_CHORDS.length];
        stereoPad(chord, d, 2.25, 0.022);
        tone(chord[0] * 0.5, 1.35, { type: 'sine', vol: 0.095, bus: musicBus, attack: 0.05, delay: d });
      }
    } else {
      // Ch. 1 Sunlit Pier: plucked acoustic harp/guitar + playful wooden marimba + maritime groove
      const arp = CH1_ARP[idx % CH1_ARP.length];
      pluck(arp, d, 0.44, 0.056, (idx % 2 ? 0.24 : -0.24));
      const mel = CH1_MEL[idx % CH1_MEL.length];
      if (mel > 0) marimba(mel, d, 0.30, 0.064, 0.12);
      if (idx % 8 === 0) {
        const chord = CH1_CHORDS[(idx >> 3) % CH1_CHORDS.length];
        stereoPad(chord, d, 2.05, 0.02);
        tone(chord[0] * 0.5, 0.95, { type: 'sine', vol: 0.10, bus: musicBus, attack: 0.03, delay: d });
      }
      if (idx % 8 === 4) {
        const chord = CH1_CHORDS[(idx >> 3) % CH1_CHORDS.length];
        tone(chord[1] * 0.5, 0.55, { type: 'sine', vol: 0.075, bus: musicBus, attack: 0.03, delay: d });
      }
      if (idx % 4 === 0) tone(112, 0.09, { type: 'sine', vol: 0.065, endFreq: 48, bus: musicBus, attack: 0.005, delay: d }); // warm frame-drum
      if (idx % 2 === 1) noiseBurst(0.04, 0.018, 4400, d, musicBus, 2.0, (idx % 4 === 1 ? -0.25 : 0.25)); // seaside shaker
    }
  }

  function scheduleMusic() {
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    if (!enabled || document.hidden || !ctx) return;
    nextStepTime = Math.max(nextStepTime, ctx.currentTime + 0.04);
    musicTimer = setInterval(() => {
      if (!enabled || !ctx || ctx.state !== 'running' || document.hidden || mode === 'victory') return;
      if (oceanFilter) oceanFilter.frequency.setTargetAtTime(mode === 'boss' ? 580 : 350, ctx.currentTime, 0.5);
      if (ambientBus) ambientBus.gain.setTargetAtTime(mode === 'boss' ? 0.105 : 0.072, ctx.currentTime, 0.5);

      const stepDur = mode === 'boss' ? 0.175 : mode === 'mystic' ? 0.275 : 0.245;
      if (nextStepTime < ctx.currentTime - 0.2) nextStepTime = ctx.currentTime + 0.02;
      while (nextStepTime < ctx.currentTime + 0.14) {
        scheduleStep(stepIdx++, nextStepTime);
        nextStepTime += stepDur;
      }
    }, 45);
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
      preloadVoices(['music_ch1', 'music_synergy', 'ch1_intro', 'ch1_bridge', 'ch1_salt', 'ch1_launch']);
      syncStem();
      scheduleMusic();
      return true;
    },
    setEnabled(v) {
      enabled = !!v;
      if (!enabled) {
        if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
        if (activeStem) { stopStemNode(activeStem, 0.15); activeStem = null; }
        if (master && ctx) master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05);
      } else if (ensure()) {
        if (master) master.gain.setTargetAtTime(0.82, ctx.currentTime, 0.05);
        syncStem();
        scheduleMusic();
      }
    },
    isEnabled() { return enabled; },
    setMode(next) {
      if (mode === next) return;
      mode = next;
      if (next === 'boss') preloadVoices(['music_ch3', 'ch3_intro', 'ch3_blind', 'ch3_hit1', 'ch3_hit2', 'ch3_victory']);
      else if (next === 'mystic') preloadVoices(['music_ch2']);
      if (synergyStem && ctx) {
        const on = synergyWanted && mode !== 'boss' && mode !== 'victory';
        synergyStem.gain.gain.setTargetAtTime(on ? 0.36 : 0.0001, ctx.currentTime, 0.35);
      }
      if (enabled) { syncStem(); scheduleMusic(); }
    },
    setSynergy(on) {
      const next = !!on;
      if (synergyWanted === next) return;
      synergyWanted = next;
      if (synergyStem && ctx) {
        const audible = next && mode !== 'boss' && mode !== 'victory';
        synergyStem.gain.gain.setTargetAtTime(audible ? 0.36 : 0.0001, ctx.currentTime, 0.35);
      }
    },
    getVoiceState() {
      if (!enabled || !activeVoice || !voiceAnalyser || !voicePcm) return { speaker: null, mouth: 0 };
      voiceAnalyser.getByteTimeDomainData(voicePcm);
      let sum = 0;
      for (let i = 0; i < voicePcm.length; i++) {
        const v = (voicePcm[i] - 128) / 128;
        sum += v * v;
      }
      const rms = Math.sqrt(sum / voicePcm.length);
      return { speaker: activeVoice.speaker || 'lumen', mouth: Math.min(1, rms * 5.2) };
    },
    preloadChapter(ch) {
      if (ch === 1) preloadVoices(['music_ch1', 'music_synergy', 'ch1_intro', 'ch1_bridge', 'ch1_salt', 'ch1_launch', 'ch1_walkway', 'ch1_lock_charged', 'ch1_gate_open']);
      else if (ch === 2) preloadVoices(['music_ch2', 'ch2_intro', 'ch2_prism', 'ch2_ice', 'ch2_clear']);
      else if (ch === 3) preloadVoices(['music_ch3', 'ch3_intro', 'ch3_blind', 'ch3_hit1', 'ch3_hit2', 'ch3_victory']);
      if (enabled) syncStem();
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
    step(surface = 'wood', pan = 0) {
      if (!enabled || !ctx) return;
      const j = (Math.random() - 0.5) * 18;
      if (surface === 'light') {
        tone(1140 + j * 2, 0.068, { type: 'sine', vol: 0.036, endFreq: 1420, reverb: 0.28, attack: 0.004, pan });
      } else if (surface === 'metal' || surface === 'gear') {
        tone(510 + j * 1.5, 0.048, { type: 'triangle', vol: 0.04, endFreq: 380, attack: 0.004, pan });
        noiseBurst(0.024, 0.018, 2800, 0, sfxBus, 2.2, pan);
      } else if (surface === 'stone') {
        tone(255 + j, 0.04, { type: 'sine', vol: 0.045, endFreq: 128, attack: 0.004, pan });
        noiseBurst(0.028, 0.028, 1850, 0, sfxBus, 1.8, pan);
      } else {
        // Warm hollow boardwalk / floating crate knock
        tone(148 + j, 0.055, { type: 'triangle', vol: 0.052, endFreq: 76, attack: 0.004, pan });
        noiseBurst(0.034, 0.024, 680, 0, sfxBus, 1.4, pan);
      }
    },
    play(name, pan = 0) {
      if (!enabled || !ctx) return;
      if (name === 'jump') {
        tone(280, 0.13, { type: 'sine', vol: 0.14, endFreq: 590, reverb: 0.15, pan });
        noiseBurst(0.07, 0.04, 1800, 0, sfxBus, 1.0, pan);
      } else if (name === 'land') {
        tone(125, 0.08, { type: 'sine', vol: 0.11, endFreq: 52, pan });
        noiseBurst(0.05, 0.045, 520, 0, sfxBus, 1.0, pan);
      } else if (name === 'beam') {
        // Harmonic Dmaj9 solar prism shimmer + warm focused light hum
        tone(587.33, 0.24, { type: 'triangle', vol: 0.13, endFreq: 1174.66, reverb: 0.48, attack: 0.006, pan });
        tone(880.0, 0.26, { type: 'sine', vol: 0.10, endFreq: 1318.5, delay: 0.02, reverb: 0.5, attack: 0.006, pan });
        tone(1479.98, 0.20, { type: 'sine', vol: 0.065, delay: 0.045, reverb: 0.55, attack: 0.005, pan });
        noiseBurst(0.09, 0.038, 3600, 0, sfxBus, 1.4, pan);
      } else if (name === 'recall') {
        tone(980, 0.18, { type: 'sine', vol: 0.12, endFreq: 420, reverb: 0.35, pan });
        tone(660, 0.16, { type: 'triangle', vol: 0.08, endFreq: 330, delay: 0.04, reverb: 0.35, pan });
      } else if (name === 'wave') {
        // Resonant multi-partial bronze ship's bell + foaming ocean crest splash
        tone(293.66, 0.52, { type: 'sine', vol: 0.17, endFreq: 291, reverb: 0.6, attack: 0.004, pan });
        tone(704.8, 0.34, { type: 'triangle', vol: 0.085, reverb: 0.55, attack: 0.004, pan });
        tone(1174.66, 0.22, { type: 'sine', vol: 0.055, reverb: 0.55, attack: 0.004, pan });
        tone(110, 0.24, { type: 'sine', vol: 0.15, endFreq: 48, pan });
        noiseBurst(0.26, 0.085, 1250, 0.015, sfxBus, 0.9, pan);
      } else if (name === 'ping') {
        tone(880, 0.12, { type: 'sine', vol: 0.12, reverb: 0.35, pan });
        tone(1174.66, 0.18, { type: 'sine', vol: 0.11, delay: 0.09, reverb: 0.4, pan });
      } else if (name === 'spring') {
        tone(210, 0.24, { type: 'sine', vol: 0.17, endFreq: 860, reverb: 0.3, pan });
        tone(420, 0.20, { type: 'triangle', vol: 0.10, endFreq: 1120, delay: 0.04, reverb: 0.35, pan });
        noiseBurst(0.18, 0.08, 1500, 0, sfxBus, 1.0, pan);
      } else if (name === 'switch') {
        tone(440, 0.14, { type: 'triangle', vol: 0.15, reverb: 0.35, pan });
        tone(659.25, 0.18, { type: 'triangle', vol: 0.15, delay: 0.08, reverb: 0.4, pan });
        tone(880, 0.26, { type: 'sine', vol: 0.14, delay: 0.16, reverb: 0.45, pan });
      } else if (name === 'shatter') {
        noiseBurst(0.26, 0.16, 3200, 0, sfxBus, 0.7, pan);
        [1568, 1318.5, 1046.5, 880].forEach((f, i) =>
          tone(f, 0.16, { type: 'triangle', vol: 0.11, delay: i * 0.032, reverb: 0.45, pan })
        );
      } else if (name === 'blind') {
        tone(523.25, 0.20, { type: 'sawtooth', vol: 0.13, endFreq: 1046.5, cutoff: 2400, reverb: 0.4 });
        tone(783.99, 0.28, { type: 'triangle', vol: 0.14, delay: 0.08, reverb: 0.45 });
      } else if (name === 'bossHit') {
        tone(150, 0.36, { type: 'sawtooth', vol: 0.20, endFreq: 44, cutoff: 650, reverb: 0.4 });
        noiseBurst(0.30, 0.18, 850);
        tone(587.33, 0.26, { type: 'triangle', vol: 0.13, delay: 0.10, reverb: 0.45 });
      } else if (name === 'dash') {
        tone(340, 0.14, { type: 'triangle', vol: 0.14, endFreq: 920, reverb: 0.25, attack: 0.005, pan });
        noiseBurst(0.13, 0.09, 2400, 0, sfxBus, 1.2, pan);
      } else if (name === 'mote') {
        tone(1046.5, 0.14, { type: 'sine', vol: 0.12, endFreq: 1318.5, reverb: 0.45, attack: 0.005, pan });
        tone(1567.98, 0.18, { type: 'triangle', vol: 0.09, delay: 0.05, reverb: 0.5, attack: 0.005, pan });
      } else if (name === 'ko') {
        tone(190, 0.22, { type: 'sawtooth', vol: 0.17, endFreq: 65, cutoff: 800, reverb: 0.3, pan });
        tone(587.33, 0.18, { type: 'triangle', vol: 0.13, delay: 0.05, reverb: 0.4, pan });
        tone(880, 0.22, { type: 'sine', vol: 0.12, delay: 0.10, reverb: 0.45, pan });
        noiseBurst(0.16, 0.12, 1600, 0, sfxBus, 1.0, pan);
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
