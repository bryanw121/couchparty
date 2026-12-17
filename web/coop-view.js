// 3D Three.js renderer for Lumen & Tide: The Clockwork Lighthouse (TV embedded & /coop-solo).
// Supports 3 distinct graphic & gameplay prototype variations ('coastal', 'neon', 'crafted')
// with procedural PBR textures, sculpted islands, spinning rideable gears, patrolling 3D enemies,
// collectible Star-Motes, Co-op Synergy Tether, Air-Dash trails, squash-and-stretch, and 60 FPS budget.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone as cloneSkinned } from 'three/addons/utils/SkeletonUtils.js';
import { createAdventure, cleanInput, clamp, setInput, setVariant, step, snapshot } from '../src/games/coop-sim.js';
import { installControls, sampleGamepad, rumbleGamepads } from './coop-controls.js';
import { createCoopAudio } from './coop-audio.js';
import { buildBackdrop, buildPlatform, buildGear, buildEnemy, makeLumen, makeTide, heroRing, createLook, makeBoss, buildBlockWall,
  buildWall, buildPump, buildBellPost, buildMirror, mirrorYaw, buildTargetCrystal, buildSunPad, buildBigStrike, stylizeRiggedGlb,
  buildWaveSled, buildWaveObstacle, buildStormSkimmer } from './coop-look.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const embedded = params.get('mode') === 'tv';
document.body.className = embedded ? 'tv' : 'solo';

// One polished look ("golden hour coast"). The sim still carries a variant field; we always draw coastal.
const selectedVariant = 'coastal';
const urlCh = params.get('wave') === '1' ? 4 : Number(params.get('ch'));
let selectedChapter = [1, 2, 3, 4].includes(urlCh) ? urlCh : 1;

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

// Unlockable Starlight Admiral Crowns (toggled via 👑 or unlocked by collecting Star-Motes!)
const crownHalos = [0, 1].map((i) => {
  const g = new THREE.Group();
  g.position.y = 2.34;
  const col = i === 0 ? '#ffd85a' : '#66f0ff';
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.036, 8, 24),
    new THREE.MeshStandardMaterial({ color: '#ffe082', emissive: col, emissiveIntensity: 1.8, roughness: 0.25, metalness: 0.65 })
  );
  ring.rotation.x = Math.PI / 2;
  g.add(ring);
  for (let k = 0; k < 3; k++) {
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.09, 0),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(2.2), toneMapped: false })
    );
    const a = (k / 3) * Math.PI * 2;
    gem.position.set(Math.cos(a) * 0.32, 0.08, Math.sin(a) * 0.32);
    g.add(gem);
  }
  g.visible = false;
  playerGroups[i].add(g);
  return g;
});

// Persistent save progression (cleared chapters, Star-Mote high score & Starlight Crown cosmetic!)
const SAVE_KEY = 'cp_coop_save';
function loadSave() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
    return {
      cleared: Array.isArray(raw.cleared) ? raw.cleared : [],
      motes: Number(raw.motes) || 0,
      bestTime: Number(raw.bestTime) || 0,
      crown: !!raw.crown,
    };
  } catch {
    return { cleared: [], motes: 0, bestTime: 0, crown: false };
  }
}
const saveData = loadSave();
let crownEnabled = saveData.crown;
function persistSave() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(saveData)); } catch {}
}
function syncCrownUi() {
  for (const h of crownHalos) h.visible = crownEnabled;
  const btn = $('crown');
  if (btn) {
    btn.setAttribute('aria-pressed', crownEnabled ? 'true' : 'false');
    btn.style.opacity = crownEnabled ? '1' : '0.62';
  }
}
if ($('crown')) {
  $('crown').onclick = () => {
    crownEnabled = !crownEnabled;
    saveData.crown = crownEnabled;
    persistSave();
    syncCrownUi();
    audio.play('mote');
  };
}
syncCrownUi();

// Bespoke GLSL Shader VFX for Sun-Beam, Tidal Shockwave & Co-op Synergy Tether!
const vfxTime = { value: 0 };
const beamGeo = new THREE.CylinderGeometry(0.16, 0.22, 1, 14, 1, true);
function makeSolarBeamMat() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uT: vfxTime, uOp: { value: 1 } },
    vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float uT, uOp; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){
        float core = pow(abs(dot(vN, vV)), 1.35);
        float helix = 0.5 + 0.5 * sin(vUv.y * 26.0 - uT * 24.0 + vUv.x * 12.566);
        float endFade = smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.9, vUv.y);
        vec3 col = mix(vec3(1.0, 0.62, 0.12), vec3(1.0, 0.98, 0.82), core * 0.75 + helix * 0.35);
        gl_FragColor = vec4(col * (1.2 + core * 1.8) * endFade * uOp, 1.0);
      }`,
  });
}
const beamPool = Array.from({ length: 8 }, () => {
  const m = new THREE.Mesh(beamGeo, makeSolarBeamMat());
  m.visible = false; scene.add(m); return m;
});

// Co-op Synergy Tether Beam: braided golden-solar & cyan-tidal energy pulses!
const synergyBeam = new THREE.Mesh(
  new THREE.CylinderGeometry(0.085, 0.085, 1, 10, 1, true),
  new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uT: vfxTime, uOp: { value: 0.7 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform float uT, uOp; varying vec2 vUv;
      void main(){
        float p1 = 0.5 + 0.5 * sin(vUv.y * 20.0 - uT * 10.0);
        float p2 = 0.5 + 0.5 * sin(vUv.y * 20.0 + uT * 10.0);
        vec3 c = mix(vec3(1.0, 0.82, 0.30), vec3(0.32, 0.94, 1.0), vUv.y);
        c += vec3(0.45, 1.0, 0.85) * (p1 * p2);
        gl_FragColor = vec4(c * uOp, 1.0);
      }`,
  })
);
synergyBeam.visible = false;
scene.add(synergyBeam);

