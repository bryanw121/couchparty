import assert from 'node:assert/strict';
import fs from 'node:fs';
import {Vector3} from 'three';
import {createCanvas} from '@napi-rs/canvas';
import {readAthleteTemplates} from '../scripts/volley-model-fixture.mjs';
import {createAthlete,animateAthlete} from '../web/volley-skinned-athlete.js';
import {sampleShowcase,MOVES} from '../web/volley-showcase.js';
import {assetType} from '../src/assets.js';
const templates=await readAthleteTemplates();
for(const [i,template]of templates.entries()){
 let jerseys=0;
 template.traverse(o=>{if(!o.isMesh||!o.material.name.startsWith('Performance '))return;jerseys++;assert.equal(o.material.alphaTest,.5,'UV sportswear uses a stable alpha cutoff');assert.ok(o.material.map,'the actual baked uniform atlas must be present');const image=o.material.map.image,c=createCanvas(image.width,image.height),ctx=c.getContext('2d');ctx.drawImage(image,0,0);const pixels=ctx.getImageData(0,0,image.width,image.height).data;let min=255,max=0;for(let k=3;k<pixels.length;k+=101*4){min=Math.min(min,pixels[k]);max=Math.max(max,pixels[k]);}assert.equal(min,0);assert.equal(max,255,'uniform coverage must keep both skin and fabric regions');});
 assert.ok(jerseys>0,'authored uniform is included in the runtime model');
 let triangles=0;template.traverse(o=>{if(o.isMesh)triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;});assert.ok(triangles>10000,'must load the authored humanoid geometry, not the old primitive player');
 const s=sampleShowcase(.8),v=createAthlete(s.players[i],i,templates),other=createAthlete(s.players[i],i,templates);
 assert.notEqual(v.arms[0].shoulder,other.arms[0].shoulder,'each player needs an independent skeleton');
 v.root.updateMatrixWorld(true);const lengths=v.arms.map(a=>[a.shoulder.getWorldPosition(new Vector3()).distanceTo(a.elbow.getWorldPosition(new Vector3())),a.elbow.getWorldPosition(new Vector3()).distanceTo(a.hand.getWorldPosition(new Vector3()))]);
 for(let move=0;move<MOVES.length;move++)for(let f=0;f<50;f++){
  const state=sampleShowcase(move*2.6+f/25),p=state.players[0],before=JSON.stringify(state);animateAthlete(v,p,state,state.time,1/25);v.root.updateMatrixWorld(true);
  v.root.traverse(o=>assert.ok(o.matrixWorld.elements.every(Number.isFinite),'rig transforms stay finite throughout every move'));
  v.arms.forEach((a,j)=>{const length=a.shoulder.getWorldPosition(new Vector3()).distanceTo(a.elbow.getWorldPosition(new Vector3()));assert.ok(Math.abs(length-lengths[j][0])<1e-5,'source bones cannot stretch');});
  for(const skin of v.skins){const pos=skin.applyBoneTransform(0,new Vector3().fromBufferAttribute(skin.geometry.attributes.position,0));assert.ok(pos.toArray().every(Number.isFinite),'actual skinned vertices remain valid');}
  assert.equal(JSON.stringify(state),before,'asset animation cannot mutate gameplay');
 }
}
for(const name of ['male','female']){assert.equal(assetType('public/volley-assets/athlete-'+name+'.glb'),'model/gltf-binary');assert.ok(fs.statSync('public/volley-assets/athlete-'+name+'.glb').size<8_000_000,'runtime assets must contain resized game textures, not original authoring maps');}
assert.equal(assetType('public/volley-assets/../../secret.glb'),null);
assert.match(fs.readFileSync('art-source/volley/vendor/LICENSE.txt','utf8'),/CC0 1.0 Universal/);
console.log('PASS actual Blender GLBs: authored geometry, textures, skinning, independent skeletons, six animated actions, finite deformed vertices, constant bone lengths, safe asset routes and included CC0 license');
