import * as THREE from 'three';

// Blocky: an original voxel driver and kart, built only from cubes with
// pixel-art textures. Same wheelbase, seat and steering wheel as every kart.

type Rgb = [number, number, number];
const hex = (h: number): Rgb => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
const cache = new Map<string, THREE.DataTexture>();

/** 16x16 (or w x h) pixel texture, row 0 at the bottom, nearest filtering. */
function pixels(key: string, w: number, h: number, paint: (x: number, y: number) => Rgb) {
  if (cache.has(key)) return cache.get(key)!;
  const data = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const [r, g, b] = paint(x, y), i = (y * w + x) * 4;
    data[i] = r; data[i + 1] = g; data[i + 2] = b; data[i + 3] = 255;
  }
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
  t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
  cache.set(key, t); return t;
}
// Deterministic per-pixel noise so every kart looks the same on every TV.
const noise = (x: number, y: number, seed: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453; return n - Math.floor(n);
};
const shade = (c: Rgb, k: number): Rgb => [Math.min(255, c[0] * k), Math.min(255, c[1] * k), Math.min(255, c[2] * k)].map(Math.round) as Rgb;

function speckle(key: string, base: number, spread = .18, seed = 1) {
  const c = hex(base);
  return pixels(key, 16, 16, (x, y) => shade(c, 1 - spread / 2 + noise(x, y, seed) * spread));
}
function planks(key: string, base: number) {
  const c = hex(base);
  return pixels(key, 16, 16, (x, y) => {
    const row = Math.floor(y / 4), seam = y % 4 === 0, joint = (x + row * 5) % 16 === 0;
    if (seam || joint) return shade(c, .62);
    return shade(c, .9 + noise(x, row, 3) * .12 + noise(x, y, 4) * .06);
  });
}
function plaid(key: string, base: number, line: number) {
  const a = hex(base), b = hex(line);
  return pixels(key, 16, 16, (x, y) => {
    const vx = x % 8 < 2, vy = y % 8 < 2;
    if (vx && vy) return shade(b, .8);
    if (vx || vy) return b;
    return shade(a, .95 + noise(x, y, 6) * .1);
  });
}
function face() {
  // 8x8 face, written top row first (the texture itself starts at the chin). Eyes, brows and a small grin.
  const skin = hex(0xe0a77a), white = hex(0xffffff), iris = hex(0x3b8b5a), brow = hex(0x4a2c18), mouth = hex(0x8a4a3a);
  const art = [
    '........',
    '.bb..bb.',
    '.WI..IW.',
    '........',
    '...dd...',
    '..mmmm..',
    '........',
    '........',
  ];
  return pixels('blocky-face', 8, 8, (x, y) => {
    const ch = art[7 - y][x];
    const k = .96 + noise(x, y, 9) * .08;
    return ch === 'W' ? white : ch === 'I' ? iris : ch === 'b' ? brow : ch === 'm' ? mouth : ch === 'd' ? shade(skin, .82) : shade(skin, k);
  });
}

function material(map: THREE.Texture | null, color = 0xffffff, rough = .82, emissive = 0) {
  const m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, flatShading: true });
  if (map) m.map = map;
  if (emissive) { m.emissive.setHex(emissive); m.emissiveIntensity = .9; }
  m.userData.preserveShading = true; return m;
}
function cube(parent: THREE.Object3D, m: THREE.Material, x: number, y: number, z: number, w: number, h: number, d: number) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z);
  o.castShadow = o.receiveShadow = true; parent.add(o); return o;
}
/** A square-section limb between two points (arms reaching for the wheel). */
function limb(parent: THREE.Object3D, m: THREE.Material, from: THREE.Vector3, to: THREE.Vector3, size: number) {
  const dir = to.clone().sub(from), len = dir.length();
  const o = cube(parent, m, 0, 0, 0, size, len, size);
  o.position.copy(from).addScaledVector(dir, .5);
  o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return o;
}

export const BLOCKY_COLORS = { paint: 0x7e57c2, trim: 0xffc83d, stone: 0x8b8f99, wood: 0xa8743f };

