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
  /**
   * Keep a kart out of solid scenery. The kart is a rounded shape (one circle,
   * or a capsule of two circles along its heading), so it glides around box
   * corners instead of catching on them, and only the part of the move that
   * points into a wall is removed: the rest keeps the kart sliding along it.
   * Long moves are split into short steps so a boosted kart cannot tunnel
   * through a thin panel between frames.
   */
  resolve(position:{x:number;y:number;z:number}, previous:{x:number;z:number}, radius=1.35, heading=0, reach=0) {
    const pad=radius+reach;
    const candidates:Solid[]=[];const seen=new Set<Solid>();
    for(let x=Math.floor((Math.min(previous.x,position.x)-pad)/12);x<=Math.floor((Math.max(previous.x,position.x)+pad)/12);x++)
      for(let z=Math.floor((Math.min(previous.z,position.z)-pad)/12);z<=Math.floor((Math.max(previous.z,position.z)+pad)/12);z++)
        for(const b of this.cells.get(x+','+z)||[]){
          if(seen.has(b))continue;seen.add(b);
          if(position.y+1.8<b.bounds.min.y||position.y+STEP_HEIGHT>b.bounds.max.y)continue;
          candidates.push(b);
        }
    this.lastHit=null;
    if(!candidates.length)return false;
    const moveX=position.x-previous.x,moveZ=position.z-previous.z;
    const fx=Math.sin(heading)*reach,fz=Math.cos(heading)*reach;
    // Something the kart was already overlapping (spawned or shoved into it)
    // only blocks moves that go deeper, so the kart can always drive out.
    const startInside=new Set<Solid>();
    for(const solid of candidates)if(this.push(solid,previous.x,previous.z,radius,fx,fz))startInside.add(solid);
    const steps=Math.min(80,Math.max(1,Math.ceil(Math.hypot(moveX,moveZ)/(radius*.5))));
    let offsetX=0,offsetZ=0,sumX=0,sumZ=0,hit=false;
    for(let i=1;i<=steps;i++){
      let x=previous.x+moveX*i/steps+offsetX,z=previous.z+moveZ*i/steps+offsetZ;
      // A couple of passes settle karts wedged between two solids.
      for(let pass=0;pass<3;pass++){
        let moved=false;
        for(const solid of candidates){
          const out=this.push(solid,x,z,radius,fx,fz);if(!out)continue;
          if(startInside.has(solid)&&out.x*moveX+out.z*moveZ>=0)continue;
          x+=out.x;z+=out.z;offsetX+=out.x;offsetZ+=out.z;sumX+=out.x;sumZ+=out.z;moved=hit=true;
        }
        if(!moved)break;
      }
    }
    if(!hit)return false;
    position.x=previous.x+moveX+offsetX;position.z=previous.z+moveZ+offsetZ;
    const length=Math.hypot(sumX,sumZ)||1;
    this.lastHit={normalX:sumX/length,normalZ:sumZ/length};
    return true;
  }
  /** How far to move a kart centred at x,z to clear one solid, or null if clear. */
  private push(solid:Solid,x:number,z:number,radius:number,fx:number,fz:number){
    let best:{x:number;z:number}|null=null,bestDepth=0;
    const circles=fx||fz?[[x+fx,z+fz],[x-fx,z-fz],[x,z]]:[[x,z]];
    for(const [cx,cz] of circles){
      const local=new THREE.Vector3(cx,solid.local.min.y,cz).applyMatrix4(solid.inverse);
      const l=solid.local,inside=local.x>l.min.x&&local.x<l.max.x&&local.z>l.min.z&&local.z<l.max.z;
      let nx:number,nz:number,depth:number;
      if(inside){
        // Centre inside the box: leave through the nearest face (in world metres).
        const gaps=[(local.x-l.min.x)*solid.scale.x,(l.max.x-local.x)*solid.scale.x,(local.z-l.min.z)*solid.scale.z,(l.max.z-local.z)*solid.scale.z];
        const side=gaps.indexOf(Math.min(...gaps));
        const n=new THREE.Vector3(side===0?-1:side===1?1:0,0,side===2?-1:side===3?1:0).transformDirection(solid.world);
        nx=n.x;nz=n.z;depth=gaps[side]+radius+.002;
      }else{
        // Nearest point on the box: corners are round, so karts glance off them.
        const near=new THREE.Vector3(THREE.MathUtils.clamp(local.x,l.min.x,l.max.x),local.y,THREE.MathUtils.clamp(local.z,l.min.z,l.max.z)).applyMatrix4(solid.world);
        const dx=cx-near.x,dz=cz-near.z,distance=Math.hypot(dx,dz);
        if(distance>=radius||distance<1e-9)continue;
        nx=dx/distance;nz=dz/distance;depth=radius-distance+.002;
      }
      if(depth>bestDepth){bestDepth=depth;best={x:nx*depth,z:nz*depth};}
    }
    return best;
  }
}

export function triangleHeight(x:number,z:number,a:THREE.Vector3,b:THREE.Vector3,c:THREE.Vector3):number|null {
  const det=(b.z-c.z)*(a.x-c.x)+(c.x-b.x)*(a.z-c.z);
  if(Math.abs(det)<1e-10)return null;
  const u=((b.z-c.z)*(x-c.x)+(c.x-b.x)*(z-c.z))/det;
  const v=((c.z-a.z)*(x-c.x)+(a.x-c.x)*(z-c.z))/det;
  return u>=-1e-6&&v>=-1e-6&&u+v<=1+1e-6?u*a.y+v*b.y+(1-u-v)*c.y:null;
}
