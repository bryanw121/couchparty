// 3D Three.js renderer for Lumen & Tide: The Clockwork Lighthouse (TV embedded & /coop-solo).
// Supports 3 distinct graphic & gameplay prototype variations ('coastal', 'neon', 'crafted')
// with procedural PBR textures, sculpted islands, spinning rideable gears, patrolling 3D enemies,
// collectible Star-Motes, Co-op Synergy Tether, Air-Dash trails, squash-and-stretch, and 60 FPS budget.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createAdventure, cleanInput, clamp, setInput, setVariant, step, snapshot } from '../src/games/coop-sim.js';
import { installControls } from './coop-controls.js';
import { createCoopAudio } from './coop-audio.js';
import { createScenes } from './coop-scenes.js';
import { createGags } from './coop-gags.js';
import { buildBackdrop, buildPlatform, buildGear, buildEnemy, makeLumen, makeTide, heroRing, createLook, makeBoss, buildBlockWall,
  buildWall, buildStormWave, buildWindKey, buildPad, buildStormCloud, buildKite, buildGust, buildTurtle, buildGull, buildCage, buildPump, buildBellPost, buildMirror, mirrorYaw, buildTargetCrystal, buildSunPad, buildBigStrike, POLISH } from './coop-look.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const embedded = params.get('mode') === 'tv';
document.body.className = embedded ? 'tv' : 'solo';

// One polished look ("golden hour coast"). The sim still carries a variant field; we always draw coastal.
const selectedVariant = 'coastal';
const urlCh = Number(params.get('ch'));
let selectedChapter = [1, 2, 3].includes(urlCh) ? urlCh : 1;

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
    if (btn) { btn.textContent = '🔊'; btn.setAttribute('aria-pressed', 'true'); }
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
    else { audio.setEnabled(false); $('sound').textContent = '🔇'; $('sound').setAttribute('aria-pressed', 'false'); }
  };
}

// Scene, lighting rig & swappable themed backdrop
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.3, 400);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
$('world').appendChild(renderer.domElement);
const backdrop = buildBackdrop(scene);
const look = createLook(renderer, scene, camera, { quality: params.get('quality') || '' });

// Shared PBR materials for interactive puzzle elements
const mats = {
  stone: new THREE.MeshStandardMaterial({ color: '#b7aa9a', roughness: 0.85 }),
  ruler: new THREE.MeshStandardMaterial({ color: '#f2c144', roughness: 0.38 }),
  metal: new THREE.MeshStandardMaterial({ color: '#8a9ab0', roughness: 0.5, metalness: 0.3 }),
  brass: new THREE.MeshStandardMaterial({ color: '#e6b842', roughness: 0.4, metalness: 0.3 }),
  brassOn: new THREE.MeshStandardMaterial({ color: '#6effb0', emissive: '#22aa66', emissiveIntensity: 0.9 }),
  spring: new THREE.MeshStandardMaterial({ color: '#5ce8ff', emissive: '#1e90b8', emissiveIntensity: 0.65, roughness: 0.25 }),
  glass: new THREE.MeshStandardMaterial({ color: '#c8f6ff', emissive: '#3ac8ff', emissiveIntensity: 0.35, transparent: true, opacity: 0.82, roughness: 0.1, flatShading: true }),
  fuse: new THREE.MeshStandardMaterial({ color: '#ffd94a', emissive: '#ff9d00', emissiveIntensity: 1.2 }),
  crystalOff: new THREE.MeshStandardMaterial({ color: '#ffd452', emissive: '#e69500', emissiveIntensity: 0.9, roughness: 0.2 }),
  crystalOn: new THREE.MeshStandardMaterial({ color: '#fff3b0', emissive: '#ffc23a', emissiveIntensity: 3.2, roughness: 0.2 }),
  mote: new THREE.MeshStandardMaterial({ color: '#fff08a', emissive: '#ffbb22', emissiveIntensity: 2.2, roughness: 0.15 }),
  peg: new THREE.MeshStandardMaterial({ color: '#46586e', roughness: 0.75 }),
  socket: new THREE.MeshBasicMaterial({ color: '#ffd452', transparent: true, opacity: 0.88 }),
  goalLock: new THREE.MeshStandardMaterial({ color: '#b39a7a', roughness: 0.6 }),
  goalOpen: new THREE.MeshStandardMaterial({ color: '#b8fff0', emissive: '#2fe0b0', emissiveIntensity: 3.0 }),
  latch: new THREE.MeshStandardMaterial({ color: '#e08e36', emissive: '#7a4200', emissiveIntensity: 0.32, roughness: 0.4 }),
  latchPin: new THREE.MeshStandardMaterial({ color: '#68e8ff', emissive: '#1a9ab8', emissiveIntensity: 0.95 }),
  latchDone: new THREE.MeshStandardMaterial({ color: '#52e088', emissive: '#18964c', emissiveIntensity: 0.9 }),
  suction: new THREE.MeshBasicMaterial({ color: '#5ce8ff', transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false }),
  shadow: new THREE.MeshBasicMaterial({ color: '#060c14', transparent: true, opacity: 0.36, depthWrite: false }),
};

// Lightweight contact shadows
const shadowGeo = new THREE.CircleGeometry(0.48, 16);
function makeContactShadow(scale = 1) {
  const m = new THREE.Mesh(shadowGeo, mats.shadow);
  m.rotation.x = -Math.PI / 2;
  m.scale.setScalar(scale);
  scene.add(m);
  return m;
}
// Blob shadows only show when real shadows are switched off on a slow TV.
const playerShadows = [makeContactShadow(1.0), makeContactShadow(1.0)];
const bossShadow = makeContactShadow(3.1);
bossShadow.visible = false;

// Procedural fallback sprites & boss (swapped seamlessly when Blender GLBs finish loading)
const loader = new GLTFLoader();
const playerGroups = [new THREE.Group(), new THREE.Group()];
const playerVisuals = [new THREE.Group(), new THREE.Group()];
const heroes = [makeLumen(), makeTide()];
heroes.forEach((h, i) => { h.scale.setScalar(1.3); playerVisuals[i].add(h); });
const heroRings = heroes.map((h) => { const r = heroRing(h.userData.color); scene.add(r); return r; });
playerGroups[0].add(playerVisuals[0]);
playerGroups[1].add(playerVisuals[1]);
scene.add(playerGroups[0], playerGroups[1]);

// Tide's shield bubble and dazed stars, one of each per hero.
const bubbles = [0, 1].map((i) => {
  // soap-bubble shell: clear in the middle, bright cyan rim
  const b = new THREE.Mesh(new THREE.SphereGeometry(1.15, 32, 20), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uA: { value: 1 } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'uniform float uA; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 2.2); vec3 c = mix(vec3(0.35,0.9,1.0), vec3(1.0,0.85,1.0), smoothstep(0.6,1.0,f)); gl_FragColor = vec4(c * (0.08 + f * 1.4) * uA, 1.0); }',
  }));
  b.position.y = 0.95; b.visible = false; playerGroups[i].add(b); return b;
});
const dazed = [0, 1].map((i) => {
  const g = new THREE.Group(); g.position.y = 2.55;
  for (let k = 0; k < 3; k++) {
    const st = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe875').multiplyScalar(2.2), toneMapped: false }));
    st.scale.set(1, 1, 0.45); const a = k / 3 * Math.PI * 2; st.position.set(Math.cos(a) * 0.62, 0, Math.sin(a) * 0.62); g.add(st);
  }
  g.visible = false; playerGroups[i].add(g); return g;
});
// Lumen's lantern: a warm pool of light on the ground (radius = level.lanternRadius).
const lanternTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,214,120,0.75)'); gr.addColorStop(0.6, 'rgba(255,170,60,0.35)'); gr.addColorStop(0.93, 'rgba(255,150,40,0.18)'); gr.addColorStop(1, 'rgba(255,150,40,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const lanternDisc = new THREE.Mesh(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ map: lanternTex, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
lanternDisc.rotation.x = -Math.PI / 2; lanternDisc.visible = false; scene.add(lanternDisc);
const lanternEdge = new THREE.Mesh(new THREE.RingGeometry(0.975, 1, 64), new THREE.MeshBasicMaterial({ color: '#ffc860', transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
lanternEdge.rotation.x = -Math.PI / 2; lanternDisc.add(lanternEdge); lanternEdge.position.z = 0.001;
const bigStrike = buildBigStrike(); scene.add(bigStrike);
const stormWave = buildStormWave(); stormWave.visible = false; scene.add(stormWave);
let lastCaught = 0, waveShown = 0, waveWasActive = false;
const tinyS = [1, 1];
const anim = [0, 1].map(() => ({ phase: 0, walk: 0, sq: 1, sqV: 0, leanX: 0, leanZ: 0, lastYaw: 0, lastVy: 0, wasUp: false, mouth: 0, squint: 1, flip: 0, tumble: 0, airJumps: 0, hadJump: false, blinkAt: 1500 + Math.random() * 2500, look: 0, lookT: 0 }));
// blinks and little glances: they make the heroes feel alive between actions (runs in cutscenes too)
function animateFaces(now, dt) {
  for (let i = 0; i < 2; i++) {
    const an = anim[i], u = heroes[i].userData;
    if (now > an.blinkAt + 140) an.blinkAt = now + 1800 + Math.random() * 3200 + (Math.random() < 0.2 ? -1500 : 0);
    const b = now > an.blinkAt ? Math.sin(((now - an.blinkAt) / 140) * Math.PI) : 0;
    if (u.eyes) u.eyes.forEach((e) => { e.scale.y = Math.max(0.08, (1 - b) * an.squint); });
  }
}
const kite = buildKite(); playerGroups[0].add(kite);
const towRope = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 5), new THREE.MeshStandardMaterial({ color: '#e8d3a0' }));
towRope.visible = false; scene.add(towRope);
const gustPool = Array.from({ length: 6 }, () => { const g = buildGust(); scene.add(g); return g; });
let lastGlideFails = 0;
// the friend saved in Ch. 1 (turtle or gull): one actor that plays the freed / peck / catch moments and the ending
const friendActor = { turtle: buildTurtle(), gull: buildGull() };
scene.add(friendActor.turtle, friendActor.gull); friendActor.turtle.visible = friendActor.gull.visible = false;
let lastFriendAt = null, friendAnim = null;
// camera sections ('diorama' | 'side' | ...): ease between rigs over ~1 s when the sim's view changes
let camView = 'diorama', camPrev = 'diorama', camViewChangedAt = -1e9, camViewDir = 0;
const _rigA = new THREE.Vector3(), _rigB = new THREE.Vector3(), _lookA = new THREE.Vector3(), _lookB = new THREE.Vector3();
// camera polish: each view has its own lens; shifts swing from the live pose over CAM_BLEND s; a damped spring follows
const VIEW_FOV = { diorama: 40, orbit: 40, side: 34, top: 36, tiny: 50, chase: 48 };
const CAM_BLEND = 1.7;
const camFrom = { look: new THREE.Vector3(), off: new THREE.Spherical(), fov: 40 };
const camFollowPos = new THREE.Vector3(), camFollowLook = new THREE.Vector3(), camFollowVel = new THREE.Vector3(), camFollowLookVel = new THREE.Vector3();
const camLead = new THREE.Vector3(), _leadT = new THREE.Vector3(), _tmpV = new THREE.Vector3(), _off = new THREE.Spherical(), _offB = new THREE.Spherical();
let camFov = 40, camInit = false, hitStop = 0;
function springTo(x, v, target, w, dt) {
  // critically damped spring (exact step), w = stiffness in 1/s
  const ex = Math.exp(-w * dt);
  _springD.subVectors(x, target);
  _springT.copy(v).addScaledVector(_springD, w).multiplyScalar(dt);
  v.addScaledVector(_springT, -w).multiplyScalar(ex);
  x.copy(target).add(_springD.add(_springT).multiplyScalar(ex));
}
const _springD = new THREE.Vector3(), _springT = new THREE.Vector3();
function cineBars() {
  const b = document.getElementById('cine'); if (!b) return;
  b.classList.remove('on'); void b.offsetWidth; b.classList.add('on');
}

const bossRoot = new THREE.Group();
const bossModelSlot = new THREE.Group();
const bossModel = makeBoss();
bossModel.scale.setScalar(0.95);
bossModelSlot.add(bossModel);
bossRoot.add(bossModelSlot);
const suctionCone = new THREE.Mesh(new THREE.ConeGeometry(2.2, 7.2, 16, 1, true), mats.suction);
suctionCone.rotation.x = -Math.PI / 2;
suctionCone.position.set(0, 0.9, 5.2);
bossRoot.add(suctionCone);
bossRoot.visible = false;
scene.add(bossRoot);

// Pre-allocated VFX pools (zero per-frame allocations!)
const prismPool = [0, 1].map(() => {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.34), mats.crystalOff));
  g.visible = false; scene.add(g); return g;
});

