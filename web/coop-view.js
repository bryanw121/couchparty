// 3D Three.js Clockwork Lighthouse renderer for Lumen & Tide (TV embedded & /coop-solo).
// Optimized for smooth 60 FPS on TVs & mobile: no heavy shadow map pass, capped DPR,
// blob contact shadows, zero per-frame allocations, compactFrame merging & smooth interpolation.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createAdventure, cleanInput, setInput, step, snapshot } from '../src/games/coop-sim.js';
import { installControls } from './coop-controls.js';
import { createCoopAudio } from './coop-audio.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const embedded = params.get('mode') === 'tv';
document.body.className = embedded ? 'tv' : 'solo';

const ref = (window.__COOP_REF__ || '').trim();
const refQ = /^[0-9a-f]{7,40}$/.test(ref) ? `?ref=${ref}` : '';
const assetUrl = (name) => `/game-assets/public/coop-assets/${name}${refQ}`;
const voiceUrl = (id) => `/game-assets/public/coop-audio/${id}.mp3${refQ}`;

// Studio Web Audio engine with neural human voice acting, reverb, ocean ambience & layered SFX
const audio = createCoopAudio({ voiceUrl });
let lastSpokenEvent = -1;
function unlockAudio() {
  if (audio.unlock()) {
    const btn = $('sound');
    if (btn) { btn.textContent = 'Sound on'; btn.setAttribute('aria-pressed', 'true'); }
    audio.preloadChapter(state?.chapter || 1);
    if (state?.voiceId && lastSpokenEvent !== state.event) {
      lastSpokenEvent = state.event;
      audio.speak(state.voiceId, state.speaker);
    }
  }
}
window.CPCoopSound = unlockAudio;
if ($('sound')) {
  $('sound').onclick = () => {
    if (!audio.isEnabled()) unlockAudio();
    else { audio.setEnabled(false); $('sound').textContent = 'Sound off'; $('sound').setAttribute('aria-pressed', 'false'); }
  };
}

// Scene & Clockwork Lighthouse twilight ocean atmosphere
const scene = new THREE.Scene();
scene.background = new THREE.Color('#142840');
scene.fog = new THREE.Fog('#142840', 30, 82);
const camera = new THREE.PerspectiveCamera(44, 16 / 9, 0.2, 130);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = false; // Lightweight blob contact shadows keep GPU silky smooth
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
$('world').appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight('#fff2d6', '#214060', 1.45));
const sun = new THREE.DirectionalLight('#ffe2ad', 2.0);
sun.position.set(14, 22, 14);
scene.add(sun);
const rim = new THREE.DirectionalLight('#5ce0ff', 0.95);
rim.position.set(-14, 10, -12);
scene.add(rim);

// Twinkling twilight starfield + moon in the background sky
const starVerts = [];
for (let i = 0; i < 140; i++) {
  starVerts.push((Math.random() - 0.5) * 110, 8 + Math.random() * 28, -32 - Math.random() * 22);
}
const starGeo = new THREE.BufferGeometry();
starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starVerts, 3));
scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: '#fff4d2', size: 0.26, transparent: true, opacity: 0.85 })));
const moon = new THREE.Mesh(
  new THREE.SphereGeometry(2.4, 16, 12),
  new THREE.MeshBasicMaterial({ color: '#fff3cc' })
);
moon.position.set(-16, 17, -42);
scene.add(moon);

// Ocean plane & Clockwork Lighthouse with rotating golden beacon beam
const ocean = new THREE.Mesh(
  new THREE.PlaneGeometry(180, 140),
  new THREE.MeshStandardMaterial({ color: '#134266', roughness: 0.28, metalness: 0.3 })
);
ocean.rotation.x = -Math.PI / 2;
ocean.position.set(6, -2.5, -4);
scene.add(ocean);

const lighthouse = new THREE.Group();
lighthouse.position.set(-4, -2.5, -20);
const lhBase = new THREE.Mesh(
  new THREE.CylinderGeometry(3.8, 4.8, 3.2, 10),
  new THREE.MeshStandardMaterial({ color: '#3a4a5e', roughness: 0.85 })
);
lhBase.position.y = 1.6;
const lhTower = new THREE.Mesh(
  new THREE.CylinderGeometry(1.5, 2.5, 14, 14),
  new THREE.MeshStandardMaterial({ color: '#d8cfc0', roughness: 0.72 })
);
lhTower.position.y = 9.8;
const lhStripe = new THREE.Mesh(
  new THREE.CylinderGeometry(1.92, 2.15, 3.2, 14),
  new THREE.MeshStandardMaterial({ color: '#b83d35', roughness: 0.65 })
);
lhStripe.position.y = 9.6;
const lhLantern = new THREE.Mesh(
  new THREE.CylinderGeometry(1.3, 1.3, 2.2, 12),
  new THREE.MeshStandardMaterial({ color: '#ffe58f', emissive: '#ffbb33', emissiveIntensity: 1.8 })
);
lhLantern.position.y = 17.8;
const lhCap = new THREE.Mesh(
  new THREE.ConeGeometry(1.9, 2.3, 12),
  new THREE.MeshStandardMaterial({ color: '#243448', roughness: 0.5, metalness: 0.45 })
);
lhCap.position.y = 19.9;
const lhBeamPivot = new THREE.Group();
lhBeamPivot.position.y = 17.8;
const lhBeam = new THREE.Mesh(
  new THREE.ConeGeometry(3.8, 30, 16, 1, true),
  new THREE.MeshBasicMaterial({ color: '#ffe38a', transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })
);
lhBeam.rotation.z = -Math.PI / 2;
lhBeam.position.x = 15;
lhBeamPivot.add(lhBeam);
lighthouse.add(lhBase, lhTower, lhStripe, lhLantern, lhCap, lhBeamPivot);
scene.add(lighthouse);

