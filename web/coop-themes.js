// Procedural PBR texture, environment, island architecture, and enemy builders
// for 3 radically different visual & gameplay prototype variations of Lumen & Tide:
//   1. 'coastal' — Sunlit Miyazaki Coastal Diorama (hand-painted wood planks, mossy cliffs, palms, turquoise foam sea, Hermit-Crabs)
//   2. 'neon'    — Split-Fiction Cyber-Synth Shrine (obsidian hex-circuits, synthwave sun & laser grid, holo-obelisks, Volt-Drones)
//   3. 'crafted' — Tactile Clay & Pop-Up Storybook (stitched felt, corrugated cardboard, origami paper waves, buttons, Wind-Up Bugs)
import * as THREE from 'three';

const texCache = new Map();

function makeCanvasTex(key, size, drawFn, repeatX = 1, repeatY = 1, srgb = true) {
  const k = `${key}:${repeatX}x${repeatY}`;
  if (texCache.has(k)) return texCache.get(k);
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  drawFn(ctx, size);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  texCache.set(k, tex);
  return tex;
}

// ---------- 1. COASTAL DIORAMA TEXTURES ----------
function coastalWoodTex(rx, ry) {
  return makeCanvasTex('coastal-wood', 256, (g, s) => {
    g.fillStyle = '#a87042'; g.fillRect(0, 0, s, s);
    const planks = 6, ph = s / planks;
    for (let i = 0; i < planks; i++) {
      const y = i * ph;
      g.fillStyle = i % 2 === 0 ? '#b67b4b' : '#9c6438';
      g.fillRect(0, y + 2, s, ph - 4);
      // Wood grain streaks
      g.strokeStyle = 'rgba(72,40,18,0.28)'; g.lineWidth = 2;
      for (let k = 0; k < 7; k++) {
        g.beginPath();
        const gy = y + 6 + k * ((ph - 10) / 7);
        g.moveTo(0, gy);
        g.bezierCurveTo(s * 0.33, gy + (k % 2 ? 3 : -3), s * 0.66, gy - 2, s, gy + 1);
        g.stroke();
      }
      // Plank seam + brass nail heads
      g.fillStyle = '#4a2b13'; g.fillRect(0, y, s, 3);
      const jointX = ((i * 97) % (s - 40)) + 20;
      g.fillRect(jointX, y, 3, ph);
      g.fillStyle = '#d9b36c';
      g.beginPath(); g.arc(jointX - 7, y + 10, 2.5, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(jointX + 9, y + ph - 10, 2.5, 0, Math.PI * 2); g.fill();
    }
    // Lush mossy speckles
    for (let i = 0; i < 36; i++) {
      g.fillStyle = 'rgba(88,168,74,0.28)';
      g.beginPath();
      g.arc((i * 73) % s, (i * 139) % s, 3 + (i % 5), 0, Math.PI * 2);
      g.fill();
    }
  }, rx, ry);
}

function coastalStoneTex(rx, ry) {
  return makeCanvasTex('coastal-stone', 256, (g, s) => {
    g.fillStyle = '#6f7f8a'; g.fillRect(0, 0, s, s);
    for (let row = 0; row < 6; row++) {
      const y = row * (s / 6), h = s / 6;
      const offset = (row % 2) * 28;
      for (let col = -1; col < 5; col++) {
        const x = col * 64 + offset;
        g.fillStyle = (row + col) % 2 ? '#8899a4' : '#788994';
        g.beginPath(); g.roundRect(x + 3, y + 3, 58, h - 6, 8); g.fill();
        g.fillStyle = 'rgba(255,250,235,0.16)';
        g.fillRect(x + 6, y + 5, 50, 5);
      }
    }
    for (let i = 0; i < 45; i++) {
      g.fillStyle = 'rgba(92,178,82,0.34)';
      g.beginPath(); g.arc((i * 61) % s, (i * 113) % s, 4 + (i % 6), 0, Math.PI * 2); g.fill();
    }
  }, rx, ry);
}

function coastalOceanTex() {
  return makeCanvasTex('coastal-ocean', 256, (g, s) => {
    g.fillStyle = '#1598b5'; g.fillRect(0, 0, s, s);
    // Seamless wrapped Ghibli / Wind-Waker foam cells (zero tile seams!)
    for (let i = 0; i < 18; i++) {
      const x = (i * 53) % s, y = (i * 89) % s, r = 14 + (i % 4) * 6;
      g.strokeStyle = i % 3 === 0 ? 'rgba(160,242,250,0.35)' : 'rgba(225,252,255,0.42)';
      g.lineWidth = 2.6;
      for (const ox of [-s, 0, s]) {
        for (const oy of [-s, 0, s]) {
          g.beginPath(); g.ellipse(x + ox, y + oy, r * 1.35, r * 0.65, 0.2, 0, Math.PI * 2); g.stroke();
        }
      }
    }
  }, 12, 10);
}

// ---------- 2. SPLIT-SYNTH NEON TEXTURES ----------
function neonHexTex(rx, ry, glow = false) {
  return makeCanvasTex(glow ? 'neon-hex-glow' : 'neon-hex', 256, (g, s) => {
    g.fillStyle = glow ? '#000000' : '#121328';
    g.fillRect(0, 0, s, s);
    g.strokeStyle = glow ? '#00f0ff' : '#2a2f58';
    g.lineWidth = glow ? 2.5 : 3.5;
    const step = 32;
    for (let y = 0; y <= s; y += step) {
      g.beginPath(); g.moveTo(0, y); g.lineTo(s, y); g.stroke();
    }
    for (let x = 0; x <= s; x += step) {
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, s); g.stroke();
    }
    // Glowing circuit nodes
    for (let i = 0; i < 16; i++) {
      const nx = ((i * 3) % 8) * step, ny = ((i * 5) % 8) * step;
      g.fillStyle = i % 3 === 0 ? '#ff2e97' : '#00f0ff';
      g.beginPath(); g.arc(nx, ny, glow ? 4.5 : 3.5, 0, Math.PI * 2); g.fill();
    }
  }, rx, ry);
}

