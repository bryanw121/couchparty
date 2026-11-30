// Execute the actual browser transport state machine with paired RTC API doubles.
// This verifies ordering/fallback; it does not claim Safari or physical LAN testing.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
import vm from 'node:vm';
const code=fs.readFileSync('public/direct-kart.js','utf8'),dom=new JSDOM('<body/>',{runScripts:'outside-only'}),w=dom.window,pcs=new Map(),configurations=[];let serial=0,now=100;
w.setTimeout=()=>1;Object.defineProperty(w.performance,'now',{value:()=>now});
class Channel{label='couchparty-controls';readyState='connecting';bufferedAmount=0;blackhole=false;send(raw){if(this.readyState!=='open')throw Error('closed');if(!this.blackhole)this.other?.onmessage?.({data:raw});}close(){if(this.readyState==='closed')return;this.readyState='closed';this.onclose?.();if(this.other?.readyState!=='closed'){this.other.readyState='closed';this.other.onclose?.();}}}
class Peer{
 connectionState='new';remoteDescription=null;
 constructor(config){configurations.push(config);this.id=++serial;pcs.set(this.id,this);}
 createDataChannel(label,config){assert.equal(config.ordered,true);this.channel=new Channel();return this.channel;}
 async createOffer(){return {type:'offer',sdp:String(this.id)};}
 async createAnswer(){return {type:'answer',sdp:String(this.id)};}
 async setLocalDescription(d){this.localDescription=d;this.onicecandidate?.({candidate:{toJSON:()=>({candidate:'early-'+this.id})}});}
 async setRemoteDescription(d){this.remoteDescription=d;if(d.type==='offer'){this.other=pcs.get(Number(d.sdp));this.other.other=this;this.channel=new Channel();this.channel.other=this.other.channel;this.other.channel.other=this.channel;this.ondatachannel?.({channel:this.channel});}else{this.connectionState=this.other.connectionState='connected';this.channel.readyState=this.other.channel.readyState='open';this.channel.onopen?.();this.other.channel.onopen?.();}}
 async addIceCandidate(candidate){(this.candidates??=[]).push(candidate);}
 close(){if(this.closed)return;this.closed=true;this.connectionState='closed';this.channel?.close();this.onconnectionstatechange?.();}
}
w.RTCPeerConnection=Peer;w.eval(code);const phones=new Map(),applied=[],status=[],generations={},tv=w.CPDirectKart.tv({race:()=> 'race1',controlSession:id=>generations[id],signal:m=>phones.get(m.p).receive(m),input:(p,pad)=>{applied.push({p,pad});return true;}});
for(let i=0;i<4;i++){const id='p'+i,phone=w.CPDirectKart.phone({signal:m=>tv.receive({...m,p:id}),status:s=>status.push(s)});phones.set(id,phone);phone.start('race1');}
for(let i=0;i<25;i++)await Promise.resolve();
for(const [id,p]of phones){assert.equal(p.send({t:'kin',raceId:'race1',seq:1,s:.8,g:true,i:false}),true);assert.equal(applied.at(-1).p,id);assert.equal(applied.at(-1).pad.steer,.8);}
assert.equal(configurations.length,8);assert.ok(configurations.every(c=>c.iceServers.length===0),'direct transport contacts no external STUN/TURN service');
assert.ok([...pcs.values()].every(p=>p.candidates?.length===1),'ICE arriving before offer/answer is buffered and applied');
const p=phones.get('p0');p.send({t:'kin',raceId:'race1',seq:2,s:1,g:true,i:true});p.send({t:'kin',raceId:'race1',seq:3,s:0,g:false,i:false});assert.deepEqual(applied.slice(-2).map(v=>v.pad.item),[true,false]);
const length=applied.length;tv.server({t:'kin',p:'p0',raceId:'race1',seq:1,s:-1,g:true});tv.server({t:'kin',p:'p0',raceId:'old-race',seq:100,s:-1});assert.equal(applied.length,length,'late cloud input and old race cannot overwrite direct controls');
now+=700;assert.equal(p.send({t:'kin',raceId:'race1',seq:4,s:-.5}),false,'missing acknowledgments activate server fallback');assert.equal(applied.at(-1).pad.gas,false,'channel loss neutralizes held controls');tv.server({t:'kin',p:'p0',raceId:'race1',seq:4,s:-.5});assert.equal(applied.at(-1).pad.steer,-.5,'new fallback input is accepted');
generations.p0='rejoined';const refreshed=w.CPDirectKart.phone({signal:m=>tv.receive({...m,p:'p0',controlSession:'rejoined'}),status:s=>status.push(s)});phones.set('p0',refreshed);refreshed.start('race1','rejoined');for(let i=0;i<25;i++)await Promise.resolve();assert.equal(refreshed.send({t:'kin',raceId:'race1',seq:1,s:.25}),true);assert.equal(applied.at(-1).pad.steer,.25,'refresh accepts restarted input numbering');const count=applied.length;tv.server({t:'kin',p:'p0',raceId:'race1',seq:999,s:-1});assert.equal(applied.length,count,'packets from the old controller generation stay rejected');
assert.ok(status.some(s=>/direct/.test(s))&&status.some(s=>/fallback/.test(s)));for(const p of phones.values())p.stop();tv.stop();assert.ok([...pcs.values()].every(p=>p.closed));
const unavailable=new JSDOM('<body/>',{runScripts:'outside-only'});unavailable.window.eval(code);const fallback=unavailable.window.CPDirectKart.phone({signal(){throw Error('unsupported browser cannot signal');},status(){}});fallback.start('race1');assert.equal(fallback.send({t:'kin'}),false);fallback.stop();unavailable.window.close();dom.window.close();
const html=fs.readFileSync('public/play.html','utf8'),cloud=[],direct=[],context={K:{active:true,steerMode:'stick',stick:.7,autoGas:true,aim:'front',raceId:'race1'},Date,send:m=>cloud.push(m),window:{CPKartDirectPhone:{send(m){direct.push(m);return true;}}}};vm.createContext(context);vm.runInContext(html.slice(html.indexOf('function kartSend(force)'),html.indexOf('// Each control owns one pointer')),context);context.kartSend(true);assert.equal(cloud.length,0,'ready direct controls bypass the cloud hot path');context.window.CPKartDirectPhone.send=()=>false;context.kartSend(true);assert.equal(cloud.length,1);assert.ok(cloud[0].seq>direct[0].seq);assert.equal(cloud[0].raceId,'race1');
console.log('PASS four paired direct controllers, ordered button edges, input acknowledgments, stale-cloud/race rejection, neutral release, automatic server fallback and unsupported-browser fallback (RTC API fixtures)');