const beamGeo = new THREE.CylinderGeometry(0.09, 0.14, 1, 8);
const beamGlowGeo = new THREE.CylinderGeometry(0.3, 0.36, 1, 12, 1, true);
const beamPool = Array.from({ length: 8 }, () => {
  const m = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff6c8').multiplyScalar(3), transparent: true, opacity: 0.95, toneMapped: false }));
  const sheath = new THREE.Mesh(beamGlowGeo, new THREE.MeshBasicMaterial({ color: '#ffb02e', transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false }));
  m.add(sheath);
  m.visible = false; scene.add(m); return m;
});

// Co-op Synergy Tether Beam linking Lumen & Tide when close together!
const synergyBeam = new THREE.Mesh(
  new THREE.CylinderGeometry(0.045, 0.045, 1, 6),
  new THREE.MeshBasicMaterial({ color: '#68ffcf', transparent: true, opacity: 0.55 })
);
synergyBeam.visible = false;
scene.add(synergyBeam);

const waveGeo = new THREE.TorusGeometry(1.0, 0.09, 8, 24);
const wavePool = Array.from({ length: 4 }, () => {
  const m = new THREE.Mesh(waveGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color('#9ff4ff').multiplyScalar(2), transparent: true, opacity: 0.85, toneMapped: false }));
  m.rotation.x = Math.PI / 2; m.visible = false; scene.add(m); return m;
});

const trailGeo = new THREE.SphereGeometry(0.24, 8, 6);
const trailPool = Array.from({ length: 12 }, () => {
  const m = new THREE.Mesh(trailGeo, new THREE.MeshBasicMaterial({ color: '#ffe875', transparent: true, opacity: 0.65 }));
  m.visible = false; scene.add(m); return m;
});

const hazardRingGeo = new THREE.RingGeometry(0.78, 1.0, 20);
const boltGeo = new THREE.CylinderGeometry(0.18, 0.28, 11, 8);
const hazardPool = Array.from({ length: 4 }, () => {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(hazardRingGeo, new THREE.MeshBasicMaterial({ color: '#ff4da6', transparent: true, opacity: 0.78, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.08;
  const bolt = new THREE.Mesh(boltGeo, new THREE.MeshBasicMaterial({ color: '#a8f6ff', transparent: true, opacity: 0.92 }));
  bolt.position.y = 5.5; bolt.visible = false;
  g.add(ring, bolt); g.userData = { ring, bolt, wasStruck: false }; g.visible = false; scene.add(g); return g;
});

// Each sim spark becomes a little burst of glowing shards flying outward.
const sparkGeo = new THREE.OctahedronGeometry(0.09, 0);
const SHARDS = 7;
const shardDirs = Array.from({ length: SHARDS }, (_, k) => {
  const a = (k / SHARDS) * Math.PI * 2;
  return new THREE.Vector3(Math.cos(a), 0.6 + (k % 3) * 0.35, Math.sin(a)).normalize();
});
const sparkPool = Array.from({ length: 12 }, () => {
  const g = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: '#ffd36b', toneMapped: false });
  for (let k = 0; k < SHARDS; k++) g.add(new THREE.Mesh(sparkGeo, mat));
  g.userData.mat = mat;
  g.visible = false; scene.add(g); return g;
});
const _sparkCol = new THREE.Color();

// Landing dust puffs
const dustGeo = new THREE.SphereGeometry(0.16, 8, 6);
const dustMat = new THREE.MeshBasicMaterial({ color: '#f6e6d0', transparent: true, opacity: 0.7, depthWrite: false });
const dustPool = Array.from({ length: 12 }, () => { const m = new THREE.Mesh(dustGeo, dustMat.clone()); m.visible = false; m.userData = { life: 0, vx: 0, vz: 0 }; scene.add(m); return m; });
let dustNext = 0;
function puffDust(x, y, z) {
  for (let k = 0; k < 6; k++) {
    const d = dustPool[dustNext]; dustNext = (dustNext + 1) % dustPool.length;
    const a = (k / 6) * Math.PI * 2;
    d.position.set(x, y + 0.1, z); d.userData.life = 1; d.userData.vx = Math.cos(a) * 1.6; d.userData.vz = Math.sin(a) * 1.6; d.visible = true;
  }
}
let shake = 0;

const pingGeo = new THREE.TorusGeometry(0.45, 0.06, 8, 16);
const pingPool = Array.from({ length: 4 }, () => {
  const m = new THREE.Mesh(pingGeo, new THREE.MeshBasicMaterial({ color: '#2cc4d6' }));
  m.rotation.x = Math.PI / 2; m.visible = false; scene.add(m); return m;
});

// Floating 3D world-space Objective Beacon
// ---- wordless hints: hero-coloured power glyphs (sun = Lumen's BEAM, ripples = Tide's WAVE) ----
const GLYPH_COL = { sun: '#ffd452', wave: '#5ce8ff', go: '#8affd8', shrink: '#ffd452', key: '#5ce8ff', kite: '#ffd452', gust: '#5ce8ff' };
const glyphTex = {};
for (const kind of ['sun', 'wave', 'go', 'shrink', 'key', 'kite', 'gust']) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), col = GLYPH_COL[kind];
  x.translate(64, 64);
  // dark disc so the icon reads on any background
  x.fillStyle = 'rgba(26,22,48,0.72)'; x.beginPath(); x.arc(0, 0, 58, 0, Math.PI * 2); x.fill();
  x.lineWidth = 6; x.strokeStyle = col; x.stroke();
  x.fillStyle = col; x.strokeStyle = col; x.lineCap = 'round';
  if (kind === 'sun') {
    x.beginPath(); x.arc(0, 0, 17, 0, Math.PI * 2); x.fill();
    x.lineWidth = 7;
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; x.beginPath(); x.moveTo(Math.cos(a) * 27, Math.sin(a) * 27); x.lineTo(Math.cos(a) * 40, Math.sin(a) * 40); x.stroke(); }
  } else if (kind === 'wave') {
    // a little bell with ripples
    x.beginPath(); x.moveTo(-13, 8); x.quadraticCurveTo(-13, -16, 0, -16); x.quadraticCurveTo(13, -16, 13, 8); x.lineTo(17, 12); x.lineTo(-17, 12); x.closePath(); x.fill();
    x.beginPath(); x.arc(0, 15, 4, 0, Math.PI * 2); x.fill();
    x.lineWidth = 5;
    for (const r of [26, 37]) { for (const sgn of [-1, 1]) { x.beginPath(); x.arc(0, 0, r, sgn < 0 ? Math.PI * 0.75 : -Math.PI * 0.25, sgn < 0 ? Math.PI * 1.25 : Math.PI * 0.25); x.stroke(); } }
  } else if (kind === 'shrink') {
    // big figure -> small figure
    x.beginPath(); x.arc(-16, 6, 15, 0, Math.PI * 2); x.fill();
    x.beginPath(); x.arc(22, 14, 7, 0, Math.PI * 2); x.fill();
    x.lineWidth = 5; x.beginPath(); x.moveTo(-2, -18); x.quadraticCurveTo(14, -24, 20, -6); x.stroke();
    x.beginPath(); x.moveTo(20, -6); x.lineTo(12, -10); x.moveTo(20, -6); x.lineTo(23, -15); x.stroke();
  } else if (kind === 'kite') {
    x.beginPath(); x.moveTo(0, -30); x.lineTo(20, -4); x.lineTo(0, 14); x.lineTo(-20, -4); x.closePath(); x.fill();
    x.lineWidth = 4; x.beginPath(); x.moveTo(0, 14); x.quadraticCurveTo(-10, 24, 4, 32); x.stroke();
  } else if (kind === 'gust') {
    x.lineWidth = 7; x.lineJoin = 'round';
    for (const sx of [-16, 0, 16]) { x.beginPath(); x.moveTo(sx - 8, 8 - Math.abs(sx) * 0.3); x.lineTo(sx, -6 - Math.abs(sx) * 0.3); x.lineTo(sx + 8, 8 - Math.abs(sx) * 0.3); x.stroke(); x.beginPath(); x.moveTo(sx, -4); x.lineTo(sx, 26); x.stroke(); }
  } else if (kind === 'key') {
    x.lineWidth = 7;
    for (const sx of [-14, 14]) { x.beginPath(); x.arc(sx, -14, 11, 0, Math.PI * 2); x.stroke(); }
    x.fillRect(-4, -8, 8, 38); x.fillRect(4, 18, 10, 6); x.fillRect(4, 8, 7, 5);
  } else {
    x.lineWidth = 9; x.lineJoin = 'round';
    for (const y0 of [-16, 6]) { x.beginPath(); x.moveTo(-18, y0); x.lineTo(0, y0 + 16); x.lineTo(18, y0); x.stroke(); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; glyphTex[kind] = t;
}
function makeGlyph(kind, size = 0.8) {
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glyphTex[kind], transparent: true, depthWrite: false, toneMapped: false }));
  sp.scale.setScalar(size); sp.renderOrder = 5; return sp;
}
const ACTION_GLYPHS = { CHOOSE: ['sun', 'wave'], BEAM: ['sun'], TOUCH: ['sun'], WAVE: ['wave'], GO: ['go'], HOLD: ['sun', 'wave'], SAVE: ['sun', 'wave'] };
const objGlyphs = { sun: makeGlyph('sun', 1.1), wave: makeGlyph('wave', 1.1), go: makeGlyph('go', 1.1), shrink: makeGlyph('shrink', 1.1), key: makeGlyph('key', 1.1), kite: makeGlyph('kite', 1.1), gust: makeGlyph('gust', 1.1) };