function neonGridOceanTex() {
  return makeCanvasTex('neon-ocean', 256, (g, s) => {
    g.fillStyle = '#090418'; g.fillRect(0, 0, s, s);
    g.strokeStyle = '#ff2a85'; g.lineWidth = 3;
    for (let i = 0; i <= s; i += 32) {
      g.beginPath(); g.moveTo(0, i); g.lineTo(s, i); g.stroke();
      g.strokeStyle = i % 64 === 0 ? '#00f0ff' : '#b81d78';
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, s); g.stroke();
    }
  }, 22, 18);
}

// ---------- 3. CRAFTED CLAY & STORYBOOK TEXTURES ----------
function craftedFeltTex(rx, ry, baseHex = '#6ac47e', stitchHex = '#fff5d6') {
  return makeCanvasTex(`crafted-felt-${baseHex}`, 256, (g, s) => {
    g.fillStyle = baseHex; g.fillRect(0, 0, s, s);
    // Woven fabric cross-hatch grain
    g.fillStyle = 'rgba(255,255,255,0.09)';
    for (let y = 0; y < s; y += 6) g.fillRect(0, y, s, 2);
    g.fillStyle = 'rgba(0,0,0,0.06)';
    for (let x = 0; x < s; x += 6) g.fillRect(x, 0, 2, s);
    // Polymer clay / confetti speckles
    const dots = ['#ffe07d', '#ff8da1', '#7de8ff', '#ffffff'];
    for (let i = 0; i < 55; i++) {
      g.fillStyle = dots[i % dots.length];
      g.globalAlpha = 0.26;
      g.beginPath(); g.arc((i * 47) % s, (i * 101) % s, 2 + (i % 3), 0, Math.PI * 2); g.fill();
    }
    g.globalAlpha = 1;
    // Hand-stitched dashed thread border
    g.strokeStyle = stitchHex; g.lineWidth = 4; g.setLineDash([12, 8]);
    g.strokeRect(10, 10, s - 20, s - 20);
  }, rx, ry);
}

