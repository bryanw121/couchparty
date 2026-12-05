import assert from 'node:assert/strict';
import {page,lobby,players} from '../scripts/party-review-fixtures.mjs';
for(const search of ['', '?test=1']){
 const p=page('play',search,w=>{
  for(const prop of ['localStorage','sessionStorage'])Object.defineProperty(w,prop,{configurable:true,get(){throw new w.DOMException('Storage blocked','SecurityError');}});
  Object.defineProperty(w.document,'cookie',{configurable:true,get(){return '';},set(){throw new w.DOMException('Cookies blocked','SecurityError');}});
  w.history.replaceState=()=>{throw new w.DOMException('History blocked','SecurityError');};
 });try{
  const w=p.w,d=w.document,sent=[];p.sockets[0].send=text=>sent.push(JSON.parse(text));d.getElementById('room').value='PLAY';d.getElementById('name').value='No cookies';d.getElementById('joinBtn').click();assert.equal(sent.at(-1).t,'join');assert.equal(sent.at(-1).pid,null);p.sockets[0].onmessage({data:JSON.stringify({t:'joined',pid:'p1',room:'PLAY'})});p.sockets[0].onmessage({data:JSON.stringify({t:'state',s:lobby,you:{...players[0],g:null}})});assert.ok(d.getElementById('lobby').classList.contains('on'));assert.equal(d.getElementById('joinBtn').disabled,false);assert.deepEqual(p.errors,[]);
 }finally{p.close();}
}
console.log('PASS Join form and lobby with cookies, localStorage and sessionStorage entirely blocked, including embedded mobile testing');
