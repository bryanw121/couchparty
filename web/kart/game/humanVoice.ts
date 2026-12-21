import recordings from './human-voice-assets.json';
import type { DriverCall } from './driverVoice';

const clips = recordings as Record<string, { rate: number; pcm: string }>;
const decoded = new Map<string, Float32Array>();

export function humanVoiceClip(topper: string, call: DriverCall, variant = 0) {
  const female = topper === 'bunny' || topper === 'bow';
  const voice = female ? 'female' : 'male';
  if (call === 'hit') return female ? 'female-war_look_out' : variant % 2 ? 'hurt-03' : 'hurt-01';
  if (call === 'win') return voice + '-you_win';
  if (call === 'finish') return voice + '-congratulations';
  if (call === 'boost' || call === 'item') return voice + '-power_up';
  return voice + '-go';
}

function decode(name: string) {
  let data = decoded.get(name);
  if (data) return data;
  const raw = atob(clips[name].pcm);
  data = new Float32Array(raw.length / 2);
  for (let i = 0; i < data.length; i++) {
    const word = raw.charCodeAt(i * 2) | (raw.charCodeAt(i * 2 + 1) << 8);
    data[i] = (word >= 32768 ? word - 65536 : word) / 32768;
  }
  decoded.set(name, data);
  return data;
}

interface CharacterVoiceProfile {
  f0: number;
  f1: number;
  f2: number;
  vibHz: number;
  vibDepth: number;
  grit: number; // growl / sub-harmonic modulation (Bowser, DK)
  chirp: number; // bright formant chirp (Yoshi, Toad, Peach)
  tempo: number;
}

// Distinct, expressive arcade character vocal profiles inspired by classic kart racers
const PROFILES: Record<string, CharacterVoiceProfile> = {
  cap: { f0: 285, f1: 780, f2: 1450, vibHz: 6.2, vibDepth: 0.025, grit: 0.08, chirp: 0.18, tempo: 1.0 },     // Mario: warm bright heroic tenor
  cat: { f0: 330, f1: 720, f2: 1680, vibHz: 7.4, vibDepth: 0.032, grit: 0.04, chirp: 0.22, tempo: 1.08 },    // Luigi: higher agile energetic tenor
  bunny: { f0: 470, f1: 860, f2: 2250, vibHz: 6.8, vibDepth: 0.028, grit: 0.0, chirp: 0.36, tempo: 0.96 },   // Peach: airy royal soprano shimmer
  bow: { f0: 415, f1: 820, f2: 2050, vibHz: 7.8, vibDepth: 0.022, grit: 0.05, chirp: 0.3, tempo: 1.12 },     // Daisy: punchy upbeat alto-soprano
  crown: { f0: 96, f1: 420, f2: 920, vibHz: 26.0, vibDepth: 0.08, grit: 0.55, chirp: 0.0, tempo: 0.84 },     // Bowser: deep gravelly boss roar
  horns: { f0: 540, f1: 980, f2: 2450, vibHz: 9.5, vibDepth: 0.04, grit: 0.0, chirp: 0.55, tempo: 1.18 },    // Yoshi: bouncy two-tone chirpy dino
  antenna: { f0: 610, f1: 1050, f2: 2650, vibHz: 10.5, vibDepth: 0.035, grit: 0.02, chirp: 0.45, tempo: 1.24 }, // Toad: high excitable falsetto
  bear: { f0: 132, f1: 520, f2: 1080, vibHz: 18.0, vibDepth: 0.055, grit: 0.38, chirp: 0.05, tempo: 0.9 },   // Donkey Kong: booming chesty jungle whoop
  block: { f0: 215, f1: 640, f2: 1320, vibHz: 5.4, vibDepth: 0.018, grit: 0.14, chirp: 0.08, tempo: 0.98 }, // Steve: steady warm blocky adventurer baritone-tenor
};

interface Syllable {
  dur: number;
  gap: number;
  p0: number; // start pitch multiplier
  p1: number; // end pitch multiplier
  v1: number; // F1 scale
  v2: number; // F2 scale
  amp: number;
}

