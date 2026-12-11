import * as THREE from 'three';
const personality:Record<string,{bounce:number;tempo:number}>={mario:{bounce:1,tempo:7},luigi:{bounce:.85,tempo:6},peach:{bounce:.65,tempo:5},daisy:{bounce:1.15,tempo:8},yoshi:{bounce:1.3,tempo:9},toad:{bounce:1.4,tempo:10},bowser:{bounce:.5,tempo:4},donkeykong:{bounce:.8,tempo:5.5},steve:{bounce:.9,tempo:6.5}};
export function animateDriverReaction(head:THREE.Group,delta:number,options:{hit?:boolean;boost?:boolean;air?:boolean;celebrate?:boolean;steer?:number}={}){
  const character=head.userData.character||'mario',profile=personality[character]||personality.mario;
  const time=(head.userData.reactionTime||0)+delta;head.userData.reactionTime=time;
  for(const eye of head.userData.blinkEyes||[]){const phase=(time+(character.length%3)*.37)%4.8;eye.scale.y=phase>4.58?Math.max(.05,Math.abs((phase-4.69)/.11)):1;}
  // Head/neck reactions leave approved face meshes and race heading untouched.
  const pitch=options.hit?Math.sin(time*26)*.14:options.boost?-.08:options.air?-.055:options.celebrate?Math.sin(time*profile.tempo)*.07:0;
  head.rotation.x=THREE.MathUtils.damp(head.rotation.x,pitch*profile.bounce,10,delta);
  if(!head.userData.heroRig){
    const roll=options.celebrate?Math.sin(time*profile.tempo)*.11:-(options.steer||0)*.075;
    head.rotation.z=THREE.MathUtils.damp(head.rotation.z,roll*profile.bounce,9,delta);
  }
  head.position.y=1.05+(options.celebrate?Math.abs(Math.sin(time*profile.tempo))*.032*profile.bounce:0);
  const glb=head.userData.glbDriver as THREE.Group|undefined;
  if(glb){
    const gripping=!!head.userData.steeringGrip;
    glb.rotation.z=THREE.MathUtils.damp(glb.rotation.z,THREE.MathUtils.clamp(-(options.steer||0)*(gripping?.02:.14)*profile.bounce,-.04,.04),9,delta);
    glb.rotation.x=THREE.MathUtils.damp(glb.rotation.x,THREE.MathUtils.clamp(pitch*(gripping?.3:.8)*profile.bounce,-.04,.04),10,delta);
    glb.position.y=options.celebrate?Math.abs(Math.sin(time*profile.tempo))*(gripping?.02:.045)*profile.bounce:0;
    head.userData.steeringGrip?.update();
  }
}
