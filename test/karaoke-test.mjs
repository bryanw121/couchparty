import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {handleSocket} from '../src/game.js';

// Signaling: phones only reach the first TV, answers stay private, and the server supplies the player ID.
class Client{readyState=1;messages=[];listeners=new Map();constructor(){handleSocket(this);}addEventListener(t,f){this.listeners.set(t,f);}send(raw){this.messages.push(JSON.parse(raw));}input(m){this.listeners.get('message')({data:JSON.stringify(m)});}signals(){return this.messages.filter(m=>m.t==='mic:signal');}close(){this.readyState=3;this.listeners.get('close')?.();}}
const tv=new Client();tv.input({t:'tv:hello'});const room=tv.messages.find(m=>m.t==='tv:room').code;
const spare=new Client();spare.input({t:'tv:hello',room});
const a=new Client(),b=new Client();for(const c of [a,b])c.input({t:'join',room,name:'Singer'});
const id=a.messages.find(m=>m.t==='joined').pid,offer={t:'mic:signal',session:'session12345',kind:'offer',data:{type:'offer',sdp:'x'}};
a.input({...offer,p:'forged'});assert.equal(tv.signals().at(-1).p,id);assert.equal(spare.signals().length,0);assert.equal(b.signals().length,0);
for(const bad of [{session:'x'},{kind:'answer'},{data:null},{data:{sdp:'x'.repeat(33000)}}])a.input({...offer,...bad});
assert.equal(tv.signals().length,1,'malformed, oversized and wrong-direction signals are dropped');
spare.input({...offer,p:id,kind:'answer'});assert.equal(a.signals().length,0);
tv.input({...offer,p:id,kind:'answer'});assert.equal(a.signals().length,1);assert.equal(b.signals().length,0);
// The backup route: the voice reaches only the first TV, marked with the sender's real ID, and settings pass both ways.
const sound={t:'mic:audio',session:'session12345',rate:24000,d:'AAAA'},heard=c=>c.messages.filter(m=>m.t==='mic:audio');
a.input({...sound,p:'forged'});assert.equal(heard(tv).at(-1).p,id);assert.equal(heard(spare).length+heard(b).length,0);
for(const bad of [{d:'x'.repeat(3001)},{d:5},{rate:1},{session:null}])a.input({...sound,...bad});tv.input(sound);assert.equal(heard(tv).length,1);
tv.bufferedAmount=30000;a.input(sound);assert.equal(heard(tv).length,1,'sound is dropped, not queued, when the TV falls behind');tv.bufferedAmount=0;
a.input({...offer,kind:'data',data:{a:'pong'}});assert.equal(tv.signals().at(-1).kind,'data');tv.input({...offer,p:id,kind:'data',data:{a:'ping'}});assert.equal(a.signals().at(-1).kind,'data');
// The karaoke page was reloaded but the server never heard the old one close: everything must go to the new page.
spare.input({t:'song:hello'});const before=[tv.signals().length,heard(tv).length];a.input(offer);a.input(sound);
assert.deepEqual([tv.signals().length,heard(tv).length],before);assert.equal(spare.signals().at(-1).p,id);assert.equal(heard(spare).length,1);
const answers=a.signals().length;tv.input({...offer,p:id,kind:'answer'});assert.equal(a.signals().length,answers);spare.input({...offer,p:id,kind:'answer'});assert.equal(a.signals().length,answers+1);
spare.close();a.input(sound);assert.equal(heard(tv).length,before[1]+1,'the page still open takes over again');
for(const c of [a,b,tv,spare])c.close();

// Clap test: claps in a reverberant, noisy room with the TV's copy at a known delay.
const window={};vm.runInNewContext(fs.readFileSync(new URL('../public/karaoke-clap.js',import.meta.url),'utf8'),{window,Float32Array,Math});
const rate=48000;
let seed=7;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x3fffffff-1;};
function room_(delay,level,{noise=.0005,jitter=0}={}){
  const out=new Float32Array(rate*8);
  const clap=(at,gain)=>{for(let i=0;i<rate*.4;i++){const t=i/rate;out[Math.round(at*rate)+i]+=gain*rnd()*(Math.exp(-t/.002)+.06*Math.exp(-t/.07));}};
  for(let k=0;k<6;k++){const at=.6+k*1.13;clap(at,.6);if(level)clap(at+(delay+rnd()*jitter)/1000,level);}
  for(let i=0;i<out.length;i++)out[i]+=rnd()*noise;
  return out;
}
for(const delay of [40,75,137,260,480])for(const level of [.06,.25,.7]){
  const r=window.CPClap.measure(room_(delay,level,{jitter:3}),rate);
  assert.ok(r.ms!==null&&Math.abs(r.ms-delay)<=6,`${delay} ms at ${level} measured ${r.ms}`);
}
for(let i=0;i<20;i++)assert.equal(window.CPClap.measure(room_(0,0),rate).ms,null,'no TV copy must not produce a number');
assert.equal(window.CPClap.measure(new Float32Array(rate),rate).ms,null);

