// Karaoke in the game menu. The songs, queue and microphones live in ../karaoke.js; this only marks the room as singing.
// There is no quit() here on purpose: leaving goes straight back to the menu, with no results.
export const meta = { id: 'karaoke', name: 'Karaoke', min: 1, max: 12, blurb: 'Phones are the mics' };
export const OPTIONS = {};
export const DEFAULTS = {};

export function start() {
  return { pub: () => ({ kind: 'karaoke' }), priv: () => ({}), input() {}, stop() {} };
}
