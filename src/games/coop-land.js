// The wide land around Lantern Isle's town: one baked height grid that both the rules and the picture read, so feet always meet the ground.
// West meadows, north highlands with the Peak, east pine forest, and three far islets, all around a bay with the town in the middle.
export const LAND = { x0: -132, x1: 132, z0: -160, z1: 100, step: 2 };
const NX = (LAND.x1 - LAND.x0) / LAND.step + 1, NZ = (LAND.z1 - LAND.z0) / LAND.step + 1;
const clamp = (n, a, b) => Math.max(a, Math.min(b, n)), smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, z) => { const i = Math.floor(x), j = Math.floor(z), u = smooth(0, 1, x - i), v = smooth(0, 1, z - j); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
export const fbm2 = (x, z) => noise(x, z) * 0.55 + noise(x * 2.1 + 9, z * 2.1) * 0.28 + noise(x * 4.3, z * 4.3 + 5) * 0.17;
const seg = (x, z, ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1); return Math.hypot(x - ax - dx * t, z - az - dz * t); };

// Level spots where something stands: [x, z, radius, height]
export const SPOTS = {
  gateW: [-45, 0, 7, -0.06], gateE: [43, 0, 7, -0.06], windmill: [-80, 4, 11, 6], stones: [-70, -90, 13, 5], village: [-24, -88, 11, 7], peak: [12, -114, 9, 34],
  temple: [78, -78, 14, 7], grove: [82, -16, 11, 4], farIsle: [0, 74, 9, 1.5], swIsle: [-60, 62, 7, 1], seIsle: [60, 60, 7, 1],
};
// The dirt road that links the places, west gate round to east gate.
export const ROAD = [[-40, 0], [-56, -2], [-70, 6], [-74, -14], [-92, -34], [-88, -62], [-74, -82], [-50, -92], [-26, -84], [-8, -84], [22, -78], [48, -86], [70, -76], [88, -58], [78, -36], [80, -20], [62, -6], [40, 0]];
const PEAKPATH = [[-12, -88], [-22, -104], [-24, -124], [-4, -138], [22, -136], [36, -122], [26, -112], [14, -112]], PEAKH = [6, 10, 16, 21, 26, 30, 33.4, 34];
export function roadDist(x, z) { let d = 99; for (let i = 1; i < ROAD.length; i++) d = Math.min(d, seg(x, z, ...ROAD[i - 1], ...ROAD[i])); for (let i = 1; i < PEAKPATH.length; i++) d = Math.min(d, seg(x, z, ...PEAKPATH[i - 1], ...PEAKPATH[i])); return d; }

