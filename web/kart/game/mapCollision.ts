import * as THREE from 'three';

// Cache solid scenery before its visual geometry is batched. Overhead objects
// retain their height, so arches and roofs never become invisible road walls.
type Solid={bounds:THREE.Box3;local:THREE.Box3;inverse:THREE.Matrix4;world:THREE.Matrix4;scale:THREE.Vector3};
export class MapCollision {
  private cells = new Map<string, Solid[]>();
  add(mesh: THREE.Object3D) {
    mesh.updateWorldMatrix(true, true);
    const box = new THREE.Box3().setFromObject(mesh);
    if (box.isEmpty()) return;
    const geometry=(mesh as THREE.Mesh).geometry;
    geometry.computeBoundingBox();
    const solid:Solid={bounds:box,local:geometry.boundingBox!.clone(),inverse:mesh.matrixWorld.clone().invert(),world:mesh.matrixWorld.clone(),scale:new THREE.Vector3().setFromMatrixScale(mesh.matrixWorld)};
    for (let x=Math.floor(box.min.x/12);x<=Math.floor(box.max.x/12);x++)
      for(let z=Math.floor(box.min.z/12);z<=Math.floor(box.max.z/12);z++) {
        const key=x+','+z;
        if(!this.cells.has(key))this.cells.set(key,[]);
        this.cells.get(key)!.push(solid);
      }
  }
  resolve(position:{x:number;y:number;z:number}, previous:{x:number;z:number}, radius=1.35) {
    const candidates=new Set<Solid>();
    for(let x=Math.floor((Math.min(previous.x,position.x)-radius)/12);x<=Math.floor((Math.max(previous.x,position.x)+radius)/12);x++)
      for(let z=Math.floor((Math.min(previous.z,position.z)-radius)/12);z<=Math.floor((Math.max(previous.z,position.z)+radius)/12);z++)
        for(const b of this.cells.get(x+','+z)||[])candidates.add(b);
    let hit=false;
    // Sweep instead of testing only the endpoint: boosted karts cannot tunnel
    // through a thin sponsor panel between frames.
    for(const solid of candidates){
      const b=solid.bounds;
      if(position.y+1.8<b.min.y||position.y>b.max.y)continue;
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
