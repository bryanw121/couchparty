import assert from 'node:assert/strict';
import {build} from 'esbuild';
await build({stdin:{contents:"export {CouchEngine} from './web/kart/game/couchEngine';export {consumeItemEdges} from './web/kart/game/padEdges';",resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',packages:'external',outfile:'dist/kart-input-edges-test.mjs'});
const {CouchEngine,consumeItemEdges}=await import('../dist/kart-input-edges-test.mjs');
const race=Object.create(CouchEngine.prototype),human={pad:{steer:0,gas:false,brake:false,drift:false,item:false,aim:'front'},itemWas:false};race.humans=[{state:{config:{id:'p'}},human}];race.countdown=2;
race.setInput('p',{item:true,aim:'back',drift:true});race.setInput('p',{item:false,aim:'front',drift:false});assert.equal(human.pad.item,false);assert.ok(human.driftTap,'tap survives down/up before the next simulation frame');const effects=[];consumeItemEdges(human,(down,aim)=>effects.push([down,aim]));assert.deepEqual(effects,[[true,'back'],[false,'front']]);consumeItemEdges(human,(...args)=>effects.push(args));assert.equal(effects.length,2,'a consumed tap cannot repeat');
race.setInput('p',{item:true});consumeItemEdges(human,(down,aim)=>effects.push([down,aim]));consumeItemEdges(human,()=>{throw Error('held item cannot repeat press');});race.setInput('p',{item:false});consumeItemEdges(human,(down,aim)=>effects.push([down,aim]));assert.deepEqual(effects.map(e=>e[0]),[true,false,true,false]);
console.log('PASS actual engine input: rapid item press/release and drift taps survive one-frame batching; held items do not repeat');
