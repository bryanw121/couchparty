import * as THREE from 'three';
import specs from './driver-grips.json';

const library=specs as Record<string,typeof specs.mario>;
const vector=(p:number[])=>new THREE.Vector3(...p as [number,number,number]);
export function configureDriverWheel(wheel:THREE.Mesh,column:THREE.Mesh,hub:THREE.Mesh,who:string){
  const spec=library[who];if(!spec)return;
  wheel.position.copy(vector(spec.wheel.center));wheel.scale.setScalar(spec.wheel.radius/.155);wheel.rotation.x=spec.wheel.tilt;
  const base=new THREE.Vector3(0,.49,.20),direction=wheel.position.clone().sub(base);
  column.position.copy(base).addScaledVector(direction,.5);column.scale.y=direction.length()/.33;
  column.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),direction.normalize());
  hub.position.copy(wheel.position);
}

/** Exact two-bone IK with wheel-relative glove orientation. No geometry/UV edits. */
export class DriverGrip {
  private arms:Array<{side:number;upper:THREE.Bone;fore:THREE.Bone;hand:THREE.Bone;upperLength:number;foreLength:number;upperDirection:THREE.Vector3;foreDirection:THREE.Vector3;upperRotation:THREE.Quaternion;foreRotation:THREE.Quaternion;handRelativeWheel:THREE.Quaternion;localGrip:THREE.Vector3}>;
  maxError=0;
  constructor(private model:THREE.Object3D,private wheel:THREE.Object3D,who:string){
    const spec=library[who];if(!spec)throw Error('No grip fit for '+who);
    model.updateWorldMatrix(true,true);wheel.updateWorldMatrix(true,false);
    const inverseModel=model.getWorldQuaternion(new THREE.Quaternion()).invert();
    const neutralWheel=wheel.parent!.getWorldQuaternion(new THREE.Quaternion()).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(spec.wheel.tilt,0,0)));
    this.arms=Object.entries(spec.arms).map(([side,arm])=>{
      const [upper,fore,hand]=arm.bones.map(name=>model.getObjectByName(name) as THREE.Bone);
      if(!upper?.isBone||!fore?.isBone||!hand?.isBone)throw Error('Missing steering joints: '+who);
      const S=upper.getWorldPosition(new THREE.Vector3()),E=fore.getWorldPosition(new THREE.Vector3()),W=hand.getWorldPosition(new THREE.Vector3());
      const scale=upper.getWorldScale(new THREE.Vector3()).x;
      return {side:side==='L'?-1:1,upper,fore,hand,upperLength:S.distanceTo(E)/scale,foreLength:E.distanceTo(W)/scale,
        upperDirection:E.clone().sub(S).normalize().applyQuaternion(inverseModel),foreDirection:W.clone().sub(E).normalize().applyQuaternion(inverseModel),
        upperRotation:inverseModel.clone().multiply(upper.getWorldQuaternion(new THREE.Quaternion())),foreRotation:inverseModel.clone().multiply(fore.getWorldQuaternion(new THREE.Quaternion())),
        handRelativeWheel:neutralWheel.clone().invert().multiply(hand.getWorldQuaternion(new THREE.Quaternion())),
        localGrip:hand.worldToLocal(model.localToWorld(vector(arm.grip)))};
    });
    this.update();
  }
  update(){
    const model=this.model,wheel=this.wheel;model.updateWorldMatrix(true,true);wheel.updateWorldMatrix(true,false);
    const modelRotation=model.getWorldQuaternion(new THREE.Quaternion()),wheelRotation=wheel.getWorldQuaternion(new THREE.Quaternion());
    this.maxError=0;
    for(const arm of this.arms){
      const target=wheel.localToWorld(new THREE.Vector3(arm.side*.155,0,0));
      const handRotation=wheelRotation.clone().multiply(arm.handRelativeWheel);
      const handScale=arm.hand.getWorldScale(new THREE.Vector3());
      const wrist=target.clone().sub(arm.localGrip.clone().multiply(handScale).applyQuaternion(handRotation));
      const S=arm.upper.getWorldPosition(new THREE.Vector3()),direction=wrist.clone().sub(S),scale=arm.upper.getWorldScale(new THREE.Vector3()).x;
      const L1=arm.upperLength*scale,L2=arm.foreLength*scale;
      const distance=THREE.MathUtils.clamp(direction.length(),Math.abs(L1-L2)+.00001,L1+L2-.00001);direction.normalize();
      const along=(L1*L1-L2*L2+distance*distance)/(2*distance),height=Math.sqrt(Math.max(0,L1*L1-along*along));
      const pole=new THREE.Vector3(arm.side*.7,-.65,-.08).applyQuaternion(modelRotation);pole.addScaledVector(direction,-pole.dot(direction)).normalize();
      const elbow=S.clone().addScaledVector(direction,along).addScaledVector(pole,height);
      const upperRotation=new THREE.Quaternion().setFromUnitVectors(arm.upperDirection.clone().applyQuaternion(modelRotation),elbow.clone().sub(S).normalize()).multiply(modelRotation.clone().multiply(arm.upperRotation));
      arm.upper.quaternion.copy(arm.upper.parent!.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(upperRotation));
      model.updateWorldMatrix(true,true);
      const actualElbow=arm.fore.getWorldPosition(new THREE.Vector3());
      const foreRotation=new THREE.Quaternion().setFromUnitVectors(arm.foreDirection.clone().applyQuaternion(modelRotation),wrist.clone().sub(actualElbow).normalize()).multiply(modelRotation.clone().multiply(arm.foreRotation));
      arm.fore.quaternion.copy(arm.fore.parent!.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(foreRotation));
      model.updateWorldMatrix(true,true);
      arm.hand.quaternion.copy(arm.hand.parent!.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(handRotation));
      model.updateWorldMatrix(true,true);
      this.maxError=Math.max(this.maxError,arm.hand.localToWorld(arm.localGrip.clone()).distanceTo(target));
    }
    return this.maxError;
  }
}

export function clampDriverWheel(wheel:THREE.Object3D,angle:number,who:string){
  const limit=library[who]?.wheel.maxTurn??1.8;wheel.rotation.z=THREE.MathUtils.clamp(angle,-limit,limit);
}