const waveGeo = new THREE.RingGeometry(0.58, 1.02, 36, 2);
function makeTidalWaveMat() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uT: vfxTime, uOp: { value: 1 } },
    vertexShader: 'varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform float uT, uOp; varying vec2 vUv; varying vec3 vP;
      void main(){
        float r = length(vP.xy);
        float ang = atan(vP.y, vP.x);
        float crest = smoothstep(0.58, 0.94, r) * smoothstep(1.03, 0.95, r);
        float ripple = 0.5 + 0.5 * sin(r * 28.0 - uT * 18.0 + sin(ang * 6.0 + uT * 5.0) * 0.8);
        vec3 col = mix(vec3(0.22, 0.82, 1.0), vec3(0.95, 1.0, 1.0), crest * 0.8 + ripple * 0.35);
        gl_FragColor = vec4(col * (crest * 1.9 + ripple * 0.45) * uOp, 1.0);
      }`,
  });
}
const wavePool = Array.from({ length: 4 }, () => {
  const m = new THREE.Mesh(waveGeo, makeTidalWaveMat());
  m.rotation.x = -Math.PI / 2; m.visible = false; scene.add(m); return m;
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
const GLYPH_COL = { sun: '#ffd452', wave: '#5ce8ff', go: '#8affd8' };
const glyphTex = {};
for (const kind of ['sun', 'wave', 'go']) {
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
const ACTION_GLYPHS = { BEAM: ['sun'], TOUCH: ['sun'], WAVE: ['wave'], GO: ['go'], HOLD: ['sun', 'wave'], SAVE: ['sun', 'wave'] };
const objGlyphs = { sun: makeGlyph('sun', 1.1), wave: makeGlyph('wave', 1.1), go: makeGlyph('go', 1.1) };

const objBeacon = new THREE.Group();
const objConeMat = new THREE.MeshBasicMaterial({ color: '#ffd452', transparent: true, opacity: 0.92 });
const objCone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.65, 6), objConeMat);
objCone.rotation.x = Math.PI;
objCone.position.y = 1.6;
const objHaloMat = new THREE.MeshBasicMaterial({ color: '#ffd452', transparent: true, opacity: 0.58, side: THREE.DoubleSide });
const objHalo = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.78, 20), objHaloMat);
objHalo.rotation.x = -Math.PI / 2;
objHalo.position.y = -0.35;
objBeacon.add(objCone, objHalo, objGlyphs.sun, objGlyphs.wave, objGlyphs.go);
objBeacon.visible = false;
scene.add(objBeacon);

// Load Blender-authored GLBs asynchronously (including rigged characters & multi-clip skeletal animations!)
function loadGlb(name, onLoaded) {
  loader.load(assetUrl(name), (gltf) => onLoaded(gltf.scene, gltf), undefined, () => {});
}
loadGlb('prism-prop.glb', (root) => { for (const slot of prismPool) { slot.clear(); slot.add(root.clone()); } });

const heroRigs = [null, null];
function fadeRigAnim(rig, next, fade = 0.12) {
  if (!rig || !rig.actions[next]) return null;
  const act = rig.actions[next];
  if (rig.cur !== next) {
    const prev = rig.actions[rig.cur];
    if (prev) prev.fadeOut(fade);
    act.reset().fadeIn(fade).play();
    rig.cur = next;
  }
  return act;
}
function loadRiggedHero(idx, file) {
  loadGlb(file, (root, gltf) => {
    stylizeRiggedGlb(root);
    root.scale.setScalar(1.18);
    playerVisuals[idx].clear();
    playerVisuals[idx].add(root);
    const mixer = new THREE.AnimationMixer(root);
    const actions = {};
    for (const clip of gltf.animations || []) actions[clip.name] = mixer.clipAction(clip);
    if (actions.Idle) actions.Idle.play();
    const browsBone = root.getObjectByName('Brows') || null;
    const headBone = root.getObjectByName('Head') || null;
    const propBone = root.getObjectByName(idx === 0 ? 'Lantern' : 'BellSwing') || null;
    heroRigs[idx] = {
      root, mixer, actions, cur: 'Idle',
      orbMat: root.userData.orbMat,
      eyesBone: root.getObjectByName('Eyes') || null,
      browsBone,
      browsRestY: browsBone ? browsBone.position.y : 0,
      headBone,
      propBone,
      mouthBone: root.getObjectByName('Mouth') || null,
      blinkWait: 1.8 + idx * 1.1,
      blinkDur: 0,
      lastRunPh: 0,
      lastCastPh: 0,
    };
  });
}
loadRiggedHero(0, 'lumen-rigged.glb');
loadRiggedHero(1, 'tide-rigged.glb');

let crabTemplate = null;
function attachRiggedCrab(g, en) {
  if (!crabTemplate || !g || !en) return;
  const cloned = cloneSkinned(crabTemplate.scene);
  stylizeRiggedGlb(cloned, { shellColor: en.shield === 'tide' ? '#2fb6d6' : '#f0a030' });
  cloned.scale.setScalar(1.12);
  const stunRing = g.userData.stunRing;
  while (g.children.length) g.remove(g.children[0]);
  g.add(cloned);
  if (stunRing) g.add(stunRing);
  const mixer = new THREE.AnimationMixer(cloned);
  const actions = {};
  for (const clip of crabTemplate.animations || []) actions[clip.name] = mixer.clipAction(clip);
  const initClip = en.state === 'stunned' ? 'Stun' : 'Run';
  if (actions[initClip]) actions[initClip].play();
  g.userData.rig = { mixer, actions, cur: initClip };
  g.userData.spinPart = null;
}
const waveSled = buildWaveSled();
scene.add(waveSled);

// Pooled 3D Wave-Run Attackers (Storm-Skimmer Drones + Leaping V2 Rigged Torpedo Nautilus-Crabs!)
const waveAttackerPool = Array.from({ length: 6 }, () => {
  const slot = new THREE.Group();
  slot.visible = false;
  const skimmer = buildStormSkimmer();
  const crabStd = new THREE.Group();
  const crabArm = new THREE.Group();
  crabStd.add(buildEnemy({ shield: 'lumen' }));
  crabArm.add(buildEnemy({ shield: 'tide' }));
  slot.add(skimmer, crabStd, crabArm);
  slot.userData = { skimmer, crabStd, crabArm, rigStd: null, rigArm: null };
  scene.add(slot);
  return slot;
});
function hydrateWaveCrabs() {
  if (!crabTemplate) return;
  for (const slot of waveAttackerPool) {
    for (const [key, rigKey, col] of [['crabStd', 'rigStd', '#f0a030'], ['crabArm', 'rigArm', '#2fb6d6']]) {
      const holder = slot.userData[key];
      const cloned = cloneSkinned(crabTemplate.scene);
      stylizeRiggedGlb(cloned, { shellColor: col });
      cloned.scale.setScalar(1.12);
      holder.clear();
      holder.add(cloned);
      const mixer = new THREE.AnimationMixer(cloned);
      const actions = {};
      for (const clip of crabTemplate.animations || []) actions[clip.name] = mixer.clipAction(clip);
      if (actions.Run) actions.Run.play();
      slot.userData[rigKey] = { mixer, actions, cur: 'Run' };
    }
  }
}

loadGlb('crab-rigged.glb', (root, gltf) => {
  crabTemplate = { scene: root, animations: gltf.animations || [] };
  const ens = state?.level?.enemies || [];
  for (let i = 0; i < refs.enemies.length; i++) {
    if (ens[i]) attachRiggedCrab(refs.enemies[i], ens[i]);
  }
  hydrateWaveCrabs();
});

let bossRig = null;
loadGlb('tempest-rigged.glb', (root, gltf) => {
  stylizeRiggedGlb(root);
  root.scale.setScalar(0.98);
  bossModelSlot.clear();
  bossModelSlot.add(root);
  const mixer = new THREE.AnimationMixer(root);
  const actions = {};
  for (const clip of gltf.animations || []) actions[clip.name] = mixer.clipAction(clip);
  if (actions.Sweep) actions.Sweep.play();
  bossRig = { mixer, actions, cur: 'Sweep', coreMat: root.userData.coreMat };
});


// Dynamic chapter & theme geometry container
const levelGroup = new THREE.Group();
scene.add(levelGroup);

let builtChapter = -1, builtVariant = '';
const refs = {
  platforms: new Map(), crystals: new Map(), plates: new Map(), seesaws: new Map(),
  switches: new Map(), latches: new Map(), crates: new Map(),
  gears: [], motes: [], enemies: [], sockets: [], goal: null,
  walls: [], pumps: [], bells: [], mirrors: [], lock: null, storm: null, glyphs: [],
  waveObstacles: [], waveLaunch: null,
};

function rebuildLevel(level, chapter, variant) {
  builtChapter = chapter;
  builtVariant = variant;

  backdrop.setChapter?.(chapter);
  backdrop.setIsles(level.platforms);

  levelGroup.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose(); });
  levelGroup.clear();
  for (const m of [refs.platforms, refs.crystals, refs.plates, refs.seesaws, refs.switches, refs.latches, refs.crates]) m.clear();
  refs.gears.length = 0; refs.motes.length = 0; refs.enemies.length = 0; refs.sockets.length = 0;
  refs.walls.length = 0; refs.pumps.length = 0; refs.bells.length = 0; refs.mirrors.length = 0;
  refs.lock = refs.storm = null; refs.glyphs.length = 0;
  refs.waveObstacles.length = 0; refs.waveLaunch = null;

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
    if (crabTemplate) attachRiggedCrab(g, en);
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

  // Small glyphs on everything a power acts on, so players learn "gold = Lumen, cyan = Tide" without reading.
  const glyph = (kind, x, y, z, done) => { const g = makeGlyph(kind, 0.62); g.position.set(x, y, z); g.userData.y0 = y; g.userData.done = done; levelGroup.add(g); refs.glyphs.push(g); };
  (level.walls || []).forEach((w, i) => { if (w.breakBy) glyph(w.breakBy === 'patch' ? 'wave' : 'sun', w.x, floorAt(w.x, w.y + 0.3, w.z) + 3.0, w.z, (L) => L.walls[i].open); });
  (level.pumps || []).forEach((pm) => glyph('wave', pm.x, floorAt(pm.x, pm.y + 0.3, pm.z) + 2.4, pm.z, null));
  (level.bells || []).forEach((b, i) => glyph('wave', b.x, b.y + 1.0, b.z, (L) => L.bells[i].rung));
  if (rig) {
    rig.mirrors.forEach((m) => glyph('wave', m.x, rig.y + 1.3, m.z, (L) => L.mirrorRig.lock.lit));
    glyph('sun', rig.padX, floorAt(rig.padX, rig.y, rig.padZ) + 1.6, rig.padZ, (L) => L.mirrorRig.lock.lit);
  }
  (level.crystals || []).forEach((c, i) => glyph('sun', c.x, c.y + 1.3, c.z, (L) => L.crystals[i].charged));
  (level.crates || []).forEach((c, i) => glyph('wave', c.x, c.y + 1.6, c.z, (L) => L.crates[i].broken));

  if (level.waveRun) {
    const launch = new THREE.Mesh(
      new THREE.RingGeometry(1.15, 1.55, 28),
      new THREE.MeshBasicMaterial({ color: '#5ce8ff', transparent: true, opacity: 0.78, side: THREE.DoubleSide, depthWrite: false })
    );
    launch.rotation.x = -Math.PI / 2;
    launch.position.set(72.6, 0.06, 0);
    levelGroup.add(launch);
    refs.waveLaunch = launch;
    glyph('wave', 72.6, 1.8, 0, (L) => L.waveRun?.active || L.waveRun?.done);
    (level.waveRun.obstacles || []).forEach((obs, idx) => {
      const g = buildWaveObstacle(obs);
      levelGroup.add(g);
      refs.waveObstacles.push(g);
      if (obs.kind === 'buoy') {
        glyph('sun', obs.x, 5.25, 0, (L) => L.waveRun?.obstacles?.[idx]?.open);
      }
    });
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
  prev.variant = inc.variant || prev.variant || 'coastal';
  prev.synergy = !!inc.synergy;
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
  prev.trails = inc.trails;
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
  if (prev.level.goal) prev.level.goal.unlocked = !!inc.goalOpen;
  if (inc.waveRun && prev.level.waveRun) {
    const w = prev.level.waveRun, t = inc.waveRun;
    w.active = !!t[0]; w.done = !!t[1];
    w.x = t[2]; w.y = t[3]; w.z = t[4]; w.vz = t[5]; w.boost = t[6]; w.aimAngle = t[7]; w.hp = t[8]; w.kos = t[9];
    const obsFlags = t[10] || [];
    for (let i = 0; i < w.obstacles.length; i++) {
      if (w.obstacles[i].kind === 'buoy') w.obstacles[i].open = !!obsFlags[i];
      else w.obstacles[i].hit = !!obsFlags[i];
    }
    w.attackers = (t[11] || []).map((a) => ({
      id: a[0],
      kind: a[1] === 0 ? 'skimmer' : 'torpedo',
      armored: a[1] === 2,
      x: a[2], y: a[3], z: a[4],
      stunned: !!a[5],
    }));
  }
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
function refreshChapterBadges() {
  for (const btn of document.querySelectorAll('[data-ch]')) {
    const ch = Number(btn.dataset.ch);
    const base = btn.dataset.baseLabel || btn.textContent.replace(/ ✓$/, '');
    btn.dataset.baseLabel = base;
    btn.textContent = saveData.cleared.includes(ch) ? `${base} ✓` : base;
  }
}
if (!embedded) {
  refreshChapterBadges();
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
    builtChapter = -1;
    lastSpokenEvent = -1;
    lastEvent = -1;
    unlockAudio();
    started = true;
    victoryShown = false;
    const ws = $('winSummary'); if (ws) ws.hidden = true;
    $('help').style.display = 'none';
  };
  $('begin').textContent = 'Play';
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
const stepTimers = [0.06, 0.19];
let hitStop = 0;
let lastCutawayAt = -9999;
const cutaway = { x: 0, y: 0, z: 0, ttl: 0, max: 1.35 };
const introFly = { x: 0, y: 0, z: 0, ttl: 0, max: 2.2 };
const prevPuzzle = { plats: new Map(), walls: [], lockLit: false, goalOpen: false, seeded: false };

function seedPuzzleState(level) {
  prevPuzzle.plats.clear();
  prevPuzzle.walls.length = 0;
  if (!level) { prevPuzzle.seeded = false; return; }
  for (const pl of level.platforms || []) prevPuzzle.plats.set(pl.id, pl.active !== false);
  for (const w of level.walls || []) prevPuzzle.walls.push(!!w.open);
  prevPuzzle.lockLit = !!level.mirrorRig?.lock?.lit;
  prevPuzzle.goalOpen = !!level.goal?.unlocked;
  prevPuzzle.seeded = true;
  cutaway.ttl = 0;
  // Start a smooth 1.8s cinematic establishing fly-in framing both heroes & the island vista ahead!
  const b = level.boss;
  const p0 = state?.players?.[0], p1 = state?.players?.[1];
  const startX = p0?.x ?? -11.5;
  if (p0 && p1) {
    dispPos[0].set(p0.x, p0.y, p0.z);
    dispPos[1].set(p1.x, p1.y, p1.z);
    camPos.set(startX - 2.0, 8.2, (p0.z || 0) + 15.0);
    camLook.set(startX + 4.0, (p0.y || 0.6) + 1.3, p0.z || 0);
  }
  introFly.x = b ? b.x : startX + 5.5;
  introFly.y = b ? (b.y || 1.5) + 1.6 : 2.2;
  introFly.z = b ? b.z : -1.2;
  introFly.ttl = 1.8; introFly.max = 1.8;
}

function triggerCutaway(x, y, z, now, dur = 1.35) {
  if (now - lastCutawayAt < 1800) return;
  lastCutawayAt = now;
  cutaway.x = x; cutaway.y = y; cutaway.z = z;
  cutaway.ttl = dur; cutaway.max = dur;
}

function triggerImpact(shakeAmt = 0.22, bloomAmt = 0.38, freezeSec = 0.046) {
  shake = Math.max(shake, shakeAmt);
  hitStop = Math.max(hitStop, freezeSec);
  look.pulseBloom?.(bloomAmt);
  rumbleGamepads(Math.round(freezeSec * 1600), Math.min(0.85, shakeAmt * 1.6), 0.35);
  try { navigator.vibrate?.(20); } catch {}
}

const panOf = (x) => clamp((x - camLook.x) / 10.5, -0.75, 0.75);
const distOf = (x, z = 0) => clamp((Math.hypot(x - camLook.x, z - camLook.z) - 2.2) / 14.0, 0, 1);
const prevHeroVy = [0, 0];
let lastWaveCarveSign = 0;
const _floorInfo = { y: -2.47, surface: 'wood' };
function floorInfoAt(level, x, y, z) {
  let best = -2.5, surf = 'wood';
  if (level?.platforms) {
    for (const pl of level.platforms) {
      if (pl.active === false) continue;
      const top = pl.y + pl.h / 2;
      if (top <= y + 0.35 && Math.abs(x - pl.x) <= pl.w / 2 + 0.35 && Math.abs(z - pl.z) <= pl.d / 2 + 0.35) {
        if (top > best) { best = top; surf = pl.dark ? 'light' : (pl.kind || 'wood'); }
      }
    }
  }
  for (const g of level?.gears || []) {
    const top = g.y + 0.22;
    if (top <= y + 0.35 && Math.hypot(x - g.x, z - g.z) <= g.r + 0.25 && top > best) {
      best = top; surf = 'gear';
    }
  }
  _floorInfo.y = best + 0.03;
  _floorInfo.surface = surf;
  return _floorInfo;
}

function shadowFloorY(level, x, y, z) {
  return floorInfoAt(level, x, y, z).y;
}

function tick(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  const inHitStop = hitStop > 0;
  if (inHitStop) hitStop = Math.max(0, hitStop - dt);
  const animDt = inHitStop ? 0 : dt;

  if (!embedded && started && !inHitStop) {
    // 2-Controller Local Couch Co-op: if a 2nd Bluetooth/USB Gamepad is active, let it drive Tide directly!
    try {
      const gp2 = navigator.getGamepads ? sampleGamepad(navigator.getGamepads()?.[1]) : null;
      if (gp2 && adventure.players[1]) {
        if (gp2.active) adventure.players[1].bot = false;
        if (!adventure.players[1].bot) setInput(adventure, adventure.players[1].id, gp2);
      }
    } catch {}
    acc += dt;
    let n = 0;
    while (acc >= 1 / 60 && n++ < 6) { step(adventure, 1 / 60); acc -= 1 / 60; }
    state = snapshot(adventure);
    const activePlayer = adventure.players[activeRole];
    controls.update(state, { id: activePlayer.id, isHost: false });
    if (state.phase === 'victory' && !victoryShown) {
      victoryShown = true;
      for (const ch of [1, 2, 3]) { if (!saveData.cleared.includes(ch)) saveData.cleared.push(ch); }
      const tSec = Math.round(state.time || 0);
      if (!saveData.bestTime || (tSec > 0 && tSec < saveData.bestTime)) saveData.bestTime = tSec;
      if (!crownEnabled) { crownEnabled = true; saveData.crown = true; syncCrownUi(); }
      persistSave();
      refreshChapterBadges();
      const h = $('help');
      if (h) {
        h.querySelector('strong').textContent = '👑 Victory!';
        const combos = state.players.reduce((s, p) => s + (p.stats?.combos || 0), 0);
        const ws = $('winSummary');
        if (ws) { ws.textContent = `${tSec}s · ${combos} ✦`; ws.hidden = false; }
        $('begin').textContent = 'Play Again';
        h.style.display = 'flex';
      }
    }
  }

  const curVar = 'coastal';
  if (state.level && (builtChapter !== state.chapter || builtVariant !== curVar)) {
    if (builtChapter > 0 && state.chapter > builtChapter && !saveData.cleared.includes(builtChapter)) {
      saveData.cleared.push(builtChapter);
      persistSave();
      refreshChapterBadges();
    }
    rebuildLevel(state.level, state.chapter, curVar);
    seedPuzzleState(state.level);
    audio.preloadChapter(state.chapter);
  }

  vfxTime.value = now / 1000;
  backdrop.update(now / 1000);
  audio.setSynergy?.(!!state.synergy);
  const vState = audio.getVoiceState ? audio.getVoiceState() : { speaker: null, mouth: 0 };

  // Sync HUD (cached)
  const chTitle = state.chapterTitle || 'Lumen & Tide';
  if (hudCache.chapter !== chTitle) { hudCache.chapter = chTitle; $('chapterLabel').textContent = chTitle; hudCache.chapterAt = now; }
  $('hud').classList.toggle('quiet', now - (hudCache.chapterAt || 0) > 1600);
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
  const takenMotes = allMotes.filter((m) => m.taken).length;
  if (takenMotes >= 3 && !saveData.crown) {
    saveData.crown = true; crownEnabled = true; persistSave(); syncCrownUi();
  }
  const moteTxt = `${takenMotes}/${allMotes.length}`;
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
    const gl = ACTION_GLYPHS[obj.action] || [];
    const pop = 1.1 * (1 + Math.max(0, Math.sin(now * 0.008)) * 0.12);
    ['sun', 'wave', 'go'].forEach((k) => { const sp = objGlyphs[k], idx = gl.indexOf(k); sp.visible = idx >= 0; if (idx >= 0) { sp.position.set(gl.length > 1 ? (idx ? 0.65 : -0.65) : 0, 2.25 + Math.sin(now * 0.006) * 0.2, 0); sp.scale.setScalar(pop); } });
  } else {
    objBeacon.visible = false;
  }

  const aReact = audio.getAudioReactive ? audio.getAudioReactive() : { musicPulse: 0, bassBeat: 0, sfxEnergy: 0 };
  const wrNow = state.level?.waveRun;
  const musicMode = state.phase === 'victory' ? 'victory'
    : state.chapter === 3 ? 'boss'
    : state.chapter === 2 ? 'mystic'
    : wrNow?.active ? 'surf' : 'explore';
  audio.setMode(musicMode);
  const lumenPan = panOf(dispPos[0].x), tidePan = panOf(dispPos[1].x);
  audio.updateFluid?.({
    surfing: !!wrNow?.active,
    surfSpeed: wrNow?.active ? ((wrNow.boost || 0) > 0 ? 10.4 : 7.5) : 0,
    surfCarve: wrNow?.vz || 0,
    surfAirborne: !!(wrNow?.active && wrNow.y > 0.34),
    lanternOn: !!state.players?.[0]?.lantern,
    bossGale: (state.level?.boss?.suctionActive && state.level?.boss?.state === 'sweep') ? (1 + (3 - state.level.boss.hp) * 0.35) : 0,
    paused: !!state.paused,
    pan: panOf(wrNow?.x ?? dispPos[0].x),
  });
  if (state.fx) {
    if (state.fx.beam > lastFx.beam) audio.play('beam', lumenPan);
    if (state.fx.wave > lastFx.wave) audio.play('wave', tidePan);
    if (state.fx.spring > lastFx.spring) audio.play('spring', (lumenPan + tidePan) * 0.5);
    if ((state.fx.dash || 0) > lastFx.dash) audio.play('dash', (lumenPan + tidePan) * 0.5);
    if ((state.fx.mote || 0) > lastFx.mote) audio.play('mote', (lumenPan + tidePan) * 0.5);
    if ((state.fx.ko || 0) > lastFx.ko) { audio.play('ko', (lumenPan + tidePan) * 0.5); triggerImpact(0.22, 0.36, 0.045); }
    lastFx.beam = state.fx.beam; lastFx.wave = state.fx.wave; lastFx.spring = state.fx.spring;
    lastFx.dash = state.fx.dash || 0; lastFx.mote = state.fx.mote || 0; lastFx.ko = state.fx.ko || 0;
  }
  if (state.event !== lastEvent) {
    lastEvent = state.event;
    const spkPan = state.speaker === 'tide' ? tidePan : state.speaker === 'lumen' ? lumenPan : 0;
    if (audio.isEnabled() && lastSpokenEvent !== state.event) {
      lastSpokenEvent = state.event;
      audio.speak(state.voiceId || state.call || '', state.speaker, spkPan);
    }
    const c = state.call || '';
    if (/restored|victory/i.test(c)) { audio.play('victory'); look.pulseBloom?.(0.6); }
    else if (/core struck/i.test(c)) { audio.play('bossHit'); triggerImpact(0.46, 0.55, 0.056); }
    else if (/blinded/i.test(c)) { audio.play('blind'); look.pulseBloom?.(0.32); }
    else if (/shattered/i.test(c)) { audio.play('shatter', tidePan); triggerImpact(0.2, 0.34, 0.042); }
    else if (/recalled/i.test(c)) audio.play('recall', lumenPan);
    else if (/geyser/i.test(c)) audio.play('spring', tidePan);
    else if (/raised|lowered|recovered|complete|sun-bridge/i.test(c)) audio.play('switch');
    else if (/over here/i.test(c)) audio.play('ping');
  }

  // Detect puzzle-reveal milestones for Hazelight-style 1.3s directed camera cutaways!
  if (state.level && prevPuzzle.seeded && state.phase !== 'victory') {
    for (const pl of state.level.platforms) {
      const was = prevPuzzle.plats.get(pl.id);
      const isNow = pl.active !== false;
      if (was === false && isNow && !pl.dark) triggerCutaway(pl.x, pl.y + 0.5, pl.z, now, 1.3);
      prevPuzzle.plats.set(pl.id, isNow);
    }
    const wls = state.level.walls || [];
    for (let i = 0; i < wls.length; i++) {
      const isNow = !!wls[i].open;
      if (prevPuzzle.walls[i] === false && isNow) triggerCutaway(wls[i].x, wls[i].y + 1.0, wls[i].z, now, 1.35);
      prevPuzzle.walls[i] = isNow;
    }
    const lockNow = !!state.level.mirrorRig?.lock?.lit;
    if (!prevPuzzle.lockLit && lockNow) {
      const lk = state.level.mirrorRig.lock;
      triggerCutaway(lk.x, state.level.mirrorRig.y + 0.6, lk.z, now, 1.4);
    }
    prevPuzzle.lockLit = lockNow;
    const goalNow = !!state.level.goal?.unlocked;
    if (!prevPuzzle.goalOpen && goalNow && state.chapter !== 3) {
      const gl = state.level.goal;
      triggerCutaway(gl.x, gl.y + 1.2, gl.z, now, 1.4);
    }
    prevPuzzle.goalOpen = goalNow;
  }

  // Sync dynamic platforms, gears, motes, enemies, crystals, switches, latches, crates, goal
  if (state.level) {
    for (const pl of state.level.platforms) {
      const m = refs.platforms.get(pl.id);
      if (!m) continue;
      const on = pl.active !== false;
      if (pl.kind === 'float') {
        // crates bob just under the surface, then rise when the pump fires
        if (m.userData.wasOn === false && on && !inHitStop) audio.play('buoyancy', panOf(pl.x), distOf(pl.x, pl.z));
        m.userData.wasOn = on;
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
      const gr = gears[i], gm = refs.gears[i];
      if (!gr || !gm) continue;
      gm.rotation.y = -gr.angle;
      const tooth = Math.floor((gr.angle / (Math.PI * 2)) * 10);
      if (gm.userData.lastTooth !== undefined && gm.userData.lastTooth !== tooth && !inHitStop) {
        const near = Math.min(Math.hypot(dispPos[0].x - gr.x, dispPos[0].z - gr.z), Math.hypot(dispPos[1].x - gr.x, dispPos[1].z - gr.z));
        if (near < 8.5) audio.play('gearTick', panOf(gr.x), clamp((near - 1.5) / 7.5, 0, 1));
      }
      gm.userData.lastTooth = tooth;
    }
    const motes = state.level.motes || [];
    for (let i = 0; i < refs.motes.length; i++) {
      const m = refs.motes[i], mt = motes[i];
      if (m && mt) {
        m.visible = !mt.taken;
        m.rotation.y = now * 0.003 + i;
        m.position.y = mt.y + Math.sin(now * 0.004 + i) * 0.16;
        m.scale.setScalar(1 + aReact.musicPulse * 0.16);
      }
    }
    const enemies = state.level.enemies || [];
    for (let i = 0; i < refs.enemies.length; i++) {
      const g = refs.enemies[i], en = enemies[i];
      if (!g || !en) continue;
      g.visible = en.state !== 'ko' && en.state !== 'hidden';
      if (g.visible) {
        const rig = g.userData.rig;
        if (rig) {
          g.position.set(en.x, en.y, en.z);
          g.rotation.y = -en.facing;
          g.rotation.z = 0;
          const eAct = fadeRigAnim(rig, en.state === 'stunned' ? 'Stun' : 'Run', 0.1);
          rig.mixer.update(animDt);
          // Frame-synced 3D spatialized clockwork crab scuttle ticks when nearby!
          if (en.state === 'patrol' && eAct && Math.abs(en.x - camLook.x) < 11.5 && !inHitStop) {
            const cDur = eAct.getClip()?.duration || 0.5;
            const ph = (eAct.time % cDur) / cDur;
            const prev = rig.lastPh ?? ph;
            if ((prev < 0.35 && ph >= 0.35) || (prev > ph && ph >= 0.35)) audio.play('crabStep', panOf(en.x), distOf(en.x, en.z));
            rig.lastPh = ph;
          }
        } else {
          const waddle = en.state === 'patrol' ? Math.abs(Math.sin(now * 0.014 + i)) * 0.09 : 0;
          g.position.set(en.x, en.y + waddle, en.z);
          g.rotation.y = -en.facing;
          g.rotation.z = en.state === 'stunned' ? Math.PI : Math.sin(now * 0.014 + i) * 0.08;
          if (g.userData.spinPart) g.userData.spinPart.rotation.y = now * (en.state === 'stunned' ? 0.002 : 0.012);
        }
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
        const latchState = l.locked ? 2 : l.pinned ? 1 : 0;
        if (m.userData.lastLatch !== undefined && latchState > m.userData.lastLatch) {
          audio.play('latch', panOf(l.x), distOf(l.x, l.z));
        }
        m.userData.lastLatch = latchState;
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
    // co-op puzzle pieces
    const walls = state.level.walls || [];
    for (let i = 0; i < refs.walls.length; i++) {
      const g = refs.walls[i], w = walls[i], u = g.userData;
      if (!w) continue;
      if (u.wasOpen === false && w.open && u.slide) audio.play('doorOpen', panOf(w.x), distOf(w.x, w.z));
      u.wasOpen = !!w.open;
      if (u.slide) { u.slide.position.y += ((w.open ? -2.7 : 0) - u.slide.position.y) * (1 - Math.exp(-5 * dt)); u.slide.visible = u.slide.position.y > -2.6; }
      else if (w.kind === 'ice' || w.kind === 'dark') {
        u.gone = (u.gone ?? 0) + ((w.open ? 1 : 0) - (u.gone ?? 0)) * (1 - Math.exp(-7 * dt));
        g.visible = u.gone < 0.97;
        g.scale.set(1, Math.max(0.01, 1 - u.gone), 1);
        if (u.puffs) u.puffs.forEach((p, k) => { p.position.y += Math.sin(now * 0.002 + k) * 0.002; p.scale.setScalar(1 + Math.sin(now * 0.003 + k * 1.3) * 0.08 + u.gone); });
      }
      if (u.curtain) { u.curtain.material.opacity = 0.3 + Math.sin(now * 0.004 + i) * 0.1; u.sigil.rotation.y = now * 0.002; }
    }
    const lift = state.level.liftTimer || 0;
    for (const g of refs.pumps) {
      g.userData.wheel.rotation.z += dt * (lift > 0 ? 9 : 0.4);
      g.userData.gem.material.emissiveIntensity = lift > 0 ? 3 + Math.sin(now * 0.02) : 1;
    }
    const bells = state.level.bells || [];
    for (let i = 0; i < refs.bells.length; i++) {
      const u = refs.bells[i].userData, b = bells[i];
      if (!b) continue;
      if (b.rung && !u.rungAt) {
        u.rungAt = now;
        audio.play('bellPost', panOf(b.x), distOf(b.x, b.z));
      }
      if (!b.rung) u.rungAt = 0;
      const t = u.rungAt ? (now - u.rungAt) / 1000 : 99;
      u.pivot.rotation.z = Math.sin(t * 14) * 0.5 * Math.exp(-t * 1.4) + Math.sin(now * 0.0015 + i) * 0.04;
      u.bell.material.emissiveIntensity = b.rung ? 0.9 + Math.sin(now * 0.004) * 0.2 : 0;
    }
    const rg = state.level.mirrorRig;
    if (rg) {
      for (let i = 0; i < refs.mirrors.length; i++) {
        const u = refs.mirrors[i].userData, turn = u.turn, want = mirrorYaw(rg.mirrors[i].o);
        if (u.lastO !== undefined && u.lastO !== rg.mirrors[i].o) audio.play('creak', panOf(rg.mirrors[i].x));
        u.lastO = rg.mirrors[i].o;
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
    $('bossBar').hidden = !b;
    if (b) {
      $('bossFill').style.width = `${Math.round((b.hp / b.maxHp) * 100)}%`;
      bossDispAngle = shortestAngleLerp(bossDispAngle, b.angle, 1 - Math.exp(-14 * dt));
      bossRoot.position.set(b.x, b.y + (b.state === 'hurt' ? Math.sin(now * 0.04) * 0.18 : 0), b.z);
      bossRoot.rotation.y = bossDispAngle;
      if (b.state === 'sweep' && !inHitStop) {
        const sweepHalf = Math.floor(b.angle / Math.PI);
        if (bossRoot.userData.lastSweepHalf !== undefined && bossRoot.userData.lastSweepHalf !== sweepHalf) {
          audio.play('bossSweep', panOf(b.x), 0.25);
        }
        bossRoot.userData.lastSweepHalf = sweepHalf;
      }
      if (bossRig) {
        const bClip = b.state === 'hurt' ? 'Hurt' : b.state === 'jammed' ? 'Jammed' : 'Sweep';
        fadeRigAnim(bossRig, bClip, 0.15);
        bossRig.mixer.update(animDt);
        if (bossRig.coreMat) {
          const talkBoost = vState.speaker === 'boss' ? vState.mouth * 3.2 : 0;
          bossRig.coreMat.emissiveIntensity = (b.state === 'jammed' ? 5.2 + Math.sin(now * 0.02) * 1.4 : 3.4 + Math.sin(now * 0.01) * 0.5) + talkBoost;
        }
      } else {
        bossModel.userData.gear.rotation.z = now * 0.002;
        bossModel.userData.core.scale.setScalar(1 + Math.sin(now * 0.012) * 0.12);
      }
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

  // Sync Lumen & Tide with smooth interpolation, skeletal AnimationMixer, footsteps & squash-and-stretch!
  const wr = state.level?.waveRun || null;
  const wrActive = !!wr?.active;
  const interpAlpha = wrActive ? 1 : (embedded ? (1 - Math.exp(-18 * dt)) : 1);
  for (let i = 0; i < 2; i++) {
    const p = state.players[i], g = playerGroups[i], vis = playerVisuals[i], sh = playerShadows[i];
    if (!p) continue;
    const hPan = panOf(dispPos[i].x);
    const flNow = floorInfoAt(state.level, dispPos[i].x, dispPos[i].y, dispPos[i].z);
    if (p.vy > 7.2 && !lastJump[i]) {
      audio.play(lastGrounded[i] ? 'jump' : 'doubleJump', hPan);
    } else if (!p.grounded && p.vy > 7.2 && prevHeroVy[i] < 2.5) {
      audio.play('doubleJump', hPan);
    }
    lastJump[i] = p.vy > 7.2;
    if (p.grounded && !lastGrounded[i] && !wrActive) {
      const fallImpact = clamp(Math.max(3.5, -prevHeroVy[i]) / 13.5, 0.38, 1.25);
      if (audio.land) audio.land(flNow.surface, hPan, fallImpact);
      else audio.play('land', hPan);
      landSquash[i] = 0.18; puffDust(p.x, p.y, p.z); stepTimers[i] = 0.22;
    }
    prevHeroVy[i] = p.vy || 0;
    lastGrounded[i] = !!p.grounded;
    landSquash[i] = Math.max(0, landSquash[i] - dt);

    const dx = p.x - dispPos[i].x, dy = p.y - dispPos[i].y, dz = p.z - dispPos[i].z;
    if (dx * dx + dy * dy + dz * dz > 16) dispPos[i].set(p.x, p.y, p.z);
    else { dispPos[i].x += dx * interpAlpha; dispPos[i].y += dy * interpAlpha; dispPos[i].z += dz * interpAlpha; }

    const targetYaw = -p.facing + Math.PI / 2;
    dispRot[i] = shortestAngleLerp(dispRot[i], targetYaw, wrActive ? (1 - Math.exp(-20 * dt)) : interpAlpha);

    const spd = Math.hypot(p.vx, p.vz);
    const rig = heroRigs[i];
    const bob = !rig && p.grounded && spd > 0.4 && !wrActive ? Math.abs(Math.sin(now * 0.017)) * 0.09 : 0;
    g.position.set(dispPos[i].x, dispPos[i].y + bob, dispPos[i].z);
    g.rotation.y = dispRot[i];

    // Expressive squash-and-stretch + forward velocity lean
    if ((p.dashAnim || 0) > 0.02) {
      if (rig && rig.actions.Dash) {
        vis.scale.set(0.95, 0.95, 1.12);
        g.rotation.x = 0.14;
      } else {
        vis.scale.set(0.84, 0.84, 1.32);
        g.rotation.x = 0.28;
      }
    } else if (landSquash[i] > 0) {
      const s = landSquash[i] / 0.18;
      vis.scale.set(1 + 0.2 * s, 1 - 0.22 * s, 1 + 0.2 * s);
      g.rotation.x = 0;
    } else if (!p.grounded && Math.abs(p.vy) > 2.0) {
      const stretch = Math.min(0.22, Math.abs(p.vy) * 0.016);
      vis.scale.set(1 - stretch * 0.5, 1 + stretch, 1 - stretch * 0.5);
      g.rotation.x = clamp(spd * 0.03, 0, 0.22);
    } else {
      vis.scale.set(1, 1, 1);
      g.rotation.x = wrActive ? (i === 1 ? 0.14 : 0.06) : ((!rig && p.powerAnim > 0) ? Math.sin(p.powerAnim * 18) * 0.35 : clamp(spd * 0.024, 0, 0.16));
    }

    const fl = floorInfoAt(state.level, dispPos[i].x, dispPos[i].y, dispPos[i].z);
    const floorY = wrActive ? (dispPos[i].y - 0.02) : fl.y;

    if (rig) {
      let clip = 'Idle';
      if ((p.stun || 0) > 0) clip = 'Stun';
      else if ((p.dashAnim || 0) > 0.02 && rig.actions.Dash) clip = 'Dash';
      else if ((p.powerAnim || 0) > 0.04) clip = 'Cast';
      else if (!p.grounded) clip = 'Jump';
      else if (spd > 0.45 && !wrActive) clip = 'Run';
      const fadeDur = (clip === 'Cast' || clip === 'Dash') ? 0.05 : 0.12;
      const act = fadeRigAnim(rig, clip, fadeDur);
      if (act) act.timeScale = clip === 'Run' ? clamp(spd / 5.2, 0.82, 1.48) : (clip === 'Dash' ? 1.25 : 1.0);
      if (rig.browsBone) rig.browsBone.position.y = rig.browsRestY;
      rig.mixer.update(animDt);

      // Frame-accurate skeletal keyframe -> foley audio synchronization!
      if (act && !inHitStop) {
        const cDur = act.getClip()?.duration || 0.667;
        const ph = (act.time % cDur) / cDur;
        if (clip === 'Run' && !wrActive && p.grounded && (p.stun || 0) <= 0) {
          const prev = rig.lastRunPh;
          const velNorm = clamp(spd / 5.8, 0.38, 1.15);
          const crossed = (t) => (prev < t && ph >= t) || (prev > ph && (prev < t || ph >= t));
          if (crossed(0.22)) { audio.step(fl.surface, hPan, false, velNorm); }
          else if (crossed(0.72)) { audio.step(fl.surface, hPan, true, velNorm); }
          rig.lastRunPh = ph;
        } else if (clip === 'Cast') {
          const prev = rig.lastCastPh;
          if (prev < 0.10 && ph >= 0.10) audio.play(i === 0 ? 'staffSwing' : 'bellSwing', hPan);
          rig.lastCastPh = ph;
        } else {
          rig.lastCastPh = 0;
        }
      }

      // Audio-reactive idle musical groove & lantern/bell shimmer!
      if (clip === 'Idle' && (aReact.bassBeat > 0.04 || aReact.musicPulse > 0.04)) {
        if (rig.headBone) rig.headBone.rotation.x += aReact.bassBeat * 0.055;
        if (rig.propBone) rig.propBone.rotation.z += Math.sin(now * 0.008 + i) * aReact.musicPulse * 0.14;
      }
      if (rig.orbMat) {
        rig.orbMat.emissiveIntensity = p.powerAnim > 0 ? 6.2 : 2.5 + aReact.musicPulse * 1.4 + aReact.sfxEnergy * 1.6 + Math.sin(now * 0.006) * 0.35;
      }
      // Natural eyelid blinking & dazed eye-squeeze
      if (rig.eyesBone) {
        rig.blinkWait -= dt;
        if (rig.blinkWait <= 0) {
          rig.blinkDur = 0.13;
          rig.blinkWait = 2.4 + Math.random() * 2.4;
        }
        if (rig.blinkDur > 0) rig.blinkDur = Math.max(0, rig.blinkDur - dt);
        const shut = (p.stun || 0) > 0 || rig.blinkDur > 0;
        rig.eyesBone.scale.set(1, shut ? 0.10 : 1, 1);
      }
      // Real-time formant-vocal syllable lip-sync & eyebrow raise!
      const who = i === 0 ? 'lumen' : 'tide';
      const mOpen = vState.speaker === who ? vState.mouth : (p.powerAnim > 0.05 ? 0.42 : 0);
      if (rig.mouthBone) {
        rig.mouthBone.scale.set(1 + mOpen * 0.35, 0.55 + mOpen * 2.3, 1);
      }
      if (rig.browsBone && mOpen > 0.01) {
        rig.browsBone.position.y += mOpen * 0.022;
      }
    } else {
      const hu = heroes[i].userData;
      const idle = p.grounded && spd < 0.4 ? Math.sin(now * 0.004 + i * 1.7) : 0;
      hu.body.scale.set(1 + idle * 0.025, 1 - idle * 0.03, 1 + idle * 0.025);
      hu.head.rotation.z = Math.sin(now * 0.0013 + i) * 0.08;
      if (hu.orb) hu.orb.material.emissiveIntensity = p.powerAnim > 0 ? 6 : 2.5 + Math.sin(now * 0.006) * 0.5;
      if (hu.crown) hu.crown.rotation.z = Math.sin(now * 0.002) * 0.06;
      if (hu.bell) hu.bell.rotation.z = p.powerAnim > 0 ? Math.sin(now * 0.05) * 0.6 : Math.sin(now * 0.003) * 0.1;
      if (!wrActive && p.grounded && spd > 1.15 && (p.stun || 0) <= 0 && !inHitStop) {
        stepTimers[i] -= dt * clamp(spd / 4.8, 0.78, 1.35);
        if (stepTimers[i] <= 0) {
          audio.step(fl.surface, hPan);
          stepTimers[i] = 0.27;
        }
      }
    }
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
    if (dazed[i].visible) { dazed[i].rotation.y = now * 0.008; dazed[i].position.y = 2.55 + Math.sin(now * 0.01) * 0.08; g.rotation.z = Math.sin(now * 0.012) * 0.12; } else g.rotation.z = 0;
    if (crownHalos[i].visible) {
      crownHalos[i].rotation.y = now * 0.0024 * (i === 0 ? 1 : -1);
      crownHalos[i].position.y = 2.34 + Math.sin(now * 0.004 + i) * 0.05;
    }
    if (i === 0) {
      lanternDisc.visible = !!p.lantern;
      if (p.lantern) {
        const R = state.level.lanternRadius || 4.8;
        lanternDisc.position.set(dispPos[0].x, floorY + 0.05, dispPos[0].z);
        lanternDisc.scale.setScalar(R * (1 + Math.sin(now * 0.005) * 0.02));
      }
    }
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
    synergyBeam.material.uniforms.uOp.value = 0.55 + Math.sin(now * 0.01) * 0.18;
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
      bm.material.uniforms.uOp.value = Math.min(1.0, (b.ttl / 0.42) * 1.15);
    }
  }
  const waves = state.waves || [];
  for (let i = 0; i < wavePool.length; i++) {
    const wv = wavePool[i], w = waves[i];
    wv.visible = !!w;
    if (w) {
      wv.position.set(w.x, w.y, w.z);
      wv.scale.setScalar(Math.max(0.3, w.r));
      wv.material.uniforms.uOp.value = Math.min(1.0, (w.ttl / 0.42) * 1.1);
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

  // Sync 3D Maelstrom Wave-Rider Sled, Sea-Archway, Reef Spires & Swooping Attackers!
  waveSled.visible = wrActive;
  if (refs.waveLaunch) {
    refs.waveLaunch.visible = !!(wr && !wr.active && !wr.done && state.level.goal?.unlocked);
    if (refs.waveLaunch.visible) refs.waveLaunch.scale.setScalar(1 + Math.sin(now * 0.008) * 0.12);
  }
  if (wr) {
    for (let i = 0; i < refs.waveObstacles.length; i++) {
      const obj = refs.waveObstacles[i], o = wr.obstacles[i];
      if (!obj || !o) continue;
      const u = obj.userData;
      if (u.kind === 'reef') {
        u.foam.scale.setScalar(1 + Math.sin(now * 0.006 + i) * 0.08);
        u.mine.visible = !o.hit;
        u.mine.rotation.y = now * 0.004;
      } else if (u.kind === 'buoy') {
        u.crystal.rotation.y = now * 0.003;
        u.gimbal.rotation.z = now * 0.002;
        u.barrier.visible = !o.open;
        u.barrier.material.opacity = 0.28 + Math.sin(now * 0.015) * 0.12;
        u.buoyMat.emissiveIntensity = o.open ? 4.8 : 1.8 + Math.sin(now * 0.006) * 0.5;
      }
    }
  }
  if (wrActive) {
    waveSled.position.set(wr.x, wr.y, wr.z);
    waveSled.rotation.x = clamp(-(wr.vz || 0) * 0.055, -0.32, 0.32);
    waveSled.rotation.z = clamp((state.players[1]?.vy || 0) * 0.025, -0.18, 0.24);
    const carveSign = Math.abs(wr.vz || 0) > 4.4 ? Math.sign(wr.vz) : 0;
    if (carveSign !== 0 && carveSign !== lastWaveCarveSign && wr.y < 0.25) {
      audio.play('wakeSkim', panOf(wr.x));
    }
    if (carveSign !== 0) lastWaveCarveSign = carveSign;
    for (const o of wr.obstacles || []) {
      if (o.kind === 'reef' && !o.passedSfx && wr.x > o.x && Math.abs(wr.z - o.z) < 4.4) {
        o.passedSfx = true;
        audio.play('reefPass', panOf(o.x), 0.22);
      }
    }
    const su = waveSled.userData;
    su.aimPivot.rotation.y = -(wr.aimAngle || 0);
    su.reticle.rotation.z = now * 0.004;
    su.boostRing.visible = (wr.boost || 0) > 0.05;
    if (su.boostRing.visible) su.boostRing.scale.setScalar(1 + Math.sin(now * 0.02) * 0.1);
    const pulse = 1 + Math.sin(now * 0.014) * 0.06;
    su.bowFoam.scale.set(1.05 * pulse, 1.45, 1);
  }
  const atts = wrActive ? (wr.attackers || []) : [];
  for (let i = 0; i < waveAttackerPool.length; i++) {
    const slot = waveAttackerPool[i], a = atts[i];
    slot.visible = !!a;
    if (!a) continue;
    slot.position.set(a.x, a.y, a.z);
    const u = slot.userData;
    const isSkimmer = a.kind === 'skimmer';
    u.skimmer.visible = isSkimmer;
    u.crabStd.visible = !isSkimmer && !a.armored;
    u.crabArm.visible = !isSkimmer && !!a.armored;
    if (isSkimmer) {
      u.skimmer.userData.rotor.rotation.y = now * 0.035;
      slot.rotation.set(0, 0, a.stunned ? 0.45 : 0.14);
    } else {
      // Face -X toward the incoming wave sled!
      slot.rotation.set(0, Math.PI, 0);
      const rig = a.armored ? u.rigArm : u.rigStd;
      if (rig) {
        fadeRigAnim(rig, a.stunned ? 'Stun' : 'Run', 0.08);
        rig.mixer.update(animDt);
      }
    }
  }

  // Hazelight-style directed co-op camera: contextual zones + Wave-Rider chase camera + 1.3s puzzle-reveal cutaways
  const p0 = state.players[0], p1 = state.players[1];
  if (p0 && p1) {
    const mx = (dispPos[0].x + dispPos[1].x) / 2;
    const my = Math.max(0.8, (dispPos[0].y + dispPos[1].y) / 2 + 1.0);
    const mz = (dispPos[0].z + dispPos[1].z) / 2;
    const spread = Math.hypot(dispPos[0].x - dispPos[1].x, dispPos[0].z - dispPos[1].z);
    const dist = Math.max(14, Math.min(25, 12 + spread * 0.85)) + (state.chapter === 3 ? 4 : 0);

    // Contextual camera zone biases so multi-lane puzzles, Wave-Rider Strait & boss arena read effortlessly
    let xBias = 0, yBias = 0, zBias = 0;
    if (wrActive) {
      _wantPos.set(wr.x - 2.6, 8.2, wr.z * 0.55 + 15.2);
      _wantLook.set(wr.x + 5.2, wr.y + 1.35, wr.z * 0.42);
    } else {
      if (state.chapter === 1 && mx > 24 && mx < 74) {
        // Split Pier: elevate slightly so both front & back co-op lanes frame clearly
        yBias = 1.7; zBias = 1.1;
      } else if (state.chapter === 2 && mx > 23 && mx < 37) {
        // Mirror Turn chamber: crisp overhead puzzle angle for reflected sun-beams
        yBias = 2.5; zBias = 0.8;
      } else if (state.chapter === 2 && mx >= 37) {
        // Lantern Stairs: slight side yaw to showcase the vertical bell-stair climb
        xBias = -1.8; yBias = 1.4;
      }

      _wantPos.set(mx + dist * 0.12 + xBias, my + dist * 0.45 + yBias, mz + dist * 0.92 + zBias);
      _wantLook.set(mx + 0.6, my + 0.3, mz - 0.8);
    }

    // Ch. 3 Arena: keep Tempest-9 framed alongside both heroes
    const boss = state.level?.boss;
    if (state.chapter === 3 && boss && boss.state !== 'defeated') {
      _wantLook.x += (boss.x - _wantLook.x) * 0.24;
      _wantLook.y += (1.5 - _wantLook.y) * 0.2;
      _wantLook.z += (boss.z - _wantLook.z) * 0.24;
    }

    // Cinematic chapter intro establishing fly-in (cancels early if player starts moving!)
    let wantFov = 40;
    if (introFly.ttl > 0) {
      const playerMoved = Math.hypot(p0.vx, p0.vz) > 1.2 || !p0.grounded;
      introFly.ttl = playerMoved ? Math.max(0, introFly.ttl - dt * 3.5) : Math.max(0, introFly.ttl - dt);
      const u = clamp(introFly.ttl / introFly.max, 0, 1);
      const ease = u * u * (3 - 2 * u) * 0.45;
      _wantLook.x += (introFly.x - _wantLook.x) * ease;
      _wantLook.y += (introFly.y - _wantLook.y) * ease;
      _wantLook.z += (introFly.z - _wantLook.z) * ease;
      _wantPos.x += 2.2 * ease;
      _wantPos.y += 2.8 * ease;
      _wantPos.z += 3.4 * ease;
      wantFov = 40 + ease * 3.5;
    } else if (cutaway.ttl > 0) {
      cutaway.ttl = Math.max(0, cutaway.ttl - dt);
      const env = Math.sin(clamp(cutaway.ttl / cutaway.max, 0, 1) * Math.PI);
      const w = env * 0.56;
      _wantLook.x += (cutaway.x - _wantLook.x) * w;
      _wantLook.y += (cutaway.y + 0.6 - _wantLook.y) * w;
      _wantLook.z += (cutaway.z - _wantLook.z) * w;
      _wantPos.x += (cutaway.x - mx) * (w * 0.35);
      _wantPos.z += (cutaway.z - mz) * (w * 0.35);
      wantFov = 40 - env * 3.8;
    }
    if (Math.abs(camera.fov - wantFov) > 0.015) {
      camera.fov += (wantFov - camera.fov) * (1 - Math.exp(-6 * dt));
      camera.updateProjectionMatrix();
    }

    const a = 1 - Math.exp((wrActive ? -9.5 : -4.5) * dt);
    camPos.lerp(_wantPos, a); camLook.lerp(_wantLook, a);
    camera.position.copy(camPos);
    if (shake > 0) {
      shake = Math.max(0, shake - dt);
      const k = shake * shake * 1.6;
      camera.position.x += Math.sin(now * 0.09) * k; camera.position.y += Math.sin(now * 0.11 + 1) * k;
    }
    camera.lookAt(camLook);
    backdrop.follow(camLook.x, camLook.z);
  }

  look.render(dt, now);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
