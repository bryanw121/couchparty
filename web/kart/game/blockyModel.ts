import * as THREE from 'three';

// Blocky: an original character in the classic voxel-game look. Everything is
// a box with 8x8 or 16x16 pixel art on each face, nearest filtering, flat
// lighting. Same wheelbase, seat and steering wheel as every other kart.

type Rgb = [number, number, number];
type Art = (x: number, y: number) => Rgb; // y = 0 is the TOP row, like drawing on paper
const hex = (h: number): Rgb => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
const cache = new Map<string, THREE.DataTexture>();
const noise = (x: number, y: number, seed: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453; return n - Math.floor(n);
};
const shade = (c: Rgb, k: number): Rgb => [Math.min(255, Math.round(c[0] * k)), Math.min(255, Math.round(c[1] * k)), Math.min(255, Math.round(c[2] * k))];

function pixels(key: string, w: number, h: number, art: Art) {
  if (cache.has(key)) return cache.get(key)!;
  const data = new Uint8Array(w * h * 4);
  // Texture rows start at the bottom; art is drawn top-down.
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const [r, g, b] = art(x, h - 1 - y), i = (y * w + x) * 4;
    data[i] = r; data[i + 1] = g; data[i + 2] = b; data[i + 3] = 255;
  }
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  t.magFilter = THREE.NearestFilter; t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
  t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
  cache.set(key, t); return t;
}
const mats = new Map<string, THREE.MeshLambertMaterial>();
function mat(key: string, w: number, h: number, art: Art, emissive = 0) {
  if (mats.has(key)) return mats.get(key)!;
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true });
  m.map = pixels(key, w, h, art);
  if (emissive) { m.emissive.setHex(emissive); m.emissiveIntensity = .55; m.emissiveMap = m.map; }
  m.userData.preserveShading = true; mats.set(key, m); return m;
}
/** Box with one material per face: [right, left, top, bottom, front, back]. */
function box(parent: THREE.Object3D, faces: THREE.Material | THREE.Material[], x: number, y: number, z: number, w: number, h: number, d: number) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), faces); o.position.set(x, y, z);
  o.castShadow = o.receiveShadow = true; parent.add(o); return o;
}
const six = (side: THREE.Material, top: THREE.Material, bottom: THREE.Material, front: THREE.Material, back: THREE.Material, left = side) => [side, left, top, bottom, front, back];

// ---------- palette ----------
const SKIN = hex(0xb5784e), SKIN_D = hex(0x93603d), HAIR = hex(0x231c1a), HAIR_D = hex(0x120e0d), HAIR_L = hex(0x3a302c);
const CAP = hex(0xf2b632), CAP_D = hex(0xc98a1c);
const EYE_W = hex(0xffffff), EYE = hex(0x5a3a22), MOUTH = hex(0x5e2a1e), FRECKLE = hex(0x9e6643);
const SHIRT = hex(0xc8323c), SHIRT_D = hex(0x8f1f28), SHIRT_L = hex(0xe2575e), PANTS = hex(0x2e3a52), PANTS_D = hex(0x1f2738), SHOE = hex(0x5d5d63);
const grain = (c: Rgb, x: number, y: number, seed: number, amt = .12) => shade(c, 1 - amt / 2 + noise(x, y, seed) * amt);

// ---------- character faces (8x8) ----------
// Yellow knit beanie, black fringe, brown eyes and a grin: our own driver.
const FACE = [
  'bbbbbbbb',
  'bBbBbBbB',
  'hhhHhhhh',
  'sWEssEWs',
  'ssssssss',
  'sssNNsss',
  'sMssssMs',
  'ssMMMMss',
];
function faceArt(rows: string[], seed: number): Art {
  return (x, y) => {
    const c = rows[y][x];
    if (c === 'h') return grain(HAIR, x, y, seed, .2);
    if (c === 'H') return HAIR_L;
    if (c === 'b') return grain(CAP, x, y, seed, .12);
    if (c === 'B') return CAP_D;
    if (c === 'D') return HAIR_D;
    if (c === 'W') return EYE_W;
    if (c === 'E') return EYE;
    if (c === 'f') return FRECKLE;
    if (c === 'N') return SKIN_D;
    if (c === 'd') return shade(SKIN_D, .92);
    if (c === 'M') return MOUTH;
    return grain(SKIN, x, y, seed, .08);
  };
}
const HEAD_SIDE = ['bbbbbbbb', 'BbBbBbBb', 'hhhhhhhh', 'hhhhhhss', 'hhhhssss', 'hhhsssss', 'hhssssss', 'ssssssss'];
const HEAD_BACK = ['bbbbbbbb', 'BbBbBbBb', 'hhhhhhhh', 'hhhhhhhh', 'hhhhhhhh', 'hhhhhhhh', 'hhhhhhhh', 'ssssssss'];
const HEAD_TOP = ['bbbbbbbb', 'bbbBBbbb', 'bbBBBBbb', 'bbBbbBbb', 'bbBbbBbb', 'bbBBBBbb', 'bbbBBbbb', 'bbbbbbbb'];

