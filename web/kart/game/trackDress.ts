import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import type {TrackSystem} from './track';
import {applyBlenderPbrCobble} from './glbModels';

export function addTrackDress(track:TrackSystem){
  const group=new THREE.Group();group.name='course-track-detail';track.sceneryGroup.add(group);
  const canvas=document.createElement('canvas');canvas.width=256;canvas.height=256;const g=canvas.getContext('2d')!;
  const night=track.course.id==='neon',snow=track.course.id==='frosty',sunset=track.course.id==='sunset';
  g.fillStyle=night?'#383e68':snow?'#dbe9f2':sunset?'#e6cfa8':'#d9cab0';g.fillRect(0,0,256,256);
  // Subtle varied stone/plank block shading
  for(let row=0;row<4;row++)for(let col=0;col<4;col++){
    const x=col*64+(row%2)*32;
    g.fillStyle=(row+col)%2===0?'rgba(255,255,255,0.07)':'rgba(0,0,0,0.06)';
    g.fillRect(x%256,row*64,62,62);
  }
  g.strokeStyle=night?'#5f70a8':snow?'#b5cad8':sunset?'#bfa47e':'#b6a68d';g.lineWidth=3;
  for(let row=0;row<4;row++){g.beginPath();g.moveTo(0,row*64);g.lineTo(256,row*64);g.stroke();for(let col=-1;col<4;col++){const x=col*86+(row%2)*43;g.beginPath();g.moveTo(x,row*64);g.lineTo(x,(row+1)*64);g.stroke();}}
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
  const stone=new THREE.MeshStandardMaterial({map:texture,roughness:.8});stone.userData.preserveShading=true;
  applyBlenderPbrCobble(stone,track.course.id);
  for(const side of [-1,1]){
    const positions:number[]=[],uv:number[]=[],indices:number[]=[];
    for(let i=0;i<=300;i++){
      const p=track.trackPoints[i%300];for(const width of [11.8,15.2]){positions.push(p.x+p.normalX*width*side,p.y-.02,p.z+p.normalZ*width*side);uv.push((width-11.8)/3.4,i/300*track.totalLength/4);}
      if(i<300){const k=i*2;if(side===1)indices.push(k,k+1,k+2,k+1,k+3,k+2);else indices.push(k,k+2,k+1,k+1,k+2,k+3);}
    }
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();
    const mesh=new THREE.Mesh(geo,stone);mesh.receiveShadow=true;group.add(mesh);
  }
  // Small low-cost flower beds and soft grass tufts give the verges a readable scale.
  const colors=night?[0x5fe7ff,0xfda0ed,0x856cf0]:snow?[0xc0dae6,0xf7f9ff,0x87b4b2]:[0x62b56c,0xffe18a,0xff91b1];
  const parts:THREE.BufferGeometry[][]=[[],[],[]];
  for(let i=7;i<300;i+=5)for(const side of [-1,1]){
    const p=track.trackPoints[i],x=p.x+p.normalX*17.2*side,z=p.z+p.normalZ*17.2*side;
    if(track.trackPoints.some(q=>Math.hypot(q.x-x,q.z-z)<12))continue;
    const y=track.getTerrainElevation(x,z);
    const geo=new THREE.SphereGeometry(.32,10,8);geo.scale(.8,.5,1.2);geo.translate(x,y+.15,z);parts[0].push(geo);
    if(i%3===0){const flower=new THREE.SphereGeometry(.17,10,8);flower.scale(1,.4,1);flower.translate(x,y+.5,z);parts[i%2+1].push(flower);}
  }
  parts.forEach((pieces,i)=>{if(!pieces.length)return;const geo=mergeGeometries(pieces)!;const mat=new THREE.MeshStandardMaterial({color:colors[i],roughness:.65,emissive:night?colors[i]:0,emissiveIntensity:.15});const mesh=new THREE.Mesh(geo,mat);mesh.castShadow=true;group.add(mesh);pieces.forEach(p=>p.dispose());});
  // Overhead festive bunting banners (Mushroom Village) & warm harbor string-lights (Sunshine Harbor).
  if(track.course.id==='meadow'||track.course.id==='sunset'){
    const flagColors=track.course.id==='meadow'?[0xef4444,0xfbbf24,0x3b82f6,0xf472b6]:[0xffd56b,0xff7a59,0x38d9c0,0xfff3cc];
    const buckets:THREE.BufferGeometry[][]=flagColors.map(()=>[]);
    const ropeParts:THREE.BufferGeometry[]=[];
    const halfSpan=track.roadWidth/2+5.5;
    for(const frac of [.09,.17,.58,.66]){
      const p=track.trackPoints[Math.floor(frac*track.trackPoints.length)];
      const yaw=Math.atan2(p.tangentX,p.tangentZ);
      const cable=new THREE.CylinderGeometry(.06,.06,halfSpan*2,6);
      cable.rotateZ(Math.PI/2);cable.rotateY(yaw);cable.translate(p.x,p.y+8.4,p.z);
      ropeParts.push(cable);
      for(let k=-6;k<=6;k++){
        const u=k/6,sag=1.1*(1-u*u),lat=u*(halfSpan-1.2);
        const fx=p.x+p.normalX*lat,fy=p.y+8.2-sag,fz=p.z+p.normalZ*lat;
        const gFlag=track.course.id==='meadow'
          ? new THREE.ConeGeometry(.55,1.15,3)
          : new THREE.SphereGeometry(.34,8,6);
        if(track.course.id==='meadow'){gFlag.rotateX(Math.PI);gFlag.rotateY(yaw);}
        gFlag.translate(fx,fy,fz);
        buckets[Math.abs(k)%flagColors.length].push(gFlag);
      }
    }
    if(ropeParts.length){const rGeo=mergeGeometries(ropeParts)!;group.add(new THREE.Mesh(rGeo,new THREE.MeshStandardMaterial({color:0x4b3f35,roughness:.8})));ropeParts.forEach(g=>g.dispose());}
    buckets.forEach((pieces,idx)=>{
      if(!pieces.length)return;
      const fGeo=mergeGeometries(pieces)!;
      const fMat=new THREE.MeshStandardMaterial({color:flagColors[idx],roughness:.45,emissive:track.course.id==='sunset'?flagColors[idx]:0,emissiveIntensity:track.course.id==='sunset'?.55:0});
      fMat.userData.preserveShading=true;
      group.add(new THREE.Mesh(fGeo,fMat));pieces.forEach(g=>g.dispose());
    });
  }
  return group;
}