const objBeacon = new THREE.Group();
const objConeMat = new THREE.MeshBasicMaterial({ color: '#ffd452', transparent: true, opacity: 0.92 });
const objCone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.65, 6), objConeMat);
objCone.rotation.x = Math.PI;
objCone.position.y = 1.6;
const objHaloMat = new THREE.MeshBasicMaterial({ color: '#ffd452', transparent: true, opacity: 0.58, side: THREE.DoubleSide });
const objHalo = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.78, 20), objHaloMat);
objHalo.rotation.x = -Math.PI / 2;
objHalo.position.y = -0.35;
objBeacon.add(objCone, objHalo, objGlyphs.sun, objGlyphs.wave, objGlyphs.go, objGlyphs.shrink, objGlyphs.key, objGlyphs.kite, objGlyphs.gust);
objBeacon.visible = false;
scene.add(objBeacon);

// Load Blender-authored GLBs asynchronously
function loadGlb(name, onLoaded) {
  loader.load(assetUrl(name), (gltf) => onLoaded(gltf.scene), undefined, () => {});
}
loadGlb('prism-prop.glb', (root) => { for (const slot of prismPool) { slot.clear(); slot.add(root.clone()); } });


// Dynamic chapter & theme geometry container
const levelGroup = new THREE.Group();
scene.add(levelGroup);
function flashScreen() { const fl = document.getElementById('flash'); if (fl) { fl.classList.remove('on'); void fl.offsetWidth; fl.classList.add('on'); } }
const scenes = createScenes({ scene, camera, levelGroup, playerGroups, playerVisuals, heroes, backdrop, audio, makeGlyph, flash: flashScreen, shake: (v) => { shake = Math.max(shake, v); } });
const gags = createGags({ scene, heroes, audio });
if (params.has('rec')) window.__coopAudio = audio; // lets the clip recorder log sound cues
let sceneWasOn = false, loaderDone = false, dipStage = 0;

let builtChapter = -1, builtVariant = '';
const refs = {
  platforms: new Map(), crystals: new Map(), plates: new Map(), seesaws: new Map(),
  switches: new Map(), latches: new Map(), crates: new Map(),
  gears: [], motes: [], enemies: [], sockets: [], goal: null,
  walls: [], pumps: [], bells: [], mirrors: [], lock: null, storm: null, glyphs: [], keys: [], pads: [], clouds: [], cages: [],
};

function rebuildLevel(level, chapter, variant) {
  builtChapter = chapter;
  builtVariant = variant;

  backdrop.setIsles(level.platforms);

  levelGroup.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose(); });
  levelGroup.clear();
  for (const m of [refs.platforms, refs.crystals, refs.plates, refs.seesaws, refs.switches, refs.latches, refs.crates]) m.clear();
  refs.gears.length = 0; refs.motes.length = 0; refs.enemies.length = 0; refs.sockets.length = 0;
  refs.walls.length = 0; refs.pumps.length = 0; refs.bells.length = 0; refs.mirrors.length = 0;
  refs.lock = refs.storm = null; refs.glyphs.length = 0; refs.keys.length = 0; refs.pads.length = 0; refs.clouds.length = 0; refs.cages.length = 0; lastFriendAt = state?.friendEvent?.at ?? null; friendAnim = null;

  for (const pl of level.platforms) {
    const g = buildPlatform(pl, level.platforms);
    levelGroup.add(g);
    refs.platforms.set(pl.id, g);
  }
  for (const gear of level.gears || []) {
    const g = buildGear(gear);
    levelGroup.add(g);
    refs.gears.push(g);
  }
  for (const mt of level.motes || []) {
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), mats.mote);
    m.position.set(mt.x, mt.y, mt.z);
    levelGroup.add(m);
    refs.motes.push(m);
  }
  for (const en of level.enemies || []) {
    const g = buildEnemy(en);
    g.position.set(en.x, en.y, en.z);
    // Dizzy stun halo above enemy head
    const stunRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.38, 0.045, 6, 14),
      new THREE.MeshBasicMaterial({ color: '#ffe875' })
    );
    stunRing.rotation.x = Math.PI / 2;
    stunRing.position.y = 1.25;
    stunRing.visible = false;
    g.add(stunRing);
    g.userData.stunRing = stunRing;
    levelGroup.add(g);
    refs.enemies.push(g);
  }
  for (const cr of level.crystals || []) {
    const g = new THREE.Group(); g.position.set(cr.x, cr.y, cr.z);
    // pedestal reaches all the way down to whatever the crystal stands over (no floating base)
    const floor = shadowFloorY(level, cr.x, cr.y, cr.z) - 0.03;
    const pedH = Math.max(0.3, cr.y - 0.5 - floor);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.6, pedH, 10), mats.stone);
    ped.position.y = floor + pedH / 2 - cr.y;
    const pedRing = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.06, 6, 20), mats.brass);
    pedRing.rotation.x = Math.PI / 2; pedRing.position.y = floor + pedH - cr.y;
    g.add(pedRing);
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.54), mats.crystalOff);
    g.add(ped, gem); g.userData.gem = gem;
    levelGroup.add(g); refs.crystals.set(cr.id, g);
  }
  for (const sw of level.seesaws || []) {
    const g = new THREE.Group(); g.position.set(sw.x, sw.y, sw.z);
    const pivot = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.5, 4), mats.metal);
    pivot.position.y = -0.1; g.add(pivot);
    const plank = new THREE.Mesh(new THREE.BoxGeometry(sw.w, 0.18, 1.45), mats.ruler);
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
    // stone gate pillars either side so the bobbing lock is framed by a gate instead of floating
    const floor = shadowFloorY(level, l.x, l.y, l.z) - 0.03;
    const ph = l.y + 1.3 - floor;
    for (const s of [-1, 1]) {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.5, ph, 0.5), mats.stone);
      pil.position.set(l.x, floor + ph / 2, l.z + s * 1.0); levelGroup.add(pil);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), mats.brass);
      cap.position.set(l.x, floor + ph + 0.15, l.z + s * 1.0); levelGroup.add(cap);
    }
  }
  for (const sp of level.springs || []) {
    const coil = new THREE.Mesh(new THREE.CylinderGeometry(sp.r * 0.85, sp.r * 0.95, 0.3, 14), mats.spring);
    coil.position.set(sp.x, sp.y, sp.z); levelGroup.add(coil);
  }
  for (const c of level.crates || []) {
    const g = new THREE.Group(); g.position.set(c.x, c.y, c.z);
    if (c.id === 'saltTut') {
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
    levelGroup.add(buildBlockWall(pw, shadowFloorY(level, (pw.xMin + pw.xMax) / 2, pw.yMin, pw.z + 0.5) - 0.03));
  }
  for (const sock of level.pegSockets || []) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.07, 8, 18), mats.socket);
    ring.position.set(sock.x, sock.y, sock.z + 0.12);
    levelGroup.add(ring);
    refs.sockets.push(ring);
  }
  // ---- co-op puzzle pieces ----
  const floorAt = (x, y, z) => shadowFloorY(level, x, y, z) - 0.03;
  for (const w of level.walls || []) {
    if (w.kind === 'cages') { const ph = new THREE.Group(); levelGroup.add(ph); refs.walls.push(ph); continue; } // drawn as two cages below
    const g = buildWall(w, floorAt(w.x, w.y + 0.3, w.z));
    levelGroup.add(g); refs.walls.push(g);
  }
  if (level.pool) {
    const pool = level.pool;
    // pilings and a rope along both sides so the tide pool reads as a basin
    const pile = new THREE.MeshStandardMaterial({ color: '#7a4c2b', roughness: 0.9 });
    const n = Math.round(pool.w / 1.75);
    for (const sz of [-1, 1]) for (let i = 0; i <= n; i++) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 1.6, 7), pile);
      p.position.set(pool.x - pool.w / 2 + i * pool.w / n, -0.5, pool.z + sz * (pool.d / 2 + 0.15)); p.castShadow = true; levelGroup.add(p);
    }
    for (const sz of [-1, 1]) {
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, pool.w, 5), new THREE.MeshStandardMaterial({ color: '#e8d3a0' }));
      rope.rotation.z = Math.PI / 2; rope.position.set(pool.x, 0.15, pool.z + sz * (pool.d / 2 + 0.15)); levelGroup.add(rope);
    }
  }
  for (const pm of level.pumps || []) {
    const g = buildPump(pm, floorAt(pm.x, pm.y + 0.3, pm.z)); levelGroup.add(g); refs.pumps.push(g);
  }
  for (const b of level.bells || []) {
    // the bell hangs at b.y; its post stands on whatever is under it
    // stand on the step it belongs to, even while that step is still dark
    let fl = -2.5;
    for (const pl of level.platforms) { const t = pl.y + pl.h / 2; if (t <= b.y + 0.35 && Math.abs(b.x - pl.x) <= pl.w / 2 && Math.abs(b.z - pl.z) <= pl.d / 2 && t > fl) fl = t; }
    const g = buildBellPost(b, fl);
    g.userData.pivot.position.y = Math.max(1.85, b.y - fl + 0.3);
    levelGroup.add(g); refs.bells.push(g);
  }
  const rig = level.mirrorRig;
  if (rig) {
    const fl = floorAt(rig.padX, rig.y, rig.padZ);
    levelGroup.add(buildSunPad(rig, fl));
    for (const m of rig.mirrors) { const g = buildMirror(m, rig.y, floorAt(m.x, rig.y, m.z)); levelGroup.add(g); refs.mirrors.push(g); }
    refs.lock = buildTargetCrystal(rig.lock, rig.y, floorAt(rig.lock.x, rig.y, rig.lock.z), false); levelGroup.add(refs.lock);
    refs.storm = buildTargetCrystal(rig.storm, rig.y, floorAt(rig.storm.x, rig.y, rig.storm.z), true); levelGroup.add(refs.storm);
  }

  for (const c of level.cages || []) {
    const fl = floorAt(c.x, 0.6, c.z);
    const g = buildCage(fl); g.position.x = c.x; g.position.z = c.z; g.rotation.y = -Math.PI / 2 + (c.z < 0 ? 0.5 : -0.5);
    const pet = c.id === 'turtle' ? buildTurtle() : buildGull(); pet.scale.setScalar(0.75); pet.position.y = 0.2 + (c.id === 'gull' ? 0.25 : 0); pet.rotation.y = Math.PI / 2; g.add(pet);
    levelGroup.add(g); refs.cages.push({ g, pet, id: c.id, x: c.x, z: c.z, y0: g.position.y, sweep: 0 });
    const gk = makeGlyph(c.by === 'stitch' ? 'sun' : 'wave', 0.62); gk.position.set(c.x, fl + 2.3, c.z); gk.userData.y0 = fl + 2.3; gk.userData.done = () => !!state.friend; levelGroup.add(gk); refs.glyphs.push(gk);
  }
  for (const c of level.clouds || []) { const g = buildStormCloud(c); levelGroup.add(g); refs.clouds.push(g); }
  for (const k of level.keys || []) { const g = buildWindKey(k); levelGroup.add(g); refs.keys.push(g); }
  for (const pd of level.pads || []) { const g = buildPad(pd); levelGroup.add(g); refs.pads.push(g); }
  // Small glyphs on everything a power acts on, so players learn "gold = Lumen, cyan = Tide" without reading.
  const glyph = (kind, x, y, z, done) => { const g = makeGlyph(kind, 0.62); g.position.set(x, y, z); g.userData.y0 = y; g.userData.done = done; levelGroup.add(g); refs.glyphs.push(g); };
  (level.walls || []).forEach((w, i) => { if (w.breakBy) glyph(w.breakBy === 'patch' ? 'wave' : 'sun', w.x, floorAt(w.x, w.y + 0.3, w.z) + 3.0, w.z, (L) => L.walls[i].open); });
  (level.pumps || []).forEach((pm) => glyph('wave', pm.x, floorAt(pm.x, pm.y + 0.3, pm.z) + 2.4, pm.z, null));
  (level.bells || []).forEach((b, i) => glyph('wave', b.x, b.y + 1.0, b.z, (L) => L.bells[i].rung));
  if (rig) {
    rig.mirrors.forEach((m) => glyph('wave', m.x, rig.y + 1.3, m.z, (L) => L.mirrorRig.lock.lit));
    glyph('sun', rig.padX, floorAt(rig.padX, rig.y, rig.padZ) + 1.6, rig.padZ, (L) => L.mirrorRig.lock.lit);
  }
  (level.keys || []).forEach((k) => glyph('key', k.x, k.y + 2.6, k.z, null));
  (level.crystals || []).forEach((c, i) => glyph('sun', c.x, c.y + 1.3, c.z, (L) => L.crystals[i].charged));
  (level.crates || []).forEach((c, i) => glyph('wave', c.x, c.y + 1.6, c.z, (L) => L.crates[i].broken));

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
  prev.variant = inc.variant || prev.variant || 'coastal';
  prev.synergy = !!inc.synergy;
  prev.phase = inc.phase;
  prev.scene = inc.scene ?? null;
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
  prev.trails = inc.trails;
  prev.pings = inc.pings;
  prev.sparks = inc.sparks;
  prev.gags = inc.gags || [];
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
  const grs = prev.level.gears || [];
  if (inc.gears) for (let i = 0; i < grs.length; i++) grs[i].angle = inc.gears[i];
  const mts = prev.level.motes || [];
  if (inc.motes) for (let i = 0; i < mts.length; i++) mts[i].taken = !!inc.motes[i];
  const ens = prev.level.enemies || [];
  if (inc.enemies) {
    for (let i = 0; i < ens.length; i++) {
      const t = inc.enemies[i];
      if (t) { ens[i].x = t[0]; ens[i].y = t[1]; ens[i].z = t[2]; ens[i].facing = t[3]; ens[i].state = t[4]; }
    }
  }
  const wls = prev.level.walls || [];
  if (inc.walls) for (let i = 0; i < wls.length; i++) wls[i].open = !!inc.walls[i];
  if (inc.liftTimer != null) prev.level.liftTimer = inc.liftTimer;
  const rg = prev.level.mirrorRig;
  if (rg && inc.mirrors) for (let i = 0; i < rg.mirrors.length; i++) rg.mirrors[i].o = inc.mirrors[i];
  if (rg && inc.mirrorLock) { rg.lock.lit = !!inc.mirrorLock[0]; rg.storm.tripped = !!inc.mirrorLock[1]; }
  const bls = prev.level.bells || [];
  if (inc.bells) for (let i = 0; i < bls.length; i++) bls[i].rung = !!inc.bells[i];
  if (inc.wind != null) prev.level.windTimer = inc.wind;
  const cls = prev.level.clouds || [];
  if (inc.clouds) for (let i = 0; i < cls.length; i++) cls[i].gone = !!inc.clouds[i];
  if (inc.gusts) prev.level.gusts = inc.gusts;
  if (inc.glideFails != null && prev.level.glide) prev.level.glide.fails = inc.glideFails;
  const pds = prev.level.pads || [];
  if (inc.pads) for (let i = 0; i < pds.length; i++) pds[i].done = !!inc.pads[i];
  prev.friend = inc.friend; prev.friendUsed = inc.friendUsed; prev.friendEvent = inc.friendEvent;
  prev.view = inc.view; prev.viewAt = inc.viewAt; prev.viewDir = inc.viewDir; prev.chase = inc.chase;
  if (prev.level.goal) prev.level.goal.unlocked = !!inc.goalOpen;
  if (inc.boss && prev.level.boss) Object.assign(prev.level.boss, inc.boss);
  return prev;
}

