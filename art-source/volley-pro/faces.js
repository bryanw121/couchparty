import * as THREE from 'three';import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';
const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(innerWidth,innerHeight);document.body.appendChild(r.domElement);r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=.8;r.autoClear=false;r.setScissorTest(true);
const env=await new HDRLoader().loadAsync('/hdr/quarry_01_1k.hdr');env.mapping=THREE.EquirectangularReflectionMapping;
const W=innerWidth/5,H=innerHeight/4;let y=0;
for(const n of ['mia','rio','dev','ari']){const g=(await new GLTFLoader().loadAsync('/ath2/pro-'+n+'.glb')).scene,s=new THREE.Scene();s.background=new THREE.Color('#8fb3c8');s.environment=env;const sun=new THREE.DirectionalLight('#ffe2b4',4);sun.position.set(-3,5,6);s.add(sun,g);g.updateMatrixWorld(true);let h;g.traverse(o=>{if(o.name=='head')h=o.getWorldPosition(new THREE.Vector3())});
 for(let e=0;e<5;e++){g.traverse(o=>{if(o.morphTargetInfluences)o.morphTargetInfluences.fill(0),e&&(o.morphTargetInfluences[e-1]=1)});const c=new THREE.PerspectiveCamera(18,W/H,.05,20);c.position.set(h.x-.35,h.y+.1,h.z+1.35);c.lookAt(h.x,h.y+.07,h.z);r.setViewport(e*W,(3-y)*H,W,H);r.setScissor(e*W,(3-y)*H,W,H);r.clear();r.render(s,c);}y++;}
window.done=1;
