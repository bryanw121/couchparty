// Native inspection input from the actual animation mesh/timeline, not a browser.
import fs from 'node:fs';
import {createCanvas} from '@napi-rs/canvas';
import {buildCelebration} from '../web/poker-celebration-scene.js';
const kind=process.argv[2]||'full-house',time=Number(process.argv[3]||1.6);
const cards={'full-house':['As','Ah','Ad','Kc','Ks'],'royal-flush':['As','Ks','Qs','Js','Ts'],flush:['Ah','Kh','9h','7h','3h'],'four-kind':['As','Ah','Ad','Ac','Ks'],'three-kind':['As','Ah','Ad','Kc','Ts'],straight:['9s','8h','7d','6c','5s'],'straight-flush':['9h','8h','7h','6h','5h'],'split-pot':['As','Kh']};
const s=buildCelebration(kind,cards[kind],()=>createCanvas(256,384));s.update(time);s.scene.updateMatrixWorld(true);
const encode=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64'),meshes=[];
s.scene.traverse(o=>{if(!o.isMesh)return;for(let p=o;p;p=p.parent)if(!p.visible)return;const g=o.geometry.clone().applyMatrix4(o.matrixWorld),m=o.material;
meshes.push({position:encode(g.attributes.position.array),normal:encode(g.attributes.normal.array),index:encode(g.index?Uint32Array.from(g.index.array):Uint32Array.from({length:g.attributes.position.count},(_,i)=>i)),uv:g.attributes.uv?encode(g.attributes.uv.array):null,color:m.color.toArray(),roughness:m.roughness??.5,metalness:m.metalness??0,opacity:1,texture:m.map?.image?.toDataURL().split(',')[1]||null});g.dispose();});
fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/poker-celebration-scene.json',JSON.stringify({kind,time,meshes,camera:{position:s.camera.position.toArray(),fov:s.camera.fov,target:[0,1.2,0]}}));s.dispose();console.log('Exported',kind,time,meshes.length,'actual animation meshes for native inspection');
