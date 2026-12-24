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
console.log('PASS karaoke test: private mic signaling, clap delay measurement and auto-tune');
