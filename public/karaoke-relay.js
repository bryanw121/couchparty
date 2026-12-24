/* The backup route for a voice when the phone and the TV can't connect directly: the room server passes it along.
 * Two AudioWorklets. cp-send cuts the mic into 20 ms pieces of 16-bit sound; cp-receive plays them on the TV. */
const PIECE_MS = 20, RELAY_RATE = 24000;
class CPSend extends AudioWorkletProcessor {
  constructor() { super(); this.step = Math.max(1, Math.round(sampleRate / RELAY_RATE)); this.rate = sampleRate / this.step; this.fresh(); this.sum = 0; this.count = 0; }
  fresh() { this.piece = new Int16Array(Math.round(this.rate * PIECE_MS / 1000)); this.at = 0; }
  process(inputs) {
    const x = inputs[0][0]; if (!x) return true;
    for (let i = 0; i < x.length; i++) {
      this.sum += x[i]; if (++this.count < this.step) continue;
      this.piece[this.at++] = Math.max(-1, Math.min(1, this.sum / this.step)) * 32767; this.sum = 0; this.count = 0;
      if (this.at === this.piece.length) { this.port.postMessage({ rate: this.rate, sound: this.piece.buffer }, [this.piece.buffer]); this.fresh(); }
    }
    return true;
  }
}
// Holds back only as much sound as the connection has needed lately: more after a gap, slowly less while it's smooth.
class CPReceive extends AudioWorkletProcessor {
  constructor() {
    super();
    this.size = 65536; this.ring = new Float32Array(this.size); this.write = 0; this.read = 0; this.rate = RELAY_RATE;
    this.hold = 30; this.playing = false; this.level = 0; this.smooth = 0;
    this.port.onmessage = (e) => this.add(new Int16Array(e.data.sound), e.data.rate);
  }
  waiting() { return (this.write - this.read) / this.rate * 1000; }
  add(sound, rate) {
    this.rate = rate; const mask = this.size - 1;
    for (let i = 0; i < sound.length; i++) this.ring[this.write++ & mask] = sound[i] / 32768;
    // A burst after a stall would leave the voice late for good, so the oldest sound is thrown away.
    if (this.waiting() > this.hold + 80) { this.read = this.write - this.hold / 1000 * this.rate; this.level = 0; }
  }
  process(inputs, outputs) {
    const out = outputs[0][0], mask = this.size - 1, waiting = this.waiting();
    if (!this.playing && waiting >= this.hold) { this.playing = true; this.level = 0; }
    // Up to 1% faster or slower keeps the wait near its target, too little to hear.
    const pace = this.rate / sampleRate * (1 + Math.max(-0.01, Math.min(0.01, (waiting - PIECE_MS / 2 - this.hold) / 2000)));
    for (let i = 0; i < out.length; i++) {
      if (this.playing && this.read + 2 >= this.write) { this.playing = false; this.hold = Math.min(150, this.hold + 15); this.smooth = 0; }
      if (this.playing) {
        const whole = Math.floor(this.read), part = this.read - whole;
        this.last = this.ring[whole & mask] * (1 - part) + this.ring[(whole + 1) & mask] * part; this.read += pace;
        this.level = Math.min(1, this.level + 0.01); // fades in and out, so gaps don't click
      } else this.level = Math.max(0, this.level - 0.01);
      out[i] = (this.last || 0) * this.level;
    }
    this.smooth += out.length / sampleRate; if (this.smooth > 5) { this.smooth = 0; this.hold = Math.max(30, this.hold - 5); }
    if ((this.ticks = (this.ticks || 0) + 1) % 200 === 0) this.port.postMessage(waiting);
    return true;
  }
}
registerProcessor('cp-send', CPSend); registerProcessor('cp-receive', CPReceive);
