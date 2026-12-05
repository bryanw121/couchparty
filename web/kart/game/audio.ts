import { playCountdownCue } from './countdownAudio';
/**
 * Shared Web Audio effects bus: quiet layered motor, surface noise and cues.
 * Recorded victory/menu playback is owned by the host page.
 */

type KartVoice = { pan: AudioNode & { pan?: AudioParam }; level: GainNode; engineGain: GainNode; engineFilter: BiquadFilterNode; engineOsc1: OscillatorNode; engineOsc2: OscillatorNode; engineOsc3: OscillatorNode; screechGain: GainNode; screechFilter: BiquadFilterNode; rollingGain: GainNode; rollingFilter: BiquadFilterNode };
/** Left/right position for human `index` of `count`: 2 players split left/right, 3-4 follow the screen quadrants. */
export function voicePan(index: number, count: number) {
  if (count <= 1) return 0;
  if (count === 2) return index === 0 ? -0.45 : 0.45;
  return index % 2 === 0 ? -0.6 : 0.6;
}
/** 0..4 through five short gears: pitch rises within a gear and drops a little at each shift. */
export function gearPosition(speed: number) {
  const s = Math.max(0, Math.min(1.5, speed)) / 1.5 * 5;
  const gear = Math.min(4, Math.floor(s)), within = s - gear;
  return gear * 0.3 + within * 0.4;
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private isInitialized: boolean = false;

  // Engine sound nodes
  private engineGain: GainNode | null = null;
  private engineOsc1: OscillatorNode | null = null;
  private engineOsc2: OscillatorNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private rollingGain: GainNode | null = null;
  private rollingFilter: BiquadFilterNode | null = null;

  // Drift screech nodes
  private screechGain: GainNode | null = null;
  private screechFilter: BiquadFilterNode | null = null;
  private screechSource: AudioBufferSourceNode | null = null;

  private masterGain: GainNode | null = null;
  private effectsGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private mix={music:.75,effects:.8};
  public setMix(values:Partial<{music:number;effects:number}>){
    for(const key of ['music','effects'] as const)if(Number.isFinite(values[key]))this.mix[key]=Math.max(0,Math.min(1,values[key]!));
    if(this.ctx){this.effectsGain?.gain.setTargetAtTime(this.mix.effects,this.ctx.currentTime,.06);this.musicGain?.gain.setTargetAtTime(this.mix.music,this.ctx.currentTime,.06);}
  }
  private setupMix(){if(!this.ctx||!this.masterGain)return;this.effectsGain=this.ctx.createGain();this.musicGain=this.ctx.createGain();this.effectsGain.gain.value=this.mix.effects;this.musicGain.gain.value=this.mix.music;this.effectsGain.connect(this.masterGain);this.musicGain.connect(this.masterGain);}
  public musicOutput(){this.init();return this.ctx&&this.musicGain?{ctx:this.ctx,out:this.musicGain}:null;}
  private connectMaster(){
    if(!this.ctx||!this.masterGain)return;
    if(typeof this.ctx.createDynamicsCompressor==='function'){
      const compressor=this.ctx.createDynamicsCompressor();compressor.threshold.value=-8;compressor.knee.value=12;compressor.ratio.value=4;compressor.attack.value=.004;compressor.release.value=.18;
      this.masterGain.connect(compressor).connect(this.ctx.destination);
    }else this.masterGain.connect(this.ctx.destination);
  }

  // Effects use a dedicated mix bus; music uses musicOutput().
  public output(): { ctx: AudioContext; out: GainNode } | null { this.init(); return this.ctx && this.masterGain ? { ctx: this.ctx, out: this.effectsGain! } : null; }

  constructor() {
    // Lazy init on first user interaction
  }

  // Use an audio context the host page already unlocked (TV pages unlock theirs on OK/click)
  public adopt(ctx: AudioContext) {
    if (this.ctx === ctx) return;
    if (this.isInitialized) return;
    this.ctx = ctx;
    this.masterGain = ctx.createGain();
    this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 1.0, ctx.currentTime);
    this.connectMaster();this.setupMix();
    this.setupEngineSynth();
    this.setupScreechSynth();
    this.isInitialized = true;
  }
  public running() { return !!this.ctx && this.ctx.state === 'running'; }

  public init() {
    if (this.isInitialized && this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 1.0, this.ctx.currentTime);
      this.connectMaster();this.setupMix();

      this.setupEngineSynth();
      this.setupScreechSynth();

      this.isInitialized = true;
    } catch (e) {
      console.warn('Web Audio API not supported or blocked:', e);
    }
  }

  // One motor/tyre voice per human kart, panned toward their side of the TV.
  // Voice 0 keeps the old field names (engineGain, engineOsc1...) for callers and tests.
  private voices: KartVoice[] = [];
  private voiceLayout = { count: 1 };
  private makeVoice(): KartVoice | null {
    if (!this.ctx || !this.effectsGain) return null;
    const c = this.ctx, t = c.currentTime;
    const pan: AudioNode & { pan?: AudioParam } = typeof c.createStereoPanner === 'function' ? c.createStereoPanner() : c.createGain();
    const level = c.createGain(); level.gain.setValueAtTime(1, t);
    level.connect(pan); pan.connect(this.effectsGain);
    // Low rounded motor pulse (no high buzz) plus a soft overtone layer around
    // 150-400 Hz, which is the part small TV speakers can actually play.
    const engineGain = c.createGain(); engineGain.gain.setValueAtTime(0, t);
    const engineFilter = c.createBiquadFilter(); engineFilter.type = 'lowpass';
    engineFilter.frequency.setValueAtTime(600, t); engineFilter.Q.setValueAtTime(0.55, t);
    const engineOsc1 = c.createOscillator(); engineOsc1.type = 'sine'; engineOsc1.frequency.setValueAtTime(55, t);
    const engineOsc2 = c.createOscillator(); engineOsc2.type = 'triangle'; engineOsc2.frequency.setValueAtTime(110, t);
    const engineOsc3 = c.createOscillator(); engineOsc3.type = 'triangle'; engineOsc3.frequency.setValueAtTime(165, t);
    const overtone = c.createGain(); overtone.gain.setValueAtTime(0.55, t);
    engineOsc1.connect(engineFilter); engineOsc2.connect(engineFilter); engineOsc3.connect(overtone).connect(engineFilter);
    engineFilter.connect(engineGain); engineGain.connect(level);
    engineOsc1.start(); engineOsc2.start(); engineOsc3.start();
    // Tyre noise: one looping white-noise source feeds screech and rolling.
    const n = c.sampleRate * 2, buffer = c.createBuffer(1, n, c.sampleRate), data = buffer.getChannelData(0);
    for (let i = 0; i < n; i++) data[i] = Math.random() * 2 - 1;
    const source = c.createBufferSource(); source.buffer = buffer; source.loop = true;
    const screechFilter = c.createBiquadFilter(); screechFilter.type = 'bandpass';
    screechFilter.frequency.setValueAtTime(1400, t); screechFilter.Q.setValueAtTime(1.2, t);
    const screechGain = c.createGain(); screechGain.gain.setValueAtTime(0, t);
    source.connect(screechFilter); screechFilter.connect(screechGain); screechGain.connect(level);
    const rollingFilter = c.createBiquadFilter(); rollingFilter.type = 'lowpass'; rollingFilter.frequency.value = 700;
    const rollingGain = c.createGain(); rollingGain.gain.value = 0;
    source.connect(rollingFilter).connect(rollingGain).connect(level);
    source.start(Math.random() * 0.5);
    return { pan, level, engineGain, engineFilter, engineOsc1, engineOsc2, engineOsc3, screechGain, screechFilter, rollingGain, rollingFilter };
  }
  private setupEngineSynth() {
    const v = this.makeVoice(); if (!v) return;
    this.voices = [v];
    this.engineGain = v.engineGain; this.engineOsc1 = v.engineOsc1; this.engineOsc2 = v.engineOsc2; this.engineFilter = v.engineFilter;
    this.screechGain = v.screechGain; this.screechFilter = v.screechFilter; this.rollingGain = v.rollingGain; this.rollingFilter = v.rollingFilter;
  }
  private setupScreechSynth() { /* part of each voice since per-kart audio */ }
  /** Couch races: one voice per human, spread left/right like the split screen. */
  public setVoiceCount(count: number) {
    this.voiceLayout.count = Math.max(1, Math.min(4, Math.floor(count) || 1));
    this.applyVoiceLayout();
  }
  private applyVoiceLayout() {
    if (!this.ctx) return;
    const n = this.voiceLayout.count, t = this.ctx.currentTime;
    this.voices.forEach((v, i) => {
      v.pan.pan?.setTargetAtTime(voicePan(i, n), t, 0.05);
      // Four motors at full level turn to mud; keep the sum about one motor and a half.
      v.level.gain.setTargetAtTime(n === 1 ? 1 : 1.5 / Math.sqrt(n * 1.6), t, 0.05);
    });
  }
  private voice(index = 0): KartVoice | null {
    if (!this.ctx) return null;
    while (this.voices.length <= index) { const v = this.makeVoice(); if (!v) return null; this.voices.push(v); this.applyVoiceLayout(); }
    return this.voices[index];
  }

  /**
   * Updates continuous engine pitch and volume based on kart speed and throttle.
   * The pitch climbs through gears so speed reads by ear, not just by eye.
   */
  public updateEngine(speedNormalized: number, throttle: boolean, isBoosted: boolean, voice = 0) {
    const v = this.voice(voice); if (!this.ctx || !v) return;
    const t = this.ctx.currentTime, speed = Math.min(1.5, Math.abs(speedNormalized));
    const gear = gearPosition(speed);
    const frequency = 48 + gear * 40 + speed * 14 + (throttle ? 7 : 0) + (isBoosted ? 12 : 0);
    v.engineOsc1.frequency.setTargetAtTime(frequency, t, .12);
    v.engineOsc2.frequency.setTargetAtTime(frequency * 2.005, t, .15);
    v.engineOsc3.frequency.setTargetAtTime(frequency * 3.01, t, .15);
    v.engineFilter.frequency.setTargetAtTime(320 + speed * 520 + (isBoosted ? 160 : 0), t, .14);
    v.engineGain.gain.setTargetAtTime(speed < .01 && !throttle ? 0 : .014 + speed * .016 + (throttle ? .006 : 0), t, .12);
  }
  public updateRoadSound(speed:number,surface:'road'|'rough'|'air',voice=0){
    const v=this.voice(voice);if(!this.ctx||!v)return;
    const ratio=Math.min(1.5,Math.abs(speed)/43),t=this.ctx.currentTime;
    v.rollingGain.gain.setTargetAtTime(surface==='air'?ratio*.006:ratio*(surface==='rough'?.025:.009),t,.1);
    v.rollingFilter.frequency.setTargetAtTime(surface==='air'?1800:surface==='rough'?550:950,t,.12);
  }
  public playLanding(intensity=1){
    if(!this.ctx||!this.masterGain||this.isMuted)return;
    const c=this.ctx,t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type='sine';
    o.frequency.setValueAtTime(105,t);o.frequency.exponentialRampToValueAtTime(42,t+.18);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.13*Math.min(1,intensity),t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.23);
    o.connect(g).connect(this.effectsGain!);o.start(t);o.stop(t+.25);
  }

  /**
   * Updates tire screech noise based on drift intensity.
   */
  public updateDriftScreech(isDrifting: boolean, driftLevel: number, speed: number, voice = 0) {
    const v = this.voice(voice); if (!this.ctx || !v) return;
    const t = this.ctx.currentTime;
    if (isDrifting && Math.abs(speed) > 5) {
      v.screechGain.gain.setTargetAtTime(0.012 + driftLevel * 0.009, t, 0.05);
      v.screechFilter.frequency.setTargetAtTime(850 + driftLevel * 250, t, 0.05);
    } else {
      v.screechGain.gain.setTargetAtTime(0.0, t, 0.05);
    }
  }

  /** Stops one kart's motor and tyres, or every kart's when no voice is given. */
  public stopEngine(voice?: number) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (const [i, v] of this.voices.entries()) {
      if (voice !== undefined && i !== voice) continue;
      v.engineGain.gain.setTargetAtTime(0.0, t, 0.1);
      v.rollingGain.gain.setTargetAtTime(0, t, .1);
      v.screechGain.gain.setTargetAtTime(0.0, t, 0.1);
    }
  }

  /** Music steps back briefly under a big moment (item hit, final lap, finish). */
  public duckMusic(depth = 0.45, seconds = 0.6) {
    if (!this.ctx || !this.musicGain) return;
    const t = this.ctx.currentTime, low = this.mix.music * (1 - Math.max(0, Math.min(.9, depth)));
    this.musicGain.gain.cancelScheduledValues?.(t);
    this.musicGain.gain.setTargetAtTime(low, t, 0.03);
    this.musicGain.gain.setTargetAtTime(this.mix.music, t + seconds, 0.25);
  }

  /**
   * Countdown tone (3, 2, 1, GO!)
   */
  public playCountdownBeep(isGo: boolean = false, stage = 1) {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    playCountdownCue(this.ctx, this.effectsGain!, isGo, stage);
  }

  /**
   * Boost / Mini-turbo sound: layered sub-punch + jet whoosh + bright turbo chord
   */
  public playBoostSound() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    const c = this.ctx;
    const t = c.currentTime;

    // 1. Punchy sub-bass launch kick
    const sub = c.createOscillator(), subG = c.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(115, t);
    sub.frequency.exponentialRampToValueAtTime(44, t + 0.18);
    subG.gain.setValueAtTime(0.24, t);
    subG.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    sub.connect(subG).connect(this.effectsGain!);
    sub.start(t); sub.stop(t + 0.24);

    // 2. Rising turbine harmonic rush
    const osc = c.createOscillator(), gain = c.createGain(), filter = c.createBiquadFilter();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, t);
    osc.frequency.exponentialRampToValueAtTime(880, t + 0.36);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(950, t);
    filter.frequency.exponentialRampToValueAtTime(3800, t + 0.36);
    gain.gain.setValueAtTime(0.09, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.46);
    osc.connect(filter).connect(gain).connect(this.effectsGain!);
    osc.start(t); osc.stop(t + 0.48);

    // 3. Bright turbo shimmer fifth
    const shimmer = c.createOscillator(), shimG = c.createGain();
    shimmer.type = 'triangle';
    shimmer.frequency.setValueAtTime(440, t);
    shimmer.frequency.exponentialRampToValueAtTime(1320, t + 0.3);
    shimG.gain.setValueAtTime(0.055, t);
    shimG.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
    shimmer.connect(shimG).connect(this.effectsGain!);
    shimmer.start(t); shimmer.stop(t + 0.38);
  }

  /**
   * Collision thud
   */
  public playCollisionSound(intensity: number = 1.0) {
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.exponentialRampToValueAtTime(35, t + 0.18);

    const clampedIntensity = Math.min(Math.max(intensity, 0.2), 1.0);
    gain.gain.setValueAtTime(0.4 * clampedIntensity, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);

    osc.connect(gain);
    gain.connect(this.effectsGain!);

    osc.start(t);
    osc.stop(t + 0.2);
  }

  /**
   * Iconic bright two-tone metallic coin bell chime (B5 -> E6 with bell shimmer)
   */
  public playCoin() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const c = this.ctx, t = c.currentTime;
    [987.77, 1318.51].forEach((f, i) => {
      const start = t + i * 0.068;
      const dur = i === 1 ? 0.28 : 0.11;
      const o1 = c.createOscillator(), g1 = c.createGain();
      o1.type = 'triangle'; o1.frequency.value = f;
      g1.gain.setValueAtTime(0.0001, start);
      g1.gain.exponentialRampToValueAtTime(0.11, start + 0.008);
      g1.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      o1.connect(g1).connect(this.effectsGain!); o1.start(start); o1.stop(start + dur + 0.02);

      const o2 = c.createOscillator(), g2 = c.createGain();
      o2.type = 'sine'; o2.frequency.value = f * 2;
      g2.gain.setValueAtTime(0.0001, start);
      g2.gain.exponentialRampToValueAtTime(0.045, start + 0.006);
      g2.gain.exponentialRampToValueAtTime(0.0001, start + dur * 0.85);
      o2.connect(g2).connect(this.effectsGain!); o2.start(start); o2.stop(start + dur);
    });
  }

  public playLapChime(isFinalLap: boolean = false) {
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    const notes = isFinalLap
      ? [523.25, 659.25, 783.99, 1046.5, 1318.51]
      : [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const t = this.ctx.currentTime + idx * (isFinalLap ? 0.065 : 0.075);
      const len = idx === notes.length - 1 ? 0.55 : 0.24;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = isFinalLap ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = isFinalLap ? 2400 : 3200;

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(isFinalLap ? 0.16 : 0.2, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, t + len);

      osc.connect(filter).connect(gain).connect(this.effectsGain!);
      osc.start(t);
      osc.stop(t + len + 0.04);
    });
  }

  /**
   * Finish Fanfare (8-note retro victory riff)
   */
  public playFinishFanfare() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    const melody = [
      { f: 523.25, d: 0.12 }, // C5
      { f: 659.25, d: 0.12 }, // E5
      { f: 783.99, d: 0.12 }, // G5
      { f: 1046.5, d: 0.25 }, // C6
      { f: 880.00, d: 0.15 }, // A5
      { f: 1046.5, d: 0.45 }, // C6 hold
    ];

    let timeOffset = 0;
    melody.forEach((note) => {
      if (!this.ctx || !this.masterGain) return;
      const t = this.ctx.currentTime + timeOffset;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note.f, t);
      gain.gain.setValueAtTime(0.3, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + note.d);

      osc.connect(gain);
      gain.connect(this.effectsGain!);
      osc.start(t);
      osc.stop(t + note.d + 0.05);

      timeOffset += note.d * 0.9;
    });
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 1.0, this.ctx.currentTime);
    }
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }
}

export const soundEngine = new SoundEngine();
