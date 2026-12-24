// The phone's map for Lantern Isle: a button in the top bar, and the whole isle with every lit place as a button.
// Tapping one asks the room to fly both heroes there.
import { PLACES } from '../src/games/isle-places.js';
import { LAND } from '../src/games/isle-land-size.js';
import { ICON, TINT } from './isle/icons.js';

const HOME = 'M12 3l10 9h-3v9h-5v-6h-4v6H5v-9H2z';
const svg = (path, line) => `<svg viewBox="0 0 24 24" aria-hidden="true" ${line ? `fill="none" stroke="currentColor" stroke-width="${line}" stroke-linecap="round" stroke-linejoin="round"` : 'fill="currentColor"'}><path d="${path}"/></svg>`;
const put = (el, x, z) => { el.style.left = `${((x - LAND.x0) / (LAND.x1 - LAND.x0)) * 100}%`; el.style.top = `${((z - LAND.z0) / (LAND.z1 - LAND.z0)) * 100}%`; };
const make = (tag, name, label) => { const el = document.createElement(tag); if (name) el.className = name; if (label) { el.type = 'button'; el.setAttribute('aria-label', label); } return el; };

export function createChart({ after, src, travel, toggled }) {
  const button = make('button', 'map-button', 'Map'); button.hidden = true; button.innerHTML = svg('M3 6l6-2.5 6 2.5 6-2.5V18l-6 2.5L9 18l-6 2.5zM9 3.5V18M15 6v14.5', 2.2); after.after(button);
  const view = make('div', 'isle-map'); view.hidden = true;
  const sheet = make('div', 'isle-sheet'), shut = make('button', 'isle-shut', 'Close map'); shut.innerHTML = svg('M5 5l14 14M19 5L5 19', 3);
  const picture = make('img'); picture.alt = ''; picture.draggable = false; sheet.append(picture); view.append(sheet, shut); document.body.append(view);
  const spots = PLACES.map((q) => {
    const el = make('button', 'isle-spot', `Fly to ${q.name}`), dot = make('i', 'isle-dark'); el.innerHTML = svg(q.gift ? ICON[q.gift] : HOME, q.gift === 'dash' ? 3 : 0); el.style.background = q.gift ? TINT[q.gift] : '#fff3d6';
    put(el, q.x, q.z); put(dot, q.x, q.z); el.hidden = dot.hidden = true; el.onclick = () => { try { navigator.vibrate?.(8); } catch {} travel(q.id); open(false); };
    sheet.append(dot, el); return { id: q.id, el, dot };
  });
  const heroes = ['#ffb52e', '#58d8f5'].map((color) => { const el = make('i', 'isle-hero'); el.style.background = color; sheet.append(el); return el; });
  function open(on) { if (on === !view.hidden) return; view.hidden = !on; button.setAttribute('aria-expanded', String(on)); toggled(on); }
  button.onclick = () => open(true); shut.onclick = () => open(false);
  return {
    update(map, playing) {
      button.hidden = !map?.lit.length; if (button.hidden || !playing) open(false); if (button.hidden) return;
      if (!picture.src) picture.src = src; // fetched once there is somewhere to go, so it is there before the first tap
      for (const q of spots) { q.el.hidden = q.id !== 'home' && !map.lit.includes(q.id); q.dot.hidden = !q.el.hidden || !map.seen.includes(q.id); }
      map.at.forEach(([x, z], i) => put(heroes[i], x, z));
    },
    close: () => open(false),
    remove() { open(false); button.remove(); view.remove(); },
  };
}
