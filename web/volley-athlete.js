import * as THREE from 'three';
import {samplePose} from './volley-animation.js';

const ballGeo=new THREE.SphereGeometry(1,20,14),down=new THREE.Vector3(0,-1,0);
const mat=(color,roughness=.72)=>new THREE.MeshStandardMaterial({color,roughness});
const ivory=mat('#fff3d3'),ink=mat('#15384c'),sole=mat('#e9eee4'),white=mat('#fffdf3',.3);
function part(parent,geometry,material,x,y,z,sx=1,sy=1,sz=1){const m=new THREE.Mesh(geometry,material);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
const ellipsoid=(parent,material,x,y,z,sx,sy,sz)=>part(parent,ballGeo,material,x,y,z,sx,sy,sz);
const group=(parent,x,y,z)=>{const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);return g;};
function capsule(parent,material,r,length,y){return part(parent,new THREE.CapsuleGeometry(r,length-r*2,5,12),material,0,y,0);}
export function createAthlete(p,i){
  const root=new THREE.Group(),body=group(root,0,0,0),pelvis=group(body,0,.83,0),torso=group(pelvis,0,.16,0);
  root.name='athlete-'+i;
  const team=mat(p.team?'#f37e59':'#38b8aa'),trim=mat(p.team?'#9d3e43':'#18656b');
  const skin=mat(['#dba078','#a76749','#f1bf98','#b9835d'][i]),hair=mat(['#3c3027','#252f32','#a95832','#28282e'][i]);
  const fabric=document.createElement('canvas');fabric.width=64;fabric.height=64;const weave=fabric.getContext('2d');weave.fillStyle='#a0a0a0';weave.fillRect(0,0,64,64);weave.fillStyle='#c0c0c0';for(let y=0;y<64;y+=4)for(let x=0;x<64;x+=4)weave.fillRect(x+(y%8?1:0),y,2,1);
  const knit=new THREE.CanvasTexture(fabric);knit.wrapS=knit.wrapT=THREE.RepeatWrapping;knit.repeat.set(4,4);team.bumpMap=knit;team.bumpScale=.004;team.roughnessMap=knit;
  const shirt=part(torso,new THREE.CapsuleGeometry(.3,.39,7,18),team,0,.23,0,1.14,1, .8);
  // Fabric sheen and a real UV jersey panel/number give the model a sports kit.
  const c=document.createElement('canvas');c.width=128;c.height=128;const ctx=c.getContext('2d');
  ctx.clearRect(0,0,128,128);ctx.fillStyle='#fff6d8';ctx.font='900 82px Arial';ctx.textAlign='center';ctx.fillText(String(i+1),64,104);
  const numberMap=new THREE.CanvasTexture(c);numberMap.colorSpace=THREE.SRGBColorSpace;
  part(torso,new THREE.PlaneGeometry(.28,.3),new THREE.MeshStandardMaterial({map:numberMap,transparent:true,depthWrite:false,roughness:.9}),0,.21,.259);
  part(torso,new THREE.TorusGeometry(.145,.025,6,24),ivory,0,.54,0,1,1,1).rotation.x=Math.PI/2;
  part(pelvis,new THREE.CapsuleGeometry(.27,.12,5,16),ink,0,-.04,0,1.18,1,.85);
  for(const side of [-1,1])ellipsoid(pelvis,trim,side*.29,-.02,.02,.045,.13,.17);
  const head=group(torso,0,.72,.015);
  ellipsoid(head,skin,0,0,0,.32,.35,.295);
  for(const side of [-1,1])ellipsoid(head,skin,side*.31,-.025,0,.065,.095,.055);
  const eyes=[];
  for(const x of [-.115,.115]){
    const eye=group(head,x,.035,.266);ellipsoid(eye,white,0,0,0,.075,.091,.033);ellipsoid(eye,ink,x<0?.012:-.012,0,.032,.034,.049,.018);ellipsoid(eye,white,-.008,.022,.047,.012,.018,.009);eyes.push(eye);
    const brow=ellipsoid(head,hair,x,.158,.26,.08,.023,.025);brow.rotation.z=x<0?.07:-.07;
  }
  ellipsoid(head,skin,0,-.035,.296,.055,.06,.065);
  const mouth=part(head,new THREE.TorusGeometry(.075,.012,5,16,Math.PI),trim,0,-.15,.266);mouth.rotation.z=Math.PI;
  const cap=part(head,new THREE.SphereGeometry(.336,24,12,0,Math.PI*2,0,Math.PI*.51),hair,0,.045,-.025,1,1,.96);
  if(i===0){const visor=ellipsoid(head,trim,0,.18,.25,.35,.05,.22);visor.rotation.x=-.1;}
  if(i===1){for(let j=0;j<4;j++)ellipsoid(head,hair,-.2+j*.13,.32,.04,.12,.14,.15);}
  if(i===2){ellipsoid(head,hair,0,.23,-.28,.19,.18,.16);ellipsoid(head,hair,0,.02,-.32,.13,.3,.12);}
  if(i===3){part(head,new THREE.TorusGeometry(.32,.032,5,28),team,0,.12,0).rotation.x=Math.PI/2;}
  const arms=[],legs=[];
  for(const side of [-1,1]){
    const shoulder=group(torso,side*.38,.39,0);
    capsule(shoulder,skin,.095,.39,-.195);
    const elbow=group(shoulder,0,-.39,0);ellipsoid(elbow,skin,0,0,0,.098,.098,.098);
    capsule(elbow,skin,.08,.38,-.19);ellipsoid(elbow,skin,0,-.41,0,.09,.12,.065);ellipsoid(elbow,skin,side*.07,-.38,.03,.035,.067,.035);
    if(side===1)capsule(elbow,ivory,.086,.1,-.3);
    arms.push({shoulder,elbow});
    const hip=group(pelvis,side*.18,-.12,0);capsule(hip,skin,.115,.35,-.175);
    const knee=group(hip,0,-.35,0);ellipsoid(knee,ink,0,0,.025,.12,.115,.11);capsule(knee,skin,.09,.34,-.17);
    const foot=group(knee,0,-.34,0);ellipsoid(foot,ivory,0,-.025,.08,.13,.1,.225);ellipsoid(foot,sole,0,-.09,.08,.135,.028,.23);ellipsoid(foot,trim,side*.1,.01,.06,.035,.048,.13);
    legs.push({hip,knee,foot});
  }
  return {root,body,pelvis,torso,shirt,head,eyes,mouth,arms,legs,motion:{stride:i*Math.PI,yaw:p.team?-Math.PI/2:Math.PI/2,lastLand:-10,lastDive:-10,lastAction:-10,time:-1}};
}

