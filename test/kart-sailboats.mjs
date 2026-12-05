// The Sunshine Harbor sailboats are scenery on the water. One sat in the middle
// of the road, where karts (and the menu film) drove straight through it.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {build} from 'esbuild';
import {createCanvas} from '@napi-rs/canvas';
import * as THREE from 'three';
await build({stdin:{contents:`export {TrackSystem} from './web/kart/game/track';export {MapCollision} from './web/kart/game/mapCollision';export {addPropColliders} from './web/kart/game/propColliders';export {CameraController} from './web/kart/game/camera';`,resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',outfile:'dist/sailboats-test.mjs'});
const {TrackSystem,MapCollision,addPropColliders,CameraController}=await import('../dist/sailboats-test.mjs');
globalThis.document={createElement:()=>createCanvas(256,256)};
const src=fs.readFileSync('web/kart/game/glbModels.ts','utf8');
const block=src.slice(src.indexOf('const boats'),src.indexOf("'instanced-sailboats'"));
const boats=[...block.matchAll(/Vector3\((-?[\d.]+), (-?[\d.]+), (-?[\d.]+)\), scale: ([\d.]+), rotY: (-?[\d.]+)/g)].map(m=>({pos:new THREE.Vector3(+m[1],+m[2],+m[3]),scale:+m[4],rotY:+m[5]}));
assert.equal(boats.length,3);assert.match(src,/addPropColliders\(solids, 'sailboat', boats\)/,'sailboats are solid');
const scene=new THREE.Scene(),track=new TrackSystem(scene,'sunset');scene.updateMatrixWorld(true);
const terrain=track.sceneryGroup.children.find(o=>o.isMesh&&o.geometry.parameters?.widthSegments===128);
const ray=new THREE.Raycaster();
for(const b of boats){
 const near=track.getClosestTrackPoint(b.pos.x,b.pos.z);
 assert.ok(near.distanceToCenter>track.roadWidth/2+4.4*b.scale+4,`boat at ${b.pos.x},${b.pos.z} is ${near.distanceToCenter.toFixed(1)} from the road centre`);
 ray.set(new THREE.Vector3(b.pos.x,100,b.pos.z),new THREE.Vector3(0,-1,0));
 assert.ok(ray.intersectObject(terrain,false)[0].point.y<0,`boat at ${b.pos.x},${b.pos.z} floats on water`);
}
const c=new MapCollision();addPropColliders(c,'sailboat',[{pos:new THREE.Vector3(0,0,0),scale:1,rotY:0}]);
assert.equal(c.resolve({x:0,y:.1,z:8},{x:0,z:-8}),true,'a kart cannot drive through a hull');
// The chase camera stops in front of scenery instead of filming through it.
assert.equal(c.firstHit(new THREE.Vector3(0,1.2,8),new THREE.Vector3(0,3,14)),1,'clear line');
assert.ok(c.firstHit(new THREE.Vector3(0,1.2,8),new THREE.Vector3(0,1.2,-8))<.3,'line into the hull');
const cam=new CameraController(1);cam.solids=c;
const kart={config:{topSpeed:40},position:{x:0,y:0,z:8},rotation:{y:0},speed:0,spinOutTimer:0,boostTimer:0,isGliding:false,isDrifting:false,driftDirection:0};
cam.update(kart,.016);assert.ok(cam.camera.position.z>4.4+.3,'camera stays on the near side of the hull: '+cam.camera.position.z.toFixed(2));
cam.solids=null;for(let i=0;i<120;i++)cam.update(kart,.016);assert.ok(cam.camera.position.z<4,'without scenery it sits at chase distance');
console.log('PASS sailboats sit on the water, clear of the road, their hulls are solid, and the chase camera stops in front of scenery');
