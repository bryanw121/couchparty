import * as THREE from 'three';

// Cache solid scenery before its visual geometry is batched. Overhead objects
// retain their height, so arches and roofs never become invisible road walls.
type Solid={bounds:THREE.Box3;local:THREE.Box3;inverse:THREE.Matrix4;world:THREE.Matrix4;scale:THREE.Vector3;cells:string[]};
export type SolidHit={normalX:number;normalZ:number};

// Karts roll over anything lower than this above their wheels (flower beds, kerbs).
export const STEP_HEIGHT=.45;
// Compact shapes are solid by default. Torus, ring, tube, plane and shape meshes
// are trim (arches, signs painted on things, ribbons) and never block.
const SOLID_SHAPES=new Set(['BoxGeometry','RoundedBoxGeometry','CylinderGeometry','SphereGeometry','ConeGeometry','DodecahedronGeometry','IcosahedronGeometry','OctahedronGeometry','CapsuleGeometry']);
const ROUND_SHAPES=new Set(['CylinderGeometry','SphereGeometry','ConeGeometry','DodecahedronGeometry','IcosahedronGeometry','OctahedronGeometry','CapsuleGeometry']);

/** Whether a scenery mesh should stop karts: compact shapes, not tiny ground trim. */
export function isSolidScenery(mesh:THREE.Object3D){
  const m=mesh as THREE.Mesh;
  if(!m.isMesh||m.userData.noCollide)return false;
  if(m.userData.solid)return true;
  if(!SOLID_SHAPES.has(m.geometry.type))return false;
  m.updateWorldMatrix(true,false);
  const size=new THREE.Box3().setFromObject(m).getSize(new THREE.Vector3());
  return !(Math.max(size.x,size.z)<.35&&size.y<1.2);
}

export class MapCollision {
  private cells = new Map<string, Solid[]>();
  private byObject = new Map<THREE.Object3D, Solid>();
  /** Last thing hit, so the physics can bounce off its face. */
  public lastHit:SolidHit|null=null;

