// Original, deterministic arcade volleyball. Metres, seconds; X crosses the net,
// Z runs along it. Shared by the authoritative room and same-device practice.
export const COURT = { half:9, depth:4.5, net:2.4, gravity:13 };
export const PERFECT_WINDOW=.14;
export const CONTACT_ASSIST = {feedBuffer:.55,hitBuffer:.48,feedReach:1.85,hitReach:1.7,maxHeight:2.85,minHeight:.05};
export const clamp = (n,a,b) => Math.max(a,Math.min(b,n));
const number = v => typeof v==='number' && Number.isFinite(v) ? clamp(v,-1,1) : 0;
export function cleanInput(m={}) {
  let x=number(m.x),z=number(m.z),len=Math.hypot(x,z);
  if(len>1){x/=len;z/=len;}
  return {x,z,ax:number(m.ax),az:number(m.az),hit:m.hit===true,jump:m.jump===true,pass:m.pass===true,dive:m.dive===true,set:m.set===true,serve:m.serve===true};
}
export function createMatch(humans=[],target=7) {
  const players=Array.from({length:4},(_,i)=>({
    id:humans[i]?.id||'cpu-'+i,name:humans[i]?.name||['Mia','Rio','Dev','Ari'][i],
    color:humans[i]?.color||['#6ce3d4','#ff936f','#8bbcff','#ffd671'][i],
    team:i%2,bot:!humans[i],x:i%2?5:-5,z:i<2?-2:2,y:0,vy:0,vx:0,vz:0,
    input:cleanInput(),lastInput:-100,previous:{},cooldown:0,diveCooldown:0,buffer:0,jumpBuffer:0,dive:0,anim:0,hits:0,
    stats:{pointsWon:0,aces:0,spikes:0,blocks:0,passes:0,sets:0,saves:0,errors:0,serves:0,perfects:0},pressAim:{ax:0,az:0},pressAt:-10,
    action:'ready',actionAt:-10,jumpAt:-10,landAt:-10,diveAt:-10,windupAt:-10,contact:null,
  }));
  const s={kind:'volley',phase:'countdown',time:0,phaseTime:3,score:[0,0],target:[7,11,15].includes(target)?target:7,
    players,ball:{x:-5,y:2,z:-2,vx:0,vy:0,vz:0},serving:0,lastTeam:-1,lastPlayer:null,touches:0,
    event:0,call:'Get ready',winner:null,rally:0,lastBlock:false,lastShot:null,rallyContacts:0,longestRally:0,finishedAt:null,
    serverId:null,serveRound:0,serveRequested:false,serveReadyAt:0,paused:false,
    serverSlot:[0,0],hasServed:[false,false],serveAim:{ax:0,az:0},lastPerfect:false};
  resetServe(s);return s;
}
function event(s,call){s.event++;s.call=call;}
// Teammates alternate serves: a team that wins the serve back (side-out)
// hands the ball to the partner who did not serve last time.
function currentServer(s){const team=s.players.filter(p=>p.team===s.serving);return team[s.serverSlot[s.serving]%team.length]||team[0];}
// A team is at match point when one more point wins (target reached and two clear).
export function matchPoint(s){
  for(const t of [0,1])if(s.score[t]+1>=s.target&&s.score[t]+1-s.score[1-t]>=2)return t;
  return -1;
}
// Human aim: x is depth on the opponent court (+1 deep, -1 short), z is the lane.
const aimOf=i=>({ax:i.ax,az:i.az});
const hasAim=a=>Math.hypot(a.ax,a.az)>.2;
function resetServe(s){
  for(const [i,p] of s.players.entries()){
    p.x=p.team?5:-5;p.z=i<2?-2:2;p.y=0;p.vy=0;p.dive=0;p.vx=0;p.vz=0;p.buffer=0;p.jumpBuffer=0;p.cooldown=0;p.diveCooldown=0;
  }
  const p=currentServer(s);
  Object.assign(s.ball,{x:p.x,y:2,z:p.z,vx:0,vy:0,vz:0});
  s.lastTeam=-1;s.lastPlayer=null;s.touches=0;s.lastBlock=false;s.lastShot=null;s.rallyContacts=0;
}
export function setInput(s,id,m){
  if(s.paused)return;
  const p=s.players.find(p=>p.id===id);if(!p||p.bot)return;
  if(m?.reset===true){p.input=cleanInput();p.previous={};p.buffer=0;p.jumpBuffer=0;p.dive=0;p.vx=0;p.vz=0;p.lastInput=s.time;return;}
  const input=cleanInput(m);
  // Only a new press by this rally's designated server can launch the ball.
  // Old buffered/held inputs from countdown, the prior point or another player
  // cannot accidentally start a serve after a state transition.
  if(s.phase==='serve'&&id===s.serverId&&m.serveRound===s.serveRound&&input.serve&&!p.input.serve){s.serveRequested=true;s.serveAim=aimOf(input);}
  // Capture the press when its packet arrives. A quick press/release between
  // simulation ticks must still count as one buffered action.
  if(s.phase==='rally'){
    queueContact(p,input,p.input,s.time);
    if(input.jump&&!p.input.jump)p.jumpBuffer=.16;
  }
  p.input=input;p.lastInput=s.time;
}
function queueContact(p,input,previous,time){
  if((input.hit&&!previous.hit)||(input.set&&!previous.set)||(input.pass&&!previous.pass)){
    p.bufferAction=input.set?'set':input.pass?'pass':'hit';
    p.buffer=p.bufferAction==='hit'?CONTACT_ASSIST.hitBuffer:CONTACT_ASSIST.feedBuffer;
    p.windupAt=time;p.pressAt=time;p.pressAim=aimOf(input);
  }
}
function prepareServe(s){
  resetServe(s);const p=currentServer(s);s.hasServed[s.serving]=true;
  s.phase='serve';s.phaseTime=0;s.serverId=p.id;s.serveRound++;s.serveRequested=false;s.serveReadyAt=s.time+.9;s.serveAim={ax:0,az:0};
  event(s,p.name+' to serve');
}
export function point(s,team,reason){
  if(s.phase!=='rally')return;
  const last=s.players.find(p=>p.id===s.lastPlayer);
  if(last&&last.team===team&&reason==='Ball down'){
    last.stats.pointsWon++;if(s.lastShot==='Serve')last.stats.aces++;
  }
  if(last&&last.team!==team&&(reason==='Out'||reason==='Four touches'))last.stats.errors++;
  s.longestRally=Math.max(s.longestRally,s.rallyContacts);
  s.score[team]++;
  if(s.serving!==team&&s.hasServed[team])s.serverSlot[team]^=1;
  s.serving=team;
  for(const p of s.players){p.vx=0;p.vz=0;p.buffer=0;}
  event(s,(team===0?'Mint':'Coral')+' point · '+reason);
  if(s.score[team]>=s.target && s.score[team]-s.score[1-team]>=2){s.phase='finished';s.winner=team;s.phaseTime=0;s.finishedAt=s.time;}
  else {s.phase='point';s.phaseTime=2.4;}
}
function launch(s,p,tx,tz,flight,kind){
  const b=s.ball;
  b.vx=(tx-b.x)/flight;b.vz=(tz-b.z)/flight;
  b.vy=(.22-b.y+.5*COURT.gravity*flight*flight)/flight;
  s.lastTeam=p.team;s.lastPlayer=p.id;s.lastBlock=false;s.lastShot=kind;p.hits++;p.anim=.3;s.rallyContacts++;
  s.lastPerfect=false;
  const stat={Serve:'serves',Pass:'passes',Set:'sets','Spike!':'spikes','Diving save!':'saves'}[kind];
  if(stat)p.stats[stat]++;
  action(s,p,kind);
  event(s,kind);
}
function action(s,p,kind){p.action=kind;p.actionAt=s.time;p.contact={x:s.ball.x,y:s.ball.y,z:s.ball.z};}
function settle(p,dt,time){const old=p.y;p.y=Math.max(0,p.y+p.vy*dt);p.vy=p.y>0?p.vy-COURT.gravity*dt:0;if(old>0&&p.y===0)p.landAt=time;}
// Project the descending ball to the court for bot positioning and the landing ring.
export function landing(ball){
  const t=Math.max(0,(ball.vy+Math.sqrt(Math.max(0,ball.vy**2+2*COURT.gravity*Math.max(0,ball.y-.22))))/COURT.gravity);
  return {x:ball.x+ball.vx*t,z:ball.z+ball.vz*t,t};
}
function botInput(s,p){
  const b=s.ball,land=landing(b),own=p.team===0?-1:1;
  const same=s.players.filter(q=>q.team===p.team);
  const incoming=land.x*own>0 || b.x*own>0;
  const nearest=same.slice().sort((a,c)=>Math.hypot(a.x-land.x,a.z-land.z)-Math.hypot(c.x-land.x,c.z-land.z))[0];
  const active=incoming&&nearest===p;
  const tx=active?clamp(land.x,own<0?-8.4:.55,own<0?-.55:8.4):own*4.3;
  const tz=active?clamp(land.z,-4,4):(s.players.indexOf(p)<2?-2:2);
  const dx=tx-p.x,dz=tz-p.z,d=Math.hypot(dx,dz);
  const close=Math.hypot(p.x-b.x,p.z-b.z)<1.5;
  // A deterministic shot spread gives bots variety and occasional sideline
  // errors; perfect identical return targets otherwise create endless rallies.
  return {x:d>.18?dx/Math.max(1,d):0,z:d>.18?dz/Math.max(1,d):0,ax:.15,az:Math.sin(s.rally*2.3+p.team+p.hits*.85)*1.3,
    hit:close&&b.vy<1&&(p.y>.45?b.y<p.y+2.4:p.y===0&&b.y<2.35),jump:close&&b.y>2.3&&b.y<3.9&&b.vy<0,dive:active&&d>2&&land.t<.4};
}
export function step(s,dt=1/60){
  if(s.paused)return;
  dt=clamp(dt,0,1/30);s.time+=dt;
  if(s.phase==='finished')return;
  if(s.phase==='countdown'||s.phase==='point'){
    for(const p of s.players){settle(p,dt,s.time);p.dive=Math.max(0,p.dive-dt);p.anim=Math.max(0,p.anim-dt);}
    s.phaseTime-=dt;
    if(s.phaseTime<=0){
      prepareServe(s);
    }return;
  }
  if(s.phase==='serve'){
    const p=s.players.find(p=>p.id===s.serverId);
    if(!p)return;
    // The ball stays still until the human explicitly serves. A disconnected
    // player's bot replacement can keep the match moving without a human timer.
    if(p.bot?s.time>=s.serveReadyAt:s.serveRequested){
      s.phase='rally';s.rally++;s.serveRequested=false;
      for(const q of s.players)q.previous={...q.input};
      const input=p.bot?{ax:0,az:Math.sin(s.rally)*1.8/3.7}:s.serveAim;
      launch(s,p,(p.team?-1:1)*(5+clamp(input.ax,-1,1)*2.5),clamp(input.az,-1,1)*3.6,1.9,'Serve');
      p.cooldown=.35;
    }
    return;
  }
  for(const p of s.players){
    const own=p.team===0?-1:1;
    const i=p.bot?botInput(s,p):s.time-p.lastInput>.6?cleanInput():p.input;
    p.cooldown=Math.max(0,p.cooldown-dt);p.buffer=Math.max(0,p.buffer-dt);p.jumpBuffer=Math.max(0,p.jumpBuffer-dt);p.dive=Math.max(0,p.dive-dt);p.anim=Math.max(0,p.anim-dt);
    p.diveCooldown=Math.max(0,p.diveCooldown-dt);
    if(p.bot){queueContact(p,i,p.previous,s.time);if(i.jump&&!p.previous.jump)p.jumpBuffer=.16;}
    if(p.jumpBuffer>0&&p.y===0&&p.dive===0){p.vy=7.8;p.y=.01;p.jumpAt=s.time;p.jumpBuffer=0;}
    if(i.dive&&!p.previous.dive&&p.y===0&&p.diveCooldown===0){p.dive=.48;p.diveCooldown=1;p.vx=i.x*11;p.vz=i.z*11;p.diveAt=s.time;}
    const rate=1-Math.exp(-18*dt),speed=5.8;
    if(p.dive<=0){p.vx+=(i.x*speed-p.vx)*rate;p.vz+=(i.z*speed-p.vz)*rate;}
    p.x=clamp(p.x+p.vx*dt,p.team===0?-10:-0+0.5,p.team===0?-.5:10);
    p.z=clamp(p.z+p.vz*dt,-5.5,5.5);
    settle(p,dt,s.time);
    const b=s.ball,feed=p.buffer>0&&(p.bufferAction==='set'||p.bufferAction==='pass');
    const reach=p.dive>0?1.9:feed?CONTACT_ASSIST.feedReach:CONTACT_ASSIST.hitReach;
    // Airborne players near the tape automatically block an opponent's incoming ball,
    // never their own team's set or pass.
    const block=p.y>.35&&s.lastTeam!==p.team&&b.vx*own>0&&Math.abs(p.x)<1.25&&Math.abs(b.x)<.65&&Math.hypot(p.x-b.x,p.z-b.z)<1.4&&Math.abs(b.y-(p.y+1.8))<1;
    const inRange=Math.hypot(p.x-b.x,p.z-b.z)<reach&&b.y>Math.max(CONTACT_ASSIST.minHeight,p.y+CONTACT_ASSIST.minHeight)&&b.y<p.y+(p.dive>0?1.45:CONTACT_ASSIST.maxHeight);
    if((p.buffer>0||block||p.bot&&i.hit)&&inRange&&p.cooldown===0&&b.x*own>-.2){
      if(s.lastPlayer===p.id && !s.lastBlock && !block){p.buffer=0;continue;}
      if(block){
        b.vx=(p.team===0?1:-1)*7;b.vy=1;b.vz*=.5;s.lastPlayer=p.id;s.lastTeam=p.team;s.lastBlock=true;s.lastShot='Block!';s.touches=0;p.stats.blocks++;p.hits++;s.rallyContacts++;event(s,'Block!');
        action(s,p,'Block!');
      }else{
        s.touches=s.lastTeam===p.team?s.touches+1:1;
        if(s.touches>3){s.lastPlayer=p.id;s.lastTeam=p.team;point(s,1-p.team,'Four touches');return;}
        const airborne=p.y>.45&&b.y>p.y+1.7;
        // Hit attacks across the net; Pass/Set feed a teammate on touches 1-2,
        // and safely return the ball across the net on the 3rd touch.
        const mate=s.players.find(q=>q.team===p.team&&q.id!==p.id);
        const shot=p.buffer>0?p.bufferAction:'hit',feed=(shot==='set'||shot==='pass')&&s.touches<3;
        // Humans aim with the direction held at contact (or at the press if
        // they let go); centred input keeps the old safe deep-middle shot.
        const aim=p.bot?null:hasAim(i)?aimOf(i):p.pressAim;
        const tx=feed?mate.x:(p.team===0?1:-1)*(p.bot?4.7+i.ax*3.2:4.7+clamp(aim.ax,-1,1)*2.8),tz=feed?mate.z:(p.bot?i.az*3.7:clamp(aim.az,-1,1)*3.6);
        // A spike pressed just as the ball arrives is "perfect": a faster ball.
        const perfect=!p.bot&&!feed&&airborne&&s.time-p.pressAt<=PERFECT_WINDOW;
        let flight=feed?(shot==='set'?1.65:1.25):airborne?Math.max(perfect?.55:.7,Math.abs(tx-b.x)/(perfect?15:12)):1.7;
        // Back-court human airborne attacks receive enough arc to clear the tape.
        if(!p.bot&&!feed&&airborne&&b.x*own>0){while(flight<1.7){const t=-b.x/(tx-b.x)*flight,vy=(.22-b.y+.5*COURT.gravity*flight*flight)/flight;if(b.y+vy*t-.5*COURT.gravity*t*t>=COURT.net+.25)break;flight+=.04;}}
        launch(s,p,tx,tz,flight,feed?(shot==='set'?'Set':'Pass'):airborne?'Spike!':p.dive>0?'Diving save!':'Pass');
        if(perfect){s.lastPerfect=true;p.stats.perfects++;event(s,'Perfect spike!');}
      }
      p.cooldown=.35;p.buffer=0;
    }
    p.previous={hit:i.hit,jump:i.jump,dive:i.dive,set:i.set,pass:i.pass};
  }
  const b=s.ball,oldX=b.x;
  b.x+=b.vx*dt;b.z+=b.vz*dt;b.y+=b.vy*dt-.5*COURT.gravity*dt*dt;b.vy-=COURT.gravity*dt;
  if(oldX*b.x<=0&&Math.abs(b.z)<4.9&&b.y<COURT.net+.2){
    b.x=oldX<0?-.24:.24;b.vx=-b.vx*.22;b.vy=-Math.abs(b.vy)*.35;event(s,'Net!');
  }
  if(b.y<=.22){
    b.y=.22;
    const inside=Math.abs(b.x)<=COURT.half+.12&&Math.abs(b.z)<=COURT.depth+.12;
    const team=inside?(b.x<0?1:0):(s.lastTeam<0?1-s.serving:1-s.lastTeam);
    point(s,team,inside?'Ball down':'Out');
  }
}
// Whose ball: the nearest player on the side the ball is about to land on.
export function receiver(s){
  if(s.phase!=='rally')return null;
  const land=landing(s.ball),team=land.x<0?0:1;
  if(s.lastTeam===team&&s.touches>=3)return null;
  const own=s.players.filter(p=>p.team===team&&p.id!==s.lastPlayer);
  if(!own.length)return null;
  return own.reduce((a,b)=>Math.hypot(a.x-land.x,a.z-land.z)<=Math.hypot(b.x-land.x,b.z-land.z)?a:b).id;
}
export function snapshot(s){
  return {kind:'volley',touches:s.touches,touchTeam:s.lastTeam,matchPoint:matchPoint(s),receiver:receiver(s),perfect:!!s.lastPerfect,paused:!!s.paused,phase:s.phase,time:s.time,phaseTime:s.phaseTime,score:[...s.score],target:s.target,
    serving:s.serving,serverId:s.serverId,serveRound:s.serveRound,event:s.event,call:s.call,winner:s.winner,ball:{...s.ball},landing:landing(s.ball),
    players:s.players.map(({id,name,color,team,bot,x,y,z,vx,vz,vy,dive,anim,hits,action,actionAt,jumpAt,landAt,diveAt,windupAt,contact,buffer,bufferAction,input,pressAim})=>({id,name,color,team,bot,x,y,z,vx,vz,vy,dive,anim,hits,action,actionAt,jumpAt,landAt,diveAt,windupAt,queuedShot:buffer>0?bufferAction:null,aim:!bot&&buffer>0&&bufferAction==='hit'?(hasAim(input)?aimOf(input):pressAim):null,contact:contact?{...contact}:null}))};
}
// Detailed counters travel only with the final results, not every 30 Hz frame.
export function matchResults(s){
  const match={score:[...s.score],rallies:s.score[0]+s.score[1],longestRally:Math.max(s.longestRally,s.rallyContacts),seconds:Math.round(s.finishedAt??s.time),complete:s.phase==='finished'};
  return s.players.slice().sort((a,b)=>s.score[b.team]-s.score[a.team]).map(p=>({id:p.id,name:p.name,color:p.color,bot:p.bot,score:s.score[p.team],unit:'points',team:p.team,hits:p.hits,stats:{...p.stats},match:{...match,score:[...match.score]}}));
}
