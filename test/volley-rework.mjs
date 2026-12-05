import assert from 'node:assert/strict';
import {createMatch,setInput,step,point,snapshot,landing,matchPoint,receiver,PERFECT_WINDOW} from '../src/games/volley-sim.js';
import {controllerFrame} from '../src/realtime.js';
const advance=(s,n)=>{for(let i=0;i<n;i++)step(s,1/60);};
// Serve rotation: partners alternate each time their team wins the serve back.
{
  const s=createMatch([{id:'a'},{id:'b'},{id:'c'},{id:'d'}],11);
  advance(s,181);assert.equal(s.serverId,'a');
  const servers=['a'];
  const win=team=>{s.phase='rally';point(s,team,'Ball down');advance(s,150);servers.push(s.serverId);};
  win(0);win(1);win(1);win(0);win(1);win(0);
  // Mint keeps a; side-out to Coral b; Coral keeps b; side-out Mint c; side-out Coral d; side-out Mint a.
  assert.deepEqual(servers,['a','a','b','b','c','d','a']);
}
// Match point and deuce.
{
  const s=createMatch([],7);s.score=[6,4];assert.equal(matchPoint(s),0);
  s.score=[6,6];assert.equal(matchPoint(s),-1,'tied at deuce is not match point');
  s.score=[7,8];assert.equal(matchPoint(s),1);
  s.score=[3,2];assert.equal(matchPoint(s),-1);
  assert.equal(snapshot(s).matchPoint,-1);
}
// Perfect spike only when the press lands right at contact; late buffered presses are normal spikes.
{
  const setup=()=>{const m=createMatch([{id:'h'}]);m.phase='rally';m.players[0].x=-4;m.players[0].z=0;m.players[0].y=.8;Object.assign(m.ball,{x:-3.6,y:2.8,z:0,vx:0,vy:0,vz:0});return m;};
  const fast=setup();setInput(fast,'h',{hit:true,ax:1,az:0});step(fast);assert.equal(fast.call,'Perfect spike!');assert.equal(fast.players[0].stats.perfects,1);assert.equal(snapshot(fast).perfect,true);
  const early=setup();early.ball.y=6;setInput(early,'h',{hit:true});
  let n=0;while(early.call!=='Spike!'&&early.call!=='Perfect spike!'&&n++<40){early.ball.y-=.12;early.players[0].y=.8;early.players[0].vy=0;step(early);}
  assert.ok(n*(1/60)>PERFECT_WINDOW,'contact came after the window');assert.equal(early.call,'Spike!');
  assert.ok(Math.abs(fast.ball.vx)>Math.abs(early.ball.vx),'perfect spike is faster');
  // A perfect spike still clears the net.
  const t=-fast.ball.x/fast.ball.vx,yAtNet=fast.ball.y+fast.ball.vy*t-6.5*t*t;assert.ok(yAtNet>2.4,'perfect spike clears the tape');
}
// Whose ball: nearest receiver on the landing side, phones get it in the compact frame.
{
  const s=createMatch([{id:'h'}]);s.phase='rally';s.lastTeam=1;s.lastPlayer=s.players[1].id;
  s.players[0].x=-6;s.players[0].z=-3;s.players[2].x=-3;s.players[2].z=3;
  Object.assign(s.ball,{x:2,y:3,z:-2.5,vx:-4,vy:2,vz:-.5});
  const land=landing(s.ball);assert.ok(land.x<0);
  assert.equal(receiver(s),'h');
  const g=snapshot(s),c=controllerFrame(g);assert.equal(c.receiver,'h');assert.equal(c.touchTeam,1);assert.ok('matchPoint' in c);
  assert.equal(c.players[0].hits,0);
  s.phase='serve';assert.equal(receiver(s),null);
}
// The TV gets a queued human hit's aim to draw the target.
{
  const s=createMatch([{id:'h'}]);s.phase='rally';Object.assign(s.ball,{x:5,y:5,z:0,vx:0,vy:0,vz:0});
  setInput(s,'h',{hit:true,ax:.5,az:-.5});const g=snapshot(s);assert.deepEqual(g.players[0].aim,{ax:.5,az:-.5});
  assert.equal(g.players[1].aim,null);
}
console.log('PASS rework: serve rotation, match point/deuce, perfect spike window and net clearance, whose-ball receiver in phone frames, queued aim for the TV');
// Motion math: recentred tilt aims, iOS's inverted gravity gives the same answer, flicks register.
{
  const {screenGravity,pose,aimFrom,swingForce}=await import('../web/volley-motion.js');
  const tilt=(rollDeg,pitchDeg,sign=1)=>{const r=rollDeg*Math.PI/180,p=pitchDeg*Math.PI/180;return {x:-Math.sin(r)*9.81*sign,y:Math.cos(r)*Math.sin(p)*9.81*sign,z:Math.cos(r)*Math.cos(p)*9.81*sign};};
  for(const sign of [1,-1]){
    const flip=(()=>{const s=screenGravity(tilt(0,50,sign),0,1);return s.z+s.y<0?-1:1;})();
    const ref=pose(screenGravity(tilt(0,50,sign),0,flip));
    const right=aimFrom(pose(screenGravity(tilt(22,50,sign),0,flip)),ref);assert.ok(right.x>.95&&Math.abs(right.z)<.05,'right edge down aims right');
    const away=aimFrom(pose(screenGravity(tilt(0,30,sign),0,flip)),ref);assert.ok(away.z<-.85&&Math.abs(away.x)<.05,'top tipped away aims up the TV');
    const still=aimFrom(ref,ref);assert.equal(still.x,0);assert.equal(still.z,0);
  }
  // Sideways hold (screen angle 90, top of the phone to the left): device +x is up, -y is right.
  {const held=(rollDeg,pitchDeg)=>{const v=tilt(rollDeg,pitchDeg);return {x:v.y,y:-v.x,z:v.z};};
   const ref=pose(screenGravity(held(0,50),90,1));const right=aimFrom(pose(screenGravity(held(20,50),90,1)),ref);assert.ok(right.x>.85&&Math.abs(right.z)<.05,'sideways hold: right edge down aims right');
   const away=aimFrom(pose(screenGravity(held(0,35),90,1)),ref);assert.ok(away.z<-.6&&Math.abs(away.x)<.05,'sideways hold: tipping away aims up');}
  assert.ok(swingForce({acceleration:{x:12,y:10,z:3}})>14);assert.ok(swingForce({acceleration:{x:1,y:1,z:1}})<14);
  assert.ok(swingForce({accelerationIncludingGravity:{x:0,y:30,z:0}})>14,'falls back to total force without linear acceleration');
  console.log('PASS motion: recentred tilt aim on Android and iOS gravity signs, swing detection');
}