function craftedCardboardTex(rx, ry) {
  return makeCanvasTex('crafted-cardboard', 256, (g, s) => {
    g.fillStyle = '#c89662'; g.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 12) {
      g.fillStyle = y % 24 === 0 ? '#b3804e' : '#d8a875';
      g.fillRect(0, y, s, 6);
    }
  }, rx, ry);
}

function craftedPaperSeaTex() {
  return makeCanvasTex('crafted-sea', 256, (g, s) => {
    g.fillStyle = '#6ec6e6'; g.fillRect(0, 0, s, s);
    const bands = ['#5bb6db', '#82d4f2', '#4da3c9', '#9be0f8'];
    for (let row = 0; row < 8; row++) {
      const y = row * 32;
      g.fillStyle = bands[row % bands.length];
      g.beginPath(); g.moveTo(0, y + 32);
      for (let x = 0; x <= s; x += 32) {
        g.quadraticCurveTo(x + 16, y - 10, x + 32, y + 6);
      }
      g.lineTo(s, s); g.lineTo(0, s); g.closePath(); g.fill();
    }
  }, 10, 8);
}

// ---------- SKY DOME TEXTURE ----------
function skyDomeTex(topHex, midHex, botHex, cloudColor = null) {
  return makeCanvasTex(`sky-${topHex}-${botHex}`, 512, (g, s) => {
    const grd = g.createLinearGradient(0, 0, 0, s);
    grd.addColorStop(0, topHex);
    grd.addColorStop(0.52, midHex);
    grd.addColorStop(1, botHex);
    g.fillStyle = grd; g.fillRect(0, 0, s, s);
    if (cloudColor) {
      g.fillStyle = cloudColor;
      for (let i = 0; i < 14; i++) {
        const cx = (i * 89) % s, cy = s * 0.34 + ((i * 37) % 90);
        for (let p = -2; p <= 2; p++) {
          g.beginPath(); g.arc((cx + p * 18 + s) % s, cy + Math.abs(p) * 4, 22 - Math.abs(p) * 4, 0, Math.PI * 2); g.fill();
        }
      }
    }
  }, 1, 1);
}

