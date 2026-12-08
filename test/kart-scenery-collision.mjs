// Karts must stop at the scenery they can see. Regression for the art pass that
// swapped BoxGeometry for RoundedBoxGeometry and silently dropped collision, and
// for 3D model props (barriers, signs, snowmen...) that never had any.
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {createCanvas} from '@napi-rs/canvas';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
await build({stdin:{contents:`export {TrackSystem} from './web/kart/game/track';export {addCourseScenery} from './web/kart/game/courseScenery';export {MapCollision,isSolidScenery} from './web/kart/game/mapCollision';export {addPropColliders,PROP_COLLIDERS} from './web/kart/game/propColliders';export {KartPhysicsEngine} from './web/kart/game/kartPhysics';export {createKartMesh} from './web/kart/game/kartModel';export {FREE_SHOULDER} from './web/kart/game/trackBounds';`,resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',outfile:'dist/scenery-collision-test.mjs',logLevel:'error'});
const M=await import('../dist/scenery-collision-test.mjs');
globalThis.document={createElement:()=>createCanvas(256,256)};
globalThis.performance??={now:()=>Date.now()};

// 1. Rounded boxes and round shapes block; tiny ground trim does not.
const mesh=(geo,y=0)=>{const m=new THREE.Mesh(geo);m.position.y=y;m.updateMatrixWorld(true);return m;};
assert.equal(M.isSolidScenery(mesh(new RoundedBoxGeometry(4,3,4,2,.1),1.5)),true,'rounded box is solid');
assert.equal(M.isSolidScenery(mesh(new THREE.SphereGeometry(1.2),1.2)),true,'boulder is solid');
assert.equal(M.isSolidScenery(mesh(new THREE.SphereGeometry(.15),.3)),false,'flower is not');
assert.equal(M.isSolidScenery(mesh(new THREE.TorusGeometry(10,.2,6,20,Math.PI))),false,'arch trim is not');

// 2. Removing a swapped-out tree removes its collider (no invisible walls).
{const c=new M.MapCollision(),trunk=mesh(new THREE.CylinderGeometry(.5,.5,3),1.5);c.add(trunk);
 assert.equal(c.resolve({x:3,y:.1,z:0},{x:-3,z:0}),true,'trunk blocks');c.remove(trunk);
 assert.equal(c.resolve({x:3,y:.1,z:0},{x:-3,z:0}),false,'removed trunk does not');}

// 3. Prop boxes: a tire barrier blocks, an arch only at its legs, a canopy never.
{const c=new M.MapCollision();
 M.addPropColliders(c,'track_barrier',[{pos:new THREE.Vector3(0,0,0),scale:1,rotY:0}]);
 assert.equal(c.resolve({x:0,y:.1,z:5},{x:0,z:-5}),true,'barrier blocks a kart driving at it');
 assert.ok(c.lastHit&&Math.abs(c.lastHit.normalZ)>.99,'hit reports the face it struck');
 const a=new M.MapCollision();M.addPropColliders(a,'neon_arch',[{pos:new THREE.Vector3(0,0,0),scale:1,rotY:0}]);
 assert.equal(a.resolve({x:0,y:.1,z:5},{x:0,z:-5}),false,'drive under the arch');
 assert.equal(a.resolve({x:11,y:.1,z:5},{x:11,z:-5}),true,'arch leg blocks');
 const u=new M.MapCollision();M.addPropColliders(u,'beach_umbrella',[{pos:new THREE.Vector3(0,0,0),scale:1.15,rotY:0}]);
 assert.equal(u.resolve({x:1.6,y:.1,z:5},{x:1.6,z:-5}),false,'umbrella canopy is overhead');
 assert.equal(u.resolve({x:0,y:.1,z:5},{x:0,z:-5}),true,'umbrella pole blocks');}

const config={id:'t',name:'T',isPlayer:false,color:'#e22c30',accentColor:'#fff',helmetColor:'#f00',visorColor:'#222',number:1,topSpeed:43,acceleration:30,handling:3.4,driftMultiplier:1.35,weight:2};
const state=(x,y,z,heading)=>({config,position:{x,y,z},rotation:{y:heading,pitch:0,roll:0},speed:30,angularVelocity:0,steerAngle:0,isDrifting:false,driftDirection:0,driftTime:0,driftLevel:0,boostTimer:0,boostMultiplier:1,currentLap:1,checkpointIndex:0,splineProgress:0,totalDistance:0,lapTimes:[],currentLapTime:0,bestLapTime:null,totalRaceTime:0,rank:1,isFinished:false,invulnerableTimer:0,spinOutTimer:0});
const gas={throttle:true,brake:false,steer:0,drift:false};

// 7. Brushing a wall is not a stop: a kart that hits a long wall at 30 degrees
// with the gas held turns to run along it and keeps most of its speed, and
// one that clips a box corner glances off instead of sticking.
{const scene=new THREE.Scene(),track=new M.TrackSystem(scene,'meadow');track.solids=new M.MapCollision();
 const wall=new THREE.Mesh(new THREE.BoxGeometry(.6,2,400));wall.position.set(0,track.getDrivingElevation(0,0)+1,0);wall.updateMatrixWorld(true);track.solids.add(wall);
 const physics=new M.KartPhysicsEngine(track,{emitTireSmoke(){},emitBoostFlames(){},emitDriftSparks(){}}),kart=M.createKartMesh(config);
 let clock=0;const realNow=performance.now;performance.now=()=>clock;
 const run=(x,z,heading,frames)=>{const s=state(x,track.getDrivingElevation(x,z)+.1,z,heading);s.speed=36;const z0=s.position.z;let min=Infinity;
  for(let i=0;i<frames;i++){clock+=1000/60;physics.updateRacer(s,gas,kart,1/60,[s]);if(i>20)min=Math.min(min,s.speed);}return {s,z0,min};};
 // Heading 30 degrees toward the wall (+x) while driving down +z.
 const glance=run(-4,-60,Math.PI/6,150);
 assert.ok(glance.s.position.x<-.3-.8,'kart stays on its side of the wall');
 assert.ok(glance.min>36*.75,'glancing hit keeps most speed (lowest '+glance.min.toFixed(1)+')');
 assert.ok(glance.s.position.z-glance.z0>60,'kart runs along the wall instead of sticking');
 // Nose clips the end of a short panel: glance past, don't stop dead.
 track.solids=new M.MapCollision();const post=new THREE.Mesh(new THREE.BoxGeometry(2,2,2));post.position.set(1.9,track.getDrivingElevation(1.9,0)+1,0);post.updateMatrixWorld(true);track.solids.add(post);
 const corner=run(0,-20,0,120);
 assert.ok(corner.s.position.z>20,'kart glances off a corner and carries on');
 assert.ok(corner.min>20,'corner clip costs little speed (lowest '+corner.min.toFixed(1)+')');
 performance.now=realNow;
 console.log(`PASS wall slide keeps ${(glance.min/36*100).toFixed(0)}% speed, corner clip keeps ${(corner.min/36*100).toFixed(0)}%`);}

for(const id of ['meadow','sunset','frosty','neon']){
  const scene=new THREE.Scene(),track=new M.TrackSystem(scene,id);
  // Boxes are taken at registration: batching detaches the meshes afterwards.
  const boxOf=m=>{m.geometry.computeBoundingBox();return m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld);};
  const added=new Map();const add=track.solids.add.bind(track.solids);track.solids.add=m=>{added.set(m,boxOf(m));add(m);};
  const seen=[];const traverse=THREE.Object3D.prototype.traverse;
  THREE.Object3D.prototype.traverse=function(cb){return traverse.call(this,o=>{if(o.isMesh&&this.name?.startsWith('course-landmarks'))seen.push([o,boxOf(o)]);cb(o);});};
  M.addCourseScenery(track);THREE.Object3D.prototype.traverse=traverse;

  // 4. Every compact scenery shape a kart can reach is solid.
  const reach=track.roadWidth/2+M.FREE_SHOULDER;let ghosts=0,solids=0;
  for(const [m,b] of seen){
    const c=b.getCenter(new THREE.Vector3()),sz=b.getSize(new THREE.Vector3()),ground=track.getDrivingElevation(c.x,c.z);
    if(track.getClosestTrackPoint(c.x,c.z).distanceToCenter>reach+Math.max(sz.x,sz.z)/2||b.min.y>ground+2.2||b.max.y<ground+.55)continue;
    if(!M.isSolidScenery(m))continue;
    if(added.has(m))solids++;else ghosts++;
  }
  assert.equal(ghosts,0,id+': visible scenery a kart can reach is all solid');
  assert.ok(solids>100,id+': '+solids+' solids in reach');

  // 5. The whole road stays drivable (kart center up to 7 m from the middle of an 18 m road).
  for(const p of track.trackPoints)for(const side of [-7,-3.5,0,3.5,7]){
    const x=p.x+p.normalX*side,z=p.z+p.normalZ*side,pos={x,y:track.getDrivingElevation(x,z)+.1,z};
    assert.equal(track.solids.resolve(pos,{x:x-p.tangentX*2,z:z-p.tangentZ*2}),false,`${id}: road open at ${track.trackPoints.indexOf(p)} / ${side}`);
  }

  // 6. A kart driven straight at a solid it can reach stops at it and bounces.
  const [target,box]=[...added].find(([m,b])=>{const c=b.getCenter(new THREE.Vector3()),s=b.getSize(new THREE.Vector3()),g=track.getDrivingElevation(c.x,c.z);const d=track.getClosestTrackPoint(c.x,c.z).distanceToCenter;return s.x>2&&s.z>2&&s.x<14&&s.z<14&&b.max.y>g+2&&b.min.y<g+1&&d>14&&d<reach;})||[];
  assert.ok(target,id+' has a reachable solid to drive into');
  const c=box.getCenter(new THREE.Vector3()),half=Math.max(box.max.x-box.min.x,box.max.z-box.min.z)/2;
  const startX=c.x-(half+12),y=track.getDrivingElevation(startX,c.z)+.1,s=state(startX,y,c.z,Math.PI/2);
  const physics=new M.KartPhysicsEngine(track,{emitTireSmoke(){},emitBoostFlames(){},emitDriftSparks(){}});const kart=M.createKartMesh(config);
  for(let i=0;i<120;i++)physics.updateRacer(s,gas,kart,1/60,[s]);
  // Test against the solid's own (possibly rotated) box, not its world bounds:
  // the empty corners of a turned building's world box are open road.
  const local=new THREE.Vector3(s.position.x,box.min.y,s.position.z).applyMatrix4(target.matrixWorld.clone().invert()),own=target.geometry.boundingBox;
  const inside=local.x>own.min.x&&local.x<own.max.x&&local.z>own.min.z&&local.z<own.max.z;
  assert.equal(inside,false,id+': kart did not drive into '+(target.parent?.name||target.geometry.type));
  assert.ok(s.wallHit&&s.wallHit.power>0,id+': impact recorded for sound, buzz and flash');
  console.log(`PASS ${id}: ${solids} reachable solids, 0 see-through, road open, kart stops at ${target.geometry.type}`);
}
console.log('PASS rounded/round shapes, tree swaps, prop colliders');
