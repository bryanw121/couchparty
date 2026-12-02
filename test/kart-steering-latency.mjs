import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('public/play.html','utf8'),code=html.slice(html.indexOf('function kartSend(force)'),html.indexOf('// Each control owns one pointer'));
for(const direct of [false,true]){
 let now=1000,serial=0;const timers=new Map(),sent=[],cloud=[],K={active:true,steerMode:'stick',stick:0,gas:true,aim:'front',raceId:'race1'};
 const context=vm.createContext({K,S:{paused:false},Date:{now:()=>now},window:{CPKartDirectPhone:{send(m){if(direct)sent.push(m);return direct;}}},send(m){sent.push(m);cloud.push(m);},setTimeout(fn,ms){const id=++serial;timers.set(id,{at:now+ms,fn});return id;},clearTimeout(id){timers.delete(id);}});
 vm.runInContext(code,context);
 function advance(to){while(true){const pending=[...timers].sort((a,b)=>a[1].at-b[1].at)[0];if(!pending||pending[1].at>to)break;now=pending[1].at;timers.delete(pending[0]);pending[1].fn();}now=to;}
 context.kartSend(true);advance(1010);K.stick=.7;context.kartSend(false);assert.equal(sent.length,1,'movement remains throttled');assert.equal(timers.size,1);advance(1019);assert.equal(sent.length,1);advance(1020);assert.equal(sent.length,2);assert.equal(sent.at(-1).s,.7,'final adjustment flushes without another pointer event or heartbeat');
 advance(1021);K.stick=.8;context.kartSend(false);advance(1028);K.stick=.3;context.kartSend(false);advance(1035);K.stick=-.9;context.kartSend(false);assert.equal(timers.size,1);advance(1040);assert.equal(sent.at(-1).s,-.9,'only the latest analog state is transmitted');assert.equal(sent.length,3);
 advance(1045);K.stick=.6;context.kartSend(false);K.item=true;context.kartSend(true);assert.equal(sent.at(-1).i,true,'item press bypasses throttle');assert.equal(timers.size,0);advance(1046);K.item=false;context.kartSend(true);assert.equal(sent.at(-1).i,false,'item release bypasses throttle');const afterRelease=sent.length;advance(1100);assert.equal(sent.length,afterRelease,'no stale move runs after button release');
  context.kartSend(true);advance(1105);K.stick=.2;context.kartSend(false);K.stick=.6;context.kartSend(false);assert.equal(timers.size,0,'returning to the transmitted value cancels obsolete movement');
 K.stick=.4;context.kartSend(false);K.background=true;K.stick=0;context.kartSend(true);assert.equal(sent.at(-1).s,0);assert.equal(sent.at(-1).g,false);assert.equal(timers.size,0,'focus reset cancels pending steering');const afterReset=sent.length;advance(1300);assert.equal(sent.length,afterReset);
 K.background=false;context.kartSend(true);advance(1302);K.stick=.5;context.kartSend(false);K.active=false;advance(1320);assert.equal(sent.at(-1).s,0,'queued timer cannot send after controls stop');assert.equal(timers.size,0);
 assert.ok(sent.every((m,i)=>m.seq===i+1&&m.raceId==='race1'),'sequence numbers are assigned only to actual sends');assert.equal(cloud.length,direct?0:sent.length);
 console.log('PASS '+(direct?'direct':'server fallback')+' steering: final-update flush within 20ms, latest-value coalescing, immediate button edges, cancellation, focus reset, inactive controls and sequencing');
}
