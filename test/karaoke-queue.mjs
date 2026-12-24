import assert from 'node:assert/strict';
import {handleSocket} from '../src/game.js';
import {createSongs,useSongs,seconds,searchKey} from '../src/karaoke.js';
const tick=()=>new Promise(r=>setTimeout(r,5));
assert.equal(seconds('PT3M52S'),232);assert.equal(seconds('PT1H2S'),3602);assert.equal(seconds('nope'),0);
assert.equal(searchKey('  VALERIE  Karaoke '),'valerie');assert.equal(searchKey('a'),'');

// YouTube stand-in: counts searches, checks the key's place, and can run out.
const ids=['aaaaaaaaaa1','bbbbbbbbbb2','cccccccccc3'];let calls=[],out=false;
const youtube=async(url,options)=>{
  assert.ok(!url.includes('SECRET'),'the key stays out of URLs');assert.equal(options.headers['x-goog-api-key'],'SECRET');
  const u=new URL(url),path=u.pathname.split('/').pop();calls.push(path);
  if(out)return {ok:false,status:403,json:async()=>({error:{errors:[{reason:'quotaExceeded'}]}})};
  if(path==='search'){assert.equal(u.searchParams.get('videoEmbeddable'),'true');assert.match(u.searchParams.get('q'),/karaoke$/);return {ok:true,json:async()=>({items:ids.map(videoId=>({id:{videoId}}))})};}
  return {ok:true,json:async()=>({items:u.searchParams.get('id').split(',').map(id=>({id,status:{embeddable:id!==ids[2]},snippet:{title:'Song '+id,channelTitle:'Ch'},contentDetails:{duration:'PT3M'}}))})};
};
const rows=new Map(),sql=async(text,p)=>{if(text.startsWith('SELECT'))return rows.has(p[0])?[{songs:rows.get(p[0])}]:[];if(text.includes('INSERT'))rows.set(p[0],p[1]);return [];};
const service=()=>createSongs({key:'SECRET',fetch:youtube,sql});
const one=service(),both=await Promise.all([one.search('valerie'),one.search('valerie')]);
assert.deepEqual(both[0].map(s=>s.id),ids.slice(0,2),'videos that refuse embedding are left out');assert.equal(calls.filter(c=>c==='search').length,1,'simultaneous searches share one');
await service().search('valerie');assert.equal(calls.filter(c=>c==='search').length,1,'a new server copy reuses the saved search');
out=true;await assert.rejects(service().search('other'),/limit/);await assert.rejects(createSongs({}).search('other'),/off/);out=false;
assert.equal((await createSongs({key:'SECRET',fetch:youtube,sql:async()=>{throw new Error('db down');}}).search('valerie')).length,2,'search works without the database');

class Client{readyState=1;messages=[];listeners=new Map();constructor(){handleSocket(this);}addEventListener(t,f){this.listeners.set(t,f);}send(raw){this.messages.push(JSON.parse(raw));}input(m){this.listeners.get('message')({data:JSON.stringify(m)});}last(t){return this.messages.findLast(m=>m.t===t);}close(){this.readyState=3;this.listeners.get('close')?.();}}
useSongs(service());
const tv=new Client();tv.input({t:'tv:hello'});const room=tv.last('tv:room').code;assert.equal(tv.last('songs'),undefined,'other games never see a queue');
const [a,b]=['Ann','Bo'].map(name=>{const c=new Client();c.input({t:'join',room,name});return c;});
a.input({t:'song:search',q:'Valerie'});await tick();assert.equal(a.last('song:results').songs.length,2);assert.equal(b.last('song:results'),undefined);
a.input({t:'song:search',q:'thriller'});assert.equal(a.last('song:results').error,'wait');
a.input({t:'song:add',id:ids[0]});await tick();b.input({t:'song:add',id:ids[1]});await tick();a.input({t:'song:add',id:ids[1]});await tick();
let q=tv.last('songs');assert.equal(q.now.id,ids[0]);assert.deepEqual(q.next.map(s=>s.name),['Bo','Ann']);assert.equal(a.last('song:added').place,2);
a.input({t:'song:remove',entry:q.next[0].entry});assert.equal(tv.last('songs').next.length,2,'only your own songs can be removed');
b.input({t:'song:ended',turn:q.turn});assert.equal(tv.last('songs').turn,q.turn,'only the TV says a song ended');
tv.input({t:'song:ended',turn:q.turn});b.input({t:'song:skip',turn:q.turn});
assert.equal(tv.last('songs').now.name,'Bo','a late skip does not lose the next song');assert.equal(tv.last('songs').next.length,1);
a.input({t:'song:add',id:ids[2]});await tick();assert.equal(a.last('song:added').error,'blocked');
for(let i=0;i<6;i++){b.input({t:'song:add',id:ids[0]});await tick();}assert.equal(b.last('song:added').error,'full');
a.input({t:'song:add',id:'<script>'});a.input({t:'song:add',id:5});await tick();assert.equal(tv.last('songs').next.length,6);
const late=new Client();late.input({t:'join',room,name:'Cy'});assert.equal(late.last('songs').next.length,6,'a phone that joins later sees the queue');
const again=new Client();tv.close();again.input({t:'tv:hello',room});assert.equal(again.last('songs').now.name,'Bo','the queue survives a TV reload');
// Moving songs: by neighbour, so moves that cross never lose or repeat one.
const order=()=>again.last('songs').next.map(s=>s.entry),first=order();
a.input({t:'song:move',entry:first[3],before:first[0]});b.input({t:'song:move',entry:first[0],before:null});
assert.deepEqual(order(),[first[3],first[1],first[2],first[4],first[5],first[0]],'anyone can move any song, up or to the end');
for(const bad of [{entry:first[1],before:first[1]},{entry:999,before:null},{entry:first[1],before:999},{entry:first[1]},{entry:again.last('songs').now.entry,before:first[1]}])a.input({t:'song:move',...bad});
again.input({t:'song:move',entry:first[1],before:null});assert.deepEqual(order(),[first[3],first[1],first[2],first[4],first[5],first[0]]);
a.input({t:'song:move',entry:first[0],before:first[4]});a.input({t:'song:move',entry:first[3],before:first[4]});a.input({t:'song:move',entry:first[0],before:first[1]});assert.deepEqual(order(),first,'songs can be put back');
// Back: the TV decides between starting over and the song before; the song it leaves goes first in line.
const back=()=>again.last('songs');q=back();assert.equal(q.back,true);a.input({t:'song:back',turn:q.turn-1});assert.equal(again.last('song:back'),undefined,'a late Back does nothing');
a.input({t:'song:back',turn:q.turn});assert.ok(again.last('song:back'));assert.equal(back().turn,q.turn,'a phone cannot change songs by itself');
again.input({t:'song:back',turn:q.turn});assert.equal(back().now.name,'Ann');assert.equal(back().next[0].name,'Bo');assert.equal(back().next.length,7);assert.equal(back().back,false);
again.input({t:'song:back',turn:back().turn});assert.equal(back().now.name,'Ann','nothing before the first song');
while(back().now)a.input({t:'song:skip',turn:back().turn});assert.equal(back().back,true);a.input({t:'song:back',turn:back().turn});assert.ok(back().now,'the last song can be brought back after it is skipped');
for(const c of [a,b,late,again])c.close();
console.log('PASS karaoke queue: saved searches, private key, order, own-song removal, one skip per song');
