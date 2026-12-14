// Renders 44.1 kHz stereo studio MP3 music stems for Lumen & Tide: The Clockwork Lighthouse
// using Karplus-Strong physical string waveguides, multi-partial concert celesta, marimba,
// ensemble strings, orchestral brass, timpani, and circular seamless-loop stereo hall reverb.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Mp3Encoder } from '@breezystack/lamejs';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const outDir = path.join(rootDir, 'public', 'coop-audio');
fs.mkdirSync(outDir, { recursive: true });

const SR = 44100;
const hz = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

// Deterministic PRNG for clean repeatable physical-modeling excitation
function makeRng(seed = 7331) {
  let s = seed >>> 0;
  return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return (s / 4294967296) * 2 - 1; };
}

// 1. Karplus-Strong physical waveguide plucked acoustic guitar / Celtic harp string!
function karplusString(freq, dur, brightness = 0.56, seed = 101) {
  const n = Math.ceil((dur + 0.25) * SR);
  const out = new Float32Array(n);
  const period = Math.max(4, Math.round(SR / freq));
  const buf = new Float32Array(period);
  const rng = makeRng(seed + Math.round(freq * 10));
  // Warm plucked pick excitation (filtered noise burst + fundamental body thump)
  let lp = 0;
  for (let i = 0; i < period; i++) {
    const w = rng();
    lp = lp * (1 - brightness) + w * brightness;
    buf[i] = lp * 0.75 + Math.sin((2 * Math.PI * i) / period) * 0.25;
  }
  const damp = Math.min(0.9985, 0.992 + Math.min(0.006, freq / 120000));
  let ptr = 0, prev = 0;
  for (let i = 0; i < n; i++) {
    const cur = buf[ptr];
    const next = buf[(ptr + 1) % period];
    const avg = (cur * 0.54 + next * 0.46) * damp;
    buf[ptr] = avg;
    ptr = (ptr + 1) % period;
    // Subtle wooden soundboard warmth
    const t = i / SR;
    const body = Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * 4.2) * 0.16;
    const rel = t > dur ? Math.max(0, 1 - (t - dur) / 0.25) : 1;
    prev = prev * 0.15 + (cur + body) * 0.85;
    out[i] = prev * rel;
  }
  return out;
}

