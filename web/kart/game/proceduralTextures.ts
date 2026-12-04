import * as THREE from 'three';

/**
 * Procedural Canvas Texture Generator for Three.js
 * Generates high-quality pixel-crisp textures entirely in code.
 */

export function createCheckeredTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  const rows = 4;
  const cols = 16;
  const cellW = canvas.width / cols;
  const cellH = canvas.height / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      ctx.fillStyle = (r + c) % 2 === 0 ? '#ffffff' : '#18181b';
      ctx.fillRect(c * cellW, r * cellH, cellW, cellH);
    }
  }

  // Border accents
  ctx.fillStyle = '#eab308';
  ctx.fillRect(0, 0, canvas.width, 6);
  ctx.fillRect(0, canvas.height - 6, canvas.width, 6);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

export function createRoadTexture(course='meadow'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Richer biome-tuned asphalt base
  ctx.fillStyle = course==='frosty'?'#4a627d':course==='neon'?'#1b223d':course==='sunset'?'#5c5360':'#495260';
  ctx.fillRect(0, 0, 512, 512);

  // Darker tire-wear racing lines down both lanes for grounded speed cues
  const laneGrad = (cx: number) => {
    const g = ctx.createLinearGradient(cx - 75, 0, cx + 75, 0);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(0.5, course === 'neon' ? 'rgba(60,210,255,0.08)' : 'rgba(15,20,30,0.16)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(cx - 75, 0, 150, 512);
  };
  laneGrad(135);
  laneGrad(377);

  // Subtle aggregate asphalt grain
  for (let i = 0; i < 8500; i++) {
    const x = (i*97.23)%512;
    const y = (i*61.71)%512;
    ctx.fillStyle = i%3===0?'rgba(255,255,255,.055)':'rgba(0,0,0,.06)';
    ctx.fillRect(x, y, i%5===0?2:1, 1);
  }

  // Crisp dashed center line
  ctx.fillStyle = course==='neon'?'#5ef2ff':'#f8fafc';
  const dashCount = 2;
  const dashH = 512 / dashCount;
  for (let i = 0; i < dashCount; i++) {
    ctx.fillRect(256 - 4, i * dashH + 42, 8, dashH - 84);
  }

  // Solid outer shoulder lines with biome-specific edge detailing
  ctx.fillStyle = course==='neon'?'#ff52d9':course==='sunset'?'#ffdf9e':'#f5ecd8';
  ctx.fillRect(10, 0, 7, 512);
  ctx.fillRect(512 - 17, 0, 7, 512);

  // Biome road-edge accents: snow frost on frosty, wind-blown sand on sunset, glowing cyber-grid on neon
  if (course === 'frosty') {
    for (const side of [0, 512 - 28]) {
      const fg = ctx.createLinearGradient(side, 0, side + 28, 0);
      fg.addColorStop(side === 0 ? 0 : 1, 'rgba(236,246,255,0.45)');
      fg.addColorStop(side === 0 ? 1 : 0, 'rgba(236,246,255,0)');
      ctx.fillStyle = fg;
      ctx.fillRect(side, 0, 28, 512);
    }
  } else if (course === 'sunset') {
    for (const side of [0, 512 - 24]) {
      const sg = ctx.createLinearGradient(side, 0, side + 24, 0);
      sg.addColorStop(side === 0 ? 0 : 1, 'rgba(240,205,134,0.35)');
      sg.addColorStop(side === 0 ? 1 : 0, 'rgba(240,205,134,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(side, 0, 24, 512);
    }
  } else if (course === 'neon') {
    ctx.fillStyle = 'rgba(0,240,255,0.16)';
    for (let y = 0; y < 512; y += 64) ctx.fillRect(24, y, 464, 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace=THREE.SRGBColorSpace;
  return texture;
}

export function createCurbTexture(a = '#dc2626', b = '#ffffff'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const segments = 8;
  const segH = canvas.height / segments;

  for (let i = 0; i < segments; i++) {
    ctx.fillStyle = i % 2 === 0 ? a : b;
    ctx.fillRect(0, i * segH, canvas.width, segH);
    // Crisp beveled block highlight & shadow seam
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(0, i * segH, canvas.width, 3);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(0, (i + 1) * segH - 3, canvas.width, 3);
  }
  // Outer bevel shading along curb width
  const bevel = ctx.createLinearGradient(0, 0, canvas.width, 0);
  bevel.addColorStop(0, 'rgba(0,0,0,0.22)');
  bevel.addColorStop(0.18, 'rgba(255,255,255,0.12)');
  bevel.addColorStop(0.82, 'rgba(255,255,255,0.08)');
  bevel.addColorStop(1, 'rgba(0,0,0,0.26)');
  ctx.fillStyle = bevel;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace=THREE.SRGBColorSpace;
  return texture;
}

export function createTerrainTexture(course:string):THREE.CanvasTexture {
  const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const g=canvas.getContext('2d')!;
  g.fillStyle='#ffffff';g.fillRect(0,0,256,256);
  if(course==='neon'){
    // Subtle cyber-grid pattern on the midnight city floor
    g.strokeStyle='rgba(90,190,255,0.16)';g.lineWidth=2;
    for(let k=0;k<256;k+=32){g.beginPath();g.moveTo(k,0);g.lineTo(k,256);g.stroke();g.beginPath();g.moveTo(0,k);g.lineTo(256,k);g.stroke();}
  } else {
    for(let i=0;i<2200;i++){
      const x=(i*43.73)%256,y=(i*91.19)%256;
      g.fillStyle=i%3===0?'rgba(255,255,255,.11)':i%3===1?'rgba(35,68,48,.085)':'rgba(25,45,35,.05)';
      g.fillRect(x,y,course==='sunset'?16:course==='frosty'?9:3,course==='sunset'?2:course==='frosty'?3:5);
    }
  }
  const t=new THREE.CanvasTexture(canvas);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(course==='neon'?48:64,course==='neon'?48:64);t.colorSpace=THREE.SRGBColorSpace;return t;
}

export function createSponsorBannerTexture(text: string, bgColor: string, textColor: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 512, 128);

  // Border & Chevron accents
  ctx.fillStyle = textColor;
  ctx.fillRect(0, 0, 512, 8);
  ctx.fillRect(0, 120, 512, 8);

  ctx.font = 'bold 44px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = textColor;
  ctx.fillText(text, 256, 64);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

export function createTireTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Dark rubber
  ctx.fillStyle = '#18181b';
  ctx.fillRect(0, 0, 256, 256);

  // Wheel rim
  ctx.beginPath();
  ctx.arc(128, 128, 90, 0, Math.PI * 2);
  ctx.fillStyle = '#3f3f46';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(128, 128, 70, 0, Math.PI * 2);
  ctx.fillStyle = '#e4e4e7';
  ctx.fill();

  // 5-spoke design
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 14;
  for (let i = 0; i < 5; i++) {
    const angle = (i * Math.PI * 2) / 5;
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.lineTo(128 + Math.cos(angle) * 70, 128 + Math.sin(angle) * 70);
    ctx.stroke();
  }

  // Center hub
  ctx.beginPath();
  ctx.arc(128, 128, 22, 0, Math.PI * 2);
  ctx.fillStyle = '#eab308';
  ctx.fill();

  return new THREE.CanvasTexture(canvas);
}

export function createNumberDecal(number: number, color: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  // White circle backdrop
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(64, 64, 56, 0, Math.PI * 2);
  ctx.fill();

  ctx.lineWidth = 6;
  ctx.strokeStyle = color;
  ctx.stroke();

  ctx.fillStyle = '#09090b';
  ctx.font = '900 64px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(number), 64, 68);

  return new THREE.CanvasTexture(canvas);
}