// ---------- BUILD ENVIRONMENT BACKDROP PER VARIATION ----------
export function buildThemeBackdrop(variant, envGroup, lights) {
  envGroup.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose(); });
  envGroup.clear();

  if (variant === 'neon') {
    lights.hemi.color.set('#d8b4ff'); lights.hemi.groundColor.set('#1a0836'); lights.hemi.intensity = 1.25;
    lights.sun.color.set('#ff6bd6'); lights.sun.intensity = 1.9;
    lights.rim.color.set('#00f0ff'); lights.rim.intensity = 1.6;

    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(95, 24, 16),
      new THREE.MeshBasicMaterial({ map: skyDomeTex('#090318', '#240b4c', '#ff2a85'), side: THREE.BackSide })
    );
    const ocean = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 150),
      new THREE.MeshStandardMaterial({
        color: '#110626', map: neonGridOceanTex(), emissive: '#ff2a85',
        emissiveMap: neonGridOceanTex(), emissiveIntensity: 0.75, roughness: 0.2, metalness: 0.7,
      })
    );
    ocean.rotation.x = -Math.PI / 2; ocean.position.set(8, -2.5, -4);

    // Giant Synthwave Striped Sun + Cyber Spire Lighthouse
    const synthSun = new THREE.Mesh(
      new THREE.CircleGeometry(11, 32),
      new THREE.MeshBasicMaterial({ color: '#ff9e2c' })
    );
    synthSun.position.set(6, 9, -46);
    const spire = new THREE.Group();
    spire.position.set(-4, -2.5, -21);
    const obelisk = new THREE.Mesh(
      new THREE.ConeGeometry(2.6, 21, 6),
      new THREE.MeshStandardMaterial({ color: '#14162e', emissive: '#00f0ff', emissiveIntensity: 0.25, metalness: 0.8, roughness: 0.2 })
    );
    obelisk.position.y = 10.5;
    const halo1 = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.14, 8, 24), new THREE.MeshBasicMaterial({ color: '#00f0ff' }));
    halo1.position.y = 14; halo1.rotation.x = Math.PI / 2;
    const halo2 = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.14, 8, 24), new THREE.MeshBasicMaterial({ color: '#ff2e97' }));
    halo2.position.y = 17.5; halo2.rotation.x = Math.PI / 3;
    const pivot = new THREE.Group(); pivot.position.y = 18.2;
    const beam = new THREE.Mesh(
      new THREE.ConeGeometry(3.4, 30, 12, 1, true),
      new THREE.MeshBasicMaterial({ color: '#00f0ff', transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false })
    );
    beam.rotation.z = -Math.PI / 2; beam.position.x = 15; pivot.add(beam);
    spire.add(obelisk, halo1, halo2, pivot);
    envGroup.add(sky, ocean, synthSun, spire);
    return { ocean, beamPivot: pivot, fogColor: '#190836' };
  }

  if (variant === 'crafted') {
    lights.hemi.color.set('#fff9eb'); lights.hemi.groundColor.set('#c9a882'); lights.hemi.intensity = 1.6;
    lights.sun.color.set('#fff0cc'); lights.sun.intensity = 2.1;
    lights.rim.color.set('#8ae8ff'); lights.rim.intensity = 0.8;

    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(95, 24, 16),
      new THREE.MeshBasicMaterial({ map: skyDomeTex('#7ec8e3', '#bce7f5', '#fff4dc', 'rgba(255,255,255,0.88)'), side: THREE.BackSide })
    );
    const ocean = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 150),
      new THREE.MeshStandardMaterial({ map: craftedPaperSeaTex(), roughness: 0.85, metalness: 0.02 })
    );
    ocean.rotation.x = -Math.PI / 2; ocean.position.set(8, -2.5, -4);

    // Pop-up Cardboard & Button Lighthouse + Origami Paper Boats
    const tower = new THREE.Group();
    tower.position.set(-4, -2.5, -20);
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(1.7, 2.7, 16, 12),
      new THREE.MeshStandardMaterial({ map: craftedCardboardTex(2, 3), roughness: 0.88 })
    );
    body.position.y = 8;
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(2.4, 3.2, 10),
      new THREE.MeshStandardMaterial({ map: craftedFeltTex(1, 1, '#f05d5e'), roughness: 0.9 })
    );
    roof.position.y = 17.8;
    const pivot = new THREE.Group(); pivot.position.y = 15.8;
    const pinwheel = new THREE.Mesh(
      new THREE.BoxGeometry(6.5, 0.7, 0.16),
      new THREE.MeshStandardMaterial({ color: '#ffd452', roughness: 0.6 })
    );
    const pinwheel2 = pinwheel.clone(); pinwheel2.rotation.z = Math.PI / 2;
    pivot.add(pinwheel, pinwheel2);
    tower.add(body, roof, pivot);

    // Floating origami paper boats
    for (const [bx, bz, col] of [[-13, -10, '#ff8da1'], [11, -12, '#ffd452'], [22, -9, '#ffffff']]) {
      const boat = new THREE.Mesh(new THREE.OctahedronGeometry(1.1, 0), new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 }));
      boat.scale.set(1.6, 0.7, 0.7); boat.position.set(bx, -2.2, bz);
      envGroup.add(boat);
    }
    envGroup.add(sky, ocean, tower);
    return { ocean, beamPivot: pivot, fogColor: '#bce7f5' };
  }

  // Default: 'coastal' — Sunlit Miyazaki Coastal Diorama!
  lights.hemi.color.set('#fff6dc'); lights.hemi.groundColor.set('#2c6e8a'); lights.hemi.intensity = 1.55;
  lights.sun.color.set('#ffe4a8'); lights.sun.intensity = 2.35;
  lights.rim.color.set('#64ecff'); lights.rim.intensity = 1.0;

  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(95, 24, 16),
    new THREE.MeshBasicMaterial({ map: skyDomeTex('#2f86c8', '#7ac7e8', '#ffd89c', 'rgba(255,250,240,0.75)'), side: THREE.BackSide })
  );
  const ocean = new THREE.Mesh(
    new THREE.PlaneGeometry(200, 150),
    new THREE.MeshStandardMaterial({ map: coastalOceanTex(), roughness: 0.25, metalness: 0.15 })
  );
  ocean.rotation.x = -Math.PI / 2; ocean.position.set(8, -2.5, -4);

  // Classic Red-and-Cream Coastal Lighthouse + Windmill Sails + Distant Arch Islands
  const lh = new THREE.Group();
  lh.position.set(-4, -2.5, -21);
  const cliff = new THREE.Mesh(
    new THREE.DodecahedronGeometry(4.8, 1),
    new THREE.MeshStandardMaterial({ map: coastalStoneTex(2, 2), roughness: 0.85 })
  );
  cliff.scale.set(1.3, 0.75, 1.1); cliff.position.y = 1.4;
  const grassCap = new THREE.Mesh(
    new THREE.CylinderGeometry(4.6, 5.0, 0.7, 12),
    new THREE.MeshStandardMaterial({ color: '#58b85e', roughness: 0.8 })
  );
  grassCap.position.y = 2.6;
  const tower = new THREE.Mesh(
    new THREE.CylinderGeometry(1.5, 2.4, 14, 14),
    new THREE.MeshStandardMaterial({ color: '#f5ead6', roughness: 0.68 })
  );
  tower.position.y = 9.8;
  const stripe = new THREE.Mesh(
    new THREE.CylinderGeometry(1.85, 2.1, 3.4, 14),
    new THREE.MeshStandardMaterial({ color: '#d94b38', roughness: 0.6 })
  );
  stripe.position.y = 9.5;
  const lantern = new THREE.Mesh(
    new THREE.CylinderGeometry(1.3, 1.3, 2.2, 12),
    new THREE.MeshStandardMaterial({ color: '#ffe58f', emissive: '#ffaa22', emissiveIntensity: 1.7 })
  );
  lantern.position.y = 17.8;
  const dome = new THREE.Mesh(
    new THREE.ConeGeometry(1.9, 2.3, 12),
    new THREE.MeshStandardMaterial({ color: '#2b4560', roughness: 0.45, metalness: 0.4 })
  );
  dome.position.y = 19.9;
  const pivot = new THREE.Group(); pivot.position.y = 17.8;
  const beam = new THREE.Mesh(
    new THREE.ConeGeometry(3.6, 28, 14, 1, true),
    new THREE.MeshBasicMaterial({ color: '#ffe694', transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false })
  );
  beam.rotation.z = -Math.PI / 2; beam.position.x = 14; pivot.add(beam);
  lh.add(cliff, grassCap, tower, stripe, lantern, dome, pivot);

  // Scenic background sea-stacks
  for (const [ix, iz, sc] of [[15, -24, 1.2], [28, -19, 0.9], [-18, -18, 0.85]]) {
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(3.4 * sc, 1), new THREE.MeshStandardMaterial({ map: coastalStoneTex(1, 1), roughness: 0.88 }));
    rock.position.set(ix, -1.2, iz);
    const moss = new THREE.Mesh(new THREE.SphereGeometry(2.6 * sc, 10, 8), new THREE.MeshStandardMaterial({ color: '#5ec264', roughness: 0.85 }));
    moss.scale.y = 0.35; moss.position.set(ix, 1.2 * sc, iz);
    envGroup.add(rock, moss);
  }

  envGroup.add(sky, ocean, lh);
  return { ocean, beamPivot: pivot, fogColor: '#7ac7e8' };
}