// 2. Multi-partial acoustic & orchestral instruments
function synthVoice(kind, freq, dur) {
  const tail = kind === 'strings' ? 0.28 : 0.14;
  const total = Math.ceil((dur + tail) * SR);
  const out = new Float32Array(total);
  const nyq = SR * 0.45;
  for (let i = 0; i < total; i++) {
    const t = i / SR;
    const p = 2 * Math.PI * freq * t;
    const rel = t > dur ? Math.max(0, 1 - (t - dur) / tail) : 1;
    let v = 0;
    if (kind === 'marimba') {
      const att = 1 - Math.exp(-t / 0.0025);
      const h2 = freq * 2 < nyq ? 0.22 * Math.sin(p * 2) * Math.exp(-t * 10) : 0;
      const h4 = freq * 3.99 < nyq ? 0.36 * Math.sin(p * 3.99) * Math.exp(-t * 14) : 0;
      v = (Math.sin(p) + h2 + h4) * att * Math.exp((-t * 3.2) / Math.max(0.18, dur));
    } else if (kind === 'celesta') {
      const att = 1 - Math.exp(-t / 0.002);
      const mod = Math.sin(p * 3.5) * 0.45 * Math.exp(-t * 9);
      const h2 = freq * 2 < nyq ? 0.28 * Math.sin(p * 2.001) * Math.exp(-t * 5) : 0;
      const h5 = freq * 5.4 < nyq ? 0.12 * Math.sin(p * 5.4) * Math.exp(-t * 18) : 0;
      v = (Math.sin(p + mod) * 0.8 + h2 + h5) * att * Math.exp((-t * 2.1) / Math.max(0.22, dur));
    } else if (kind === 'strings') {
      const att = 1 - Math.exp(-t / 0.16);
      const vib = Math.sin(2 * Math.PI * 5.2 * t) * 0.0035 * Math.min(1, t * 2.5);
      const pv = p * (1 + vib);
      v = 0.36 * (Math.sin(pv * 0.9965) + Math.sin(pv) + Math.sin(pv * 1.0035));
      if (freq * 2 < nyq) v += 0.20 * Math.sin(pv * 2);
      if (freq * 3 < nyq) v += 0.10 * Math.sin(pv * 3);
      if (freq * 4 < nyq) v += 0.05 * Math.sin(pv * 4);
      v *= att * 0.72;
    } else if (kind === 'brass') {
      const att = 1 - Math.exp(-t / 0.026);
      const bloom = 0.35 + 0.65 * (1 - Math.exp(-t / 0.05));
      const vib = Math.sin(2 * Math.PI * 5.4 * t) * 0.004 * Math.min(1, t * 3);
      const pv = p * (1 + vib);
      for (let k = 1; k <= 7; k++) {
        if (freq * k >= nyq) break;
        v += (k === 1 ? 0.8 : (bloom * 0.85) / Math.pow(k, 1.15)) * Math.sin(pv * k);
      }
      v = (v + 0.28 * Math.sin(pv * 1.003)) * att * 0.42;
    } else if (kind === 'bass') {
      const att = 1 - Math.exp(-t / 0.006);
      const pl = Math.exp(-t * 12);
      v = (0.85 * Math.sin(p) + 0.32 * (0.4 + pl) * Math.sin(p * 2) + 0.16 * pl * Math.sin(p * 3)) * att * Math.exp((-t * 1.7) / Math.max(0.2, dur));
    }
    out[i] = v * rel;
  }
  return out;
}

function makePerc(kind, rng) {
  const dur = kind === 'timpani' ? 0.42 : kind === 'frame' ? 0.22 : kind === 'snare' ? 0.14 : 0.065;
  const out = new Float32Array(Math.ceil(dur * SR));
  let ph = 0, prev = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / SR, w = rng(), hi = w - prev; prev = w;
    const att = Math.min(1, t / 0.002);
    if (kind === 'timpani') {
      ph += (2 * Math.PI * (58 + 72 * Math.exp(-t * 18))) / SR;
      out[i] = att * (Math.sin(ph) * 0.85 + Math.sin(ph * 1.52) * 0.22 * Math.exp(-t * 16) + w * 0.14 * Math.exp(-t * 40)) * Math.exp(-t * 7.5);
    } else if (kind === 'frame') {
      ph += (2 * Math.PI * (72 + 65 * Math.exp(-t * 26))) / SR;
      out[i] = att * (Math.sin(ph) * 0.8 + hi * 0.12 * Math.exp(-t * 60)) * Math.exp(-t * 15);
    } else if (kind === 'snare') {
      ph += (2 * Math.PI * 185) / SR;
      out[i] = att * (Math.sin(ph) * 0.35 * Math.exp(-t * 35) + hi * 0.55 * Math.exp(-t * 26));
    } else {
      // Brushed shaker / clockwork tick
      out[i] = att * hi * 0.38 * Math.exp(-t * 72);
    }
  }
  return out;
}