// Shared PBR materials (zero runtime material creation!)
const mats = {
  wood: new THREE.MeshStandardMaterial({ color: '#8f6038', roughness: 0.74 }),
  stone: new THREE.MeshStandardMaterial({ color: '#58697c', roughness: 0.78 }),
  light: new THREE.MeshStandardMaterial({ color: '#ffd966', emissive: '#ffaa22', emissiveIntensity: 0.75, roughness: 0.3 }),
  ruler: new THREE.MeshStandardMaterial({ color: '#f2c144', roughness: 0.42 }),
  toolbox: new THREE.MeshStandardMaterial({ color: '#c4312b', roughness: 0.35, metalness: 0.25 }),
  metal: new THREE.MeshStandardMaterial({ color: '#6b7d91', roughness: 0.38, metalness: 0.65 }),
  brass: new THREE.MeshStandardMaterial({ color: '#e6b842', roughness: 0.28, metalness: 0.8 }),
  brassOn: new THREE.MeshStandardMaterial({ color: '#6effb0', emissive: '#22aa66', emissiveIntensity: 0.85 }),
  spring: new THREE.MeshStandardMaterial({ color: '#5ce8ff', emissive: '#1e90b8', emissiveIntensity: 0.55, roughness: 0.28 }),
  glass: new THREE.MeshStandardMaterial({ color: '#9cf0ff', emissive: '#3bb8d6', emissiveIntensity: 0.35, transparent: true, opacity: 0.72, roughness: 0.15 }),
  fuse: new THREE.MeshStandardMaterial({ color: '#ffd94a', emissive: '#ff9d00', emissiveIntensity: 1.15 }),
  crystalOff: new THREE.MeshStandardMaterial({ color: '#ffd452', emissive: '#e69500', emissiveIntensity: 0.85, roughness: 0.2 }),
  crystalOn: new THREE.MeshStandardMaterial({ color: '#7dffb8', emissive: '#1fd67a', emissiveIntensity: 1.1, roughness: 0.2 }),
  peg: new THREE.MeshStandardMaterial({ color: '#46586e', roughness: 0.78 }),
  socket: new THREE.MeshBasicMaterial({ color: '#ffd452', transparent: true, opacity: 0.85 }),
  goalLock: new THREE.MeshStandardMaterial({ color: '#556070', roughness: 0.5 }),
  goalOpen: new THREE.MeshStandardMaterial({ color: '#68ffcf', emissive: '#1bd6a0', emissiveIntensity: 1.2 }),
  latch: new THREE.MeshStandardMaterial({ color: '#e08e36', emissive: '#7a4200', emissiveIntensity: 0.3, roughness: 0.42 }),
  latchPin: new THREE.MeshStandardMaterial({ color: '#68e8ff', emissive: '#1a9ab8', emissiveIntensity: 0.9 }),
  latchDone: new THREE.MeshStandardMaterial({ color: '#52e088', emissive: '#18964c', emissiveIntensity: 0.85 }),
  suction: new THREE.MeshBasicMaterial({ color: '#5ce8ff', transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }),
  shadow: new THREE.MeshBasicMaterial({ color: '#060c14', transparent: true, opacity: 0.38, depthWrite: false }),
};

// Lightweight contact shadow helper
const shadowGeo = new THREE.CircleGeometry(0.48, 16);
function makeContactShadow(scale = 1) {
  const m = new THREE.Mesh(shadowGeo, mats.shadow);
  m.rotation.x = -Math.PI / 2;
  m.scale.setScalar(scale);
  scene.add(m);
  return m;
}
const playerShadows = [makeContactShadow(1.0), makeContactShadow(1.0)];
const bossShadow = makeContactShadow(3.1);
bossShadow.visible = false;

// Procedural fallback sprites & boss (swapped seamlessly when Blender GLBs finish loading)
function fallbackSprite(isLumen) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: isLumen ? '#f5b83d' : '#25b0c4', roughness: 0.5 });
  const headMat = new THREE.MeshStandardMaterial({ color: isLumen ? '#fff3cc' : '#d6f8ff', roughness: 0.45 });
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.3, 6, 10), bodyMat);
  torso.position.y = 0.45; g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), headMat);
  head.position.y = 0.88; g.add(head);
  const tool = new THREE.Mesh(
    isLumen ? new THREE.OctahedronGeometry(0.18) : new THREE.ConeGeometry(0.17, 0.28, 10),
    new THREE.MeshStandardMaterial({ color: isLumen ? '#ffe875' : '#68e8ff', emissive: isLumen ? '#ffaa00' : '#0088aa', emissiveIntensity: 0.6 })
  );
  tool.position.set(0.32, 0.56, 0.22);
  g.add(tool);
  return g;
}