function clothArt(base: Rgb, dark: Rgb, seed: number, collar = false): Art {
  return (x, y) => {
    if (collar && y < 2 && x >= 3 && x <= 4) return grain(SKIN, x, y, seed, .06);
    if (collar && y === 0 && (x === 2 || x === 5)) return dark;
    if (y === 7 && collar) return shade(hex(0x5a3a22), .9 + noise(x, y, seed) * .15); // belt
    return grain(base, x, y, seed, .14);
  };
}

// ---------- blocks (16x16) ----------
const planksArt: Art = (x, y) => {
  const row = Math.floor(y / 4), seam = y % 4 === 3, joint = (x + row * 7) % 16 === 0;
  const base = hex(0xb8864b);
  if (seam || joint) return shade(base, .62);
  return shade(base, .9 + noise(x, row, 3) * .1 + noise(x, y, 4) * .08);
};
const cobbleArt: Art = (x, y) => {
  // Irregular stones with dark mortar.
  const off = (Math.floor(y / 5) % 2) * 3, cx = Math.floor((x + off) / 5), cy = Math.floor(y / 5);
  const edge = (x + off) % 5 === 0 || y % 5 === 0;
  const tone = .75 + noise(cx, cy, 5) * .35;
  return edge ? hex(0x4a4a50) : shade(hex(0x8e8e94), tone * (.92 + noise(x, y, 6) * .12));
};
const dirtArt: Art = (x, y) => shade(hex(0x8a5a33), .8 + noise(x, y, 7) * .3);
const grassSideArt: Art = (x, y) => {
  const fringe = 3 + Math.floor(noise(x, 0, 8) * 3);
  return y < fringe ? shade(hex(0x5fae3a), .85 + noise(x, y, 9) * .25) : dirtArt(x, y);
};
const grassTopArt: Art = (x, y) => shade(hex(0x5fae3a), .82 + noise(x, y, 10) * .3);
const lampArt: Art = (x, y) => {
  const frame = x === 0 || y === 0 || x === 15 || y === 15;
  return frame ? hex(0x6b5634) : shade(hex(0xffd96a), .85 + noise(x, y, 11) * .3);
};
const goldArt: Art = (x, y) => (x + y) % 7 === 0 ? hex(0xfff3a8) : shade(hex(0xf2c230), .85 + noise(x, y, 12) * .2);
const coalArt: Art = (x, y) => shade(hex(0x2b2b30), .8 + noise(x, y, 13) * .35);
const paintArt = (c: Rgb): Art => (x, y) => (x === 0 || y === 0 || x === 15 || y === 15) ? shade(c, .7) : shade(c, .9 + noise(x, y, 14) * .14);

// ---------- pickaxe sprite, extruded into voxels ----------
const PICK = [
  '.....III........',
  '...IIiiIII......',
  '..Iii...iiI.....',
  '.Ii......wiI....',
  '.I......w..iI...',
  '.I.....w....I...',
  '......w.....I...',
  '.....w......I...',
  '....w...........',
  '...w............',
  '..w.............',
  '.w..............',
];
function pickaxe(): THREE.Group {
  const g = new THREE.Group(); g.name = 'blocky-pickaxe';
  const wood = mat('pick-wood', 1, 1, () => hex(0x8a5a2b)), iron = mat('pick-iron', 1, 1, () => hex(0xc7ced6)), ironD = mat('pick-iron-d', 1, 1, () => hex(0x8d96a0));
  const s = .045;
  PICK.forEach((row, y) => [...row].forEach((c, x) => {
    if (c === '.') return;
    box(g, c === 'w' ? wood : c === 'I' ? iron : ironD, (x - 7.5) * s, (5.5 - y) * s, 0, s, s, s);
  }));
  return g;
}

