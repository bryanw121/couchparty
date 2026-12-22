// Remembers one game between visits: in this browser, or in the page's own private storage where the browser won't.
const KEY = 'lantern-isle';
const slot = (async () => { try { const [db, user] = await Promise.all([window.claude?.use('db'), window.claude?.use('user')]), id = user && (await user.id()); return db && id ? db.doc(`data/users/${id}/isle`) : null; } catch { return null; } })();
const sane = (d) => (d && d.v === 1 && Array.isArray(d.lit) ? d : null);
const local = () => { try { return sane(JSON.parse(localStorage.getItem(KEY))); } catch { return null; } };
export async function readSave() {
  const here = local(); if (here) return here;
  try { const doc = await slot, snap = doc && (await doc.get()); return snap?.exists ? sane(JSON.parse(snap.data().game)) : null; } catch { return null; }
}
let busy = false, next = null;
export async function writeSave(d) {
  const text = JSON.stringify(d); try { localStorage.setItem(KEY, text); if (localStorage.getItem(KEY) === text) return; } catch { /* blocked: use the page's own storage */ }
  next = text; if (busy) return; busy = true; try { const doc = await slot; while (doc && next) { const t = next; next = null; await doc.set({ game: t }); } } catch { /* playing goes on without a save */ } busy = false;
}