function raw(x, z) {
  const wob = (fbm2(x * 0.026 + 3, z * 0.026) - 0.5) * 40 + (fbm2(x * 0.09, z * 0.09) - 0.5) * 9;
  // how far inside the coast a point is (negative = out at sea)
  let d = Math.max(36 - seg(x, z, -80, 14, -90, -80), 38 - seg(x, z, -86, -98, 84, -104), 34 - seg(x, z, 84, -90, 82, 12)) + wob;
  d = Math.max(d, 17 - Math.hypot(x, z - 74) + wob * 0.25, 13 - Math.hypot(x + 60, z - 62) + wob * 0.2, 13 - Math.hypot(x - 60, z - 60) + wob * 0.2);
  d = Math.min(d, Math.hypot(x + 104, z + 48) - 11); // lagoon
  // the town keeps its own bay
  const bx = Math.max(Math.abs(x) - 40, 0), bz = Math.max(-52 - z, z - 34, 0); if (bx === 0 && bz === 0) d = Math.min(d, -3); else d = Math.min(d, Math.hypot(bx, bz) - 1.5);
  d = Math.min(d, x - LAND.x0 - 5, LAND.x1 - 5 - x, z - LAND.z0 - 5, LAND.z1 - 5 - z);
  let h = d < 0 ? Math.max(-6, -1.75 + d * 0.4) : -1.75 + clamp(d, 0, 8) * 0.17 + smooth(6, 24, d) * 2.1 + smooth(6, 30, d) * (fbm2(x * 0.035 + 4, z * 0.035) * 9 - 1.6);
  // the Peak: a walkable spiral up its back, a sheer face over the town
  const px = x - 12, pz = z + 114, r = Math.hypot(px, pz * (pz > 0 ? 1.5 : 0.95)); if (d > 0) h = Math.max(h, 34 * (1 - smooth(4, 48, r)) + (fbm2(x * 0.16, z * 0.16) - 0.5) * 5 * smooth(8, 20, r) * (1 - smooth(34, 50, r)));
  let pd = 99, ph = 0; for (let i = 1; i < PEAKPATH.length; i++) { const [ax, az] = PEAKPATH[i - 1], [bx2, bz2] = PEAKPATH[i], dx = bx2 - ax, dz = bz2 - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz), 0, 1), q = Math.hypot(x - ax - dx * t, z - az - dz * t); if (q < pd) { pd = q; ph = PEAKH[i - 1] + (PEAKH[i] - PEAKH[i - 1]) * t; } }
  h += (ph - h) * (1 - smooth(3, 8, pd));
  if (d > 0) { const k = 1 - smooth(1.5, 7, roadDist(x, z)); if (pd > 8 && h < 14) h += (Math.min(h, 1.2 + (h - 1.2) * 0.72) - h) * k; }
  for (const [sx, sz, sr, sh] of Object.values(SPOTS)) { const q = Math.hypot(x - sx, z - sz); if (q < sr + 9) h += (sh - h) * (1 - smooth(sr, sr + 9, q)); }
  return h;
}
let grid = null;
export function landGrid() { if (!grid) { grid = new Float32Array(NX * NZ); for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) grid[j * NX + i] = raw(LAND.x0 + i * LAND.step, LAND.z0 + j * LAND.step); } return { h: grid, NX, NZ }; }
// Height on the same triangles the picture draws (each square split from its near-left to its far-right corner).
export function landAt(x, z) {
  const g = landGrid().h, u = clamp((x - LAND.x0) / LAND.step, 0, NX - 1.001), v = clamp((z - LAND.z0) / LAND.step, 0, NZ - 1.001), i = Math.floor(u), j = Math.floor(v), fx = u - i, fz = v - j, k = j * NX + i, a = g[k], b = g[k + 1], c = g[k + NX], d = g[k + NX + 1];
  return fx > fz ? a + (b - a) * fx + (d - b) * fz : a + (d - c) * fx + (c - a) * fz;
}
export function slopeAt(x, z) { const e = 0.9; return [(landAt(x + e, z) - landAt(x - e, z)) / (2 * e), (landAt(x, z + e) - landAt(x, z - e)) / (2 * e)]; }

// Trees and boulders, placed once from a fixed seed: clear of roads, clearings and cliffs.
export function scatter() {
  let n = 4242; const R = () => (n = (n * 16807) % 2147483647) / 2147483647; const trees = [], rocks = [], taken = [];
  const free = (x, z, r, gap) => { const h = landAt(x, z); if (h < 0.5 || Math.hypot(...slopeAt(x, z)) > 0.75 || roadDist(x, z) < 3.4 + r) return false; for (const [sx, sz, sr] of Object.values(SPOTS)) if (Math.hypot(x - sx, z - sz) < sr + 1 + r) return false; return taken.every(([a, b, q]) => Math.hypot(a - x, b - z) > gap + q); };
  for (let k = 0; k < 5200 && trees.length < 460; k++) { const x = LAND.x0 + R() * 264, z = LAND.z0 + R() * 260, east = smooth(30, 60, x), north = smooth(-55, -85, z), wood = fbm2(x * 0.06 + 20, z * 0.06); if (R() > (east > 0.5 ? 0.95 : north > 0.5 ? (wood > 0.5 ? 0.6 : 0.12) : wood > 0.55 ? 0.42 : 0.1)) continue; if (!free(x, z, 0.8, 1.7)) continue; const pine = east > 0.5 || (north > 0.5 && R() < 0.8); trees.push([x, landAt(x, z), z, 0.8 + R() * 0.7, pine ? 2 : 0]); taken.push([x, z, 1]); }
  for (let k = 0; k < 1500 && rocks.length < 70; k++) { const x = LAND.x0 + R() * 264, z = LAND.z0 + R() * 260, s = 0.9 + R() * 1.5; if (!free(x, z, s, s)) continue; rocks.push([x, landAt(x, z), z, s]); taken.push([x, z, s]); }
  return { trees, rocks };
}
