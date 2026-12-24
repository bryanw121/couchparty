// Karaoke song search and queue. The YouTube key stays here on the server (env YOUTUBE_API_KEY).
// Google allows 100 searches a day, so results are kept: in memory, and in Postgres when there is a database.
// YouTube's rules allow keeping them for at most 30 days.
const KEEP_MS = 14 * 24 * 60 * 60 * 1000;
const API = 'https://www.googleapis.com/youtube/v3/';
const MAX_QUEUE = 50, MAX_EACH = 5, SEARCH_GAP_MS = 1000, ROOM_SEARCHES = 40;
export const validId = (id) => typeof id === 'string' && /^[\w-]{11}$/.test(id);

export function seconds(duration) {
  const m = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(duration || '');
  return m ? (m[1] || 0) * 86400 + (m[2] || 0) * 3600 + (m[3] || 0) * 60 + Number(m[4] || 0) : 0;
}
// "Valerie", " valerie karaoke" and "VALERIE" share one saved search.
export function searchKey(text) {
  const words = String(text || '').toLowerCase().replace(/\bkaraoke\b/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
  return words.length >= 2 ? words : '';
}

export function createSongs({ key = '', sql = null, fetch: get = fetch, now = Date.now, log = () => {} } = {}) {
  const searches = new Map(), known = new Map(), running = new Map();
  let table = null;
  const remember = (map, k, v, max) => { map.delete(k); map.set(k, v); if (map.size > max) map.delete(map.keys().next().value); };
  async function store(text, params) {
    if (!sql) return [];
    try {
      table ||= sql('CREATE TABLE IF NOT EXISTS cp_song_searches (q text PRIMARY KEY, songs text NOT NULL, at timestamptz NOT NULL DEFAULT now())');
      await table;
      return await sql(text, params);
    } catch (e) { table = null; log('[songs] store', e.message); return []; }
  }
  async function youtube(path, params) {
    // In a header, so the key never lands in a logged URL.
    const r = await get(API + path + '?' + new URLSearchParams(params), { headers: { 'x-goog-api-key': key } });
    if (r.ok) return r.json();
    const body = await r.json().catch(() => null), reason = body?.error?.errors?.[0]?.reason || String(r.status);
    log('[songs] youtube', path, reason);
    throw new Error(r.status === 429 || /quota|rateLimit/i.test(reason) ? 'limit' : 'failed');
  }
  async function details(ids) {
    const out = await youtube('videos', { part: 'snippet,contentDetails,status', id: ids.join(','), maxResults: ids.length });
    const songs = new Map((out.items || []).filter((v) => v.status?.embeddable !== false).map((v) => [v.id, {
      id: v.id, title: String(v.snippet?.title || 'YouTube video').slice(0, 120), channel: String(v.snippet?.channelTitle || '').slice(0, 60), seconds: seconds(v.contentDetails?.duration),
    }]));
    return ids.map((id) => songs.get(id)).filter(Boolean);
  }
  async function lookUp(q) {
    const kept = await store(`SELECT songs FROM cp_song_searches WHERE q = $1 AND at > now() - interval '14 days'`, [q]);
    if (kept.length) { try { return JSON.parse(kept[0].songs); } catch { /* search again */ } }
    if (!key) throw new Error('off');
    const found = await youtube('search', { part: 'id', type: 'video', videoEmbeddable: 'true', videoSyndicated: 'true', maxResults: 8, q: q + ' karaoke' });
    const ids = (found.items || []).map((v) => v.id?.videoId).filter(validId);
    const songs = ids.length ? await details(ids) : [];
    await store(`WITH old AS (DELETE FROM cp_song_searches WHERE at < now() - interval '14 days' AND q <> $1)
      INSERT INTO cp_song_searches (q, songs) VALUES ($1, $2) ON CONFLICT (q) DO UPDATE SET songs = excluded.songs, at = now()`, [q, JSON.stringify(songs)]);
    return songs;
  }
  const saved = (q) => { const hit = searches.get(q); return hit && now() - hit.at < KEEP_MS ? hit.songs : null; };
  return {
    saved,
    // Throws Error('off' | 'limit' | 'failed'). Two people searching the same song at once share one search.
    async search(q) {
      const hit = saved(q); if (hit) return hit;
      if (!running.has(q)) running.set(q, lookUp(q).finally(() => running.delete(q)));
      const songs = await running.get(q);
      remember(searches, q, { at: now(), songs }, 500);
      for (const s of songs) remember(known, s.id, s, 4000);
      return songs;
    },
    // A song someone tapped, or a pasted link. Null means it can't play on our page.
    async song(id) {
      if (known.has(id)) return known.get(id);
      const plain = { id, title: 'YouTube video', channel: '', seconds: 0 };
      if (!key) return plain;
      try { const [song] = await details([id]); if (song) remember(known, id, song, 4000); return song || null; } catch { return plain; }
    },
  };
}

let songs = createSongs({ key: process.env.YOUTUBE_API_KEY || '' });
export function useSongs(service) { songs = service; }

// ---------- the room's queue ----------
const view = (room) => ({ t: 'songs', now: room.songs.now, next: room.songs.next, turn: room.songs.turn, paused: room.songs.paused, back: room.songs.past.length > 0 });
export function sendSongs(room, send, only) {
  if (!room.songs) return;
  const s = JSON.stringify(view(room));
  if (only) { send(only, s); return; }
  for (const tv of room.tvs) send(tv, s);
  for (const p of room.players.values()) send(p.ws, s);
}
function advance(q) { if (q.now) q.past = [...q.past, q.now].slice(-20); q.now = q.next.shift() || null; q.turn++; q.paused = false; }
// Karaoke picked from the game menu: songs left over from last time are still there.
export function startSongs(room) { room.songs ||= restore(null); room.songs.menu = true; room.songs.paused = false; room.songs.turn++; }
function goBack(q) { if (!q.past.length) return false; if (q.now) q.next.unshift(q.now); q.now = q.past.pop(); q.turn++; q.paused = false; return true; }
// If the server restarted mid-party, the TV hands back the queue it was showing.
function restore(saved) {
  const text = (v, n) => String(v ?? '').slice(0, n);
  const clean = (s) => s && validId(s.id) && Number.isSafeInteger(s.entry) ? {
    id: s.id, title: text(s.title, 120), channel: text(s.channel, 60), seconds: Number(s.seconds) || 0,
    entry: s.entry, p: text(s.p, 20), name: text(s.name, 12), color: /^#[0-9A-F]{6}$/i.test(s.color) ? s.color : '#F4F5FA',
  } : null;
  const now = clean(saved?.now), next = (Array.isArray(saved?.next) ? saved.next : []).slice(0, MAX_QUEUE).map(clean).filter(Boolean);
  return { now, next: now ? next : [], past: [], turn: Number.isSafeInteger(saved?.turn) ? saved.turn : 0, paused: false, entry: Math.max(0, now?.entry || 0, ...next.map((s) => s.entry)), searches: 0 };
}

// The screen that plays the songs and voices: whichever karaoke page opened last. A page that was reloaded or lost its
// connection can stay on the list for a while, so the first one listed may be long gone.
export function karaokeTv(room) {
  const tvs = [...room.tvs].filter((tv) => tv.readyState === 1);
  return tvs.includes(room.songTv) ? room.songTv : tvs[0];
}

// Returns true when the message was a karaoke one. `me` is null for a TV.
export function songMessage(room, me, ws, m, send) {
  if (!m.t.startsWith('song:')) return false;
  const q = room.songs ||= restore(m.t === 'song:hello' && !me ? m.queue : null);
  const changed = () => sendSongs(room, send);
  if (m.t === 'song:search' && me) {
    const key = searchKey(m.q), answer = (body) => send(ws, { t: 'song:results', q: String(m.q || '').slice(0, 80), ...body });
    if (!key) { answer({ songs: [] }); return true; }
    const kept = songs.saved(key);
    if (kept) { answer({ songs: kept }); return true; }
    const at = Date.now();
    if (at - (me.searchedAt || 0) < SEARCH_GAP_MS) { answer({ error: 'wait' }); return true; }
    // One room can't use up the whole day's searches.
    if (q.searches >= ROOM_SEARCHES) { answer({ error: 'limit' }); return true; }
    me.searchedAt = at; q.searches++;
    songs.search(key).then((list) => answer({ songs: list }), (e) => answer({ error: ['off', 'limit'].includes(e.message) ? e.message : 'failed' }));
  } else if (m.t === 'song:add' && me && validId(m.id)) {
    songs.song(m.id).then((song) => {
      if (!song) { send(ws, { t: 'song:added', id: m.id, error: 'blocked' }); return; }
      if (q.next.length >= MAX_QUEUE || q.next.filter((s) => s.p === me.id).length >= MAX_EACH) { send(ws, { t: 'song:added', id: m.id, error: 'full' }); return; }
      q.next.push({ ...song, entry: ++q.entry, p: me.id, name: me.name, color: me.color });
      if (!q.now) advance(q);
      changed(); send(ws, { t: 'song:added', id: m.id, place: q.next.length });
    });
  } else if (m.t === 'song:hello') {
    changed();
  } else if (m.t === 'song:toggle' && me) {
    send(karaokeTv(room), { t: 'song:toggle' });
  } else if (m.t === 'song:back' && m.turn === q.turn) {
    // The TV knows how far into the song it is: it starts the song over, or asks for the one before.
    if (q.now && me) send(karaokeTv(room), { t: 'song:back' });
    else if (goBack(q)) changed();
  } else if (m.t === 'song:playing' && !me && q.now && q.paused === !!m.on) {
    q.paused = !m.on; changed();
  } else if (m.t === 'song:remove' && me) {
    const i = q.next.findIndex((s) => s.entry === m.entry && s.p === me.id);
    if (i >= 0) { q.next.splice(i, 1); changed(); }
  } else if (m.t === 'song:move' && me) {
    // Placed by song, not by number, so two people moving songs at once can't lose or repeat one.
    const from = q.next.findIndex((s) => s.entry === m.entry), last = m.before === null;
    if (from < 0 || m.before === m.entry || (!last && !q.next.some((s) => s.entry === m.before))) { sendSongs(room, send, ws); return true; }
    const [song] = q.next.splice(from, 1);
    q.next.splice(last ? q.next.length : q.next.findIndex((s) => s.entry === m.before), 0, song); changed();
  } else if ((m.t === 'song:skip' || (m.t === 'song:ended' && !me)) && q.now && m.turn === q.turn) {
    // The turn number stops two quick skips, or a skip as the song ends, from losing the next song.
    advance(q); changed();
  }
  return true;
}
