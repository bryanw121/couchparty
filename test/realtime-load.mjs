import assert from 'node:assert/strict';
import {handleSocket} from '../src/game.js';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
class Client{
 readyState=1;messages=[];listeners=new Map();bytes=0;
 constructor(){handleSocket(this);}
 addEventListener(t,f){this.listeners.set(t,f);}
 send(raw){this.bytes+=Buffer.byteLength(raw);this.messages.push(JSON.parse(raw));}
 input(m){this.listeners.get('message')({data:JSON.stringify(m)});}
 get state(){return this.messages.findLast(m=>m.t==='state');}
 close(){this.readyState=3;this.listeners.get('close')?.();}
}
function room(frames,count){const tv=new Client();tv.input({t:'tv:hello',frames});const code=tv.messages.find(m=>m.t==='tv:room').code;const phones=Array.from({length:count},(_,i)=>{const p=new Client();p.input({t:'join',room:code,name:'P'+i,frames});return p;});phones[0].input({t:'pick',game:'volley'});phones[0].input({t:'start'});phones[0].input({t:'deal'});tv.input({t:'tv:game',a:'volley:ready'});return {tv,phones,clients:[tv,...phones]};}
for(const count of [1,4,8]){
 const legacy=room(0,count),fast=room(1,count),rooms=[legacy,fast];
 try{
  for(const r of rooms)for(const c of r.clients){c.bytes=0;c.messages=[];}
  for(let tick=0;tick<40;tick++){for(const r of rooms)for(const p of r.phones)p.input({t:'volley:input',x:tick%2?1:-1,z:.25,pass:tick%10===0});await sleep(25);}
  const legacyBytes=legacy.clients.reduce((n,c)=>n+c.bytes,0),fastBytes=fast.clients.reduce((n,c)=>n+c.bytes,0),frames=fast.tv.messages.filter(m=>m.t==='volley:frame');
  console.log(JSON.stringify({controllers:count,legacyBytes,optimizedBytes:fastBytes,reductionPercent:Math.round((1-fastBytes/legacyBytes)*100),tvFrames:frames.length}));
  assert.ok(frames.length>=20,'TV receives compact frames at an interactive rate');if(count>=4)assert.ok(fastBytes<legacyBytes*.7,'concurrent controllers use substantially less aggregate traffic');else assert.ok(fastBytes<legacyBytes*1.5,'higher TV update rate stays within a bounded one-controller budget');assert.ok(fast.tv.messages.every(m=>m.t!=='state'),'room/menu payload is not repeated with every frame');assert.ok(fast.phones.every(p=>p.messages.some(m=>m.t==='volley:frame'&&!m.g.ball)));
  fast.phones[0].input({t:'net:ping',at:123.4});assert.equal(fast.phones[0].messages.at(-1).at,123.4);fast.phones[0].input({t:'quit'});assert.equal(fast.tv.state.s.phase,'final','compact frames preserve reliable end-game transition');
 }finally{for(const r of rooms){r.phones[0].input({t:'quit'});for(const c of r.clients)c.close();}}
}
console.log('PASS concurrent rooms with 1, 4 and 8 controllers; reliable transitions and full-path timing replies');
