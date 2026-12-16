// Renders 5 humanized 44.1 kHz stereo studio MP3 music stems for Lumen & Tide:
// - music_ch1.mp3     ("Golden Harbor" — fingerpicked acoustic guitar, felt piano, breathy wooden flute, chamber strings)
// - music_synergy.mp3 ("Starlight Tether" — 1:1 phase-locked 16-bar harmonic celesta, harp & violin descant for Ch. 1)
// - music_surf.mp3    ("Riding the Maelstrom" — high-energy Celtic guitar, soaring flute/violin & ocean percussion for Wave-Run)
// - music_ch2.mp3     ("The Crystal Spiral" — intimate felt piano, solo cello, cascading harp & alto flute nocturne)
// - music_ch3.mp3     ("Storm of Tempest-9" — spiccato cellos, French horns, clockwork percussion & orchestral timpani)
// Features humanized chord strumming, micro-rubato timing, breath/bow expression envelopes,
// damped Freeverb stereo hall diffusion (circular seamless loop), and warm analog tape saturation.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Mp3Encoder } from '@breezystack/lamejs';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const outDir = path.join(rootDir, 'public', 'coop-audio');
fs.mkdirSync(outDir, { recursive: true });

const SR = 44100;
const hz = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

function makeRng(seed = 7331) {
  let s = seed >>> 0;
  return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return (s / 4294967296) * 2 - 1; };
}

// 1. Upgraded Karplus-Strong acoustic guitar / Celtic harp with pick-position comb & spruce soundboard warmth
function karplusString(freq, dur, brightness = 0.56, seed = 101) {
  const n = Math.ceil((dur + 0.38) * SR);
  const out = new Float32Array(n);
  const period = Math.max(5, Math.round(SR / freq));
  const raw = new Float32Array(period);
  const buf = new Float32Array(period);
  const rng = makeRng(seed + Math.round(freq * 13));
  let lp = 0;
  for (let i = 0; i < period; i++) {
    lp = lp * (1 - brightness) + rng() * brightness;
    raw[i] = lp;
  }
  const pickOff = Math.max(1, Math.round(period * 0.19));
  for (let i = 0; i < period; i++) {
    buf[i] = (raw[i] - raw[(i + pickOff) % period] * 0.65) * 0.72 + Math.sin((2 * Math.PI * i) / period) * 0.24;
  }
  const damp = Math.min(0.9988, 0.9935 + Math.min(0.005, freq / 110000));
  let ptr = 0, bodyLp = 0;
  for (let i = 0; i < n; i++) {
    const cur = buf[ptr];
    const next = buf[(ptr + 1) % period];
    const next2 = buf[(ptr + 2) % period];
    buf[ptr] = (cur * 0.52 + next * 0.38 + next2 * 0.10) * damp;
    ptr = (ptr + 1) % period;
    const t = i / SR;
    const thump = (Math.sin(2 * Math.PI * 112 * t) * 0.08 + Math.sin(2 * Math.PI * freq * t) * 0.18) * Math.exp(-t * 9.5);
    const rel = t > dur ? Math.max(0, 1 - (t - dur) / 0.38) : 1;
    bodyLp = bodyLp * 0.22 + (cur + thump) * 0.78;
    out[i] = bodyLp * rel;
  }
  return out;
}

