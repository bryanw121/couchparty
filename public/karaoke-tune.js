/* Auto-tune, run inside an AudioWorklet on the TV. It pulls the voice to the nearest semitone.
 * The pitch is read from sound that has already played, and the shifter splices whole vocal cycles in or out,
 * so the voice is held back by at most about one cycle (3-12 ms) rather than a full analysis window. */
class CPTune extends AudioWorkletProcessor {
  constructor() {
    super();
    this.size = 8192; this.ring = new Float32Array(this.size); this.write = 0;
    this.margin = 24; this.lag = this.margin; this.oldLag = 0; this.fade = 0; this.fadeLength = 1;
    this.period = 0; this.note = null; this.ratio = 1; this.target = 1; this.wait = 0;
    this.window = 600; this.maxLag = Math.floor(sampleRate / 2 / 75); this.minLag = Math.floor(sampleRate / 2 / 900);
    this.half = new Float32Array(this.window + this.maxLag); this.score = new Float32Array(this.maxLag + 1);
  }
  at(lag) { // sound from `lag` samples ago, between samples
    const position = this.write - lag + this.size, whole = Math.floor(position), part = position - whole, mask = this.size - 1;
    return this.ring[whole & mask] * (1 - part) + this.ring[(whole + 1) & mask] * part;
  }
  detect() { // YIN at half the sample rate; returns the cycle length in samples, or 0 for breath and consonants
    const n = this.half.length, mask = this.size - 1, x = this.half, d = this.score;
    let power = 0;
    for (let i = 0; i < n; i++) { const p = this.write - 2 * (n - i) + this.size; x[i] = (this.ring[p & mask] + this.ring[(p + 1) & mask]) / 2; power += x[i] * x[i]; }
    if (power / n < 1e-5) return 0;
    let sum = 0;
    for (let lag = 1; lag <= this.maxLag; lag++) {
      let diff = 0;
      for (let i = 0; i < this.window; i++) { const e = x[i + this.maxLag] - x[i + this.maxLag - lag]; diff += e * e; }
      sum += diff; d[lag] = sum ? diff * lag / sum : 1;
    }
    for (let lag = this.minLag; lag < this.maxLag; lag++) {
      if (d[lag] > 0.15) continue;
      while (lag + 1 < this.maxLag && d[lag + 1] < d[lag]) lag++;
      const a = d[lag - 1], b = d[lag], c = d[lag + 1], bend = a - 2 * b + c;
      return 2 * (lag + (bend > 0 ? (a - c) / (2 * bend) : 0));
    }
    return 0;
  }
  retune() {
    const period = this.detect();
    if (!period) { this.note = null; this.target = 1; return; }
    this.period = period;
    const pitch = 69 + 12 * Math.log2(sampleRate / period / 440);
    if (this.note === null || Math.abs(pitch - this.note) > 0.6) this.note = Math.round(pitch); // don't flicker between two notes
    this.target = Math.pow(2, (this.note - pitch) / 12);
  }
  process(inputs, outputs) {
    const input = inputs[0][0], output = outputs[0][0];
    if (!output) return true;
    for (let i = 0; i < output.length; i++) {
      this.ring[this.write & (this.size - 1)] = input ? input[i] : 0; this.write = (this.write + 1) & (this.size - 1);
      this.ratio += (this.target - this.ratio) * 0.002;
      this.lag += 1 - this.ratio;
      const period = this.period || 240;
      if (this.fade) { this.oldLag += 1 - this.ratio; this.fade--; }
      else {
        const jump = this.lag < this.margin ? period : this.lag > this.margin + period * 1.05 ? -period : 0;
        if (jump) { this.oldLag = this.lag; this.lag += jump; this.fadeLength = this.fade = Math.round(Math.min(period, 240)); }
      }
      const mix = this.fade / this.fadeLength;
      output[i] = this.fade ? this.at(this.lag) * (1 - mix) + this.at(Math.max(2, this.oldLag)) * mix : this.at(this.lag);
    }
    if ((this.wait += output.length) >= 512) { this.wait = 0; this.retune(); }
    return true;
  }
}
registerProcessor('cp-tune', CPTune);
