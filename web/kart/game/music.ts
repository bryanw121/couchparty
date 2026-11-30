import { instrumentSamples, Instrument } from './instruments';
import { soundEngine } from './audio';

// Original upbeat Mario-Kart-inspired course soundtracks, synthesized live with Web Audio.
// Each song has an 8-bar verse and an 8-bar soaring chorus with brass/harmony stabs,
// funky walking/slap basslines, syncopated melodies, and dynamic drums + crash cymbals.
// Melodies are 16th-note steps: '.' rest, '-' hold, 1-7 scale degree, a-g an octave up.
// Bass patterns: R root, 3 third, 5 fifth, 7 seventh, 8 octave, '.' rest.
// Drums: k kick, s snare, g ghost snare, h closed hat, o open hat, c crash.

interface Section {
  chords: number[];
  lead: string;
  harmony?: string; // optional counter-melody / harmony voice
  stabs?: string; // 'x' triggers punchy brass/piano chord stab
  drums: string[];
  bass: string;
  leadOct: number;
  arp: boolean;
  pad: boolean;
}

interface Song {
  bpm: number;
  root: number;
  scale: number[];
  swing?: number;
  lead: OscillatorType;
  accentInst: Instrument; // secondary stab/counter-melody instrument
  verse: Section;
  chorus: Section;
}

const MAJOR = [0, 2, 4, 5, 7, 9, 11];
const MINOR = [0, 2, 3, 5, 7, 8, 10];
const MIXO = [0, 2, 4, 5, 7, 9, 10];

const D_CIRCUIT = ['c.h.s.h.k.k.s.ho', 'k.h.s.hgk.k.s.h.', 'k.h.s.h.k.hks.ho', 'k.h.s.hgk.s.kss.'];
const D_BEACH = ['c..h.hs..h.hk.ho', 'k..h.hs..h.hk.hh', 'k..h.hs..hkhs.ho', 'k..h.hs..ks.kso.'];
const D_SNOW = ['c.h.s.h.k.h.s.ho', 'k.h.s.h.k.k.s.h.', 'k.h.s.h.k.hks.ho', 'k.hks.hgk.s.shs.'];
const D_SYNTH = ['c.h.k.h.s.h.k.ho', 'k.h.k.h.s.h.k.h.', 'k.hsk.h.s.h.k.ho', 'k.hsk.h.s.kss.ho'];

