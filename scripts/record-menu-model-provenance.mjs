// Run after the current-model render batch has completed, never while encoding.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const hash=b=>createHash('sha256').update(b).digest('hex');
const models=JSON.parse(fs.readFileSync('dist/menu-karts.json'));
const drivers=Object.fromEntries(models.map(m=>[m.driverGlb.path,m.driverGlb.sha256]));
const inputs=Object.fromEntries(['web/kart/game/driverGrip.ts','web/kart/game/driver-grips.json'].map(file=>[file,hash(fs.readFileSync(file))]));
const outputs={};
for(const cc of ['home']){ // kart-50/100/150 are recorded gameplay now (scripts/speed-films)
 const log=fs.readFileSync('dist/current-model-'+cc+'-render.log','utf8');
 assert.ok(log.includes('Rendered class '+cc+' frames '+(cc==='home'?192:96)),'render completed: '+cc);
 assert.ok(log.includes('PASS swept kart separation'));
 for(const [file,digest] of Object.entries(drivers)){
  assert.equal(hash(fs.readFileSync(file)),digest,'source still matches exported GLB');
  assert.ok(log.includes(file+' '+digest),'GLB was actually imported: '+cc+' '+file);
 }
 const file='public/menu-previews/kart'+(cc==='home'?'':'-'+cc)+'.mp4';
 const bytes=fs.readFileSync(file);assert.ok(bytes.includes(Buffer.from('moov')));
 outputs[file]=hash(bytes);
}
const cover='public/kart-cover.jpg';
assert.ok(fs.readFileSync('dist/current-model-cover.log','utf8').includes('RENDERED actual kart models:'));
outputs[cover]=hash(fs.readFileSync(cover));
const {gameplay}=JSON.parse(fs.readFileSync('public/menu-previews/model-provenance.json'));
fs.writeFileSync('public/menu-previews/model-provenance.json',JSON.stringify({drivers,inputs,outputs,gameplay},null,2)+'\n');
console.log('Recorded current driver models for the home movie and the cover');
