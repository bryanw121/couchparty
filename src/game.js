// Room server: players, lobby with a game menu, and hand-off to a game module.
// Transport-agnostic: handleSocket() takes any standard WebSocket (Node `ws` or Neon's upgradeWebSocket).
import * as poker from './games/poker.js';
import * as kart from './games/kart.js';
import * as volley from './games/volley.js';
import * as coop from './games/coop.js';
import * as karaoke from './games/karaoke.js';
import { karaokeTv, songMessage, sendSongs, startSongs } from './karaoke.js';
import {wireFrame,controllerFrame,volatileSend} from './realtime.js';

const GAMES = { poker, kart, volley, coop, karaoke };
const GAME_LIST = [{ ...poker.meta, options: poker.OPTIONS }, { ...kart.meta, options: kart.OPTIONS }, { ...volley.meta, options: volley.OPTIONS }, { ...coop.meta, options: coop.OPTIONS }, { ...karaoke.meta, options: karaoke.OPTIONS }];
const ROOM_IDLE_MS = 30 * 60 * 1000;
const SILENT_MS = 45 * 1000; // more than two missed pings
const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const COLORS = ['#FFC83D', '#5EE6C8', '#8FB4FF', '#FF9F6B', '#FF7AB6', '#B79CFF', '#9BE36B', '#F4F5FA'];
const MAX_PLAYERS = 12;

const rooms = new Map();

function makeCode() {
  for (;;) {
    let c = '';
    for (let i = 0; i < 4; i++) c += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    if (!rooms.has(c)) return c;
  }
}

export function send(ws, msg) {
  if (ws && ws.readyState === 1) {
    try { ws.send(typeof msg === 'string' ? msg : JSON.stringify(msg)); } catch { /* closing */ }
  }
}

function createRoom(code) {
  const room = {
    code: code || makeCode(),
    tvs: new Set(),
    players: new Map(),
    phase: 'lobby', // lobby | setup | game | final
    selected: 'poker',
    settings: { poker: { ...poker.DEFAULTS }, kart: { ...kart.DEFAULTS }, volley:{...volley.DEFAULTS}, coop:{...coop.DEFAULTS}, karaoke:{...karaoke.DEFAULTS} }, // game setup options
    game: null,
    paused:false,pausedBy:null,
    results: null,
    lastActive: Date.now(),
  };
  rooms.set(room.code, room);
  return room;
}

// Used by the cross-copy relay: make sure a room exists here under a given code, and check if it still does.
export function ensureRoom(code) { return rooms.get(code) || createRoom(code); }
export function roomExists(code) { return rooms.has(code); }
export function newCode() { return makeCode(); }

function hostId(room) {
  for (const p of room.players.values()) if (p.connected) return p.id;
  return null;
}

function playerList(room) {
  const host = hostId(room);
  return [...room.players.values()].map((p) => ({ id: p.id, name: p.name, color: p.color, connected: p.connected, isHost: p.id === host,controlSession:p.controlSession }));
}

// What a game module gets to talk to the room.
function makeCtx(room) {
  return {
    players: () => [...room.players.values()].filter((p) => p.connected),
    allPlayers: () => [...room.players.values()],
    isHost:p=>hostId(room)===p.id,
    broadcast: () => broadcast(room),
    stream: (frame) => stream(room,frame),
    toTv: (msg) => { const s = JSON.stringify(msg); for (const tv of room.tvs) send(tv, s); },
    toAll: (msg) => {
      const s = JSON.stringify(msg);
      for (const tv of room.tvs) send(tv, s);
      for (const p of room.players.values()) send(p.ws, s);
    },
    toPlayer: (p, msg) => send(p.ws, msg),
    fx: (name, pid) => {
      const s = JSON.stringify({ t: 'fx', n: name, pid: pid || null });
      for (const tv of room.tvs) send(tv, s);
      for (const p of room.players.values()) send(p.ws, s);
    },
    end: (results) => endGame(room, results),
  };
}

