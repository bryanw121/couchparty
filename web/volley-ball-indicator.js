import {landing,COURT,clamp} from '../src/games/volley-sim.js';

// Shared by the real Three.js view and the review. These are visual cues only;
// no marker size or animation changes the authoritative ball trajectory.
export function ballIndicator(ball,phase='rally'){
  const height=clamp(ball.y,0,12),predicted=landing(ball);
  const urgency=1-clamp(predicted.t/.85,0,1);
  const out=Math.abs(predicted.x)>COURT.half||Math.abs(predicted.z)>COURT.depth;
  return {
    shadowRadius:.78+height*.075,shadowOpacity:.58-height*.022,
    landingRadius:1.15-urgency*.3,landingOpacity:.65+urgency*.3,
    fillOpacity:.07+urgency*.1,visible:phase==='rally',
    x:predicted.x,z:predicted.z,seconds:predicted.t,
    color:out?'#ff987e':urgency>.6?'#ffcc72':'#fff6c3',out,
  };
}
