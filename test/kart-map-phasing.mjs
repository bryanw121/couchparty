import assert from 'node:assert/strict';
import fs from 'node:fs';
import {build} from 'esbuild';
import {createCanvas} from '@napi-rs/canvas';
import * as THREE from 'three';
await build({stdin:{contents:`export {TrackSystem} from './web/kart/game/track';export {MapCollision} from './web/kart/game/mapCollision';export {addCourseScenery} from './web/kart/game/courseScenery';export {KartPhysicsEngine} from './web/kart/game/kartPhysics';export {createKartMesh} from './web/kart/game/kartModel';`,resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',outfile:'dist/map-phasing-test.mjs'});
const {TrackSystem,MapCollision,addCourseScenery,KartPhysicsEngine,createKartMesh}=await import('../dist/map-phasing-test.mjs');
globalThis.document={createElement:()=>createCanvas(256,256)};
const config={id:'test',name:'Tester',isPlayer:false,color:'#e22c30',accentColor:'#fff',helmetColor:'#f00',visorColor:'#222',number:1,topSpeed:43,acceleration:30,handling:3.4,driftMultiplier:1.35,weight:2};
const input={throttle:false,brake:false,steer:0,drift:false};
const makeState=(x,y,z)=>({config,position:{x,y,z},rotation:{y:0,pitch:0,roll:0},speed:0,angularVelocity:0,isDrifting:false,driftDirection:0,driftTime:0,driftLevel:0,boostTimer:0,boostMultiplier:1,currentLap:1,checkpointIndex:0,splineProgress:0,totalDistance:0,lapTimes:[],currentLapTime:0,bestLapTime:null,totalRaceTime:0,rank:1,isFinished:false,invulnerableTimer:0,spinOutTimer:0});
const ray=new THREE.Raycaster(),down=new THREE.Vector3(0,-1,0),review=[];
for(const id of ['meadow','sunset','frosty','neon']){
 const scene=new THREE.Scene(),track=new TrackSystem(scene,id);
 const terrain=track.sceneryGroup.children.find(o=>o.isMesh&&o.geometry.parameters?.widthSegments===128);
 assert.ok(terrain);scene.updateMatrixWorld(true);
 let count=0,example;
 // Compare against Three's own intersection of the actual rendered triangles,
 // not a duplicate of the production interpolation formula.
 for(let x=-240;x<240;x+=17.3)for(let z=-240;z<240;z+=19.1){
   ray.set(new THREE.Vector3(x,100,z),down);
   const surfaces=[terrain,track.trackMesh,track.adventure.group.getObjectByName('shortcut-surface')].filter(Boolean);
   const intersections=ray.intersectObjects(surfaces,false);
   if(!intersections.length)continue;
   const height=track.getDrivingElevation(x,z),expected=intersections[0].point.y;
   // onShortcut includes a forgiving 0.8m edge; skip only that visual fringe.
   const sc=track.adventure.sample(x,z);
   if(sc&&sc.inside&&Math.abs(sc.side)>track.shortcut.w/2)continue;
   assert.ok(Math.abs(height-expected)<.0001,`${id} surface at ${x},${z}: ${height} vs ${expected}`);count++;
   const near=track.getClosestTrackPoint(x,z);
   if(near.distanceToCenter>28&&near.distanceToCenter<36&&height>near.point.y+1&&track.onShortcut(x,z)===null)example??={x,z,height,old:near.point.y};
 }
 assert.ok(example,id+' hill regression case');
 const s=makeState(example.x,example.old+.1,example.z),physics=new KartPhysicsEngine(track,{emitTireSmoke(){},emitBoostFlames(){},emitDriftSparks(){}});
 physics.updateRacer(s,input,createKartMesh(config),1/60,[s]);
 assert.ok(s.position.y>=track.getDrivingElevation(s.position.x,s.position.z)+.099,'actual kart cannot sink under the hill');
 s.position.y=example.old+.1;s.spinOutTimer=.7;
 physics.updateRacer(s,input,createKartMesh(config),1/60,[s]);assert.ok(s.position.y>=example.height+.099,'spun kart stays above terrain');
 addCourseScenery(track);
 track.features.active=true;
 for(const ramp of track.features.ramps)for(const speed of [0,8,-5]){
   const p=ramp.point,state=makeState(p.x,p.y+.1,p.z);state.speed=speed;
   track.features.step(state,input,1/60);
   assert.ok(state.airHeight>.7,`${id} ramp supports slow/stationary/reversing karts`);
   assert.equal(!!state.isGliding,false,'low speed contact does not launch glider');
 }
 for(const p of track.trackPoints)for(const side of [-4,0,4]){
   const position={x:p.x+p.normalX*side,y:p.y+.15,z:p.z+p.normalZ*side};
   assert.equal(track.solids.resolve(position,{...position}),false,`${id} clear main driving lane at ${track.trackPoints.indexOf(p)} / ${side}`);
 }
 for(let t=.02;t<.99;t+=.02){
   const p=track.adventure.point(t);p.y+=.1;
   assert.equal(track.solids.resolve(p,{x:p.x,z:p.z}),false,id+' shortcut center remains open');
 }
 const box=track.sceneryGroup.children.find(o=>o.isMesh&&o.geometry.parameters?.depth===8&&o.geometry.parameters?.height===1.8);
 if(box){const bounds=new THREE.Box3().setFromObject(box),p={x:bounds.max.x+5,y:box.position.y,z:box.position.z};assert.equal(track.solids.resolve(p,{x:bounds.min.x-5,z:p.z}),true,'real visible barrier blocks sweep');}
 const origin=track.getClosestTrackPoint(example.x,example.z).point,dx=example.x-origin.x,dz=example.z-origin.z,length=Math.hypot(dx,dz);
 const samples=Array.from({length:61},(_,i)=>{const d=i/60*36,x=origin.x+dx/length*d,z=origin.z+dz/length*d;return {d,ground:track.getDrivingElevation(x,z),old:track.getClosestTrackPoint(x,z).point.y};});
 review.push({id,...example,samples});console.log(`PASS ${id}: ${count} rendered surface intersections, grounded/spinning hill contact and visible solids`);
}
const c=new MapCollision(),barrier=new THREE.Mesh(new THREE.BoxGeometry(.4,1.8,8));barrier.position.y=.9;c.add(barrier);
for(const distance of [3,10,25]){const p={x:distance,y:.1,z:0};assert.ok(c.resolve(p,{x:-distance,z:0}));assert.ok(p.x<-.2-1.35,'thin walls block boosted sweep');}
const slide={x:3,y:.1,z:2};c.resolve(slide,{x:-3,z:0});assert.equal(slide.z,2,'wall contact preserves tangential movement');
const airborne={x:3,y:5,z:0};assert.equal(c.resolve(airborne,{x:-3,z:0}),false,'airborne racer clears low barrier');
const escape={x:3,y:.1,z:0};assert.equal(c.resolve(escape,{x:0,z:0}),false,'already overlapping racer can leave');
const rotated=new MapCollision(),diagonal=new THREE.Mesh(new THREE.BoxGeometry(.4,2,8));diagonal.rotation.y=Math.PI/4;diagonal.position.y=1;rotated.add(diagonal);
const corner={x:3,y:.1,z:-3};assert.equal(rotated.resolve(corner,{...corner}),false,'rotated panel does not block empty corners of its world bounds');
fs.writeFileSync('dist/map-phasing-review-data.json',JSON.stringify(review));
delete globalThis.document;
console.log('PASS swept collision, wall sliding, overlap escape, jump clearance');
