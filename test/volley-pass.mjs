import assert from 'node:assert/strict';
import {createMatch,setInput,step,COURT} from '../src/games/volley-sim.js';
const fixture=(team=0)=>{
 const s=createMatch(Array.from({length:4},(_,i)=>({id:'p'+i,name:'Player '+i})));
 s.phase='rally';const p=s.players[team],mate=s.players[team+2];p.x=team?4:-4;p.z=0;mate.x=team?3:-3;mate.z=2;
 Object.assign(s.ball,{x:p.x,y:1.5,z:0,vx:0,vy:0,vz:0});return {s,p,mate};
};
for(const team of [0,1]){
 const shots={};
 for(const kind of ['hit','set','pass']){
  const {s,p,mate}=fixture(team);const start={...s.ball};setInput(s,p.id,{[kind]:true});step(s);
  const flight=kind==='set'?1.65:kind==='pass'?1.25:1.7;
  const targetX=start.x+s.ball.vx*flight,targetZ=start.z+s.ball.vz*flight;
  if(kind==='hit')assert.ok(targetX*(team?1:-1)<0,'Hit goes across the net');
  else{assert.ok(Math.abs(targetX-mate.x)<.001,kind+' feeds teammate');assert.ok(Math.abs(targetZ-mate.z)<.001);}
  assert.equal(p.stats[kind==='set'?'sets':'passes'],1);assert.equal(p.stats.saves,0);
  shots[kind]=s.ball.vy;
  setInput(s,p.id,{});for(let j=0;j<6;j++)step(s);assert.equal(p.hits,1,'one press produces one contact');
 }
 assert.ok(shots.set>shots.pass,'Set has a higher arc than forearm Pass');
 const {s,p}=fixture(team);p.y=.8;s.ball.y=2.8;setInput(s,p.id,{pass:true});step(s);assert.equal(p.stats.passes,1);assert.equal(p.stats.spikes,0,'Pass remains a pass while airborne');
 const buffered=fixture(team);buffered.s.ball.x=buffered.p.x+(team?-2:2);
 setInput(buffered.s,buffered.p.id,{pass:true});step(buffered.s);assert.equal(buffered.p.hits,0);
 setInput(buffered.s,buffered.p.id,{});Object.assign(buffered.s.ball,{x:buffered.p.x,y:1.5,z:0,vx:0,vy:0,vz:0});step(buffered.s);
 assert.equal(buffered.p.stats.passes,1);assert.equal(buffered.s.lastShot,'Pass');
 const vx=buffered.s.ball.vx;assert.ok(Math.abs(buffered.p.x+vx*1.25-buffered.mate.x)<.001,'released pass retains teammate target during contact buffer');
}
console.log('PASS both teams: distinct Hit/Set/Pass targets and arcs, airborne Pass, buffered tap intent and one-contact stats');