function syllablesFor(call: DriverCall, topper: string): Syllable[] {
  if (topper === 'crown') {
    // Bowser: heavy guttural growl/roar contours
    if (call === 'hit') return [{ dur: 0.28, gap: 0.02, p0: 1.35, p1: 0.72, v1: 0.85, v2: 0.8, amp: 1 }];
    if (call === 'win' || call === 'finish') {
      return [
        { dur: 0.14, gap: 0.04, p0: 0.95, p1: 1.18, v1: 1.0, v2: 1.0, amp: 0.9 },
        { dur: 0.14, gap: 0.04, p0: 1.05, p1: 1.28, v1: 1.05, v2: 1.05, amp: 0.95 },
        { dur: 0.28, gap: 0.02, p0: 1.25, p1: 0.88, v1: 1.15, v2: 0.9, amp: 1.0 },
      ];
    }
    return [
      { dur: 0.11, gap: 0.03, p0: 0.9, p1: 1.25, v1: 0.95, v2: 0.9, amp: 0.9 },
      { dur: 0.22, gap: 0.02, p0: 1.28, p1: 0.92, v1: 1.1, v2: 1.0, amp: 1.0 },
    ];
  }
  if (topper === 'horns') {
    // Yoshi: signature playful bouncy up-down chirp ("Yo-shii!")
    if (call === 'hit') return [{ dur: 0.22, gap: 0.02, p0: 1.45, p1: 0.78, v1: 0.9, v2: 0.85, amp: 1 }];
    if (call === 'win' || call === 'finish') {
      return [
        { dur: 0.09, gap: 0.03, p0: 0.95, p1: 1.48, v1: 1.0, v2: 1.1, amp: 0.95 },
        { dur: 0.12, gap: 0.04, p0: 1.25, p1: 1.65, v1: 1.1, v2: 1.25, amp: 1.0 },
        { dur: 0.18, gap: 0.02, p0: 1.55, p1: 1.18, v1: 0.95, v2: 1.15, amp: 0.95 },
      ];
    }
    return [
      { dur: 0.085, gap: 0.025, p0: 0.92, p1: 1.42, v1: 0.95, v2: 1.05, amp: 0.92 },
      { dur: 0.15, gap: 0.02, p0: 1.52, p1: 1.12, v1: 1.12, v2: 1.22, amp: 1.0 },
    ];
  }
  switch (call) {
    case 'start':
      return [
        { dur: 0.09, gap: 0.03, p0: 0.95, p1: 1.12, v1: 0.95, v2: 1.05, amp: 0.85 },
        { dur: 0.16, gap: 0.02, p0: 1.18, p1: 1.45, v1: 1.15, v2: 1.18, amp: 1.0 },
      ];
    case 'boost':
    case 'trick':
      // Classic rising two-syllable "Wah-hoo!"
      return [
        { dur: 0.085, gap: 0.025, p0: 0.92, p1: 1.25, v1: 1.1, v2: 0.92, amp: 0.9 },
        { dur: 0.2, gap: 0.02, p0: 1.32, p1: 1.68, v1: 0.82, v2: 1.15, amp: 1.0 },
      ];
    case 'hit':
      // Comic startled descending "Whoa-oa!"
      return [
        { dur: 0.11, gap: 0.02, p0: 1.38, p1: 1.05, v1: 1.0, v2: 0.85, amp: 0.95 },
        { dur: 0.2, gap: 0.02, p0: 1.02, p1: 0.64, v1: 0.8, v2: 0.72, amp: 1.0 },
      ];
    case 'item':
    case 'overtake':
      // Crisp upbeat "Ha-ha!" / "Yah!"
      return [
        { dur: 0.08, gap: 0.03, p0: 1.05, p1: 1.32, v1: 1.12, v2: 1.1, amp: 0.9 },
        { dur: 0.13, gap: 0.02, p0: 1.28, p1: 1.52, v1: 1.05, v2: 1.2, amp: 1.0 },
      ];
    case 'finish':
    case 'win':
      // Triumphant three-beat celebration ("Yah-hoo-OO!")
      return [
        { dur: 0.09, gap: 0.03, p0: 1.0, p1: 1.25, v1: 1.1, v2: 1.0, amp: 0.88 },
        { dur: 0.1, gap: 0.03, p0: 1.26, p1: 1.48, v1: 0.95, v2: 1.15, amp: 0.94 },
        { dur: 0.24, gap: 0.02, p0: 1.5, p1: 1.78, v1: 0.85, v2: 1.25, amp: 1.0 },
      ];
  }
}

