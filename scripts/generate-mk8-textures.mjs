// Generates Mario Kart 8-style painted cloud skyboxes, alpha-cutout foliage leaf cards,
// and crisp trackside signage (chevron turn signs & sponsor boards) into public/textures/.
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';

fs.mkdirSync('public/textures', { recursive: true });

function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
}

// 1. Alpha-cutout painted leaf cluster card (512x512 PNG) for stylized MK8 trees
{
  const c = createCanvas(512, 512), g = c.getContext('2d');
  const rnd = seeded(101);
  // Paint 42 overlapping stylized pointed leaves radiating from center
  for (let layer = 0; layer < 3; layer++) {
    const count = layer === 0 ? 18 : layer === 1 ? 15 : 10;
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + rnd() * 0.45;
      const dist = (layer === 0 ? 115 : layer === 1 ? 75 : 35) + rnd() * 48;
      const lx = 256 + Math.cos(ang) * dist;
      const ly = 256 + Math.sin(ang) * dist;
      const rx = 56 + rnd() * 26;
      const ry = 32 + rnd() * 14;
      g.save();
      g.translate(lx, ly);
      g.rotate(ang + (rnd() - 0.5) * 0.5);
      // Leaf gradient: warm yellow-green tip -> vibrant emerald -> cool deep shadow base
      const grad = g.createLinearGradient(-rx, 0, rx, 0);
      if (layer === 0) {
        grad.addColorStop(0, '#165b2b');
        grad.addColorStop(0.55, '#258a3c');
        grad.addColorStop(1, '#3eb54a');
      } else if (layer === 1) {
        grad.addColorStop(0, '#1f7a36');
        grad.addColorStop(0.5, '#3eb848');
        grad.addColorStop(1, '#7ae04e');
      } else {
        grad.addColorStop(0, '#36a844');
        grad.addColorStop(0.5, '#72db48');
        grad.addColorStop(1, '#b6f25c');
      }
      g.fillStyle = grad;
      g.beginPath();
      g.moveTo(-rx, 0);
      g.quadraticCurveTo(0, -ry * 1.25, rx, 0);
      g.quadraticCurveTo(0, ry * 1.25, -rx, 0);
      g.closePath();
      g.fill();
      // Subtle center leaf vein highlight
      g.strokeStyle = 'rgba(255,255,210,0.22)';
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(-rx * 0.7, 0);
      g.lineTo(rx * 0.75, 0);
      g.stroke();
      g.restore();
    }
  }
  fs.writeFileSync('public/textures/leaf_cluster.png', c.toBuffer('image/png'));
  console.log('Generated leaf_cluster.png');
}

// 2. Equirectangular painted cloud-bank skyboxes (1024x512 JPG) for all 4 courses
function makeSkybox(name, top, mid, hor, cloudTop, cloudBot, stars = false) {
  const W = 1024, H = 512;
  const c = createCanvas(W, H), g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, top);
  grad.addColorStop(0.32, mid);
  grad.addColorStop(0.5, hor);
  grad.addColorStop(1, hor);
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);

  const rnd = seeded(name.length * 997);
  if (stars) {
    // Soft violet nebula bands + crisp stars
    for (let i = 0; i < 6; i++) {
      const nx = rnd() * W, ny = 40 + rnd() * 170, nr = 90 + rnd() * 110;
      const ng = g.createRadialGradient(nx, ny, 8, nx, ny, nr);
      ng.addColorStop(0, i % 2 ? 'rgba(255,90,220,0.22)' : 'rgba(60,210,255,0.18)');
      ng.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = ng; g.fillRect(0, 0, W, H / 2);
    }
    for (let i = 0; i < 450; i++) {
      const sx = rnd() * W, sy = rnd() * (H * 0.48), sr = 0.6 + rnd() * 1.8;
      g.fillStyle = `rgba(240,248,255,${0.35 + rnd() * 0.65})`;
      g.beginPath(); g.arc(sx, sy, sr, 0, Math.PI * 2); g.fill();
    }
  } else {
    // Sun glow near horizon
    const sx = W * 0.28, sy = name === 'sunset' ? H * 0.42 : H * 0.28;
    const sg = g.createRadialGradient(sx, sy, 10, sx, sy, 220);
    sg.addColorStop(0, name === 'sunset' ? 'rgba(255,240,180,0.95)' : 'rgba(255,252,230,0.8)');
    sg.addColorStop(0.35, name === 'sunset' ? 'rgba(255,170,95,0.45)' : 'rgba(255,245,205,0.25)');
    sg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = sg; g.fillRect(0, 0, W, H);

    // Layered painted fluffy cumulus cloud banks wrapping seamlessly horizontally
    for (let bank = 0; bank < 18; bank++) {
      const cx = (bank / 18) * W + (rnd() - 0.5) * 45;
      const cy = H * (0.28 + rnd() * 0.16);
      const puffs = 5 + Math.floor(rnd() * 5);
      for (const wrap of [0, -W, W]) {
        for (let p = 0; p < puffs; p++) {
          const px = cx + wrap + (p - puffs / 2) * (18 + rnd() * 14);
          const py = cy + (rnd() - 0.5) * 18 - Math.sin((p / Math.max(1, puffs - 1)) * Math.PI) * 20;
          const r = 22 + rnd() * 28;
          const cg = g.createLinearGradient(px, py - r, px, py + r);
          cg.addColorStop(0, cloudTop);
          cg.addColorStop(0.7, cloudTop);
          cg.addColorStop(1, cloudBot);
          g.fillStyle = cg;
          g.beginPath();
          g.ellipse(px, py, r * 1.35, r * 0.85, 0, 0, Math.PI * 2);
          g.fill();
        }
      }
    }
  }
  fs.writeFileSync(`public/textures/sky_${name}.jpg`, c.toBuffer('image/jpeg', 90));
  console.log(`Generated sky_${name}.jpg`);
}