// 2. Expressive acoustic & orchestral instruments with breath, bow swell, and natural harmonic decay
function synthVoice(kind, freq, dur, seed = 41) {
  const tail = (kind === 'strings' || kind === 'cello' || kind === 'flute') ? 0.34 : 0.22;
  const total = Math.ceil((dur + tail) * SR);
  const out = new Float32Array(total);
  const nyq = SR * 0.44;
  const rng = makeRng(seed + Math.round(freq * 7));
  let airLp = 0, ph1 = 0, ph2 = 0, ph3 = 0;

  for (let i = 0; i < total; i++) {
    const t = i / SR;
    const u = Math.min(1, t / Math.max(0.08, dur));
    const rel = t > dur ? Math.max(0, 1 - (t - dur) / tail) : 1;
    let v = 0;

    if (kind === 'flute') {
      // Breathy wooden concert flute: soft chiff, delayed human vibrato, arched breath swell
      const vibDepth = 0.0048 * Math.min(1, Math.max(0, (t - 0.14) * 3.5));
      const vib = 1 + Math.sin(2 * Math.PI * 5.05 * t) * vibDepth;
      ph1 += (2 * Math.PI * freq * vib) / SR;
      const att = 1 - Math.exp(-t / 0.038);
      const swell = Math.pow(Math.sin(Math.PI * Math.min(0.96, u * 0.88 + 0.06)), 0.32);
      const w = rng();
      airLp = airLp * 0.84 + w * 0.16;
      const chiff = airLp * (0.14 * Math.exp(-t * 16) + 0.038);
      v = (Math.sin(ph1) * 0.78 + (freq * 2 < nyq ? Math.sin(ph1 * 2) * 0.21 : 0) + (freq * 3 < nyq ? Math.sin(ph1 * 3) * 0.06 : 0) + chiff) * att * swell * 0.85;
    } else if (kind === 'piano') {
      // Warm Studio Felt Piano: soft felt hammer thud + 3 unison strings with stretched inharmonicity
      const att = 1 - Math.exp(-t / 0.0045);
      ph1 += (2 * Math.PI * freq * 0.9993) / SR;
      ph2 += (2 * Math.PI * freq) / SR;
      ph3 += (2 * Math.PI * freq * 1.0008) / SR;
      const unison = (Math.sin(ph1) + Math.sin(ph2) + Math.sin(ph3)) * 0.34;
      const h2 = freq * 2.001 < nyq ? Math.sin(ph2 * 2.001) * 0.26 * Math.exp(-t * 4.5) : 0;
      const h3 = freq * 3.004 < nyq ? Math.sin(ph2 * 3.004) * 0.11 * Math.exp(-t * 7.5) : 0;
      const h4 = freq * 4.01 < nyq ? Math.sin(ph2 * 4.01) * 0.045 * Math.exp(-t * 12) : 0;
      const felt = (rng() * 0.05 + Math.sin(2 * Math.PI * 155 * t) * 0.07) * Math.exp(-t * 55);
      v = (unison + h2 + h3 + h4 + felt) * att * Math.exp((-t * 1.85) / Math.max(0.28, dur * 0.85));
    } else if (kind === 'marimba') {
      const att = 1 - Math.exp(-t / 0.003);
      const p = 2 * Math.PI * freq * t;
      const h2 = freq * 2 < nyq ? 0.16 * Math.sin(p * 2) * Math.exp(-t * 11) : 0;
      const h4 = freq * 3.98 < nyq ? 0.28 * Math.sin(p * 3.98) * Math.exp(-t * 18) : 0;
      v = (Math.sin(p) + h2 + h4) * att * Math.exp((-t * 3.0) / Math.max(0.2, dur));
    } else if (kind === 'celesta') {
      const att = 1 - Math.exp(-t / 0.0028);
      const p = 2 * Math.PI * freq * t;
      const bell = Math.sin(p * 3.0) * 0.22 * Math.exp(-t * 9);
      const h2 = freq * 2 < nyq ? 0.24 * Math.sin(p * 2.001) * Math.exp(-t * 4.8) : 0;
      v = (Math.sin(p + bell) * 0.82 + h2) * att * Math.exp((-t * 1.9) / Math.max(0.25, dur));
    } else if (kind === 'cello' || kind === 'strings') {
      // Bowed chamber ensemble with expressive phrase-arch bow swell & warm rosin body
      const isCello = kind === 'cello';
      const att = 1 - Math.exp(-t / (isCello ? 0.13 : 0.24));
      const swell = 0.58 + 0.42 * Math.sin(Math.PI * Math.min(1, u * 0.92 + 0.04));
      const vib = 1 + Math.sin(2 * Math.PI * (isCello ? 4.8 : 5.15) * t) * 0.0042 * Math.min(1, t * 2.4);
      ph1 += (2 * Math.PI * freq * vib * 0.9968) / SR;
      ph2 += (2 * Math.PI * freq * vib) / SR;
      ph3 += (2 * Math.PI * freq * vib * 1.0033) / SR;
      v = 0.34 * (Math.sin(ph1) + Math.sin(ph2) + Math.sin(ph3));
      if (freq * 2 < nyq) v += (isCello ? 0.24 : 0.17) * Math.sin(ph2 * 2);
      if (freq * 3 < nyq) v += (isCello ? 0.13 : 0.08) * Math.sin(ph2 * 3);
      if (freq * 4 < nyq) v += 0.035 * Math.sin(ph1 * 4);
      airLp = airLp * 0.9 + rng() * 0.1;
      v = (v + airLp * 0.015) * att * swell * 0.72;
    } else if (kind === 'brass') {
      // Warm French horn section with smooth bell filter bloom
      const att = 1 - Math.exp(-t / 0.045);
      const bloom = 0.28 + 0.72 * Math.sin(Math.PI * Math.min(0.95, u * 0.85 + 0.08));
      const vib = 1 + Math.sin(2 * Math.PI * 4.9 * t) * 0.0032 * Math.min(1, t * 2.5);
      ph1 += (2 * Math.PI * freq * vib) / SR;
      ph2 += (2 * Math.PI * freq * vib * 1.0026) / SR;
      for (let k = 1; k <= 6; k++) {
        if (freq * k >= nyq) break;
        const w = k === 1 ? 0.82 : (bloom * 0.68) / Math.pow(k, 1.35);
        v += w * (Math.sin(ph1 * k) * 0.6 + Math.sin(ph2 * k) * 0.4);
      }
      v *= att * 0.44;
    } else if (kind === 'bass') {
      // Acoustic upright double-bass pizzicato: warm woody thump + finger decay
      const att = 1 - Math.exp(-t / 0.007);
      const p = 2 * Math.PI * freq * t;
      const pl = Math.exp(-t * 10);
      v = (0.88 * Math.sin(p) + 0.28 * (0.3 + pl) * Math.sin(p * 2) + 0.10 * pl * Math.sin(p * 3)) * att * Math.exp((-t * 1.65) / Math.max(0.24, dur));
    }
    out[i] = v * rel;
  }
  return out;
}

