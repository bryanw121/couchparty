import assert from 'node:assert/strict';
import {handleSocket} from '../src/game.js';
class Client{readyState=1;messages=[];listeners=new Map();constructor(){handleSocket(this);}addEventListener(t,f){this.listeners.set(t,f);}send(raw){this.messages.push(JSON.parse(raw));}input(m){this.listeners.get('message')({data:JSON.stringify(m)});}get state(){return this.messages.findLast(m=>m.t==='state');}close(){this.readyState=3;this.listeners.get('close')?.();}}
const tv=new Client();tv.input({t:'tv:hello'});const room=tv.messages.find(m=>m.t==='tv:room').code,secondary=new Client();secondary.input({t:'tv:hello',room});
const players=Array.from({length:5},(_,i)=>{const p=new Client();p.input({t:'join',room,name:'P'+i});return p;}),host=players[0];
let activeHost=host;
try{
 host.input({t:'pick',game:'kart'});host.input({t:'start'});
 for(let i=0;i<10&&tv.state.s.g.phase==='menu';i++){const g=tv.state.s.g;if(g.step==='rules')host.input({t:'kmenu',a:'go'});else if(g.step==='driver')host.input({t:'kmenu',a:'start'});else tv.input({t:'tv:key',k:'ok'});}
 assert.equal(tv.state.s.g.phase,'race');const raceId=tv.state.s.g.raceId,id=host.state.you.id,signal={t:'rtc:signal',raceId,session:'session12345',kind:'offer',data:{type:'offer',sdp:'fixture'}};
 tv.input({t:'tv:game',k:'hud',raceId,list:[{p:id,item:'green',n:2,reserve:'banana',wrongWay:true}]});assert.equal(host.messages.at(-1).t,'khud');assert.equal(host.messages.at(-1).h.reserve,'banana','reserve item reaches the player through the real server');assert.equal(host.messages.at(-1).h.wrongWay,true,'wrong-direction alert reaches the driver phone');
 host.input({...signal,p:'forged-id'});assert.equal(tv.messages.at(-1).p,id,'server supplies authenticated player ID');assert.equal(secondary.messages.at(-1).t,'state','only primary TV negotiates direct inputs');
 const count=tv.messages.length;players[4].input(signal);host.input({...signal,raceId:'old-race'});host.input({...signal,data:{sdp:'x'.repeat(33000)}});assert.equal(tv.messages.length,count,'spectators, stale races and oversized payloads cannot signal');
 const reply={...signal,p:id,kind:'answer',data:{type:'answer',sdp:'fixture'}};secondary.input(reply);assert.notEqual(host.messages.at(-1).t,'rtc:signal','secondary TV cannot answer for primary');tv.input(reply);assert.equal(host.messages.at(-1).kind,'answer');assert.equal(players[1].messages.at(-1).t,'state','answer is private to requesting player');
 host.input({t:'kin',raceId,seq:9,s:.6,g:true});assert.equal(tv.messages.at(-1).seq,9);assert.equal(tv.messages.at(-1).raceId,raceId);const n=tv.messages.length;host.input({t:'kin',raceId:'stale',seq:10,s:-1});assert.equal(tv.messages.length,n,'fallback controls are race scoped');
 const oldGeneration=host.state.you.controlSession,returning=new Client();activeHost=returning;returning.input({t:'join',room,pid:id,name:'Returned'});assert.notEqual(returning.state.you.controlSession,oldGeneration);const stale=tv.messages.length;host.input({t:'kin',raceId,seq:100,s:-1});assert.equal(tv.messages.length,stale,'replaced WebSocket cannot send controls');returning.input({t:'kin',raceId,seq:1,s:.25});assert.equal(tv.messages.at(-1).controlSession,returning.state.you.controlSession);
 returning.input({t:'quit'});const end=tv.messages.length;returning.input(signal);assert.equal(tv.messages.length,end,'negotiation ends with the race');
 console.log('PASS actual room/race signaling: authenticated IDs, four racer seats, primary TV, private answers, size limits, stale-race rejection and sequenced server fallback');
}finally{activeHost.input({t:'quit'});activeHost.close();for(const p of players)p.close();secondary.close();tv.close();}
