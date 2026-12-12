// 3D Three.js Toy Workshop renderer for Stitch & Patch (TV embedded & /coop-solo).
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createAdventure, setInput, step, snapshot } from '../src/games/coop-sim.js';
import { installControls } from './coop-controls.js';
import { createCoopAudio } from './coop-audio.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const embedded = params.get('mode') === 'tv';
document.body.className = embedded ? 'tv' : 'solo';

const ref = (window.__COOP_REF__ || '').trim();
const assetUrl = (name) => `/game-assets/public/coop-assets/${name}${/^[0-9a-f]{7,40}$/.test(ref) ? `?ref=${ref}` : ''}`;

// Lush synthesized Lighthouse music + co-op SFX (zero extra downloads)
const audio = createCoopAudio();
function unlockAudio() {
  if (audio.unlock()) {
    const btn = $('sound'); if (btn) { btn.textContent = 'Sound on'; btn.setAttribute('aria-pressed', 'true'); }
  }
}
window.CPCoopSound = unlockAudio;
$('sound').onclick = () => {
  if (!audio.isEnabled()) unlockAudio();
  else { audio.setEnabled(false); $('sound').textContent = 'Sound off'; $('sound').setAttribute('aria-pressed', 'false'); }
};

// Scene & warm sunlit Toy Workshop atmosphere
const scene = new THREE.Scene();
scene.background = new THREE.Color('#1d2a3a');
scene.fog = new THREE.Fog('#1d2a3a', 26, 68);
const camera = new THREE.PerspectiveCamera(44, 16 / 9, 0.2, 120);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
$('world').appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight('#fff2d6', '#28364a', 1.15));
const sun = new THREE.DirectionalLight('#ffe4b8', 2.0);
sun.position.set(12, 22, 14);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -26; sun.shadow.camera.right = 26;
sun.shadow.camera.top = 18; sun.shadow.camera.bottom = -18;
scene.add(sun);
const rim = new THREE.DirectionalLight('#6bd4ff', 0.7);
rim.position.set(-14, 10, -12);
scene.add(rim);

// Background giant workshop wall planks for cozy scale
const wallMat = new THREE.MeshStandardMaterial({ color: '#2b394c', roughness: 0.85 });
const wall = new THREE.Mesh(new THREE.PlaneGeometry(110, 42), wallMat);
wall.position.set(8, 10, -10);
scene.add(wall);

const mats = {
  wood: new THREE.MeshStandardMaterial({ color: '#9c683a', roughness: 0.72 }),
  ruler: new THREE.MeshStandardMaterial({ color: '#f2c144', roughness: 0.45 }),
  toolbox: new THREE.MeshStandardMaterial({ color: '#c4312b', roughness: 0.35, metalness: 0.25 }),
  metal: new THREE.MeshStandardMaterial({ color: '#7a8796', roughness: 0.38, metalness: 0.65 }),
  brass: new THREE.MeshStandardMaterial({ color: '#e6b842', roughness: 0.28, metalness: 0.82 }),
  brassOn: new THREE.MeshStandardMaterial({ color: '#6effb0', emissive: '#22aa66', emissiveIntensity: 0.8 }),
  spring: new THREE.MeshStandardMaterial({ color: '#8eff85', roughness: 0.3, metalness: 0.4 }),
  glass: new THREE.MeshPhysicalMaterial({ color: '#a8f0ff', transparent: true, opacity: 0.52, roughness: 0.08, clearcoat: 1 }),
  fuse: new THREE.MeshStandardMaterial({ color: '#ffd94a', emissive: '#ff9d00', emissiveIntensity: 1.1 }),
  peg: new THREE.MeshStandardMaterial({ color: '#7a5230', roughness: 0.82 }),
  goalLock: new THREE.MeshStandardMaterial({ color: '#556070', roughness: 0.5 }),
  goalOpen: new THREE.MeshStandardMaterial({ color: '#68ffcf', emissive: '#1bd6a0', emissiveIntensity: 1.1 }),
  latch: new THREE.MeshStandardMaterial({ color: '#e08e36', roughness: 0.45 }),
  latchPin: new THREE.MeshStandardMaterial({ color: '#68e8ff', emissive: '#1a9ab8', emissiveIntensity: 0.7 }),
  latchDone: new THREE.MeshStandardMaterial({ color: '#52e088', emissive: '#18964c', emissiveIntensity: 0.7 }),
  suction: new THREE.MeshBasicMaterial({ color: '#5ce8ff', transparent: true, opacity: 0.22, side: THREE.DoubleSide }),
};

