import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createDriver } from './driverModel';
import { createKartBody } from './kartBody';
import { RacerConfig } from '../types';
import {applySurfaceDetails} from './surfaceDetails';

export interface KartMeshHandles {
  rootGroup: THREE.Group;
  bodyGroup: THREE.Group;
  frontLeftWheel: THREE.Group;
  frontRightWheel: THREE.Group;
  rearLeftWheel: THREE.Group;
  rearRightWheel: THREE.Group;
  steeringWheel: THREE.Mesh;
  driverHead: THREE.Group;
  exhaustLeft: THREE.Vector3;
  exhaustRight: THREE.Vector3;
  rearLeftSparkPos: THREE.Vector3;
  rearRightSparkPos: THREE.Vector3;
}


export function createKartMesh(config: RacerConfig): KartMeshHandles {
  const rootGroup=new THREE.Group(),bodyGroup=new THREE.Group();rootGroup.add(bodyGroup);
  const appearance=createKartBody(bodyGroup,config);
  rootGroup.name=appearance.character+'-kart';
  const driverHead=createDriver(bodyGroup,config);
  driverHead.scale.setScalar(1.18);
  // The same steering and head handles are animated by the existing physics engine.
  const steeringWheel=new THREE.Mesh(new THREE.TorusGeometry(.155,.026,10,22),appearance.dark);
  steeringWheel.position.set(0,.64,.27);steeringWheel.rotation.x=-.5;bodyGroup.add(steeringWheel);
  const steerBand=new THREE.Mesh(new THREE.BoxGeometry(.032,.042,.042),appearance.paint);
  steerBand.position.set(0,.155,0);steeringWheel.add(steerBand);
  const column=new THREE.Mesh(new THREE.CylinderGeometry(.026,.028,.33,8),appearance.chrome);
  column.position.set(0,.49,.2);column.rotation.x=.45;bodyGroup.add(column);
  const steeringHub=new THREE.Mesh(new THREE.SphereGeometry(.048,10,8),appearance.trim);
  steeringHub.position.copy(steeringWheel.position);bodyGroup.add(steeringHub);
  driverHead.userData.gripWheel=steeringWheel;
  driverHead.userData.gripColumn=column;driverHead.userData.gripHub=steeringHub;
  const royal=appearance.character==='peach'||appearance.character==='daisy';
  const buggy=appearance.character==='yoshi'||appearance.character==='toad';
  const minecart=appearance.character==='steve';
  const tireMat=new THREE.MeshStandardMaterial({color:minecart?0x3a404a:0x151b24,roughness:minecart?.42:.82,metalness:minecart?.65:.05});
  const treadMat=new THREE.MeshStandardMaterial({color:minecart?0x58606d:0x2b3240,roughness:minecart?.36:.88,metalness:minecart?.72:.04});
  const whitewallMat=new THREE.MeshPhysicalMaterial({color:0xfff7e8,roughness:.35,clearcoat:.4});
  if(!minecart)applySurfaceDetails(tireMat,'rubber',.22,3);
  tireMat.userData.preserveShading=treadMat.userData.preserveShading=whitewallMat.userData.preserveShading=true;
  const spokeMat=royal||appearance.character==='bowser'?appearance.trim:appearance.chrome;
  function wheel(radius:number,width:number):THREE.Group {
    const group=new THREE.Group(),rotor=new THREE.Group();group.add(rotor);
    if(minecart){
      // Chunky forged iron minecart rail wheels with inner rail flange, metallic rim, and 4 bolts.
      const rimGeo=new THREE.CylinderGeometry(radius*.92,radius*.92,width*.82,12);rimGeo.rotateZ(Math.PI/2);
      const rim=new THREE.Mesh(rimGeo,tireMat);rim.castShadow=true;rotor.add(rim);
      const flangeGeo=new THREE.CylinderGeometry(radius*1.04,radius*1.04,width*.22,12);flangeGeo.rotateZ(Math.PI/2);
      const flange=new THREE.Mesh(flangeGeo,treadMat);flange.position.x=0;flange.castShadow=true;rotor.add(flange);
      const hubGeo=new THREE.BoxGeometry(width+.05,radius*.52,radius*.52);
      rotor.add(new THREE.Mesh(hubGeo,appearance.trim));
      const boltParts:THREE.BufferGeometry[]=[];
      for(const side of [-1,1])for(let i=0;i<4;i++){
        const a=i*Math.PI/2+Math.PI/4;
        const bolt=new THREE.BoxGeometry(.035,radius*.22,radius*.22);
        bolt.translate(side*(width*.42),Math.cos(a)*radius*.52,Math.sin(a)*radius*.52);boltParts.push(bolt);
      }
      rotor.add(new THREE.Mesh(mergeGeometries(boltParts),appearance.chrome));boltParts.forEach(g=>g.dispose());
      return group;
    }
    // Child zero is the entire rotating assembly, including rim, tread and spokes.
    const profile=[[radius*.58,-width/2-.006],[radius*.86,-width/2],[radius,-width*.28],[radius,width*.28],[radius*.86,width/2],[radius*.58,width/2+.006]].map(([x,y])=>new THREE.Vector2(x,y));
    const tireGeo=new THREE.LatheGeometry(profile,22);tireGeo.rotateZ(Math.PI/2);
    const tire=new THREE.Mesh(tireGeo,tireMat);tire.castShadow=true;rotor.add(tire);
    const hubGeo=new THREE.CylinderGeometry(radius*.59,radius*.59,width+.012,18);hubGeo.rotateZ(Math.PI/2);
    rotor.add(new THREE.Mesh(hubGeo,appearance.dark));
    const spokeParts:THREE.BufferGeometry[]=[],treadParts:THREE.BufferGeometry[]=[];
    for(const side of [-1,1]){
      const lip=new THREE.Mesh(new THREE.TorusGeometry(radius*.63,.02,6,22),appearance.trim);
      lip.rotation.y=Math.PI/2;lip.position.x=side*(width/2+.009);rotor.add(lip);
      if(royal){
        const ww=new THREE.Mesh(new THREE.TorusGeometry(radius*.78,.026,6,22),whitewallMat);
        ww.rotation.y=Math.PI/2;ww.position.x=side*(width/2+.004);rotor.add(ww);
      }
      const capGeo=new THREE.CylinderGeometry(radius*.22,radius*.22,.028,12);capGeo.rotateZ(Math.PI/2);
      const cap=new THREE.Mesh(capGeo,appearance.paint);cap.position.x=side*(width/2+.028);rotor.add(cap);
      for(let i=0;i<5;i++){
        const a=i*Math.PI*2/5;
        const spoke=new THREE.BoxGeometry(.02,radius*.48,.038);spoke.rotateX(a);
        spoke.translate(side*(width/2+.017),Math.cos(a)*radius*.36,Math.sin(a)*radius*.36);spokeParts.push(spoke);
      }
    }
    rotor.add(new THREE.Mesh(mergeGeometries(spokeParts),spokeMat));spokeParts.forEach(g=>g.dispose());
    const lugCount=buggy||appearance.heavy?14:18;
    const lugDepth=buggy||appearance.heavy?.02:.013;
    const lugLength=buggy||appearance.heavy?.044:.032;
    for(let i=0;i<lugCount;i++){
      const a=i*Math.PI*2/lugCount,tread=new THREE.BoxGeometry(width*.76,lugDepth,lugLength);tread.rotateX(a);
      tread.translate(0,Math.cos(a)*(radius+.002),Math.sin(a)*(radius+.002));treadParts.push(tread);
    }
    rotor.add(new THREE.Mesh(mergeGeometries(treadParts),treadMat));treadParts.forEach(g=>g.dispose());
    return group;
  }
  const fRad=appearance.heavy?.28:buggy?.275:.26,fWid=appearance.heavy?.25:buggy?.24:.22;
  const rRad=appearance.heavy?.35:buggy?.335:.32,rWid=appearance.heavy?.36:buggy?.34:.32;
  const frontLeftWheel=wheel(fRad,fWid);frontLeftWheel.position.set(-.72,fRad,.85);rootGroup.add(frontLeftWheel);
  const frontRightWheel=wheel(fRad,fWid);frontRightWheel.position.set(.72,fRad,.85);rootGroup.add(frontRightWheel);
  const rearLeftWheel=wheel(rRad,rWid);rearLeftWheel.position.set(-.76,rRad,-.85);rootGroup.add(rearLeftWheel);
  const rearRightWheel=wheel(rRad,rWid);rearRightWheel.position.set(.76,rRad,-.85);rootGroup.add(rearRightWheel);
  return {rootGroup,bodyGroup,frontLeftWheel,frontRightWheel,rearLeftWheel,rearRightWheel,steeringWheel,driverHead,
    exhaustLeft:new THREE.Vector3(-.24,.38,-1.45),exhaustRight:new THREE.Vector3(.24,.38,-1.45),
    rearLeftSparkPos:new THREE.Vector3(-.76,.15,-.95),rearRightSparkPos:new THREE.Vector3(.76,.15,-.95)};
}
