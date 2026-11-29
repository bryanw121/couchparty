// Executes the real scene builder in a DOM fixture, then exports its meshes for
// independent native Blender inspection. No browser or WebGL emulation is used.
import fs from 'node:fs';
import {build} from 'esbuild';
import * as THREE from 'three';
import {JSDOM} from 'jsdom';
import {createCanvas} from '@napi-rs/canvas';
import {readAthleteTemplates} from './volley-model-fixture.mjs';
const anime=!process.argv.includes('--standard');
const templates=await readAthleteTemplates(anime?'anime':'standard');
const source=fs.readFileSync('web/volley-view.js','utf8').replace("import * as THREE from 'three';","const THREE={...window.RealThree,WebGLRenderer:window.ExportRenderer};").replace("import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';","const GLTFLoader=window.ExportGLTFLoader;");
const compiled=await build({stdin:{contents:source,resolveDir:new URL('../web/',import.meta.url).pathname.replace(/^\/([A-Za-z]:)/,'$1'),loader:'js'},bundle:true,write:false,format:'iife',platform:'browser',target:'es2018'});
const dom=new JSDOM(fs.readFileSync('public/volley.html','utf8'),{url:'https://review.invalid/volley-solo'+(anime?'':'?models=standard'),runScripts:'outside-only',pretendToBeVisual:true});
const w=dom.window;w.document.body.className='solo';w.BEACH_PREVIEW=true;w.RealThree=THREE;w.matchMedia=()=>({matches:false});w.ResizeObserver=class{observe(){}};
const requestedModels=[];
w.ExportGLTFLoader=class{async loadAsync(url){requestedModels.push(url);return {scene:templates[url.includes('female')?1:0]};}};
const surfaces=new WeakMap();w.HTMLCanvasElement.prototype.getContext=function(){let c=surfaces.get(this);if(!c){c=createCanvas(this.width,this.height);surfaces.set(this,c);}return c.getContext('2d');};
w.HTMLCanvasElement.prototype.toDataURL=function(){return surfaces.get(this)?.toDataURL('image/png');};
Object.defineProperty(w.document.getElementById('court'),'clientWidth',{value:1280});Object.defineProperty(w.document.getElementById('court'),'clientHeight',{value:720});
let frame,scene,camera;w.requestAnimationFrame=fn=>{frame=fn;return 1;};w.setInterval=()=>1;
let currentTime=0;Object.defineProperty(w.performance,'now',{value:()=>currentTime});
w.ExportRenderer=class{domElement=w.document.createElement('canvas');shadowMap={};setPixelRatio(){}setSize(){}render(s,c){scene=s;camera=c;}dispose(){}};
w.eval(compiled.outputFiles[0].text);await w.CPVolleyReady;
if(requestedModels.length!==2||requestedModels.some(url=>url.includes('/anime-athlete-')!==anime))throw Error('Actual scene requested the wrong model style');
w.document.getElementById('begin').click();
const now=w.performance.now();for(let i=0;i<230;i++){currentTime=now+i*1000/60;frame(currentTime);}
if(process.argv[2]&&!process.argv[2].startsWith('--')){
 const index=['pass','set','spike','block','dive','celebrate'].indexOf(process.argv[2]);if(index<0)throw Error('Unknown animation');
 w.document.getElementById('watchMoves').click();const begin=w.performance.now();
 for(let i=0;i<Math.ceil((index*2.6+.88)*60);i++){currentTime=begin+i*1000/60;frame(currentTime);}
 if(process.argv[3]==='close'){
  const athlete=scene.getObjectByName('athlete-0'),p=athlete.position;
  camera.position.set(p.x+3.3,p.y+2.3,p.z+3.6);camera.lookAt(p.x,p.y+1.2,p.z);camera.aspect=1;
 }
}
scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);
const encode=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64'),meshes=[],lines=[];
scene.traverse(o=>{
 if(!o.visible)return;for(let p=o.parent;p;p=p.parent)if(!p.visible)return;
 if(o.isLineSegments){const a=o.geometry.attributes.position.array,verts=[];for(let i=0;i<a.length;i+=3){const v=new THREE.Vector3(a[i],a[i+1],a[i+2]).applyMatrix4(o.matrixWorld);verts.push(v.toArray());}lines.push({verts,color:o.material.color.toArray()});return;}
 if(!o.isMesh||o.isInstancedMesh||o.material.opacity<.01)return;
 const g=o.geometry.clone(),m=o.material;
 if(o.isSkinnedMesh){const a=g.attributes.position;for(let i=0;i<a.count;i++){const v=o.getVertexPosition(i,new THREE.Vector3());a.setXYZ(i,v.x,v.y,v.z);}g.computeVertexNormals();}
 g.applyMatrix4(o.matrixWorld);
 let texture=m.map?.image?.toDataURL?.();
 if(!texture&&m.map?.image?.width){const c=createCanvas(m.map.image.width,m.map.image.height);c.getContext('2d').drawImage(m.map.image,0,0);texture=c.toDataURL('image/png');}
 meshes.push({position:encode(g.attributes.position.array),normal:g.attributes.normal?encode(g.attributes.normal.array):null,index:encode(g.index?Uint32Array.from(g.index.array):Uint32Array.from({length:g.attributes.position.count},(_,i)=>i)),uv:g.attributes.uv?encode(g.attributes.uv.array):null,color:m.color.toArray(),roughness:m.roughness??.8,opacity:m.opacity??1,texture:texture?.split(',')[1]||null,flipY:m.map?.flipY??true,alphaTest:m.alphaTest||0});
});
const target=new THREE.Vector3(0,0,-1).applyQuaternion(camera.quaternion).add(camera.position).toArray();
fs.writeFileSync('dist/volley-scene.json',JSON.stringify({meshes,lines,camera:{position:camera.position.toArray(),target,quaternion:camera.quaternion.toArray(),fov:camera.fov,aspect:camera.aspect}}));
if(!meshes.length)throw Error('No actual game meshes exported');
console.log('PASS real scene builder/runtime DOM execution:',meshes.length,'meshes,',lines.length,'net line group; exported for native artwork inspection');w.close();