  add(mesh: THREE.Object3D) {
    mesh.updateWorldMatrix(true, true);
    const box = new THREE.Box3().setFromObject(mesh);
    if (box.isEmpty()) return;
    const geometry=(mesh as THREE.Mesh).geometry;
    geometry.computeBoundingBox();
    const local=geometry.boundingBox!.clone();
    // A cylinder or sphere fills about 80% of its square: shrink so karts
    // touch the visible curve, not an invisible corner.
    if(ROUND_SHAPES.has(geometry.type)){const c=local.getCenter(new THREE.Vector3());local.min.x=c.x+(local.min.x-c.x)*.8;local.max.x=c.x+(local.max.x-c.x)*.8;local.min.z=c.z+(local.min.z-c.z)*.8;local.max.z=c.z+(local.max.z-c.z)*.8;}
    this.byObject.set(mesh,this.insert(local,mesh.matrixWorld,box));
  }
  /** A collider that isn't a mesh of its own: 3D model props use simple boxes. */
  addBox(local:THREE.Box3,world:THREE.Matrix4){
    this.insert(local.clone(),world,local.clone().applyMatrix4(world));
  }
  /** Drop a mesh's collider when the mesh leaves the course (tree swaps). */
  remove(mesh:THREE.Object3D){
    const solid=this.byObject.get(mesh);if(!solid)return;
    this.byObject.delete(mesh);
    for(const key of solid.cells){const list=this.cells.get(key);if(list)list.splice(list.indexOf(solid),1);}
  }
  removeTree(root:THREE.Object3D){root.traverse(o=>this.remove(o));}
  count(){return new Set([...this.cells.values()].flat()).size;}
  private insert(local:THREE.Box3,world:THREE.Matrix4,bounds:THREE.Box3){
    const solid:Solid={bounds,local,inverse:world.clone().invert(),world:world.clone(),scale:new THREE.Vector3().setFromMatrixScale(world),cells:[]};
    for (let x=Math.floor(bounds.min.x/12);x<=Math.floor(bounds.max.x/12);x++)
      for(let z=Math.floor(bounds.min.z/12);z<=Math.floor(bounds.max.z/12);z++) {
        const key=x+','+z;
        if(!this.cells.has(key))this.cells.set(key,[]);
        this.cells.get(key)!.push(solid);solid.cells.push(key);
      }
    return solid;
  }
  /** Fraction (0..1) along from→to where the line first enters solid scenery, or 1 if clear. */
  firstHit(from:THREE.Vector3,to:THREE.Vector3,pad=.3){
    let best=1;const a=new THREE.Vector3(),b=new THREE.Vector3(),seen=new Set<Solid>();
    for(let x=Math.floor((Math.min(from.x,to.x)-pad)/12);x<=Math.floor((Math.max(from.x,to.x)+pad)/12);x++)
      for(let z=Math.floor((Math.min(from.z,to.z)-pad)/12);z<=Math.floor((Math.max(from.z,to.z)+pad)/12);z++)
        for(const solid of this.cells.get(x+','+z)||[]){
          if(seen.has(solid))continue;seen.add(solid);
          a.copy(from).applyMatrix4(solid.inverse);b.copy(to).applyMatrix4(solid.inverse);
          const lo=solid.local.min,hi=solid.local.max,p=[pad/solid.scale.x,pad/solid.scale.y,pad/solid.scale.z];
          let enter=0,exit=1;
          for(let i=0;i<3&&enter<=exit;i++){
            const s=a.getComponent(i),d=b.getComponent(i)-s,l=lo.getComponent(i)-p[i],h=hi.getComponent(i)+p[i];
            if(Math.abs(d)<1e-9){if(s<l||s>h)enter=2;continue;}
            const t1=(l-s)/d,t2=(h-s)/d;enter=Math.max(enter,Math.min(t1,t2));exit=Math.min(exit,Math.max(t1,t2));
          }
          if(enter<=exit&&enter<best)best=enter;
        }
    return best;
  }
  resolve(position:{x:number;y:number;z:number}, previous:{x:number;z:number}, radius=1.35) {
    const candidates=new Set<Solid>();
    for(let x=Math.floor((Math.min(previous.x,position.x)-radius)/12);x<=Math.floor((Math.max(previous.x,position.x)+radius)/12);x++)
      for(let z=Math.floor((Math.min(previous.z,position.z)-radius)/12);z<=Math.floor((Math.max(previous.z,position.z)+radius)/12);z++)
        for(const b of this.cells.get(x+','+z)||[])candidates.add(b);
    let hit=false;this.lastHit=null;
    // Sweep instead of testing only the endpoint: boosted karts cannot tunnel
    // through a thin sponsor panel between frames.
    for(const solid of candidates){
      const b=solid.bounds;
      if(position.y+1.8<b.min.y||position.y+STEP_HEIGHT>b.max.y)continue;
      const localStart=new THREE.Vector3(previous.x,position.y,previous.z).applyMatrix4(solid.inverse);
      const localEnd=new THREE.Vector3(position.x,position.y,position.z).applyMatrix4(solid.inverse);
      const lo=[solid.local.min.x-radius/solid.scale.x,solid.local.min.z-radius/solid.scale.z],hi=[solid.local.max.x+radius/solid.scale.x,solid.local.max.z+radius/solid.scale.z];
      const start=[localStart.x,localStart.z],end=[localEnd.x,localEnd.z];
      let entry=0,exit=1,axis=-1,normal=0,valid=true;
      for(let a=0;a<2;a++){
        const d=end[a]-start[a];
        if(Math.abs(d)<1e-9){if(start[a]<lo[a]||start[a]>hi[a])valid=false;continue;}
        const t1=(lo[a]-start[a])/d,t2=(hi[a]-start[a])/d;
        const near=Math.min(t1,t2),far=Math.max(t1,t2);
        if(near>=entry){entry=near;axis=a;normal=d>0?-1:1;}
        exit=Math.min(exit,far);
      }
      if(!valid||entry>exit||exit<0||entry>1)continue;
      if(axis<0){
        // Spawn/push overlaps escape by the shortest route.
        if(end[0]<lo[0]||end[0]>hi[0]||end[1]<lo[1]||end[1]>hi[1])continue;
        const gaps=[end[0]-lo[0],hi[0]-end[0],end[1]-lo[1],hi[1]-end[1]];
        const side=gaps.indexOf(Math.min(...gaps));axis=Math.floor(side/2);normal=side%2?1:-1;
        end[axis]=(normal<0?lo[axis]:hi[axis])+normal*.002;
      }else end[axis]=start[axis]+(end[axis]-start[axis])*entry+normal*.002;
      localEnd.set(end[0],localEnd.y,end[1]).applyMatrix4(solid.world);
      position.x=localEnd.x;position.z=localEnd.z;hit=true;
      // Face normal in world space, for the bounce.
      const n=new THREE.Vector3(axis===0?normal:0,0,axis===1?normal:0).transformDirection(solid.world);
      this.lastHit={normalX:n.x,normalZ:n.z};
    }
    return hit;
  }
}

export function triangleHeight(x:number,z:number,a:THREE.Vector3,b:THREE.Vector3,c:THREE.Vector3):number|null {
  const det=(b.z-c.z)*(a.x-c.x)+(c.x-b.x)*(a.z-c.z);
  if(Math.abs(det)<1e-10)return null;
  const u=((b.z-c.z)*(x-c.x)+(c.x-b.x)*(z-c.z))/det;
  const v=((c.z-a.z)*(x-c.x)+(a.x-c.x)*(z-c.z))/det;
  return u>=-1e-6&&v>=-1e-6&&u+v<=1+1e-6?u*a.y+v*b.y+(1-u-v)*c.y:null;
}