function makePerc(kind, rng) {
  const dur = kind === 'timpani' ? 0.48 : kind === 'cajon' ? 0.20 : kind === 'brush' ? 0.16 : 0.075;
  const out = new Float32Array(Math.ceil(dur * SR));
  let ph = 0, lp = 0, prev = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, w = rng(), hi = w - prev; prev = w;
    lp = lp * 0.78 + w * 0.22;
    const att = Math.min(1, t / 0.003);
    if (kind === 'timpani') {
      ph += (2 * Math.PI * (56 + 64 * Math.exp(-t * 16))) / SR;
      out[i] = att * (Math.sin(ph) * 0.86 + Math.sin(ph * 1.51) * 0.20 * Math.exp(-t * 14) + lp * 0.16 * Math.exp(-t * 35)) * Math.exp(-t * 6.8);
    } else if (kind === 'cajon') {
      ph += (2 * Math.PI * (68 + 75 * Math.exp(-t * 28))) / SR;
      out[i] = att * (Math.sin(ph) * 0.82 + lp * 0.22 * Math.exp(-t * 45)) * Math.exp(-t * 14);
    } else if (kind === 'brush') {
      // Soft wire-brush snare / cajón slap
      ph += (2 * Math.PI * 195) / SR;
      out[i] = (1 - Math.exp(-t / 0.008)) * (Math.sin(ph) * 0.22 * Math.exp(-t * 32) + (hi * 0.32 + lp * 0.25) * Math.exp(-t * 22));
    } else {
      // Organic seed shaker
      const env = Math.sin(Math.PI * Math.min(1, t / 0.055));
      out[i] = env * hi * 0.30 * Math.exp(-t * 45);
    }
  }
  return out;
}

