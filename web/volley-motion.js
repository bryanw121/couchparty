// Phone motion for Bolleyvall: tilt aims, a quick flick hits.
// Angles are measured against a recentred pose, so the phone can be held at
// any comfortable angle, and iOS's inverted gravity sign is detected once.
const AIM_DEGREES=22,SWING_MS=380,SWING_FORCE=14;
export function swingForce(e){
  const a=e?.acceleration;
  if(a&&a.x!=null)return Math.hypot(a.x||0,a.y||0,a.z||0);
  const g=e?.accelerationIncludingGravity;
  return g&&g.x!=null?Math.abs(Math.hypot(g.x||0,g.y||0,g.z||0)-9.81):0;
}
// Screen-aligned gravity (x right, y up, z out of the screen), sign-normalised.
export function screenGravity(g,angle=0,flip=1){
  if(!g||g.x==null)return null;
  // Screen angle 90 = phone turned with its top to the left: screen right is the
  // device's -y and screen up its +x.
  const a=angle*Math.PI/180,x=g.x*Math.cos(a)-g.y*Math.sin(a),y=g.x*Math.sin(a)+g.y*Math.cos(a);
  const m=Math.hypot(x,y,g.z||0);if(m<4)return null;
  return {x:x*flip/m,y:y*flip/m,z:(g.z||0)*flip/m};
}
// roll: right edge down is positive. pitch: 90 upright, 0 flat; tipping the
// top away lowers it, which moves the aim up the TV (toward the far sideline).
export function pose(v){return {roll:-Math.asin(Math.max(-1,Math.min(1,v.x)))*180/Math.PI,pitch:Math.atan2(v.y,v.z)*180/Math.PI};}
export function aimFrom(p,ref){
  let dp=p.pitch-ref.pitch;while(dp>180)dp-=360;while(dp<-180)dp+=360;
  const c=n=>Math.max(-1,Math.min(1,n));
  return {x:c((p.roll-ref.roll)/AIM_DEGREES),z:c(dp/AIM_DEGREES)};
}
export function createMotion({onAim,onSwing,onState,extraAngle}={}){
  let enabled=false,active=false,ref=null,flip=0,aim={x:0,z:0},lastAt=0,lastSwing=0,raw=null;
  // extraAngle: the page draws the controller sideways on an upright phone.
  const angle=()=>(((globalThis.screen?.orientation?.angle)??globalThis.orientation??0)+(extraAngle?.()||0))%360;
  function onMotion(e){
    if(!active||document.hidden)return;
    const g=e.accelerationIncludingGravity;
    // Normal holds face the screen up or toward you: spec values then have z+y>0.
    if(!flip&&g&&g.x!=null){const s=screenGravity(g,angle(),1);if(s)flip=s.z+s.y<0?-1:1;}
    const v=screenGravity(g,angle(),flip||1);
    const now=performance.now(),wasLive=now-lastAt<1000;
    if(v){raw=pose(v);lastAt=now;if(!ref)ref=raw;const next=aimFrom(raw,ref);
      // Light smoothing removes hand shake without adding noticeable lag.
      aim={x:aim.x+(next.x-aim.x)*.5,z:aim.z+(next.z-aim.z)*.5};onAim?.(aim);}
    if(!wasLive)onState?.();
    if(swingForce(e)>SWING_FORCE&&now-lastSwing>SWING_MS){lastSwing=now;onSwing?.();}
  }
  return {
    needsPermission:()=>typeof globalThis.DeviceMotionEvent?.requestPermission==='function'&&!enabled,
    async enable(){
      if(enabled)return true;
      try{
        const DME=globalThis.DeviceMotionEvent;if(!DME)return false;
        if(typeof DME.requestPermission==='function'&&await DME.requestPermission()!=='granted')return false;
        addEventListener('devicemotion',onMotion);enabled=true;ref=null;return true;
      }catch{return false;}
    },
    setActive(v){active=!!v;if(!active){aim={x:0,z:0};}},
    recenter(){flip=0;ref=null;aim={x:0,z:0};onAim?.(aim);},
    active:()=>active&&enabled&&performance.now()-lastAt<1000,
    enabled:()=>enabled,live:()=>performance.now()-lastAt<1000,
    aim:()=>aim,
    stop(){removeEventListener('devicemotion',onMotion);enabled=false;active=false;},
    _feed:onMotion,
  };
}
