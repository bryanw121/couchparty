export type Instrument = 'piano' | 'marimba' | 'brass' | 'strings' | 'bass';

// Rich harmonic instrument synthesis for energetic Mario-Kart-inspired course arrangements.
export function instrumentSamples(kind: Instrument, frequency: number, duration: number, sampleRate = 44100) {
  const length = Math.max(0.08, Math.min(5, duration));
  const tail = kind === 'strings' ? 0.16 : 0.12;
  const total = Math.ceil((length + tail) * sampleRate);
  const samples = new Float32Array(total);
  const nyquist = sampleRate * 0.45;

  for (let i = 0; i < total; i++) {
    const t = i / sampleRate;
    const p = 2 * Math.PI * frequency * t;
    const attack =
      kind === 'strings'
        ? 1 - Math.exp(-t / 0.09)
        : kind === 'brass'
          ? 1 - Math.exp(-t / 0.022)
          : 1 - Math.exp(-t / 0.003);
    const release = Math.max(0, Math.min(1, (length + tail - t) / tail));
    let value = 0;
    let decay = 1;

    if (kind === 'piano') {
      // Bright fusion grand / electric-grand piano with crisp hammer attack & warm body
      const h2 = frequency * 2 < nyquist ? 0.44 * Math.sin(p * 2.001) * Math.exp(-t * 3.8) : 0;
      const h3 = frequency * 3 < nyquist ? 0.24 * Math.sin(p * 3.003) * Math.exp(-t * 6.5) : 0;
      const h4 = frequency * 4 < nyquist ? 0.14 * Math.sin(p * 4.006) * Math.exp(-t * 10) : 0;
      const h5 = frequency * 5 < nyquist ? 0.08 * Math.sin(p * 5.01) * Math.exp(-t * 15) : 0;
      const shimmer = 0.22 * Math.sin(p * 0.9985) + 0.22 * Math.sin(p * 1.0015);
      value = 0.65 * Math.sin(p) + shimmer + h2 + h3 + h4 + h5;
      decay = 0.22 + 0.78 * Math.exp((-t * 2.3) / length);
    } else if (kind === 'marimba') {
      // Sunny coastal marimba / steel-pan hybrid: woody fundamental + bright ringing overtone
      const h2 = frequency * 2 < nyquist ? 0.26 * Math.sin(p * 2.0) * Math.exp(-t * 9) : 0;
      const h4 = frequency * 3.98 < nyquist ? 0.34 * Math.sin(p * 3.98) * Math.exp(-t * 11) : 0;
      const h9 = frequency * 9.2 < nyquist ? 0.11 * Math.sin(p * 9.2) * Math.exp(-t * 24) : 0;
      value = Math.sin(p) + h2 + h4 + h9;
      decay = Math.exp((-t * 3.4) / length);
    } else if (kind === 'brass') {
      // Big-band horn section: brassy harmonic bloom + ensemble detune + expressive vibrato
      const bloom = 0.35 + 0.65 * (1 - Math.exp(-t / 0.045));
      const vib = Math.sin(2 * Math.PI * 5.6 * t) * 0.006 * Math.min(1, t * 4);
      const p1 = p * (1 + vib);
      let horn = 0;
      for (let k = 1; k <= 7; k++) {
        if (frequency * k >= nyquist) break;
        const w = k === 1 ? 0.85 : (bloom * 0.95) / Math.pow(k, 1.15);
        horn += w * Math.sin(p1 * k);
      }
      // Second ensemble horn slightly detuned for wide Mario Kart big-band feel
      const detune = 0.32 * Math.sin(p1 * 1.004) + (frequency * 2 < nyquist ? 0.18 * bloom * Math.sin(p1 * 2.008) : 0);
      value = (horn + detune) * 0.62;
      decay = 0.76 + 0.24 * Math.exp(-t * 6);
    } else if (kind === 'strings') {
      // Lush 3-voice ensemble strings with warm vibrato
      const vib = Math.sin(2 * Math.PI * 5.1 * t) * 0.004;
      const p1 = p * (1 + vib);
      value =
        0.42 * (Math.sin(p1 * 0.996) + Math.sin(p1) + Math.sin(p1 * 1.004)) +
        (frequency * 2 < nyquist ? 0.22 * Math.sin(p1 * 2) : 0) +
        (frequency * 3 < nyquist ? 0.11 * Math.sin(p1 * 3) : 0) +
        (frequency * 4 < nyquist ? 0.05 * Math.sin(p1 * 4) : 0);
      decay = 0.85;
    } else if (kind === 'bass') {
      // Funky slap / electric bass: punchy round sub + snappy finger/slap transient
      const pluck = Math.exp(-t * 14);
      const h2 = frequency * 2 < nyquist ? (0.36 + 0.32 * pluck) * Math.sin(p * 2) : 0;
      const h3 = frequency * 3 < nyquist ? 0.24 * pluck * Math.sin(p * 3) : 0;
      const h4 = frequency * 4 < nyquist ? 0.15 * pluck * Math.sin(p * 4) : 0;
      value = 0.85 * Math.sin(p) + h2 + h3 + h4;
      decay = Math.exp((-t * 1.8) / length);
    }

    samples[i] = Math.max(-0.95, Math.min(0.95, value * attack * release * decay * 0.56));
  }

  samples[0] = 0;
  samples[total - 1] = 0;
  return samples;
}
