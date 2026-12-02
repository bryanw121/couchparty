import assert from 'node:assert/strict';
import {page,lobby,players} from '../scripts/party-review-fixtures.mjs';
for(const mode of ['old-safari','broken-roster','broken-lobby']){
 const p=page('play','',w=>{if(mode==='old-safari')w.Element.prototype.replaceChildren=undefined;});try{
  const w=p.w,d=w.document,socket=p.sockets[0];d.getElementById('room').value='PLAY';d.getElementById('name').value='Safari';d.getElementById('joinBtn').click();assert.equal(d.getElementById('joinBtn').textContent,'Joining…');assert.equal(d.getElementById('joinBtn').getAttribute('aria-busy'),'true');
  if(mode==='broken-roster')w.CPRoomRoster.update=()=>{throw Error('Optional roster unavailable');};
  socket.onmessage({data:JSON.stringify({t:'joined',pid:'p1',room:'PLAY'})});
  socket.onmessage({data:JSON.stringify({t:'state',s:mode==='broken-lobby'?{...lobby,games:null}:lobby,you:{...players[0],g:null}})});
  assert.equal(d.getElementById('joinBtn').disabled,false);assert.equal(d.getElementById('joinBtn').textContent,'Join game');assert.equal(d.getElementById('joinBtn').getAttribute('aria-busy'),'false');
  if(mode==='broken-lobby'){assert.ok(d.getElementById('join').classList.contains('on'));assert.match(d.getElementById('joinErr').textContent,/lobby could not open/);}else{assert.ok(d.getElementById('lobby').classList.contains('on'));if(mode==='old-safari')assert.equal(d.querySelectorAll('.roster-player').length,3);}
  assert.deepEqual(p.errors,[]);
 }finally{p.close();}
}
console.log('PASS older Safari roster rendering, optional widget failure isolation, explicit join progress and usable error/retry after lobby failure');