export function humanVoiceSamples(topper: string, call: DriverCall, rate = 44100, variant = 0) {
  const p = PROFILES[topper] || PROFILES.cap;
  const variantPitch = 1 + ((variant % 3) - 1) * 0.045;
  const variantLen = 1 + ((variant % 3) - 1) * 0.05;
  const syls = syllablesFor(call, topper);

  let totalSamples = 0;
  for (const s of syls) totalSamples += Math.ceil((s.dur + s.gap) * (variantLen / p.tempo) * rate);
  const data = new Float32Array(Math.max(64, totalSamples));

  let offset = 0;
  let phase = 0;
  let f1Phase = 0;
  let f2Phase = 0;
  let chirpPhase = 0;

  for (const s of syls) {
    const durSamples = Math.max(32, Math.floor((s.dur * variantLen / p.tempo) * rate));
    const gapSamples = Math.floor((s.gap / p.tempo) * rate);
    for (let i = 0; i < durSamples && offset + i < data.length; i++) {
      const u = i / durSamples;
      const t = (offset + i) / rate;
      // Smooth pitch glide + character vibrato
      const pitchMul = s.p0 + (s.p1 - s.p0) * (u * u * (3 - 2 * u));
      const vib = 1 + Math.sin(2 * Math.PI * p.vibHz * t) * p.vibDepth * Math.min(1, u * 3);
      const freq = p.f0 * variantPitch * pitchMul * vib;
      phase += (2 * Math.PI * freq) / rate;

      // Glottal-like bright pulse wave (fundamental + 2nd + 3rd harmonics)
      let glottal =
        Math.sin(phase) * 0.6 +
        Math.sin(phase * 2) * 0.35 +
        Math.sin(phase * 3) * 0.2 +
        Math.sin(phase * 4) * 0.1;

      // Formant vocal resonance shaping (F1 & F2 synchronized to glottal envelope)
      const f1 = p.f1 * s.v1;
      const f2 = p.f2 * s.v2;
      f1Phase += (2 * Math.PI * f1) / rate;
      f2Phase += (2 * Math.PI * f2) / rate;
      const pulseEnv = 0.5 + 0.5 * Math.sin(phase);
      const formant = (Math.sin(f1Phase) * 0.55 + Math.sin(f2Phase) * 0.28) * pulseEnv;

      // Optional grit/growl AM for heavy characters (Bowser, DK)
      let sample = glottal * 0.52 + formant * 0.48;
      if (p.grit > 0) {
        const growl = 1 - p.grit * 0.45 * (0.5 + 0.5 * Math.sin(2 * Math.PI * (p.vibHz * 1.15) * t));
        sample = Math.tanh(sample * (1 + p.grit * 1.8)) * growl;
      }
      // Optional sparkling chirp overtone (Yoshi, Peach, Toad)
      if (p.chirp > 0) {
        chirpPhase += (2 * Math.PI * freq * 2.0) / rate;
        sample += Math.sin(chirpPhase) * p.chirp * 0.22 * (1 - u * 0.4);
      }

      // Smooth syllable attack/release envelope
      const attack = Math.min(1, u / 0.12);
      const release = Math.min(1, (1 - u) / 0.22);
      const env = attack * release * s.amp;
      data[offset + i] = sample * env;
    }
    offset += durSamples + gapSamples;
  }

  // Normalize to comfortable audible headroom (< 0.53 peak)
  let peak = 0;
  for (let i = 0; i < data.length; i++) peak = Math.max(peak, Math.abs(data[i]));
  if (peak > 1e-4) {
    const scale = 0.42 / peak;
    for (let i = 0; i < data.length; i++) data[i] *= scale;
  }
  data[0] = data[data.length - 1] = 0;

  if (call === 'finish' || call === 'win') {
    const cheer = humanCheerSamples(rate);
    const pad = Math.floor(rate * 0.1);
    const combined = new Float32Array(data.length + pad + cheer.length);
    combined.set(data);
    combined.set(cheer, data.length + pad);
    combined[0] = combined[combined.length - 1] = 0;
    return combined;
  }
  return data;
}

export function humanCheerSamples(rate = 44100) {
  const source = decode('cheers');
  const ratio = clips.cheers.rate / rate;
  const data = new Float32Array(Math.ceil(source.length / ratio));
  for (let i = 0; i < data.length; i++) {
    const at = i * ratio;
    const left = Math.floor(at);
    const mix = at - left;
    data[i] = ((source[left] || 0) * (1 - mix) + (source[left + 1] || 0) * mix) * 0.34;
  }
  data[0] = data[data.length - 1] = 0;
  return data;
}