function createTrack(bpm, bars, seed = 91827) {
  const beat = 60 / bpm;
  const length = Math.round(bars * 4 * beat * SR);
  const left = new Float32Array(length);
  const right = new Float32Array(length);
  const cache = new Map();
  const rng = makeRng(seed);

  function mix(pcm, timeSec, vol, pan = 0) {
    const jitter = (rng() * 0.006); // ±6ms organic human micro-timing!
    const at = ((Math.round((timeSec + jitter) * SR) % length) + length) % length;
    const vJit = vol * (0.94 + (rng() + 1) * 0.06);
    const l = Math.sqrt((1 - pan) * 0.5) * vJit;
    const r = Math.sqrt((1 + pan) * 0.5) * vJit;
    for (let i = 0; i < pcm.length; i++) {
      const ix = (at + i) % length;
      left[ix] += pcm[i] * l;
      right[ix] += pcm[i] * r;
    }
  }

  function play(kind, midi, timeSec, durSec, vol, pan = 0) {
    const key = `${kind}:${midi}:${durSec.toFixed(2)}`;
    if (!cache.has(key)) {
      cache.set(key, kind === 'guitar' ? karplusString(hz(midi), durSec, 0.52, midi * 17)
        : kind === 'harp' ? karplusString(hz(midi), durSec, 0.74, midi * 31)
        : synthVoice(kind, hz(midi), durSec, midi * 23));
    }
    mix(cache.get(key), timeSec, vol, pan);
  }

  // Humanized rolled chord strum (arpeggiates upward across 22-32ms per string!)
  function strum(kind, notes, timeSec, durSec, vol, spreadSec = 0.026, pan = 0) {
    for (let i = 0; i < notes.length; i++) {
      const taper = 1 - i * 0.05;
      play(kind, notes[i], timeSec + i * spreadSec, durSec, vol * taper, pan + (i - 1.5) * 0.06);
    }
  }

  function hit(kind, timeSec, vol, pan = 0) {
    const key = `perc:${kind}`;
    if (!cache.has(key)) cache.set(key, makePerc(kind, rng));
    mix(cache.get(key), timeSec, vol, pan);
  }

  // Circular Damped Freeverb-style Stereo Concert Hall Diffuser + Warm Tape Saturation
  function finalize(reverbMix = 0.28, targetRms = 0.145) {
    const wetL = new Float32Array(length);
    const wetR = new Float32Array(length);
    const combs = [
      [Math.round(0.0297 * SR), 0.74, 0.36],
      [Math.round(0.0371 * SR), 0.71, 0.38],
      [Math.round(0.0411 * SR), 0.69, 0.40],
      [Math.round(0.0437 * SR), 0.67, 0.42],
    ];
    for (let cIdx = 0; cIdx < combs.length; cIdx++) {
      const [del, fb, damp] = combs[cIdx];
      const delR = del + 23;
      const bufL = new Float32Array(del), bufR = new Float32Array(delR);
      let pL = 0, pR = 0, lpL = 0, lpR = 0;
      // 2 passes (warm-up pass + render pass) so circular reverb tail wraps seamlessly across bar 1!
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < length; i++) {
          const outL = bufL[pL], outR = bufR[pR];
          lpL = outL * (1 - damp) + lpL * damp;
          lpR = outR * (1 - damp) + lpR * damp;
          bufL[pL] = (left[i] * 0.7 + right[i] * 0.3) + lpL * fb;
          bufR[pR] = (right[i] * 0.7 + left[i] * 0.3) + lpR * fb;
          pL = (pL + 1) % del;
          pR = (pR + 1) % delR;
          if (pass === 1) {
            wetL[i] += outL * 0.25;
            wetR[i] += outR * 0.25;
          }
        }
      }
    }
    // Series allpass diffusion for silky non-metallic room tail
    for (const apMs of [0.0051, 0.0127]) {
      const dL = Math.round(apMs * SR), dR = dL + 11;
      const bL = new Float32Array(dL), bR = new Float32Array(dR);
      let pL = 0, pR = 0;
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < length; i++) {
          const inL = wetL[i], inR = wetR[i];
          const dl = bL[pL], dr = bR[pR];
          bL[pL] = inL + dl * 0.5;
          bR[pR] = inR + dr * 0.5;
          pL = (pL + 1) % dL; pR = (pR + 1) % dR;
          if (pass === 1) {
            wetL[i] = dl - inL * 0.5;
            wetR[i] = dr - inR * 0.5;
          }
        }
      }
    }
    let peak = 0, sum = 0;
    for (let i = 0; i < length; i++) {
      left[i] = left[i] * (1 - reverbMix * 0.22) + wetL[i] * reverbMix;
      right[i] = right[i] * (1 - reverbMix * 0.22) + wetR[i] * reverbMix;
      sum += left[i] * left[i] + right[i] * right[i];
    }
    const rms = Math.sqrt(sum / (length * 2)) || 1;
    const preGain = targetRms / rms;
    for (let i = 0; i < length; i++) {
      // Gentle analog tape soft-knee warmth
      left[i] = Math.tanh(left[i] * preGain * 1.08) * 0.88;
      right[i] = Math.tanh(right[i] * preGain * 1.08) * 0.88;
      peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
    }
    if (peak > 0.89) {
      const k = 0.89 / peak;
      for (let i = 0; i < length; i++) { left[i] *= k; right[i] *= k; }
    }
    return { left, right, seconds: length / SR };
  }
  return { beat, play, strum, hit, finalize };
}

