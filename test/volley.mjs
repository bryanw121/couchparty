import assert from 'node:assert/strict';
import {createMatch,cleanInput,setInput,step,point,snapshot,landing} from '../src/games/volley-sim.js';
import {handleSocket} from '../src/game.js';
import {page,lobby,players} from '../scripts/party-review-fixtures.mjs';
const advance=(s,n)=>{for(let i=0;i<n;i++)step(s,1/60);};
const s=createMatch([{id:'human',name:'Bryan'}]);
assert.equal(s.players.filter(p=>p.bot).length,3);assert.deepEqual(s.players.map(p=>p.team),[0,1,0,1]);
const bad=cleanInput({x:Infinity,z:NaN,hit:'yes',jump:1,ax:100,az:null});assert.equal(bad.x,0);assert.equal(bad.z,0);assert.equal(bad.hit,false);assert.equal(bad.ax,1);
const diag=cleanInput({x:1,z:1});assert.ok(Math.hypot(diag.x,diag.z)<=1.000001);
advance(s,181);assert.equal(s.phase,'serve');assert.equal(s.serverId,'human');setInput(s,'human',{serve:true,serveRound:s.serveRound});step(s);assert.equal(s.phase,'rally');assert.ok(s.ball.vx>0);assert.equal(s.call,'Serve');
setInput(s,'human',{x:1,z:0});const old=s.players[0].x;advance(s,20);assert.ok(s.players[0].x>old);
advance(s,50);assert.ok(Math.abs(s.players[0].vx)<.04,'stale touch stops movement');
const setup=()=>{const m=createMatch([{id:'human'}]);m.phase='rally';m.lastPlayer=null;m.players[0].x=-4;m.players[0].z=0;Object.assign(m.ball,{x:-3.6,y:1.5,z:0,vx:0,vy:0,vz:0});return m;};
const center=setup();setInput(center,'human',{hit:true});step(center);assert.equal(center.call,'Pass');assert.equal(center.ball.vz,0);
const centerTarget=landing(center.ball);assert.ok(Math.abs(centerTarget.x-4.7)<.05);assert.equal(centerTarget.z,0,'no aim keeps the safe deep-middle target');
const hit=setup();setInput(hit,'human',{hit:true,ax:.8,az:-.6});step(hit);assert.equal(hit.call,'Pass');assert.ok(hit.ball.vx>0);
const target=landing(hit.ball);assert.ok(Math.abs(target.x-(4.7+.8*2.8))<.05,'aim depth moves the target deep');assert.ok(Math.abs(target.z-(-.6*3.6))<.05,'aim lane moves the target sideways');
const short=setup();setInput(short,'human',{hit:true,ax:-1,az:1});step(short);const shortTarget=landing(short.ball);assert.ok(shortTarget.x>1.5&&shortTarget.x<2.2);assert.ok(shortTarget.z<=4.5,'full aim stays inside the sideline');
const airborne=setup();airborne.players[0].y=.8;airborne.ball.y=2.8;setInput(airborne,'human',{hit:true});step(airborne);assert.equal(airborne.call,'Perfect spike!','a press right at contact is a perfect spike');assert.equal(airborne.players[0].action,'Spike!');assert.ok(airborne.ball.vx>hit.ball.vx);
const lowAir=setup();lowAir.players[0].y=.8;setInput(lowAir,'human',{hit:true});step(lowAir);assert.equal(lowAir.call,'Pass','a contact below the head must not play an overhead spike');
const set=setup();setInput(set,'human',{set:true});step(set);assert.equal(set.call,'Set');assert.ok(landing(set.ball).x<0,'set stays on own side toward teammate');
const dive=setup();dive.ball.y=.6;dive.ball.x=-2.3;setInput(dive,'human',{dive:true,hit:true});step(dive);assert.equal(dive.call,'Diving save!','dive cooldown must not prevent the simultaneous saving contact');
const block=setup();block.players[0].x=-.55;block.players[0].y=.8;Object.assign(block.ball,{x:-.2,y:2.7,vx:-8});step(block);assert.equal(block.call,'Block!');assert.ok(block.ball.vx>0);
const net=setup();Object.assign(net.ball,{x:-.02,y:1.4,vx:8});step(net);assert.ok(net.ball.vx<0,'net reflects low shots');
const floor=setup();Object.assign(floor.ball,{x:3,y:.23,vy:-5,z:2});step(floor);assert.deepEqual(floor.score,[1,0]);assert.equal(floor.phase,'point');const score=[...floor.score];point(floor,0,'again');assert.deepEqual(floor.score,score,'a point is counted once');
const out=setup();Object.assign(out.ball,{x:12,y:.23,vy:-5});out.lastTeam=0;step(out);assert.equal(out.score[1],1,'last toucher loses an out ball');
const touches=setup();touches.lastTeam=0;touches.lastPlayer='mate';touches.touches=3;setInput(touches,'human',{hit:true});step(touches);assert.equal(touches.score[1],1);assert.match(touches.call,/Four touches/);
const win=setup();win.score=[6,6];point(win,0,'down');assert.equal(win.phase,'point','must win by two');win.phase='rally';point(win,0,'down');assert.equal(win.phase,'finished');assert.equal(win.winner,0);
const jump=setup();jump.ball.y=30;setInput(jump,'human',{jump:true});step(jump);assert.ok(jump.players[0].y>0);advance(jump,85);assert.equal(jump.players[0].y,0);
const allBots=createMatch();let maxHits=0;
for(let i=0;i<60*180&&allBots.phase!=='finished';i++){step(allBots);maxHits=Math.max(maxHits,allBots.players.reduce((n,p)=>n+p.hits,0));assert.ok(allBots.players.every(p=>[p.x,p.y,p.z].every(Number.isFinite)));}
assert.ok(maxHits>8,'bots make contact rather than just watch the serve');assert.ok(allBots.score.reduce((a,b)=>a+b,0)>2,'bot match progresses');
assert.equal(snapshot(allBots).players.some(p=>'input' in p),false);

