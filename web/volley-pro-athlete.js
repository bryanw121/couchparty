// Realistic athletes: motion-captured locomotion (CMU mocap) with procedural
// volleyball contacts solved on top. Presentation only; never alters the match.
import * as THREE from 'three';
import {clone} from 'three/addons/utils/SkeletonUtils.js';

export const PRO_ATHLETES=['mia','rio','dev','ari'];
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),Q=()=>new THREE.Quaternion();
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
const X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1),t1=V(),t2=V(),t3=V(),t4=V(),q1=Q(),q2=Q(),q3=Q();

export async function loadProAthletes(loader,url){
  const [motion,...models]=await Promise.all([fetch(url('pro-motion.json')).then(r=>{if(!r.ok)throw Error('Motion missing');return r.json();}),...PRO_ATHLETES.map(n=>loader.loadAsync(url('pro-'+n+'.glb')))]);
  for(const c of Object.values(motion.clips))c.q=Float32Array.from(c.q);
  return {motion,models:models.map(m=>m.scene)};
}
// Two things a plain material misses: light bleeding through skin past the shadow
// edge, and creases/armpits/under-shirt areas that the sky cannot reach.
function photoMaterial(m){
  if(m.userData.photo)return;m.userData.photo=true;const skin=m.name==='skin',cloth=m.name==='uniform';if(!skin&&!cloth)return;
  m.onBeforeCompile=s=>{
    s.vertexShader='attribute float _ao;varying float vOpen;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvOpen=_ao;');
    s.fragmentShader='varying float vOpen;\n'+(skin?s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.80);'):s.fragmentShader)
      .replace('#include <lights_physical_pars_fragment>',skin?`#include <lights_physical_pars_fragment>
        void RE_Direct_Skin(const in IncidentLight l,const in vec3 p,const in vec3 n,const in vec3 v,const in vec3 c,const in PhysicalMaterial material,inout ReflectedLight o){
          RE_Direct_Physical(l,p,n,v,c,material,o);float d=dot(n,l.direction);vec3 w=vec3(.26,.11,.06);
          o.directDiffuse+=l.color*BRDF_Lambert(material.diffuseColor)*max(clamp((d+w)/(1.+w),0.,1.)-clamp(d,0.,1.),0.);}
        #undef RE_Direct
        #define RE_Direct RE_Direct_Skin`:`#include <lights_physical_pars_fragment>
        void RE_Direct_Cloth(const in IncidentLight l,const in vec3 p,const in vec3 n,const in vec3 v,const in vec3 c,const in PhysicalMaterial material,inout ReflectedLight o){
          RE_Direct_Physical(l,p,n,v,c,material,o);float back=clamp(-dot(n,l.direction),0.,1.),rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
          o.directDiffuse+=l.color*BRDF_Lambert(material.diffuseColor)*(back*.10+rim*clamp(dot(n,l.direction)+.3,0.,1.)*.5);}
        #undef RE_Direct
        #define RE_Direct RE_Direct_Cloth`)
      .replace('#include <aomap_fragment>',`float open=mix(1.,vOpen,.92);reflectedLight.indirectDiffuse*=${skin?'pow(vec3(open),vec3(.8,1.15,1.25))':'vec3(open)'};reflectedLight.indirectSpecular*=open*open;reflectedLight.directDiffuse*=mix(1.,open,.35);`);
  };
}
export function createProAthlete(p,i,assets){
  const root=new THREE.Group(),model=clone(assets.models[i%assets.models.length]);root.add(model);root.name='athlete-'+i;
  const bones=new Map(),list=[];
  model.updateMatrixWorld(true);
  model.traverse(o=>{
    if(o.isBone){bones.set(o.name,o);list.push(o);}
    if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;if(o.material.map)o.material.map.anisotropy=8;if(o.geometry.attributes._ao)photoMaterial(o.material);}
  });
  const faces=[];model.traverse(o=>{if(o.morphTargetInfluences){o.morphTargetInfluences=[0,0,0,0];faces.push(o);}});
  const get=n=>{const b=bones.get(n);if(!b)throw Error('Athlete skeleton is missing '+n);return b;};
  const at=n=>get(n).getWorldPosition(V());
  const arm=s=>({a:get('upperarm_'+s),b:get('lowerarm_'+s),c:get('hand_'+s)}),leg=s=>({a:get('thigh_'+s),b:get('calf_'+s),c:get('foot_'+s),toe:get('ball_'+s)});
  // Rest rotations are identity, so a finger's curl axis is one fixed vector.
  const fingers=['l','r'].map(s=>{
    const along=at('middle_01_'+s).sub(at('hand_'+s)).normalize(),across=at('index_01_'+s).sub(at('pinky_01_'+s)).normalize();
    const axis=across.clone().addScaledVector(along,-across.dot(along)).normalize().multiplyScalar(s==='l'?1:-1);
    // Curl toward the palm: the palm faces the body in the rest pose.
    const probe=along.clone().applyAxisAngle(axis,.6);if((probe.x-along.x)*(s==='l'?-1:1)<0)axis.negate();
    const th=at('thumb_03_'+s).sub(at('thumb_01_'+s)).normalize(),to=at('middle_02_'+s).sub(at('thumb_03_'+s)).normalize(),thumbAxis=th.cross(to).normalize();
    return {axis,thumbAxis,thumb:[1,2,3].map(k=>get('thumb_0'+k+'_'+s)),bones:['index','middle','ring','pinky'].flatMap(f=>[1,2,3].map(k=>get(f+'_0'+k+'_'+s)))};
  });
  const top=at('head').y,ankle=at('foot_l').y;
  return {root,pivot:root,model,faces,bones,list,pro:true,motionData:assets.motion,tracks:assets.motion.names.map(get),
    pelvis:get('pelvis'),rootBone:get('Root'),spine:['spine_01','spine_02','spine_03'].map(get),neck:get('neck_01'),head:get('head'),
    arms:[arm('l'),arm('r')],legs:[leg('l'),leg('r')],fingers,rest:new Map(list.map(b=>[b,b.position.clone()])),
    size:top,ankle,armLength:at('upperarm_l').distanceTo(at('lowerarm_l'))+at('lowerarm_l').distanceTo(at('hand_l')),
    ballHold:null,
    motion:{lastLand:-10,lastDive:-10,lastAction:-10,time:-1,yaw:p.team?-Math.PI/2:Math.PI/2,hips:0,stride:i*.37,move:0,dive:0,reach:0,off:V(),offV:V(),arm:[V(),V()],armW:0,crouch:0,lean:0,twist:0,arch:0,look:[0,0],idle:i*1.31,fist:0,cheer:0}};
}
function sample(v,name,time,loop,weight){
  const c=v.motionData.clips[name],n=c.n;let f=time*c.fps;f=loop?((f%n)+n)%n:clamp(f,0,n-1.001);
  const i=Math.floor(f),j=loop?(i+1)%n:Math.min(n-1,i+1),k=f-i,w=v.tracks.length*4;
  v.tracks.forEach((b,t)=>{q1.fromArray(c.q,i*w+t*4);q2.fromArray(c.q,j*w+t*4);q1.slerp(q2,k);if(weight>=1)b.quaternion.copy(q1);else b.quaternion.slerp(q1,weight);});
  return mix(c.y[i],c.y[j],k);
}
const world=(b,out)=>out.setFromMatrixPosition(b.matrixWorld);
function turn(bone,delta){ // apply a world-space rotation to one bone
  bone.parent.matrixWorld.decompose(t4,q3,t3);q2.copy(q3).invert();
  bone.quaternion.premultiply(q3).premultiply(delta).premultiply(q2);bone.updateWorldMatrix(false,true);
}
const T=[V(),V(),V(),V(),V(),V(),V()],QT=Q();
function solve(limb,target,pole){
  const [a,b,c,dir,bend,e,g]=T;world(limb.a,a);world(limb.b,b);world(limb.c,c);
  const l1=a.distanceTo(b),l2=b.distanceTo(c);dir.copy(target).sub(a);const d=clamp(dir.length(),.12,(l1+l2)*.998);dir.normalize();
  bend.copy(pole).addScaledVector(dir,-pole.dot(dir));if(bend.lengthSq()<1e-6)bend.set(0,0,1);bend.normalize();
  const along=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-along*along));
  e.copy(a).addScaledVector(dir,along).addScaledVector(bend,h);g.copy(a).addScaledVector(dir,d);
  turn(limb.a,QT.setFromUnitVectors(b.sub(a).normalize(),t1.copy(e).sub(a).normalize()));
  world(limb.b,b);world(limb.c,c);turn(limb.b,QT.setFromUnitVectors(c.sub(b).normalize(),t1.copy(g).sub(b).normalize()));
}
// Contact poses. Hands are arm-lengths from the point between the shoulders:
// [left(+)/right(-), up, forward]. pole = elbow direction.
const POSES={
  dig:  {l:[.05,-.62,.86],r:[-.05,-.62,.86],pl:[.5,-1,-.1],pr:[-.5,-1,-.1],crouch:.3,lean:.5,twist:0,arch:0,fist:.5},
  digHit:{l:[.05,-.4,.95],r:[-.05,-.4,.95],pl:[.5,-1,-.1],pr:[-.5,-1,-.1],crouch:.2,lean:.34,twist:0,arch:0,fist:.5},
  set:  {l:[.2,.72,.36],r:[-.2,.72,.36],pl:[1,-.2,.5],pr:[-1,-.2,.5],crouch:.05,lean:-.04,twist:0,arch:-.1,fist:-.1},
  setHit:{l:[.17,1.06,.42],r:[-.17,1.06,.42],pl:[1,-.2,.3],pr:[-1,-.2,.3],crouch:0,lean:0,twist:0,arch:-.06,fist:-.15},
  cock: {l:[.28,.92,.5],r:[-.66,.42,-.36],pl:[1,-.5,0],pr:[-.7,.35,-.5],crouch:0,lean:-.06,twist:-.6,arch:-.34,fist:0},
  spike:{l:[.36,-.05,.4],r:[-.2,1.12,.42],pl:[1,-.6,-.4],pr:[-1,.2,-.2],crouch:0,lean:.16,twist:.3,arch:.12,fist:-.1},
  follow:{l:[.42,-.45,.05],r:[.12,-.45,.72],pl:[1,-.6,-.4],pr:[-1,-.3,-.2],crouch:.06,lean:.42,twist:.5,arch:.3,fist:.2},
  serve:{l:[.18,.2,.86],r:[-.7,.36,-.3],pl:[.7,-1,0],pr:[-.7,.3,-.5],crouch:.04,lean:-.03,twist:-.45,arch:-.14,fist:0},
  block:{l:[.3,1.12,.24],r:[-.3,1.12,.24],pl:[1,0,.2],pr:[-1,0,.2],crouch:0,lean:.05,twist:0,arch:0,fist:-.2},
  dive: {l:[.08,.95,.42],r:[-.08,.95,.42],pl:[1,0,-.3],pr:[-1,0,-.3],crouch:0,lean:0,twist:0,arch:-.35,fist:.1},
  cheer:{l:[.5,1,.12],r:[-.5,1,.12],pl:[1,-.2,.3],pr:[-1,-.2,.3],crouch:0,lean:-.05,twist:0,arch:-.16,fist:1},
  slump:{l:[.42,-.72,.3],r:[-.42,-.72,.3],pl:[1,-.1,-.6],pr:[-1,-.1,-.6],crouch:.12,lean:.42,twist:0,arch:.2,fist:.1},
};
// Seconds until the falling ball reaches height h (Infinity if it never does).
function timeTo(ball,h){const s=ball.vy*ball.vy+26*(ball.y-h);return s<0?Infinity:Math.max(0,(ball.vy+Math.sqrt(s))/13);}
function wanted(v,p,match,t){
  // Which contact pose, how strongly, and how snappily to move into it.
  const age=t-(p.actionAt??-10),b=match.ball,k=p.action;
  if(age>=0&&age<.55&&k&&k!=='ready'){
    const high=(p.contact?.y??1)-p.y>1.75,fade=1-ease((age-.3)/.25);
    if(k==='Spike!'||k==='Serve')return age<.09?[POSES.spike,1,60]:[POSES.follow,fade,16];
    if(k==='Block!')return [POSES.block,fade,40];
    if(k==='Diving save!')return [POSES.dive,fade,40];
    return k==='Set'||high?[POSES.setHit,fade,34]:[POSES.digHit,fade,34];
  }
  const over=match.phase==='point'||match.phase==='finished';
  if(over){const won=(match.winner??match.serving)===p.team,since=match.phase==='point'?2.4-match.phaseTime:1;return since<.25||p.y>.05?[null,0,8]:won?[POSES.cheer,.94,9]:[POSES.slump,.75,4];}
  if(match.phase==='serve')return match.serverId===p.id?[POSES.serve,1,9]:[null,0,8];
  if(match.phase!=='rally')return [null,0,8];
  if(p.dive>0)return [POSES.dive,1,30];
  const near=Math.hypot(b.x-p.x,b.z-p.z),mine=match.receiver===p.id||!!p.queuedShot,own=p.team===0?-1:1;
  if(p.y>.06){
    const incoming=match.touchTeam!==p.team&&b.vx*own>0&&Math.abs(p.x)<1.7;
    return incoming?[POSES.block,1,20]:mine||near<2.6?[POSES.cock,1,16]:[null,0,8];
  }
  if(!mine)return [null,0,8];
  const overhead=p.queuedShot==='set'||match.touchTeam===p.team&&match.touches===1,h=overhead?2.3:1.1,eta=timeTo(b,h);
  if(eta>.62||near>3.4)return [null,0,8];
  return [overhead?POSES.set:POSES.dig,ease((.62-eta)/.34),18];
}
export function animateProAthlete(v,p,match,t,dt,reduced=false){
  const m=v.motion;if(t<m.time-.5)m.lastLand=m.lastDive=m.lastAction=-10;m.time=t;
  for(const [b,pos]of v.rest){b.position.copy(pos);b.quaternion.identity();}
  const damp=(a,b,r)=>a+(b-a)*(1-Math.exp(-r*dt)),angle=a=>Math.atan2(Math.sin(a),Math.cos(a));
  const speed=Math.hypot(p.vx,p.vz),b=match.ball,home=p.team?-Math.PI/2:Math.PI/2,air=p.y>.03;
  // Eyes and chest follow the ball; the hips turn into the run underneath.
  const face=match.phase==='serve'||Math.hypot(b.x-p.x,b.z-p.z)<.35?home:Math.atan2(b.x-p.x,b.z-p.z);
  const won=match.phase==='point'&&match.serving===p.team;
  const limited=won?(p.team?-.5:.5):home+clamp(angle(face-home),-1.75,1.75);m.yaw=angle(m.yaw+angle(limited-m.yaw)*(1-Math.exp(-9*dt)));
  m.move=damp(m.move,air?0:clamp(speed/2.4,0,1),12);
  let rel=speed>.3?angle(Math.atan2(p.vx,p.vz)-m.yaw):0,backwards=Math.abs(rel)>1.9;if(backwards)rel=angle(rel+Math.PI);
  m.hips=damp(m.hips,clamp(rel,-1.35,1.35)*m.move,11);
  const clips=v.motionData.clips;m.stride+=dt*(speed/3.55)*(backwards?-1:1);m.idle+=dt;
  let hipY=sample(v,'idle',m.idle,true,1);
  // Between rallies people stand up and breathe instead of holding a crouch.
  const resting=match.phase!=='rally'&&!(match.phase==='serve'&&match.serverId!==p.id);m.relax=damp(m.relax||0,resting?1:0,resting?4:9);
  if(m.relax>.01)hipY=mix(hipY,sample(v,'stand',m.idle,true,ease(m.relax)),ease(m.relax));
  if(m.move>.01)hipY=mix(hipY,sample(v,'run',m.stride,true,m.move),m.move);
  // Jump: crouch-drive, float and landing absorb follow the actual flight.
  const sinceLand=t-(p.landAt??-10),apex=clips.jump.apex/30;let jumpW=0;
  if(air){
    const phase=clamp((7.8-p.vy)/15.6,0,1);jumpW=clamp((t-(p.jumpAt??-10))/.07,0,1);
    sample(v,'jump',mix(apex-.24,apex+.2,phase),false,jumpW);hipY=mix(hipY,v.pelvis.position.y*1.02,jumpW);
  }else if(sinceLand<.42){const w=1-ease(sinceLand/.42);sample(v,'jump',apex+.3+sinceLand*.6,false,w*.8);hipY-=.2*w*Math.min(1,sinceLand/.06+.35);}
  const [pose,strength,rate]=wanted(v,p,match,t);
  const P=pose||POSES.dig,w=pose?strength:0,k=1-Math.exp(-rate*dt);
  if(m.armW<.02&&pose){m.arm[0].fromArray(P.l);m.arm[1].fromArray(P.r);m.pole=[V(...P.pl),V(...P.pr)];}
  m.pole=m.pole||[V(1,-1,0),V(-1,-1,0)];
  m.armW+=(w-m.armW)*k;
  if(pose){m.arm[0].lerp(t1.fromArray(P.l),k);m.arm[1].lerp(t1.fromArray(P.r),k);m.pole[0].lerp(t1.fromArray(P.pl),k);m.pole[1].lerp(t1.fromArray(P.pr),k);}
  for(const key of ['crouch','lean','twist','arch','fist'])m[key]+=((pose?P[key]*w:0)-m[key])*k;
  if(pose===POSES.cheer&&!reduced){m.arm[0].y+=.012*Math.sin(t*11+m.stride);m.arm[1].y+=.012*Math.sin(t*11+1);}
  m.dive=damp(m.dive,p.dive>0?1:0,p.dive>0?16:6);
  // Slide the drawn body toward the ball so hands really meet it. The match
  // gives players generous reach; the picture closes that gap.
  let ox=0,oz=0;const age=t-(p.actionAt??-10),hit=age>=0&&age<.3&&p.contact;
  const aimAt=hit?p.contact:match.phase==='rally'&&w>.3&&(match.receiver===p.id||p.queuedShot)?b:null;
  if(aimAt&&p.action!=='Serve'){
    const fwd=pose===POSES.dig||pose===POSES.digHit?.82:.24,dx=aimAt.x-p.x-Math.sin(m.yaw)*fwd,dz=aimAt.z-p.z-Math.cos(m.yaw)*fwd,d=Math.hypot(dx,dz),s=Math.min(1,1.15/Math.max(d,.01))*w;ox=dx*s;oz=dz*s;
    // Never let the drawn body cross the net.
    const nx=p.x+ox;if(p.team===0?nx>-.42:nx<.42)ox=(p.team===0?-.42:.42)-p.x;
  }
  const wantY=hit&&air&&/Spike/.test(p.action)?clamp(p.contact.y-p.y-v.size*1.3,-.35,.5):!air&&(pose===POSES.set||pose===POSES.setHit)&&aimAt&&aimAt.y<3.1?clamp(aimAt.y-v.size*1.24,0,.6)*w:0; // jump-set
  m.off.y=damp(m.off.y,wantY,hit?22:7);
  m.off.x=damp(m.off.x,ox,hit?26:12);m.off.z=damp(m.off.z,oz,hit?26:12);
  v.root.position.set(p.x+m.off.x,p.y+(air?m.off.y:Math.max(0,m.off.y)),p.z+m.off.z);v.root.rotation.set(0,m.yaw,0);
  v.pelvis.position.y=v.rest.get(v.pelvis).y;const legTravel=hipY-v.pelvis.position.y;v.pelvis.position.y+=air?0:legTravel;
  const upright=1-m.dive;
  if(m.dive>.02)sample(v,'jump',apex,false,m.dive);
  v.root.updateMatrixWorld(true);
  // Turn hips into the run and unwind through the spine.
  if(Math.abs(m.hips)>.01){turn(v.pelvis,q1.setFromAxisAngle(Y,m.hips));for(const s of v.spine)turn(s,q1.setFromAxisAngle(Y,-m.hips*.3));}
  // Remember planted feet, then lower the body and bend the knees to them.
  const feet=v.legs.map(l=>world(l.c,V())),footQ=v.legs.map(l=>l.c.getWorldQuaternion(Q()));
  const right=t2.set(Math.cos(m.yaw),0,-Math.sin(m.yaw)).clone(),fwd=V(Math.sin(m.yaw),0,Math.cos(m.yaw));
  const crouch=(m.crouch+.05*(1-m.move)*(1-m.relax))*upright*(air?0:1);
  v.pelvis.position.y-=crouch;v.pelvis.position.addScaledVector(Z,-crouch*.35);v.pelvis.updateWorldMatrix(false,true);
  if(m.dive>.02){
    v.pelvis.position.y=mix(v.pelvis.position.y,.34,m.dive*(p.dive>0?1:.75));v.pelvis.updateWorldMatrix(false,true);
    turn(v.pelvis,q1.setFromAxisAngle(right,1.32*m.dive));
    v.legs.forEach((l,i)=>{turn(l.a,q1.setFromAxisAngle(right,(i?.14:-.02)*m.dive));});
  }else if(!air){
    const spread=m.crouch*.42;
    v.legs.forEach((l,i)=>{const f=feet[i];f.addScaledVector(right,(i?-1:1)*spread*.5);f.y=Math.max(f.y,v.ankle*.92+Math.max(0,m.off.y));solve(l,f,fwd.clone().addScaledVector(right,(i?-1:1)*.25));l.c.parent.getWorldQuaternion(q1).invert();l.c.quaternion.copy(q1.multiply(footQ[i]));l.c.updateWorldMatrix(false,true);});
    // Keep the lowest toe exactly on the sand.
    const low=Math.min(...v.legs.map(l=>Math.min(world(l.toe,t1).y,world(l.c,t1).y-v.ankle*.55)));
    if(m.off.y<.02&&Math.abs(low+.012)>.002){v.pelvis.position.y+=-.012-low;v.pelvis.updateWorldMatrix(false,true);for(const f of feet)f.y+=-.012-low;}
  }
  // Heels kick back on the way up and snap straight through the swing.
  const tuck=air&&m.dive<.02?(pose===POSES.cock?1:pose===POSES.spike?.6:pose===POSES.follow?.15:.25):0;m.tuck=damp(m.tuck||0,tuck,14);
  if(m.tuck>.02&&air)v.legs.forEach((l,i)=>{turn(l.a,q1.setFromAxisAngle(right,(i?.22:-.18)*m.tuck));turn(l.b,q1.setFromAxisAngle(right,(i?1.25:.75)*m.tuck));});
  const bendEach=(a,axis)=>{if(Math.abs(a)>.002)for(const s of v.spine)turn(s,q1.setFromAxisAngle(axis,a/3));};
  if(m.lean)turn(v.pelvis,q1.setFromAxisAngle(right,m.lean*.35*upright)),v.legs.forEach((l,i)=>{if(!air&&m.dive<.02)solve(l,feet[i],fwd);});
  bendEach(m.lean*.65*upright+m.arch,right);bendEach(-m.twist,Y);
  if(m.armW>.02){
    const c=world(v.arms[0].a,V()).add(world(v.arms[1].a,t1)).multiplyScalar(.5);
    // While diving, "up" for the hands is the way the body points.
    const up=Y.clone().multiplyScalar(1-m.dive).addScaledVector(fwd,m.dive).normalize(),front=fwd.clone().multiplyScalar(1-m.dive).addScaledVector(Y,m.dive*.5).normalize();
    v.arms.forEach((a,i)=>{
      const g=m.arm[i],target=c.clone().addScaledVector(right,g.x*v.armLength).addScaledVector(up,g.y*v.armLength).addScaledVector(front,g.z*v.armLength);
      // At the moment of contact, meet the real ball.
      if(hit&&(i===1||!/Spike|Serve/.test(p.action))){const near=t3.set(p.contact.x,p.contact.y,p.contact.z).addScaledVector(right,(i?-1:1)*(/Spike|Serve/.test(p.action)?0:.1));if(age<.16&&p.action!=='Serve')target.lerp(near,.85*(1-age/.16));}
      target.lerp(world(a.c,t1),1-ease(m.armW));
      const pole=right.clone().multiplyScalar(m.pole[i].x).addScaledVector(up,m.pole[i].y).addScaledVector(front,m.pole[i].z);
      const rest=world(a.b,V()).sub(world(a.a,t1)).normalize();solve(a,target,rest.lerp(pole.normalize(),ease(m.armW)));
    });
    if(pose===POSES.set||pose===POSES.setHit||pose===POSES.cock||pose===POSES.serve)v.arms.forEach((a,i)=>{if(pose===POSES.set||pose===POSES.setHit||i===1)turn(a.c,q1.setFromAxisAngle(right,-.55*m.armW));});
  }
  // Head tracks the ball.
  world(v.head,t1);const dx=b.x-t1.x,dy=b.y-t1.y,dz=b.z-t1.z,watch=match.phase==='rally'||match.phase==='serve'?1:.3;
  m.look[0]=damp(m.look[0],clamp(angle(Math.atan2(dx,dz)-m.yaw),-1.1,1.1)*watch,10);m.look[1]=damp(m.look[1],clamp(Math.atan2(dy,Math.hypot(dx,dz)),-.5,.9)*watch,10);
  v.head.getWorldQuaternion(q1);const now=t2.set(0,0,1).applyQuaternion(q1),yawNow=angle(Math.atan2(now.x,now.z)-m.yaw),pitchNow=Math.asin(clamp(now.y,-1,1));
  if(m.dive<.3)for(const [bone,part]of [[v.neck,.45],[v.head,.5]]){turn(bone,q1.setFromAxisAngle(Y,(m.look[0]-yawNow)*part));turn(bone,q1.setFromAxisAngle(right,-(m.look[1]-pitchNow)*part));}
  else turn(v.head,q1.setFromAxisAngle(right,-.7*m.dive));
  // Expression: [joy, effort, sad, blink].
  const lost=match.phase==='point'&&!won||match.phase==='finished'&&match.winner!==p.team,happy=match.phase==='point'?won:match.phase==='finished'&&match.winner===p.team;
  const strain=match.phase==='rally'?(p.dive>0||hit?1:air?.75:w>.3?.4:.12):0,mood=[happy?1:0,strain,lost?.85:0];
  m.mood=m.mood||[0,0,0];mood.forEach((g,i)=>{m.mood[i]=damp(m.mood[i],g,i===1?14:6);});
  const wink=(t+m.stride*.01+v.armLength*37)%3.7,blink=wink<.16?Math.sin(wink/.16*Math.PI):0;
  for(const f of v.faces){for(let i=0;i<3;i++)f.morphTargetInfluences[i]=m.mood[i];f.morphTargetInfluences[3]=blink*(1-.4*m.mood[0]);}
  const curl=.32+m.fist;for(const f of v.fingers){for(const bone of f.bones)bone.quaternion.setFromAxisAngle(f.axis,curl);f.thumb.forEach((bone,k)=>bone.quaternion.setFromAxisAngle(f.thumbAxis,Math.max(0,m.fist)*(k?.5:.3)+.08));}
  // Where the server's palm holds the ball before the serve.
  v.ballHold=match.phase==='serve'&&match.serverId===p.id&&m.armW>.6?world(v.arms[0].c,V()).addScaledVector(fwd,.1).addScaledVector(Y,.2):null;
}