// ---------- RICH SCULPTED ISLAND / PLATFORM BUILDER ----------
export function buildThemedPlatform(pl, variant) {
  const g = new THREE.Group();
  g.position.set(pl.x, pl.y, pl.z);
  const rx = Math.max(1, Math.round(pl.w / 3));
  const rz = Math.max(1, Math.round(pl.d / 3));

  if (pl.kind === 'light') {
    const col = variant === 'neon' ? '#00f0ff' : variant === 'crafted' ? '#ffe066' : '#ffd966';
    const em = variant === 'neon' ? '#00aaff' : '#ffaa22';
    const bridge = new THREE.Mesh(
      new THREE.BoxGeometry(pl.w, pl.h, pl.d),
      new THREE.MeshStandardMaterial({ color: col, emissive: em, emissiveIntensity: 0.85, roughness: 0.25, transparent: true, opacity: 0.92 })
    );
    g.add(bridge);
    return g;
  }

  if (variant === 'neon') {
    const topMat = new THREE.MeshStandardMaterial({
      map: neonHexTex(rx, rz, false), emissive: '#ffffff',
      emissiveMap: neonHexTex(rx, rz, true), emissiveIntensity: 0.65,
      roughness: 0.25, metalness: 0.75,
    });
    const body = new THREE.Mesh(new THREE.BoxGeometry(pl.w, pl.h, pl.d), topMat);
    // Tapered cyber monolith underside + glowing neon edge trim
    const under = new THREE.Mesh(
      new THREE.CylinderGeometry(Math.min(pl.w, pl.d) * 0.48, Math.min(pl.w, pl.d) * 0.18, 2.8, 6),
      new THREE.MeshStandardMaterial({ color: '#14162d', metalness: 0.8, roughness: 0.3 })
    );
    under.position.y = -pl.h / 2 - 1.35;
    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(pl.w + 0.16, 0.12, pl.d + 0.16),
      new THREE.MeshBasicMaterial({ color: pl.kind === 'stone' ? '#ff2e97' : '#00f0ff' })
    );
    trim.position.y = pl.h / 2 - 0.08;
    g.add(body, under, trim);
    return g;
  }

  if (variant === 'crafted') {
    const feltHex = pl.kind === 'stone' ? '#82b6ff' : pl.kind === 'metal' ? '#ffb86b' : '#63c77c';
    const top = new THREE.Mesh(
      new THREE.BoxGeometry(pl.w, pl.h * 0.45, pl.d),
      new THREE.MeshStandardMaterial({ map: craftedFeltTex(rx, rz, feltHex), roughness: 0.92 })
    );
    top.position.y = pl.h * 0.28;
    const card = new THREE.Mesh(
      new THREE.BoxGeometry(pl.w - 0.16, pl.h * 1.4, pl.d - 0.16),
      new THREE.MeshStandardMaterial({ map: craftedCardboardTex(rx, 1), roughness: 0.88 })
    );
    card.position.y = -pl.h * 0.55;
    g.add(top, card);
    // Cute oversized sewing buttons & yarn bushes on corners
    if (pl.w >= 6) {
      for (const sx of [-1, 1]) {
        const btn = new THREE.Mesh(
          new THREE.CylinderGeometry(0.42, 0.42, 0.12, 14),
          new THREE.MeshStandardMaterial({ color: sx > 0 ? '#ff6b8b' : '#ffd452', roughness: 0.5 })
        );
        btn.position.set(sx * (pl.w / 2 - 0.8), pl.h / 2 + 0.07, -pl.d / 2 + 0.8);
        g.add(btn);
      }
    }
    return g;
  }

  // 'coastal': Rich weathered boardwalk / mossy limestone + tapered rocky island cliff + shoreline foam + swaying palm/grass!
  const isWood = pl.kind === 'wood';
  const deckMat = new THREE.MeshStandardMaterial({
    map: isWood ? coastalWoodTex(rx, rz) : coastalStoneTex(rx, rz),
    bumpMap: isWood ? coastalWoodTex(rx, rz) : coastalStoneTex(rx, rz),
    bumpScale: 0.04,
    roughness: 0.72,
  });
  const body = new THREE.Mesh(new THREE.BoxGeometry(pl.w, pl.h, pl.d), deckMat);
  g.add(body);

  // Sculpted rocky island cliff base + shoreline whitewater foam ring
  const cliffR = Math.min(pl.w, pl.d) * 0.54;
  const cliff = new THREE.Mesh(
    new THREE.CylinderGeometry(cliffR * 1.05, cliffR * 0.65, 2.4, 9),
    new THREE.MeshStandardMaterial({ map: coastalStoneTex(2, 1), roughness: 0.88 })
  );
  cliff.scale.set(pl.w / (cliffR * 2), 1, pl.d / (cliffR * 2));
  cliff.position.y = -pl.h / 2 - 1.15;
  g.add(cliff);

  if (pl.y < 1.0) {
    const foam = new THREE.Mesh(
      new THREE.RingGeometry(cliffR * 0.92, cliffR * 1.18, 18),
      new THREE.MeshBasicMaterial({ color: '#e6fcff', transparent: true, opacity: 0.55, side: THREE.DoubleSide })
    );
    foam.rotation.x = -Math.PI / 2;
    foam.scale.set(pl.w / (cliffR * 2), pl.d / (cliffR * 2), 1);
    foam.position.y = -1.95 - pl.y;
    g.add(foam);
  }

  // Lush mossy grass edge tufts, brass bollards & miniature coastal palm on larger islands
  if (pl.w >= 6) {
    const grassStrip = new THREE.Mesh(
      new THREE.BoxGeometry(pl.w - 0.3, 0.18, 0.65),
      new THREE.MeshStandardMaterial({ color: '#52b858', roughness: 0.82 })
    );
    grassStrip.position.set(0, pl.h / 2 + 0.08, -pl.d / 2 + 0.38);
    g.add(grassStrip);

    // Cute curved coastal palm tree at back-left corner
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.2, 2.1, 7),
      new THREE.MeshStandardMaterial({ color: '#8c5a32', roughness: 0.85 })
    );
    const px = -pl.w / 2 + 0.85, pz = -pl.d / 2 + 0.75;
    trunk.position.set(px, pl.h / 2 + 1.0, pz);
    trunk.rotation.z = -0.14;
    g.add(trunk);
    for (let f = 0; f < 5; f++) {
      const frond = new THREE.Mesh(
        new THREE.ConeGeometry(0.32, 1.25, 5),
        new THREE.MeshStandardMaterial({ color: '#44b856', roughness: 0.7 })
      );
      const ang = (f / 5) * Math.PI * 2;
      frond.position.set(px + 0.15 + Math.cos(ang) * 0.45, pl.h / 2 + 2.05, pz + Math.sin(ang) * 0.45);
      frond.rotation.z = -Math.cos(ang) * 1.1;
      frond.rotation.x = Math.sin(ang) * 1.1;
      g.add(frond);
    }
  }
  return g;
}

