import assert from 'node:assert/strict';
import {build} from 'esbuild';
import * as THREE from 'three';
import {createCanvas} from '@napi-rs/canvas';
import {loadDriver} from '../scripts/driver-grip-fixture.mjs';
const source=await loadDriver('mario');
globalThis.window={};globalThis.document={createElement:()=>createCanvas(128,128),querySelectorAll:()=>[]};
globalThis.gripLoads=[];
await build({stdin:{contents:"export {createKartMesh} from './web/kart/game/kartModel';export {animateDriverReaction} from './web/kart/game/driverAnimation';",resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',outfile:'dist/grip-loading-test.mjs',plugins:[{name:'deferred-model-network',setup(b){
 b.onResolve({filter:/GLTFLoader\.js$/},()=>({path:'loader',namespace:'fixture'}));
 b.onLoad({filter:/.*/,namespace:'fixture'},()=>({contents:'export class GLTFLoader{load(url,ready,progress,failed){globalThis.gripLoads.push({url,ready,failed});}}',loader:'js'}));
}}]});
const {createKartMesh,animateDriverReaction}=await import('../dist/grip-loading-test.mjs');
const config={id:'p1',name:'Mario',topper:'cap',color:'#e22c30',number:1};
const first=createKartMesh(config);assert.equal(first.driverHead.visible,true);assert.equal(first.steeringWheel.position.y,.64,'fallback keeps its original cockpit fit while loading');
gripLoads.shift().ready({scene:source});await new Promise(setImmediate);
assert.equal(first.driverHead.visible,false);assert.ok(first.driverHead.userData.steeringGrip);assert.equal(first.steeringWheel.position.y,.782);
const second=createKartMesh({...config,id:'p2'});await new Promise(setImmediate);
const firstModel=first.driverHead.userData.glbDriver.children[0],secondModel=second.driverHead.userData.glbDriver.children[0];
assert.notEqual(firstModel.getObjectByName('GripHandL'),secondModel.getObjectByName('GripHandL'));
const untouched=secondModel.getObjectByName('GripHandL').quaternion.toArray();
first.steeringWheel.rotation.z=.65;animateDriverReaction(first.driverHead,1/60,{steer:1,boost:true});assert.ok(first.driverHead.userData.steeringGrip.maxError<.002);assert.deepEqual(secondModel.getObjectByName('GripHandL').quaternion.toArray(),untouched);
const failed=createKartMesh({...config,id:'p3',name:'Luigi',topper:'cat'});gripLoads.shift().failed(Error('controlled network failure'));await new Promise(setImmediate);
assert.equal(failed.driverHead.visible,true);assert.equal(failed.steeringWheel.position.y,.64,'failed load retains playable fallback');
const invalid=createKartMesh({...config,id:'p4',name:'Peach',topper:'bow'});gripLoads.shift().ready({scene:new THREE.Group()});await new Promise(setImmediate);
assert.equal(invalid.driverHead.visible,true);assert.equal(invalid.steeringWheel.position.y,.64,'invalid skeleton restores wheel transform');assert.equal(invalid.bodyGroup.getObjectByName('peach-glb-driver'),undefined);
for(const [name,topper]of [['Daisy','bunny'],['Yoshi','horns']]){
 const added=createKartMesh({...config,id:name,name,topper});
 gripLoads.shift().ready({scene:new THREE.Group()});await new Promise(setImmediate);
 assert.equal(added.driverHead.visible,false,name+' keeps its newly deployed model without requiring the three older steering rigs');
 assert.ok(added.driverHead.userData.glbDriver);
 assert.equal(added.driverHead.userData.steeringGrip,undefined);
}
console.log('PASS actual asynchronous driver attachment, delayed/failing/invalid assets, cockpit restoration and independent multiplayer grip rigs');
delete globalThis.window;delete globalThis.document;
