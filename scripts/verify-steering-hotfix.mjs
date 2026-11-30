import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {JSDOM,VirtualConsole} from 'jsdom';
const base=process.argv[2],ref=process.argv[3];assert.ok(base&&ref);
const response=await fetch(base.replace(/\/$/,'')+'/play?hotfix-check='+Date.now(),{signal:AbortSignal.timeout(20000)});assert.equal(response.status,200);const html=await response.text();
const committed=execFileSync('git',['show',ref+':web-dist/pages/play.html'],{encoding:'utf8',maxBuffer:5e6});assert.equal(html,committed,'live controller is exactly the published hotfix');
const errors=[],console=new VirtualConsole();console.on('jsdomError',e=>{if(e.type!=='css parsing')errors.push(e.message);});const dom=new JSDOM(html,{url:base+'/play',runScripts:'outside-only',virtualConsole:console}),w=dom.window;
let now=1000,serial=0;const timers=new Map(),sent=[];w.Date.now=()=>now;w.setTimeout=(fn,ms)=>{const id=++serial;timers.set(id,{fn,at:now+ms});return id;};w.clearTimeout=id=>timers.delete(id);w.setInterval=()=>1;w.clearInterval=()=>{};
w.Audio=class{play(){return Promise.resolve();}pause(){}load(){}addEventListener(){}};w.WebSocket=class{readyState=1;send(raw){sent.push(JSON.parse(raw));}addEventListener(){}close(){}};
try{
 w.eval(html.match(/<script>([\s\S]*?)<\/script>/)[1]+';window.hotfixState=K;window.hotfixSend=kartSend;');const K=w.hotfixState;Object.assign(K,{active:true,steerMode:'stick',stick:0,gas:true,raceId:'hotfix-fixture'});w.hotfixSend(true);now=1010;K.stick=.7;w.hotfixSend(false);assert.equal(sent.filter(m=>m.t==='kin').length,1);assert.equal(timers.size,1);now=1020;for(const [id,t]of [...timers])if(t.at<=now){timers.delete(id);t.fn();}assert.equal(sent.filter(m=>m.t==='kin').at(-1).s,.7,'live minified code flushes the last adjustment at 20ms');now=1022;K.stick=.9;w.hotfixSend(false);K.stick=0;K.gas=false;w.hotfixSend(true);assert.equal(timers.size,0);assert.equal(sent.filter(m=>m.t==='kin').at(-1).s,0);assert.deepEqual(errors,[]);
 process.stdout.write('PASS exact live hotfix page and actual minified bootstrap: trailing steering update at 20ms, immediate neutral release and pending-timer cancellation (DOM/API fixture, no real player room)\n');
}finally{w.close();}