function fallbackBoss() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.15, 1.8, 16), mats.metal);
  body.position.y = 1.1; g.add(body);
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.38, 14, 10),
    new THREE.MeshStandardMaterial({ color: '#ff4da6', emissive: '#ff1e88', emissiveIntensity: 1.3 })
  );
  core.position.set(0, 2.25, 0); g.add(core);
  return g;
}

function fallbackPrism() {
  const g = new THREE.Group();
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.32), mats.crystalOff);
  g.add(crystal);
  return g;
}

const loader = new GLTFLoader();
const playerGroups = [new THREE.Group(), new THREE.Group()];
playerGroups[0].add(fallbackSprite(true));
playerGroups[1].add(fallbackSprite(false));
scene.add(playerGroups[0], playerGroups[1]);

const bossRoot = new THREE.Group();
const bossModelSlot = new THREE.Group();
bossModelSlot.add(fallbackBoss());
bossRoot.add(bossModelSlot);
const suctionCone = new THREE.Mesh(new THREE.ConeGeometry(2.2, 7.2, 16, 1, true), mats.suction);
suctionCone.rotation.x = -Math.PI / 2;
suctionCone.position.set(0, 0.9, 5.2);
bossRoot.add(suctionCone);
bossRoot.visible = false;
scene.add(bossRoot);

// Pre-allocated VFX pools (zero per-frame allocations!)
const prismPool = [0, 1].map(() => {
  const g = new THREE.Group(); g.add(fallbackPrism()); g.visible = false; scene.add(g); return g;
});

const beamGeo = new THREE.CylinderGeometry(0.09, 0.14, 1, 8);
const beamPool = Array.from({ length: 4 }, () => {
  const m = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: '#ffe875', transparent: true, opacity: 0.92 }));
  m.visible = false; scene.add(m); return m;
});

const waveGeo = new THREE.TorusGeometry(1.0, 0.08, 8, 24);
const wavePool = Array.from({ length: 4 }, () => {
  const m = new THREE.Mesh(waveGeo, new THREE.MeshBasicMaterial({ color: '#5ce8ff', transparent: true, opacity: 0.85 }));
  m.rotation.x = Math.PI / 2; m.visible = false; scene.add(m); return m;
});

const hazardRingGeo = new THREE.RingGeometry(0.78, 1.0, 20);
const boltGeo = new THREE.CylinderGeometry(0.18, 0.28, 11, 8);
const hazardPool = Array.from({ length: 4 }, () => {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(hazardRingGeo, new THREE.MeshBasicMaterial({ color: '#ff4da6', transparent: true, opacity: 0.78, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.08;
  const bolt = new THREE.Mesh(boltGeo, new THREE.MeshBasicMaterial({ color: '#a8f6ff', transparent: true, opacity: 0.92 }));
  bolt.position.y = 5.5; bolt.visible = false;
  g.add(ring, bolt); g.userData = { ring, bolt }; g.visible = false; scene.add(g); return g;
});

const sparkGeo = new THREE.SphereGeometry(0.26, 8, 6);
const sparkPool = Array.from({ length: 10 }, () => {
  const m = new THREE.Mesh(sparkGeo, new THREE.MeshBasicMaterial({ color: '#ffd36b' }));
  m.visible = false; scene.add(m); return m;
});

const pingGeo = new THREE.TorusGeometry(0.45, 0.06, 8, 16);
const pingPool = Array.from({ length: 4 }, () => {
  const m = new THREE.Mesh(pingGeo, new THREE.MeshBasicMaterial({ color: '#2cc4d6' }));
  m.rotation.x = Math.PI / 2; m.visible = false; scene.add(m); return m;
});

// Floating 3D world-space Objective Beacon (guides players intuitively like It Takes Two)
const objBeacon = new THREE.Group();
const objConeMat = new THREE.MeshBasicMaterial({ color: '#ffd452', transparent: true, opacity: 0.92 });
const objCone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.65, 6), objConeMat);
objCone.rotation.x = Math.PI;
objCone.position.y = 1.6;
const objHaloMat = new THREE.MeshBasicMaterial({ color: '#ffd452', transparent: true, opacity: 0.55, side: THREE.DoubleSide });
const objHalo = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.78, 20), objHaloMat);
objHalo.rotation.x = -Math.PI / 2;
objHalo.position.y = -0.35;
objBeacon.add(objCone, objHalo);
objBeacon.visible = false;
scene.add(objBeacon);

// Load Blender-authored GLBs asynchronously & swap into live scene cleanly
let bossGlbRequested = false;
function loadGlb(name, onLoaded) {
  loader.load(assetUrl(name), (gltf) => {
    onLoaded(gltf.scene);
  }, undefined, () => { /* keep procedural fallback */ });
}
loadGlb('lumen-sprite.glb', (root) => { playerGroups[0].clear(); playerGroups[0].add(root.clone()); });
loadGlb('tide-sprite.glb', (root) => { playerGroups[1].clear(); playerGroups[1].add(root.clone()); });
loadGlb('prism-prop.glb', (root) => { for (const slot of prismPool) { slot.clear(); slot.add(root.clone()); } });
function ensureBossGlb() {
  if (bossGlbRequested) return;
  bossGlbRequested = true;
  loadGlb('tempest-boss.glb', (root) => { bossModelSlot.clear(); bossModelSlot.add(root.clone()); });
}