function saveMp3(filename, { left, right }, kbps = 160) {
  const enc = new Mp3Encoder(2, SR, kbps);
  const parts = [];
  for (let i = 0; i < left.length; i += 1152) {
    const cnt = Math.min(1152, left.length - i);
    const l = new Int16Array(cnt), r = new Int16Array(cnt);
    for (let j = 0; j < cnt; j++) {
      l[j] = Math.max(-32767, Math.min(32767, Math.round(left[i + j] * 32767)));
      r[j] = Math.max(-32767, Math.min(32767, Math.round(right[i + j] * 32767)));
    }
    const buf = enc.encodeBuffer(l, r);
    if (buf.length > 0) parts.push(Buffer.from(buf));
  }
  const tail = enc.flush();
  if (tail.length > 0) parts.push(Buffer.from(tail));
  const full = path.join(outDir, filename);
  fs.writeFileSync(full, Buffer.concat(parts));
  console.log(`Wrote ${filename}: ${fs.statSync(full).size} bytes`);
}

// Shared 16-bar D-major harmonic progression for Ch. 1 & 1:1 phase-locked Synergy Stem!
const CH1_PROG = [
  [50, [62, 66, 69, 73]], // Dmaj7
  [45, [61, 64, 69, 73]], // Aadd9
  [47, [59, 62, 66, 73]], // Bm9
  [43, [59, 62, 67, 74]], // Gadd9
  [50, [62, 66, 69, 74]], // D
  [42, [57, 61, 66, 73]], // F#m7
  [40, [59, 62, 67, 71]], // Em7
  [45, [57, 62, 67, 71]], // A9sus4
];

