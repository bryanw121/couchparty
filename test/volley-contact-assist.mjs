import assert from 'node:assert/strict';
import {createMatch,setInput,step,CONTACT_ASSIST} from '../src/games/volley-sim.js';
import {ballIndicator} from '../web/volley-ball-indicator.js';
import {createBallMarkers} from '../web/volley-ball-markers.js';
import * as THREE from 'three';
const setup=()=>{const s=createMatch(Array.from({length:4},(_,i)=>({id:'p'+i,name:'Player '+i})));s.phase='rally';for(const p of s.players){p.x=p.team?5:-5;p.z=p.id==='p0'?0:4;}Object.assign(s.ball,{x:-8,y:3.5,z:0,vx:0,vy:0,vz:0});return s;};
for(const action of ['pass','set','hit']){
 const s=setup(),p=s.players[0];setInput(s,p.id,{[action]:true});setInput(s,p.id,{});
 // Release before a tick; the received press must not get overwritten.
 for(let i=0;i<24;i++){Object.assign(s.ball,{x:-8,y:3.5,z:0,vx:0,vy:0,vz:0});step(s);}
 assert.equal(p.hits,0);assert.ok(p.buffer>0,'early press remains buffered after 400 ms');
 Object.assign(s.ball,{x:p.x+(action==='hit'?1.6:1.78),y:2.7,z:0,vx:0,vy:0,vz:0});step(s);
 assert.equal(p.hits,1,action+' connects with broader reach/height after an early tap');
 for(let i=0;i<10;i++)step(s);assert.equal(p.hits,1,'one tap cannot repeat');
 const expired=setup(),ep=expired.players[0];setInput(expired,ep.id,{[action]:true});setInput(expired,ep.id,{});
 for(let i=0;i<45;i++){Object.assign(expired.ball,{x:-8,y:3.5,z:0,vx:0,vy:0,vz:0});step(expired);}
 Object.assign(expired.ball,{x:-5,y:1.5,z:0,vx:0,vy:0,vz:0});step(expired);assert.equal(ep.hits,0,'expired intent never becomes a phantom hit');
 const late=setup();Object.assign(late.ball,{x:-5,y:.24,z:0,vx:0,vy:-4,vz:0});setInput(late,'p0',{[action]:true});step(late);assert.equal(late.players[0].hits,1,action+' can save a low ball before it lands');
 const quick=setup();Object.assign(quick.ball,{x:-5,y:1.5,z:0,vx:0,vy:0,vz:0});setInput(quick,'p0',{[action]:true});setInput(quick,'p0',{});step(quick);assert.equal(quick.players[0].hits,1,'press/release within one simulation tick is retained');
 const other=setup();other.players[0].x=-.6;Object.assign(other.ball,{x:.4,y:1.5,z:0});setInput(other,'p0',{[action]:true});step(other);assert.equal(other.players[0].hits,0,'assistance cannot reach across the net');
}
for(const y of [.22,1,4,9,12]){
 const cue=ballIndicator({x:2,y,z:1,vx:2,vy:-3,vz:0});
 for(const value of Object.values(cue))if(typeof value==='number')assert.ok(Number.isFinite(value));
 assert.ok(cue.shadowOpacity>=.3&&cue.shadowOpacity<=.6);assert.ok(cue.shadowRadius>=.78&&cue.shadowRadius<=1.7);
 assert.ok(cue.landingOpacity>.6&&cue.landingOpacity<=1);assert.equal(cue.visible,true);
}
const high=ballIndicator({x:0,y:7,z:0,vx:0,vy:0,vz:0}),low=ballIndicator({x:0,y:.3,z:0,vx:0,vy:-3,vz:0});
assert.ok(high.shadowRadius>low.shadowRadius&&high.shadowOpacity<low.shadowOpacity,'shadow broadens and softens with altitude');
assert.ok(low.landingRadius<high.landingRadius&&low.landingOpacity>high.landingOpacity,'landing ring tightens and brightens near touchdown');
assert.equal(ballIndicator({x:8,y:4,z:0,vx:20,vy:0,vz:0}).out,true);
assert.equal(ballIndicator({x:8,y:4,z:0,vx:20,vy:0,vz:0}).x>9,true,'out marker is not falsely clamped inside court');
assert.equal(ballIndicator({x:0,y:2,z:0,vx:0,vy:0,vz:0},'serve').visible,false);
const scene=new THREE.Scene(),markers=createBallMarkers(scene,new THREE.Texture());
const cue=markers.update({x:2,y:4,z:1,vx:3,vy:-1,vz:0},'rally');
assert.equal(scene.children.length,4);assert.equal(markers.shadow.position.x,2);assert.equal(markers.shadow.scale.x,cue.shadowRadius);
for(const mesh of [markers.ring,markers.outline,markers.fill]){assert.equal(mesh.position.x,cue.x);assert.equal(mesh.scale.x,cue.landingRadius);assert.equal(mesh.material.depthWrite,false);mesh.geometry.computeBoundingSphere();assert.ok(Number.isFinite(mesh.geometry.boundingSphere.radius));}
markers.update({x:2,y:4,z:1,vx:3,vy:-1,vz:0},'point');assert.equal(markers.ring.visible,false);
// Third-touch Pass/Set safely returns the ball over the net instead of feeding a teammate.
for(const action of ['pass','set']){
 const third=setup(),p=third.players[0];third.lastTeam=0;third.lastPlayer='p2';third.touches=2;
 Object.assign(third.ball,{x:-5,y:1.5,z:0,vx:0,vy:0,vz:0});
 setInput(third,'p0',{[action]:true});step(third);
 assert.ok(third.ball.vx>0,'third-touch '+action+' returns the ball across the net');
 assert.equal(third.phase,'rally','third-touch '+action+' does not cause four touches');
}
// Jumping near the net does not block one's own team's set.
{
 const ownSet=setup(),p=ownSet.players[0];p.x=-.8;p.y=1;p.z=0;ownSet.lastTeam=0;ownSet.lastPlayer='p2';ownSet.touches=1;
 Object.assign(ownSet.ball,{x:-.4,y:2.8,z:0,vx:1,vy:1,vz:0});
 step(ownSet);assert.notEqual(ownSet.call,'Block!','own-team ball is never blocked');
}
// 160 ms jump buffer executes cleanly upon landing, and explicit reset cancels buffered inputs.
{
 const j=setup(),p=j.players[0];p.y=.25;p.vy=-4;setInput(j,'p0',{jump:true});setInput(j,'p0',{});
 for(let i=0;i<8;i++)step(j);assert.ok(p.vy>4,'buffered jump fires immediately on landing');
 const r=setup(),rp=r.players[0];rp.vx=4;setInput(r,'p0',{pass:true,jump:true});assert.ok(rp.buffer>0&&rp.jumpBuffer>0);
 setInput(r,'p0',{reset:true});assert.equal(rp.buffer,0);assert.equal(rp.jumpBuffer,0);assert.equal(rp.vx,0);
}
console.log('PASS quick/early/low-ball contacts for Hit/Set/Pass, 3rd-touch returns, own-team block guard, jump buffer, reset, and dynamic shadow/landing cues');
