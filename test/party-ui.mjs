import assert from 'node:assert/strict';
import fs from 'node:fs';
import {page,lobby,players,poker,privatePoker,kartMenu,reviewScenes} from '../scripts/party-review-fixtures.mjs';
const phone=page('play');
try{
 const w=phone.w;
 w.render({...lobby,phase:'game',g:poker},{...players[0],g:privatePoker});
 assert.equal(w.document.querySelectorAll('#hole .pc').length,2);assert.equal(w.document.getElementById('pkControls').style.display,'flex');
 assert.match(w.document.getElementById('meInfo').textContent,/Seat 1/);
 w.document.getElementById('hole').click();assert.ok([...w.document.querySelectorAll('#hole .pc')].every(card=>card.classList.contains('back')),'tap hides private cards');
 w.render({...lobby,phase:'game',g:{...kartMenu,phase:'race',raceId:'test'}},{...players[0],g:{racer:true,racing:true}});
 const labels=[...w.document.querySelectorAll('#kGrid .cp-key')].map(button=>button.textContent.replace(/\s+/g,''));assert.deepEqual(labels,['XDRIFTholdwhileturning','YITEMdrivethroughabox','ADRIVE','BBRAKEholdtoreverse']);
 assert.match(w.document.getElementById('kDriverLabel').textContent,/P1.*Luigi/);
 w.render({...lobby,phase:'game',g:poker},{...players[0],g:{...privatePoker,myTurn:false,folded:true}});assert.equal(w.document.getElementById('pkControls').style.display,'none','actions disappear when not your turn');
 const ids=[...w.document.querySelectorAll('[id]')].map(el=>el.id);assert.equal(new Set(ids).size,ids.length,'art definitions and controls have unique IDs');
 assert.deepEqual(phone.errors,[]);
}finally{phone.close();}
const setupPhone=page('play');try{
 setupPhone.w.render(lobby,{...players[0],g:null});assert.equal(setupPhone.w.document.getElementById('tableOpts').hidden,true);assert.equal(setupPhone.w.document.getElementById('startBtn').textContent,"Start Texas Hold'em");
 assert.ok(setupPhone.w.document.querySelector('[data-g="kart"] img').src.startsWith('data:image/jpeg;base64,'),'picker uses the actual 3D cover');
 setupPhone.w.render({...lobby,phase:'setup'},{...players[0],g:null});assert.equal(setupPhone.w.document.getElementById('tableOpts').hidden,false);assert.equal(setupPhone.w.document.getElementById('gameOpts').hidden,true);assert.equal(setupPhone.w.document.getElementById('startBtn').textContent,'Deal the first hand');assert.equal(setupPhone.w.document.querySelectorAll('#tableOpts [data-k]').length,8);
}finally{setupPhone.close();}
const kartPhone=page('play');try{
 const w=kartPhone.w;
 w.render({...lobby,selected:'kart'},{...players[0],g:null});
 assert.equal(w.document.querySelectorAll('#lobby [data-steer],#lobby [data-gas]').length,0,'game picker contains no kart settings');
 assert.equal(w.document.getElementById('startBtn').textContent,'Start Kario Mart');
 const menu={...kartMenu,step:'driver'};
 w.render({...lobby,selected:'kart',phase:'game',g:menu},{...players[0],g:{racer:true,captain:true,racing:false}});
 assert.equal(w.document.querySelectorAll('#kMenuP [data-steer]').length,2);
 assert.equal(w.document.querySelectorAll('#kMenuP [data-gas]').length,2);
 w.document.querySelector('#kMenuP [data-gas="off"]').click();
 assert.equal(w.localStorage.getItem('cp_autogas'),'off');assert.equal(w.document.querySelector('#kMenuP [data-gas="off"]').getAttribute('aria-pressed'),'true');
 w.document.querySelector('#kMenuP [data-gas="on"]').click();assert.equal(w.localStorage.getItem('cp_autogas'),'on');
 w.document.querySelector('#kMenuP [data-steer="tilt"]').click();await Promise.resolve();
 assert.equal(w.document.querySelector('#kMenuP [data-steer="tilt"]').getAttribute('aria-pressed'),'true');
 w.document.querySelector('#kMenuP [data-steer="stick"]').click();
 assert.equal(w.localStorage.getItem('cp_steer'),'stick');
 assert.deepEqual(kartPhone.errors,[]);
}finally{kartPhone.close();}
const table=page('tv');try{
 for(let count=2;count<=12;count++){
  const seats=Array.from({length:count},(_,i)=>({...poker.seats[i%3],pid:'seat'+i,name:'Player '+i,bet:i*5,turn:i===0,dealer:i===1}));table.w.reviewRender({...lobby,phase:'game',g:{...poker,seats}});
  const nodes=[...table.w.document.querySelectorAll('#pkSeats .seat')];assert.equal(nodes.length,count);assert.equal(new Set(nodes.map(n=>n.style.left+','+n.style.top)).size,count);
  assert.equal(table.w.document.querySelectorAll('#pkBets .table-bet').length,count-1);assert.ok(nodes.every(n=>n.closest('.poker-arena')));
 }
}finally{table.close();}
const scenes=reviewScenes();assert.equal(scenes.length,15);
for(const surface of ['play','tv','kart-solo','kart-art-review']){
 const source=fs.readFileSync('public/'+surface+'.html','utf8');
 assert.equal((source.match(/<\/html>/g)||[]).length,1,surface+' has one document');
}
const solo=page('kart-solo');try{
 assert.equal(solo.w.document.querySelectorAll('#pad').length,1);
 assert.equal(solo.w.document.querySelectorAll('#pad .cp-key').length,4);
 const ids=[...solo.w.document.querySelectorAll('[id]')].map(node=>node.id);
 assert.equal(new Set(ids).size,ids.length,'solo controls and setup have unique IDs');
 assert.ok(solo.w.document.querySelector('style').textContent.includes('.round-controller{'));
}finally{solo.close();}
for(const scene of scenes){assert.ok(!/\/\*PARTY_THEME_CSS\*\/|\/\*KART_CONTROLLER_CSS\*\/|<!--PARTY_LOUNGE-->|__KART_COVER_ART__/.test(scene.html));assert.ok(!/<script[\s>]/.test(scene.html),'review snapshots cannot connect or change live games');}
assert.ok(fs.readFileSync('public/party-theme.css','utf8').includes('prefers-reduced-motion'));
console.log('PASS real page rendering: post-selection poker setup, 2–12 stable table seats and bets, private cards, approved controller, unique IDs and safe review scenes');