// ============================================================================
// 1. CHAPTER 1: "Golden Harbor" (104 BPM, 16 bars = 36.92s)
//    Fingerpicked acoustic guitar, rolled felt piano, breathy wooden flute & strings
// ============================================================================
{
  const t = createTrack(104, 16, 10401), b = t.beat;
  const flutePhrases = [
    [[0.5, 74, 1.3], [2.0, 76, 0.5], [2.5, 78, 1.4]],
    [[0.0, 76, 0.9], [1.0, 73, 1.6]],
    [[0.5, 71, 1.0], [1.5, 74, 0.5], [2.0, 78, 1.2], [3.5, 76, 0.5]],
    [[0.0, 74, 2.2], [2.5, 69, 1.2]],
    [[0.0, 78, 1.4], [1.5, 81, 0.5], [2.0, 83, 1.4], [3.5, 81, 0.5]],
    [[0.0, 78, 1.0], [1.0, 76, 0.9], [2.0, 73, 1.8]],
    [[0.5, 71, 0.9], [1.5, 74, 0.9], [2.5, 79, 1.3]],
    [[0.0, 76, 1.5], [2.0, 74, 1.7]],
  ];
  for (let bar = 0; bar < 16; bar++) {
    const [root, ch] = CH1_PROG[bar % 8], at = bar * 4 * b, secB = bar >= 8;
    const dyn = 0.85 + Math.sin((bar / 16) * Math.PI) * 0.22;
    // Warm Travis-style fingerpicked acoustic guitar with gentle swing
    const pat = [0, 2, 1, 3, 0, 2, 1, 2];
    for (let k = 0; k < 8; k++) {
      const sw = (k % 2 === 1) ? 0.018 * b : 0;
      t.play('guitar', ch[pat[k]], at + k * 0.5 * b + sw, b * 0.95, (k % 2 === 0 ? 0.33 : 0.24) * dyn, -0.26 + (k % 3) * 0.14);
    }
    // Rolled warm felt piano chords on beat 1 & 3
    t.strum('piano', ch, at, b * 2.2, 0.21 * dyn, 0.028, 0.22);
    if (bar % 2 === 1) t.strum('piano', [ch[1], ch[2], ch[3] + 12], at + 2.5 * b, b * 1.4, 0.15 * dyn, 0.032, 0.26);

    // Expressive upright double-bass
    t.play('bass', root, at, b * 1.6, 0.44 * dyn, -0.05);
    t.play('bass', root + 7, at + 2.0 * b, b * 1.1, 0.32 * dyn, -0.05);
    if (bar % 2 === 1) t.play('bass', root + 12, at + 3.5 * b, b * 0.48, 0.24 * dyn, -0.05);

    // Breathing chamber strings (bars 4-15)
    if (bar >= 4) {
      for (let i = 0; i < ch.length; i++) {
        t.play('strings', ch[i], at, b * 3.95, (secB ? 0.16 : 0.11) * dyn, (i / 3 - 0.5) * 0.65);
      }
    }
    // Singing wooden concert flute lead (with harp harmony in section B!)
    for (const [pos, pitch, dur] of flutePhrases[bar % 8]) {
      if (bar < 2 && pos > 2) continue; // gentle 2-bar opening breath
      t.play('flute', pitch, at + pos * b, dur * b, (secB ? 0.34 : 0.29) * dyn, 0.12);
      if (secB) t.play('harp', pitch, at + pos * b + 0.014, dur * b * 1.1, 0.20 * dyn, -0.24);
    }
    // Soft brushed acoustic percussion
    t.hit('cajon', at, 0.25 * dyn, 0);
    t.hit('cajon', at + 2.5 * b, 0.18 * dyn, 0);
    if (bar >= 2) t.hit('brush', at + 1.0 * b, 0.13 * dyn, 0.1);
    if (bar >= 2) t.hit('brush', at + 3.0 * b, 0.15 * dyn, -0.1);
    for (let k = 0; k < 4; k++) t.hit('shaker', at + (k + 0.5) * b, 0.08 * dyn, k % 2 ? 0.28 : -0.28);
  }
  saveMp3('music_ch1.mp3', t.finalize(0.30, 0.145), 160);
}

// ============================================================================
// 2. PHASE-LOCKED CO-OP SYNERGY LAYER: "music_synergy.mp3" (104 BPM, 16 bars)
//    Exact same tempo, length & CH1_PROG chords so cross-fades are 100% locked!
// ============================================================================
{
  const t = createTrack(104, 16, 10499), b = t.beat;
  for (let bar = 0; bar < 16; bar++) {
    const [, ch] = CH1_PROG[bar % 8], at = bar * 4 * b;
    // Sparkling rolled Celtic harp + high concert celesta bell counter-motifs + lyrical solo cello
    t.strum('harp', [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[3] + 12], at + 0.5 * b, b * 1.6, 0.22, 0.032, -0.35);
    t.strum('harp', [ch[1] + 12, ch[2] + 12, ch[3] + 12], at + 2.5 * b, b * 1.4, 0.18, 0.034, 0.35);
    t.play('celesta', ch[3] + 12, at + 1.0 * b, b * 1.2, 0.22, 0.28);
    t.play('celesta', ch[2] + 12, at + 3.0 * b, b * 1.1, 0.20, -0.28);
    t.play('cello', ch[0], at, b * 3.8, 0.22, -0.15);
  }
  saveMp3('music_synergy.mp3', t.finalize(0.38, 0.12), 160);
}