function broadcast(room,accept=()=>true) {
  const g = room.game;
  const s = {
    code: room.code,
    phase: room.phase,
    paused:room.paused,pausedBy:room.pausedBy,
    selected: room.selected,
    games: GAME_LIST,
    settings: room.settings,
    players: playerList(room),
    notice: room.notice || '',
    g: g ? g.pub(false) : null,
    results: room.phase === 'final' ? room.results : null,
  };
  room.notice = '';
  // The TV may get a fuller picture than phones (game modules decide via pub(full)).
  const tvMsg = JSON.stringify({ t: 'state', s: { ...s, g: g ? g.pub(true) : null } });
  for (const tv of room.tvs) if(accept(tv))send(tv, tvMsg);
  const host = hostId(room);
  for (const p of room.players.values()) {
    if (!p.ws||!accept(p.ws)) continue;
    send(p.ws, { t: 'state', s, you: { id: p.id, name: p.name, color: p.color, isHost: p.id === host,controlSession:p.controlSession, g: g ? g.priv(p) : null } });
  }
}

function stream(room,frame){
  const now=performance.now(),g=wireFrame(frame),tvMessage=JSON.stringify({t:'volley:frame',g});
  for(const tv of room.tvs)if(tv.cpFrames)volatileSend(tv,tvMessage);
  const signature=JSON.stringify([g.phase,g.event,g.receiver,g.players.map(p=>[p.bot,p.queuedShot])]);
  if(!room.lastStreamAt||now-room.lastStreamAt>=100||signature!==room.streamSignature){
    room.lastStreamAt=now;room.streamSignature=signature;
    const message=JSON.stringify({t:'volley:frame',g:controllerFrame(g)});
    for(const p of room.players.values())if(p.ws?.cpFrames)volatileSend(p.ws,message);
  }
  if(!room.lastLegacyAt||now-room.lastLegacyAt>=1000/15){room.lastLegacyAt=now;if([...room.tvs].some(ws=>!ws.cpFrames)||[...room.players.values()].some(p=>p.ws&&!p.ws.cpFrames))broadcast(room,ws=>!ws.cpFrames);}
}

function startGame(room, id, again = null) {
  const mod = GAMES[id || room.selected];
  if (!mod || room.phase === 'game') return;
  if ((mod.meta.id === 'poker'||mod.meta.id==='volley'||mod.meta.id==='coop') && room.phase === 'lobby') {
    room.selected = mod.meta.id;
    room.phase = 'setup';
    room.results = null;
    broadcast(room);
    return;
  }
  const n = [...room.players.values()].filter((p) => p.connected).length;
  const botSeats=mod.meta.id==='poker'?Math.min(room.settings.poker.bots||0,12-n):0;
  if (n+botSeats < mod.meta.min) {
    room.notice = `${mod.meta.name} needs at least ${mod.meta.min} players`;
    broadcast(room);
    return;
  }
  room.selected = mod.meta.id;
  room.phase = 'game';
  room.paused=false;room.pausedBy=null;
  room.results = null;
  room.game = mod.start({ ...makeCtx(room), settings: room.settings[mod.meta.id], again });
  if (room.selected === 'karaoke') startSongs(room);
  if (room.game.begin) room.game.begin();
  broadcast(room);
}

function endGame(room, results) {
  if (results === null) {
    room.notice = 'This TV can\'t show 3D games. Open CouchParty on a Fire TV, smart TV browser or laptop.';
    backToLobby(room);
    return;
  }
  room.again = room.game && room.game.again ? room.game.again() : null;
  if (room.game) room.game.stop();
  room.game = null;
  room.phase = 'final';
  room.paused=false;room.pausedBy=null;
  room.results = results;
  broadcast(room);
}

// Same game, same settings, straight from the results.
function playAgain(room) { if (room.phase === 'final') startGame(room, room.selected, room.again); }

function backToLobby(room) {
  if (room.game) room.game.stop();
  room.game = null;
  room.phase = 'lobby';
  room.paused=false;room.pausedBy=null;
  room.results = null;
  broadcast(room);
}

function cleanName(name) {
  return String(name || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 12) || 'Player';
}

