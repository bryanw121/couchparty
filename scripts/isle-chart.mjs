// Draws public/isle-assets/chart.webp, the phone's map of Lantern Isle, from the game's own land. Run again if the land changes:
//   node scripts/isle-chart.mjs   (needs ffmpeg)
import { spawnSync } from 'node:child_process';
import { LAND, landAt, roadDist } from '../src/games/isle-land.js';
import { makeIsle } from '../src/games/isle-map.js';

const SCALE = 8, W = (LAND.x1 - LAND.x0) * SCALE, H = (LAND.z1 - LAND.z0) * SCALE, px = Buffer.alloc(W * H * 3);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const SEA = [24, 78, 100];
for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
  const x = LAND.x0 + i / SCALE, z = LAND.z0 + j / SCALE, y = landAt(x, z); let c = SEA;
  if (y >= -1.6) {
    const slope = landAt(x + 2, z) - landAt(x - 2, z) + landAt(x, z + 2) - landAt(x, z - 2), light = clamp(1 - slope * 0.07, 0.6, 1.4);
    c = (y > -0.6 && roadDist(x, z) < 1.5 ? [214, 176, 116] : y < 0.3 ? [222, 196, 142] : y > 17 ? [150, 138, 120] : [104 - y, 128 + y, 66]).map((v) => clamp(v * light, 0, 255));
  }
  px.set(c, (j * W + i) * 3);
}
const hex = (s) => [1, 3, 5].map((k) => parseInt(s.slice(k, k + 2), 16));
for (const p of makeIsle().platforms) {
  if (p.h < 1 || p.kind === 'boulder' || Math.abs(p.x) > 40) continue;
  const top = p.y + p.h / 2, c = hex(p.kind === 'wood' ? '#7a5a40' : top > 6 ? '#c8684a' : top > 3 ? '#cda27c' : p.kind === 'grass' ? '#86984a' : '#bfae95');
  for (let j = Math.round((p.z - p.d / 2 - LAND.z0) * SCALE); j < (p.z + p.d / 2 - LAND.z0) * SCALE; j++) for (let i = Math.round((p.x - p.w / 2 - LAND.x0) * SCALE); i < (p.x + p.w / 2 - LAND.x0) * SCALE; i++) px.set(c, (j * W + i) * 3);
}
const out = new URL('../public/isle-assets/chart.webp', import.meta.url).pathname;
const r = spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${W}x${H}`, '-i', '-', '-vf', `scale=${W / 2}:${H / 2}:flags=area`, '-c:v', 'libwebp', '-quality', '82', out], { input: px, stdio: ['pipe', 'inherit', 'inherit'] });
process.exit(r.status ?? 1);
