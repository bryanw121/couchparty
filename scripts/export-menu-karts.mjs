// Export articulated runtime meshes: retain wheel and driver pivots for animation.
import fs from 'node:fs';
import {build} from 'esbuild';
import * as THREE from 'three';
import {createCanvas} from '@napi-rs/canvas';
import {DRIVERS} from '../src/games/kart-roster.js';
import {createHash} from 'node:crypto';
globalThis.document={createElement:()=>createCanvas(128,128)};
// Node has no browser asset-loading phase. Intercept the same attachment point
// used by the real game and record its exact replacement/hide list. Blender
// imports the actual GLB, preserving its baked textures instead of exporting the
// temporary procedural driver which the browser later hides.
const attachments=[];
globalThis.__menuDriverGlb=(body,head,who,driverParts)=>{
 for(const part of driverParts)part.visible=false;head.visible=false;
 attachments.push({body,who,path:'public/models/drivers/'+who+'.glb'});
};
await build({stdin:{contents:"export {createKartMesh} from './web/kart/game/kartModel';export {configureDriverWheel} from './web/kart/game/driverGrip';",resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',outfile:'dist/menu-karts-export.mjs',plugins:[{name:'offline-driver-attachment',setup(b){
 b.onLoad({filter:/[\\/]glbModels\.ts$/},({path})=>{
  const original=fs.readFileSync(path,'utf8'),guard="if (typeof window === 'undefined' || !DRIVER_GLBS.has(who)) return;";
  if(!original.includes(guard))throw Error('Runtime driver attachment changed: update offline export');
  return {loader:'ts',contents:original.replace(guard,"if (!DRIVER_GLBS.has(who)) return; if (typeof window === 'undefined') { globalThis.__menuDriverGlb(body,head,who,driverParts); return; }")};
 });
}}]});
const {createKartMesh,configureDriverWheel}=await import('../dist/menu-karts-export.mjs');
const enc=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64');
const models=[];
for(const id of ['ace','tabby','lulu']){
 attachments.length=0;
 const d=DRIVERS.find(d=>d.id===id),h=createKartMesh({...d,number:1});
 configureDriverWheel(h.steeringWheel,h.driverHead.userData.gripColumn,h.driverHead.userData.gripHub,d.name.toLowerCase());h.rootGroup.updateMatrixWorld(true);
 if(attachments.length!==1)throw Error('Expected current GLB driver for '+d.name);
 const source=attachments[0],glb={path:source.path,sha256:createHash('sha256').update(fs.readFileSync(source.path)).digest('hex')};
 const groups={fl:h.frontLeftWheel,fr:h.frontRightWheel,rl:h.rearLeftWheel,rr:h.rearRightWheel,head:h.driverHead,steering:h.steeringWheel};
 const pivots=Object.fromEntries(Object.entries(groups).map(([key,o])=>[key,o.getWorldPosition(new THREE.Vector3()).toArray()]));
 const meshes=[];
 h.rootGroup.traverse(o=>{
  if(!o.isMesh||!o.visible)return;for(let p=o.parent;p;p=p.parent)if(!p.visible)return;
  let group='body';for(let p=o;p;p=p.parent){const found=Object.entries(groups).find(([,g])=>p===g);if(found){group=found[0];break;}}
  const geo=o.geometry.clone();geo.applyMatrix4(o.matrixWorld);const m=o.material;
  meshes.push({group,position:enc(geo.attributes.position.array),normal:enc(geo.attributes.normal.array),index:enc(geo.index?Uint32Array.from(geo.index.array):Uint32Array.from({length:geo.attributes.position.count},(_,i)=>i)),uv:geo.attributes.uv?enc(geo.attributes.uv.array):null,color:[m.color.r,m.color.g,m.color.b],roughness:m.roughness??.5,metalness:m.metalness??0,atlas:m.userData.heroAtlas||null});
 });models.push({name:d.name,pivots,meshes,driverGlb:glb,steeringAxis:new THREE.Vector3(0,0,1).applyQuaternion(h.steeringWheel.quaternion).toArray()});
}
fs.writeFileSync('dist/menu-karts.json',JSON.stringify(models));console.log('Exported articulated karts:',models.map(m=>m.name).join(', '));
console.log('Current driver GLBs:',models.map(m=>m.driverGlb));