// Dynamic chapter geometry container
const levelGroup = new THREE.Group();
scene.add(levelGroup);

let builtChapter = -1;
const refs = {
  platforms: new Map(), crystals: new Map(), plates: new Map(), seesaws: new Map(),
  switches: new Map(), latches: new Map(), crates: new Map(), sockets: [], goal: null,
};

function rebuildLevel(level, chapter) {
  builtChapter = chapter;
  levelGroup.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose(); });
  levelGroup.clear();
  for (const m of [refs.platforms, refs.crystals, refs.plates, refs.seesaws, refs.switches, refs.latches, refs.crates]) m.clear();
  refs.sockets.length = 0;

  for (const pl of level.platforms) {
    const g = new THREE.Group();
    g.position.set(pl.x, pl.y, pl.z);
    const body = new THREE.Mesh(new THREE.BoxGeometry(pl.w, pl.h, pl.d), mats[pl.kind] || mats.wood);
    g.add(body);
    if (pl.kind === 'wood') {
      // Pier pilings & warm corner bollards so docks look handcrafted instead of flat boxes
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 2.8, 8), mats.peg);
          post.position.set(sx * (pl.w / 2 - 0.42), -0.9, sz * (pl.d / 2 - 0.42));
          g.add(post);
          if (sz === -1) {
            const cap = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), mats.crystalOff);
            cap.position.set(sx * (pl.w / 2 - 0.42), pl.h / 2 + 0.52, sz * (pl.d / 2 - 0.42));
            g.add(cap);
          }
        }
      }
      // Wooden deck trim rail along back edge
      const rail = new THREE.Mesh(new THREE.BoxGeometry(pl.w - 0.4, 0.14, 0.18), mats.brass);
      rail.position.set(0, pl.h / 2 + 0.35, -pl.d / 2 + 0.42);
      g.add(rail);
    }
    levelGroup.add(g);
    refs.platforms.set(pl.id, g);
  }
  for (const cr of level.crystals || []) {
    const g = new THREE.Group(); g.position.set(cr.x, cr.y, cr.z);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.58, 0.65, 10), mats.stone);
    ped.position.y = -0.55;
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.52), mats.crystalOff);
    g.add(ped, gem); g.userData.gem = gem;
    levelGroup.add(g); refs.crystals.set(cr.id, g);
  }
  for (const p of level.plates || []) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(p.r, p.r, 0.14, 18), mats.brass);
    m.position.set(p.x, p.y, p.z);
    levelGroup.add(m); refs.plates.set(p.id, m);
  }
  for (const sw of level.seesaws || []) {
    const g = new THREE.Group(); g.position.set(sw.x, sw.y, sw.z);
    const pivot = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.5, 4), mats.metal);
    pivot.position.y = -0.1; g.add(pivot);
    const plank = new THREE.Mesh(new THREE.BoxGeometry(sw.w, 0.16, 1.4), mats.ruler);
    g.add(plank);
    levelGroup.add(g); refs.seesaws.set(sw.id, plank);
  }
  for (const sw of level.switches || []) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.35, 14), mats.brass);
    m.position.set(sw.x, sw.y, sw.z); levelGroup.add(m); refs.switches.set(sw.id, m);
  }
  for (const l of level.latches || []) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.5, 1.3), mats.latch);
    m.position.set(l.x, l.y, l.z); levelGroup.add(m); refs.latches.set(l.id, m);
  }
  for (const sp of level.springs || []) {
    const coil = new THREE.Mesh(new THREE.CylinderGeometry(sp.r * 0.85, sp.r * 0.95, 0.28, 14), mats.spring);
    coil.position.set(sp.x, sp.y, sp.z); levelGroup.add(coil);
  }
  for (const c of level.crates || []) {
    const g = new THREE.Group(); g.position.set(c.x, c.y, c.z);
    if (c.id === 'saltTut') {
      // Wide crystalline Storm-Salt barrier spanning the pier so Tide's WAVE target is unmistakable
      for (const zOff of [-2.4, -0.8, 0.8, 2.4]) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.72, 2.1, 7), mats.glass);
        col.position.set(0, 0.25, zOff);
        const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.32), mats.fuse);
        core.position.set(0, 0.25, zOff);
        g.add(col, core);
      }
    } else {
      const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.85, 1.35, 8), mats.glass);
      const fuse = new THREE.Mesh(new THREE.OctahedronGeometry(0.36), mats.fuse);
      g.add(jar, fuse);
    }
    levelGroup.add(g); refs.crates.set(c.id, g);
  }
  if (level.pegWall) {
    const pw = level.pegWall;
    const w = pw.xMax - pw.xMin + 1.2, h = pw.yMax - pw.yMin + 1.2;
    const wallMesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.45), mats.peg);
    wallMesh.position.set((pw.xMin + pw.xMax) / 2, (pw.yMin + pw.yMax) / 2, pw.z);
    levelGroup.add(wallMesh);
  }
  for (const sock of level.pegSockets || []) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.07, 8, 18), mats.socket);
    ring.position.set(sock.x, sock.y, sock.z + 0.12);
    levelGroup.add(ring);
    refs.sockets.push(ring);
  }
  if (level.goal) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.16, 10, 22), mats.goalLock);
    ring.position.set(level.goal.x, level.goal.y + 1.25, level.goal.z);
    levelGroup.add(ring); refs.goal = ring;
  }
}

