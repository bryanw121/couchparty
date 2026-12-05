import * as THREE from 'three';
import type {MapCollision} from './mapCollision';

// Collision boxes for the 3D model props, in each model's own units (before
// its placement scale). Measured from the GLB bounds; only the parts at kart
// height count, so umbrellas and signs block at their pole, arches at their
// legs, and canopies or banners overhead stay open.
type Box=[number,number,number,number,number,number];
export const PROP_COLLIDERS:Record<string,Box[]>={
  track_barrier:[[-3.1,0,-.6,3.1,1.8,.6]],
  chevron_sign:[[-.15,0,-.25,.15,3.5,.05]],
  grandstand:[[-7.2,0,-5.1,7.2,8.9,1.2]],
  beach_umbrella:[[-.15,0,-.15,.15,3.8,.15]],
  snowman:[[-1.3,0,-.9,1.3,4.9,.9]],
  ice_crystal:[[-1.2,0,-1,1.2,5.2,.9]],
  ski_chalet:[[-4.5,0,-3.6,4.5,8.1,3.6]],
  neon_arch:[[-11.7,0,-.9,-10.6,12,.9],[10.6,0,-.9,11.7,12,.9]],
  start_arch:[[-12.7,0,-1.3,-10.5,3.2,1.3],[10.5,0,-1.3,12.7,3.2,1.3]],
  lighthouse:[[-3.4,0,-3.4,3.4,21.5,3.4]],
  windmill:[[-2.6,0,-2.6,2.6,10,2.6]],
  sailboat:[[-1.7,-.25,-4.4,1.7,9.5,4.4]],
};
export type PropPlacement={pos:THREE.Vector3;scale:THREE.Vector3|number;rotY:number};

/** World matrix of one instance, matching addInstancedGlb's placement. */
export function placementMatrix(t:PropPlacement){
  const scale=typeof t.scale==='number'?new THREE.Vector3(t.scale,t.scale,t.scale):t.scale;
  return new THREE.Matrix4().compose(t.pos,new THREE.Quaternion().setFromEuler(new THREE.Euler(0,t.rotY,0)),scale);
}
export function addPropColliders(solids:MapCollision|undefined,kind:string,placements:Array<PropPlacement|THREE.Matrix4>){
  const boxes=PROP_COLLIDERS[kind];if(!solids||!boxes)return 0;
  let added=0;
  for(const placement of placements){
    const world=placement instanceof THREE.Matrix4?placement:placementMatrix(placement);
    for(const b of boxes){solids.addBox(new THREE.Box3(new THREE.Vector3(b[0],b[1],b[2]),new THREE.Vector3(b[3],b[4],b[5])),world);added++;}
  }
  return added;
}
