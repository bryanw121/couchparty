/* Instant local QR Code (ISO/IEC 18004, Byte mode, ECC Level L, Versions 1-10) -> SVG data URL. Zero network requests, ES5 compatible. */
var CPQR = (function () {
  var EXP = [], LOG = [];
  (function () {
    var x = 1, i;
    for (i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 285; }
    for (i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  })();
  function gfMul(a, b) { return a && b ? EXP[LOG[a] + LOG[b]] : 0; }
  function rsGen(deg) {
    var p = [1], i, j, next;
    for (i = 0; i < deg; i++) {
      next = [];
      for (j = 0; j <= p.length; j++) next[j] = 0;
      for (j = 0; j < p.length; j++) { next[j] ^= p[j]; next[j + 1] ^= gfMul(p[j], EXP[i]); }
      p = next;
    }
    return p;
  }
  function rsRem(data, deg) {
    var gen = rsGen(deg), res = [], i, j, f;
    for (i = 0; i < deg; i++) res[i] = 0;
    for (i = 0; i < data.length; i++) {
      f = data[i] ^ res.shift();
      res.push(0);
      if (f) for (j = 0; j < deg; j++) res[j] ^= gfMul(gen[j + 1], f);
    }
    return res;
  }
  /* Version 1..10 ECC-L specs: [totalDataBytes, ecBytesPerBlock, g1Blocks, g1Data, g2Blocks, g2Data, alignCoords] */
  var SPEC = [
    null,
    [19, 7, 1, 19, 0, 0, []],
    [34, 10, 1, 34, 0, 0, [6, 18]],
    [55, 15, 1, 55, 0, 0, [6, 22]],
    [80, 20, 1, 80, 0, 0, [6, 26]],
    [108, 26, 1, 108, 0, 0, [6, 30]],
    [136, 18, 2, 68, 0, 0, [6, 34]],
    [156, 20, 2, 78, 0, 0, [6, 22, 38]],
    [194, 24, 2, 97, 0, 0, [6, 24, 42]],
    [232, 30, 2, 116, 0, 0, [6, 26, 46]],
    [274, 18, 2, 68, 2, 69, [6, 28, 50]]
  ];
  /* Precomputed 15-bit format strings for ECC-L (01) and masks 0..7 */
  var FORMAT_L = [0x77c4, 0x72f3, 0x7daa, 0x789d, 0x662f, 0x6318, 0x6c41, 0x6976];
  /* Precomputed 18-bit version strings for versions 7..10 */
  var VER_BITS = { 7: 0x07c94, 8: 0x085bc, 9: 0x09a99, 10: 0x0a4d3 };

  function toUtf8(str) {
    var out = [], i, c;
    for (i = 0; i < str.length; i++) {
      c = str.charCodeAt(i);
      if (c < 128) out.push(c);
      else if (c < 2048) out.push(192 | (c >> 6), 128 | (c & 63));
      else out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
    }
    return out;
  }

  function makeMatrix(text) {
    var bytes = toUtf8(String(text || '')), ver = 1, sp, lenBits;
    while (ver <= 10) {
      sp = SPEC[ver];
      lenBits = ver < 10 ? 8 : 16;
      if (bytes.length + (4 + lenBits) / 8 <= sp[0]) break;
      ver++;
    }
    if (ver > 10) return null;
    sp = SPEC[ver];
    var size = ver * 4 + 17, totalData = sp[0], ecLen = sp[1];

    /* Build bit stream: 0100 (Byte mode) + length + payload + terminator + padding */
    var bits = [], i, j, b;
    function pushBits(val, n) { for (var k = n - 1; k >= 0; k--) bits.push((val >> k) & 1); }
    pushBits(4, 4);
    pushBits(bytes.length, ver < 10 ? 8 : 16);
    for (i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);
    var cap = totalData * 8;
    for (i = 0; i < 4 && bits.length < cap; i++) bits.push(0);
    while (bits.length % 8) bits.push(0);
    var pad = [0xec, 0x11], pi = 0;
    while (bits.length < cap) { pushBits(pad[pi++ & 1], 8); }

    var cw = [];
    for (i = 0; i < bits.length; i += 8) {
      b = 0; for (j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      cw.push(b);
    }

    /* Split into blocks, compute RS ECC, interleave */
    var dataBlocks = [], ecBlocks = [], off = 0, maxD = 0;
    function addGroup(count, dLen) {
      for (var g = 0; g < count; g++) {
        var blk = cw.slice(off, off + dLen); off += dLen;
        dataBlocks.push(blk);
        ecBlocks.push(rsRem(blk, ecLen));
        if (dLen > maxD) maxD = dLen;
      }
    }
    addGroup(sp[2], sp[3]);
    addGroup(sp[4], sp[5]);
    var stream = [];
    for (i = 0; i < maxD; i++) for (j = 0; j < dataBlocks.length; j++) if (i < dataBlocks[j].length) stream.push(dataBlocks[j][i]);
    for (i = 0; i < ecLen; i++) for (j = 0; j < ecBlocks.length; j++) stream.push(ecBlocks[j][i]);

    /* Prepare base grid: -1 empty, 0 light, 1 dark; func marks fixed function modules */
    var grid = [], func = [];
    for (i = 0; i < size; i++) {
      grid[i] = []; func[i] = [];
      for (j = 0; j < size; j++) { grid[i][j] = 0; func[i][j] = 0; }
    }
    function setF(r, c, v) { if (r >= 0 && r < size && c >= 0 && c < size) { grid[r][c] = v ? 1 : 0; func[r][c] = 1; } }
    function finder(r0, c0) {
      for (var dr = -1; dr <= 7; dr++) for (var dc = -1; dc <= 7; dc++) {
        var v = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setF(r0 + dr, c0 + dc, v);
      }
    }
    finder(0, 0); finder(0, size - 7); finder(size - 7, 0);
    /* Timing patterns */
    for (i = 8; i < size - 8; i++) { setF(6, i, i % 2 === 0); setF(i, 6, i % 2 === 0); }
    /* Alignment patterns */
    var ac = sp[6];
    for (i = 0; i < ac.length; i++) for (j = 0; j < ac.length; j++) {
      var ar = ac[i], acc = ac[j];
      if ((ar === 6 && acc === 6) || (ar === 6 && acc === size - 7) || (ar === size - 7 && acc === 6)) continue;
      for (var dr = -2; dr <= 2; dr++) for (var dc = -2; dc <= 2; dc++) {
        setF(ar + dr, acc + dc, Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0));
      }
    }
    /* Reserve format info + set mandatory dark module */
    for (i = 0; i < 9; i++) { if (i !== 6) { setF(8, i, 0); setF(i, 8, 0); } }
    for (i = 0; i < 8; i++) { setF(8, size - 1 - i, 0); setF(size - 1 - i, 8, 0); }
    setF(size - 8, 8, 1);
    /* Version info for >= 7 */
    if (ver >= 7) {
      var vb = VER_BITS[ver];
      for (i = 0; i < 18; i++) {
        var bit = (vb >> i) & 1, r = Math.floor(i / 3), c = size - 11 + (i % 3);
        setF(r, c, bit); setF(c, r, bit);
      }
    }

    /* Place data bits in upward/downward 2-column zig-zag */
    var bitIdx = 0, totalBits = stream.length * 8, up = true;
    for (var col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (var rowStep = 0; rowStep < size; rowStep++) {
        var row = up ? size - 1 - rowStep : rowStep;
        for (var dx = 0; dx < 2; dx++) {
          var cc = col - dx;
          if (!func[row][cc]) {
            var bitVal = bitIdx < totalBits ? (stream[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1 : 0;
            grid[row][cc] = bitVal;
            bitIdx++;
          }
        }
      }
      up = !up;
    }

    function applyFormat(g, mask) {
      var f = FORMAT_L[mask], k, v;
      for (k = 0; k <= 5; k++) g[8][k] = (f >> (14 - k)) & 1;
      g[8][7] = (f >> 8) & 1; g[8][8] = (f >> 7) & 1; g[7][8] = (f >> 6) & 1;
      for (k = 9; k < 15; k++) g[14 - k][8] = (f >> (14 - k)) & 1;
      for (k = 0; k < 8; k++) g[8][size - 1 - k] = (f >> k) & 1;
      for (k = 0; k < 7; k++) g[size - 1 - k][8] = (f >> (14 - k)) & 1;
    }
    function maskBit(m, r, c) {
      switch (m) {
        case 0: return (r + c) % 2 === 0;
        case 1: return r % 2 === 0;
        case 2: return c % 3 === 0;
        case 3: return (r + c) % 3 === 0;
        case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
        case 5: return ((r * c) % 2 + (r * c) % 3) === 0;
        case 6: return (((r * c) % 2 + (r * c) % 3) % 2) === 0;
        default: return (((r + c) % 2 + (r * c) % 3) % 2) === 0;
      }
    }
    function score(g) {
      var pen = 0, r, c, run, dark = 0;
      for (r = 0; r < size; r++) {
        run = 1;
        for (c = 1; c < size; c++) { if (g[r][c] === g[r][c - 1]) run++; else { if (run >= 5) pen += run - 2; run = 1; } }
        if (run >= 5) pen += run - 2;
      }
      for (c = 0; c < size; c++) {
        run = 1;
        for (r = 1; r < size; r++) { if (g[r][c] === g[r - 1][c]) run++; else { if (run >= 5) pen += run - 2; run = 1; } }
        if (run >= 5) pen += run - 2;
      }
      for (r = 0; r < size - 1; r++) for (c = 0; c < size - 1; c++) {
        var s = g[r][c] + g[r][c + 1] + g[r + 1][c] + g[r + 1][c + 1];
        if (s === 0 || s === 4) pen += 3;
      }
      for (r = 0; r < size; r++) for (c = 0; c < size; c++) dark += g[r][c];
      pen += Math.floor(Math.abs(dark * 20 / (size * size) - 10)) * 10;
      return pen;
    }

    var best = null, bestScore = 1e9, m;
    for (m = 0; m < 8; m++) {
      var cand = [];
      for (i = 0; i < size; i++) {
        cand[i] = [];
        for (j = 0; j < size; j++) cand[i][j] = func[i][j] ? grid[i][j] : (grid[i][j] ^ (maskBit(m, i, j) ? 1 : 0));
      }
      applyFormat(cand, m);
      var sc = score(cand);
      if (sc < bestScore) { bestScore = sc; best = cand; }
    }
    return best;
  }

  function dataUrl(text) {
    var m = makeMatrix(text);
    if (!m) return '';
    var n = m.length, pad = 2, view = n + pad * 2, d = '', r, c;
    for (r = 0; r < n; r++) for (c = 0; c < n; c++) if (m[r][c]) d += 'M' + (c + pad) + ',' + (r + pad) + 'h1v1h-1z';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + view + ' ' + view + '" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  return { makeMatrix: makeMatrix, dataUrl: dataUrl };
})();