/** The driver. Returns the head group (the kart animates it). */
export function createBlockyDriver(body: THREE.Group, pose: 'race' | 'portrait' = 'race'): THREE.Group {
  const skin = mat('vx-skin', 8, 8, (x, y) => grain(SKIN, x, y, 20, .08));
  const shirtFront = mat('vx-shirt-front', 8, 8, clothArt(SHIRT, SHIRT_D, 21, true));
  const shirt = mat('vx-shirt', 8, 8, clothArt(SHIRT, SHIRT_D, 22));
  const sleeve = mat('vx-sleeve', 4, 12, (x, y) => y < 6 ? grain(y === 5 ? SHIRT_D : SHIRT, x, y, 23, .14) : grain(SKIN, x, y, 24, .08));
  const sleeveTop = mat('vx-sleeve-top', 4, 4, (x, y) => grain(SHIRT_L, x, y, 25, .1));
  const pants = mat('vx-pants', 4, 12, (x, y) => y > 9 ? grain(SHOE, x, y, 26, .15) : grain(x === 0 ? PANTS_D : PANTS, x, y, 27, .14));

  // Torso: shoulders meet the cube head, belt sits on the seat.
  box(body, six(shirt, shirt, shirt, shirtFront, shirt), 0, .7, -.2, .5, .44, .25);
  for (const s of [-1, 1]) {
    // Thighs run forward on the seat, shins drop toward the pedals.
    box(body, pants, s * .125, .5, .05, .25, .2, .5);
    box(body, pants, s * .125, .38, .37, .24, .3, .2);
  }
  const armSize = .2, armLen = .55;
  for (const s of [-1, 1]) {
    const arm = new THREE.Group(); arm.position.set(s * .36, .9, -.2); body.add(arm);
    box(arm, six(sleeve, sleeveTop, skin, sleeve, sleeve), 0, -armLen / 2 + .06, 0, armSize, armLen, armSize).name = 'blocky-arm';
    if (pose === 'portrait') arm.rotation.z = s * .06;
    else { arm.rotation.x = -1.05; arm.rotation.z = s * .18; }
  }
  const pick = pickaxe(); pick.position.set(.05, .8, -.36); pick.rotation.set(0, 0, -.5); body.add(pick);

  const head = new THREE.Group(); head.name = 'blocky-head'; head.position.set(0, 1.05, -.14); body.add(head);
  head.userData.character = 'blocky'; head.userData.blinkEyes = [];
  const faceMat = mat('vx-face', 8, 8, faceArt(FACE, 30)), sideMat = mat('vx-head-side', 8, 8, faceArt(HEAD_SIDE, 31));
  const sideMatL = mat('vx-head-side-l', 8, 8, (x, y) => faceArt(HEAD_SIDE, 31)(7 - x, y));
  const backMat = mat('vx-head-back', 8, 8, faceArt(HEAD_BACK, 32)), topMat = mat('vx-head-top', 8, 8, faceArt(HEAD_TOP, 33));
  const bottomMat = mat('vx-head-bottom', 8, 8, (x, y) => grain(SKIN_D, x, y, 34, .1));
  box(head, [sideMatL, sideMat, topMat, bottomMat, faceMat, backMat], 0, .08, 0, .5, .5, .5).name = 'blocky-face';
  return head;
}

/** Kart built from whole blocks: cobblestone floor, plank walls, grass-block nose, lamp blocks. */
export function createBlockyKart(body: THREE.Group, paintColor: string) {
  const planks = mat('vx-planks', 16, 16, planksArt), cobble = mat('vx-cobble', 16, 16, cobbleArt);
  const grassSide = mat('vx-grass-side', 16, 16, grassSideArt), grassTop = mat('vx-grass-top', 16, 16, grassTopArt), dirt = mat('vx-dirt', 16, 16, dirtArt);
  const grass = six(grassSide, grassTop, dirt, grassSide, grassSide);
  const lamp = mat('vx-lamp', 16, 16, lampArt, 0xffc84a), gold = mat('vx-gold', 16, 16, goldArt), coal = mat('vx-coal', 16, 16, coalArt);
  const paint = mat('vx-paint-' + paintColor, 16, 16, paintArt(hex(new THREE.Color(paintColor).getHex())));
  const B = .42; // one block
  // Floor: 3 wide x 6 long cobblestone slab.
  for (let i = 0; i < 6; i++) for (let j = -1; j <= 1; j++) { const o = box(body, cobble, j * B, .3, (i - 2.5) * B, B, B * .5, B); if (i === 0 && j === 0) o.name = 'chassis'; }
  // Plank side walls around the seat.
  for (let i = 1; i < 5; i++) for (const s of [-1, 1]) box(body, planks, s * B, .3 + B * .5, (i - 2.5) * B, B, B * .5, B);
  // Grass-block nose with lamp blocks in the corners.
  box(body, grass, 0, .3 + B * .5, 2.5 * B, B, B * .5, B).name = 'nose';
  for (const s of [-1, 1]) box(body, lamp, s * B, .3 + B * .5, 2.5 * B, B, B * .5, B);
  // Seat back and the engine: a coal block with a gold cap.
  box(body, planks, 0, .62, -.5, B * 1.2, B * 1.1, B * .5);
  box(body, coal, 0, .52, -2.5 * B, B * 1.4, B, B).name = 'engine';
  box(body, gold, 0, .52 + B * .62, -2.5 * B, B * .7, B * .25, B * .7);
  // Painted fenders in the driver's colour.
  for (const s of [-1, 1]) { box(body, paint, s * .74, .62, .85, .34, .1, .5); box(body, paint, s * .78, .74, -.85, .4, .12, .62); }
}

/** Wheels are blocks too: an eight-sided coal tyre with a square gold hub. */
export function createBlockyWheel(radius: number, width: number) {
  const group = new THREE.Group(), rotor = new THREE.Group(); group.add(rotor);
  const coal = mat('vx-coal', 16, 16, coalArt), gold = mat('vx-gold', 16, 16, goldArt);
  const tireGeo = new THREE.CylinderGeometry(radius, radius, width, 8); tireGeo.rotateZ(Math.PI / 2);
  const tire = new THREE.Mesh(tireGeo, coal); tire.castShadow = true; rotor.add(tire);
  rotor.add(new THREE.Mesh(new THREE.BoxGeometry(width + .02, radius * .8, radius * .8), gold));
  return group;
}