// Standalone solo state vs embedded TV state
let activeRole = 0, started = embedded;
let adventure = createAdventure([{ id: 'solo-lumen', name: 'Lumen' }], selectedChapter, selectedVariant);
let state = snapshot(adventure);
let lastEvent = -1;

function applySelectedVariant() {
  setVariant(adventure, 'coastal');
  state.variant = 'coastal';
}
const cycleVariant = () => {};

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
  if (m.t === 'coop:variant') return;
  const activePlayer = adventure.players[activeRole];
  if (activePlayer) setInput(adventure, activePlayer.id, m);
}, { onSwap: doSwap, onVariant: cycleVariant }) : null;

let victoryShown = false;
if (!embedded) {
  for (const btn of document.querySelectorAll('[data-ch]')) {
    btn.classList.toggle('on', Number(btn.dataset.ch) === selectedChapter);
    btn.onclick = () => {
      selectedChapter = Number(btn.dataset.ch);
      for (const b of document.querySelectorAll('[data-ch]')) b.classList.toggle('on', b === btn);
    };
  }
  applySelectedVariant();

  const startAdventure = () => {
    adventure = createAdventure([{ id: 'solo-lumen', name: 'Lumen' }], selectedChapter, selectedVariant);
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
  if (window.__COOP_AUTOSTART__ || params.get('autostart') === '1') {
    window.__COOP_AUTOSTART__ = false;
    startAdventure();
  }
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
  look.setSize(w * renderer.getPixelRatio(), h * renderer.getPixelRatio());
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe($('world'));
resize();

// Reusable scratch objects & smoothed display poses (zero per-frame allocations!)
let lastFrame = performance.now(), acc = 0;
const lastJump = [false, false];
const lastGrounded = [true, true];
const landSquash = [0, 0];
const dispPos = [new THREE.Vector3(-11.5, 0.6, -1.3), new THREE.Vector3(-11.5, 0.6, 1.3)];
const dispRot = [0, 0];
let bossDispAngle = 0;
const camPos = new THREE.Vector3(-8, 6, 12), camLook = new THREE.Vector3(-9, 1.5, 0);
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
const hudCache = { chapter: '', call: '', story: '', speaker: '', objLabel: '', objWho: '', variant: '' };
const lastFx = { beam: 0, wave: 0, spring: 0, dash: 0, mote: 0, ko: 0 };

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
  for (const g of level.gears || []) {
    const top = g.y + 0.22;
    if (top <= y + 0.35 && Math.hypot(x - g.x, z - g.z) <= g.r + 0.25 && top > best) best = top;
  }
  return best + 0.03;
}

function tick(now) {
  let dt = Math.min(0.1, (now - lastFrame) / 1000);
  // hit-stop: big impacts freeze the picture for a beat so they land
  if (hitStop > 0) { hitStop -= dt; dt *= 0.06; }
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
        h.querySelector('span').innerHTML = `You calmed <b>Tempest-9</b> in <b>${Math.round(state.time || 0)}s</b> with <b>${combos}</b> co-op combos! Play again or pick a chapter:`;
        $('begin').textContent = 'Play Again';
        h.style.display = 'flex';
      }
    }
  }

  const curVar = 'coastal';
  if (state.level && (builtChapter !== state.chapter || builtVariant !== curVar)) {
    rebuildLevel(state.level, state.chapter, curVar);
    audio.preloadChapter(state.chapter);
  }

  backdrop.update(now / 1000);
  animateFaces(now, dt);
  if (!loaderDone && builtChapter > 0) {
    // fade the loading screen once the first real frame is up (and it has shown long enough not to flicker)
    loaderDone = true;
    const ld = document.getElementById('loader');
    if (ld) setTimeout(() => ld.classList.add('done'), Math.max(0, 1200 - performance.now()));
  }

  gags.tick(dt);
  // wordless cutscenes own the picture while the sim is in its cutscene phase
  const sceneOn = scenes.update(state.phase === 'cutscene' ? state.scene : null, dt, now);
  if (sceneOn) {
    sceneWasOn = true;
    if (shake > 0) { shake = Math.max(0, shake - dt); const k = shake * shake * 1.6; camera.position.x += Math.sin(now * 0.09) * k; camera.position.y += Math.sin(now * 0.11 + 1) * k; }
    look.render(dt, now);
    requestAnimationFrame(tick);
    return;
  }
  if (sceneWasOn) {
    // cut (under a dip to black) straight to the gameplay camera. The black is painted first, then the first play
    // frame is drawn behind it (that frame compiles the new level's shaders and can take a moment), then it fades.
    sceneWasOn = false; camInit = false; dipStage = 2;
    for (let i = 0; i < 2; i++) { playerGroups[i].scale.setScalar(1); dispPos[i].set(state.players[i]?.x || 0, state.players[i]?.y || 0, state.players[i]?.z || 0); }
  }

  // Sync HUD (cached)
  const chTitle = state.chapterTitle || 'Lumen & Tide';
  if (hudCache.chapter !== chTitle) { hudCache.chapter = chTitle; $('chapterLabel').textContent = chTitle; hudCache.chapterAt = now; }
  $('hud').classList.toggle('quiet', now - (hudCache.chapterAt || 0) > 3500);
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
  const allMotes = state.level?.motes || [];
  const moteTxt = `${allMotes.filter((m) => m.taken).length} / ${allMotes.length}`;
  if ($('moteCount') && hudCache.motes !== moteTxt) { hudCache.motes = moteTxt; $('moteCount').querySelector('b').textContent = moteTxt; }
  if (obj && state.phase !== 'victory') {
    objBeacon.visible = true;
    objBeacon.position.set(obj.x, obj.y, obj.z);
    objCone.position.y = 1.55 + Math.sin(now * 0.006) * 0.24;
    objCone.rotation.y = now * 0.0028;
    objHalo.scale.setScalar(0.85 + Math.sin(now * 0.007) * 0.2);
    const col = OBJ_COLORS[obj.who] || '#68ffcf';
    objConeMat.color.set(col);
    objHaloMat.color.set(col);
    // swap to this section's power icons (Ch. 2 clockworks: shrink for Lumen, wind-up key for Tide)
    const pw = (i) => state.players[i]?.power;
    const gl = (ACTION_GLYPHS[obj.action] || []).map((k) => (k === 'sun' ? ({ shrink: 'shrink', kite: 'kite' }[pw(0)] || k) : k === 'wave' ? ({ windup: 'key', gust: 'gust' }[pw(1)] || k) : k));
    const pop = 1.1 * (1 + Math.max(0, Math.sin(now * 0.008)) * 0.12);
    ['sun', 'wave', 'go', 'shrink', 'key', 'kite', 'gust'].forEach((k) => { const sp = objGlyphs[k], idx = gl.indexOf(k); sp.visible = idx >= 0; if (idx >= 0) { sp.position.set(gl.length > 1 ? (idx ? 0.65 : -0.65) : 0, 2.25 + Math.sin(now * 0.006) * 0.2, 0); sp.scale.setScalar(pop); } });
  } else {
    objBeacon.visible = false;
  }

  audio.setMode(state.phase === 'victory' ? 'victory' : state.chapter === 3 ? 'boss' : 'explore');
  if (state.fx) {
    if (state.fx.beam > lastFx.beam) audio.play('beam');
    if (state.fx.wave > lastFx.wave) audio.play('wave');
    if (state.fx.spring > lastFx.spring) audio.play('spring');
    if ((state.fx.dash || 0) > lastFx.dash) audio.play('dash');
    if ((state.fx.mote || 0) > lastFx.mote) audio.play('mote');
    if ((state.fx.gust || 0) > (lastFx.gust || 0)) audio.play('dash');
    lastFx.gust = state.fx.gust || 0;
    if ((state.fx.ko || 0) > lastFx.ko) { audio.play('ko'); shake = Math.max(shake, 0.18); hitStop = 0.07; }
    lastFx.beam = state.fx.beam; lastFx.wave = state.fx.wave; lastFx.spring = state.fx.spring;
    lastFx.dash = state.fx.dash || 0; lastFx.mote = state.fx.mote || 0; lastFx.ko = state.fx.ko || 0;
  }
  if (state.event !== lastEvent) {
    lastEvent = state.event;
    if (audio.isEnabled() && lastSpokenEvent !== state.event) {
      lastSpokenEvent = state.event;
      audio.speak(state.voiceId, state.speaker);
    }
    const c = state.call || '';
    if (/restored|victory/i.test(c)) audio.play('victory');
    else if (/core struck/i.test(c)) { audio.play('bossHit'); audio.play('impact'); shake = 0.45; hitStop = 0.11; }
    else if (/blinded/i.test(c)) audio.play('blind');
    else if (/shattered/i.test(c)) audio.play('shatter');
    else if (/recalled/i.test(c)) audio.play('recall');
    else if (/geyser/i.test(c)) audio.play('spring');
    else if (/raised|lowered|recovered|complete|sun-bridge/i.test(c)) audio.play('switch');
    else if (/over here/i.test(c)) audio.play('ping');
  }

  // Sync dynamic platforms, gears, motes, enemies, crystals, switches, latches, crates, goal
  if (state.level) {
    for (const pl of state.level.platforms) {
      const m = refs.platforms.get(pl.id);
      if (!m) continue;
      if (m.userData.spins) for (const c of m.userData.spins) c.rotation.y += dt * c.userData.spin;
      const on = pl.active !== false;
      if (pl.kind === 'cog') {
        const u = m.userData;
        u.k = (u.k ?? 0) + ((on ? 1 : 0) - (u.k ?? 0)) * (1 - Math.exp(-8 * dt));
        u.spin.position.y = u.top - 0.18 - (1 - u.k) * 0.9;
        u.spin.rotation.y += dt * 2.2 * u.k;
        continue;
      }
      if (pl.kind === 'bump') {
        const u = m.userData;
        u.k = (u.k ?? 0) + ((on ? 1 : 0) - (u.k ?? 0)) * (1 - Math.exp(-9 * dt));
        u.body.position.y = pl.y + pl.h / 2 - 1.0 - (1 - u.k) * 1.2 + Math.sin(now * 0.006) * 0.04;
        u.cap.visible = u.k > 0.6; u.cap.position.y = pl.y + pl.h / 2 + 0.01 + Math.sin(now * 0.006) * 0.04;
        // churning surface: the dome breathes, foam ring rolls outward, spray bobs on top
        u.body.scale.x = u.sx * (1 + Math.sin(now * 0.004 + pl.x) * 0.03); u.body.scale.z = u.sz * (1 + Math.cos(now * 0.0047 + pl.x) * 0.03);
        if (u.foam) { u.foam.rotation.z = now * 0.0006; u.foam.scale.setScalar(1 + Math.sin(now * 0.005) * 0.04); u.foam.visible = u.k > 0.5; }
        if (u.spray) u.spray.forEach((d, j) => { const t = (now * 0.0012 + j * 0.37) % 1; d.position.y = u.cap.position.y + 0.05 + Math.sin(t * Math.PI) * 0.35; d.scale.setScalar((1 - t) * 0.9 + 0.1); d.visible = u.k > 0.6; });
        continue;
      }
      if (pl.kind === 'float') {
        // crates bob just under the surface, then rise when the pump fires
        const k = m.userData.rise = (m.userData.rise ?? 0) + ((on ? 1 : 0) - (m.userData.rise ?? 0)) * (1 - Math.exp(-6 * dt));
        m.position.y = (1 - k) * -0.85 + Math.sin(now * 0.003 + pl.x) * 0.05;
        m.rotation.z = Math.sin(now * 0.002 + pl.x) * 0.03 * (1 - k * 0.5);
        continue;
      }
      if (pl.dark) {
        const u = m.userData;
        u.k = (u.k ?? 0) + ((on ? 1 : 0) - (u.k ?? 0)) * (1 - Math.exp(-8 * dt));
        u.mat.opacity = 0.22 + u.k * 0.73;
        u.mat.emissiveIntensity = 0.25 + u.k * 0.6 + (pl.lit ? 0.3 : 0);
        u.mat.depthWrite = u.k > 0.6;
        u.rune.material.opacity = pl.lit ? 0.95 : 0.3 + u.k * 0.5;
        continue;
      }
      if (on && !m.visible) m.userData.onAt = now;
      m.visible = on;
      const planks = m.userData.planks;
      if (planks && on) {
        const t = (now - (m.userData.onAt || 0)) / 1000;
        for (let k = 0; k < planks.length; k++) {
          const u = clamp((t - k * 0.06) / 0.35, 0, 1);
          const ease = 1 - Math.pow(1 - u, 3);
          planks[k].scale.set(1, 1, Math.max(0.001, ease));
          planks[k].position.y = planks[k].userData.y0 - (1 - ease) * 0.6 + Math.sin(now * 0.002 + k * 0.6) * 0.02;
        }
      }
    }
    const gears = state.level.gears || [];
    for (let i = 0; i < refs.gears.length; i++) {
      if (gears[i]) refs.gears[i].rotation.y = -gears[i].angle;
    }
    const motes = state.level.motes || [];
    for (let i = 0; i < refs.motes.length; i++) {
      const m = refs.motes[i], mt = motes[i];
      if (m && mt) {
        m.visible = !mt.taken;
        m.rotation.y = now * 0.003 + i;
        m.position.y = mt.y + Math.sin(now * 0.004 + i) * 0.16;
      }
    }
    const enemies = state.level.enemies || [];
    for (let i = 0; i < refs.enemies.length; i++) {
      const g = refs.enemies[i], en = enemies[i];
      if (!g || !en) continue;
      g.visible = en.state !== 'ko' && en.state !== 'hidden';
      if (g.visible) {
        const waddle = en.state === 'patrol' ? Math.abs(Math.sin(now * 0.014 + i)) * 0.09 : 0;
        g.position.set(en.x, en.y + waddle, en.z);
        g.rotation.y = -en.facing;
        g.rotation.z = en.state === 'stunned' ? Math.PI : Math.sin(now * 0.014 + i) * 0.08;
        if (g.userData.spinPart) g.userData.spinPart.rotation.y = now * (en.state === 'stunned' ? 0.002 : 0.012);
        if (g.userData.stunRing) {
          g.userData.stunRing.visible = en.state === 'stunned';
          g.userData.stunRing.rotation.z = now * 0.01;
        }
      }
    }
    for (const cr of state.level.crystals || []) {
      const g = refs.crystals.get(cr.id);
      if (g && g.userData.gem) {
        g.userData.gem.material = cr.charged ? mats.crystalOn : mats.crystalOff;
        g.userData.gem.rotation.y = now * 0.0022;
        g.userData.gem.position.y = Math.sin(now * 0.004) * 0.1;
      }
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
    for (const g of refs.glyphs) {
      const done = g.userData.done ? !!g.userData.done(state.level) : false;
      // the big goal marker already sits on it
      const underGoal = obj && state.phase !== 'victory' && Math.hypot(g.position.x - obj.x, g.position.z - obj.z) < 1.6;
      g.visible = !done && !underGoal;
      if (!done) g.position.y = g.userData.y0 + Math.sin(now * 0.003 + g.userData.y0 * 3) * 0.08;
    }
    const ch = state.chase;
    waveShown += ((ch && ch.active ? 1 : 0) - waveShown) * (1 - Math.exp(-3 * dt));
    stormWave.visible = waveShown > 0.02;
    if (stormWave.visible) {
      stormWave.position.set(ch ? ch.waveX : stormWave.position.x, -0.75 - (1 - waveShown) * 6, 0);
      stormWave.userData.foam.forEach((f, k) => { f.rotation.set(now * 0.002 + k, now * 0.003, 0); f.position.y += Math.sin(now * 0.01 + k) * 0.01; });
    }
    if (ch && ch.caught > lastCaught) { shake = Math.max(shake, 0.6); hitStop = 0.09; anim[0].tumble = anim[1].tumble = 1; audio.play('wave'); const fl = $('flash'); if (fl) { fl.classList.remove('on'); void fl.offsetWidth; fl.classList.add('on'); } }
    lastCaught = ch ? ch.caught : 0;
    if (ch && ch.active && !waveWasActive) { audio.play('thunder'); shake = Math.max(shake, 0.35); }
    waveWasActive = !!(ch && ch.active);
    // co-op puzzle pieces
    const walls = state.level.walls || [];
    for (let i = 0; i < refs.walls.length; i++) {
      const g = refs.walls[i], w = walls[i], u = g.userData;
      if (!w) continue;
      if (u.slide) { u.slide.position.y += ((w.open ? -2.7 : 0) - u.slide.position.y) * (1 - Math.exp(-5 * dt)); u.slide.visible = u.slide.position.y > -2.6; }
      else if (w.kind === 'ice' || w.kind === 'dark' || w.kind === 'rock') {
        u.gone = (u.gone ?? 0) + ((w.open ? 1 : 0) - (u.gone ?? 0)) * (1 - Math.exp(-7 * dt));
        g.visible = u.gone < 0.97;
        g.scale.set(1, Math.max(0.01, 1 - u.gone), 1);
        if (u.puffs) u.puffs.forEach((p, k) => { p.position.y += Math.sin(now * 0.002 + k) * 0.002; p.scale.setScalar(1 + Math.sin(now * 0.003 + k * 1.3) * 0.08 + u.gone); });
      }
      if (u.bar) u.bar.rotation.y += ((w.open ? Math.PI / 2 : 0) - u.bar.rotation.y) * (1 - Math.exp(-6 * dt));
      if (w.kind === 'clock') { u.gone = (u.gone ?? 0) + ((w.open ? 1 : 0) - (u.gone ?? 0)) * (1 - Math.exp(-4 * dt)); g.position.y = (u.y0 ?? (u.y0 = g.position.y)) - u.gone * 3.6; g.visible = u.gone < 0.98; }
      if (u.hand) u.hand.rotation.x = now * 0.0008;
      if (u.jamGear) u.jamGear.visible = !(state.friend === 'gull' && state.friendUsed);
      if (u.jamGear) { const wound = (state.level.windTimer || 0) > 0; u.jamGear.position.y += ((wound ? 1.3 : 0.4) - u.jamGear.position.y) * (1 - Math.exp(-8 * dt)); u.jamGear.rotation.x += wound ? dt * 6 : 0; }
      if (u.curtain) { u.curtain.material.opacity = 0.3 + Math.sin(now * 0.004 + i) * 0.1; u.sigil.rotation.y = now * 0.002; }
    }
    const wind = state.level.windTimer || 0;
    (state.level.clouds || []).forEach((c, i) => {
      const g = refs.clouds[i]; if (!g) return; const u = g.userData;
      u.k = (u.k ?? 1) + ((c.gone ? 0 : 1) - (u.k ?? 1)) * (1 - Math.exp(-5 * dt));
      g.visible = u.k > 0.03; g.scale.setScalar(u.k); g.position.y = c.y + Math.sin(now * 0.0012 + i) * 0.25;
      u.bolt.visible = !c.gone && Math.sin(now * 0.004 + i * 2.1) > 0.93;
    });
    const gl = state.level.gusts || [];
    for (let i = 0; i < gustPool.length; i++) {
      const g = gustPool[i], q = state.phase === 'victory' ? null : gl[i]; g.visible = !!q; if (!q) continue;
      const fl = shadowFloorY(state.level, q.x, q.y + 1, q.z), base = Math.max(fl, q.y - 3), hgt = 7;
      g.position.set(q.x, base, q.z); g.userData.tube.scale.set(q.r, hgt, q.r); g.userData.tube.position.y = hgt / 2;
      g.userData.tube.material.opacity = 0.18 * Math.min(1, q.ttl / 0.3);
      g.userData.rings.forEach((r, k) => { const t = ((now * 0.0012 + k / 4) % 1); r.position.y = t * hgt; r.scale.setScalar(q.r * (0.7 + t * 0.4)); r.material.opacity = 0.7 * (1 - t) * Math.min(1, q.ttl / 0.3); });
    }
    const fails = state.level.glide?.fails || 0;
    if (fails > lastGlideFails) { shake = Math.max(shake, 0.6); hitStop = 0.09; anim[0].tumble = anim[1].tumble = 1; audio.play('wave'); const fl = $('flash'); if (fl) { fl.classList.remove('on'); void fl.offsetWidth; fl.classList.add('on'); } }
    lastGlideFails = fails;
    const chs = state.chase;
    for (const c of refs.cages) {
      const chosen = state.friend === c.id, other = state.friend && !chosen;
      c.g.userData.door.rotation.y += ((chosen ? -1.7 : 0) - c.g.userData.door.rotation.y) * (1 - Math.exp(-6 * dt));
      if (chosen) c.pet.visible = false; // the friend actor takes over once freed; the cage stays behind, empty
      if (!state.friend) { c.pet.rotation.z = Math.sin(now * 0.006 + c.x) * 0.08; if (c.id === 'gull') c.pet.userData.wings.forEach(([w, sz]) => { w.rotation.x = sz * Math.sin(now * 0.02) * 0.4; }); }
      if (other && chs && chs.waveX > c.x - 1.5) c.sweep = Math.min(1, c.sweep + dt * 0.9);
      if (c.sweep > 0) { c.g.position.set(c.x + c.sweep * 6, c.y0 + Math.sin(c.sweep * Math.PI) * 1.2 - c.sweep * c.sweep * 3, c.z + c.sweep * 2.5); c.g.rotation.z = -c.sweep * 4; c.g.visible = c.sweep < 0.98; }
    }
    const fe = state.friendEvent;
    if (fe && fe.at !== lastFriendAt) { if (lastFriendAt !== undefined) friendAnim = { ...fe, t0: now }; lastFriendAt = fe.at; }
    for (const k of ['turtle', 'gull']) friendActor[k].visible = false;
    const fa = friendAnim, fr = fa ? friendActor[fa.who] : null;
    if (fa && fr) {
      const t = (now - fa.t0) / 1000;
      const dur = fa.kind === 'freed' ? 2.0 : 3.0;
      if (t > dur) friendAnim = null;
      else {
        fr.visible = true; fr.scale.setScalar(1);
        const flap = () => fr.userData.wings?.forEach(([w, sz]) => { w.rotation.x = sz * Math.sin(now * 0.03) * 0.7; });
        if (fa.kind === 'freed') {
          if (fa.who === 'gull') { fr.position.set(fa.x + t * 3, fa.y + 0.3 + t * t * 2.5, fa.z + t * 1.5); fr.rotation.set(0, -0.4, 0.3); flap(); }
          else { const u = Math.min(1, t / 1.2); fr.position.set(fa.x + u * 0.6, fa.y - 0.6 + Math.sin(u * Math.PI) * 1.0 - (t > 1.2 ? (t - 1.2) * 2.5 : 0), fa.z + u * 3); fr.rotation.set(0, -Math.PI / 2, 0); }
        } else if (fa.kind === 'peck') {
          // swoop in, peck the crack three times, fly off
          const inT = Math.min(1, t / 0.9), outT = Math.max(0, t - 2.1);
          fr.position.set(fa.x - 5 * (1 - inT) - 0.6 + outT * 4, fa.y + 4 * (1 - inT) * (1 - inT) + outT * outT * 5, fa.z + 2 * (1 - inT));
          fr.rotation.set(0, 0, t > 0.9 && t < 2.1 ? -0.4 + Math.abs(Math.sin((t - 0.9) * 8)) * 0.5 : 0.2);
          if (t < 0.9 || t > 2.1) flap();
        } else if (fa.kind === 'catch') {
          // turtle surfaces under Lumen, bounces, sinks again
          const up = Math.min(1, t / 0.5), down = Math.max(0, t - 2.2);
          fr.scale.setScalar(2.8); fr.position.set(fa.x + 2.5 + Math.min(t, 1.2) * 5, -1.7 + up * 1.05 - down * 1.5, fa.z); fr.rotation.set(0, -Math.PI / 2, Math.sin(t * 3) * 0.05);
        }
      }
    }
    if (state.phase === 'victory' && state.friend && !friendAnim) {
      const fr2 = friendActor[state.friend], p0 = state.players[0];
      fr2.visible = true; fr2.scale.setScalar(1);
      if (state.friend === 'gull') { const a = now * 0.0015; fr2.position.set(p0.x + Math.cos(a) * 2.2, p0.y + 3.2 + Math.sin(now * 0.003) * 0.3, p0.z + Math.sin(a) * 2.2); fr2.rotation.set(0, -a - Math.PI / 2 + Math.PI, 0.35); fr2.userData.wings.forEach(([w, sz]) => { w.rotation.x = sz * Math.sin(now * 0.02) * 0.5; }); }
      else { fr2.position.set(p0.x + 1.6, shadowFloorY(state.level, p0.x + 1.6, p0.y + 1, p0.z + 0.8) + 0.05 + Math.abs(Math.sin(now * 0.006)) * 0.25, p0.z + 0.8); fr2.rotation.set(0, -0.6, 0); }
    }
    for (const g of refs.keys) g.userData.turn.rotation.y += dt * (wind > 0 ? 5 : 0.3);
    (state.level.pads || []).forEach((pd, i) => { const u = refs.pads[i]?.userData; if (!u) return; u.top.position.y += ((pd.done ? 0.04 : 0.12) - u.top.position.y) * (1 - Math.exp(-10 * dt)); u.ring.material.opacity = pd.done ? 0.95 : 0.35 + Math.sin(now * 0.005 + i) * 0.15; u.ring.material.color.set(pd.done ? '#8affd8' : '#ffd452'); });
    const lift = state.level.liftTimer || 0;
    for (const g of refs.pumps) {
      g.userData.wheel.rotation.z += dt * (lift > 0 ? 9 : 0.4);
      g.userData.gem.material.emissiveIntensity = lift > 0 ? 3 + Math.sin(now * 0.02) : 1;
    }
    const bells = state.level.bells || [];
    for (let i = 0; i < refs.bells.length; i++) {
      const u = refs.bells[i].userData, b = bells[i];
      if (!b) continue;
      if (b.rung && !u.rungAt) u.rungAt = now;
      if (!b.rung) u.rungAt = 0;
      const t = u.rungAt ? (now - u.rungAt) / 1000 : 99;
      u.pivot.rotation.z = Math.sin(t * 14) * 0.5 * Math.exp(-t * 1.4) + Math.sin(now * 0.0015 + i) * 0.04;
      u.bell.material.emissiveIntensity = b.rung ? 0.9 + Math.sin(now * 0.004) * 0.2 : 0;
    }
    const rg = state.level.mirrorRig;
    if (rg) {
      for (let i = 0; i < refs.mirrors.length; i++) {
        const turn = refs.mirrors[i].userData.turn, want = mirrorYaw(rg.mirrors[i].o);
        turn.rotation.y += (want - turn.rotation.y) * (1 - Math.exp(-10 * dt));
      }
      const lg = refs.lock.userData.gem, sg = refs.storm.userData.gem;
      lg.rotation.y = now * 0.0015; sg.rotation.y = -now * 0.0015;
      lg.material.emissiveIntensity = rg.lock.lit ? 3 : 0.6;
      sg.material.emissiveIntensity = rg.storm.tripped ? 2 + Math.sin(now * 0.015) * 1 : 0.6;
      sg.material.emissive.set(rg.storm.tripped ? '#ff2e6e' : '#8a3cff');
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
    $('bossBar').hidden = !b || b.hp <= 0 || state.phase === 'victory';
    if (b) {
      $('bossFill').style.width = `${Math.round((b.hp / b.maxHp) * 100)}%`;
      bossDispAngle = shortestAngleLerp(bossDispAngle, b.angle, 1 - Math.exp(-14 * dt));
      bossRoot.position.set(b.x, b.y + (b.state === 'hurt' ? Math.sin(now * 0.04) * 0.18 : 0), b.z);
      bossRoot.rotation.y = bossDispAngle;
      bossModel.userData.gear.rotation.z = now * 0.002;
      const cu = bossModel.userData.core; cu.userData.y0 ??= cu.position.y;
      cu.position.y += ((cu.userData.y0 + ((b.coreY ?? 2.35) - 2.35) / 0.95) - cu.position.y) * (1 - Math.exp(-4 * dt));
      cu.scale.setScalar((b.awake === false ? 0.6 : 1) * (1 + Math.sin(now * 0.012) * 0.12));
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
        if (h.struck && !g.userData.wasStruck) { audio.play('thunder'); shake = Math.max(shake, 0.25); }
        g.userData.wasStruck = !!h.struck;
        g.userData.bolt.visible = !!h.struck;
      } else {
        g.userData.wasStruck = false;
      }
    }
    const big = b?.big;
    bigStrike.visible = !!big;
    if (big) {
      const locked = big.ttl < 0.8, u = bigStrike.userData;
      bigStrike.position.set(big.x, shadowFloorY(state.level, big.x, 3, big.z) + 0.04, big.z);
      const pulse = 1 + Math.sin(now * (locked ? 0.06 : 0.012)) * 0.06;
      u.ring.scale.setScalar(big.r * pulse); u.fill.scale.setScalar(big.r * (locked ? 1 : 0.6));
      const col = locked ? '#ffffff' : '#ff4da6';
      u.ring.material.color.set(col); u.fill.material.opacity = locked ? 0.45 : 0.22;
      u.arrow.position.y = 3.2 + Math.sin(now * 0.01) * 0.25;
    }
  }

  gags.events(state); gags.update(dt);
  // Sync Lumen & Tide with smooth interpolation, squash-and-stretch & velocity lean!
  const interpAlpha = embedded ? (1 - Math.exp(-18 * dt)) : 1;
  for (let i = 0; i < 2; i++) {
    const p = state.players[i], g = playerGroups[i], vis = playerVisuals[i], sh = playerShadows[i];
    if (!p) continue;
    if (p.vy > 7.5 && !lastJump[i]) audio.play('jump');
    lastJump[i] = p.vy > 7.5;
    if (p.grounded && !lastGrounded[i]) { audio.play('land'); landSquash[i] = 0.18; puffDust(p.x, p.y, p.z); anim[i].sqV -= clamp(2.5 + Math.abs(anim[i].lastVy) * 0.45, 2.5, 7.5); }
    if (p.vy > 7.5 && !anim[i].wasUp) { anim[i].sqV += 5.5; anim[i].mouth = 1; if (!lastGrounded[i] && !p.grounded && anim[i].airJumps++ >= 0 && anim[i].hadJump) anim[i].flip = 1; anim[i].hadJump = true; }
    if (p.grounded) { anim[i].airJumps = 0; anim[i].hadJump = false; }
    anim[i].wasUp = p.vy > 7.5; anim[i].lastVy = p.vy || 0;
    lastGrounded[i] = !!p.grounded;
    landSquash[i] = Math.max(0, landSquash[i] - dt);

    const dx = p.x - dispPos[i].x, dy = p.y - dispPos[i].y, dz = p.z - dispPos[i].z;
    if (dx * dx + dy * dy + dz * dz > 16) dispPos[i].set(p.x, p.y, p.z);
    else { dispPos[i].x += dx * interpAlpha; dispPos[i].y += dy * interpAlpha; dispPos[i].z += dz * interpAlpha; }

    const targetYaw = -p.facing + Math.PI / 2;
    dispRot[i] = shortestAngleLerp(dispRot[i], targetYaw, interpAlpha);

    const spd = Math.hypot(p.vx, p.vz);
    const an = anim[i], hu0 = heroes[i].userData;
    // walk cycle driven by distance travelled, so feet never skate
    an.walk += ((p.grounded ? clamp(spd / 5, 0, 1) : 0) - an.walk) * (1 - Math.exp(-10 * dt));
    an.phase += spd * dt * 2.4;
    const sw = Math.sin(an.phase), k = an.walk;
    const bob = Math.abs(Math.cos(an.phase)) * 0.08 * k;
    g.position.set(dispPos[i].x, dispPos[i].y + bob, dispPos[i].z);
    g.rotation.y = dispRot[i];
    if (hu0.feet) hu0.feet.forEach((f, j) => {
      const ph = an.phase + j * Math.PI, b = f.userData.base;
      f.position.set(b.x, b.y + Math.max(0, Math.sin(ph)) * 0.12 * k + (p.grounded ? 0 : 0.06), b.z + Math.cos(ph) * 0.17 * k);
    });
    // per-action arm poses: run swing, jump reach, fall flail, power moves, cheer
    const pa = clamp((p.powerAnim || 0) / 0.35, 0, 1), cheer = state.phase === 'chapterClear' || state.phase === 'victory';
    const falling = !p.grounded && (p.vy || 0) < -3.5, stunned = (p.stun || 0) > 0;
    if (hu0.arms) hu0.arms.forEach((a, j) => {
      const air = p.grounded ? 0 : clamp((p.vy || 0) * 0.08, -0.5, 0.9);
      let rx = (j ? -1 : 1) * sw * 0.7 * k - air * 0.4, up = Math.max(0, air) * 1.4;
      if (falling) { rx = Math.sin(now * 0.03 + j * Math.PI) * 0.9; up = 1.6; }
      if (stunned) { rx = 0.3; up = -0.5; }
      if (pa > 0) {
        if (i === 0 && j === 1) { rx = -1.5 * Math.sin(pa * Math.PI * 0.5 + 0.6); up = 0.3; } // Lumen thrusts the staff forward
        if (i === 1 && j === 0) { rx = -2.8 * Math.sin((1 - pa) * Math.PI); up = 0.8; }   // Tide swings the bell overhead
        if ((i === 0 && j === 0) || (i === 1 && j === 1)) { rx = 0.5; up = 0.4; }         // off-hand braces
      }
      if (cheer) { rx = -2.4 + Math.sin(now * 0.02 + j * 1.3 + i) * 0.4; up = 0.6; }
      a.rotation.x += (rx - a.rotation.x) * (1 - Math.exp(-(pa > 0 || falling ? 30 : 16) * dt));
      a.rotation.z = a.userData.z0 * (1 + up);
    });
    if (i === 0 && hu0.staff) hu0.staff.rotation.x = -pa * 1.1;
    // mouth: opens on effort, shouts and surprise, then settles
    an.mouth = Math.max(an.mouth - dt * 4, pa > 0.5 ? 1 : 0, falling ? 0.7 : 0, cheer ? 0.6 + Math.sin(now * 0.02) * 0.3 : 0, stunned ? 0.5 : 0);
    if (hu0.mouth) hu0.mouth.scale.y = 0.35 + an.mouth * 0.9;
    an.squint = stunned ? 0.35 : 1;
    // cheer hop + double-jump front flip + tumble when the sea catches them
    if (cheer && p.grounded) g.position.y += Math.abs(Math.sin(now * 0.012 + i * 1.4)) * 0.35;
    if (an.flip > 0) an.flip = Math.max(0, an.flip - dt / 0.42);
    if (an.tumble > 0) an.tumble = Math.max(0, an.tumble - dt / 0.7);
    const th = an.flip > 0 ? -(1 - an.flip) * Math.PI * 2 : 0, C = 1.1;
    heroes[i].rotation.x = th; heroes[i].position.set(0, C * (1 - Math.cos(th)), -C * Math.sin(th));
    heroes[i].rotation.z = an.tumble > 0 ? Math.sin(an.tumble * Math.PI) * Math.PI * 2 * (i ? 1 : -1) : 0;
    if (hu0.cloak) hu0.cloak.rotation.x = -0.1 * k + Math.sin(an.phase * 2) * 0.03 * k;

    // squash & stretch on a bouncy spring (volume-preserving), so shapes flow instead of popping
    let sqT = 1;
    if ((p.dashAnim || 0) > 0.02) sqT = 0.86;
    else if (!p.grounded) sqT = 1 + clamp((p.vy || 0) * 0.022, -0.08, 0.2);
    an.sqV += ((sqT - an.sq) * 220 - an.sqV * 13) * dt;
    an.sq = clamp(an.sq + an.sqV * dt, 0.62, 1.4);
    const sxz = 1 / Math.sqrt(an.sq);
    vis.scale.set(sxz, an.sq, (p.dashAnim || 0) > 0.02 ? 1.3 : sxz);
    // lean into speed and into turns, smoothed
    const yawRate = dt > 0 ? Math.atan2(Math.sin(dispRot[i] - an.lastYaw), Math.cos(dispRot[i] - an.lastYaw)) / dt : 0;
    an.lastYaw = dispRot[i];
    const leanX = (p.dashAnim || 0) > 0.02 ? 0.3 : p.powerAnim > 0 ? Math.sin(p.powerAnim * 18) * 0.35 : clamp(spd * 0.03, 0, 0.22);
    an.leanX += (leanX - an.leanX) * (1 - Math.exp(-12 * dt));
    an.leanZ += (clamp(-yawRate * spd * 0.012, -0.22, 0.22) - an.leanZ) * (1 - Math.exp(-8 * dt));
    g.rotation.x = an.leanX;

    // Ch. 2 SHRINK: tiny Lumen (eases with a little overshoot)
    const wantS = p.tiny ? 0.35 : 1;
    tinyS[i] += (wantS - tinyS[i]) * (1 - Math.exp(-12 * dt));
    playerVisuals[i].scale.multiplyScalar(tinyS[i]);
    if (i === 0) {
      kite.visible = !!p.kite && state.phase !== 'victory';
      if (kite.visible) {
        kite.rotation.z = Math.sin(now * 0.003) * 0.12;
        const ku = kite.userData;
        ku.sail.rotation.x = -1.1 + Math.sin(now * 0.0045) * 0.06;
        ku.tail.forEach((sg, j) => { sg.rotation.x = Math.sin(now * 0.009 - j * 0.8) * 0.35 + 0.15; sg.rotation.z = Math.sin(now * 0.006 - j * 0.6) * 0.25; });
      }
    }
    const hu = heroes[i].userData;
    const idle = p.grounded && spd < 0.4 ? Math.sin(now * 0.004 + i * 1.7) : 0;
    hu.body.scale.set(1 + idle * 0.025, 1 - idle * 0.03, 1 + idle * 0.025);
    hu.head.rotation.z = Math.sin(now * 0.0013 + i) * 0.08;
    if (hu.orb) hu.orb.material.emissiveIntensity = p.powerAnim > 0 ? 6 : 2.5 + Math.sin(now * 0.006) * 0.5;
    if (hu.crown) hu.crown.rotation.z = Math.sin(now * 0.002) * 0.06;
    if (hu.bell) hu.bell.rotation.z = p.powerAnim > 0 ? Math.sin(now * 0.05) * 0.6 : Math.sin(now * 0.003) * 0.1;

    const floorY = shadowFloorY(state.level, dispPos[i].x, dispPos[i].y, dispPos[i].z);
    sh.visible = floorY > -2.0 && look.level === 0;
    heroRings[i].position.set(dispPos[i].x, floorY + 0.02, dispPos[i].z);
    heroRings[i].visible = floorY > -2.0;
    heroRings[i].material.opacity = 0.5 + Math.sin(now * 0.004 + i) * 0.2;
    sh.position.set(dispPos[i].x, floorY, dispPos[i].z);
    sh.scale.setScalar(Math.max(0.42, 1.0 - Math.max(0, dispPos[i].y - floorY) * 0.1));

    bubbles[i].visible = (p.bubble || 0) > 0;
    if (bubbles[i].visible) {
      bubbles[i].scale.setScalar(1 + Math.sin(now * 0.008) * 0.04);
      bubbles[i].material.uniforms.uA.value = p.bubble < 0.6 ? (Math.sin(now * 0.04) > 0 ? 1 : 0.3) : 1;
    }
    dazed[i].visible = (p.stun || 0) > 0;
    if (dazed[i].visible) { dazed[i].rotation.y = now * 0.008; dazed[i].position.y = 2.55 + Math.sin(now * 0.01) * 0.08; g.rotation.z = Math.sin(now * 0.012) * 0.12; } else g.rotation.z = anim[i].leanZ;
    gags.hero(i, p, g, anim[i], state.phase);
    if (i === 0) {
      lanternDisc.visible = !!p.lantern;
      if (p.lantern) {
        const R = state.level.lanternRadius || 4.8;
        lanternDisc.position.set(dispPos[0].x, floorY + 0.05, dispPos[0].z);
        lanternDisc.scale.setScalar(R * (1 + Math.sin(now * 0.005) * 0.02));
      }
    }
  }

  const tw = state.players[1]?.tow && state.players[0];
  towRope.visible = !!tw;
  if (tw) {
    _v0.set(dispPos[0].x, dispPos[0].y + 1.5, dispPos[0].z); _v1.set(dispPos[1].x, dispPos[1].y + 1.3, dispPos[1].z);
    _dir.subVectors(_v1, _v0); const len = Math.max(0.1, _dir.length());
    towRope.position.addVectors(_v0, _v1).multiplyScalar(0.5); towRope.scale.set(1, len, 1); towRope.quaternion.setFromUnitVectors(_up, _dir.normalize());
  }
  // Co-op Synergy Tether Beam
  if (state.synergy && state.players[0] && state.players[1]) {
    synergyBeam.visible = true;
    _v0.set(dispPos[0].x, dispPos[0].y + 0.55, dispPos[0].z);
    _v1.set(dispPos[1].x, dispPos[1].y + 0.55, dispPos[1].z);
    _dir.subVectors(_v1, _v0);
    const len = Math.max(0.1, _dir.length());
    synergyBeam.position.addVectors(_v0, _v1).multiplyScalar(0.5);
    synergyBeam.scale.set(1, len, 1);
    synergyBeam.quaternion.setFromUnitVectors(_up, _dir.normalize());
    synergyBeam.material.opacity = 0.38 + Math.sin(now * 0.01) * 0.16;
  } else {
    synergyBeam.visible = false;
  }

  // Sync pooled Light-Prisms, 3D Sun-Beams, Tidal Waves, Dash Trails, sparks & pings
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
      _v0.set(b.x0, b.y0, b.z0); _v1.set(b.x1, b.y1, b.z1); _dir.subVectors(_v1, _v0);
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
  const trails = state.trails || [];
  for (let i = 0; i < trailPool.length; i++) {
    const tr = trailPool[i], t = trails[i];
    tr.visible = !!t;
    if (t) {
      tr.position.set(t.x, t.y, t.z);
      tr.scale.setScalar(Math.max(0.15, (t.ttl / 0.24) * 0.95));
      tr.material.color.set(t.color || '#ffe875');
    }
  }
  const sparks = state.sparks || [];
  for (let i = 0; i < sparkPool.length; i++) {
    const burst = sparkPool[i], sp = sparks[i];
    burst.visible = !!sp;
    if (sp) {
      const life = clamp(1 - sp.ttl / 0.6, 0, 1);
      burst.position.set(sp.x, sp.y, sp.z);
      for (let k = 0; k < SHARDS; k++) {
        const sh = burst.children[k], d = shardDirs[k];
        sh.position.set(d.x * life * 1.5, d.y * life * 1.3 - life * life * 0.7, d.z * life * 1.5);
        sh.scale.setScalar(1.6 * (1 - life) + 0.2);
        sh.rotation.set(life * 6 + k, life * 4, 0);
      }
      burst.userData.mat.color.copy(_sparkCol.set(sp.color)).multiplyScalar(2.5);
    }
  }
  for (const d of dustPool) {
    if (!d.visible) continue;
    d.userData.life -= dt * 2.4;
    if (d.userData.life <= 0) { d.visible = false; continue; }
    d.position.x += d.userData.vx * dt; d.position.z += d.userData.vz * dt; d.position.y += dt * 0.5;
    d.scale.setScalar(1 + (1 - d.userData.life) * 1.6);
    d.material.opacity = 0.7 * d.userData.life;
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

  // Dynamic shared co-op camera
  const p0 = state.players[0], p1 = state.players[1];
  if (p0 && p1) {
    const mx = (dispPos[0].x + dispPos[1].x) / 2;
    const my = Math.max(0.8, (dispPos[0].y + dispPos[1].y) / 2 + 1.0);
    const mz = (dispPos[0].z + dispPos[1].z) / 2;
    const spread = Math.hypot(dispPos[0].x - dispPos[1].x, dispPos[0].z - dispPos[1].z);
    const dist = POLISH ? Math.max(11, Math.min(21, 9.5 + spread * 0.8)) + (state.chapter === 3 ? 3 : 0) : Math.max(14, Math.min(25, 12 + spread * 0.85)) + (state.chapter === 3 ? 4 : 0);
    const vName = state.view || 'diorama';
    if (vName !== camView) {
      // start every shift from where the camera really is (even mid-shift), so nothing ever snaps
      camPrev = camView; camView = vName; camViewChangedAt = now; camViewDir = state.viewDir || 0;
      camFrom.look.copy(camLook); camFrom.off.setFromVector3(_tmpV.subVectors(camPos, camLook)); camFrom.fov = camFov;
      if (camInit) { cineBars(); audio.play('whoosh'); } else camViewChangedAt = -1e9;
    }
    const rig = (name, pos, look) => {
      if (name === 'chase') {
        // behind the gliders, flying into the screen
        // measured from whichever hero is further back, so the rear one never fills the screen
        const fx = Math.cos(camViewDir), fz = Math.sin(camViewDir);
        const rear = Math.min(0, ...[0, 1].map((i) => (dispPos[i].x - mx) * fx + (dispPos[i].z - mz) * fz));
        const cd = Math.max(12, Math.min(16, 11 + spread * 0.5)) - rear + (POLISH ? Math.abs(dispPos[0].y - dispPos[1].y) * 0.8 : 0);
        pos.set(mx - fx * cd - fz * 2.4, my + 7.2, mz - fz * cd + fx * 2.4 + 1.5); look.set(mx + fx * 7, my - 1.2, mz + fz * 7);
        return;
      }
      if (name === 'orbit') {
        // the diorama view, gently swinging +-25 degrees around the arena so stick directions stay familiar
        const a = Math.sin(now * 0.00022) * 0.44;
        look.set(mx + 0.6, my + 0.3, mz - 0.8);
        const ox = dist * 0.12, oz = dist * 0.92 + 0.8;
        pos.set(look.x + ox * Math.cos(a) + oz * Math.sin(a), my + dist * 0.45, look.z - ox * Math.sin(a) + oz * Math.cos(a));
        return;
      }
      if (name === 'top') {
        // straight down over the gear maze (tiny offset keeps lookAt stable)
        const h = Math.max(20, Math.min(30, 18 + spread * 0.5));
        pos.set(mx, my + h, mz + h * 0.22); look.set(mx, my, mz - 0.4);
        return;
      }
      if (name === 'tiny') {
        // low and close: the clockworks feel huge around tiny Lumen
        const cd = Math.max(8, Math.min(15, 6.5 + spread * 0.7));
        pos.set(mx + 0.8, my + cd * 0.38, mz + cd); look.set(mx + 0.4, my + 0.4, mz - 0.4);
        return;
      }
      if (name === 'side') {
        // 2.5D side-on: camera square to the run, a little ahead so you see what's coming
        const fx = Math.cos(camViewDir), fz = Math.sin(camViewDir), nx = -fz, nz = fx;
        const sd = Math.max(10, Math.min(16, 9 + spread * 0.6)), ahead = 3.0;
        pos.set(mx + fx * ahead + nx * sd, my + 5.0, mz + fz * ahead + nz * sd);
        look.set(mx + fx * ahead, my + 0.4, mz + fz * ahead);
      } else {
        // Lower and slightly to the side for a diorama feel; pulls back when the pair split up.
        pos.set(mx + dist * 0.12, my + dist * (POLISH ? 0.4 : 0.45), mz + dist * 0.92);
        look.set(mx + 0.6, my + 0.3, mz - 0.8);
      }
    };
    rig(camView, _rigB, _lookB);
    // lead a little in the direction the pair is moving (not in side/chase, which already look ahead)
    if (camView !== 'side' && camView !== 'chase') {
      const vx = ((p0.vx || 0) + (p1.vx || 0)) / 2, vz = ((p0.vz || 0) + (p1.vz || 0)) / 2;
      const lead = camView === 'top' ? 0.25 : 0.32;
      _leadT.set(clamp(vx * lead, -2.2, 2.2), 0, clamp(vz * lead, -1.6, 1.6));
    } else _leadT.set(0, 0, 0);
    camLead.lerp(_leadT, 1 - Math.exp(-2.2 * dt));
    _rigB.add(camLead); _lookB.add(camLead);
    // keep the framing the rig was tuned for (fov 40) when a view uses a wider or tighter lens
    const fovB = VIEW_FOV[camView] || 40;
    const lensK = Math.tan(THREE.MathUtils.degToRad(20)) / Math.tan(THREE.MathUtils.degToRad(fovB / 2));
    _tmpV.subVectors(_rigB, _lookB).multiplyScalar(lensK); _rigB.copy(_lookB).add(_tmpV);
    if (camView === 'chase') {
      // never let a hero sit right under the lens: push the camera back along its view line until both are >= 9 units away
      _tmpV.subVectors(_rigB, _lookB).normalize();
      for (let i = 0; i < 2; i++) { const dd = _rigB.distanceTo(dispPos[i]); if (dd < 9) _rigB.addScaledVector(_tmpV, 9 - dd); }
    }
    if (!camInit) { camFollowPos.copy(_rigB); camFollowLook.copy(_lookB); camPos.copy(_rigB); camLook.copy(_lookB); camFov = fovB; camInit = true; }
    // critically damped follow: no jitter from the players' small wobbles, no lag-then-catch-up
    springTo(camFollowPos, camFollowVel, _rigB, 3.8, dt);
    springTo(camFollowLook, camFollowLookVel, _lookB, 3.8, dt);
    const tBlend = clamp((now - camViewChangedAt) / (CAM_BLEND * 1000), 0, 1);
    const e = tBlend < 0.5 ? 4 * tBlend * tBlend * tBlend : 1 - Math.pow(-2 * tBlend + 2, 3) / 2;
    if (e < 1) {
      // swing on a sphere around the action instead of sliding through it, pulling out a touch mid-way
      _offB.setFromVector3(_tmpV.subVectors(camFollowPos, camFollowLook));
      camLook.lerpVectors(camFrom.look, camFollowLook, e);
      let dTh = _offB.theta - camFrom.off.theta; dTh = Math.atan2(Math.sin(dTh), Math.cos(dTh));
      _off.theta = camFrom.off.theta + dTh * e;
      _off.phi = camFrom.off.phi + (_offB.phi - camFrom.off.phi) * e;
      _off.radius = (camFrom.off.radius + (_offB.radius - camFrom.off.radius) * e) * (1 + 0.16 * Math.sin(Math.PI * e));
      camPos.setFromSpherical(_off).add(camLook);
      camFov = camFrom.fov + (fovB - camFrom.fov) * e + 3 * Math.sin(Math.PI * e);
    } else {
      camPos.copy(camFollowPos); camLook.copy(camFollowLook); camFov = fovB;
    }
    if (Math.abs(camera.fov - camFov) > 0.01) { camera.fov = camFov; camera.updateProjectionMatrix(); }
    camera.position.copy(camPos);
    if (shake > 0) {
      shake = Math.max(0, shake - dt);
      const k = shake * shake * 1.6;
      camera.position.x += Math.sin(now * 0.09) * k; camera.position.y += Math.sin(now * 0.11 + 1) * k;
    }
    camera.lookAt(camLook);
    backdrop.follow(camLook.x, camLook.z);
  }

  if (dipStage === 2) dipStage = 1; // let the black dip paint before the (possibly slow) first play frame
  else {
    look.render(dt, now);
    if (dipStage === 1) { dipStage = 0; const dip = $('dip'); if (dip) { dip.classList.remove('hold'); void dip.offsetWidth; dip.classList.add('on'); } }
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
