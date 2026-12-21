import {createMatch,setInput,step,snapshot,landing} from '/home/claude/couchparty/src/games/volley-sim.js';
export function rally(){const names=['Mia','Rio','Dev','Ari'];const s=createMatch(names.map((n,i)=>({id:'p'+i,name:n})));const rest=[0,0,0,0];
 return {s,snap:()=>snapshot(s),tick(){
  const b=s.ball,L=landing(b);
  s.players.forEach((p,i)=>{const own=p.team?1:-1,mate=s.players.find(q=>q.team===p.team&&q!==p),m={x:0,z:0,ax:0,az:0};
   if(s.phase==='serve'){if(p.id===s.serverId&&s.time>s.serveReadyAt+.6){Object.assign(m,{serve:true,serveRound:s.serveRound,ax:.1,az:Math.sin(s.rally*2.1)*.8});}}
   if(s.phase==='rally'){
    const mySide=L.x*own>0,touch=s.lastTeam===p.team?s.touches:0,last=s.lastPlayer===p.id;let tx=own*4.6,tz=i<2?-2:2;
    const closer=!last&&(s.lastPlayer===mate.id||Math.hypot(p.x-L.x,p.z-L.z)<=Math.hypot(mate.x-L.x,mate.z-L.z));
    if(mySide&&closer&&touch<3){const h=touch===1?2.45:touch===2?3.35:1.05,d=b.vy*b.vy+26*(b.y-h),t=d>0?(b.vy+Math.sqrt(d))/13:0;tx=b.x+b.vx*t-own*-.35*(touch===2?1:.8);tz=b.z+b.vz*t;
      const near=Math.hypot(p.x-b.x,p.z-b.z)<1.25;
      if(touch===0&&b.vy<0&&b.y<1.45&&near)Object.assign(m,{pass:true});if(touch===1&&b.vy<0&&b.y<2.75&&near)m.set=true;
      if(touch===2){if(t<.5&&b.vy<0&&p.y===0&&Math.hypot(p.x-tx,p.z-tz)<1)m.jump=true;if(p.y>.55&&b.y<p.y+2.55&&near){m.hit=true;m.ax=.25;m.az=Math.sin(s.rallyContacts*1.7)*.9;}}
    }else if(mySide&&touch>=1&&!closer||last&&touch===1){tx=own*1.7;tz=p.z*.6;}
    else if(!mySide&&s.lastTeam!==p.team&&s.touches===2&&i===(p.team?1:0)){tx=own*.75;tz=L.z;const a=s.players.find(q=>q.team!==p.team&&q.y>.5);if(a&&p.y===0&&Math.abs(p.x)<1.4)m.jump=true;}
    const dx=tx-p.x,dz=tz-p.z,d=Math.hypot(dx,dz);if(d>.12){const k=Math.min(1,d/.5)/d;m.x=dx*k;m.z=dz*k;}
   }
   setInput(s,p.id,m);});
  step(s,1/60);}};}
if(process.argv[1].endsWith('play.mjs')){const r=rally();let e=-1;for(let i=0;i<60*50;i++){r.tick();const s=r.s;if(s.event!==e){e=s.event;const p=s.players.find(p=>p.id===s.lastPlayer);console.log(s.time.toFixed(2),s.call,p?.name,'y'+s.ball.y.toFixed(1),p&&'d'+Math.hypot(p.x-s.ball.x,p.z-s.ball.z).toFixed(1)+' py'+p.y.toFixed(1)+' x'+p.x.toFixed(1));}}}