/** Driver: cube head, plaid shirt, miner's hard hat with a lamp. Returns the head group. */
export function createBlockyDriver(body: THREE.Group, pose: 'race' | 'portrait' = 'race'): THREE.Group {
  const skin = material(speckle('blocky-skin', 0xe0a77a, .1, 2));
  const shirt = material(plaid('blocky-shirt', 0x6a3fb8, 0x3a2470));
  const pants = material(speckle('blocky-pants', 0x34405a, .2, 5));
  const boots = material(speckle('blocky-boots', 0x4a3020, .25, 7));
  const hair = material(speckle('blocky-hair', 0x4a2c18, .3, 8));
  const hat = material(speckle('blocky-hat', 0xffc83d, .14, 10), 0xffffff, .5);
  const lamp = material(null, 0xfff6c8, .3, 0xffe9a0);

  // Torso and legs (seated: thighs run forward under the wheel).
  cube(body, shirt, 0, .82, -.17, .5, .52, .28);
  for (const s of [-1, 1]) {
    cube(body, pants, s * .13, .5, .1, .2, .2, .62);
    cube(body, boots, s * .13, .46, .47, .21, .24, .16);
  }
  for (const s of [-1, 1]) {
    const shoulder = new THREE.Vector3(s * .33, 1.0, -.15);
    if (pose === 'portrait') {
      // Relaxed for the character card: arms down at the sides.
      limb(body, shirt, shoulder, new THREE.Vector3(s * .36, .7, -.13), .17);
      limb(body, skin, new THREE.Vector3(s * .36, .7, -.13), new THREE.Vector3(s * .36, .58, -.12), .16);
    } else {
      const elbow = new THREE.Vector3(s * .3, .8, .06), hand = new THREE.Vector3(s * .16, .66, .26);
      limb(body, shirt, shoulder, elbow, .17);
      limb(body, skin, elbow, hand, .15);
      cube(body, skin, hand.x, hand.y, hand.z, .13, .13, .13);
    }
  }

  const head = new THREE.Group(); head.name = 'blocky-head'; head.position.set(0, 1.05, -.14); body.add(head);
  head.userData.character = 'blocky'; head.userData.blinkEyes = [];
  cube(head, skin, 0, .12, 0, .48, .48, .48);
  const facePlate = new THREE.Mesh(new THREE.PlaneGeometry(.48, .48), material(face()));
  facePlate.position.set(0, .12, .2405); facePlate.name = 'blocky-face'; head.add(facePlate);
  // Hair: a thin shell on the back and sides, with a fringe under the hat brim.
  cube(head, hair, 0, .18, -.2, .5, .38, .1);
  for (const s of [-1, 1]) cube(head, hair, s * .245, .24, -.06, .03, .24, .3);
  cube(head, hair, 0, .34, .2, .5, .05, .1);
  // Hard hat with brim and headlamp.
  cube(head, hat, 0, .41, 0, .54, .14, .54);
  cube(head, hat, 0, .35, .06, .6, .04, .66);
  cube(head, material(speckle('blocky-band', 0x3a3a44, .2, 12)), 0, .4, .275, .2, .1, .02);
  cube(head, lamp, 0, .4, .29, .12, .08, .03);
  return head;
}

/** Kart: plank deck, stone nose, purple painted side blocks, gold trim and lamp-cube headlights. */
export function createBlockyKart(body: THREE.Group, paintColor: string) {
  const wood = material(planks('blocky-planks', BLOCKY_COLORS.wood));
  const stone = material(speckle('blocky-stone', BLOCKY_COLORS.stone, .32, 13));
  const paint = material(speckle('blocky-paint-' + paintColor, new THREE.Color(paintColor).getHex(), .16, 14), 0xffffff, .55);
  const gold = material(speckle('blocky-gold', BLOCKY_COLORS.trim, .2, 15), 0xffffff, .35);
  const dark = material(speckle('blocky-dark', 0x2a2d36, .25, 16));
  const glow = material(null, 0xfff1b0, .3, 0xffd76a), tail = material(null, 0xff5a4a, .3, 0xff2a1a);

  cube(body, dark, 0, .22, 0, 1.2, .12, 2.3).name = 'chassis';
  cube(body, wood, 0, .33, -.05, 1.1, .1, 2.0);
  for (const s of [-1, 1]) {
    cube(body, paint, s * .5, .46, -.05, .22, .26, 1.5);       // side blocks
    cube(body, gold, s * .5, .61, -.05, .24, .04, 1.52);         // gold rail
    cube(body, paint, s * .72, .62, .85, .32, .1, .5);           // front fenders
    cube(body, paint, s * .76, .74, -.85, .38, .12, .62);        // rear fenders
  }
  cube(body, stone, 0, .42, .95, .9, .28, .55).name = 'nose';
  cube(body, paint, 0, .58, .78, .7, .12, .35);
  cube(body, stone, 0, .3, 1.24, 1.3, .16, .12);               // bumper
  for (const s of [-1, 1]) { cube(body, glow, s * .38, .45, 1.23, .14, .14, .06); cube(body, tail, s * .4, .5, -1.12, .14, .1, .06); }
  // Seat and engine block with cube exhaust stacks.
  cube(body, wood, 0, .62, -.42, .62, .5, .14);
  cube(body, paint, 0, .46, -.32, .6, .14, .4);
  cube(body, stone, 0, .5, -.9, .8, .36, .4).name = 'engine';
  cube(body, material(null, 0xff9a3c, .4, 0xff7a1a), 0, .5, -1.105, .5, .08, .02);
  for (const s of [-1, 1]) { cube(body, dark, s * .3, .78, -.98, .14, .2, .14); cube(body, dark, s * .3, .9, -1.04, .14, .14, .2); }
  // Number board on the nose.
  cube(body, gold, 0, .58, 1.0, .3, .2, .04);
}

/** Octagonal wheel for the blocky kart, so even the tyres look built from blocks. */
export function createBlockyWheel(radius: number, width: number) {
  const group = new THREE.Group(), rotor = new THREE.Group(); group.add(rotor);
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 8), material(speckle('blocky-tire', 0x22252c, .3, 17)));
  tire.geometry.rotateZ(Math.PI / 2); tire.castShadow = true; rotor.add(tire);
  const hub = new THREE.Mesh(new THREE.BoxGeometry(width + .02, radius * .8, radius * .8), material(speckle('blocky-hub', 0xffc83d, .2, 18), 0xffffff, .35));
  rotor.add(hub);
  return group;
}
