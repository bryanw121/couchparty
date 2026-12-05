import assert from 'node:assert/strict';
import * as THREE from 'three';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {loadDriver,wheelFor,DriverGrip} from '../scripts/driver-grip-fixture.mjs';
function images(bytes){const length=bytes.readUInt32LE(12),json=JSON.parse(bytes.subarray(20,20+length).toString()),bin=bytes.subarray(28+length);return json.images.map(image=>{const view=json.bufferViews[image.bufferView];return createHash('sha256').update(bin.subarray(view.byteOffset,view.byteOffset+view.byteLength)).digest('hex');}).sort();}
for(const who of ['mario','luigi','peach']){
 const file='public/models/drivers/'+who+'.glb',original=execFileSync('git',['show','51941dd09e5befe6549600deb1987c20f4781937:'+file],{maxBuffer:10000000});
 assert.deepEqual(images(fs.readFileSync(file)),images(original),'existing painted texture images remain byte-for-byte intact');
 const source=await loadDriver(who),model=clone(source),other=clone(source),{body,wheel}=wheelFor(who);
 const kart=new THREE.Group();kart.add(body);body.add(model);const grip=new DriverGrip(model,wheel,who);let maximum=0;
 // Peach's rear sleeve puffs reach y=1.014; include the lower face forward of
 // them, and the entire head above y=1.02, without classifying sleeves as face.
 let headVertices=0;model.traverse(mesh=>{if(!mesh.isSkinnedMesh)return;const p=mesh.geometry.attributes.position,indices=mesh.geometry.attributes.skinIndex,weights=mesh.geometry.attributes.skinWeight;for(let i=0;i<p.count;i++)if(p.getY(i)>1.02||(p.getY(i)>1.0&&p.getZ(i)>-.2)){headVertices++;for(let j=0;j<4;j++)if(weights.getComponent(i,j)>.00001)assert.equal(mesh.skeleton.bones[indices.getComponent(i,j)].name,'GripRoot','head/face geometry stays outside the arm deformation');}});assert.ok(headVertices>100);
 for(const scale of [1,.55])for(const bounce of [0,.02])for(const roll of [-.04,0,.04])for(const pitch of [-.04,0,.04])for(const turn of [-.65,-.4,0,.4,.65]){
  kart.position.set(14,3,-9);kart.rotation.set(.1,1.4,-.1);kart.scale.setScalar(scale);body.rotation.set(.08,0,.12);
  model.rotation.set(pitch,0,roll);model.position.y=bounce;wheel.rotation.z=turn;maximum=Math.max(maximum,grip.update()/scale);
 }
 assert.ok(maximum<.002,who+' glove grip error '+maximum);
 assert.notEqual(model.getObjectByName('GripUpperL'),other.getObjectByName('GripUpperL'),'players have independent bones');
 assert.deepEqual(other.getObjectByName('GripUpperL').quaternion.toArray(),source.getObjectByName('GripUpperL').quaternion.toArray(),'another player stays in its own pose');
 for(let frame=0;frame<1000;frame++){wheel.rotation.z=Math.sin(frame*.07)*.65;assert.ok(grip.update()<.003,'no accumulating grip drift');}
 console.log('PASS',who,'grip under turns/body lean/world transforms/shrink; maximum error',maximum.toFixed(6));
}
