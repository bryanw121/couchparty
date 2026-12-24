/* The voice, sent as plain sound pieces and played with as little waiting as the connection allows.
 * Two AudioWorklets: cp-send cuts the mic into 10 ms pieces, cp-receive plays them on the TV. Both routes use them:
 * straight from phone to TV over Wi-Fi, or through the room server when the two can't connect. */
const PIECE_MS = 10;
class CPSend extends AudioWorkletProcessor {
  constructor(options) {
    super(); const wanted = (options && options.processorOptions && options.processorOptions.rate) || 24000;
    this.step = Math.max(1, Math.round(sampleRate / wanted)); this.rate = sampleRate / this.step; this.sum = 0; this.count = 0; this.number = 0; this.fresh();
  }
  fresh() { this.piece = new Int16Array(Math.round(this.rate * PIECE_MS / 1000)); this.at = 0; }
  process(inputs) {
    const x = inputs[0][0]; if (!x) return true;
    for (let i = 0; i < x.length; i++) {
      this.sum += x[i]; if (++this.count < this.step) continue;
      this.piece[this.at++] = Math.max(-1, Math.min(1, this.sum / this.step)) * 32767; this.sum = 0; this.count = 0;
      if (this.at === this.piece.length) { this.port.postMessage({ rate: this.rate, n: this.number++, sound: this.piece.buffer }, [this.piece.buffer]); this.fresh(); }
    }
    return true;
  }
}
/* What matters is the least sound left waiting at any moment: anything above a small margin is delay for nothing.
 * Extra sound is removed by cutting out whole vocal cycles, which keeps the pitch and doesn't click. Running dry raises the
 * margin a little; a smooth stretch lowers it again. */
class CPReceive extends AudioWorkletProcessor {
  constructor() {
    super();
    this.size = 65536; this.ring = new Float32Array(this.size); this.have = new Map(); this.write = 0; this.read = 0; this.rate = 0; this.first = null;
    this.margin = 6; this.playing = false; this.level = 0; this.last = 0; this.low = Infinity; this.clock = 0; this.fade = 0; this.old = 0; this.dry = 0; this.cuts = 0; this.was = true; this.seam = 0; this.sinceCut = 0;
    this.port.onmessage = (e) => this.add(new Int16Array(e.data.sound), e.data.rate, e.data.n);
  }
  waiting() { return this.rate ? (this.write - this.read) / this.rate * 1000 : 0; }
  add(sound, rate, number) {
    if (rate !== this.rate || this.length !== sound.length) { this.rate = rate; this.length = sound.length; this.first = number; this.write = this.read = 0; this.have.clear(); this.playing = false; this.fade = 0; }
    const from = (number - this.first) * this.length, mask = this.size - 1;
    if (from + this.length <= this.read || from < 0) return; // too late to be heard
    if (from - this.read > this.size / 2) { this.first = number; this.write = this.read = 0; this.have.clear(); this.add(sound, rate, number); return; }
    // Pieces can be lost or swap places on Wi-Fi; a lost one is faded out.
    const edge = this.write ? this.ring[(this.write - 1) & mask] : 0; for (let k = this.write; k < from; k++) this.ring[k & mask] = edge;
    for (let i = 0; i < sound.length; i++) this.ring[(from + i) & mask] = sound[i] / 32768;
    this.write = Math.max(this.write, from + this.length); this.have.set(from / this.length, true);
    // After a very long stall, jump: cutting cycles would take too long.
    if (this.waiting() > 400) { this.read = this.write - (this.margin + 2 * PIECE_MS) / 1000 * this.rate; this.level = 0; this.fade = 0; }
  }
  at(position) { const mask = this.size - 1, whole = Math.floor(position), part = position - whole; return this.ring[whole & mask] * (1 - part) + this.ring[(whole + 1) & mask] * part; }
  // Skip ahead by the distance, 3 to 14 ms, at which the sound best matches itself.
  cut(spare) {
    const rate = this.rate, n = Math.round(rate * 0.005), most = Math.min(Math.round(rate * 0.014), Math.floor(spare / 1000 * rate)), least = Math.round(rate * 0.003), start = Math.floor(this.read), mask = this.size - 1;
    if (most < least || start + most + 2 * n > this.write) return;
    for (let k = Math.floor(start / this.length); k * this.length < start + most + 2 * n; k++) if (!this.have.has(k)) return; // not across a lost piece
    let best = -2, lag = 0, power = 0; const step = rate > 30000 ? 2 : 1;
    for (let i = 0; i < 2 * n; i += step) power += this.ring[(start + i) & mask] ** 2;
    for (let l = least; l <= most; l += step) {
      let same = 0, other = 1e-9; for (let i = 0; i < 2 * n; i += step) { const b = this.ring[(start + l + i) & mask]; same += this.ring[(start + i) & mask] * b; other += b * b; }
      const score = same / Math.sqrt(other * (power + 1e-9)); if (score > best) { best = score; lag = l; }
    }
    this.old = this.read; this.read += lag; this.fade = this.fadeLength = n; this.cuts++; this.sinceCut = 0;
  }
  process(inputs, outputs) {
    const out = outputs[0][0], blockMs = out.length / sampleRate * 1000; if (!this.rate) return true;
    const waiting = this.waiting(); this.sinceCut += blockMs; this.clock += blockMs;
    if (!this.playing && waiting >= this.margin + PIECE_MS) { this.playing = true; this.low = Infinity; this.clock = 0; }
    if (this.playing) {
      this.low = Math.min(this.low, waiting);
      const far = this.low - this.margin;
      if (!this.fade && this.sinceCut > 12 && ((far > 25 && this.clock > 40) || (far > 4 && this.clock > 250))) { this.cut(far); this.low = Infinity; this.clock = far > 25 ? 30 : 100; }
      else if (this.clock > 400) { this.low = Infinity; this.clock = 0; }
    }
    const pace = this.rate / sampleRate;
    for (let i = 0; i < out.length; i++) {
      if (this.playing && this.read + 1 >= this.write) { this.playing = false; this.margin = Math.min(60, this.margin + 6); this.dry++; }
      let heard = false;
      if (this.playing) {
        heard = this.have.has(Math.floor(this.read / this.length));
        let now = this.at(this.read); this.read += pace;
        if (this.fade > 0) { const g = this.fade / this.fadeLength; now = now * (1 - g) + this.at(this.old) * g; this.old += pace; this.fade = Math.max(0, this.fade - pace); }
        if (heard) { if (!this.was) this.seam = this.last - now; this.last = now + this.seam; this.seam *= 0.96; } // bends into the new sound after a gap
      }
      this.was = heard; this.level = heard ? Math.min(1, this.level + 0.01) : Math.max(0, this.level - 0.01); // gaps fade rather than click
      out[i] = this.last * this.level;
    }
    this.margin = Math.max(6, this.margin - blockMs * 0.002);
    if ((this.ticks = (this.ticks || 0) + 1) % 200 === 0) { this.port.postMessage({ waiting, dry: this.dry }); const past = this.read / this.length - 2; for (const k of this.have.keys()) if (k < past) this.have.delete(k); }
    return true;
  }
}
registerProcessor('cp-send', CPSend); registerProcessor('cp-receive', CPReceive);
