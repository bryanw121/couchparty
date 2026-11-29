import {createMatch,snapshot} from '../src/games/volley-sim.js';
export const MOVES=['Pass','Set','Spike!','Block!','Diving save!','Celebrate'];
// Explicit animation study, not a simulated rally or a competitive result.
export function sampleShowcase(seconds){
  const index=Math.floor(seconds/2.6)%MOVES.length,t=seconds%2.6,kind=MOVES[index];
  const s=snapshot(createMatch()),p=s.players[0];
  s.time=t;s.phase=kind==='Celebrate'?'point':'rally';s.serving=0;s.winner=kind==='Celebrate'?0:null;
  s.call='Animation showcase · '+kind;s.event=index;s.phaseTime=0;
  p.x=-1.6;p.z=.8;p.vx=0;p.vz=0;p.y=0;p.action=kind;p.actionAt=.8;p.landAt=-10;p.jumpAt=-10;p.diveAt=-10;p.windupAt=.55;
  if(kind==='Spike!'||kind==='Block!'){
    p.jumpAt=.22;const a=Math.max(0,t-.22);p.y=Math.max(0,7.8*a-6.5*a*a);p.vy=7.8-13*a;
    if(t>1.42)p.landAt=1.42;if(kind==='Block!')p.x=-.7;
  }
  if(kind==='Diving save!'){p.diveAt=.4;p.dive=Math.max(0,.88-t);p.x=-3+Math.min(1,Math.max(0,t-.4)*2)*2;}
  const contact={x:p.x+(kind==='Spike!'||kind==='Block!'?.30:.55),y:kind==='Spike!'||kind==='Block!'?p.y+2.15:kind==='Set'?2.15:kind==='Diving save!'?.7:1.4,z:p.z};
  p.contact=contact;
  const flight=Math.max(0,t-.8);
  s.ball={...contact,x:t<.8?contact.x+(.8-t)*3:contact.x+flight*5,y:Math.max(.24,contact.y+(t<.8?(.8-t)*2:flight*2-flight*flight*3)),vx:t<.8?-3:5,vy:2,vz:0};
  s.landing={x:4,z:.8,t:1};return s;
}