class Client{readyState=1;messages=[];listeners=new Map();constructor(){handleSocket(this);}addEventListener(t,fn){this.listeners.set(t,fn);}send(v){this.messages.push(JSON.parse(v));}input(v){this.listeners.get('message')({data:JSON.stringify(v)});}get state(){return this.messages.findLast(m=>m.t==='state');}close(){this.readyState=3;this.listeners.get('close')();}}
const tv=new Client();tv.input({t:'tv:hello'});const room=tv.messages.find(m=>m.t==='tv:room').code;
const phones=Array.from({length:5},(_,i)=>{const p=new Client();p.input({t:'join',room,name:'P'+i});return p;});
const host=phones[0];host.input({t:'pick',game:'volley'});host.input({t:'set',game:'volley',key:'points',value:15});assert.equal(tv.state.s.settings.volley.points,7,'settings belong inside game setup');host.input({t:'start'});assert.equal(tv.state.s.phase,'setup');host.input({t:'start'});assert.equal(tv.state.s.phase,'setup','duplicate start cannot skip setup');
phones[1].input({t:'set',game:'volley',key:'points',value:15});assert.equal(tv.state.s.settings.volley.points,7);
host.input({t:'set',game:'volley',key:'points',value:11});host.input({t:'deal'});assert.equal(tv.state.s.g.kind,'volley');assert.equal(tv.state.s.g.target,11);assert.equal(tv.state.s.g.players.length,4);assert.equal(phones[4].state.you.g.playing,false);
assert.equal(tv.state.s.g.phase,'loading','the first serve must wait for detailed character assets');phones[1].input({t:'tv:game',a:'volley:ready'});assert.equal(tv.state.s.g.phase,'loading','phones cannot announce TV renderer readiness');tv.input({t:'tv:game',a:'volley:ready'});assert.equal(tv.state.s.g.phase,'countdown');
const guestId=phones[1].state.you.id;phones[1].close();assert.equal(tv.state.s.g.players.find(p=>p.id===guestId).bot,true,'bot takes over disconnected seat');const returning=new Client();returning.input({t:'join',room,pid:guestId,name:'Return'});assert.equal(tv.state.s.g.players.find(p=>p.id===guestId).bot,false);
host.input({t:'quit'});assert.equal(tv.state.s.phase,'final');assert.equal(tv.state.s.results.length,4);host.input({t:'start'});assert.equal(tv.state.s.phase,'lobby');for(const p of [host,...phones.slice(2),returning])p.close();tv.close();

const games=[...lobby.games,{id:'volley',name:'Bolleyvall',min:1,max:4,options:{points:[7,11,15]}}],vl={...lobby,games,selected:'volley',settings:{...lobby.settings,volley:{points:11}}};
for(const surface of ['tv','play']){const p=page(surface);try{
 const render=surface==='tv'?s=>p.w.reviewRender(s):s=>p.w.render(s,{...players[0],g:{playing:true,team:0}});
 render({...vl,phase:'setup'});assert.match(p.w.document.body.textContent,/Bolleyvall/);
 if(surface==='play'){assert.equal(p.w.document.getElementById('startBtn').textContent,'Take the court');assert.match(p.w.document.getElementById('tableOpts').textContent,/11/);}
 render({...vl,phase:'game',g:snapshot(s)});const frame=p.w.document.querySelector('#volley iframe');assert.ok(frame);render({...vl,phase:'game',g:snapshot(s)});assert.equal(p.w.document.querySelector('#volley iframe'),frame,'snapshot updates do not replace controls/court');
 render(vl);assert.equal(p.w.document.querySelector('#volley iframe'),null,'leaving destroys the frame and any held input');assert.deepEqual(p.errors,[]);
 const results=[{id:players[1].id,name:'Mia',color:players[1].color,team:1,score:7,unit:'points'},{id:players[0].id,name:'Bryan',color:players[0].color,team:0,score:4,unit:'points'}];render({...vl,phase:'final',results});assert.match(p.w.document.getElementById(surface==='tv'?'winner':'finalTitle').textContent,/Coral wins/,'results announce the winning team');
 }finally{p.close();}}
console.log('PASS volleyball: deterministic physics, aiming, pass/set/spike/block, net/out/scoring, win-by-two, stale inputs, bot rallies, setup/host permissions, four seats/spectators, reconnect takeover and actual TV/phone lifecycle');