// Auto-tune: off-key voices land on the nearest semitone, and the voice is barely held back.
let Tune;vm.runInNewContext(fs.readFileSync(new URL('../public/karaoke-tune.js',import.meta.url),'utf8'),{sampleRate:rate,Float32Array,Math,AudioWorkletProcessor:class{},registerProcessor:(_,c)=>{Tune=c;}});
const voice=hz=>i=>{let v=0;for(let h=1;h<9;h++)v+=Math.sin(2*Math.PI*hz*h*i/rate)/h;return v*.2;};
function tuned(make){const node=new Tune(),out=new Float32Array(rate*2-rate*2%128);let lag=0;for(let at=0;at<out.length;at+=128){const block=new Float32Array(128);node.process([[Float32Array.from(block,(_,i)=>make(at+i))]],[[block]]);out.set(block,at);lag=Math.max(lag,node.lag);}return {out,ms:lag/rate*1000};}
function strength(x,hz){let a=0,b=0;for(let i=rate;i<x.length;i++){a+=x[i]*Math.cos(2*Math.PI*hz*i/rate);b+=x[i]*Math.sin(2*Math.PI*hz*i/rate);}return Math.hypot(a,b)*2/(x.length-rate);}
for(const [sung,note] of [[107.5,110],[226,220],[430,440],[452,440],[650,659.26]]){
  const {out,ms}=tuned(voice(sung));
  assert.ok(strength(out,note)>.14,`${sung} Hz should be pulled to ${note} Hz: ${strength(out,note)}`);
  assert.ok(ms<13,`auto-tune held the voice back ${ms} ms`);
  let step=0;for(let i=rate;i<out.length;i++)step=Math.max(step,Math.abs(out[i]-out[i-1]));let own=0;for(let i=1;i<rate;i++)own=Math.max(own,Math.abs(voice(note)(i)-voice(note)(i-1)));
  assert.ok(step<own*1.5,`splices must not click at ${sung} Hz: ${step} vs ${own}`);
}
// Backup route sound: arrives whole on a steady connection, and a stall never leaves the voice late.
{
  const parts={};vm.runInNewContext(fs.readFileSync(new URL('../public/karaoke-relay.js',import.meta.url),'utf8'),{sampleRate:rate,Float32Array,Int16Array,Math,AudioWorkletProcessor:class{constructor(){this.port={postMessage:m=>this.sent?.push(m)};}},registerProcessor:(n,c)=>{parts[n]=c;}});
  function relay(lateness){
    const send=new parts['cp-send'](),receive=new parts['cp-receive'](),air=[],out=[],wait=[];send.sent=[];
    for(let at=0;at<rate*6;at+=128){
      send.process([[Float32Array.from({length:128},(_,i)=>.5*Math.sin(2*Math.PI*440*(at+i)/rate))]]);
      for(const m of send.sent.splice(0))air.push([Math.max(at/48+lateness(at/48),air.at(-1)?.[0]||0),m]);
      while(air[0]?.[0]<=at/48)receive.port.onmessage({data:air.shift()[1]});
      const block=new Float32Array(128);receive.process([],[[block]]);out.push(...block);wait.push(receive.waiting());
    }
    return {out,wait};
  }
  const steady=relay(()=>40),jumpy=relay(t=>40+(t*7919%40)),stalled=relay(t=>t>2000&&t<2400?2440-t:40);
  // Share of the last five seconds that is sound rather than gaps, and how far the pitch strays.
  const whole=x=>{let on=0,n=0;for(let i=rate;i+480<=x.length;i+=480){n++;let s=0;for(let k=i;k<i+480;k++)s+=x[k]*x[k];if(Math.sqrt(s/480)>.33)on++;}return on/n;};
  const pitch=x=>{let n=0;for(let i=rate*2;i<rate*6;i++)if(x[i-1]<0&&x[i]>=0)n++;return n/4;};
  if(process.env.DBG)console.log(whole(steady.out),pitch(steady.out),Math.max(...steady.wait),whole(jumpy.out),Math.max(...jumpy.wait),whole(stalled.out),Math.max(...stalled.wait.slice(-750)));
  assert.ok(whole(steady.out)>.99&&Math.abs(pitch(steady.out)-440)<2,'the voice arrives whole and in tune');assert.ok(Math.max(...steady.wait)<65);
  assert.ok(whole(jumpy.out)>.93&&Math.max(...jumpy.wait)<140,'jumpy: '+whole(jumpy.out)+' '+Math.max(...jumpy.wait));
  assert.ok(Math.max(...stalled.wait.slice(-750))<100,'a stall must not leave the voice late: '+Math.max(...stalled.wait.slice(-750)));
  let step=0;for(let i=1;i<jumpy.out.length;i++)step=Math.max(step,Math.abs(jumpy.out[i]-jumpy.out[i-1]));assert.ok(step<.2,'gaps must not click: '+step);
}
console.log('PASS karaoke test: private mic signaling, backup route, clap delay measurement and auto-tune');
