// Neon Function entry: serves the pages (fetched from the public repo, see pages.js) and the /ws WebSocket.
import { upgradeWebSocket } from '@neon/functions';
import * as game from './game.js';
import { neonHttp } from './dbhttp.js';
import { createRelay } from './relay.js';
import { route,phoneTestRedirect } from './routes.js';
import { tvApi as memTvApi } from './httptv.js';
import { gameAsset } from './assets.js';
import { createSongs, useSongs } from './karaoke.js';

// With Postgres on the branch, rooms work across server copies; otherwise everything stays in memory.
const db = process.env.DATABASE_URL ? neonHttp(process.env.DATABASE_URL) : null;
if (db) useSongs(createSongs({ key: process.env.YOUTUBE_API_KEY || '', sql: db, log: console.error }));
const relay = db ? createRelay({ sql: db, game, log: console.error }) : null;
const attach = relay ? relay.attach : game.handleSocket;
const tvApi = relay ? relay.tvApi : memTvApi;
import { getPages,getArtReview,getSolo,getPhoneTest,getVolley,getCoop,getKaraokeTest,getIsle } from './pages.js';

// Start loading the TV and phone pages as soon as a new server copy boots, not on its first visitor.
getPages().catch(()=>{});

function publicUrl(request) {
  const url = new URL(request.url);
  const host = request.headers.get('x-forwarded-host');
  if (host) url.host = host;
  url.protocol = 'https:';
  url.port = '';
  return url;
}

const handler = {
  async fetch(request) {
    const url = publicUrl(request);
    if(phoneTestRedirect(url,request.headers.get('user-agent')||''))return new Response(null,{status:302,headers:{location:'/test','cache-control':'no-store',vary:'User-Agent'}});
    if(url.pathname.replace(/\/+$/,'')==='/test')return new Response(await getPhoneTest(),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-cache'}});
    if(['/karaoke','/karaoke-test'].includes(url.pathname.replace(/\/+$/,'')))return new Response(await getKaraokeTest(),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-cache'}});
    if(url.pathname.startsWith('/game-assets/'))return gameAsset(url,request);
    if(['/volley','/volley-solo'].includes(url.pathname.replace(/\/+$/,'')))return new Response(await getVolley(),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-cache'}});
    if(['/coop','/coop-solo'].includes(url.pathname.replace(/\/+$/,'')))return new Response(await getCoop(),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-cache'}});
    if(url.pathname.replace(/\/+$/,'')==='/isle')return new Response(await getIsle(),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-cache'}});
    if(url.pathname.replace(/\/+$/,'')==='/kart-solo')return new Response(await getSolo(),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-cache'}});
    if(url.pathname.replace(/\/+$/,'')==='/kart-art')return new Response(await getArtReview(),{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-cache'}});
    if (url.pathname === '/ws') {
      if (request.headers.get('upgrade')?.toLowerCase() !== 'websocket') {
        return new Response('WebSocket endpoint', { status: 426 });
      }
      const { socket, response } = upgradeWebSocket(request);
      attach(socket);
      return response;
    }
    const r = url.pathname.startsWith('/api/tv/') ? await tvApi(url, request.method) : await route(url, await getPages(),request.headers.get('user-agent')||'');
    return new Response(r.body, { status: r.status, headers: {...r.headers,'x-couchparty-pages':String(process.env.PAGES_REF||'bundled')} });
  },
};

export default handler;
