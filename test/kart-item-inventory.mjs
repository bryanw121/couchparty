import assert from 'node:assert/strict';
import {build} from 'esbuild';
import * as THREE from 'three';
import {createCanvas} from '@napi-rs/canvas';
import {page} from '../scripts/party-review-fixtures.mjs';
await build({stdin:{contents:`export {ItemSystem} from './web/kart/game/items';export {sfx} from './web/kart/game/sfx';export {soundEngine} from './web/kart/game/audio';export {CouchEngine} from './web/kart/game/couchEngine';`,resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',outfile:'dist/item-inventory-tests.mjs'});
const {ItemSystem,sfx,soundEngine,CouchEngine}=await import('../dist/item-inventory-tests.mjs');
globalThis.document={createElement:()=>createCanvas(128,128)};
const track={roadWidth:18,trackPoints:Array.from({length:100},(_,i)=>({x:i*40,y:0,z:0,normalX:0,normalZ:1})),getClosestTrackPoint:(x,z)=>({distanceToCenter:0,point:{x,y:0,z}})};
const item=(kind,count=3)=>({kind,shown:kind,count,rollLeft:0,trailing:false,trail:[]});
let ticks=0,ready=0;const tick=sfx.rouletteTick,land=sfx.itemReady;sfx.rouletteTick=()=>ticks++;sfx.itemReady=()=>ready++;
try{
 for(const kind of ['banana','green','red']){
  const scene=new THREE.Scene(),items=new ItemSystem(scene,track),b=items.boxes[2];for(const box of items.boxes)box.respawn=999;for(const c of items.coinsOnTrack)c.respawn=999;
  const rollSteps=[];items.onEvent=e=>{if(e.type==='roll'){rollSteps.push(e.step);sfx.rouletteTick(e.step);}if(e.type==='ready')sfx.itemReady(e.item);};
  const r={config:{id:'p',isPlayer:true,topSpeed:43},position:{x:b.x,y:.1,z:b.z},rotation:{y:0},rank:1,speed:0,spinOutTimer:0,invulnerableTimer:0};
  items.held.set('p',item(kind));items.press('p',[r]);assert.equal(items.held.has('p'),false,'deploying frees pickup slot');assert.equal(items.deployed.get('p').trail.length,3);items.release('p',[r]);assert.equal(items.deployed.get('p').count,2);assert.equal(items.thrown.length,1,'used item stays in world');
  b.respawn=0;items.update(1/60,1,[r],new Set(),()=>{});assert.equal(items.held.get('p').kind,null,'new box rolls while remaining shield is active');assert.equal(items.usable('p').kind,kind,'deployed items remain on the action button');assert.equal(items.deployed.get('p').count,2);
  const engine=Object.create(CouchEngine.prototype);engine.items=items;engine.laps=3;engine.racers=[{state:r}];engine.humans=[{state:r}];r.currentLap=1;
  assert.equal(engine.hudInfo()[0].reserve,'rolling','phone HUD reports reserve selection');
  const pending=items.held.get('p');b.respawn=0;b.mesh.visible=true;items.update(1/60,1.02,[r],new Set(),()=>{});assert.equal(b.respawn,0,'full inventory does not consume another box');assert.equal(b.mesh.visible,true);assert.equal(items.held.get('p'),pending);
  for(let i=0;i<85;i++)items.update(1/60,1.04+i/60,[r],new Set(),()=>{});assert.ok(pending.kind);assert.equal(items.deployed.get('p').count,2,'roulette never overwrites shield');
  items.press('p',[r]);items.release('p',[r]);assert.equal(items.deployed.get('p').count,1);assert.equal(items.held.get('p'),pending,'using deployed item leaves new pickup intact');
  assert.equal(items.shield(r),true);assert.equal(items.deployed.has('p'),false);assert.equal(items.usable('p'),pending,'reserve becomes usable after last deployed item is gone');assert.equal(engine.hudInfo()[0].reserve,null);
  const worldItem=items.thrown[0];items.reset();assert.equal(items.held.size,0);assert.equal(items.deployed.size,0);assert.equal(worldItem.mesh.parent,null);assert.equal(items.aiTimers.size,0);
  assert.deepEqual(rollSteps,Array.from({length:13},(_,i)=>i),'decelerating roulette plays every step exactly once');
  console.log('PASS '+kind+' triple deployment, pickup with active shield/projectile, reserve HUD, one-by-one use, shield consumption and cleanup');
 }
 assert.equal(ticks,39,'three selections each play all 13 decelerating ticks');assert.equal(ready,3,'one reveal chime per selection');
}finally{sfx.rouletteTick=tick;sfx.itemReady=land;delete globalThis.document;}
// Exercise actual Web Audio scheduling; this fixture does not measure loudspeaker quality.
const events=[];function param(){return{value:0,setValueAtTime(v,t){events.push(['set',v,t]);},setTargetAtTime(){},exponentialRampToValueAtTime(v,t){events.push(['ramp',v,t]);}};}
const node=()=>({gain:param(),frequency:param(),Q:param(),detune:param(),connect(n){return n;},start(t){events.push(['start',t]);},stop(t){events.push(['stop',t]);}});
const ctx={state:'running',resume:()=>Promise.resolve(),currentTime:5,sampleRate:22050,destination:node(),createGain:node,createBiquadFilter:node,createOscillator:node,createBuffer:(c,n)=>({getChannelData:()=>new Float32Array(n)}),createBufferSource:node};soundEngine.adopt(ctx);events.length=0;
sfx.rouletteTick(0);assert.equal(events.filter(e=>e[0]==='start').length,2);sfx.rouletteTick(1);assert.equal(events.filter(e=>e[0]==='start').length,2,'concurrent pickups share a bounded tick');ctx.currentTime+=.08;sfx.rouletteTick(1);assert.equal(events.filter(e=>e[0]==='start').length,4);events.length=0;sfx.itemReady();assert.equal(events.filter(e=>e[0]==='start').length,6);assert.ok(events.filter(e=>e[0]==='start').at(-1)[1]>ctx.currentTime,'reveal chord is scheduled across time');ctx.state='suspended';events.length=0;sfx.rouletteTick(2);assert.equal(events.length,0);
console.log('PASS roulette frame events, repeated slot ticks, bounded multiplayer overlap, reveal chord and suspended audio handling');
const fixture=page('play');try{const w=fixture.w,badge=w.document.getElementById('kReserve');w.kartHud({item:'green',n:2,reserve:'boost'});assert.equal(badge.hidden,false);assert.match(w.document.getElementById('kItem').getAttribute('aria-label'),/next: Mushroom/);w.kartHud({item:'boost',n:1,reserve:null});assert.equal(badge.hidden,true);assert.deepEqual(fixture.errors,[]);}finally{fixture.close();}
console.log('PASS real phone HUD reserve badge and accessible active/next item label');