function createTrack(bpm, bars) {
  const beat = 60 / bpm;
  const length = Math.round(bars * 4 * beat * SR);
  const left = new Float32Array(length);
  const right = new Float32Array(length);
  const cache = new Map();
  const rng = makeRng(91827);

  function mix(pcm, timeSec, vol, pan = 0) {
    const at = ((Math.round(timeSec * SR) % length) + length) % length;
    const l = Math.sqrt((1 - pan) * 0.5) * vol;
    const r = Math.sqrt((1 + pan) * 0.5) * vol;
    for (let i = 0; i < pcm.length; i++) {
      const ix = (at + i) % length;
      left[ix] += pcm[i] * l;
      right[ix] += pcm[i] * r;
    }
  }
  function play(kind, midi, timeSec, durSec, vol, pan = 0) {
    const key = `${kind}:${midi}:${durSec.toFixed(3)}`;
    if (!cache.has(key)) {
      cache.set(key, kind === 'guitar' ? karplusString(hz(midi), durSec, 0.55, midi * 17)
        : kind === 'harp' ? karplusString(hz(midi), durSec, 0.78, midi * 31)
        : synthVoice(kind, hz(midi), durSec));
    }
    mix(cache.get(key), timeSec, vol, pan);
  }
  function hit(kind, timeSec, vol, pan = 0) {
    const key = `perc:${kind}`;
    if (!cache.has(key)) cache.set(key, makePerc(kind, rng));
    mix(cache.get(key), timeSec, vol, pan);
  }
  function finalize(reverbMix = 0.24, targetRms = 0.135) {
    // Circular multi-tap stereo concert-hall reflection network (zero loop click!)
    const dryL = left.slice(), dryR = right.slice();
    const taps = [[0.029, 0.38], [0.053, 0.30], [0.089, 0.24], [0.142, 0.18], [0.215, 0.13], [0.318, 0.09]];
    for (const [dSec, g] of taps) {
      const off = Math.round(dSec * SR);
      const lvl = g * reverbMix;
      for (let i = 0; i < length; i++) {
        const ix = (i + off) % length;
        left[ix] += dryR[i] * lvl;
        right[ix] += dryL[i] * lvl;
      }
    }
    let peak = 0, sum = 0;
    for (let i = 0; i < length; i++) {
      peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
      sum += left[i] * left[i] + right[i] * right[i];
    }
    const rms = Math.sqrt(sum / (length * 2)) || 1;
    const gain = Math.min(0.84 / (peak || 1), targetRms / rms);
    for (let i = 0; i < length; i++) { left[i] *= gain; right[i] *= gain; }
    return { left, right, seconds: length / SR };
  }
  return { beat, play, hit, finalize };
}

