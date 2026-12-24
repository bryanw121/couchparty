/* Clap test: one phone microphone hears a clap twice, first in the room and then from the TV.
 * The gap is the whole mic -> Wi-Fi -> TV -> speaker delay, timed on a single clock.
 * It includes the sound's trip back through the air, about 3 ms per metre. */
(function () {
  var MIN = 25, MAX = 700; // ms searched for the TV's copy; anything closer is the room itself
  function flux(samples, rate) {
    var hop = Math.round(rate / 1000), n = Math.floor(samples.length / hop), energy = new Float32Array(n), rise = new Float32Array(n), i, j, prior = 0;
    for (i = 0; i < n; i++) { // energy per millisecond of the first difference, which favours the click over hum
      var sum = 0;
      for (j = i * hop; j < (i + 1) * hop; j++) { var d = samples[j] - prior; prior = samples[j]; sum += d * d; }
      energy[i] = sum / hop;
    }
    for (i = 12; i < n - 2; i++) {
      var before = 0;
      for (j = i - 12; j < i - 1; j++) before = Math.max(before, energy[j]);
      rise[i] = Math.max(0, (energy[i] + energy[i + 1] + energy[i + 2]) / 3 - before);
    }
    return rise;
  }
  function peak(list, from, to) { var at = from; for (var i = from; i < Math.min(to, list.length); i++) if (list[i] > list[at]) at = i; return at; }
  function median(list) { var s = list.slice().sort(function (a, b) { return a - b; }); return s[Math.floor(s.length / 2)]; }
  function measure(samples, rate) {
    var rise = flux(samples, rate), top = rise[peak(rise, 0, rise.length)] || 0, floor = 1e-9, gaps = [], claps = 0, i = 0;
    for (var k = 0; k < rise.length; k++) floor += rise[k] / rise.length / 20;
    if (top < 1e-6) return { claps: 0, ms: null };
    while (i < rise.length) {
      if (rise[i] < top * 0.12) { i++; continue; }
      if (i + MAX + 20 > rise.length) break; // still waiting for this clap's copy
      var direct = peak(rise, i, i + 15), copy = peak(rise, direct + MIN, direct + MAX);
      claps++;
      if (rise[copy] > Math.max(rise[direct] * 0.0008, floor * 3)) gaps.push(copy - direct);
      i = direct + MAX;
    }
    // One stray noise must not become a number: at least three claps, and most of them, have to agree.
    if (gaps.length < 3) return { claps: claps, ms: null };
    var mid = median(gaps), close = gaps.filter(function (g) { return Math.abs(g - mid) <= 15; });
    return { claps: claps, ms: close.length >= 3 && close.length > claps / 2 ? median(close) : null };
  }
  window.CPClap = { measure: measure };
}());
