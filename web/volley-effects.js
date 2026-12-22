import * as THREE from 'three';
// Bounded pools: impact effects cannot accumulate meshes over a long match.
export function createVolleyEffects(scene,pro=false){
  if(pro)return createSandEffects(scene);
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
// Realistic look: thrown sand and a faint motion streak, no comic rings.
function createSandEffects(scene){
  const COUNT=620,geo=new THREE.BufferGeometry(),pos=new Float32Array(COUNT*3).fill(-50),size=new Float32Array(COUNT),fade=new Float32Array(COUNT),grains=Array.from({length:COUNT},()=>({age:9,life:1}));
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('aSize',new THREE.BufferAttribute(size,1));geo.setAttribute('aFade',new THREE.BufferAttribute(fade,1));
  const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{color:{value:new THREE.Color('#ead3ab')},scale:{value:900}},
    vertexShader:'attribute float aSize,aFade;varying float vFade;uniform float scale;void main(){vFade=aFade;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*scale/-p.z;gl_Position=projectionMatrix*p;}',
    fragmentShader:'varying float vFade;uniform vec3 color;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(color,vFade*smoothstep(1.,.2,d));\n#include <colorspace_fragment>\n}'});
  const points=new THREE.Points(geo,mat);points.frustumCulled=false;scene.add(points);let cursor=0;
  const streak=new THREE.Mesh(new THREE.CylinderGeometry(.12,.02,1,12,1,true),new THREE.MeshBasicMaterial({color:'#fff3d6',transparent:true,opacity:.16,depthWrite:false}));scene.add(streak);const dir=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);
  function burst(x,y,z,ground=false,power=1,count=56){if(!ground)return;
    for(let i=0;i<count;i++){const g=grains[cursor],a=Math.random()*6.283,r=Math.random(),haze=i<count*.2;Object.assign(g,{age:0,life:haze?.9:.55+r*.25,haze,vx:Math.cos(a)*(haze?.5:1.5)*(.4+r)*power,vz:Math.sin(a)*(haze?.5:1.5)*(.4+r)*power,vy:(haze?.45:1.5+r*1.9)*power});pos.set([x+Math.cos(a)*.12,.05,z+Math.sin(a)*.12],cursor*3);cursor=(cursor+1)%COUNT;}}
  function update(dt,s,camera,reduced){
    points.visible=!reduced;mat.uniforms.scale.value=innerHeight*Math.min(devicePixelRatio||1,1.6)/(2*Math.tan(camera.fov*Math.PI/360));
    grains.forEach((g,i)=>{g.age+=dt;const k=g.age/g.life;if(k>=1){fade[i]=0;pos[i*3+1]=-50;return;}
      pos[i*3]+=g.vx*dt;pos[i*3+2]+=g.vz*dt;pos[i*3+1]=Math.max(.02,pos[i*3+1]+g.vy*dt);g.vy-=(g.haze?.5:9)*dt;if(g.haze){g.vx*=1-2.5*dt;g.vz*=1-2.5*dt;}
      size[i]=g.haze?.16+k*.5:.022+.04*((i*7919%97)/97);fade[i]=(1-k)*(g.haze?.34:1);});
    for(const a of ['position','aSize','aFade'])geo.attributes[a].needsUpdate=true;
    const b=s.ball,v=Math.hypot(b.vx,b.vy,b.vz);streak.visible=!reduced&&s.phase==='rally'&&v>12;
    if(streak.visible){dir.set(b.vx,b.vy,b.vz).normalize();const l=Math.min(1.5,v*.07);streak.scale.set(1,l,1);streak.quaternion.setFromUnitVectors(up,dir);streak.position.set(b.x,b.y,b.z).addScaledVector(dir,-l/2);}
  }
  return {burst,update};
}