function pickColor(room, wanted, self) {
  const taken = new Set([...room.players.values()].filter((p) => p !== self && p.connected).map((p) => p.color));
  if (COLORS.includes(wanted) && !taken.has(wanted)) return wanted;
  return COLORS.find((c) => !taken.has(c)) || COLORS[0];
}

// TV remote: left/right picks a game in the menu, OK starts / continues.
function tvKey(room, key) {
  if (room.phase === 'lobby') {
    const i = GAME_LIST.findIndex((g) => g.id === room.selected);
    if (key === 'left' || key === 'right') {
      room.selected = GAME_LIST[(i + (key === 'right' ? 1 : GAME_LIST.length - 1)) % GAME_LIST.length].id;
      broadcast(room);
    } else if (key === 'ok') startGame(room);
  } else if (room.phase === 'setup' && key === 'ok') startGame(room);
  else if (room.phase === 'setup' && key === 'back') backToLobby(room);
  // The Roku app still sends OK here to mean the menu, so the TV page asks for another round by name.
  else if (room.phase === 'final' && key === 'again') playAgain(room);
  else if (room.phase === 'final' && (key === 'ok' || key === 'back')) backToLobby(room);
  else if (room.phase === 'game' && room.game && room.game.tvKey) room.game.tvKey(key);
  // The Roku app can't show 3D games; its OK sends 'menu' to leave them.
  else if (room.phase === 'game' && room.game && key === 'menu') room.game.quit ? room.game.quit() : backToLobby(room);
}

