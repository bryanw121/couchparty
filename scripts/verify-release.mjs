// Smoke-test only a newly created room on our own deployment. No existing room
// or user data is read or changed. Optional source SHA checks pinned asset bytes.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {WebSocket} from 'ws';
const base=process.argv[2]?.replace(/\/$/,'');if(!base)throw Error('Supply deployment URL');
const source=process.argv[3],sockets=[],sleep=ms=>new Promise(r=>setTimeout(r,ms));
const hash=b=>createHash('sha256').update(b).digest('hex');
async function wait(fn,label,ms=30000){const end=Date.now()+ms;while(Date.now()<end){if(await fn())return;await sleep(120);}throw Error('Timed out: '+label);}
async function get(path){const r=await fetch(base+path,{headers:{'cache-control':'no-cache'},signal:AbortSignal.timeout(20000)});assert.equal(r.status,200,path);return r;}
async function client(){const ws=new WebSocket(base.replace(/^http/,'ws')+'/ws');const c={ws,messages:[],send:m=>ws.send(JSON.stringify(m)),get state(){return this.messages.findLast(m=>m.t==='state');}};sockets.push(ws);ws.on('message',d=>{const m=JSON.parse(d);c.messages.push(m);if(m.t==='ping')c.send({t:'pong'});});await new Promise((r,j)=>{ws.once('open',r);ws.once('error',j);});return c;}
let host;
try{
 for(const path of ['/tv','/play','/test','/kart-solo','/volley-solo']){const html=await(await get(path+'?release-check='+Date.now())).text();assert.ok(!html.includes('__KART_REF__'));if(path==='/tv'){assert.match(html,/cp-celebration/);assert.match(html,/tv-fullscreen/);}if(path==='/play'){assert.match(html,/roomRoster/);assert.match(html,/kReserve/);assert.match(html,/data-controller-fullscreen/);}if(path==='/volley-solo'&&source){assert.ok(html.includes(source));assert.match(html,/data-controller-fullscreen/);}}
 const mobile=await fetch(base+'/',{redirect:'manual',headers:{'user-agent':'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148 Safari/604.1'}});assert.equal(mobile.status,302);assert.equal(mobile.headers.get('location'),'/test');
 for(const path of ['web-dist/kart.js','web-dist/volley-view.js','web-dist/volley-controller.js','web-dist/poker-celebrations.js','public/volley-assets/anime-athlete-male.glb','public/volley-assets/anime-athlete-female.glb']){
  const r=await get('/game-assets/'+path+(source?'?ref='+source:'')),bytes=Buffer.from(await r.arrayBuffer());assert.match(r.headers.get('content-type'),path.endsWith('.glb')?/model\/gltf-binary/:/javascript/);assert.equal(hash(bytes),hash(fs.readFileSync(path)),path+' byte integrity');
 }
 console.log('PASS live pages/mobile routing and exact release bundle/model bytes');
 const tv=await client();tv.send({t:'tv:hello'});await wait(()=>tv.state,'new TV room');
 host=await client();host.send({t:'join',room:tv.state.s.code,name:'Release check'});await wait(()=>host.state?.you,'test host');
 const guest=await client();guest.send({t:'join',room:tv.state.s.code,name:'Roster check'});await wait(()=>guest.state?.s.players.length===2&&host.state?.s.players.length===2,'roster on every phone');assert.equal(guest.state.s.players.find(p=>p.isHost).id,host.state.you.id);guest.ws.close();await wait(()=>!host.state.s.players.some(p=>p.name==='Roster check'&&p.connected),'lobby player departure');
 host.send({t:'start'});await wait(()=>tv.state.s.phase==='setup','poker setup');assert.deepEqual(tv.state.s.games.find(g=>g.id==='poker').options.bots,Array.from({length:12},(_,i)=>i),'every computer-player count is available');tv.send({t:'tv:setting',key:'bots',value:1});await wait(()=>host.state.s.settings.poker.bots===1,'TV poker count synchronizes to phone');host.send({t:'set',game:'poker',key:'rebuyLimit',value:2});host.send({t:'deal'});
 await wait(()=>tv.state.s.g?.seats?.some(s=>s.turn),'poker turn');
 const initial=tv.state.s.g;assert.equal(initial.bots,1);assert.equal(initial.rebuyLimit,2);assert.equal(initial.actionSeconds,30);assert.equal(initial.layoutSlots,2);assert.deepEqual(initial.seats.map(s=>s.tableIndex),[0,1]);assert.equal(initial.seats.filter(s=>s.dealer).length,1);assert.equal(initial.seats.filter(s=>s.smallBlind).length,1);assert.equal(initial.seats.filter(s=>s.bigBlind).length,1);assert.ok(initial.seats.every(s=>s.cards===null));
 let actionKey='';await wait(()=>{
  const g=host.state.s.g,me=host.state.you?.g;
  if(g?.winners?.length){assert.ok(g.celebration);if(g.phase==='won')assert.deepEqual(g.celebration.cards,[]);return true;}
  if(me?.myTurn){const key=g.hands+':'+g.street+':'+me.currentBet+':'+me.bet;if(key!==actionKey){actionKey=key;host.send({t:'act',a:me.canCheck?'check':'call'});}}
  return false;
 },'server-awarded poker celebration',45000);
 host.send({t:'quit'});await wait(()=>tv.state.s.phase==='final','poker results');host.send({t:'start'});await wait(()=>tv.state.s.phase==='lobby','back to menu');
 console.log('PASS live poker: bot setup, private cards, even seating, D/SB/BB, 30s setting, actual server-awarded celebration and results');
 host.send({t:'pick',game:'volley'});host.send({t:'start'});await wait(()=>tv.state.s.phase==='setup'&&tv.state.s.selected==='volley','volleyball setup');host.send({t:'deal'});await wait(()=>tv.state.s.g?.phase==='loading','court readiness gate');tv.send({t:'tv:game',a:'volley:ready'});await wait(()=>tv.state.s.g?.phase==='serve','human serve prompt');await sleep(1100);assert.equal(tv.state.s.g.phase,'serve');host.send({t:'volley:input',serve:true,serveRound:tv.state.s.g.serveRound});await wait(()=>tv.state.s.g?.phase==='rally','manual serve');
 const player=tv.state.s.g.players.find(p=>!p.bot),x=player.x;assert.equal(tv.state.s.g.players.filter(p=>p.bot).length,3);
 for(let i=0;i<6;i++){host.send({t:'volley:input',x:1,z:0});await sleep(100);}await wait(()=>tv.state.s.g.players.find(p=>p.id===player.id).x>x+.5,'volley movement');
 await wait(()=>Math.abs(tv.state.s.g.players.find(p=>p.id===player.id).vx)<.05,'stale-input stop');host.send({t:'quit'});await wait(()=>tv.state.s.phase==='final','volley results');assert.ok(tv.state.s.results.every(r=>r.stats&&Number.isInteger(r.stats.passes)&&r.match?.complete===false),'authoritative partial match stats reach every result');assert.ok(tv.state.s.results.some(r=>r.stats.serves>0),'served balls are recorded');host.send({t:'start'});await wait(()=>tv.state.s.phase==='lobby','release check complete');
 console.log('PASS live volleyball: settings, asset-readiness protocol, human/three bots, countdown, authoritative movement, stale input stop, results and menu');
 host.send({t:'pick',game:'kart'});host.send({t:'start'});await wait(()=>tv.state.s.g?.kind==='kart','kart setup');
 assert.deepEqual(tv.state.s.g.lists.speeds.map(s=>s.name),['50cc','100cc','150cc'],'live speed menu names');
 for(let i=0;i<10&&tv.state.s.g.phase==='menu';i++){const before=JSON.stringify(tv.state.s.g),g=tv.state.s.g;if(g.step==='rules')host.send({t:'kmenu',a:'go'});else if(g.step==='driver')host.send({t:'kmenu',a:'start'});else if(g.step==='speed')host.send({t:'kmenu',a:'choose',v:'turbo'});else tv.send({t:'tv:key',k:'ok'});await wait(()=>JSON.stringify(tv.state.s.g)!==before,'kart menu advances');}
 assert.equal(tv.state.s.g.phase,'race');const raceId=tv.state.s.g.raceId,id=host.state.you.id;
 assert.equal(tv.state.s.g.speed,'turbo','150cc class reaches race start');
 host.send({t:'kin',raceId,seq:1,s:.6,g:true,b:false,d:false,i:false});await wait(()=>tv.messages.some(m=>m.t==='kin'&&m.p===id&&m.seq===1),'live steering relay');
 tv.send({t:'tv:game',k:'hud',raceId,list:[{p:id,item:'green',n:2,reserve:'banana',wrongWay:true}]});await wait(()=>host.messages.some(m=>m.t==='khud'&&m.h.reserve==='banana'&&m.h.wrongWay),'reserve item and wrong-way controller HUD');
 tv.send({t:'tv:game',k:'hud',raceId,list:[{p:id,item:'green',n:2,reserve:'banana',wrongWay:false}]});await wait(()=>host.messages.findLast(m=>m.t==='khud')?.h.wrongWay===false,'wrong-way warning clears');
 host.send({t:'net:ping',at:12345});await wait(()=>host.messages.some(m=>m.t==='net:pong'&&m.at===12345),'latency diagnostics response');
 const watcher=await client();watcher.send({t:'join',room:tv.state.s.code,name:'Rejoin check'});await wait(()=>host.state.s.players.some(p=>p.name==='Rejoin check'&&p.connected),'in-game player join');watcher.ws.close();await wait(()=>host.state.s.players.some(p=>p.name==='Rejoin check'&&!p.connected),'in-game disconnected roster status');
 host.send({t:'quit'});await wait(()=>tv.state.s.phase==='final','kart results');
 console.log('PASS live shared roster/disconnect state, Kario Mart settings, sequenced steering, reserve item HUD, diagnostics and game exit');
}finally{for(const ws of sockets)ws.terminate();}
