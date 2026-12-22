// Lantern Isle: the open map (chapter 4, prototype). Pure data plus the lookup helpers the rules share.
// x runs right, z runs toward the camera, y is up; every height below is the top you walk on.
export const SEA_Y = -1.6;
const box = (id, x0, x1, z0, z1, top, kind = 'stone', extra = {}) => { const h = Math.max(1, top + 4); return { id, x: (x0 + x1) / 2, z: (z0 + z1) / 2, y: top - h / 2, w: x1 - x0, d: z1 - z0, h, kind, ...extra }; };
const thin = (id, x0, x1, z0, z1, top, kind, extra = {}) => ({ id, x: (x0 + x1) / 2, z: (z0 + z1) / 2, y: top - 0.2, w: x1 - x0, d: z1 - z0, h: 0.4, kind, ...extra });
const STEP = 1 / 3;

export function makeIsle() {
  const platforms = [
    // lower harbour
    box('plaza', -13, 13, -8, 11, 0, 'tiles'), box('yard', -38, -30, -9, 8, 0, 'tiles'), box('fish', -32, -20, -19, -12, 0, 'wood'),
    box('jetty1', -30, -13, -1.6, 1.6, 0, 'wood'), box('jetty2', -24, -21, 1.6, 12, 0, 'wood'), box('jetty3', -28, -25, -12, -1.6, 0, 'wood'),
    box('canal', 13, 17, 0, 3, 0, 'wood'), box('mill', 17, 36, -8, 9, 0, 'floor'),
    // town: terrace, rooftops
    box('terrace', -20, 13, -22, -8, 4, 'floor'), box('court', -9, 2, -31, -22, 4, 'floor'), box('roofW', -20, -9, -31, -22, 8, 'roof'), box('roofE', 2, 13, -31, -22, 8, 'roof'), box('millTop', 26, 36, -18, -8, 8, 'roof'),
    // sea
    box('isleW', -15, -7, 19, 25, 0, 'grass'), box('wreck', 3, 17, 20, 29, 0, 'grass'), box('isleE', 25, 32, 18, 24, 0, 'grass'), box('stackE', 27.4, 29.6, 18.4, 20.4, 2.4, 'rock'),
    // the lighthouse rock and the two ways to it, which rise once all three lamps burn
    box('light', 20, 38, -44, -22, 8, 'floor'),
    thin('causeW', 13, 20, -24.8, -22.4, 8, 'cause', { active: false }), thin('causeS', 29, 32, -22, -18, 8, 'cause', { active: false }),
    thin('rainbow', -9, 2, -27.4, -24.6, 8, 'rainbow', { active: false }),
    // moving pieces
    thin('raft', -5.6, -2.4, 11.5, 14.7, -0.25, 'raft'), thin('lift', 29.6, 32.4, -7.9, -5.2, 0.05, 'lift'),
  ];
  for (let k = 1; k <= 12; k++) platforms.push(box('gs' + k, -3.2, 3.2, -8, -2.6 - (k - 1) * 0.45, k * STEP, 'step'), box('ws' + k, -25.6 + (k - 1) * 0.47, -20, -18.6, -15, k * STEP, 'step'));
  // sunflower leaves: only there while the flower is awake
  [[-12.2, -20.6, 5.3], [-14.6, -20.4, 6.7]].forEach(([x, z, y], i) => platforms.push(thin('leaf' + i, x - 0.95, x + 0.95, z - 0.95, z + 0.95, y, 'leaf', { active: false })));
  // every solid block is also a wall up to just under its lip, so heights have to be climbed, not walked into
  const walls = platforms.filter((p) => p.h >= 1 && p.y + p.h / 2 > 0.4 || p.h > 3).map((p) => ({ id: 'w_' + p.id, x: p.x, z: p.z, w: p.w - 0.6, d: p.d - 0.6, y: p.y - p.h / 2, h: p.h - 0.4, open: false, light: p.y + p.h / 2 > 1.2 }));
  const wall = (id, x0, x1, z0, z1, y, h, extra) => walls.push({ id, x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0, d: z1 - z0, y, h, open: false, light: true, prop: true, ...extra });
  wall('fountain', -1.7, 1.7, 2.3, 5.7, 0, 1.1, { light: false }); wall('hull', 6.4, 9.2, 21, 25.6, 0, 3.2); wall('ribs', 10.4, 13.9, 23.4, 24.2, 0, 2.6);
  wall('houseA', -8.4, -4.2, -30.8, -27, 4, 5); wall('houseB', -2.6, 1.6, -30.8, -27.4, 4, 4.4); wall('shed', -37.6, -33.2, -8.6, -4.6, 0, 4.4); wall('tower', -19.6, -17, -13, -10.4, 4, 6); wall('millhouse', 18, 23, -7.6, -4.4, 0, 5.4);
  wall('nicheL', 15.9, 16.3, -33, -31, 8, 3); wall('nicheR', 18.7, 19.1, -33, -31, 8, 3);
  wall('crane', -32.5, -31.1, 2.7, 4.1, 0, 5, { light: false });
  const springs = [{ x: -9, y: 1.5, z: -6.6, r: 1.25, power: 13.6, awning: true }, { x: -31.2, y: 1.5, z: -6.8, r: 1.25, power: 14.8, awning: true }, { x: 20, y: 1.5, z: 6.4, r: 1.25, power: 14.8, awning: true }];
  springs.forEach((q, i) => wall('stall' + i, q.x - 1.2, q.x + 1.2, q.z - 0.9, q.z - 0.1, 0, 0.7, { light: false }));
  // [x, y, z, size, cypress] and lamp posts: thin, but solid
  const trees = [[-11, 0, 8.6, 1.1, 0], [11, 0, 8.2, 1, 0], [-6.6, 0, -6.9, 0.75, 1], [6.6, 0, -6.9, 0.75, 1], [-18.8, 4, -20.8, 0.9, 1], [8.6, 4, -20.9, 0.8, 1], [-1, 4, -22.6, 1.1, 0], [-10.8, 0, 22, 1.2, 0], [31, 0, 19.2, 0.9, 0], [4.2, 0, 21.4, 0.7, 1], [34.6, 0, -6.8, 0.8, 1], [21.4, 8, -42.6, 1, 1], [36.6, 8, -42.6, 1, 1], [23.6, 8, -43, 0.8, 1], [-37, 0, 2, 1, 0], [12, 8, -30.2, 0.6, 1]];
  const posts = [[-12.4, 0, -7.2], [-12.4, 0, 1.9], [-12.4, 0, 10.4], [-4.5, 0, -7.4], [4.5, 0, -7.4], [12.4, 0, -7.2], [12.4, 0, 4], [12.4, 0, 10.4], [-4.8, 4, -9], [4.8, 4, -9], [-19.2, 4, -9], [12.2, 4, -9], [-8.2, 4, -21], [1.4, 4, -21], [-20.6, 0, 11.6], [-29.4, 0, -11.9], [18, 0, 8.4], [35.2, 0, 8.4], [35.2, 8, -8.8], [20.8, 8, -22.8], [37.2, 8, -22.8], [-31, 0, 7.4], [2.8, 8, -22.6], [-9.6, 8, -22.6]];
  trees.forEach(([x, y, z], i) => wall('tree' + i, x - 0.12, x + 0.12, z - 0.12, z + 0.12, y, 1.6, { light: false })); posts.forEach(([x, y, z], i) => wall('post' + i, x - 0.06, x + 0.06, z - 0.06, z + 0.06, y, 3.1, { light: false }));
  const lens = (id, x, y, z, need, hold, extra) => ({ id, x, y, z, need, hold, charge: 0, lit: false, timer: 0, ...extra });
  const line = (n, a, b, arc = 0) => Array.from({ length: n }, (_, i) => { const t = n > 1 ? i / (n - 1) : 0; return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * arc, z: a[2] + (b[2] - a[2]) * t }; });
  return {
    open: true, bounds: { x0: -52, x1: 52, z0: -56, z1: 38 },
    spawn: [{ x: -1.6, y: 0.6, z: 8 }, { x: 1.6, y: 0.6, z: 8 }], checkpoint: { x: 0, y: 0.6, z: 8 }, noCheckpoint: [[-100, 100]],
    platforms, walls,
    // sun: plain lance light is enough. slide: moves along x. orbit: rides the lighthouse ring.
    lenses: [
      lens('lampA', 11.8, 1.3, 21.6, 1.1, 0, { lamp: true }), lens('lampB', 17.5, 9.3, -32, 1.1, 0, { lamp: true }), lens('lampC', 31, 9.3, -17.2, 1.4, 0, { lamp: true, slide: [27.4, 34.6, 1.5], phase: 0 }),
      lens('bridge', -18.6, 9.3, -29.4, 0.8, 0, {}), lens('brake', 34.8, 9.3, -10, 0.6, 0, { sun: true }),
      ...[0, 1, 2].map((i) => lens('ring' + i, 29, 9.3, -34, 0.7, 16, { orbit: (i * Math.PI * 2) / 3 })),
    ],
    lampHub: { x: 29, z: -34, r: 4.1, angle: 0.5, speed: 0.22 }, tower: { x: 29, y: 17, z: -46 },
    // mirrors turn an eighth each time Tide's wave reaches them (reach)
    mirrors: [{ id: 'mA', x: 15.5, y: 1.3, z: 21.6, a: Math.PI / 4, step: 1, want: 3, reach: 2.8 }, { id: 'mB', x: 17.5, y: 9.3, z: -26, a: Math.PI / 2, step: 2, want: 5, reach: 6.2 }],
    // where a pair can stand to light each lens (the computer partner reads this)
    stations: [
      { lens: 'lampA', tide: [15.5, 27], lumen: [10.8, 27], to: 'mA', y: 0 }, { lens: 'lampB', tide: [9.5, -26], lumen: [5, -26], to: 'mB', y: 8 }, { lens: 'lampC', tide: [31, -12], lumen: [28, -12], to: 'lampC', y: 8 },
      { lens: 'bridge', tide: [-15, -26], lumen: [-10.8, -26], to: 'bridge', y: 8 }, { lens: 'ring', tide: [29, -34], lumen: [26.4, -34], to: 'ring', y: 8 },
    ],
    vents: [{ x: 10, y: 0, z: -6.4, up: [10, -10.4], top: 4 }, { x: 7, y: 4, z: -20.2, up: [7, -24], top: 8 }, { x: 33.6, y: 0, z: 6, up: [33.6, 6], top: 0 }],
    raft: { vx: 0, vz: 0 }, wheel: { x: 24.4, y: 1.8, z: -8.6, spin: 0, turn: 0, reach: 4.2 }, lift: { y: 0.05, dir: 1, wait: 0 },
    blooms: [{ x: -10.6, y: 4, z: -20.4, leaves: ['leaf0', 'leaf1'], ttl: 0 }],
    zips: [{ a: [12, 8.3, -23.4], b: [9.8, 0.4, 5] }, { a: [-19, 8.3, -23.4], b: [-34, 0.4, -2.4] }, { a: [27, 8.3, -9], b: [12, 0.4, 2] }, { a: [22.4, 8.3, -23], b: [30, 0.4, -4.6] }],
    pools: [], geysers: [], nextPool: 1, lance: [], openedAt: 0,
    plates: [], seesaws: [], switches: [], latches: [], crates: [],
    springs, trees, posts,
    motes: [
      ...line(4, [-15, 0.9, 0], [-28, 0.9, 0]), ...line(3, [-22.5, 0.9, 4], [-22.5, 0.9, 11]), ...line(3, [-9, 3.4, -6.6], [-9, 5.6, -9], 1), ...line(3, [10, 2.6, -6.4], [10, 6.6, -6.4]), ...line(5, [12, 8.6, -21], [10, 1.6, 3]),
      ...line(4, [-12, 5.9, -20.6], [-15, 9, -23]), ...line(4, [-11, 0.9, 20.4], [-11, 0.9, 23.6]), ...line(4, [28.5, 3.2, 19.4], [28.5, 6.8, 19.4]), ...line(3, [20, 3.2, 6.4], [20, 6, 6.4]), ...line(4, [31, 2, -6.6], [31, 7.6, -6.6]), ...line(4, [-20.4, 7.6, -21.6], [-31, 2, -6]),
      ...line(3, [-7, 8.9, -26], [0, 8.9, -26]), { x: -36.6, y: 0.9, z: 6.6 }, { x: 34.6, y: 0.9, z: 7.6 }, { x: 4, y: 0.9, z: 28 }, { x: -6.3, y: 4.9, z: -24 },
    ].map((m, i) => ({ id: 'im' + i, taken: false, ...m })),
    goal: { x: 29, y: 8, z: -34, r: 3, unlocked: false },
  };
}
// Highest walkable top under a point, at or below y (null = open sea)
export function groundAt(level, x, z, y = 99, margin = 0) {
  let best = null;
  for (const p of level.platforms) { if (p.active === false) continue; const top = p.y + p.h / 2; if (top <= y + 0.36 && Math.abs(x - p.x) <= p.w / 2 - margin && Math.abs(z - p.z) <= p.d / 2 - margin && (!best || top > best.top)) best = { top, p }; }
  return best;
}