// ============================================================================
// 3. MAELSTROM WAVE-RIDER SCORE: "music_surf.mp3" (124 BPM, 16 bars = 30.97s)
//    Exhilarating ocean surf adventure: Celtic strummed guitar, soaring flute & horns!
// ============================================================================
{
  const t = createTrack(124, 16, 12477), b = t.beat;
  const prog = [
    [50, [62, 66, 69, 74]], // D
    [48, [60, 64, 67, 74]], // Cadd9 (Mixolydian sea-breeze lift!)
    [43, [59, 62, 67, 74]], // G
    [45, [61, 64, 69, 76]], // A
  ];
  const mel = [
    [[0, 74, 0.75], [0.75, 78, 0.75], [1.5, 81, 1.5], [3.0, 78, 0.5], [3.5, 81, 0.5]],
    [[0, 84, 1.5], [1.5, 81, 1.0], [2.5, 79, 1.5]],
    [[0, 79, 0.75], [0.75, 81, 0.75], [1.5, 83, 1.5], [3.0, 79, 1.0]],
    [[0, 81, 2.2], [2.5, 78, 0.75], [3.25, 76, 0.75]],
  ];
  for (let bar = 0; bar < 16; bar++) {
    const [root, ch] = prog[bar % 4], at = bar * 4 * b, secB = bar >= 8;
    // Driving maritime 3+3+2 syncopated acoustic guitar strums!
    for (const [pos, v, spread] of [[0, 0.30, 0.018], [1.5, 0.28, 0.018], [3.0, 0.26, 0.020]]) {
      t.strum('guitar', ch, at + pos * b, b * 1.1, v, spread, pos === 1.5 ? 0.28 : -0.28);
    }
    // Galloping double-bass + cellos
    for (const pos of [0, 1.5, 2.5, 3.0]) {
      t.play('bass', pos === 2.5 ? root + 7 : root, at + pos * b, b * 0.85, 0.44, 0);
      t.play('cello', root + 12, at + pos * b, b * 0.75, 0.22, 0.2);
    }
    // Soaring flute + Section B French horn counter-swell!
    for (const [pos, pitch, dur] of mel[bar % 4]) {
      t.play('flute', pitch, at + pos * b, dur * b, 0.35, -0.12);
      t.play('harp', pitch - 12, at + pos * b, dur * b * 0.9, 0.22, 0.25);
    }
    if (secB) {
      t.play('brass', ch[0], at, b * 3.6, 0.22, -0.25);
      t.play('brass', ch[2], at, b * 3.6, 0.20, 0.25);
    }
    for (let i = 0; i < ch.length; i++) t.play('strings', ch[i], at, b * 3.8, 0.14, (i / 3 - 0.5) * 0.7);
    // Energetic ocean percussion
    t.hit('cajon', at, 0.34, 0);
    t.hit('cajon', at + 1.5 * b, 0.28, 0);
    t.hit('brush', at + 1.0 * b, 0.20, 0.12);
    t.hit('brush', at + 3.0 * b, 0.22, -0.12);
    for (let k = 0; k < 8; k++) t.hit('shaker', at + k * 0.5 * b, k % 3 === 0 ? 0.12 : 0.07, k % 2 ? 0.32 : -0.32);
  }
  saveMp3('music_surf.mp3', t.finalize(0.28, 0.155), 160);
}

// ============================================================================
// 4. CHAPTER 2: "The Crystal Spiral" (92 BPM, 16 bars = 41.74s)
//    Intimate felt piano, cascading harp, lyrical solo cello & alto flute
// ============================================================================
{
  const t = createTrack(92, 16, 92044), b = t.beat;
  const prog = [
    [47, [59, 62, 66, 73]], // Bm9
    [43, [59, 62, 66, 71]], // Gmaj7
    [50, [62, 66, 69, 76]], // Dadd9
    [42, [58, 61, 66, 73]], // F#7#5/A# -> warm lighthouse mystery!
  ];
  const mel = [
    [[0.5, 78, 1.5], [2.0, 76, 0.6], [2.6, 74, 1.4]],
    [[0.0, 71, 1.2], [1.5, 74, 1.0], [2.5, 78, 1.5]],
    [[0.5, 81, 1.4], [2.0, 78, 1.0], [3.0, 76, 1.0]],
    [[0.0, 73, 2.4], [2.5, 70, 1.3]],
  ];
  for (let bar = 0; bar < 16; bar++) {
    const [root, ch] = prog[bar % 4], at = bar * 4 * b, secB = bar >= 8;
    const dyn = 0.84 + Math.sin((bar / 16) * Math.PI) * 0.24;
    // Expressive rolled felt piano & flowing Celtic harp arpeggios
    t.strum('piano', ch, at, b * 3.4, 0.24 * dyn, 0.038, -0.18);
    for (let k = 0; k < 8; k++) {
      const note = ch[k % 4] + (k >= 4 ? 12 : 0);
      t.play('harp', note, at + k * 0.5 * b, b * 1.3, 0.19 * dyn, Math.sin(k * 0.9) * 0.38);
    }
    // Warm solo cello counter-line + chamber pads
    t.play('bass', root, at, b * 2.4, 0.38 * dyn, 0);
    t.play('cello', root + 12, at + 0.5 * b, b * 3.2, 0.22 * dyn, -0.22);
    for (let i = 0; i < ch.length; i++) t.play('strings', ch[i], at, b * 3.9, 0.14 * dyn, (i / 3 - 0.5) * 0.65);

    // Alto flute + glass celesta duet
    for (const [pos, pitch, dur] of mel[bar % 4]) {
      t.play('flute', pitch, at + pos * b, dur * b, 0.28 * dyn, 0.14);
      if (secB || pos === 0.5) t.play('celesta', pitch + 12, at + pos * b + 0.016, dur * b * 0.9, 0.19 * dyn, -0.2);
    }
  }
  saveMp3('music_ch2.mp3', t.finalize(0.38, 0.135), 160);
}