function saveMp3(filename, { left, right }, kbps = 128) {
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

// ============================================================================
// 1. CHAPTER 1: "Sunlit Pier" (108 BPM, 16 bars = 35.56s seamless loop)
//    Karplus-Strong acoustic guitar & Celtic harp, sunny marimba, warm strings
// ============================================================================
{
  const t = createTrack(108, 16), b = t.beat;
  const prog = [
    [50, [62, 66, 69, 73]], // Dmaj7
    [45, [61, 64, 69, 73]], // A
    [47, [62, 66, 69, 74]], // Bm7
    [43, [59, 62, 67, 74]], // Gadd9
    [50, [62, 66, 69, 74]], // D
    [42, [61, 66, 69, 73]], // F#m7
    [40, [59, 62, 67, 71]], // Em7
    [45, [61, 64, 67, 69]], // A7
  ];
  const mel = [
    [[0, 74, 0.9], [1.5, 76, 0.5], [2, 78, 0.9], [3, 81, 0.9]],
    [[0, 78, 0.7], [1, 76, 0.7], [2, 73, 1.4], [3.5, 74, 0.5]],
    [[0, 71, 0.9], [1, 74, 0.5], [1.5, 78, 0.9], [2.5, 76, 0.7], [3.5, 74, 0.5]],
    [[0, 74, 1.4], [2, 71, 0.9], [3, 69, 0.9]],
    [[0, 78, 0.9], [1.5, 81, 0.5], [2, 83, 0.9], [3, 81, 0.9]],
    [[0, 78, 0.7], [1, 76, 0.7], [2, 73, 1.8]],
    [[0, 71, 0.7], [1, 74, 0.7], [2, 79, 0.9], [3, 78, 0.9]],
    [[0, 76, 1.4], [2, 73, 0.9], [3, 74, 0.9]],
  ];
  for (let bar = 0; bar < 16; bar++) {
    const [root, ch] = prog[bar % 8], at = bar * 4 * b, secB = bar >= 8;
    // Fingerpicked Karplus-Strong acoustic guitar pattern
    const pat = [0, 1, 2, 3, 1, 2, 0, 3];
    for (let k = 0; k < 8; k++) {
      t.play('guitar', ch[pat[k]], at + k * 0.5 * b, b * 0.85, 0.34, k % 2 ? 0.28 : -0.28);
    }
    // Warm upright bass
    t.play('bass', root, at, b * 1.3, 0.50, 0);
    t.play('bass', root + 7, at + 2 * b, b * 0.9, 0.38, 0);
    t.play('bass', root, at + 3 * b, b * 0.8, 0.34, 0);
    // Lush ensemble strings in second half (bars 4-15)
    if (bar >= 4) {
      for (let i = 0; i < ch.length; i++) {
        t.play('strings', ch[i], at, b * 3.8, secB ? 0.17 : 0.12, (i / 3 - 0.5) * 0.6);
      }
    }
    // Playful marimba + Celtic harp melody
    for (const [pos, pitch, dur] of mel[bar % 8]) {
      t.play('marimba', pitch, at + pos * b, dur * b, 0.36, 0.15);
      if (secB) t.play('harp', pitch + 12, at + pos * b + 0.012, dur * b * 0.9, 0.18, -0.22);
    }
    // Light maritime percussion
    t.hit('frame', at, 0.28, 0);
    t.hit('frame', at + 2.5 * b, 0.20, 0);
    for (let k = 0; k < 8; k++) t.hit('shaker', at + k * 0.5 * b, k % 2 ? 0.08 : 0.13, k % 2 ? 0.25 : -0.25);
  }
  saveMp3('music_ch1.mp3', t.finalize(0.26, 0.145), 128);
}

// ============================================================================
// 2. CHAPTER 2: "The Crystal Spiral" (96 BPM, 16 bars = 40.0s seamless loop)
//    Enchanted concert celesta, Celtic harp arpeggios & lush twilight strings
// ============================================================================
{
  const t = createTrack(96, 16), b = t.beat;
  const prog = [
    [47, [59, 62, 66, 73]], // Bm9
    [43, [59, 62, 66, 71]], // Gmaj7
    [50, [62, 66, 69, 76]], // Dadd9
    [45, [61, 64, 69, 73]], // A
  ];
  const mel = [
    [[0, 78, 1.4], [1.5, 76, 0.5], [2, 74, 1.8]],
    [[0, 71, 1.0], [1, 74, 1.0], [2, 78, 1.4], [3.5, 81, 0.5]],
    [[0, 83, 1.4], [1.5, 81, 0.5], [2, 78, 1.0], [3, 76, 0.9]],
    [[0, 73, 1.8], [2, 76, 1.0], [3, 73, 0.9]],
  ];
  for (let bar = 0; bar < 16; bar++) {
    const [root, ch] = prog[bar % 4], at = bar * 4 * b, secB = bar >= 8;
    for (let i = 0; i < ch.length; i++) {
      t.play('strings', ch[i], at, b * 3.9, 0.18, (i / 3 - 0.5) * 0.65);
    }
    t.play('bass', root, at, b * 1.9, 0.42, 0);
    t.play('bass', root + 7, at + 2.5 * b, b * 1.2, 0.30, 0);
    // Flowing harp arpeggios
    for (let k = 0; k < 8; k++) {
      const note = ch[k % 4] + (k >= 4 ? 12 : 0);
      t.play('harp', note, at + k * 0.5 * b, b * 1.1, 0.25, Math.sin(k) * 0.35);
    }
    for (const [pos, pitch, dur] of mel[bar % 4]) {
      t.play('celesta', pitch + (secB ? 12 : 0), at + pos * b, dur * b, 0.34, 0.16);
      if (secB) t.play('strings', pitch, at + pos * b, dur * b, 0.20, -0.18);
    }
  }
  saveMp3('music_ch2.mp3', t.finalize(0.36, 0.135), 128);
}

// ============================================================================
// 3. CHAPTER 3: "Tempest-9 Storm Crown" (132 BPM, 16 bars = 29.09s loop)
//    Heroic D-minor brass horns, spiccato strings, timpani & clockwork snare
// ============================================================================
{
  const t = createTrack(132, 16), b = t.beat;
  const prog = [
    [38, [50, 53, 57, 62]], // Dm
    [34, [46, 50, 53, 58]], // Bb
    [36, [48, 52, 55, 60]], // C
    [33, [49, 52, 57, 61]], // A7
  ];
  const mel = [
    [[0, 62, 0.9], [1, 65, 0.5], [1.5, 69, 1.4], [3, 70, 0.5], [3.5, 69, 0.5]],
    [[0, 65, 1.0], [1, 62, 1.0], [2, 58, 1.4], [3.5, 62, 0.5]],
    [[0, 64, 0.9], [1, 67, 0.5], [1.5, 72, 1.4], [3, 70, 0.5], [3.5, 67, 0.5]],
    [[0, 69, 2.4], [2.5, 67, 0.5], [3, 64, 0.5], [3.5, 61, 0.5]],
  ];
  for (let bar = 0; bar < 16; bar++) {
    const [root, ch] = prog[bar % 4], at = bar * 4 * b, secB = bar >= 8;
    // Driving eighth-note spiccato bass & cellos
    for (let k = 0; k < 8; k++) {
      const pitch = k % 4 === 2 ? root + 12 : root;
      t.play('bass', pitch, at + k * 0.5 * b, b * 0.42, 0.46, 0);
      t.play('strings', pitch + 12, at + k * 0.5 * b, b * 0.35, 0.22, k % 2 ? 0.3 : -0.3);
    }
    // Dramatic orchestral brass lead
    for (const [pos, pitch, dur] of mel[bar % 4]) {
      t.play('brass', pitch, at + pos * b, dur * b, 0.38, -0.15);
      if (secB) t.play('brass', pitch + 12, at + pos * b, dur * b, 0.24, 0.2);
    }
    for (let i = 0; i < ch.length; i++) t.play('strings', ch[i] + 12, at, b * 3.8, 0.14, (i / 3 - 0.5) * 0.7);
    // Orchestral timpani + crisp snare + clockwork ticks
    t.hit('timpani', at, 0.48, -0.1);
    t.hit('timpani', at + 2.5 * b, 0.36, 0.12);
    if (bar % 4 === 3) t.hit('timpani', at + 3.5 * b, 0.34, 0);
    t.hit('snare', at + 1 * b, 0.24, 0.08);
    t.hit('snare', at + 3 * b, 0.26, -0.08);
    for (let k = 0; k < 8; k++) t.hit('shaker', at + k * 0.5 * b, 0.11, k % 2 ? 0.35 : -0.35);
  }
  saveMp3('music_ch3.mp3', t.finalize(0.28, 0.155), 128);
}

// ============================================================================
// 4. ADAPTIVE SYNERGY LAYER: "music_synergy.mp3" (108 BPM, 8 bars = 17.78s)
//    Fades up smoothly whenever Lumen & Tide's Co-op Synergy Tether links!
// ============================================================================
{
  const t = createTrack(108, 8), b = t.beat;
  const sparkle = [74, 78, 81, 86, 85, 81, 78, 81];
  for (let bar = 0; bar < 8; bar++) {
    const at = bar * 4 * b;
    for (let k = 0; k < 8; k++) {
      const pitch = sparkle[(k + bar * 2) % sparkle.length];
      t.play('celesta', pitch, at + k * 0.5 * b, b * 0.75, 0.28, Math.sin(k * 1.1) * 0.55);
      if (k % 2 === 0) t.play('harp', pitch - 12, at + k * 0.5 * b, b * 0.9, 0.22, -Math.sin(k * 1.1) * 0.45);
    }
  }
  saveMp3('music_synergy.mp3', t.finalize(0.42, 0.11), 96);
}
