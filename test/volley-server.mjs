// Real HTTP + WebSocket smoke test against our own temporary local server.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import net from 'node:net';
import {WebSocket} from 'ws';
const reserve=net.createServer();await new Promise(r=>reserve.listen(0,'127.0.0.1',r));const port=reserve.address().port;await new Promise(r=>reserve.close(r));
const child=spawn(process.execPath,['src/local.js'],{env:{...process.env,PORT:String(port)},windowsHide:true,stdio:['ignore','pipe','pipe']});
let log='';child.stdout.on('data',d=>log+=d);child.stderr.on('data',d=>log+=d);
const sockets=[],base='http://127.0.0.1:'+port,sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function wait(fn,label){const deadline=Date.now()+8000;while(Date.now()<deadline){if(await fn())return;await sleep(30);}throw Error(label+' timed out: '+log.slice(-1000));}
async function client(){const ws=new WebSocket('ws://127.0.0.1:'+port+'/ws');const c={ws,messages:[],send:m=>ws.send(JSON.stringify(m)),get state(){return this.messages.findLast(m=>m.t==='state');}};sockets.push(ws);ws.on('message',d=>{const m=JSON.parse(d.toString());c.messages.push(m);if(m.t==='ping')c.send({t:'pong'});});await new Promise((r,j)=>{ws.once('open',r);ws.once('error',j);});return c;}
try{
 await wait(()=>log.includes('CouchParty running'),'local server');
 assert.equal((await fetch(base+'/health')).status,200);
 for(const path of ['/volley','/volley-solo']){const r=await fetch(base+path),body=await r.text();assert.equal(r.status,200);assert.match(body,/Bolleyvall/);assert.ok(!body.includes('/*VOLLEY_BOOT*/'));assert.ok(!body.includes('__KART_REF__'),'local court boot script has a resolved asset reference');assert.match(body,/volley-/);}
 const control=await fetch(base+'/game-assets/web-dist/volley-controller.js?ref=main');assert.match(control.headers.get('content-type'),/javascript/);assert.ok((await control.text()).length>3000);
 const view=await fetch(base+'/game-assets/web-dist/volley-view.js?ref=main');assert.equal(view.status,200);assert.ok((await view.text()).length>100000);
 const model=await fetch(base+'/game-assets/public/volley-assets/athlete-male.glb?ref=main');assert.equal(model.status,200);assert.equal(model.headers.get('content-type'),'model/gltf-binary');assert.equal(Buffer.from(await model.arrayBuffer()).toString('ascii',0,4),'glTF');
 for(const gender of ['male','female']){const r=await fetch(base+'/game-assets/public/volley-assets/anime-athlete-'+gender+'.glb?ref=main');assert.equal(r.status,200);assert.equal(r.headers.get('content-type'),'model/gltf-binary');assert.equal(Buffer.from(await r.arrayBuffer()).toString('ascii',0,4),'glTF');}
 assert.equal((await fetch(base+'/volley-solo?models=anime')).status,200);
 const tv=await client();tv.send({t:'tv:hello'});await wait(()=>tv.state,'TV state');const room=tv.state.s.code;
 const phone=await client();phone.send({t:'join',room,name:'Smoke test'});await wait(()=>phone.state?.you,'joined host');const id=phone.state.you.id;
 phone.send({t:'pick',game:'volley'});phone.send({t:'start'});await wait(()=>tv.state.s.phase==='setup','volleyball setup');phone.send({t:'deal'});await wait(()=>tv.state.s.g?.phase==='loading','volleyball model loading');tv.send({t:'tv:game',a:'volley:ready'});await wait(()=>tv.state.s.g?.phase==='countdown','volleyball countdown');assert.equal(tv.state.s.g.players.filter(p=>p.bot).length,3);
 await wait(()=>tv.state.s.g?.phase==='serve','waiting for human serve');assert.equal(tv.state.s.g.serverId,id);await sleep(1100);assert.equal(tv.state.s.g.phase,'serve','no auto-serve timeout');phone.send({t:'volley:input',serve:true,serveRound:tv.state.s.g.serveRound});await wait(()=>tv.state.s.g?.phase==='rally','manual serve');const before=tv.state.s.g.players.find(p=>p.id===id).x;
 for(let i=0;i<6;i++){phone.send({t:'volley:input',x:1,z:0});await sleep(100);}
 await wait(()=>tv.state.s.g.players.find(p=>p.id===id).x>before+1,'authoritative movement');
 await wait(()=>Math.abs(tv.state.s.g.players.find(p=>p.id===id).vx)<.05,'stale network input stops motion');
 phone.send({t:'quit'});await wait(()=>tv.state.s.phase==='final','results');assert.ok(tv.state.s.results.every(r=>r.unit==='points'&&r.stats&&Number.isInteger(r.stats.serves)&&r.match&&r.match.complete===false));assert.ok(tv.state.s.results.some(r=>r.stats.serves>0),'server preserves counted serves in end results');
 phone.send({t:'start'});await wait(()=>tv.state.s.phase==='lobby','return to picker');
 console.log('PASS real HTTP/WebSocket server: volleyball pages/assets, host setup, one human + three bots, countdown/serve, authoritative movement, stale input stop, results and lobby');
}finally{for(const ws of sockets)ws.terminate();child.kill();await new Promise(r=>{if(child.exitCode!==null)r();else child.once('exit',r);});}