// ============================================================================
// 5. CHAPTER 3: "Storm of Tempest-9" (130 BPM, 16 bars = 29.54s)
//    Spiccato cellos, noble French horns, felt piano ostinato & orchestral timpani
// ============================================================================
{
  const t = createTrack(130, 16, 13088), b = t.beat;
  const prog = [
    [38, [50, 53, 57, 62]], // Dm
    [34, [46, 50, 53, 60]], // Bbadd9
    [36, [48, 52, 55, 62]], // Cadd9
    [33, [49, 52, 57, 61]], // A7
  ];
  const mel = [
    [[0, 62, 0.9], [1, 65, 0.5], [1.5, 69, 1.5], [3, 70, 0.5], [3.5, 69, 0.5]],
    [[0, 65, 1.0], [1, 62, 1.0], [2, 58, 1.5], [3.5, 62, 0.5]],
    [[0, 64, 0.9], [1, 67, 0.5], [1.5, 72, 1.5], [3, 70, 0.5], [3.5, 67, 0.5]],
    [[0, 69, 2.4], [2.5, 67, 0.5], [3, 64, 0.5], [3.5, 61, 0.5]],
  ];
  for (let bar = 0; bar < 16; bar++) {
    const [root, ch] = prog[bar % 4], at = bar * 4 * b, secB = bar >= 8;
    for (let k = 0; k < 8; k++) {
      const pitch = k % 4 === 2 ? root + 12 : root;
      const accent = (k === 0 || k === 3 || k === 6) ? 1.15 : 0.82;
      t.play('bass', pitch, at + k * 0.5 * b, b * 0.44, 0.42 * accent, 0);
      t.play('cello', pitch + 12, at + k * 0.5 * b, b * 0.38, 0.24 * accent, k % 2 ? 0.32 : -0.32);
    }
    t.strum('piano', [ch[0] + 12, ch[2] + 12, ch[3] + 12], at, b * 1.2, 0.18, 0.014, 0.25);
    for (const [pos, pitch, dur] of mel[bar % 4]) {
      t.play('brass', pitch, at + pos * b, dur * b, 0.40, -0.14);
      if (secB) t.play('flute', pitch + 12, at + pos * b, dur * b, 0.24, 0.22);
    }
    for (let i = 0; i < ch.length; i++) t.play('strings', ch[i] + 12, at, b * 3.85, 0.15, (i / 3 - 0.5) * 0.7);
    t.hit('timpani', at, 0.46, -0.1);
    t.hit('timpani', at + 1.5 * b, 0.32, 0.1);
    if (bar % 2 === 1) t.hit('timpani', at + 3.0 * b, 0.34, 0);
    t.hit('brush', at + 1.0 * b, 0.22, 0.08);
    t.hit('brush', at + 3.0 * b, 0.24, -0.08);
    for (let k = 0; k < 8; k++) t.hit('shaker', at + k * 0.5 * b, 0.08, k % 2 ? 0.34 : -0.34);
  }
  saveMp3('music_ch3.mp3', t.finalize(0.30, 0.155), 160);
}