// ---------- RIDEABLE 3D CLOCKWORK GEAR BUILDER ----------
export function buildThemedGear(gear, variant) {
  const g = new THREE.Group();
  g.position.set(gear.x, gear.y, gear.z);
  const col = variant === 'neon' ? '#1c2042' : variant === 'crafted' ? '#f5b841' : '#d69e3a';
  const toothCol = variant === 'neon' ? '#00f0ff' : variant === 'crafted' ? '#ff6b8b' : '#b87d24';
  const mat = new THREE.MeshStandardMaterial({ color: col, metalness: variant === 'crafted' ? 0.1 : 0.72, roughness: 0.35 });
  const tMat = new THREE.MeshStandardMaterial({
    color: toothCol, emissive: variant === 'neon' ? '#00c8ff' : '#000000',
    emissiveIntensity: variant === 'neon' ? 0.7 : 0, metalness: 0.6, roughness: 0.35,
  });

  const rim = new THREE.Mesh(new THREE.CylinderGeometry(gear.r, gear.r, 0.36, 20), mat);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(gear.r * 0.38, gear.r * 0.38, 0.46, 12), tMat);
  g.add(rim, hub);
  const teeth = 10;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.48), tMat);
    tooth.position.set(Math.cos(a) * (gear.r + 0.16), 0, Math.sin(a) * (gear.r + 0.16));
    tooth.rotation.y = -a;
    g.add(tooth);
  }
  return g;
}

