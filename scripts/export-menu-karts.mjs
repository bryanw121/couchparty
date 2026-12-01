// Export articulated runtime meshes: retain wheel and driver pivots for animation.
import fs from 'node:fs';
import {build} from 'esbuild';
import * as THREE from 'three';
import {createCanvas} from '@napi-rs/canvas';
import {DRIVERS} from '../src/games/kart-roster.js';
globalThis.document={createElement:()=>createCanvas(128,128)};
await build({stdin:{contents:"export {createKartMesh} from './web/kart/game/kartModel';",resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',outfile:'dist/menu-karts-export.mjs'});
const {createKartMesh}=await import('../dist/menu-karts-export.mjs');
const enc=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64');
const models=[];
for(const id of ['ace','tabby','lulu']){
 const d=DRIVERS.find(d=>d.id===id),h=createKartMesh({...d,number:1});h.rootGroup.updateMatrixWorld(true);
 const groups={fl:h.frontLeftWheel,fr:h.frontRightWheel,rl:h.rearLeftWheel,rr:h.rearRightWheel,head:h.driverHead};
 const pivots=Object.fromEntries(Object.entries(groups).map(([key,o])=>[key,o.getWorldPosition(new THREE.Vector3()).toArray()]));
 const meshes=[];
 h.rootGroup.traverse(o=>{
  if(!o.isMesh||!o.visible)return;for(let p=o.parent;p;p=p.parent)if(!p.visible)return;
  let group='body';for(let p=o;p;p=p.parent){const found=Object.entries(groups).find(([,g])=>p===g);if(found){group=found[0];break;}}
  const geo=o.geometry.clone();geo.applyMatrix4(o.matrixWorld);const m=o.material;
  meshes.push({group,position:enc(geo.attributes.position.array),normal:enc(geo.attributes.normal.array),index:enc(geo.index?Uint32Array.from(geo.index.array):Uint32Array.from({length:geo.attributes.position.count},(_,i)=>i)),uv:geo.attributes.uv?enc(geo.attributes.uv.array):null,color:[m.color.r,m.color.g,m.color.b],roughness:m.roughness??.5,metalness:m.metalness??0,atlas:m.userData.heroAtlas||null});
 });models.push({name:d.name,pivots,meshes});
}
fs.writeFileSync('dist/menu-karts.json',JSON.stringify(models));console.log('Exported articulated karts:',models.map(m=>m.name).join(', '));
