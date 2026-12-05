import { soundEngine } from './audio';

// Shared vehicle/item effects; driver calls live in driverVoice.ts.
let noiseBuf: AudioBuffer | null = null;
let lastBeep = 0;

let lastRoulette=-Infinity,lastReady=-Infinity;

function out() {
  const o = soundEngine.output();
  if (!o || o.ctx.state !== 'running') return null;
  return o;
}
function noise(ctx: AudioContext) {
  if (!noiseBuf || noiseBuf.sampleRate !== ctx.sampleRate) {
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return noiseBuf;
}
function tone(type: OscillatorType, f0: number, f1: number, at: number, len: number, vol: number, lp = 0) {
  const o = out(); if (!o) return;
  const c = o.ctx, t = c.currentTime + at;
  const osc = c.createOscillator(), g = c.createGain();
  osc.type = type; osc.frequency.setValueAtTime(f0, t); osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + len);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  let node: AudioNode = osc;
  if (lp) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; osc.connect(f); node = f; }
  node.connect(g).connect(o.out); osc.start(t); osc.stop(t + len + 0.05);
}
function hiss(at: number, len: number, vol: number, type: BiquadFilterType, f0: number, f1: number, q = 1) {
  const o = out(); if (!o) return;
  const c = o.ctx, t = c.currentTime + at;
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  s.buffer = noise(c); f.type = type; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + len);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  s.connect(f).connect(g).connect(o.out); s.start(t, Math.random() * 0.5); s.stop(t + len + 0.05);
}
export const sfx = {
  wrongWay() {
    if (!out()) return false;
    // A rounded descending double chime, distinct from reverse and item sounds.
    tone('triangle', 740, 660, 0, 0.16, 0.09);
    tone('sine', 370, 330, 0, 0.16, 0.035);
    tone('triangle', 554, 494, 0.21, 0.22, 0.09);
    tone('sine', 277, 247, 0.21, 0.22, 0.035);
    return true;
  },
  // Impact sound only; the character reaction uses the voice director.
  ouch() {
    hiss(0,0.35,0.35,'lowpass',1800,200);
    tone('sine',160,40,0,0.3,0.45);
    tone('sine',1400,300,0.15,0.7,0.07);
  },
  // Throwing / dropping / firing an item
  throwItem(kind?: string, back?: boolean) {
    if (kind === 'banana' || kind === 'fake') { if (back) { tone('sine', 420, 140, 0, 0.14, 0.18); hiss(0.02, 0.08, 0.08, 'bandpass', 900, 500, 2); } else { hiss(0, 0.25, 0.12, 'bandpass', 600, 2400, 2); tone('sine', 300, 700, 0, 0.22, 0.1); } return; }
    if (kind === 'bomb') { hiss(0, 0.6, 0.08, 'highpass', 3000, 5000, 1); tone('square', 220, 330, 0, 0.12, 0.05, 1200); return; }
    if (kind === 'red' || kind === 'blue') { hiss(0, 0.45, 0.16, 'bandpass', 500, 2600, 1.5); tone('sawtooth', 140, 420, 0, 0.45, 0.06, 1400); return; }
    hiss(0, 0.2, 0.14, 'bandpass', 900, 2600, 2); tone('triangle', 500, 900, 0, 0.12, 0.08); // bouncer
  },
  pickup() {
    // Glassy crystal mystery-box smash + rising sparkle
    hiss(0, 0.16, 0.22, 'highpass', 2600, 5200, 1.4);
    [0, 4, 7, 12, 16].forEach((s, i) =>
      tone('triangle', 660 * Math.pow(2, s / 12), 690 * Math.pow(2, s / 12), i * 0.028, 0.11, 0.075),
    );
  },
  rouletteTick(step: number) {
    const o=out();if(!o||o.ctx.currentTime-lastRoulette<.06)return;lastRoulette=o.ctx.currentTime;
    // Crisp slot-machine blip cycling up and down while choosing an item
    const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 880, 783.99];
    const f = notes[Math.abs(step) % notes.length];
    tone('triangle', f, f * 1.04, 0, 0.055, 0.085);
    tone('square', f * 2, f * 2, 0, 0.032, 0.025, 3200);
  },
  itemReady(kind?: string) {
    const o=out();if(!o||o.ctx.currentTime-lastReady<.09)return;lastReady=o.ctx.currentTime;
    // Bright celebratory lock-in chime so the player knows their item is ready
    const rare = kind === 'star' || kind === 'ride' || kind === 'blue' || kind === 'bolt' || kind === 'golden';
    const chord = rare ? [783.99, 987.77, 1174.66, 1567.98] : [659.25, 880, 1318.5];
    chord.forEach((f, i) => {
      tone('triangle', f, f, i * 0.045, 0.24, 0.11);
      tone('sine', f * 2, f * 2, i * 0.045, 0.18, 0.045);
    });
  },
  block() { tone('square', 1400, 1100, 0, 0.12, 0.08, 4000); tone('triangle', 2100, 2100, 0.02, 0.2, 0.06); hiss(0, 0.1, 0.1, 'highpass', 3000, 3000, 1); },
  bump() { tone('sine', 220, 70, 0, 0.16, 0.35); tone('square', 180, 120, 0, 0.08, 0.06, 900); },
  // Scenery impact: a thud with enough 150-400 Hz body to come through TV speakers, plus a crunch; louder the harder you hit.
  wall(power = 1) { const v = 0.25 + 0.75 * Math.max(0, Math.min(1, power)); tone('sine', 190, 60, 0, 0.22, 0.5 * v); tone('square', 320, 140, 0, 0.12, 0.09 * v, 1200); hiss(0, 0.16 + 0.1 * v, 0.22 * v, 'bandpass', 1400, 380, 1.4); },
  // Light grind while sliding along a wall (called at most every ~120 ms).
  scrape(power = 0.5) { hiss(0, 0.13, 0.05 + 0.07 * Math.max(0, Math.min(1, power)), 'bandpass', 2200, 1500, 2.5); },
  // A kart rushing past: filtered noise sweeping down, panned to the listener's side of the TV.
  whoosh(pan = 0) {
    const o = out(); if (!o) return;
    const c = o.ctx, t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = noise(c); f.type = 'bandpass'; f.Q.value = 1.8;
    f.frequency.setValueAtTime(2600, t); f.frequency.exponentialRampToValueAtTime(500, t + 0.45);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.12); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    let last: AudioNode = g;
    if (typeof c.createStereoPanner === 'function') { const p = c.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); g.connect(p); last = p; }
    s.connect(f).connect(g); last.connect(o.out); s.start(t, Math.random() * 0.5); s.stop(t + 0.55);
  },
  // Items that used to be silent when used
  coin() { tone('square', 988, 988, 0, 0.08, 0.06, 4000); tone('square', 1319, 1319, 0.07, 0.3, 0.06, 4000); },
  ghost() { tone('sine', 520, 300, 0, 0.7, 0.07); tone('sine', 780, 450, 0.05, 0.65, 0.04); hiss(0, 0.6, 0.06, 'bandpass', 1800, 600, 4); },
  squirt() { hiss(0, 0.3, 0.2, 'bandpass', 700, 2400, 2); tone('sine', 200, 520, 0, 0.18, 0.12); },
  boom() { tone('sine', 90, 30, 0, 0.7, 0.6); hiss(0, 0.9, 0.45, 'lowpass', 2500, 120); },
  zap() { for (let i = 0; i < 5; i++) hiss(i * 0.05, 0.08, 0.2, 'bandpass', 3000 - i * 300, 1200, 6); tone('sawtooth', 1200, 80, 0, 0.6, 0.08, 3000); },
  horn() { tone('square', 233, 233, 0, 0.5, 0.12, 1600); tone('square', 294, 294, 0, 0.5, 0.1, 1600); },
  splat() { hiss(0, 0.25, 0.3, 'lowpass', 1400, 200); tone('sine', 300, 90, 0, 0.18, 0.2); },
  steal() { hiss(0, 0.3, 0.15, 'bandpass', 2400, 600, 3); tone('triangle', 900, 1600, 0.05, 0.15, 0.06); },
  star() {
    [0, 4, 7, 11, 14, 16, 19].forEach((s, i) => {
      const f = 784 * Math.pow(2, s / 12);
      tone('triangle', f, f, i * 0.045, 0.24, 0.065);
      tone('sine', f * 2, f * 2, i * 0.045, 0.16, 0.03);
    });
  },
  hop() {
    // Crisp springy MK8 drift-hop pop
    tone('triangle', 210, 460, 0, 0.085, 0.14);
    tone('sine', 150, 290, 0, 0.07, 0.12);
    hiss(0, 0.045, 0.07, 'bandpass', 1600, 2800, 2);
  },
  trick() {
    // Joyful sparkling ramp-trick flip arpeggio
    [659.25, 880, 1174.66, 1567.98].forEach((f, i) => {
      tone('triangle', f, f * 1.03, i * 0.038, 0.16, 0.09);
      tone('sine', f * 2, f * 2, i * 0.038, 0.12, 0.04);
    });
  },
  gliderOpen() {
    // Fabric sail snap + uplifting wind-current whoosh
    hiss(0, 0.38, 0.22, 'bandpass', 500, 2400, 1.2);
    tone('triangle', 320, 640, 0.02, 0.26, 0.09);
    tone('sine', 480, 960, 0.06, 0.28, 0.06);
  },
  bulletBill() {
    // Deep rocket ignition + metallic turbine rush
    tone('sawtooth', 95, 240, 0, 0.55, 0.14, 900);
    tone('sine', 110, 52, 0, 0.4, 0.35);
    hiss(0, 0.65, 0.28, 'bandpass', 400, 2200, 1.0);
  },
  driftLevel(level: number) {
    // Ascending electric spark crackle + bright harmonic chime (Blue -> Orange -> Purple)
    const base = [0, 784, 1046.5, 1396.9][level] || 1396.9;
    hiss(0, 0.09, 0.09 + level * 0.025, 'highpass', 3200 + level * 600, 5800, 1.5);
    tone('triangle', base, base * 1.04, 0, 0.14, 0.09);
    tone('sine', base * 1.5, base * 1.52, 0.035, 0.16, 0.075);
    if (level >= 3) tone('triangle', base * 2, base * 2, 0.06, 0.2, 0.06);
  },
  overtake() { tone('square', 784, 784, 0, 0.07, 0.04, 3000); tone('square', 1175, 1175, 0.07, 0.12, 0.04, 3000); },
  // Reversing: "beep... beep..." while backing up
  reverse() {
    const o = out(); if (!o) return;
    const now = o.ctx.currentTime;
    if (now - lastBeep < 0.6) return;
    lastBeep = now;
    tone('square', 1046, 1046, 0, 0.22, 0.05, 2500);
  },
};
