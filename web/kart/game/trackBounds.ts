// Wide, traversable shoulders replace the old hard clamp 10m off the asphalt.
export const FREE_SHOULDER=28;
export const RECOVERY_SHOULDER=65;
export function softenTrackBoundary(state:{position:{x:number;z:number};speed:number},center:{x:number;z:number},roadWidth:number,delta:number):'free'|'soft'|'recover'{
 const dx=center.x-state.position.x,dz=center.z-state.position.z,distance=Math.hypot(dx,dz),half=roadWidth/2;
 if(distance<=half+FREE_SHOULDER)return 'free';
 if(distance>half+RECOVERY_SHOULDER)return 'recover';
 const excess=distance-half-FREE_SHOULDER,correction=excess*(1-Math.exp(-.6*Math.max(0,delta)));
 state.position.x+=dx/distance*correction;state.position.z+=dz/distance*correction;
 state.speed*=Math.exp(-.22*Math.max(0,delta)*Math.min(1,excess/12));
 return 'soft';
}