// ---------- 3 DISTINCT ENEMY SCULPTS ----------
export function buildThemedEnemy(enemy, variant) {
  const g = new THREE.Group();
  if (variant === 'neon') {
    // Sleek Hovering Volt-Sentry Drone with Polarity Shield Ring!
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.46, 14, 10),
      new THREE.MeshStandardMaterial({ color: '#181a36', metalness: 0.85, roughness: 0.2 })
    );
    core.position.y = 0.58;
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 10, 8),
      new THREE.MeshBasicMaterial({ color: '#ff2e97' })
    );
    eye.position.set(0.36, 0.6, 0);
    const shieldCol = enemy.shield === 'tide' ? '#00f0ff' : '#ffd452';
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.06, 8, 20),
      new THREE.MeshBasicMaterial({ color: shieldCol })
    );
    ring.position.y = 0.58; ring.rotation.x = Math.PI / 2.4;
    g.add(core, eye, ring);
    g.userData.spinPart = ring;
    return g;
  }

  if (variant === 'crafted') {
    // Wind-Up Tin Snap-Bug with giant spinning brass Wind-Up Key on its back!
    const shell = new THREE.Mesh(
      new THREE.SphereGeometry(0.52, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62),
      new THREE.MeshStandardMaterial({ color: '#f04e5e', roughness: 0.35, metalness: 0.25 })
    );
    shell.position.y = 0.18;
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 10, 8),
      new THREE.MeshStandardMaterial({ color: '#2b2d38', roughness: 0.5 })
    );
    head.position.set(0.42, 0.34, 0);
    const keyGroup = new THREE.Group();
    keyGroup.position.set(-0.1, 0.72, 0);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.35, 8), new THREE.MeshStandardMaterial({ color: '#ffd452', metalness: 0.7, roughness: 0.25 }));
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.045, 8, 14), stem.material);
    bow.position.y = 0.22;
    keyGroup.add(stem, bow);
    g.add(shell, head, keyGroup);
    g.userData.spinPart = keyGroup;
    return g;
  }

  // 'coastal': Brass Clockwork Hermit-Crab with copper shell, claws & spinning gear!
  const shell = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.52, 1),
    new THREE.MeshStandardMaterial({ color: '#d96b38', roughness: 0.42, metalness: 0.35 })
  );
  shell.scale.set(1.1, 0.85, 0.95);
  shell.position.y = 0.45;
  const clawMat = new THREE.MeshStandardMaterial({ color: '#f2a93b', metalness: 0.65, roughness: 0.3 });
  for (const sz of [-0.38, 0.38]) {
    const claw = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 0.22), clawMat);
    claw.position.set(0.48, 0.34, sz);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff8d6' }));
    eye.position.set(0.42, 0.68, sz * 0.55);
    g.add(claw, eye);
  }
  const gearBack = new THREE.Mesh(
    new THREE.TorusGeometry(0.24, 0.06, 6, 10),
    clawMat
  );
  gearBack.position.set(-0.32, 0.65, 0);
  gearBack.rotation.y = Math.PI / 2;
  g.add(shell, gearBack);
  g.userData.spinPart = gearBack;
  return g;
}
