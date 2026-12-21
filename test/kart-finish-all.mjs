import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {createCanvas} from '@napi-rs/canvas';
await build({stdin:{contents:"export {CouchEngine} from './web/kart/game/couchEngine';export {createKartMesh} from './web/kart/game/kartModel';export {soundEngine} from './web/kart/game/audio';",resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',outfile:'dist/kart-finish-all-test.mjs'});
const {CouchEngine,createKartMesh,soundEngine}=await import('../dist/kart-finish-all-test.mjs');
const priorDocument=globalThis.document,priorFanfare=soundEngine.playFinishFanfare;globalThis.document={createElement:()=>Object.assign(createCanvas(128,128),{style:{}})};soundEngine.playFinishFanfare=()=>{};
const held={pad:{steer:1,gas:true,brake:true,drift:true,item:true},itemEdges:[{down:true}],driftTap:true,itemWas:true};
const pauseEngine=Object.assign(Object.create(CouchEngine.prototype),{paused:false,humans:[{state:{config:{id:'p'}},human:held}],voices:{stop(){}},render(){},music:null});
pauseEngine.setPaused(true);assert.equal(held.pad.steer,0);assert.equal(held.pad.item,false);assert.equal(held.itemEdges.length,0);assert.equal(held.driftTap,false);pauseEngine.setInput('p',{steer:1,item:true});assert.equal(held.pad.steer,0);pauseEngine.setPaused(false);assert.equal(held.pad.item,false);pauseEngine.setInput('p',{steer:.5});assert.equal(held.pad.steer,.5,'fresh input works after resume without replaying held item edges');
const idle={throttle:true,brake:false,steerLeft:false,steerRight:false,drift:false,respawn:false,cameraToggle:false};
try{for(const count of [2,3,4]){
 const racers=Array.from({length:count},(_,i)=>{
  const config={id:'p'+i,name:'Player '+i,isPlayer:true,color:'#e22c30',accentColor:'#fff',helmetColor:'#f00',visorColor:'#222',number:i+1,topSpeed:43,acceleration:30,handling:3.4,driftMultiplier:1.35,topper:'cap'};
  const done=i<count-1,state={config,isFinished:done,finishRank:done?i+1:0,currentLap:done?4:1,position:{x:0,y:0,z:0},rotation:{y:0},speed:20,spinOutTimer:0,totalDistance:100-i,totalRaceTime:done?50+i:60,currentLapTime:0,bestLapTime:16};
  return {state,handles:createKartMesh(config),ai:{update:()=>idle},human:{pad:{steer:.4,gas:true,brake:false,drift:false,item:false},lastInputAt:performance.now(),cam:{update(){}},ink:{style:{opacity:'0'}},itemEdges:[],wrongWayTime:0}};
 });
 const calls=[];let finishes=0,order;
 const engine=Object.assign(Object.create(CouchEngine.prototype),{opts:{inputTimeoutMs:0},phase:'racing',elapsed:0,countdown:4,laps:3,firstHumanFinishAt:1,racers,humans:racers,track:{features:{},update(){},getClosestTrackPoint:()=>({point:{tangentX:0,tangentZ:1},distanceToCenter:0})},physics:{updateRacer(s,input){calls.push({id:s.config.id,throttle:input.throttle});}},style:{update(){},pads:[]},shadows:new Map(),padCooldown:new Map(),particles:{update(){}},wrongWayAudio:{update(){}},overview:{update(){}},tickCountdown(){},detectMoments(){},record(){},drawHud(){},drawMaps(){},say(){},voice(){},finish(sorted){finishes++;order=sorted;this.phase='done';}});
 const last=racers.at(-1),winnerTime=racers[0].state.totalRaceTime;
 for(const elapsed of [26,60,180,600]){engine.elapsed=elapsed;engine.update(1/60);assert.equal(engine.phase,'racing',count+' players: trailing driver can continue long after first finish');assert.equal(finishes,0);}
 assert.ok(calls.some(c=>c.id===last.state.config.id&&c.throttle),'remaining player retains gas input');assert.ok(last.state.totalRaceTime>60,'remaining player timing keeps advancing');assert.equal(racers[0].state.totalRaceTime,winnerTime,'finished times stay frozen');
 last.state.currentLap=4;engine.update(1/60);assert.equal(last.state.isFinished,true);assert.equal(last.state.finishRank,count);assert.equal(finishes,1,'only final human finish starts results');assert.equal(order.at(-1),last);assert.equal(order[0],racers[0]);engine.update(1/60);assert.equal(finishes,1,'results cannot fire twice');
 // A phone that leaves mid-race holds the others up for 10 seconds, then the race ends without it.
 finishes=0;engine.phase='racing';Object.assign(last.state,{isFinished:false,finishRank:0,currentLap:1});last.human.disconnected=true;last.human.awayFor=0;
 for(let i=0;i<9*60;i++)engine.update(1/60);assert.equal(engine.phase,'racing','a short dropout does not end the race');
 last.human.disconnected=false;engine.update(1/60);last.human.disconnected=true;for(let i=0;i<9*60;i++)engine.update(1/60);assert.equal(engine.phase,'racing','coming back restarts the wait');
 Object.assign(racers[0].state,{isFinished:false,currentLap:1});
 for(let i=0;i<5*60;i++)engine.update(1/60);assert.equal(engine.phase,'racing','a racer who is still here is never cut off');
 racers[0].state.isFinished=true;engine.update(1/60);assert.equal(finishes,1,'race ends once everyone still here has finished');assert.equal(order.at(-1),last,'the absent racer is placed last');
 finishes=0;engine.phase='racing';for(const r of racers){Object.assign(r.state,{isFinished:false,currentLap:1});r.human.disconnected=true;}for(let i=0;i<60*60;i++)engine.update(1/60);assert.equal(finishes,0,'nobody finished: wait for someone to come back');
}}
finally{globalThis.document=priorDocument;soundEngine.playFinishFanfare=priorFanfare;}
console.log('PASS actual race update for 2/3/4 humans: no post-winner cutoff, trailing input/time continue, finishing times/order stay stable, results only after last finish; an absent phone stops holding up the race after 10 s');