// Procedural fallback doll & boss meshes (replaced seamlessly when Blender GLBs finish loading)
function fallbackDoll(isStitch) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: isStitch ? '#259ca0' : '#e6942a', roughness: 0.65 });
  const headMat = new THREE.MeshStandardMaterial({ color: isStitch ? '#edd9be' : '#d29e6b', roughness: 0.55 });
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.3, 6, 12), bodyMat);
  torso.position.y = 0.45; torso.castShadow = true; g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), headMat);
  head.position.y = 0.88; head.castShadow = true; g.add(head);
  const tool = new THREE.Mesh(
    isStitch ? new THREE.CylinderGeometry(0.03, 0.01, 0.6, 10) : new THREE.BoxGeometry(0.18, 0.16, 0.34),
    new THREE.MeshStandardMaterial({ color: isStitch ? '#b6c4d4' : '#e8b838', metalness: 0.8, roughness: 0.25 })
  );
  tool.position.set(0.32, 0.56, 0.22);
  if (isStitch) tool.rotation.x = Math.PI / 2;
  g.add(tool);
  return g;
}

function fallbackBoss() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 1.7, 20), mats.toolbox);
  body.rotation.x = Math.PI / 2; body.position.y = 1.05; body.castShadow = true; g.add(body);
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 12), new THREE.MeshStandardMaterial({ color: '#ff2b2b', emissive: '#ff1e1e', emissiveIntensity: 1.2 }));
  core.position.set(0, 2.2, 0); g.add(core);
  return g;
}

function fallbackNail() {
  const g = new THREE.Group();
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.02, 1.0, 10), mats.metal);
  shaft.rotation.x = Math.PI / 2; g.add(shaft);
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 12), mats.brass);
  head.rotation.x = Math.PI / 2; head.position.z = 0.5; g.add(head);
  return g;
}

const gltfTemplates = {};
const loader = new GLTFLoader();
const playerGroups = [new THREE.Group(), new THREE.Group()];
playerGroups[0].add(fallbackDoll(true));
playerGroups[1].add(fallbackDoll(false));
scene.add(playerGroups[0], playerGroups[1]);

const bossRoot = new THREE.Group();
const bossModelSlot = new THREE.Group();
bossModelSlot.add(fallbackBoss());
bossRoot.add(bossModelSlot);
const suctionCone = new THREE.Mesh(new THREE.ConeGeometry(2.2, 7.2, 18, 1, true), mats.suction);
suctionCone.rotation.x = -Math.PI / 2;
suctionCone.position.set(0, 0.9, 5.2);
bossRoot.add(suctionCone);
bossRoot.visible = false;
scene.add(bossRoot);

// Load Blender-authored GLBs asynchronously & swap into live scene cleanly.
// Lazy-load tempest-boss.glb only when entering Chapter 3 to keep initial load fast!
let bossGlbRequested = false;
function loadGlb(name, onLoaded) {
  loader.load(assetUrl(name), (gltf) => {
    const root = gltf.scene;
    root.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } });
    gltfTemplates[name] = root;
    onLoaded(root);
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

// Pre-allocated FX pools (zero per-frame geometry/material allocation!)
const prismPool = [0, 1].map(() => { const g = new THREE.Group(); g.add(fallbackNail()); g.visible = false; scene.add(g); return g; });
const sparkGeo = new THREE.SphereGeometry(0.28, 10, 8);
const sparkPool = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(sparkGeo, new THREE.MeshBasicMaterial({ color: '#ffd36b' })); m.visible = false; scene.add(m); return m; });
const pingGeo = new THREE.TorusGeometry(0.45, 0.06, 8, 16);
const pingPool = Array.from({ length: 4 }, () => { const m = new THREE.Mesh(pingGeo, new THREE.MeshBasicMaterial({ color: '#2cc4d6' })); m.rotation.x = Math.PI / 2; m.visible = false; scene.add(m); return m; });

