import * as THREE from 'three';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import {samplePose} from './volley-animation.js';

export async function loadAthleteTemplates(loader,ref,style='standard'){
  const prefix=style==='anime'?'anime-athlete-':'athlete-';
  const models=await Promise.all(['male','female'].map(name=>loader.loadAsync('/game-assets/public/volley-assets/'+prefix+name+'.glb?ref='+encodeURIComponent(ref))));
  return models.map(m=>m.scene);
}
const animeBones={J_Bip_C_Head:'Head',J_Bip_C_Spine:'spine_01',J_Bip_C_Chest:'spine_03',...Object.fromEntries(['R','L'].flatMap(s=>Object.entries({UpperArm:'upperarm',LowerArm:'lowerarm',Hand:'hand',UpperLeg:'thigh',LowerLeg:'calf',Foot:'foot'}).map(([from,to])=>['J_Bip_'+s+'_'+from,to+'_'+s.toLowerCase()]))) };
let animeGradient;
function animeMaterial(material){
  if(!animeGradient){animeGradient=new THREE.DataTexture(new Uint8Array([95,170,225,255]),4,1,THREE.RedFormat);animeGradient.minFilter=animeGradient.magFilter=THREE.NearestFilter;animeGradient.needsUpdate=true;}
  return new THREE.MeshToonMaterial({name:material.name,map:material.map,color:material.color,normalMap:material.normalMap,alphaMap:material.alphaMap,alphaTest:material.transparent?Math.max(.35,material.alphaTest):material.alphaTest,transparent:false,side:material.side,gradientMap:animeGradient});
}
export function createAthlete(p,i,templates){
  const root=new THREE.Group(),pivot=new THREE.Group(),model=clone(templates[i%2]);root.add(pivot);pivot.position.y=1;model.position.y=-1;pivot.add(model);model.scale.setScalar(1.1);root.name='athlete-'+i;
  const anime=!!model.getObjectByName('J_Bip_C_Head');if(anime)model.rotation.y=Math.PI;
  const bones=new Map(),skins=[];
  model.traverse(o=>{if(o.isBone)bones.set(anime?(animeBones[o.name]||o.name):o.name,o);if(o.isMesh){o.castShadow=true;o.receiveShadow=true;if(anime)o.material=Array.isArray(o.material)?o.material.map(animeMaterial):animeMaterial(o.material);}if(o.isSkinnedMesh)skins.push(o);});
  const rest=new Map([...bones].map(([name,b])=>[name,{q:b.quaternion.clone(),p:b.position.clone()}]));
  const arms=['r','l'].map(side=>({shoulder:bones.get('upperarm_'+side),elbow:bones.get('lowerarm_'+side),hand:bones.get('hand_'+side)}));
  if(arms.some(a=>!a.shoulder||!a.elbow||!a.hand)||!bones.get('Head'))throw Error('Detailed athlete skeleton is incomplete');
  root.updateMatrixWorld(true);
  if(anime)for(const [index,side]of ['R','L'].entries()){
    const hand=arms[index].hand,middle=model.getObjectByName('J_Bip_'+side+'_Middle1'),indexFinger=model.getObjectByName('J_Bip_'+side+'_Index1'),little=model.getObjectByName('J_Bip_'+side+'_Little1');
    if(!middle||!indexFinger||!little)continue;
    const inv=hand.getWorldQuaternion(new THREE.Quaternion()).invert(),y=position(middle).sub(position(hand)).normalize().applyQuaternion(inv),x=position(indexFinger).sub(position(little)).normalize().applyQuaternion(inv),z=x.clone().cross(y).normalize();x.copy(y).cross(z).normalize();
    arms[index].handBasisInverse=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z)).invert();
  }
  const faces=anime?skins.filter(s=>s.morphTargetDictionary?.cp_blink!==undefined):[];
  return {root,pivot,model,bones,skins,rest,arms,anime,faces,motion:{stride:i*Math.PI,blinkOffset:i*.73,dive:0,yaw:p.team?-Math.PI/2:Math.PI/2,lastLand:-10,lastDive:-10,lastAction:-10,time:-1}};
}
const position=b=>b.getWorldPosition(new THREE.Vector3());
function worldRotation(bone,delta){
  const world=bone.getWorldQuaternion(new THREE.Quaternion()).premultiply(delta);
  const parent=bone.parent.getWorldQuaternion(new THREE.Quaternion()).invert();bone.quaternion.copy(parent.multiply(world));bone.updateWorldMatrix(false,true);
}
function rotate(bone,axis,angle){if(bone)worldRotation(bone,new THREE.Quaternion().setFromAxisAngle(axis,angle));}
export function solveSkinnedArm(arm,target,bendDirection){
  const a=position(arm.shoulder),b=position(arm.elbow),c=position(arm.hand),l1=a.distanceTo(b),l2=b.distanceTo(c);
  const vector=target.clone().sub(a),distance=THREE.MathUtils.clamp(vector.length(),.025,l1+l2-.003),direction=vector.normalize();
  if(direction.lengthSq()<.001)direction.set(0,-1,0);
  const bend=bendDirection.clone().addScaledVector(direction,-bendDirection.dot(direction)).normalize();if(bend.lengthSq()<.001)bend.set(1,0,0);
  const along=(l1*l1-l2*l2+distance*distance)/(2*distance),height=Math.sqrt(Math.max(0,l1*l1-along*along));
  const elbow=a.clone().addScaledVector(direction,along).addScaledVector(bend,height),end=a.clone().addScaledVector(direction,distance);
  worldRotation(arm.shoulder,new THREE.Quaternion().setFromUnitVectors(b.clone().sub(a).normalize(),elbow.clone().sub(a).normalize()));
  const actualElbow=position(arm.elbow),actualHand=position(arm.hand);
  worldRotation(arm.elbow,new THREE.Quaternion().setFromUnitVectors(actualHand.sub(actualElbow).normalize(),end.sub(actualElbow).normalize()));
}
export function animateAthlete(v,p,match,t,dt,reduced=false){
  if(t<v.motion.time-.5)v.motion.lastLand=v.motion.lastDive=v.motion.lastAction=-10;v.motion.time=t;
  for(const [name,bone]of v.bones){const rest=v.rest.get(name);bone.quaternion.copy(rest.q);bone.position.copy(rest.p);}
  const speed=Math.hypot(p.vx,p.vz);v.motion.stride+=speed*dt*2.7;
  const pose=samplePose(p,match,t,v.motion.stride,reduced),age=t-(p.actionAt??-10),inShot=age>=0&&age<.5;
  if(v.anime){
    const won=['point','finished'].includes(match.phase)&&(match.winner??match.serving)===p.team,lost=['point','finished'].includes(match.phase)&&!won;
    const blink=reduced?0:Math.max(0,1-Math.abs(((t+v.motion.blinkOffset)%4.6-4.2)/.085));
    const weights={cp_blink:blink,cp_joy:won?.5:0,cp_sorrow:lost?.2:0,cp_angry:match.phase==='rally'?.08:0,cp_a:inShot&&/Spike|Block/.test(p.action)?.2:0};
    for(const face of v.faces)for(const [name,weight]of Object.entries(weights)){const index=face.morphTargetDictionary[name];if(index!==undefined)face.morphTargetInfluences[index]=weight;}
  }
  const desired=speed>.4&&!inShot?Math.atan2(p.vx,p.vz):Math.hypot(match.ball.x-p.x,match.ball.z-p.z)>.2?Math.atan2(match.ball.x-p.x,match.ball.z-p.z):p.team?-Math.PI/2:Math.PI/2;
  v.motion.yaw+=Math.atan2(Math.sin(desired-v.motion.yaw),Math.cos(desired-v.motion.yaw))*(1-Math.exp(-12*dt));
  v.motion.yaw=Math.atan2(Math.sin(v.motion.yaw),Math.cos(v.motion.yaw));
  v.motion.dive+=((p.dive>0?1:0)-v.motion.dive)*(1-Math.exp(-14*dt));
  v.root.position.set(p.x,p.y,p.z);v.root.rotation.set(0,v.motion.yaw,0);
  v.pivot.position.y=1+(pose.pelvis-.9)*.35-v.motion.dive*.65;v.pivot.rotation.x=v.motion.dive*1.3;v.root.updateMatrixWorld(true);
  const q=v.root.getWorldQuaternion(new THREE.Quaternion()),right=new THREE.Vector3(1,0,0).applyQuaternion(q),up=new THREE.Vector3(0,1,0).applyQuaternion(q);
  rotate(v.bones.get('spine_01'),right,pose.lean*.55);rotate(v.bones.get('spine_03'),right,pose.chest);
  for(const [index,side]of ['r','l'].entries()){
    rotate(v.bones.get('thigh_'+side),right,pose.hip[index]);rotate(v.bones.get('calf_'+side),right,pose.knee[index]);rotate(v.bones.get('foot_'+side),right,-pose.knee[index]*.3);
  }
  rotate(v.bones.get('Head'),right,pose.headTilt-THREE.MathUtils.clamp((match.ball.y-2)*.05,-.08,.2)-v.motion.dive*.65);
  rotate(v.bones.get('Head'),up,THREE.MathUtils.clamp(Math.atan2(match.ball.x-p.x,match.ball.z-p.z)-v.motion.yaw,-.25,.25));
  v.root.updateMatrixWorld(true);
  v.arms.forEach((arm,i)=>{
    const h=pose.hands[i],target=new THREE.Vector3(h[0]*.65,.36+(h[1]-1.1)*.75,h[2]*.85);v.pivot.localToWorld(target);
    const contacting=p.action!=='Spike!'||i===1;
    if(p.contact&&inShot&&p.action!=='Serve'&&contacting){
      const touch=new THREE.Vector3(p.contact.x,p.contact.y-.13,p.contact.z);
      if(p.action!=='Spike!')touch.addScaledVector(right,i?.1:-.1);
      target.lerp(touch,Math.max(0,1-age/.2));
    }
    const bend=new THREE.Vector3(i?.35:-.35,0,.8).applyQuaternion(q);solveSkinnedArm(arm,target,bend);
    if(inShot&&pose.contactWeight>0&&contacting){
      const high=/Spike|Block|Set/.test(p.action),finger=new THREE.Vector3(0,high?1:-.15,high?.1:1).normalize().applyQuaternion(q);
      const normal=new THREE.Vector3(0,high?0:1,high?1:0).applyQuaternion(q),x=finger.clone().cross(normal).normalize(),z=x.clone().cross(finger).normalize();
      const desired=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,finger,z));
      if(arm.handBasisInverse)desired.multiply(arm.handBasisInverse);
      const hand=arm.hand.getWorldQuaternion(new THREE.Quaternion()).slerp(desired,Math.min(1,pose.contactWeight*2));
      arm.hand.quaternion.copy(arm.hand.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(hand));arm.hand.updateWorldMatrix(false,true);
    }
  });
  v.root.updateMatrixWorld(true);for(const skin of v.skins)skin.skeleton.update();return pose;
}