// Merge compact 30 Hz wire frames cleanly onto the last full snapshot
function mergeFrame(prev, inc) {
  if (!inc) return prev;
  if (inc.compact) {
    if (!prev?.level || prev.chapter !== inc.chapter) return prev;
  } else {
    return inc;
  }
  prev.phase = inc.phase;
  prev.paused = inc.paused;
  prev.event = inc.event;
  prev.call = inc.call;
  prev.story = inc.story;
  prev.speaker = inc.speaker;
  prev.voiceId = inc.voiceId;
  prev.objective = inc.objective;
  prev.nails = inc.nails;
  prev.beams = inc.beams;
  prev.waves = inc.waves;
  prev.pings = inc.pings;
  prev.sparks = inc.sparks;
  if (inc.fx) prev.fx = inc.fx;
  if (inc.players && prev.players) {
    for (let i = 0; i < inc.players.length; i++) {
      if (prev.players[i]) Object.assign(prev.players[i], inc.players[i]);
    }
  }
  const activeSet = new Set(inc.activePlats || []);
  for (const pl of prev.level.platforms) pl.active = activeSet.has(pl.id);
  const crs = prev.level.crystals || [];
  if (inc.crystals) for (let i = 0; i < crs.length; i++) crs[i].charged = !!inc.crystals[i];
  const sws = prev.level.seesaws || [];
  if (inc.seesaws) for (let i = 0; i < sws.length; i++) sws[i].tilt = inc.seesaws[i];
  const bts = prev.level.switches || [];
  if (inc.switches) for (let i = 0; i < bts.length; i++) bts[i].triggered = !!inc.switches[i];
  const lts = prev.level.latches || [];
  if (inc.latches) {
    for (let i = 0; i < lts.length; i++) {
      const tup = inc.latches[i];
      if (tup) { lts[i].pinned = !!tup[0]; lts[i].locked = !!tup[1]; lts[i].phase = tup[2]; }
    }
  }
  const crt = prev.level.crates || [];
  if (inc.crates) for (let i = 0; i < crt.length; i++) crt[i].broken = !!inc.crates[i];
  if (prev.level.goal) prev.level.goal.unlocked = !!inc.goalOpen;
  if (inc.boss && prev.level.boss) Object.assign(prev.level.boss, inc.boss);
  return prev;
}

// Standalone solo state vs embedded TV state
let selectedChapter = 1, activeRole = 0, started = embedded;
let adventure = createAdventure([{ id: 'solo-lumen', name: 'Lumen' }], 1);
let state = snapshot(adventure);
let lastEvent = -1;

function doSwap() {
  activeRole = 1 - activeRole;
  for (let i = 0; i < 2; i++) {
    adventure.players[i].bot = i !== activeRole;
    adventure.players[i].input = cleanInput();
    adventure.players[i].lastInput = -100;
  }
  controls?.reset(true);
}

const controls = !embedded ? installControls((m) => {
  if (m.t === 'coop:quit') { location.href = '/'; return; }
  const activePlayer = adventure.players[activeRole];
  if (activePlayer) setInput(adventure, activePlayer.id, m);
}, { onSwap: doSwap }) : null;

let victoryShown = false;
if (!embedded) {
  for (const btn of document.querySelectorAll('[data-ch]')) {
    btn.onclick = () => {
      selectedChapter = Number(btn.dataset.ch);
      for (const b of document.querySelectorAll('[data-ch]')) b.classList.toggle('on', b === btn);
    };
  }
  const startAdventure = () => {
    adventure = createAdventure([{ id: 'solo-lumen', name: 'Lumen' }], selectedChapter);
    activeRole = 0;
    adventure.players[0].bot = false; adventure.players[1].bot = true;
    state = snapshot(adventure);
    lastSpokenEvent = -1;
    lastEvent = -1;
    unlockAudio();
    started = true;
    victoryShown = false;
    $('help').style.display = 'none';
  };
  $('begin').textContent = 'Start Adventure';
  $('begin').onclick = startAdventure;
  if (window.__COOP_AUTOSTART__) { window.__COOP_AUTOSTART__ = false; startAdventure(); }
  $('swap').onclick = doSwap;
  $('exit').onclick = () => { location.href = '/'; };
} else {
  window.addEventListener('message', (e) => {
    if (e.source !== parent || e.origin !== location.origin) return;
    if (e.data?.t === 'coop:state' && e.data.g) state = mergeFrame(state, e.data.g);
  });
  parent.postMessage({ t: 'coop:ready' }, location.origin);
}