// Dynamic chapter geometry container
const levelGroup = new THREE.Group();
scene.add(levelGroup);
const fxGroup = new THREE.Group();
scene.add(fxGroup);

let builtChapter = -1;
const refs = { platforms: new Map(), plates: new Map(), seesaws: new Map(), switches: new Map(), latches: new Map(), crates: new Map(), goal: null };

function rebuildLevel(level, chapter) {
  builtChapter = chapter;
  levelGroup.clear();
  for (const m of [refs.platforms, refs.plates, refs.seesaws, refs.switches, refs.latches, refs.crates]) m.clear();

  for (const pl of level.platforms) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(pl.w, pl.h, pl.d), mats[pl.kind] || mats.wood);
    m.position.set(pl.x, pl.y, pl.z);
    m.castShadow = m.receiveShadow = true;
    levelGroup.add(m);
    refs.platforms.set(pl.id, m);
  }
  for (const p of level.plates) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(p.r, p.r, 0.14, 22), mats.brass);
    m.position.set(p.x, p.y, p.z); m.receiveShadow = true;
    levelGroup.add(m); refs.plates.set(p.id, m);
  }
  for (const sw of level.seesaws) {
    const g = new THREE.Group(); g.position.set(sw.x, sw.y, sw.z);
    const pivot = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.5, 4), mats.metal);
    pivot.position.y = -0.1; g.add(pivot);
    const plank = new THREE.Mesh(new THREE.BoxGeometry(sw.w, 0.16, 1.4), mats.ruler);
    plank.castShadow = plank.receiveShadow = true; g.add(plank);
    levelGroup.add(g); refs.seesaws.set(sw.id, plank);
  }
  for (const sw of level.switches) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.35, 16), mats.brass);
    m.position.set(sw.x, sw.y, sw.z); levelGroup.add(m); refs.switches.set(sw.id, m);
  }
  for (const l of level.latches) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.5, 1.3), mats.latch);
    m.position.set(l.x, l.y, l.z); m.castShadow = true; levelGroup.add(m); refs.latches.set(l.id, m);
  }
  for (const sp of level.springs) {
    const coil = new THREE.Mesh(new THREE.CylinderGeometry(sp.r * 0.85, sp.r * 0.95, 0.28, 16), mats.spring);
    coil.position.set(sp.x, sp.y, sp.z); levelGroup.add(coil);
  }
  for (const c of level.crates) {
    const g = new THREE.Group(); g.position.set(c.x, c.y, c.z);
    const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 1.25, 16), mats.glass);
    const fuse = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.72, 12), mats.fuse);
    g.add(jar, fuse); levelGroup.add(g); refs.crates.set(c.id, g);
  }
  if (level.pegWall) {
    const pw = level.pegWall;
    const w = pw.xMax - pw.xMin + 1.2, h = pw.yMax - pw.yMin + 1.2;
    const wallMesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.45), mats.peg);
    wallMesh.position.set((pw.xMin + pw.xMax) / 2, (pw.yMin + pw.yMax) / 2, pw.z);
    wallMesh.receiveShadow = true; levelGroup.add(wallMesh);
  }
  if (level.goal) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.16, 12, 26), mats.goalLock);
    ring.position.set(level.goal.x, level.goal.y + 1.25, level.goal.z);
    levelGroup.add(ring); refs.goal = ring;
  }
}

// Standalone solo state vs embedded TV state
let selectedChapter = 1, activeRole = 0, started = embedded;
let adventure = createAdventure([{ id: 'solo-stitch', name: 'You (Stitch)' }], 1);
let state = snapshot(adventure);
let lastEvent = -1;

