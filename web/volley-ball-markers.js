import * as THREE from 'three';
import {ballIndicator} from './volley-ball-indicator.js';

export function createBallMarkers(scene,shadowMap){
 const marker=(geometry,color,y,opacity)=>{
   const m=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide,transparent:true,opacity,depthWrite:false}));
   m.rotation.x=-Math.PI/2;m.position.y=y;m.castShadow=false;scene.add(m);return m;
 };
 const shadow=marker(new THREE.PlaneGeometry(2,2),'#ffffff',.05,1);shadow.material.map=shadowMap;
 const outline=marker(new THREE.RingGeometry(.84,1.04,64),'#173c46',.06,.65);
 const fill=marker(new THREE.CircleGeometry(.87,64),'#fff6c3',.058,.1);
 const ring=marker(new THREE.RingGeometry(.87,1,64),'#fff6c3',.065,.8);
 return {shadow,ring,outline,fill,update(ball,phase,visible=true){
   const cue=ballIndicator(ball,phase);
   shadow.position.set(ball.x,.05,ball.z);shadow.scale.setScalar(cue.shadowRadius);shadow.material.opacity=cue.shadowOpacity;
   for(const m of [ring,outline,fill]){m.position.x=cue.x;m.position.z=cue.z;m.scale.setScalar(cue.landingRadius);m.visible=visible&&cue.visible;}
   ring.material.color.set(cue.color);ring.material.opacity=cue.landingOpacity;
   fill.material.color.set(cue.color);fill.material.opacity=cue.fillOpacity;
   return cue;
 }};
}
