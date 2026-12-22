import * as THREE from 'three';import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
import {createProAthlete,animateProAthlete} from '/home/claude/couchparty/web/volley-pro-athlete.js';
const CW=256,CH=512,r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(CW*8,CH*8);r.setClearColor(0,0);document.body.appendChild(r.domElement);r.toneMapping=THREE.NoToneMapping;r.shadowMap.enabled=true;r.autoClear=false;
const env=await new HDRLoader().loadAsync('/hdr/quarry_01_1k.hdr');env.mapping=THREE.EquirectangularReflectionMapping;
const motion=await (await fetch('/spec/motion.json')).json();for(const c of Object.values(motion.clips))c.q=Float32Array.from(c.q);
const L=new GLTFLoader(),models=(await Promise.all([...Array(32)].map((_,i)=>L.loadAsync('/spec/spec'+i+'.glb')))).map(g=>g.scene);
const cam=new THREE.OrthographicCamera(-.59,.59,2.34,-.02,.1,20);cam.position.set(0,.6,8);cam.rotation.x=-.06;
r.clear();r.setScissorTest(true);
for(let i=0;i<64;i++){
  const s=new THREE.Scene();s.environment=env;s.environmentIntensity=.42;const sun=new THREE.DirectionalLight('#fff0d8',2.6);sun.position.set(-4,7,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.02;Object.assign(sun.shadow.camera,{left:-2,right:2,top:3,bottom:-2});s.add(sun);
  const cheer=i>=32,k=i%32,p={x:0,y:0,z:0,vx:0,vz:0,vy:0,dive:0,actionAt:-10,jumpAt:-10,landAt:-10,action:'ready',team:0,id:'a'},v=createProAthlete(p,0,{motion,models:[models[k]]});
  const M={phase:cheer?'point':'countdown',serving:0,phaseTime:1,ball:{x:5,y:1.2,z:0,vx:0,vy:0,vz:0}};
  v.motion.idle=k*9/30;
  if(cheer)for(let f=0;f<150;f++){animateProAthlete(v,p,M,f/60+k*.7,1/60);v.motion.idle=k*9/30;const a=v.motion.arm;a[0].x=.3+.12*(k%4);a[1].x=-.2-.14*((k+1)%4);if(k%4===1)a[1].y=.2;if(k%4===2)a[0].set(.12,.35,.7),a[1].set(-.12,.35,.7);if(k%4===3)a[1].set(-.7,.75,.2);}
  else for(let f=0;f<150;f++){animateProAthlete(v,p,M,f/60,1/60);v.motion.idle=k*17/30;}
  const g=new THREE.Group();g.add(v.root);g.rotation.y=-Math.PI/2+((k*37%7)-3)*.13;s.add(g);
  const x=i%8*CW,y=(7-Math.floor(i/8))*CH;r.setViewport(x,y,CW,CH);r.setScissor(x,y,CW,CH);r.render(s,cam);
}
window.png=r.domElement.toDataURL('image/png');window.done=1;
