import assert from 'node:assert/strict';
import {handleSocket,ensureRoom} from '../src/game.js';
import {createGameClock} from '../src/game-clock.js';
import {controllerFrame} from '../src/realtime.js';
import {page,lobby,poker,privatePoker,players} from '../scripts/party-review-fixtures.mjs';
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
class Client{readyState=1;messages=[];listeners=new Map();constructor(){handleSocket(this);}addEventListener(t,f){this.listeners.set(t,f);}send(raw){this.messages.push(JSON.parse(raw));}input(m){this.listeners.get('message')({data:JSON.stringify(m)});}get state(){return this.messages.findLast(m=>m.t==='state');}close(){this.readyState=3;this.listeners.get('close')?.();}}
const tv=new Client();tv.input({t:'tv:hello'});const code=tv.messages.find(m=>m.t==='tv:room').code;
const ps=Array.from({length:3},(_,i)=>{const p=new Client();p.input({t:'join',room:code,name:'Player '+i});return p;});const host=ps[0],guest=ps[1],other=ps[2],room=ensureRoom(code);
try{
 host.input({t:'start'});host.input({t:'deal'});guest.input({t:'game:pause',paused:true});
 assert.equal(room.paused,true);assert.equal(tv.state.s.pausedBy,guest.state.you.id);
 await sleep(580);assert.equal(room.game.pub().hands,0,'paused first-deal timer cannot fire');
 other.input({t:'game:pause',paused:false});assert.equal(room.paused,true,'unrelated guest cannot resume');
 host.input({t:'game:pause',paused:false});await sleep(530);assert.equal(room.game.pub().hands,1);
 guest.input({t:'game:pause',paused:true});const frozen=room.game.pub().turnEndsIn,pot=room.game.pub().pot;
 await sleep(110);assert.equal(room.game.pub().turnEndsIn,frozen,'poker deadline freezes');
 const acting=ps.find(p=>p.state.you.g.myTurn);acting.input({t:'act',a:'fold'});assert.equal(room.game.pub().pot,pot);assert.equal(room.game.pub().seats.filter(s=>s.folded).length,0,'actions rejected while paused');
 guest.input({t:'game:pause',paused:false});await sleep(40);assert.ok(room.game.pub().turnEndsIn<frozen);
 host.input({t:'quit'});assert.equal(tv.state.s.paused,false);host.input({t:'start'});
 host.input({t:'pick',game:'volley'});host.input({t:'start'});host.input({t:'deal'});tv.input({t:'tv:game',a:'volley:ready'});await sleep(70);
 guest.input({t:'game:pause',paused:true});const volley=room.game.pub();await sleep(100);assert.deepEqual(room.game.pub(),volley,'volleyball simulation and countdown freeze');
 assert.equal(controllerFrame(volley).paused,true);assert.equal('serveRound' in controllerFrame(volley),true);
 guest.close();host.input({t:'game:pause',paused:false});assert.equal(room.paused,false,'host can resume after pausing player disconnects');await sleep(50);assert.ok(room.game.pub().time>volley.time);
 host.input({t:'quit'});host.input({t:'start'});host.input({t:'pick',game:'kart'});host.input({t:'start'});
 for(let i=0;i<10&&tv.state.s.g.phase==='menu';i++){const g=tv.state.s.g;if(g.step==='rules')host.input({t:'kmenu',a:'go'});else if(g.step==='driver')host.input({t:'kmenu',a:'start'});else tv.input({t:'tv:key',k:'ok'});}
 assert.equal(tv.state.s.g.phase,'race');const generation=host.state.you.controlSession;host.input({t:'game:pause',paused:true});assert.notEqual(host.state.you.controlSession,generation,'pause invalidates stale direct-channel generation');const count=tv.messages.filter(m=>m.t==='kin').length;
 other.input({t:'kin',s:1,g:true});assert.equal(tv.messages.filter(m=>m.t==='kin').length,count,'paused kart inputs never relay');tv.input({t:'game:pause',paused:false});assert.equal(room.paused,false,'TV can resume');
 tv.input({t:'quit'});assert.equal(room.phase,'game','TV cannot end a race that is not paused');host.input({t:'game:pause',paused:true});other.input({t:'quit'});assert.equal(room.phase,'game','guests cannot end the race');
 tv.input({t:'quit'});assert.notEqual(room.phase,'game','TV can end a paused race');assert.equal(room.paused,false);
}finally{host.input({t:'quit'});for(const p of ps)if(p.readyState===1)p.close();tv.close();}
for(const surface of ['play','tv']){
 const fixture=page(surface);try{
  const s={...lobby,phase:'game',g:poker,paused:false};const render=state=>surface==='tv'?fixture.w.reviewRender(state):fixture.w.render(state,{...players[0],g:privatePoker});
  render(s);const button=fixture.w.document.querySelector('.cp-pause-button');assert.equal(button.hidden,false);
  const sent=[];fixture.sockets[0].send=raw=>sent.push(JSON.parse(raw));button.click();assert.equal(sent.at(-1).t,'game:pause');
  render({...s,paused:true,pausedBy:'p1'});assert.equal(fixture.w.document.querySelector('.cp-pause-cover').hidden,false);fixture.w.document.querySelector('.cp-reset-input').click();assert.match(fixture.w.document.querySelector('.cp-pause-status').textContent,/Controls reset/);
  fixture.w.document.querySelector('.cp-resume').click();assert.equal(sent.at(-1).paused,false);render(s);assert.equal(fixture.w.document.querySelector('.cp-pause-cover').hidden,true);assert.deepEqual(fixture.errors,[]);
 }finally{fixture.close();}
}
const clock=createGameClock();let fired=false;clock.setTimeout(()=>fired=true,50);clock.setPaused(true);const time=clock.now();await sleep(80);assert.equal(clock.now(),time);assert.equal(fired,false);clock.setPaused(false);await sleep(65);assert.equal(fired,true);
console.log('PASS shared pause/resume authority, disconnect recovery, frozen poker deadlines and volleyball state, neutral kart relay, real phone/TV pause/reset UI');
