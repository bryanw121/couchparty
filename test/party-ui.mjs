import assert from 'node:assert/strict';
import fs from 'node:fs';
import {page,lobby,players,poker,privatePoker,kartMenu,reviewScenes} from '../scripts/party-review-fixtures.mjs';
const phone=page('play');
try{
 const w=phone.w;
 w.render({...lobby,phase:'game',g:poker},{...players[0],g:privatePoker});
 assert.equal(w.document.querySelectorAll('#hole .pc').length,2);assert.equal(w.document.getElementById('pkControls').style.display,'flex');
 w.document.getElementById('hole').click();assert.ok([...w.document.querySelectorAll('#hole .pc')].every(card=>card.classList.contains('back')),'tap hides private cards');
 w.render({...lobby,phase:'game',g:{...kartMenu,phase:'race',raceId:'test'}},{...players[0],g:{racer:true,racing:true}});
 const labels=[...w.document.querySelectorAll('#kGrid .cp-key')].map(button=>button.textContent.replace(/\s+/g,''));assert.deepEqual(labels,['XDRIFT','YITEM','ADRIVE','BBRAKE']);
 assert.match(w.document.getElementById('kDriverLabel').textContent,/P1.*Luigi/);
 w.render({...lobby,phase:'game',g:poker},{...players[0],g:{...privatePoker,myTurn:false,folded:true}});assert.equal(w.document.getElementById('pkControls').style.display,'none','actions disappear when not your turn');
 const ids=[...w.document.querySelectorAll('[id]')].map(el=>el.id);assert.equal(new Set(ids).size,ids.length,'art definitions and controls have unique IDs');
 assert.deepEqual(phone.errors,[]);
}finally{phone.close();}
const scenes=reviewScenes();assert.equal(scenes.length,12);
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
for(const scene of scenes){assert.ok(!/\/\*PARTY_THEME_CSS\*\/|\/\*KART_CONTROLLER_CSS\*\/|<!--PARTY_LOUNGE-->/.test(scene.html));assert.ok(!/<script[\s>]/.test(scene.html),'review snapshots cannot connect or change live games');}
assert.ok(fs.readFileSync('public/party-theme.css','utf8').includes('prefers-reduced-motion'));
console.log('PASS real page rendering: joining/host/guest/poker, card hiding, turn controls, approved controller mapping, safe static snapshots and twelve review scenes');
