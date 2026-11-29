import assert from 'node:assert/strict';
import fs from 'node:fs';
import {loadImage} from '@napi-rs/canvas';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Vector3} from 'three';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import {createAthlete,animateAthlete} from '../web/volley-skinned-athlete.js';
import {sampleShowcase,MOVES} from '../web/volley-showcase.js';
import {assetType} from '../src/assets.js';

globalThis.self??=globalThis;
globalThis.createImageBitmap??=async blob=>loadImage(Buffer.from(await blob.arrayBuffer()));
for(const gender of ['male','female']){
 const bytes=fs.readFileSync(`art-source/volley-anime/exports/anime-athlete-${gender}.glb`);
 assert.ok(bytes.length<8_000_000,'opt-in athletes need game-sized embedded maps');
 assert.deepEqual(fs.readFileSync(`public/volley-assets/anime-athlete-${gender}.glb`),bytes,'local game preview loads the final Blender export');
 assert.equal(assetType(`public/volley-assets/anime-athlete-${gender}.glb`),'model/gltf-binary');
 const parsed=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
 const model=parsed.scene,copy=clone(model),skins=[],bones=[];let morphs=0,triangles=0;
 model.traverse(o=>{if(o.isBone)bones.push(o);if(o.isSkinnedMesh)skins.push(o);if(o.isMesh){triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;morphs+=Object.keys(o.morphTargetDictionary??{}).length;}});
 assert.ok(skins.length>=4,'body, face, hair and separate uniforms must be skinned');
 assert.ok(skins.length<=24,'shoe laces and trims must be batched for four-player rendering');
 assert.ok(morphs>0,'keep imported facial expression targets');
 assert.ok(triangles>10000,'authored source meshes must be included');
 const upper=bones.find(b=>b.name==='J_Bip_R_UpperArm');assert.ok(upper);
 assert.notEqual(copy.getObjectByName(upper.name),upper,'cloned players have independent bones');
 const original=upper.quaternion.clone();
 for(let frame=0;frame<12;frame++){
  upper.quaternion.copy(original);upper.rotateZ(Math.sin(frame/11*Math.PI)*.9);
  model.updateMatrixWorld(true);
  for(const skin of skins){
   skin.skeleton.update();const positions=skin.geometry.attributes.position;
   for(let i=0;i<positions.count;i+=Math.max(1,Math.floor(positions.count/64))){
    const p=skin.applyBoneTransform(i,new Vector3().fromBufferAttribute(positions,i));
    assert.ok(p.toArray().every(Number.isFinite),'deformed mesh coordinates stay finite');
    assert.ok(p.length()<4,'skinned vertices stay within character-scale bounds');
   }
  }
 }
 const templates=[model,model],view=createAthlete(sampleShowcase(.8).players[0],0,templates);
 assert.equal(view.anime,true,'VRoid rigs are detected for the anime preview');
 assert.ok(view.faces.length>0,'semantic expression names survive the Blender export');
 assert.ok(view.arms.every(a=>a.handBasisInverse),'source hand axes must be calibrated');
 assert.ok(view.skins.every(s=>s.material.isMeshToonMaterial),'anime preview uses actual toon materials');
 for(let move=0;move<MOVES.length;move++)for(let f=0;f<30;f++){
  const state=sampleShowcase(move*2.6+f/20),before=JSON.stringify(state);
  animateAthlete(view,state.players[0],state,state.time,1/20);
  view.root.traverse(o=>assert.ok(o.matrixWorld.elements.every(Number.isFinite),'retargeted action bone transforms stay finite'));
  for(const skin of view.skins){const p=skin.applyBoneTransform(0,new Vector3().fromBufferAttribute(skin.geometry.attributes.position,0));assert.ok(p.toArray().every(Number.isFinite));}
  assert.equal(JSON.stringify(state),before,'new model animation cannot alter match physics');
 }
 const celebration=sampleShowcase(5*2.6+.8);animateAthlete(view,celebration.players[0],celebration,celebration.time,1/20);
 assert.ok(view.faces.some(f=>f.morphTargetInfluences[f.morphTargetDictionary.cp_joy]>0),'point celebrations actually animate the retained face shapes');
 const source=fs.readFileSync(`art-source/volley-anime/vendor/${gender}/HairSample_${gender==='male'?'Male':'Female'}.vrm`);
 const doc=JSON.parse(source.subarray(20,20+source.readUInt32LE(12)));
 assert.equal(doc.extensions.VRM.meta.licenseName,'CC0');
 console.log(`PASS ${gender}: ${skins.length} skinned parts, ${bones.length} bones, ${triangles} triangles, ${morphs} expression targets; GLB decode, independent clones, bounded deformed vertices, calibrated hands and six retargeted actions`);
}