export function handleSocket(ws) {
  let room = null;
  let role = null;
  let pid = null;

  ws.addEventListener('message', (event) => {
    let m;
    try { m = JSON.parse(typeof event.data === 'string' ? event.data : Buffer.from(event.data).toString()); } catch { return; }
    if (!m || typeof m.t !== 'string') return;
    ws.cpHeard = Date.now();
    if (m.t === 'pong') { ws.cpAnswers = true; return; }
    if (m.t === 'bye') { leave(); return; }
    if(m.t==='net:ping'&&room&&Number.isFinite(m.at)){send(ws,{t:'net:pong',at:m.at});return;}

    if (m.t === 'tv:hello') {
      const wanted = typeof m.room === 'string' ? m.room.toUpperCase().slice(0, 4) : '';
      room = (wanted && rooms.get(wanted)) || createRoom(/^[A-Z0-9]{4}$/.test(wanted) ? wanted : undefined);
      role = 'tv';
      ws.cpFrames=m.frames===1;
      room.tvs.add(ws);
      room.lastActive = Date.now();
      send(ws, { t: 'tv:room', code: room.code });
      broadcast(room);
      sendSongs(room, send, ws);
      return;
    }

    if (m.t === 'join') {
      const r = rooms.get(String(m.room || '').toUpperCase().trim());
      if (!r) { send(ws, { t: 'error', msg: 'Room not found. Check the code on the TV.' }); return; }
      room = r;
      role = 'player';
      ws.cpFrames=m.frames===1;
      let p = typeof m.pid === 'string' ? r.players.get(m.pid) : null;
      if (!p) {
        if ([...r.players.values()].filter((x) => x.connected).length >= MAX_PLAYERS) { send(ws, { t: 'error', msg: `Room is full (${MAX_PLAYERS} players).` }); return; }
        p = { id: Math.random().toString(36).slice(2, 10) };
        r.players.set(p.id, p);
      }
      p.name = cleanName(m.name);
      p.color = pickColor(r, m.color, p);
      if (p.ws && p.ws !== ws) { try { p.ws.close(); } catch { /* ignore */ } }
      p.ws = ws;
      p.controlSession=Math.random().toString(36).slice(2)+Date.now().toString(36);
      const wasNew = !p.connected;
      p.connected = true;
      pid = p.id;
      r.lastActive = Date.now();
      send(ws, { t: 'joined', pid: p.id, room: r.code });
      if (r.game && r.game.join) r.game.join(p);
      if (wasNew) makeCtx(r).fx('join', p.id);
      broadcast(r);
      sendSongs(r, send, ws);
      return;
    }

    if (!room) return;
    room.lastActive = Date.now();
    if(m.t==='game:pause'){
      const player=role==='player'?room.players.get(pid):null;
      if(room.phase!=='game'||!room.game||typeof m.paused!=='boolean'||(role!=='tv'&&(!player||player.ws!==ws)))return;
      if(room.selected==='karaoke')return; // its own Pause button pauses the song
      if(room.selected==='kart'&&room.game.pub(false).phase!=='race')return;
      if(!m.paused&&room.paused&&role!=='tv'&&hostId(room)!==pid&&room.pausedBy!==pid)return;
      if(room.paused!==m.paused){room.paused=m.paused;room.pausedBy=m.paused?(pid||'tv'):null;
        if(room.selected==='kart')for(const p of room.players.values())p.controlSession=Math.random().toString(36).slice(2)+Date.now().toString(36);
        room.game.setPaused?.(m.paused);broadcast(room);}
      return;
    }
    if(m.t==='rtc:signal'){
      if(room.phase!=='game'||room.selected!=='kart'||!room.game)return;
      const g=room.game.pub(true);
      if(g.phase!=='race'||m.raceId!==g.raceId||typeof m.session!=='string'||!/^[a-zA-Z0-9_-]{8,64}$/.test(m.session)||!['offer','answer','ice'].includes(m.kind)||!m.data||typeof m.data!=='object'||JSON.stringify(m.data).length>32000)return;
      const signal={t:'rtc:signal',raceId:g.raceId,session:m.session,kind:m.kind,data:m.data};
      if(role==='player'){
        const me=room.players.get(pid);if(!me||me.ws!==ws||!room.game.priv(me)?.racing||!['offer','ice'].includes(m.kind))return;
        send(room.tvs.values().next().value,{...signal,p:pid,controlSession:me.controlSession});
      }else if(role==='tv'&&ws===room.tvs.values().next().value&&['answer','ice'].includes(m.kind)){
        const target=room.players.get(m.p);if(target?.connected&&room.game.priv(target)?.racing)send(target.ws,{...signal,p:m.p});
      }
      return;
    }
    // Introduces a phone's microphone to the TV (karaoke sound test); mic:audio is the backup for when they can't connect directly.
    if(m.t==='mic:audio'){
      if(role!=='player'||room.players.get(pid)?.ws!==ws||typeof m.session!=='string'||m.session.length>64||typeof m.d!=='string'||m.d.length>3000||!(m.rate>=8000&&m.rate<=48000)||!Number.isSafeInteger(m.n)||m.n<0)return;
      const firstTv=karaokeTv(room);
      if(firstTv&&!(firstTv.bufferedAmount>20000))send(firstTv,{t:'mic:audio',p:pid,session:m.session,n:m.n,rate:m.rate,d:m.d}); // late sound is worse than missing sound
      return;
    }
    if(m.t==='mic:signal'){
      if(typeof m.session!=='string'||!/^[a-zA-Z0-9_-]{8,64}$/.test(m.session)||!m.data||typeof m.data!=='object'||JSON.stringify(m.data).length>32000)return;
      const signal={t:'mic:signal',session:m.session,kind:m.kind,data:m.data},firstTv=karaokeTv(room);
      if(role==='player'&&['offer','ice','data'].includes(m.kind)){
        if(room.players.get(pid)?.ws===ws)send(firstTv,{...signal,p:pid});
      }else if(role==='tv'&&ws===firstTv&&['answer','ice','data'].includes(m.kind)){
        send(room.players.get(m.p)?.ws,signal);
      }
      return;
    }
    if (m.t.startsWith('song:')) {
      const singer = role === 'player' ? room.players.get(pid) : null;
      if (role === 'tv' && m.t === 'song:hello') room.songTv = ws;
      if (role === 'tv' ? ws === karaokeTv(room) : singer?.ws === ws) songMessage(room, singer, ws, m, send);
      return;
    }
    // The TV's own pause screen can end a race, in case every phone is gone.
    if (role === 'tv' && m.t === 'quit') { if(room.paused&&room.phase==='game'&&room.selected==='kart'&&room.game)room.game.quit(); return; }
    if (role === 'tv' && m.t === 'tv:key') { if(!room.paused)tvKey(room, String(m.k)); return; }
    if(role==='tv'&&m.t==='tv:setting'){
      // The room TV already controls game selection/start. Setup fields use
      // the same authority, restricted to this room's pending poker table.
      if(room.phase==='setup'&&room.selected==='poker'&&Array.isArray(poker.OPTIONS[m.key])&&poker.OPTIONS[m.key].includes(m.value)){
        room.settings.poker[m.key]=m.value;room.notice='';broadcast(room);
      }
      return;
    }
    if (role === 'tv' && m.t === 'tv:game') { if (!room.paused&&room.phase === 'game' && room.game && room.game.tvInput) room.game.tvInput(m); return; }

    const me = pid ? room.players.get(pid) : null;
    if (!me||me.ws!==ws) return;
    const isHost = hostId(room) === me.id;

    if (m.t === 'pick' && isHost && room.phase === 'lobby' && GAMES[m.game]) { room.selected = m.game; broadcast(room); return; }
    if (m.t === 'set' && isHost && (room.phase === 'lobby' || room.phase === 'setup')) {
      if ((m.game === 'poker'||m.game==='volley') && room.phase !== 'setup') return;
      if (room.phase === 'setup' && m.game !== room.selected) return;
      const opts = GAME_LIST.find((g) => g.id === m.game)?.options;
      if (opts && opts[m.key] && opts[m.key].includes(m.value)) { room.settings[m.game][m.key] = m.value; broadcast(room); }
      return;
    }
    if (m.t === 'start' && isHost) { if (room.phase === 'lobby') startGame(room, m.game); else if (room.phase === 'final') backToLobby(room); return; }
    if (m.t === 'again' && isHost) { playAgain(room); return; }
    if (m.t === 'deal' && isHost && room.phase === 'setup') { startGame(room, room.selected); return; }
    if (m.t === 'quit' && isHost && room.phase === 'game' && room.game) { room.game.quit ? room.game.quit() : backToLobby(room); return; }
    if (m.t === 'menu' && isHost && room.phase !== 'game') { backToLobby(room); return; }
    if (!room.paused&&room.phase === 'game' && room.game) room.game.input(me, m);
  });

  function leave() {
    if (!room) return;
    if (role === 'tv') room.tvs.delete(ws);
    if (role === 'player' && pid) {
      const p = room.players.get(pid);
      if (p && p.ws === ws) {
        p.connected = false;
        p.ws = null;
        // On the karaoke test page, a singer whose phone slept keeps their color and their songs.
        if (room.phase === 'lobby' && (!room.songs || room.songs.menu)) room.players.delete(pid);
        if (room.game && room.game.leave) room.game.leave(p);
      }
    }
    broadcast(room);
  }

  ws.cpLeave = leave;
  ws.addEventListener('close', leave);
  ws.addEventListener('error', () => {});
}

// Keepalive so proxies don't drop quiet sockets, plus idle-room cleanup.
const beat = setInterval(() => {
  const now = Date.now();
  for (const room of rooms.values()) {
    const live = room.tvs.size > 0 || [...room.players.values()].some((p) => p.connected);
    if (!live && now - room.lastActive > ROOM_IDLE_MS) {
      if (room.game) room.game.stop();
      rooms.delete(room.code);
      continue;
    }
    // The live host doesn't always tell us when a page is gone. One that used to answer our pings and stopped has left;
    // a phone that was only asleep joins again by itself when its closed connection wakes it.
    for (const ws of [...room.tvs, ...[...room.players.values()].map((p) => p.ws)]) {
      if (!ws?.cpAnswers || now - ws.cpHeard < SILENT_MS) continue;
      ws.cpLeave();
      try { ws.close(); } catch { /* already gone */ }
    }
    for (const tv of room.tvs) send(tv, '{"t":"ping"}');
    for (const p of room.players.values()) send(p.ws, '{"t":"ping"}');
  }
}, 20000);
beat.unref?.();
