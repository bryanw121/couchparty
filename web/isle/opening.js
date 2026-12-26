// How a round opens: two lights leave the dark lighthouse, race down through the town and land as Lumen and Tide,
// while one unbroken shot follows them and settles into the camera people play with. Only the picture is staged: the room's
// heroes are already standing there and can move, and doing so hurries the lights along.
import * as THREE from 'three';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const LAMP = V(29, 18.6, -46), LEAVE = 1.5, LAND = 5.7, END = 8.6;
const ease = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
const way = new THREE.CatmullRomCurve3([LAMP, V(25, 19.5, -37), V(13, 15.5, -27), V(-3, 13, -21), V(-8, 9.5, -9), V(-2.5, 7, 1)], false, 'centripetal');
const shot = new THREE.CatmullRomCurve3([V(19, 20.5, -27), V(16, 19.5, -18), V(8, 17.5, 0), V(2.5, 11, 13), V(2.6, 3.3, 17)], false, 'centripetal');

export function createOpening(fx) {
  let t = END, sparked = false; const pos = [V(), V()], was = [V(), V()], landed = [true, true], mid = V(), at = V();
  // where light `i` is: circling the lantern, then winding round its partner down to where its hero really stands
  function place(i, p, out) {
    const late = i * 0.22, go = ease(LEAVE + late, LAND + late, t), turn = t * 3.4 + i * Math.PI, loose = Math.min(1, t / 0.8) * (go < 0.5 ? 1 : 1 - ease(0.5, 0.92, go));
    way.getPointAt(Math.min(1, go / 0.86), out); const drop = ease(0.7, 1, go);
    out.lerp(at.set(p.x, p.y + Math.sin(drop * Math.PI) * 1.2, p.z), drop);
    out.x += Math.cos(turn) * 1.7 * loose; out.z += Math.sin(turn) * 1.7 * loose; out.y += Math.sin(turn * 0.7) * 0.6 * loose;
    return go >= 1;
  }
  return {
    get on() { return t < END; }, get hud() { return t >= END - 1.4; },
    start() { t = 0; sparked = false; landed.fill(false); was.forEach((q) => q.copy(LAMP)); }, stop() { t = END; landed.fill(true); },
    // Moves the lights and dresses the heroes as them; call the returned function to give the heroes back.
    stage(players, dt, hurry, say, onLand) {
      if (t >= END) return null; t += dt * (hurry ? 4 : 1);
      if (!sparked && t > 0.35) { sparked = true; for (const c of [{ ...fx.spark }, { r: 0.3, gr: 1.4, b: 1.9, a: 0 }]) fx.burst(LAMP.x, LAMP.y, LAMP.z, 40, 5, { ...c, g: 2, life: 1.3, size: 0.2 }); say('mote'); }
      const kept = players.map((p) => ({ x: p.x, y: p.y, z: p.z, vx: p.vx, vy: p.vy, vz: p.vz, orb: p.orb, grounded: p.grounded, facing: p.facing }));
      players.forEach((p, i) => {
        if (landed[i]) return; const down = place(i, p, pos[i]);
        if (down) { landed[i] = true; onLand(i); for (const n of [1, 2]) fx.burst(p.x, p.y + 0.3 * n, p.z, 34, 3 * n, i ? { ...fx.water, life: 0.9, size: 0.12, g: 5 } : { ...fx.spark, life: 1, size: 0.1, g: 3 }); return; }
        const s = 1 / Math.max(dt, 1e-3), q = pos[i], o = was[i];
        const n = Math.min(24, Math.ceil(o.distanceTo(q) / 0.2) + 1); // a solid ribbon however fast it flies
        for (let k = 0; k < n; k++) { const e = k / n; fx.spawn(o.x + (q.x - o.x) * e, o.y + 0.95 + (q.y - o.y) * e, o.z + (q.z - o.z) * e, 0, 0, 0, { ...(i ? { r: 0.3, gr: 1.4, b: 1.9, a: 0 } : fx.spark), g: 0, life: 1.1, size: 0.42, grow: -0.3 }); }
        Object.assign(p, { x: q.x, y: q.y, z: q.z, vx: (q.x - o.x) * s, vy: Math.max(-14, (q.y - o.y) * s), vz: (q.z - o.z) * s, orb: p.orb || { lift: false }, grounded: false }); o.copy(q);
      });
      if (LEAVE - dt < t && t - dt * (hurry ? 4 : 1) < LEAVE) say('whoosh');
      return () => players.forEach((p, i) => Object.assign(p, kept[i]));
    },
    // Bends the playing camera (eye, look) toward the staged shot, less and less until it is the playing camera.
    frame(eye, look, players, portrait) {
      const w = 1 - ease(LAND + 0.5, END, t); if (w <= 0) return;
      mid.copy(LAMP); players.forEach((p, i) => { at.copy(landed[i] ? p : pos[i]); at.y += 1; if (i) mid.lerp(at, 0.5); else mid.copy(at); }); mid.lerp(LAMP, 1 - ease(LEAVE, LEAVE + 1.4, t));
      const c = shot.getPointAt(ease(0.4, LAND - 0.35, t)); if (portrait > 1) c.z += 8;
      look.lerp(mid, w); eye.lerp(c, w);
    },
  };
}
