import * as THREE from 'three';
// Bounded pools: impact effects cannot accumulate meshes over a long match.
export function createVolleyEffects(scene){
  const dust=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.1,0),new THREE.MeshBasicMaterial({color:'#ffe4b2',transparent:true,opacity:.65,depthWrite:false}),48);
  dust.instanceMatrix.setUsage(THREE.DynamicDrawUsage);dust.frustumCulled=false;scene.add(dust);
  const particles=Array.from({length:48},()=>({age:10})),dummy=new THREE.Object3D();let cursor=0;
  const rings=Array.from({length:5},()=>{
    const mesh=new THREE.Mesh(new THREE.RingGeometry(.15,.2,24),new THREE.MeshBasicMaterial({color:'#fff6c2',transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}));scene.add(mesh);return {mesh,age:10,ground:false};
  });let ring=0;
  const trailPoints=Array.from({length:16},()=>new THREE.Vector3()),trailGeo=new THREE.BufferGeometry().setFromPoints(trailPoints);
  const trail=new THREE.Line(trailGeo,new THREE.LineBasicMaterial({color:'#fff4ca',transparent:true,opacity:.4,depthWrite:false}));scene.add(trail);let previous=null;
  function burst(x,y,z,ground=false){
    const r=rings[ring++%rings.length];r.age=0;r.ground=ground;r.mesh.position.set(x,Math.max(.06,y),z);
    for(let i=0;i<8;i++){
      const p=particles[cursor++%particles.length],angle=i*Math.PI/4;
      Object.assign(p,{age:0,x,y:Math.max(.08,y),z,vx:Math.cos(angle)*(ground?1.2:.75),vz:Math.sin(angle)*(ground?1.2:.75),vy:ground?1.2:.4});
    }
  }
  function update(dt,s,camera,reduced){
    const b=s.ball,position=new THREE.Vector3(b.x,b.y,b.z),fast=Math.hypot(b.vx,b.vz)>9;
    if(!previous||position.distanceTo(previous)>3||s.phase!=='rally')for(const p of trailPoints)p.copy(position);
    else{for(let i=trailPoints.length-1;i>0;i--)trailPoints[i].copy(trailPoints[i-1]);trailPoints[0].copy(position);}
    previous=position;trailGeo.setFromPoints(trailPoints);trail.visible=!reduced&&fast&&s.phase==='rally';
    for(const p of particles){p.age+=dt;const active=!reduced&&p.age<.5;
      if(active){p.x+=p.vx*dt;p.z+=p.vz*dt;p.y=Math.max(.055,p.y+p.vy*dt);p.vy-=3*dt;dummy.position.set(p.x,p.y,p.z);dummy.scale.setScalar((1-p.age/.5)*.7);}else dummy.scale.setScalar(0);
      dummy.updateMatrix();dust.setMatrixAt(particles.indexOf(p),dummy.matrix);
    }dust.instanceMatrix.needsUpdate=true;dust.visible=!reduced;
    for(const r of rings){r.age+=dt;r.mesh.visible=!reduced&&r.age<.34;if(!r.mesh.visible)continue;
      r.mesh.scale.setScalar(1+r.age*8);r.mesh.material.opacity=(1-r.age/.34)*.75;
      if(r.ground)r.mesh.rotation.set(-Math.PI/2,0,0);else r.mesh.quaternion.copy(camera.quaternion);
    }
  }
  return {burst,update};
}
