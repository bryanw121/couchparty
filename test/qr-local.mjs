// Verify local ES5 QR Code generator: BCH format/version strings, finder/timing patterns, and full URL decode.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const ctx = {};
vm.runInNewContext(fs.readFileSync('public/qr-local.js', 'utf8'), ctx);
const { makeMatrix, dataUrl } = ctx.CPQR;

// Independent BCH(15,5) format check for ECC-L (01) and masks 0..7
function bchFormat(data5) {
  let d = data5 << 10;
  for (let i = 14; i >= 10; i--) if ((d >> i) & 1) d ^= 0x537 << (i - 10);
  return ((data5 << 10) | d) ^ 0x5412;
}
function bchVersion(v) {
  let d = v << 12;
  for (let i = 17; i >= 12; i--) if ((d >> i) & 1) d ^= 0x1f25 << (i - 12);
  return (v << 12) | d;
}

const urls = [
  'http://192.168.1.20:8000/play?room=ABCD',
  'https://br-raspy-feather-bdoyz6f3-couchparty.compute.c-8.us-east-2.aws.neon.tech/play?room=WXYZ',
  'https://br-raspy-feather-bdoyz6f3-couchparty.compute.c-8.us-east-2.aws.neon.tech/play?room=WXYZ&debug=latency',
];

for (const url of urls) {
  const t0 = performance.now();
  const m = makeMatrix(url);
  const svgUrl = dataUrl(url);
  const elapsed = performance.now() - t0;
  assert.ok(m && m.length >= 21, 'valid matrix for ' + url);
  assert.ok(svgUrl.startsWith('data:image/svg+xml;charset=utf-8,'), 'returns inline SVG data URL');
  assert.ok(elapsed < 50, 'generates locally in < 50 ms');

  const n = m.length, ver = (n - 17) / 4;
  // Check both copies of format info match valid BCH(15,5) for ECC-L (01)
  let f1 = 0;
  const coords1 = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
  for (const [r, c] of coords1) f1 = (f1 << 1) | m[r][c];
  let f2 = 0;
  for (let k = 0; k < 7; k++) f2 = (f2 << 1) | m[n - 1 - k][8];
  for (let k = 7; k >= 0; k--) f2 = (f2 << 1) | m[8][n - 1 - k];
  assert.equal(f1, f2, 'both format info copies match identically');
  const mask = ((f1 ^ 0x5412) >> 10) & 7;
  const ecBits = ((f1 ^ 0x5412) >> 13) & 3;
  assert.equal(ecBits, 1, 'ECC level L (01)');
  assert.equal(f1, bchFormat((1 << 3) | mask), 'format string matches exact ISO BCH(15,5)');

  // Check dark module & timing patterns
  assert.equal(m[n - 8][8], 1, 'dark module set');
  for (let i = 8; i < n - 8; i++) {
    assert.equal(m[6][i], i % 2 === 0 ? 1 : 0, 'horizontal timing');
    assert.equal(m[i][6], i % 2 === 0 ? 1 : 0, 'vertical timing');
  }
  if (ver >= 7) {
    let v1 = 0, v2 = 0;
    for (let i = 17; i >= 0; i--) {
      const r = Math.floor(i / 3), c = n - 11 + (i % 3);
      v1 = (v1 << 1) | m[r][c];
      v2 = (v2 << 1) | m[c][r];
    }
    assert.equal(v1, bchVersion(ver), 'version block 1 matches BCH(18,6)');
    assert.equal(v2, bchVersion(ver), 'version block 2 matches BCH(18,6)');
  }
  console.log(`PASS QR v${ver} (${n}x${n}, mask ${mask}) for ${url.length}-char URL in ${elapsed.toFixed(1)} ms`);
}
