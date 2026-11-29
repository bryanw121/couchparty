import assert from 'node:assert/strict';
import {createCanvas} from '@napi-rs/canvas';
import {Vector3,Scene,PerspectiveCamera} from 'three';
import {createVolleyEffects} from '../web/volley-effects.js';
import {samplePose} from '../web/volley-animation.js';
import {sampleShowcase,MOVES} from '../web/volley-showcase.js';
import {createAthlete,animateAthlete,solveArm} from '../web/volley-athlete.js';
import {createMatch,step,setInput,snapshot} from '../src/games/volley-sim.js';
const beforeDocument=globalThis.document;globalThis.document={createElement:()=>createCanvas(64,64)};
const initial=createMatch([{id:'you'}]),rig=createAthlete(initial.players[0],0);const signatures=[];
function finite(value){if(typeof value==='number')assert.ok(Number.isFinite(value));else if(Array.isArray(value))value.forEach(finite);else if(value&&typeof value==='object')Object.values(value).forEach(finite);}
for(let index=0;index<MOVES.length;index++){
 for(let frame=0;frame<156;frame++){
  const s=sampleShowcase(index*2.6+frame/60),copy=JSON.stringify(s),p=s.players[0],pose=samplePose(p,s,s.time,frame*.1,false);finite(pose);
  animateAthlete(rig,p,s,s.time,1/60,false);rig.root.updateMatrixWorld(true);
  rig.root.traverse(o=>{assert.ok(o.matrixWorld.elements.every(Number.isFinite),'all animated transforms finite');});assert.equal(JSON.stringify(s),copy,'presentation cannot mutate simulation data');
 }
 const s=sampleShowcase(index*2.6+.86);signatures.push(JSON.stringify(samplePose(s.players[0],s,s.time).hands));
}
assert.ok(new Set(signatures).size>=5,'actions need distinct silhouettes, not a single generic swing');
const anticipation=sampleShowcase(.3);assert.equal(samplePose(anticipation.players[0],anticipation,.3).mode,'ready','contact poses must not start before the recorded contact');
rig.motion.lastAction=3;rig.motion.time=4;animateAthlete(rig,anticipation.players[0],anticipation,3.98,1/60);assert.equal(rig.motion.lastAction,3,'small network clock corrections cannot replay old contact effects');
const arm=rig.arms[0];
for(const target of [new Vector3(0,-5,0),new Vector3(0,5,0),new Vector3(0,0,5),arm.shoulder.position.clone()]){
 solveArm(arm,target);rig.root.updateMatrixWorld(true);
 const shoulder=arm.shoulder.getWorldPosition(new Vector3()),elbow=arm.elbow.getWorldPosition(new Vector3()),hand=arm.elbow.localToWorld(new Vector3(0,-.43,0));
 assert.ok(Math.abs(shoulder.distanceTo(elbow)-.39)<1e-6);assert.ok(Math.abs(elbow.distanceTo(hand)-.43)<1e-6,'IK keeps limb lengths constant at unreachable targets');
}
const s=createMatch([{id:'you'}]);s.phase='rally';s.ball.y=30;setInput(s,'you',{jump:true});step(s);assert.equal(s.players[0].jumpAt,s.time);for(let i=0;i<90;i++)step(s);assert.ok(s.players[0].landAt>0,'landing timestamp comes from actual physics');
const a=createMatch(),b=createMatch();for(let n=0;n<1000;n++){step(a);step(b);for(const p of a.players)samplePose(p,a,a.time,n*.1);assert.deepEqual(snapshot(a),snapshot(b),'sampling animation cannot change gameplay outcomes');}
s.players[0].contact={x:1,y:2,z:3};const published=snapshot(s);published.players[0].contact.x=99;assert.equal(s.players[0].contact.x,1,'published contacts are isolated from simulation state');
const scene=new Scene(),fx=createVolleyEffects(scene),count=scene.children.length,camera=new PerspectiveCamera();
for(let i=0;i<500;i++){fx.burst(0,1,0,i%2===0);fx.update(1/60,snapshot(a),camera,false);}assert.equal(scene.children.length,count,'long matches must not accumulate effect meshes');
fx.update(.1,snapshot(a),camera,true);assert.ok(scene.children.every(o=>!o.visible),'reduced motion removes decorative particles, rings and trails');
scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});
rig.root.traverse(o=>{o.geometry?.dispose();if(o.material)o.material.dispose();});globalThis.document=beforeDocument;
console.log('PASS animation: six distinct action studies, finite rig transforms, constant IK bone lengths, authoritative jump/landing cues and presentation-independent gameplay');
