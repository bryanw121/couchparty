import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {phoneTestRedirect,route} from '../src/routes.js';
import {decoratePage} from '../scripts/presentation.mjs';
import {page,lobby,kartMenu,players} from '../scripts/party-review-fixtures.mjs';
const {JSDOM}=createRequire(import.meta.url)('jsdom');
for(const agent of ['Mozilla iPhone Mobile Safari','Mozilla Android 15 Mobile Chrome']){
 assert.equal(phoneTestRedirect(new URL('https://game.test/'),agent),true);
 for(const path of ['/tv','/play','/?room=PLAY','/?tv=1'])assert.equal(phoneTestRedirect(new URL('https://game.test'+path),agent),false);
}
for(const agent of ['Mozilla Android TV Mobile','Mozilla Tizen SmartTV','Mozilla webOS','Mozilla Android Mobile Silk AFTMM','Roku/DVP','Mozilla Windows Chrome',''])assert.equal(phoneTestRedirect(new URL('https://game.test/'),agent),false);
const redirect=await route(new URL('https://game.test/'),{},'iPhone');assert.equal(redirect.status,302);assert.equal(redirect.headers.location,'/test');assert.equal(redirect.headers['cache-control'],'no-store');
assert.equal((await route(new URL('https://game.test/tv'),{tv:'TV page'},'iPhone')).body,'TV page');

const html=decoratePage(fs.readFileSync('public/phone-test.html','utf8')),dom=new JSDOM(html,{url:'https://review.invalid/test',runScripts:'outside-only'}),w=dom.window,timers=new Map(),sockets=[];let next=0;
w.setTimeout=fn=>{timers.set(++next,fn);return next;};w.clearTimeout=id=>timers.delete(id);
w.ResizeObserver=class{constructor(fn){this.fn=fn;}observe(){this.fn();}};
w.WebSocket=class{readyState=1;sent=[];closed=false;constructor(){sockets.push(this);}send(text){this.sent.push(JSON.parse(text));}close(){this.closed=true;this.readyState=3;this.onclose?.();}};
Object.defineProperty(w.document.getElementById('tvViewport'),'clientWidth',{value:360});
w.eval(w.document.querySelector('script').textContent);
const tv=w.document.getElementById('testTV'),phone=w.document.getElementById('testPhone');
const emit=(data,origin=w.location.origin,source=tv.contentWindow)=>w.dispatchEvent(new w.MessageEvent('message',{data,origin,source}));
emit({t:'cp:test-room',room:'PLAY'},'https://outside.invalid');assert.equal(phone.hasAttribute('src'),false);
emit({t:'cp:test-room',room:'PLAY'},w.location.origin,phone.contentWindow);assert.equal(phone.hasAttribute('src'),false);
emit({t:'cp:test-room',room:'PLAY'});assert.equal(phone.getAttribute('src'),'/play?room=PLAY&test=1');assert.match(tv.style.transform,/0.28125/);
emit({t:'cp:test-state',s:lobby});assert.equal(sockets.length,0,'no bots in the shared game picker');
emit({t:'cp:test-state',s:{...lobby,phase:'setup'}});assert.equal(sockets.length,3);
emit({t:'cp:test-state',s:{...lobby,phase:'setup'}});assert.equal(sockets.length,3,'repeated state cannot add duplicate players');
for(const socket of sockets){socket.onopen();assert.equal(socket.sent[0].room,'PLAY');assert.match(socket.sent[0].name,/^Test /);assert.equal(socket.sent[0].pid,undefined);}
emit({t:'cp:test-state',s:{...lobby,phase:'game',g:{kind:'poker'}}});assert.equal(w.document.getElementById('testPlayers').disabled,true,'avoid replacing seats mid-hand');
sockets[0].onmessage({data:JSON.stringify({t:'state',s:{g:{kind:'poker'}},you:{g:{myTurn:true,canCheck:true}}})});
sockets[0].onmessage({data:JSON.stringify({t:'fx',n:'turn',pid:'test-player'})});assert.equal(timers.size,1,'turn sound after state must not cancel the pending action');
for(const fn of [...timers.values()])fn();timers.clear();assert.equal(sockets[0].sent.at(-1).a,'check');
sockets[1].onmessage({data:JSON.stringify({t:'state',s:{g:{kind:'poker'}},you:{g:{myTurn:true,canCheck:false}}})});for(const fn of [...timers.values()])fn();timers.clear();assert.equal(sockets[1].sent.at(-1).a,'call');
emit({t:'cp:test-state',s:{...lobby,selected:'kart'}});assert.ok(sockets.every(s=>s.closed),'bots leave before kart setup');assert.equal(timers.size,0);
let cleared=0,sounded=0;phone.contentWindow.clearKartFocus=()=>cleared++;tv.contentWindow.CPTestSound=()=>sounded++;
w.document.getElementById('tvOnly').click();assert.equal(cleared,1);assert.ok(w.document.getElementById('testStage').classList.contains('tv-only'));w.document.getElementById('testSound').click();assert.equal(sounded,1);
emit({t:'cp:test-state',s:{...lobby,phase:'setup'}});const latest=sockets.slice(-3);w.dispatchEvent(new w.Event('pagehide'));assert.ok(latest.every(s=>s.closed),'leaving the test closes synthetic players');
dom.window.close();

const phoneTest=page('play','?room=PLAY&test=1');try{
 const w=phoneTest.w;w.localStorage.setItem('cp_pid','regular-player');w.localStorage.setItem('cp_autogas','on');
 phoneTest.sockets[0].onmessage({data:JSON.stringify({t:'joined',pid:'test-player',room:'PLAY'})});
 assert.equal(w.localStorage.getItem('cp_pid'),'regular-player');assert.equal(w.sessionStorage.getItem('test_cp_pid'),'test-player');assert.ok(w.location.search.includes('test=1'));
 w.render({...lobby,phase:'game',selected:'kart',g:{...kartMenu,step:'driver'}},{...players[0],g:{racer:true,captain:true}});w.document.querySelector('[data-gas="off"]').click();
 assert.equal(w.localStorage.getItem('cp_autogas'),'on');assert.equal(w.sessionStorage.getItem('test_cp_autogas'),'off');
}finally{phoneTest.close();}
console.log('PASS phone test routing/TV exclusions, actual page wiring, message-origin isolation, simulated poker turns/cleanup, race input release, sound handoff and separate player/preferences storage');
