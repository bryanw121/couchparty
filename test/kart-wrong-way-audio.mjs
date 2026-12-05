import assert from 'node:assert/strict';
import {build} from 'esbuild';
await build({stdin:{contents:`export {WrongWayAudio} from './web/kart/game/wrongWayAudio';export {sfx} from './web/kart/game/sfx';export {soundEngine} from './web/kart/game/audio';`,resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',outfile:'dist/wrong-way-audio-tests.mjs'});
const {WrongWayAudio,sfx,soundEngine}=await import('../dist/wrong-way-audio-tests.mjs');
for(const fps of [30,60,120]){
  const alert=new WrongWayAudio();let calls=0;
  const play=()=>{calls++;return true;};
  alert.update(false,1/fps,play);assert.equal(calls,0);
  alert.update(true,1/fps,play);assert.equal(calls,1,'immediate warning');
  for(let i=0;i<3*fps;i++)alert.update(true,1/fps,play);
  assert.equal(calls,1,'no per-frame or rapid repeated sound');
  for(let i=0;i<fps;i++)alert.update(true,1/fps,play);
  assert.equal(calls,2,'spaced reminder');
  alert.update(false,1/fps,play);
  for(let i=0;i<5*fps;i++)alert.update(false,1/fps,play);
  assert.equal(calls,2,'correction stops reminders');
  alert.update(true,1/fps,play);assert.equal(calls,3,'new incident warns immediately');
}
const alert=new WrongWayAudio();let played=0;
alert.update(true,.02,()=>false);
alert.update(true,.02,()=>{played++;return true;});assert.equal(played,1,'locked audio can retry without waiting for next reminder');
const oscillators=[];
const param=()=>({setValueAtTime(){},exponentialRampToValueAtTime(){}});
const ctx={state:'running',currentTime:10,createOscillator(){const o={frequency:param(),connect(dest){return dest;},start(t){this.at=t;},stop(t){this.end=t;}};oscillators.push(o);return o;},createGain:()=>({gain:param(),connect(dest){return dest;}})};
const original=soundEngine.output;
try{
  soundEngine.output=()=>null;
  assert.equal(sfx.wrongWay(),false,'no audio context is safe');
  soundEngine.output=()=>({ctx,out:{}});
  assert.equal(sfx.wrongWay(),true);assert.equal(oscillators.length,4);
  assert.deepEqual(oscillators.map(o=>o.at),[10,10,10.21,10.21]);
  assert.ok(oscillators.every(o=>o.end<10.5),'cue ends in under half a second');
  ctx.state='suspended';assert.equal(sfx.wrongWay(),false);assert.equal(oscillators.length,4,'suspended audio schedules nothing');
}finally{soundEngine.output=original;}
console.log('PASS wrong-way sound onset, 3.5-second reminders at 30/60/120 FPS, clearing/re-entry, locked audio retry, four-tone envelope and suspended-context safety');
