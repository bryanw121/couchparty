import assert from 'node:assert/strict';
import {page,lobby,players,kartMenu} from '../scripts/party-review-fixtures.mjs';
import {SPEEDS} from '../src/games/kart.js';
import {SPEED_MULT} from '../src/games/kart-speeds.js';
import {build} from 'esbuild';
import {assetType} from '../src/assets.js';
const settings=await build({entryPoints:['web/kart/game/soloSettings.ts'],bundle:true,platform:'node',format:'esm',write:false});
const {parseSoloSettings}=await import('data:text/javascript;base64,'+Buffer.from(settings.outputFiles[0].text).toString('base64'));
assert.equal(parseSoloSettings({speed:'200cc'}).speed,'turbo','previous 200cc save migrates to 150cc');
for(const cc of [50,100,150])assert.equal(assetType('public/menu-previews/kart-'+cc+'.mp4'),'video/mp4');
assert.equal(assetType('public/menu-previews/kart-200.mp4'),null);
assert.equal(SPEED_MULT['200cc'],undefined,'removed class has no physics multiplier');
assert.deepEqual(SPEEDS.map(s=>s.id),['chill','fast','turbo'],'saved races and physics IDs remain compatible');
assert.deepEqual(SPEEDS.map(s=>s.name),['50cc','100cc','150cc']);
for(const surface of ['tv','play']){
 const p=page(surface);try{
  const w=p.w,d=w.document,root=d.getElementById(surface==='tv'?'kmenu':'kMenuP');
  const render=(cursor=0,step='speed')=>{const state={...lobby,selected:'kart',phase:'game',g:{...kartMenu,step,cursor}};if(surface==='tv')w.reviewRender(state);else w.render(state,{...players[0],g:{racer:true,captain:true}});};
  render();const first=root.querySelector('video');assert.equal(first.playbackRate,1);assert.equal(first._reviewPlaying,true);
  assert.equal(root.querySelectorAll('[data-preview-game]').length,3);for(const s of SPEEDS)assert.ok(root.textContent.includes(s.name));
  render();assert.equal(root.querySelector('video'),first,'state updates preserve the current film');assert.equal(first._reviewPlaying,true);
  for(const [i,rate] of [[1,1],[2,1],[0,1]]){
   render(i);const selected=root.querySelector('[data-preview-selected="true"]');assert.equal(selected.dataset.previewGame,SPEEDS[i].id);assert.ok(selected.classList.contains('sel'));
   const videos=[...root.querySelectorAll('video')];assert.equal(videos.filter(v=>v._reviewPlaying).length,1);assert.equal(selected.querySelector('video').playbackRate,rate);assert.ok(selected.querySelector('video').dataset.previewSrc.includes('kart-'+[50,100,150][i]+'.mp4'));
  }
  const fast=root.querySelector('[data-preview-game="turbo"]');fast.dispatchEvent(new w.Event('pointerover',{bubbles:true}));assert.equal(fast.querySelector('video').playbackRate,1);assert.equal(fast.querySelector('video')._reviewPlaying,true);
  const playing=fast.querySelector('video');render(0,'driver');assert.equal(playing._reviewPlaying,false,'moving past speed selection stops its film');
  assert.deepEqual(p.errors,[]);
 }finally{p.close();}
}
const solo=page('kart-solo');try{
 const w=solo.w,d=w.document,select=d.getElementById('speed');
 assert.deepEqual([...select.options].map(o=>o.textContent),SPEEDS.map(s=>s.name));
 for(const [id,rate] of [['chill',1],['fast',1],['turbo',1]]){
  select.value=id;select.dispatchEvent(new w.Event('change'));const video=d.querySelector('#soloSpeedPreview video');assert.equal(video._reviewPlaying,true);assert.equal(video.playbackRate,rate);
 }
 d.getElementById('setup').hidden=true;await Promise.resolve();assert.equal(d.querySelector('#soloSpeedPreview video')._reviewPlaying,false,'solo start stops the preview');
 d.getElementById('setup').hidden=false;await Promise.resolve();assert.equal(d.querySelector('#soloSpeedPreview video')._reviewPlaying,true,'returning to setup resumes selected speed');
 assert.deepEqual(solo.errors,[]);
}finally{solo.close();}
console.log('PASS three classes with distinct movies and compatible IDs, TV/phone/solo animation selection and lifecycle (DOM/media fixtures)');