const controls = !embedded ? installControls((m) => {
  if (m.t === 'coop:quit') { location.href = '/'; return; }
  const activePlayer = adventure.players[activeRole];
  if (activePlayer) setInput(adventure, activePlayer.id, m);
}, {
  onSwap() {
    activeRole = 1 - activeRole;
    for (let i = 0; i < 2; i++) {
      adventure.players[i].bot = i !== activeRole;
      adventure.players[i].input = {};
    }
  },
}) : null;

if (!embedded) {
  for (const btn of document.querySelectorAll('[data-ch]')) {
    btn.onclick = () => {
      selectedChapter = Number(btn.dataset.ch);
      for (const b of document.querySelectorAll('[data-ch]')) b.classList.toggle('on', b === btn);
    };
  }
  const startAdventure = () => {
    unlockAudio();
    adventure = createAdventure([{ id: 'solo-lumen', name: 'Lumen' }], selectedChapter);
    activeRole = 0;
    adventure.players[0].bot = false; adventure.players[1].bot = true;
    state = snapshot(adventure);
    started = true;
    $('help').style.display = 'none';
  };
  $('begin').textContent = 'Start Adventure';
  $('begin').onclick = startAdventure;
  if (window.__COOP_AUTOSTART__) { window.__COOP_AUTOSTART__ = false; startAdventure(); }
  $('swap').onclick = () => {
    activeRole = 1 - activeRole;
    for (let i = 0; i < 2; i++) {
      adventure.players[i].bot = i !== activeRole;
      adventure.players[i].input = {};
    }
  };
  $('exit').onclick = () => { location.href = '/'; };
} else {
  window.addEventListener('message', (e) => {
    if (e.source !== parent || e.origin !== location.origin) return;
    if (e.data?.t === 'coop:state' && e.data.g) state = e.data.g;
  });
  parent.postMessage({ t: 'coop:ready' }, location.origin);
}