function resize() {
  const w = $('world').clientWidth, h = $('world').clientHeight;
  if (!w || !h) return;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe($('world'));
resize();

// Reusable scratch objects & smoothed display poses (zero per-frame allocations!)
let lastFrame = performance.now(), acc = 0;
const lastJump = [false, false];
const lastGrounded = [true, true];
const dispPos = [new THREE.Vector3(-11.5, 0.6, -1.3), new THREE.Vector3(-11.5, 0.6, 1.3)];
const dispRot = [0, 0];
let bossDispAngle = 0;
const camPos = new THREE.Vector3(-4, 7, 15), camLook = new THREE.Vector3(0, 1.5, 0);
const _wantPos = new THREE.Vector3(), _wantLook = new THREE.Vector3();
const _v0 = new THREE.Vector3(), _v1 = new THREE.Vector3(), _dir = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);

function shortestAngleLerp(cur, target, a) {
  let diff = ((target - cur + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return cur + diff * a;
}

const SPEAKER_NAMES = { lumen: 'LUMEN', tide: 'TIDE', boss: 'TEMPEST-9' };
const OBJ_COLORS = { lumen: '#ffd452', tide: '#5ce8ff', both: '#68ffcf' };
const hudCache = { chapter: '', call: '', story: '', speaker: '', objLabel: '', objWho: '' };
const lastFx = { beam: 0, wave: 0, spring: 0 };

function shadowFloorY(level, x, y, z) {
  let best = -2.5;
  if (!level?.platforms) return best;
  for (const pl of level.platforms) {
    if (pl.active === false) continue;
    const top = pl.y + pl.h / 2;
    if (top <= y + 0.35 && Math.abs(x - pl.x) <= pl.w / 2 + 0.35 && Math.abs(z - pl.z) <= pl.d / 2 + 0.35) {
      if (top > best) best = top;
    }
  }
  return best + 0.03;
}

function tick(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!embedded && started) {
    acc += dt;
    let n = 0;
    while (acc >= 1 / 60 && n++ < 6) { step(adventure, 1 / 60); acc -= 1 / 60; }
    state = snapshot(adventure);
    const activePlayer = adventure.players[activeRole];
    controls.update(state, { id: activePlayer.id, isHost: false });
    if (state.phase === 'victory' && !victoryShown) {
      victoryShown = true;
      const h = $('help');
      if (h) {
        h.querySelector('strong').textContent = 'Starlight Beacon Restored!';
        const combos = state.players.reduce((s, p) => s + (p.stats?.combos || 0), 0);
        h.querySelector('span').innerHTML = `You and your partner calmed <b>Tempest-9</b> in <b>${Math.round(state.time || 0)}s</b> with <b>${combos}</b> co-op combos! Choose any chapter to play again:`;
        $('begin').textContent = 'Play Again';
        h.style.display = 'flex';
      }
    }
  }

  if (state.level && builtChapter !== state.chapter) {
    rebuildLevel(state.level, state.chapter);
    audio.preloadChapter(state.chapter);
  }

  // Animate distant lighthouse beacon & gentle ocean swell
  lhBeamPivot.rotation.y = now * 0.00055;
  ocean.position.y = -2.6 + Math.sin(now * 0.0012) * 0.12;

  // Sync HUD (cached so we never thrash DOM 60x/sec!), objective pill, speaker badge & SFX
  const chTitle = state.chapterTitle || 'Lumen & Tide';
  if (hudCache.chapter !== chTitle) { hudCache.chapter = chTitle; $('chapterLabel').textContent = chTitle; }
  const callTxt = state.call || '';
  if (hudCache.call !== callTxt) { hudCache.call = callTxt; $('call').textContent = callTxt; }
  const storyTxt = state.story || '';
  if ($('storyText') && hudCache.story !== storyTxt) { hudCache.story = storyTxt; $('storyText').textContent = storyTxt; }
  const spk = state.speaker || 'lumen';
  if ($('speakerTag') && hudCache.speaker !== spk) {
    hudCache.speaker = spk;
    $('speakerTag').textContent = SPEAKER_NAMES[spk] || 'LUMEN';
    $('speakerTag').className = spk;
  }
  const obj = state.objective;
  if ($('objPill')) {
    const lbl = obj?.label || '';
    const who = obj?.who || 'both';
    if (hudCache.objLabel !== lbl || hudCache.objWho !== who) {
      hudCache.objLabel = lbl; hudCache.objWho = who;
      if (lbl) {
        $('objPill').textContent = lbl;
        $('objPill').className = who;
        $('objPill').style.display = '';
      } else {
        $('objPill').style.display = 'none';
      }
    }
  }
  if (obj && state.phase !== 'victory') {
    objBeacon.visible = true;
    objBeacon.position.set(obj.x, obj.y, obj.z);
    objCone.position.y = 1.55 + Math.sin(now * 0.006) * 0.24;
    objCone.rotation.y = now * 0.0028;
    const pulse = 0.85 + Math.sin(now * 0.007) * 0.2;
    objHalo.scale.setScalar(pulse);
    const col = OBJ_COLORS[obj.who] || '#68ffcf';
    objConeMat.color.set(col);
    objHaloMat.color.set(col);
  } else {
    objBeacon.visible = false;
  }

  if (state.chapter === 3) ensureBossGlb();
  audio.setMode(state.phase === 'victory' ? 'victory' : state.chapter === 3 ? 'boss' : 'explore');
  if (state.fx) {
    if (state.fx.beam > lastFx.beam) audio.play('beam');
    if (state.fx.wave > lastFx.wave) audio.play('wave');
    if (state.fx.spring > lastFx.spring) audio.play('spring');
    lastFx.beam = state.fx.beam; lastFx.wave = state.fx.wave; lastFx.spring = state.fx.spring;
  }
  if (state.event !== lastEvent) {
    lastEvent = state.event;
    if (audio.isEnabled() && lastSpokenEvent !== state.event) {
      lastSpokenEvent = state.event;
      audio.speak(state.voiceId, state.speaker);
    }
    const c = state.call || '';
    if (/restored|victory/i.test(c)) audio.play('victory');
    else if (/core struck/i.test(c)) audio.play('bossHit');
    else if (/blinded/i.test(c)) audio.play('blind');
    else if (/shattered/i.test(c)) audio.play('shatter');
    else if (/recalled/i.test(c)) audio.play('recall');
    else if (/geyser/i.test(c)) audio.play('spring');
    else if (/raised|lowered|recovered|complete|sun-bridge/i.test(c)) audio.play('switch');
    else if (/over here/i.test(c)) audio.play('ping');
  }

  // Sync dynamic platforms, crystals, switches, plates, latches, crates, sockets, goal
  if (state.level) {
    for (const pl of state.level.platforms) {
      const m = refs.platforms.get(pl.id);
      if (m) m.visible = pl.active !== false;
    }
    for (const cr of state.level.crystals || []) {
      const g = refs.crystals.get(cr.id);
      if (g && g.userData.gem) {
        g.userData.gem.material = cr.charged ? mats.crystalOn : mats.crystalOff;
        g.userData.gem.rotation.y = now * 0.0022;
        g.userData.gem.position.y = Math.sin(now * 0.004) * 0.1;
      }
    }
    for (const p of state.level.plates || []) {
      const m = refs.plates.get(p.id);
      if (m) m.material = p.pressed ? mats.brassOn : mats.brass;
    }
    for (const sw of state.level.seesaws || []) {
      const m = refs.seesaws.get(sw.id);
      if (m) m.rotation.z = sw.tilt * 0.34;
    }
    for (const sw of state.level.switches || []) {
      const m = refs.switches.get(sw.id);
      if (m) m.material = sw.triggered ? mats.brassOn : mats.brass;
    }
    for (const l of state.level.latches || []) {
      const m = refs.latches.get(l.id);
      if (m) {
        m.position.y = l.y + (l.pinned || l.locked ? 0 : Math.sin(l.phase) * 0.45);
        m.material = l.locked ? mats.latchDone : l.pinned ? mats.latchPin : mats.latch;
      }
    }
    for (const c of state.level.crates || []) {
      const m = refs.crates.get(c.id);
      if (m) m.visible = !c.broken;
    }
    const sockPulse = 0.9 + Math.sin(now * 0.006) * 0.16;
    for (const sRing of refs.sockets) sRing.scale.setScalar(sockPulse);

    if (refs.goal && state.level.goal) {
      refs.goal.material = state.level.goal.unlocked ? mats.goalOpen : mats.goalLock;
      refs.goal.rotation.y = now * 0.0014;
    }

    // Sync Tempest-9 Boss & telegraphed lightning hazards
    const b = state.level.boss;
    const bossVisible = !!b && b.state !== 'defeated';
    bossRoot.visible = bossVisible;
    bossShadow.visible = bossVisible;
    $('bossBar').hidden = !b;
    if (b) {
      $('bossFill').style.width = `${Math.round((b.hp / b.maxHp) * 100)}%`;
      bossDispAngle = shortestAngleLerp(bossDispAngle, b.angle, 1 - Math.exp(-14 * dt));
      bossRoot.position.set(b.x, b.y + (b.state === 'hurt' ? Math.sin(now * 0.04) * 0.18 : 0), b.z);
      bossRoot.rotation.y = bossDispAngle;
      bossShadow.position.set(b.x, 0.06, b.z);
      suctionCone.visible = !!b.suctionActive && b.state === 'sweep';
      suctionCone.rotation.z = now * 0.008;
    }
    const hazards = b?.hazards || [];
    for (let i = 0; i < hazardPool.length; i++) {
      const g = hazardPool[i], h = hazards[i];
      g.visible = !!h;
      if (h) {
        g.position.set(h.x, 0.05, h.z);
        const charge = 1 - Math.max(0, h.ttl / 1.35);
        g.userData.ring.scale.setScalar(h.r * (0.55 + charge * 0.45));
        g.userData.ring.material.color.set(h.struck ? '#a8f6ff' : '#ff4da6');
        if (h.struck && !g.userData.wasStruck) audio.play('thunder');
        g.userData.wasStruck = !!h.struck;
        g.userData.bolt.visible = !!h.struck;
      } else {
        g.userData.wasStruck = false;
      }
    }
  }

  // Sync Lumen & Tide 3D sprites with smooth exponential interpolation (zero 30 Hz stutter!)
  const interpAlpha = embedded ? (1 - Math.exp(-18 * dt)) : 1;
  for (let i = 0; i < 2; i++) {
    const p = state.players[i], g = playerGroups[i], sh = playerShadows[i];
    if (!p) continue;
    if (p.vy > 7.5 && !lastJump[i]) audio.play('jump');
    lastJump[i] = p.vy > 7.5;
    if (p.grounded && !lastGrounded[i]) audio.play('land');
    lastGrounded[i] = !!p.grounded;

    const dx = p.x - dispPos[i].x, dy = p.y - dispPos[i].y, dz = p.z - dispPos[i].z;
    if (dx * dx + dy * dy + dz * dz > 16) {
      dispPos[i].set(p.x, p.y, p.z);
    } else {
      dispPos[i].x += dx * interpAlpha;
      dispPos[i].y += dy * interpAlpha;
      dispPos[i].z += dz * interpAlpha;
    }
    const targetYaw = -p.facing + Math.PI / 2;
    dispRot[i] = shortestAngleLerp(dispRot[i], targetYaw, interpAlpha);

    const bob = p.grounded && Math.hypot(p.vx, p.vz) > 0.4 ? Math.abs(Math.sin(now * 0.015)) * 0.08 : 0;
    g.position.set(dispPos[i].x, dispPos[i].y + bob, dispPos[i].z);
    g.rotation.y = dispRot[i];
    g.rotation.x = p.powerAnim > 0 ? Math.sin(p.powerAnim * 18) * 0.35 : 0;

    const floorY = shadowFloorY(state.level, dispPos[i].x, dispPos[i].y, dispPos[i].z);
    sh.visible = floorY > -2.0;
    sh.position.set(dispPos[i].x, floorY, dispPos[i].z);
    const shScale = Math.max(0.42, 1.0 - Math.max(0, dispPos[i].y - floorY) * 0.1);
    sh.scale.setScalar(shScale);
  }

  // Sync pooled Light-Prisms, 3D Sun-Beams, expanding Tidal Waves, sparks & pings
  const nails = state.nails || [];
  for (let i = 0; i < prismPool.length; i++) {
    const obj = prismPool[i], n = nails[i];
    obj.visible = !!n;
    if (n) { obj.position.set(n.x, n.y, n.z); obj.rotation.y = now * 0.0025; }
  }
  const beams = state.beams || [];
  for (let i = 0; i < beamPool.length; i++) {
    const bm = beamPool[i], b = beams[i];
    bm.visible = !!b;
    if (b) {
      _v0.set(b.x0, b.y0, b.z0);
      _v1.set(b.x1, b.y1, b.z1);
      _dir.subVectors(_v1, _v0);
      const len = Math.max(0.1, _dir.length());
      bm.position.addVectors(_v0, _v1).multiplyScalar(0.5);
      bm.scale.set(1, len, 1);
      bm.quaternion.setFromUnitVectors(_up, _dir.normalize());
      bm.material.opacity = Math.min(0.95, (b.ttl / 0.42) * 0.95);
    }
  }
  const waves = state.waves || [];
  for (let i = 0; i < wavePool.length; i++) {
    const wv = wavePool[i], w = waves[i];
    wv.visible = !!w;
    if (w) {
      wv.position.set(w.x, w.y, w.z);
      wv.scale.setScalar(Math.max(0.3, w.r));
      wv.material.opacity = Math.min(0.85, (w.ttl / 0.42) * 0.85);
    }
  }
  const sparks = state.sparks || [];
  for (let i = 0; i < sparkPool.length; i++) {
    const orb = sparkPool[i], sp = sparks[i];
    orb.visible = !!sp;
    if (sp) {
      orb.position.set(sp.x, sp.y, sp.z);
      orb.scale.setScalar(Math.max(0.1, sp.ttl / 0.5));
      orb.material.color.set(sp.color);
    }
  }
  const pings = state.pings || [];
  for (let i = 0; i < pingPool.length; i++) {
    const ring = pingPool[i], pg = pings[i];
    ring.visible = !!pg;
    if (pg) {
      ring.position.set(pg.x, pg.y + Math.sin(now * 0.01) * 0.2, pg.z);
      ring.material.color.set(pg.color);
    }
  }

  // Dynamic shared co-op camera framing both spirits smoothly (zero allocations!)
  const p0 = state.players[0], p1 = state.players[1];
  if (p0 && p1) {
    const mx = (dispPos[0].x + dispPos[1].x) / 2;
    const my = Math.max(0.8, (dispPos[0].y + dispPos[1].y) / 2 + 1.0);
    const mz = (dispPos[0].z + dispPos[1].z) / 2;
    const spread = Math.hypot(dispPos[0].x - dispPos[1].x, dispPos[0].z - dispPos[1].z);
    const dist = Math.max(12.5, Math.min(24, 11.5 + spread * 0.85));
    _wantPos.set(mx, my + dist * 0.48, mz + dist * 0.92);
    _wantLook.set(mx, my, mz - 0.5);
    const a = 1 - Math.exp(-5.5 * dt);
    camPos.lerp(_wantPos, a); camLook.lerp(_wantLook, a);
    camera.position.copy(camPos); camera.lookAt(camLook);
  }

  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
