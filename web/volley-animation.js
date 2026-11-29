// Pure presentation sampling. Animation cannot alter contacts, positions or scores.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const age=(t,at)=>t<(at??-10)?Infinity:t-(at??-10);
export function samplePose(p,match,t,stride=0,reduced=false){
  const speed=Math.hypot(p.vx,p.vz),moving=clamp(speed/5.8,0,1),cycle=Math.sin(stride);
  const land=Math.exp(-age(t,p.landAt)*12),takeoff=Math.exp(-age(t,p.jumpAt)*18);
  const air=p.y>.05,dive=clamp((p.dive||0)/.12,0,1),recovery=Math.exp(-age(t,p.diveAt)*3)*(1-dive);
  const hitAge=age(t,p.actionAt),hit=hitAge<.55?(1-hitAge/.55)**2:0;
  const wind=age(t,p.windupAt)<.28&&hitAge>.55?Math.sin(age(t,p.windupAt)/.28*Math.PI):0;
  const won=(match.phase==='point'||match.phase==='finished')&&(match.winner??match.serving)===p.team;
  const lost=(match.phase==='point'||match.phase==='finished')&&!won;
  const celebrate=won?(reduced?.6:.6+.15*Math.sin(t*9)):0;
  const pose={mode:dive?'dive':hit?p.action:air?'jump':land>.12?'land':moving>.15?'run':'ready',
    pelvis:.9-land*.08-takeoff*.06-recovery*.06+(reduced?0:Math.abs(cycle)*moving*.045),
    lean:dive?1.3:moving*.16+land*.16,roll:reduced?0:-cycle*moving*.035,
    chest:hit&&p.action==='Spike!'?-.32*hit:0,
    hip:[-.12+cycle*moving*.65,-.12-cycle*moving*.65],
    knee:[.25+Math.max(0,-cycle)*moving*.7,.25+Math.max(0,cycle)*moving*.7],
    hands:[[-.43,.95,.38],[.43,.95,.38]],contactWeight:hit,smile:celebrate,
    headTilt:won?-.12:lost?.24:.05,blink:reduced?1:Math.sin(t*1.1+p.team*2)> .998?.12:1};
  for(let i=0;i<2;i++){
    pose.knee[i]+=land*.65+takeoff*.5;pose.hip[i]-=land*.3+takeoff*.2;
    if(air){pose.hip[i]=-.25+(i?-.15:.15);pose.knee[i]=.55;pose.hands[i]=Math.abs(p.x)<1.5?[(i?1:-1)*.46,2.35,.05]:i?[.45,1.95,-.25]:[-.35,2.1,.45];}
    else if(moving>.15)pose.hands[i]=[(i?1:-1)*.44,1.08,.15+(i?-cycle:cycle)*moving*.3];
    if(wind)pose.hands[i]=[(i?1:-1)*.24,1.05-wind*.18,.55];
    if(hit){
      const kind=p.action;
      const target=kind==='Set'||kind==='Block!'?[(i?1:-1)*.22,2.35,.32]:kind==='Spike!'||kind==='Serve'?(i?[.25,1.95,.65]:[-.5,1.5,-.2]):[(i?1:-1)*.12,1.2,.8];
      pose.hands[i]=pose.hands[i].map((v,k)=>v+(target[k]-v)*Math.min(1,hit*2));
    }
    if(dive){pose.hands[i]=[(i?1:-1)*.18,1.7,.6];pose.hip[i]=.12;pose.knee[i]=.25;}
    if(celebrate)pose.hands[i]=[(i?1:-1)*.65,1.85+celebrate*.5,0];
    else if(lost)pose.hands[i]=[(i?1:-1)*.42,.85,.12];
    if(match.phase==='countdown'&&match.phaseTime<.65&&match.players.find(q=>q.team===match.serving)?.id===p.id)pose.hands[i]=i?[.4,2.05,-.2]:[-.3,1.8,.5];
  }
  return pose;
}
