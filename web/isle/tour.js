// Plays the leading hero along a full route across the isle. Used for the menu backdrop, clips and tests;
// the other hero is the ordinary computer partner.
const LUMEN_ROUTE = [
  { go: [[5, 6], [10, -4]] }, { geyser: [10, -6.4], land: [10, -11] }, { go: [[7, -15]] }, { geyser: [7, -20.2], land: [7, -24.6] }, { station: 'lampB' }, { go: [[12, -23.4]] }, { zip: 0 },
  { go: [[-3.8, 9.6]] }, { raft: [10, 17.6], off: [10, 22] }, { station: 'lampA' }, { go: [[10.3, 25.6], [9.8, 22.4], [10, 20.6]] }, { raft: [26, 11.6], off: [26, 7] },
  { go: [[30.4, 0], [31, -3]] }, { lift: true }, { station: 'lampC' }, { go: [[30.5, -17], [30.5, -27], [27, -31]] }, { station: 'ring' },
];
export function createTour(role, route = LUMEN_ROUTE) {
  let i = 0, k = 0, phase = 0, t = 0; const T = role === 'patch';
  const next = () => { i++; k = phase = t = 0; };
  const drive = (s) => {
    const p = s.players[T ? 1 : 0], o = s.players[T ? 0 : 1], l = s.level, st = route[i], out = { x: 0, z: 0, jump: false, power: false, dash: false, alt: false }; t += 1 / 60;
    if (!st || s.phase !== 'playing') return out;
    const D = (x, z) => Math.hypot(p.x - x, p.z - z), to = (x, z, r = 0.4) => { const d = D(x, z); if (d < r) return true; const m = Math.min(1, d / 0.9) / d; out.x = (x - p.x) * m; out.z = (z - p.z) * m; return false; };
    const face = (q, m = 0.2) => { const a = Math.atan2(q.z - p.z, q.x - p.x); out.x = Math.cos(a) * m; out.z = Math.sin(a) * m; }, tap = () => { out.power = !p.prev.power && p.powerCd <= 0; }, press = () => { out.jump = !p.prev.jump; };
    const lens = (id) => l.lenses.find((q) => q.id === id), raft = l.platforms.find((q) => q.id === 'raft');
    if (p.swim && !st.raft) { press(); }
    if (st.go) { if (to(...st.go[k], 0.6)) { if (++k >= st.go.length) next(); } }
    else if (st.zip !== undefined) { const z = l.zips[st.zip]; if (phase === 0) { if (p.zip) phase = 1; else if (to(z.a[0], z.a[2], 0.6)) press(); } else if (!p.zip && p.grounded) next(); }
    else if (st.geyser) {
      const [x, z] = st.geyser, pool = l.pools.find((q) => Math.hypot(q.x - x, q.z - z) < 2), up = p.y > (st.y ?? 0) + 0.8 && l.geysers.length;
      if (phase === 0) { if (l.geysers.some((g) => Math.hypot(g.x - p.x, g.z - p.z) < 1.8)) { phase = 1; k = p.y; } else if (to(x, z, p.powerHold > 0 ? 1.2 : 0.8) && p.grounded) { if (T) { if (!pool) tap(); } else if (pool && Math.hypot(o.x - x, o.z - z) < 1.6) { out.x = 0.2; out.power = true; } } }
      else { if (p.y > k + 4.7) to(...st.land, 0.4); if (p.grounded && t > 0.5 && p.y > k + 2) next(); else if (p.grounded && !l.geysers.length) phase = 0; } void up;
    } else if (st.station) {
      const sp = l.stations.find((q) => q.lens === st.station), ring = st.station === 'ring', q = ring ? l.lenses.filter((n) => n.orbit !== undefined && !n.lit).sort((a, b) => b.charge - a.charge)[0] : lens(st.station);
      if (!q || q.lit) { next(); return out; } const m = l.mirrors.find((n) => n.id === sp.to);
      if (T) { if (m && m.step % 4 !== m.want % 4) { if (D(m.x, m.z) < m.reach - 0.4) tap(); else to(m.x, m.z, m.reach - 0.8); } else if (p.powerHold > 0 ? D(...sp.tide) < 1.2 : to(...sp.tide)) { face(m || q); out.power = true; } }
      else if (p.powerHold > 0 ? D(...sp.lumen) < 1.6 : to(...sp.lumen)) { if (o.prism) { face(o); out.power = true; } }
    } else if (st.lift) {
      const b = lens('brake');
      if (!T) { if (p.y < 7.5) to(31, -6.5, 0.4); else if (b.lit) next(); else if (p.powerHold > 0 || to(32, -10, 0.5)) { face(b); out.power = true; } }
      else if (!b.lit) { if (D(l.wheel.x, l.wheel.z) < 3.9) { if (l.wheel.spin < 0.7) tap(); } else to(l.wheel.x + 1.6, l.wheel.z + 2.6, 0.3); }
      else if (p.y < 0.5) { if (l.lift.y < 0.4) to(31, -6.5, 0.4); else to(31, -3.6, 0.4); } else if (p.y > 7.8) { if (to(31, -11, 0.5)) next(); }
    } else if (st.raft) {
      if (phase === 0) { if (p.onRaft) { phase = 1; t = 0; } else if (D(raft.x, raft.z) < 3.6) to(raft.x, raft.z, 0.2); }
      else if (phase === 1) { const d = Math.hypot(raft.x - st.raft[0], raft.z - st.raft[1]); if (o.onRaft && t > 0.5) { if (d < 1.5) { phase = 2; t = 0; } else { const c = { x: p.x + st.raft[0] - raft.x, z: p.z + st.raft[1] - raft.z }; face(c, T ? 0.3 : 0.6); if (T) tap(); } } }
      else if (phase === 2) { to(...st.off, 0.3); if (t < 0.3 && p.onRaft) { if (t > 0.1) press(); } if (p.grounded && !p.onRaft) { next(); } else if (p.onRaft && t > 0.6) t = 0; else if (p.swim) press(); }
    }
    return out;
  };
  drive.at = () => i; drive.done = () => i >= route.length; return drive;
}