function resize() {
  const w = $('world').clientWidth, h = $('world').clientHeight;
  if (!w || !h) return;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe($('world'));
resize();

let lastFrame = performance.now(), acc = 0;
const lastJump = [false, false];
const camPos = new THREE.Vector3(-4, 7, 15), camLook = new THREE.Vector3(0, 1.5, 0);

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
  }

  if (state.level && builtChapter !== state.chapter) rebuildLevel(state.level, state.chapter);

  // Sync HUD, dynamic music mode & rich co-op SFX
  $('chapterLabel').textContent = state.chapterTitle || 'Lumen & Tide';
  $('call').textContent = state.call || '';
  $('story').textContent = state.story || '';
  if (state.chapter === 3) ensureBossGlb();
  audio.setMode(state.phase === 'victory' ? 'victory' : state.chapter === 3 ? 'boss' : 'explore');
  if (state.event !== lastEvent) {
    lastEvent = state.event;
    const c = state.call || '';
    if (/restored|victory/i.test(c)) audio.play('victory');
    else if (/core struck/i.test(c)) audio.play('bossHit');
    else if (/blinded/i.test(c)) audio.play('blind');
    else if (/shattered/i.test(c)) audio.play('shatter');
    else if (/prism|charged/i.test(c)) audio.play('beam');
    else if (/recalled/i.test(c)) audio.play('recall');
    else if (/geyser/i.test(c)) audio.play('spring');
    else if (/raised|lowered|recovered|complete/i.test(c)) audio.play('switch');
    else if (/over here/i.test(c)) audio.play('ping');
    else audio.play('wave');
  }

  // Sync dynamic platforms, switches, plates, latches, crates, goal
  if (state.level) {
    for (const pl of state.level.platforms) {
      const m = refs.platforms.get(pl.id);
      if (m) m.visible = pl.active !== false;
    }
    for (const p of state.level.plates) {
      const m = refs.plates.get(p.id);
      if (m) m.material = p.pressed ? mats.brassOn : mats.brass;
    }
    for (const sw of state.level.seesaws) {
      const m = refs.seesaws.get(sw.id);
      if (m) m.rotation.z = sw.tilt * 0.34;
    }
    for (const sw of state.level.switches) {
      const m = refs.switches.get(sw.id);
      if (m) m.material = sw.triggered ? mats.brassOn : mats.brass;
    }
    for (const l of state.level.latches) {
      const m = refs.latches.get(l.id);
      if (m) {
        m.position.y = l.y + (l.pinned || l.locked ? 0 : Math.sin(l.phase) * 0.45);
        m.material = l.locked ? mats.latchDone : l.pinned ? mats.latchPin : mats.latch;
      }
    }
    for (const c of state.level.crates) {
      const m = refs.crates.get(c.id);
      if (m) m.visible = !c.broken;
    }
    if (refs.goal && state.level.goal) {
      refs.goal.material = state.level.goal.unlocked ? mats.goalOpen : mats.goalLock;
      refs.goal.rotation.y = now * 0.0014;
    }

    // Sync Vacuum Boss
    const b = state.level.boss;
    bossRoot.visible = !!b && b.state !== 'defeated';
    $('bossBar').hidden = !b;
    if (b) {
      $('bossFill').style.width = `${Math.round((b.hp / b.maxHp) * 100)}%`;
      bossRoot.position.set(b.x, b.y + (b.state === 'hurt' ? Math.sin(now * 0.04) * 0.18 : 0), b.z);
      bossRoot.rotation.y = b.angle;
      suctionCone.visible = !!b.suctionActive && b.state === 'sweep';
      suctionCone.rotation.z = now * 0.008;
    }
  }

  // Sync Lumen & Tide 3D sprites
  for (let i = 0; i < 2; i++) {
    const p = state.players[i], g = playerGroups[i];
    if (!p) continue;
    if (p.vy > 7.5 && !lastJump[i]) audio.play('jump');
    lastJump[i] = p.vy > 7.5;
    g.position.set(p.x, p.y, p.z);
    g.rotation.y = -p.facing + Math.PI / 2;
    const bob = p.grounded && Math.hypot(p.vx, p.vz) > 0.4 ? Math.abs(Math.sin(now * 0.015)) * 0.08 : 0;
    g.position.y += bob;
    g.rotation.x = p.powerAnim > 0 ? Math.sin(p.powerAnim * 18) * 0.35 : 0;
  }

  // Sync pooled Light-Prisms, sparks & pings (zero per-frame allocations!)
  const nails = state.nails || [];
  for (let i = 0; i < prismPool.length; i++) {
    const obj = prismPool[i], n = nails[i];
    obj.visible = !!n;
    if (n) { obj.position.set(n.x, n.y, n.z); obj.rotation.y = now * 0.0025; }
  }
  const sparks = state.sparks || [];
  for (let i = 0; i < sparkPool.length; i++) {
    const orb = sparkPool[i], sp = sparks[i];
    orb.visible = !!sp;
    if (sp) { orb.position.set(sp.x, sp.y, sp.z); orb.scale.setScalar(Math.max(0.1, sp.ttl / 0.5)); orb.material.color.set(sp.color); }
  }
  const pings = state.pings || [];
  for (let i = 0; i < pingPool.length; i++) {
    const ring = pingPool[i], pg = pings[i];
    ring.visible = !!pg;
    if (pg) { ring.position.set(pg.x, pg.y + Math.sin(now * 0.01) * 0.2, pg.z); ring.material.color.set(pg.color); }
  }

  // Dynamic shared co-op camera framing both dolls smoothly
  const p0 = state.players[0], p1 = state.players[1];
  if (p0 && p1) {
    const mx = (p0.x + p1.x) / 2, my = Math.max(0.8, (p0.y + p1.y) / 2 + 1.0), mz = (p0.z + p1.z) / 2;
    const spread = Math.hypot(p0.x - p1.x, p0.z - p1.z);
    const dist = Math.max(12.5, Math.min(24, 11.5 + spread * 0.85));
    const wantPos = new THREE.Vector3(mx, my + dist * 0.48, mz + dist * 0.92);
    const wantLook = new THREE.Vector3(mx, my, mz - 0.5);
    const a = 1 - Math.exp(-5.5 * dt);
    camPos.lerp(wantPos, a); camLook.lerp(wantLook, a);
    camera.position.copy(camPos); camera.lookAt(camLook);
  }

  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