makeSkybox('meadow', '#166ee6', '#56b8ff', '#e4f6ff', 'rgba(255,255,255,0.95)', 'rgba(186,220,248,0.82)');
makeSkybox('sunset', '#36278a', '#e86f60', '#ffd89c', 'rgba(255,235,198,0.95)', 'rgba(218,128,122,0.8)');
makeSkybox('frosty', '#3d82d6', '#9fd2fa', '#f2faff', 'rgba(255,255,255,0.95)', 'rgba(202,226,245,0.85)');
makeSkybox('neon',   '#05051a', '#1b144f', '#52228c', '', '', true);

// 3. Reflective corner chevron turn sign (256x256 PNG)
{
  const c = createCanvas(256, 256), g = c.getContext('2d');
  g.fillStyle = '#181e2c'; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = '#ffcf26'; g.lineWidth = 14; g.strokeRect(10, 10, 236, 236);
  g.fillStyle = '#ffd426';
  for (const ox of [44, 132]) {
    g.beginPath();
    g.moveTo(ox, 42); g.lineTo(ox + 54, 42); g.lineTo(ox + 102, 128);
    g.lineTo(ox + 54, 214); g.lineTo(ox, 214); g.lineTo(ox + 48, 128);
    g.closePath(); g.fill();
  }
  fs.writeFileSync('public/textures/sign_chevron.png', c.toBuffer('image/png'));
  console.log('Generated sign_chevron.png');
}

// 4. Vibrant Mario Kart-style trackside sponsor board (512x128 JPG)
{
  const c = createCanvas(512, 128), g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0, '#e02430'); grad.addColorStop(0.5, '#ff5938'); grad.addColorStop(1, '#e02430');
  g.fillStyle = grad; g.fillRect(0, 0, 512, 128);
  // Checkered top/bottom racing stripes
  for (let i = 0; i < 32; i++) {
    g.fillStyle = i % 2 ? '#ffffff' : '#181e2c';
    g.fillRect(i * 16, 0, 16, 14);
    g.fillRect(i * 16, 114, 16, 14);
  }
  g.fillStyle = '#ffffff'; g.font = 'bold 46px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('★ TURBO GRAND PRIX ★', 256, 66);
  fs.writeFileSync('public/textures/sign_sponsor.jpg', c.toBuffer('image/jpeg', 90));
  console.log('Generated sign_sponsor.jpg');
}

// 5. Rich stylized Mario Kart 8 lush grass texture (512x512 JPG) with layered blades, clover patches & tiny wildflowers
{
  const W = 512, H = 512;
  const c = createCanvas(W, H), g = c.getContext('2d');
  const rnd = seeded(777);
  g.fillStyle = '#3ea83b';
  g.fillRect(0, 0, W, H);

  // Soft dappled sunlit & shaded grass patches (wrapped seamlessly)
  for (let i = 0; i < 65; i++) {
    const x = rnd() * W, y = rnd() * H, r = 36 + rnd() * 68;
    const col = i % 3 === 0 ? 'rgba(138,224,68,0.28)' : i % 3 === 1 ? 'rgba(32,126,46,0.26)' : 'rgba(98,196,62,0.24)';
    for (const dx of [0, -W, W]) for (const dy of [0, -H, H]) {
      const gr = g.createRadialGradient(x + dx, y + dy, 4, x + dx, y + dy, r);
      gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x + dx, y + dy, r, 0, Math.PI * 2); g.fill();
    }
  }

  // Crisp stylized grass blade strokes
  for (let i = 0; i < 2400; i++) {
    const x = rnd() * W, y = rnd() * H, len = 6 + rnd() * 11, tilt = (rnd() - 0.5) * 6;
    g.strokeStyle = i % 4 === 0 ? 'rgba(182,245,94,0.62)' : i % 4 === 1 ? 'rgba(26,108,38,0.55)' : 'rgba(84,186,58,0.55)';
    g.lineWidth = 1.2 + rnd() * 1.1;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + tilt, y - len); g.stroke();
  }

  // Clover clusters & tiny meadow wildflowers (daisy white, buttercup gold, soft pink)
  for (let i = 0; i < 42; i++) {
    const cx = rnd() * W, cy = rnd() * H;
    const fcol = i % 3 === 0 ? '#fff9d6' : i % 3 === 1 ? '#ffd644' : '#ff9bc4';
    for (let k = 0; k < 3; k++) {
      const fx = cx + (rnd() - 0.5) * 16, fy = cy + (rnd() - 0.5) * 16;
      g.fillStyle = fcol;
      g.beginPath(); g.arc(fx, fy, 2.2 + rnd() * 1.4, 0, Math.PI * 2); g.fill();
    }
  }
  fs.writeFileSync('public/textures/grass_lush_color.jpg', c.toBuffer('image/jpeg', 90));
  console.log('Generated upgraded grass_lush_color.jpg');
}