const SONGS: Record<string, Song> = {
  // Mushroom Village: Bright, joyful big-band jazz-fusion circuit theme (C major, 146 BPM)
  meadow: {
    bpm: 146,
    root: 60,
    scale: MAJOR,
    lead: 'square',
    accentInst: 'brass',
    verse: {
      chords: [1, 5, 6, 3, 4, 1, 2, 5],
      leadOct: 1,
      arp: true,
      pad: true,
      stabs: 'x.....x...x.....',
      bass: 'R.8.R.5.R.3.5.8.',
      lead: '5-6-a--5-3-5-6--a-b-c--a-6-5----4-5-6--5-3-1-2--3-5-6-5-3-2-1---',
      drums: D_CIRCUIT,
    },
    chorus: {
      chords: [4, 5, 3, 6, 2, 5, 1, 5],
      leadOct: 1,
      arp: true,
      pad: true,
      stabs: 'x..x..x...x..x..',
      bass: 'R.8.5.8.R.3.5.7.',
      lead: 'a---c-b-a-6-5-6-b---a-6-5-3-5---c---b-a-6-5-6-a-c---d-c-b-a-5---',
      harmony: '6---a-6-5-4-3-4-6---5-4-3-1-3---a---6-5-4-3-4-6-a---b-a-6-5-3---',
      drums: D_CIRCUIT,
    },
  },

  // Sunshine Harbor: Upbeat tropical coastal groove with steel-marimba & sunny brass (D mixolydian, 128 BPM)
  sunset: {
    bpm: 128,
    root: 62,
    scale: MIXO,
    swing: 0.14,
    lead: 'triangle',
    accentInst: 'brass',
    verse: {
      chords: [1, 7, 4, 1, 1, 7, 4, 5],
      leadOct: 1,
      arp: true,
      pad: true,
      stabs: '..x...x.....x...',
      bass: 'R..R..5.R..8.53.',
      lead: '5-3-1--2-3-5-6--5-4-3--2-1-2----5-6-a--b-a-6-5--3-5-6-5-3-2-1---',
      drums: D_BEACH,
    },
    chorus: {
      chords: [4, 1, 7, 5, 4, 1, 2, 5],
      leadOct: 1,
      arp: true,
      pad: true,
      stabs: 'x..x....x..x..x.',
      bass: 'R..8..5.R..5.85.',
      lead: 'a--b--a-6-5-6---c--b--a-6-5-----a--b--c-b-a-6-5-a---b-a-6-5-a---',
      harmony: '6--7--6-4-3-4---a--7--6-4-3-----6--7--a-7-6-4-3-6---7-6-4-3-6---',
      drums: D_BEACH,
    },
  },

  // Snowbell Village: Sparkling winter bell-marimba & sleigh-ride bounce (A minor -> C major lift, 152 BPM)
  frosty: {
    bpm: 152,
    root: 57,
    scale: MINOR,
    lead: 'triangle',
    accentInst: 'piano',
    verse: {
      chords: [1, 6, 4, 5, 1, 6, 3, 7],
      leadOct: 1,
      arp: true,
      pad: true,
      stabs: 'x.......x...x...',
      bass: 'R.8.R.5.R.8.5.3.',
      lead: '1-3-5-a-6-5-3-5-6-a-c-a-5-a-c-b-4-6-a-6-3-5-a-5-7-5-4-3-5-------',
      drums: D_SNOW,
    },
    chorus: {
      chords: [6, 7, 3, 5, 4, 6, 7, 5],
      leadOct: 1,
      arp: true,
      pad: true,
      stabs: 'x...x...x..x..x.',
      bass: 'R.8.5.8.R.8.7.5.',
      lead: 'c---b-a-5---a-c-b---a-6-5---3-5-a---c-b-a-6-5-4-5---7-a-b---c---',
      harmony: 'a---7-6-3---6-a-7---6-4-3---1-3-6---a-7-6-4-3-2-3---5-6-7---a---',
      drums: D_SNOW,
    },
  },

  // Rainbow Metro: High-energy electric highway synth-brass anthem (E minor, 134 BPM)
  neon: {
    bpm: 134,
    root: 52,
    scale: MINOR,
    lead: 'sawtooth',
    accentInst: 'piano',
    verse: {
      chords: [1, 6, 3, 7, 4, 1, 6, 5],
      leadOct: 1,
      arp: true,
      pad: true,
      stabs: 'x..x..x...x.....',
      bass: 'R.RR.8R.5.RR.87.',
      lead: '1---3-5-a---7-5-6---5-3-5-------4---6-a-7---5-3-1---3-5-7-------',
      drums: D_SYNTH,
    },
    chorus: {
      chords: [6, 7, 1, 3, 4, 6, 7, 5],
      leadOct: 1,
      arp: true,
      pad: true,
      stabs: 'x..x..x.x..x..x.',
      bass: 'R.8R.8R.5.8R.87.',
      lead: 'a---b-c-e---c-b-a---7-5-a-------c---d-e-d---c-b-a---b-c-b-------',
      harmony: '6---7-a-c---a-7-6---5-3-6-------a---b-c-b---a-7-6---7-a-7-------',
      drums: D_SYNTH,
    },
  },
};

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

export class CourseMusic {
  private paused = false;
  setPaused(value: boolean) {
    this.paused = value;
    if (this.ctx && this.bus) {
      this.bus.gain.setTargetAtTime(value ? 0 : 0.56, this.ctx.currentTime, 0.08);
      if (!value) this.nextAt = this.ctx.currentTime + 0.05;
    }
  }
  private song: Song;
  private ctx: AudioContext | null = null;
  private bus: GainNode | null = null;
  private fxSend: GainNode | null = null;
  private timer: any = null;
  private step = 0; // 0..255: 16 bars of 16ths (8 verse, 8 chorus)
  private nextAt = 0;
  private tempo = 1;
  private noise: AudioBuffer | null = null;

  private buffers = new Map<string, AudioBuffer>();
  private instrument: Instrument;
  constructor(course: string) {
    this.song = SONGS[course] || SONGS.meadow;
    this.instrument = course === 'sunset' ? 'marimba' : course === 'neon' ? 'brass' : course === 'frosty' ? 'marimba' : 'piano';
  }

