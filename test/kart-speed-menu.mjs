import assert from 'node:assert/strict';
import {page,lobby,players,kartMenu} from '../scripts/party-review-fixtures.mjs';
import {SPEEDS} from '../src/games/kart.js';
import {SPEED_MULT} from '../src/games/kart-speeds.js';
assert.ok(SPEED_MULT['200cc']>SPEED_MULT.turbo,'200cc is a faster playable class');
assert.deepEqual(SPEEDS.map(s=>s.id),['chill','fast','turbo','200cc'],'saved races and physics IDs remain compatible');
assert.deepEqual(SPEEDS.map(s=>s.name),['50cc','100cc','150cc','200cc']);
for(const surface of ['tv','play']){
 const p=page(surface);try{
  const w=p.w,d=w.document,root=d.getElementById(surface==='tv'?'kmenu':'kMenuP');
  const render=(cursor=0,step='speed')=>{const state={...lobby,selected:'kart',phase:'game',g:{...kartMenu,step,cursor}};if(surface==='tv')w.reviewRender(state);else w.render(state,{...players[0],g:{racer:true,captain:true}});};
  render();const first=root.querySelector('video');assert.equal(first.playbackRate,.8);assert.equal(first._reviewPlaying,true);
  assert.equal(root.querySelectorAll('[data-preview-game]').length,4);for(const s of SPEEDS)assert.ok(root.textContent.includes(s.name));
  render();assert.equal(root.querySelector('video'),first,'state updates preserve the current film');assert.equal(first._reviewPlaying,true);
  for(const [i,rate] of [[1,1],[2,1.2],[3,1.45],[0,.8]]){
   render(i);const selected=root.querySelector('[data-preview-selected="true"]');assert.equal(selected.dataset.previewGame,SPEEDS[i].id);assert.ok(selected.classList.contains('sel'));
   const videos=[...root.querySelectorAll('video')];assert.equal(videos.filter(v=>v._reviewPlaying).length,1);assert.equal(selected.querySelector('video').playbackRate,rate);
  }
  const fast=root.querySelector('[data-preview-game="turbo"]');fast.dispatchEvent(new w.Event('pointerover',{bubbles:true}));assert.equal(fast.querySelector('video').playbackRate,1.2);assert.equal(fast.querySelector('video')._reviewPlaying,true);
  const playing=fast.querySelector('video');render(0,'driver');assert.equal(playing._reviewPlaying,false,'moving past speed selection stops its film');
  assert.deepEqual(p.errors,[]);
 }finally{p.close();}
}
const solo=page('kart-solo');try{
 const w=solo.w,d=w.document,select=d.getElementById('speed');
 assert.deepEqual([...select.options].map(o=>o.textContent),SPEEDS.map(s=>s.name));
 for(const [id,rate] of [['chill',.8],['fast',1],['turbo',1.2],['200cc',1.45]]){
  select.value=id;select.dispatchEvent(new w.Event('change'));const video=d.querySelector('#soloSpeedPreview video');assert.equal(video._reviewPlaying,true);assert.equal(video.playbackRate,rate);
 }
 d.getElementById('setup').hidden=true;await Promise.resolve();assert.equal(d.querySelector('#soloSpeedPreview video')._reviewPlaying,false,'solo start stops the preview');
 d.getElementById('setup').hidden=false;await Promise.resolve();assert.equal(d.querySelector('#soloSpeedPreview video')._reviewPlaying,true,'returning to setup resumes selected speed');
 assert.deepEqual(solo.errors,[]);
}finally{solo.close();}
console.log('PASS 50cc/100cc/150cc/200cc names and compatible IDs, faster 200cc, TV/phone/solo animation selection and lifecycle (DOM/media fixtures)');
