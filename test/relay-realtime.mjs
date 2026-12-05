// Offline two-isolate relay, with a shared in-memory SQL stand-in and 3ms DB calls.
// No credentials, remote databases or paid services are used.
import assert from 'node:assert/strict';
import {createRelay} from '../src/relay.js';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn){const deadline=Date.now()+6000;while(!fn()){if(Date.now()>deadline)throw Error('Relay timeout');await sleep(5);}}
function database(){let seq=0;const rooms=new Map(),conns=new Map(),messages=[];return async(text,p)=>{
 await sleep(3);
 if(text.startsWith('INSERT INTO cp_rooms')){if(rooms.has(p[0]))return [];rooms.set(p[0],p[1]);return [{code:p[0]}];}
 if(text.startsWith('SELECT owner,'))return rooms.has(p[0])?[{owner:rooms.get(p[0]),alive:1}]:[];
 if(text.startsWith('INSERT INTO cp_conns')){conns.set(p[0],{id:p[0],room:p[1],owner:p[2]});return [];}
 if(text.startsWith('INSERT INTO cp_msgs')){for(let i=0;i<p[0].length;i++)messages.push({id:++seq,dest:p[0][i],body:p[1][i]});return [];}
 if(text.startsWith('DELETE FROM cp_msgs WHERE dest = ANY')){const rows=[];for(let i=messages.length-1;i>=0;i--)if(p[0].includes(messages[i].dest))rows.push(...messages.splice(i,1));return rows;}
 if(text.startsWith('DELETE FROM cp_conns')){conns.delete(p[0]);return [];}
 if(text.startsWith('UPDATE cp_conns'))return [];
 if(text.startsWith('UPDATE cp_rooms SET beat'))return p[0].map(code=>({code}));
 if(text.startsWith('SELECT code, owner'))return p[0].map(code=>({code,owner:rooms.get(code)}));
 if(text.startsWith('SELECT id FROM cp_conns'))return p[0].filter(id=>conns.has(id)).map(id=>({id}));
 if(text.startsWith('DELETE FROM cp_msgs WHERE at'))return [];
 throw Error('Unhandled SQL '+text);
};}
function game(){let code=0;const tvs=new Map();return {newCode:()=>('Q'+String(++code).padStart(3,'0')),ensureRoom(){},roomExists:()=>true,send:(ws,m)=>ws.send(typeof m==='string'?m:JSON.stringify(m)),handleSocket(ws){let room;ws.addEventListener('close',()=>{});ws.addEventListener('message',({data})=>{const m=JSON.parse(data);if(m.t==='tv:hello'){room=m.room;tvs.set(room,ws);ws.send(JSON.stringify({t:'tv:room',code:room}));}if(m.t==='join'){room=m.room;ws.send(JSON.stringify({t:'joined'}));}if(m.t==='net:ping')ws.send(JSON.stringify({t:'net:pong',at:m.at}));if(m.t==='kin')tvs.get(room)?.send(JSON.stringify(m));});}};}
function client(relay){const handlers=new Map(),messages=[];const ws={readyState:1,bufferedAmount:0,addEventListener(t,f){const a=handlers.get(t)||[];a.push(f);handlers.set(t,a);},send(raw){messages.push(JSON.parse(raw));},close(){ws.readyState=3;for(const f of handlers.get('close')||[])f({});}};relay.attach(ws);return {messages,input:m=>{for(const f of handlers.get('message')||[])f({data:JSON.stringify(m)});},close:()=>ws.close()};}
async function measure(activePollMs){const sql=database(),a=createRelay({sql,game:game(),activePollMs}),b=createRelay({sql,game:game(),activePollMs}),tv=client(a),phones=Array.from({length:4},()=>client(b));
 try{tv.input({t:'tv:hello'});await until(()=>tv.messages.some(m=>m.t==='tv:room'));const room=tv.messages.find(m=>m.t==='tv:room').code;for(const p of phones)p.input({t:'join',room});await until(()=>phones.every(p=>p.messages.some(m=>m.t==='joined')));assert.ok(phones.every(p=>p.messages.some(m=>m.path==='database-relay')));
  const samples=[];for(let round=0;round<6;round++){const at=performance.now();for(const p of phones)p.input({t:'net:ping',at});await until(()=>phones.every(p=>p.messages.some(m=>m.t==='net:pong'&&m.at===at)));samples.push(performance.now()-at);}
  const p=phones[0];for(let i=0;i<200;i++)p.input({t:'kin',s:i/200,i:false});p.input({t:'kin',s:1,i:true});p.input({t:'kin',s:0,i:false});await until(()=>tv.messages.filter(m=>m.t==='kin').length>=3);assert.deepEqual(tv.messages.filter(m=>m.t==='kin').map(m=>m.i),[false,true,false],'cross-copy batching preserves item down/up');
  samples.sort((x,y)=>x-y);return {pollMs:activePollMs,medianRoundTripMs:Math.round(samples[3]),maxRoundTripMs:Math.round(samples.at(-1))};
 }finally{for(const p of phones)p.close();tv.close();await sleep(30);a.stop();b.stop();}}
const baseline=await measure(120),optimized=await measure(40);console.log(JSON.stringify({simulatedDatabaseCallMs:3,controllers:4,baseline,optimized}));
console.log('PASS real relay routing, concurrent remote controllers, serialized SQL batches and preserved button edges; timing is a local simulation, not a production measurement');