// Solve a two-bone arm in torso coordinates. Reach is bounded to its actual
// length; animation never drags the ball or stretches a player's hit volume.
export function solveArm(arm,target){
  const origin=arm.shoulder.position,l1=.39,l2=.43,to=target.clone().sub(origin);
  const d=THREE.MathUtils.clamp(to.length(),.04,l1+l2-.005),direction=to.normalize();
  if(!direction.lengthSq())direction.set(0,-1,0);
  const bend=new THREE.Vector3(0,0,1).addScaledVector(direction,-direction.z).normalize();
  if(bend.lengthSq()<.001)bend.set(1,0,0);
  const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a));
  const elbow=origin.clone().addScaledVector(direction,a).addScaledVector(bend,h);
  const upper=elbow.clone().sub(origin).normalize();arm.shoulder.quaternion.setFromUnitVectors(down,upper);
  const end=origin.clone().addScaledVector(direction,d),lower=end.sub(elbow).normalize().applyQuaternion(arm.shoulder.quaternion.clone().invert());
  arm.elbow.quaternion.setFromUnitVectors(down,lower);
}
export function animateAthlete(v,p,match,t,dt,reduced=false){
  if(t<v.motion.time-.5){v.motion.lastLand=v.motion.lastDive=v.motion.lastAction=-10;}
  v.motion.time=t;
  const speed=Math.hypot(p.vx,p.vz);v.motion.stride+=speed*dt*2.7;
  const pose=samplePose(p,match,t,v.motion.stride,reduced),turn=1-Math.exp(-12*dt);
  const contactAge=t-(p.actionAt??-10),inShot=contactAge>=0&&contactAge<.5;
  const toBall=Math.hypot(match.ball.x-p.x,match.ball.z-p.z);
  const desired=speed>.4&&!inShot?Math.atan2(p.vx,p.vz):toBall>.2?Math.atan2(match.ball.x-p.x,match.ball.z-p.z):p.team?-Math.PI/2:Math.PI/2;
  let delta=Math.atan2(Math.sin(desired-v.motion.yaw),Math.cos(desired-v.motion.yaw));v.motion.yaw+=delta*turn;
  v.root.position.set(p.x,p.y,p.z);v.root.rotation.y=v.motion.yaw;
  v.pelvis.position.y=pose.pelvis;
  v.body.position.y=p.dive>0?-.42:0;v.body.rotation.x=pose.lean;v.body.rotation.z=pose.roll;
  v.torso.rotation.x=pose.chest;v.torso.rotation.y=inShot&&p.action==='Spike!'?-.3*pose.contactWeight:0;
  v.legs.forEach((leg,i)=>{leg.hip.rotation.x=pose.hip[i];leg.knee.rotation.x=pose.knee[i];leg.foot.rotation.x=-pose.knee[i]*.35;});
  v.head.rotation.x=pose.headTilt-THREE.MathUtils.clamp((match.ball.y-2)*.07,-.1,.28);v.head.rotation.y=THREE.MathUtils.clamp(delta,-.45,.45)*.6;
  v.eyes.forEach(e=>e.scale.y=pose.blink);v.mouth.scale.y=1+pose.smile;
  v.root.updateMatrixWorld(true);
  v.arms.forEach((arm,i)=>{
    const hand=new THREE.Vector3(...pose.hands[i]);
    // Authored poses establish the silhouette; for the contact instant, hands
    // reach the actual recorded ball location, then release into follow-through.
    if(p.contact&&inShot&&p.action!=='Serve'){
      const world=new THREE.Vector3(p.contact.x,p.contact.y,p.contact.z);v.root.worldToLocal(world);
      world.x+=(i?1:-1)*.09;
      const w=Math.max(0,1-contactAge/.2);hand.lerp(world,w);
    }
    v.root.localToWorld(hand);v.torso.worldToLocal(hand);solveArm(arm,hand);
  });
  return pose;
}
