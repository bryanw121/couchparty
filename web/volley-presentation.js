// Short visual extrapolation removes snapshot wait without changing game physics.
export function presentVolley(latest,previous,age,dt){
 const horizon=latest.phase==='rally'?Math.max(0,Math.min(.05,age)):0;
 const a=1-Math.exp(-35*Math.max(0,dt)),oldPlayers=new Map(previous.players.map(p=>[p.id,p]));
 const blend=(from,to)=>from+(to-from)*a,clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
 return {...latest,ball:{...latest.ball,x:blend(previous.ball.x,latest.ball.x+latest.ball.vx*horizon),y:blend(previous.ball.y,Math.max(0,latest.ball.y+latest.ball.vy*horizon-6.5*horizon*horizon)),z:blend(previous.ball.z,latest.ball.z+latest.ball.vz*horizon)},players:latest.players.map(p=>{const old=oldPlayers.get(p.id)||p;return {...p,x:blend(old.x,clamp(p.x+p.vx*horizon,p.team===0?-10:.5,p.team===0?-.5:10)),y:blend(old.y,Math.max(0,p.y+(p.vy||0)*horizon-6.5*horizon*horizon)),z:blend(old.z,clamp(p.z+p.vz*horizon,-5.5,5.5))};})};
}