  start() {
    const o = soundEngine.musicOutput();
    if (!o || this.timer) return;
    const c = (this.ctx = o.ctx);
    this.bus = c.createGain();
    this.bus.gain.value = 0.56;
    this.bus.connect(o.out);
    // Warm room reverb + dotted-eighth studio delay send
    this.fxSend = c.createGain();
    this.fxSend.gain.value = 0.3;
    const delay = c.createDelay(1);
    delay.delayTime.value = (60 / this.song.bpm) * 0.75;
    const fb = c.createGain();
    fb.gain.value = 0.24;
    const tone = c.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 2800;
    this.fxSend.connect(delay);
    delay.connect(tone);
    tone.connect(fb);
    fb.connect(delay);
    tone.connect(this.bus);
    const verb = c.createConvolver();
    const len = Math.floor(c.sampleRate * 1.1);
    const ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8);
    }
    verb.buffer = ir;
    const verbGain = c.createGain();
    verbGain.gain.value = 0.42;
    this.fxSend.connect(verb);
    verb.connect(verbGain);
    verbGain.connect(this.bus);
    const n = c.createBuffer(1, Math.floor(c.sampleRate * 0.45), c.sampleRate);
    const nd = n.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    this.noise = n;
    this.nextAt = c.currentTime + 0.1;
    this.timer = setInterval(() => this.pump(), 25);
  }

  // Final lap: triumphant brass fanfare, then jump straight into the chorus at 1.15x speed
  finalLap() {
    if (!this.ctx || !this.bus) return;
    const t = this.ctx.currentTime + 0.05;
    [0, 4, 7, 12, 16, 19].forEach((s, i) => {
      this.sample('brass', hz(this.song.root + 12 + s), t + i * 0.068, i === 5 ? 0.32 : 0.14, 0.16, true);
    });
    this.tempo = 1.15;
    this.step = 128;
  }

  stop() {
    clearInterval(this.timer);
    this.timer = null;
    if (this.bus && this.ctx) {
      const b = this.bus;
      b.gain.setTargetAtTime(0, this.ctx.currentTime, 0.25);
      setTimeout(() => b.disconnect(), 1500);
    }
    this.bus = null;
  }

  private pump() {
    if (!this.ctx || this.paused) return;
    const stepDur = 60 / (this.song.bpm * this.tempo) / 4;
    while (this.nextAt < this.ctx.currentTime + 0.15) {
      const sw = this.song.swing && this.step % 2 ? stepDur * this.song.swing : 0;
      this.playStep(this.step, this.nextAt + sw, stepDur);
      this.nextAt += stepDur;
      this.step = (this.step + 1) % 256;
    }
  }

  private deg(d: number, octave = 0) {
    const sc = this.song.scale;
    const i = d - 1;
    return this.song.root + sc[((i % 7) + 7) % 7] + 12 * (Math.floor(i / 7) + octave);
  }

  private playStep(step: number, t: number, dur: number) {
    const chorus = step >= 128;
    const sec = chorus ? this.song.chorus : this.song.verse;
    const local = step % 128;
    const bar = Math.floor(local / 16);
    const inBar = local % 16;
    const r = sec.chords[bar % sec.chords.length];
    const chord = [this.deg(r), this.deg(r + 2), this.deg(r + 4)];

    // Drums: 4-bar phrase with crash on bar 1 and drum fill on bar 4
    const pat = sec.drums[bar % sec.drums.length];
    const d = pat[inBar];
    if (d === 'c') { this.kick(t); this.hat(t, true); }
    if (d === 'k') this.kick(t);
    if (d === 's') this.snare(t);
    if (d === 'g') this.snare(t, 0.45);
    if (d === 'h') this.hat(t, false);
    if (d === 'o') this.hat(t, true);
    if (chorus && inBar % 4 === 2 && d !== 's' && d !== 'c') this.hat(t, false);

    // Funky bassline (root, 3rd, 5th, 7th, octave)
    const b = sec.bass[inBar];
    if (b && b !== '.') {
      const interval = b === '3' ? 4 : b === '5' ? 7 : b === '7' ? 10 : b === '8' ? 12 : 0;
      this.bassNote(hz(chord[0] - 24 + interval), t, dur * 1.55);
    }

    // Lush strings pad at top of each bar
    if (sec.pad && inBar === 0) {
      chord.forEach((m) => this.pad(hz(m), t, dur * 16));
    }

    // Punchy syncopated chord stabs (big-band / fusion energy)
    if (sec.stabs && sec.stabs[inBar] === 'x') {
      const stabVol = chorus ? 0.085 : 0.055;
      chord.forEach((m, idx) => {
        this.sample(this.song.accentInst, hz(m + (idx === 0 ? 12 : 0)), t, dur * 1.4, stabVol, true);
      });
    }

    // Sparkling 8th-note arpeggio
    if (sec.arp && inBar % 2 === 0) {
      this.voice(hz(chord[(inBar / 2) % 3] + 12), t, dur * 1.15, 'square', chorus ? 0.045 : 0.032, false);
    }

    // Primary melody lead
    const ch = sec.lead[local % 64];
    if (ch && ch !== '.' && ch !== '-') {
      let len = 1;
      while (sec.lead[(local + len) % 64] === '-' && len < 16) len++;
      const up = ch >= 'a' && ch <= 'g';
      const dd = up ? ch.charCodeAt(0) - 96 : Number(ch);
      this.lead(hz(this.deg(dd, sec.leadOct + (up ? 1 : 0))), t, dur * len * 0.95, chorus);
    }

    // Chorus harmony / counter-melody layer
    if (chorus && sec.harmony) {
      const hch = sec.harmony[local % 64];
      if (hch && hch !== '.' && hch !== '-') {
        let hlen = 1;
        while (sec.harmony[(local + hlen) % 64] === '-' && hlen < 16) hlen++;
        const hup = hch >= 'a' && hch <= 'g';
        const hdd = hup ? hch.charCodeAt(0) - 96 : Number(hch);
        this.sample(this.song.accentInst, hz(this.deg(hdd, sec.leadOct + (hup ? 1 : 0))), t, dur * hlen * 0.9, 0.11, true);
      }
    }
  }

  private env(g: GainNode, t: number, a: number, peak: number, len: number) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(a + 0.02, len));
  }

  private sample(kind: Instrument, f: number, t: number, len: number, volume: number, fx = true) {
    const c = this.ctx!;
    const key = kind + ':' + f.toFixed(2) + ':' + len.toFixed(3);
    if (!this.buffers.has(key)) {
      const samples = instrumentSamples(kind, f, len, c.sampleRate);
      const buffer = c.createBuffer(1, samples.length, c.sampleRate);
      buffer.copyToChannel(samples, 0);
      if (this.buffers.size >= 160) this.buffers.delete(this.buffers.keys().next().value!);
      this.buffers.set(key, buffer);
    }
    const source = c.createBufferSource();
    const gain = c.createGain();
    source.buffer = this.buffers.get(key)!;
    gain.gain.value = volume;
    source.connect(gain);
    gain.connect(this.bus!);
    if (fx) gain.connect(this.fxSend!);
    source.onended = () => {
      source.disconnect();
      gain.disconnect();
    };
    source.start(t);
  }

  private voice(f: number, t: number, len: number, _wave: OscillatorType, vol: number, fx: boolean) {
    this.sample('marimba', f, t, len, vol, fx);
  }
  private lead(f: number, t: number, len: number, bright: boolean) {
    this.sample(this.instrument, f, t, len, bright ? 0.22 : 0.18);
  }
  private bassNote(f: number, t: number, len: number) {
    this.sample('bass', f, t, len, 0.27, false);
  }
  private pad(f: number, t: number, len: number) {
    this.sample('strings', f, t, len, 0.042);
  }

  private kick(t: number) {
    const c = this.ctx!;
    const o = c.createOscillator();
    const g = c.createGain();
    o.frequency.setValueAtTime(165, t);
    o.frequency.exponentialRampToValueAtTime(44, t + 0.12);
    this.env(g, t, 0.002, 0.72, 0.21);
    o.connect(g).connect(this.bus!);
    o.start(t);
    o.stop(t + 0.24);
    this.noiseHit(t, 0.014, 0.14, 3200, 'highpass');
  }

  private noiseHit(t: number, len: number, vol: number, freq: number, type: BiquadFilterType, fx = false) {
    const c = this.ctx!;
    const s = c.createBufferSource();
    const f = c.createBiquadFilter();
    const g = c.createGain();
    s.buffer = this.noise;
    f.type = type;
    f.frequency.value = freq;
    this.env(g, t, 0.002, vol, len);
    s.connect(f).connect(g);
    g.connect(this.bus!);
    if (fx) g.connect(this.fxSend!);
    s.start(t);
    s.stop(t + len + 0.02);
  }

  private snare(t: number, scale = 1) {
    this.noiseHit(t, 0.17, 0.3 * scale, 1850, 'bandpass', true);
    const c = this.ctx!;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(235, t);
    o.frequency.exponentialRampToValueAtTime(145, t + 0.075);
    this.env(g, t, 0.002, 0.19 * scale, 0.095);
    o.connect(g).connect(this.bus!);
    o.start(t);
    o.stop(t + 0.11);
  }

  private hat(t: number, open: boolean) {
    this.noiseHit(t, open ? 0.26 : 0.042, open ? 0.095 : 0.06, 8200, 'highpass');
  }
}

export function preloadCourseTrack(_course: string) {
  /* Instrument buffers are synthesized cleanly in-memory with zero network latency. */
}

export class TrackMusic {
  private synth: CourseMusic;
  constructor(course: string) {
    this.synth = new CourseMusic(course);
  }
  start() {
    this.synth.start();
  }
  finalLap() {
    this.synth.finalLap();
  }
  stop() {
    this.synth.stop();
  }
  setPaused(value: boolean) {
    this.synth.setPaused(value);
  }
}
