import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
execFileSync(process.execPath,['scripts/export-menu-karts.mjs'],{stdio:'pipe'});
const models=JSON.parse(fs.readFileSync('dist/menu-karts.json'));
assert.deepEqual(models.map(m=>m.name),['Mario','Luigi','Peach']);
const hash=b=>createHash('sha256').update(b).digest('hex');
const fits=JSON.parse(fs.readFileSync('web/kart/game/driver-grips.json'));
for(const model of models){
 const file='public/models/drivers/'+model.name.toLowerCase()+'.glb';
 assert.equal(model.driverGlb.path,file);
 assert.equal(model.driverGlb.sha256,hash(fs.readFileSync(file)));
 assert.deepEqual(model.pivots.steering,fits[model.name.toLowerCase()].wheel.center,'preview wheel has the same cockpit fit as the game');
 const data=fs.readFileSync(file),json=JSON.parse(data.subarray(20,20+data.readUInt32LE(12)).toString());
 assert.ok(json.skins?.length,'runtime driver has a weighted steering skeleton');
 for(const arm of Object.values(fits[model.name.toLowerCase()].arms))for(const name of arm.bones)assert.ok(json.nodes.some(n=>n.name===name));
 assert.ok(model.meshes.length,'kart geometry is retained');
 assert.ok(model.meshes.every(m=>m.group!=='head'),'hidden fallback head is excluded');
 for(const group of ['fl','fr','rl','rr'])assert.ok(model.meshes.some(m=>m.group===group),'wheel animation geometry retained');
}
console.log('PASS all three previews use current rigged game GLBs; fallback heads excluded and wheels retained');
