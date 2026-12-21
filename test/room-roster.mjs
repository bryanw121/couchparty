import assert from 'node:assert/strict';
import {page,lobby,players,kartMenu,poker,privatePoker} from '../scripts/party-review-fixtures.mjs';
for(const viewer of players){
 const fixture=page('play');try{
  const w=fixture.w,d=w.document,root=d.getElementById('roomRoster'),list=d.getElementById('rosterList'),panel=d.getElementById('rosterPanel'),toggle=d.getElementById('rosterToggle');
  assert.equal(root.hidden,true,'not shown before joining');w.render(lobby,viewer);assert.equal(root.hidden,false);assert.equal(panel.hidden,false);assert.equal(list.children.length,3);assert.match(d.getElementById('rosterCount').textContent,/3 online/);
  for(const row of list.children){const name=row.querySelector('.roster-name').textContent;assert.equal(row.querySelector('.roster-tags').textContent.includes('You'),name===viewer.name);assert.equal(row.querySelector('.roster-tags').textContent.includes('Host'),name==='Bryan');}
  const guest={id:'p4',name:'<img src=x>',color:'url(secret)',connected:true};w.render({...lobby,players:[...players,guest]},viewer);assert.equal(list.children.length,4);assert.equal(list.querySelector('img'),null,'names render as text');assert.equal(list.lastChild.querySelector('.roster-name').textContent,guest.name);
  w.render({...lobby,players:players.map(p=>({...p,connected:p.id!=='p2',isHost:p.id==='p3'}))},viewer);assert.match(list.children[1].textContent,/Disconnected/);assert.match(list.children[2].textContent,/Host/);assert.match(d.getElementById('rosterCount').textContent,/2 online/);
  w.render({...lobby,phase:'game',g:poker},{...viewer,g:privatePoker});assert.equal(root.classList.contains('roster-docked'),true,'Hold\'em keeps the roster off the bet buttons');assert.equal(root.classList.contains('roster-floating'),false);assert.equal(panel.hidden,true,'game starts with roster tucked away');
  let kartResets=0,volleyResets=0;w.clearKartFocus=()=>kartResets++;w.clearVolleyFocus=()=>volleyResets++;toggle.click();assert.equal(panel.hidden,false);assert.equal(kartResets,1);assert.equal(volleyResets,1);assert.equal(toggle.getAttribute('aria-expanded'),'true');
  const row=list.firstChild;w.render({...lobby,phase:'game',g:poker},{...viewer,g:privatePoker});assert.equal(list.firstChild,row,'unchanged game snapshots preserve roster DOM');assert.equal(panel.hidden,false,'state refresh preserves open panel');
  d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));assert.equal(panel.hidden,true);assert.equal(d.activeElement,toggle);toggle.click();d.body.click();assert.equal(panel.hidden,true);
  w.render({...lobby,phase:'game',g:kartMenu},{...viewer,g:{racer:true,captain:viewer.isHost}});toggle.click();assert.equal(panel.hidden,false,'accessible during Kario Mart menus');
  w.render({...lobby,phase:'game',g:{kind:'volley',phase:'rally',players:[],score:[0,0],target:7}},{...viewer,g:{playing:true,team:0}});assert.equal(root.hidden,false,'available above volleyball iframe');
  w.CPRoomRoster.reconnecting();assert.match(d.getElementById('rosterStatus').textContent,/out of date/);w.render(lobby,viewer);assert.equal(panel.hidden,false);assert.equal(root.classList.contains('roster-floating'),false);assert.equal(d.getElementById('rosterStatus').textContent,'Room PLAY');assert.equal(list.children.length,3);w.CPRoomRoster.hide();assert.equal(root.hidden,true);
  assert.deepEqual(fixture.errors,[]);
 }finally{fixture.close();}
}
console.log('PASS every phone sees joined players, host/self labels, join/disconnect/reconnect updates, escaped names, stable roster, gameplay access and held-input release (actual page DOM fixtures)');
