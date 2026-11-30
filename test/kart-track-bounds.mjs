import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {createCanvas} from '@napi-rs/canvas';
import * as THREE from 'three';
await build({stdin:{contents:`export * from './web/kart/game/trackBounds';export {TrackSystem} from './web/kart/game/track';export {KartPhysicsEngine} from './web/kart/game/kartPhysics';export {createKartMesh} from './web/kart/game/kartModel';`,resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',outfile:'dist/track-bounds-tests.mjs'});
const {softenTrackBoundary,TrackSystem,KartPhysicsEngine,createKartMesh}=await import('../dist/track-bounds-tests.mjs');
const center={x:0,z:0},free={position:{x:29,z:0},speed:30};assert.equal(softenTrackBoundary(free,center,18,1/60),'free');assert.equal(free.position.x,29);assert.equal(free.speed,30);
const results=[];for(const fps of [30,60,120]){const s={position:{x:50,z:0},speed:30};softenTrackBoundary(s,center,18,1/fps);assert.ok(s.position.x>49.7,'no sudden snap to the road');for(let i=1;i<fps;i++)softenTrackBoundary(s,center,18,1/fps);results.push(s);}
assert.ok(Math.abs(results[0].position.x-results[2].position.x)<1e-8);assert.ok(Math.abs(results[0].speed-results[2].speed)<.1);assert.equal(softenTrackBoundary({position:{x:75,z:0},speed:10},center,18,1/60),'recover');
globalThis.document={createElement:()=>createCanvas(256,256)};
const config={id:'boundary-test',name:'Tester',isPlayer:false,color:'#e22c30',accentColor:'#fff',helmetColor:'#f00',visorColor:'#222',number:1,topSpeed:43,acceleration:30,handling:3.4,driftMultiplier:1.35,weight:2};
const input={throttle:false,brake:false,steerLeft:false,steerRight:false,drift:false,respawn:false,cameraToggle:false,steer:0},particles={emitTireSmoke(){},emitBoostFlames(){},emitDriftSparks(){}};
for(const id of ['meadow','sunset','frosty','neon']){
 const track=new TrackSystem(new THREE.Scene(),id),physics=new KartPhysicsEngine(track,particles),mesh=createKartMesh(config);
 let candidate;
 for(const p of track.trackPoints){for(const side of [-1,1]){const x=p.x+p.normalX*29*side,z=p.z+p.normalZ*29*side,edge=track.getClosestTrackPoint(x,z);if(edge.distanceToCenter>22&&edge.distanceToCenter<35&&track.onShortcut(x,z)===null){candidate={x,z,edge};break;}}if(candidate)break;}
 assert.ok(candidate,id+' has an ordinary widened shoulder');const {x,z,edge}=candidate;
 const s={config,position:{x,y:edge.point.y+.1,z},rotation:{y:0,pitch:0,roll:0},speed:0,angularVelocity:0,isDrifting:false,driftDirection:0,driftTime:0,driftLevel:0,boostTimer:0,boostMultiplier:1,currentLap:1,checkpointIndex:edge.index,splineProgress:edge.index/300,totalDistance:0,lapTimes:[],currentLapTime:0,bestLapTime:null,totalRaceTime:0,rank:1,isFinished:false,invulnerableTimer:0,spinOutTimer:0};
 physics.updateRacer(s,input,mesh,1/60,[s]);assert.ok(Math.hypot(s.position.x-x,s.position.z-z)<1e-8,id+' real physics leaves the expanded shoulder open');console.log('PASS '+id+' widened drivable shoulder');
}
delete globalThis.document;
console.log('PASS gentle boundary correction at 30/60/120 FPS and extreme out-of-bounds recovery threshold');
