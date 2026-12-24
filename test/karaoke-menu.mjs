import assert from 'node:assert/strict';
import {handleSocket} from '../src/game.js';
import {useSongs} from '../src/karaoke.js';
useSongs({saved:()=>null,search:async()=>[],song:async id=>({id,title:'Song '+id,channel:'Ch',seconds:180})});
const tick=()=>new Promise(r=>setTimeout(r,5));
class Client{readyState=1;messages=[];listeners=new Map();constructor(){handleSocket(this);}addEventListener(t,f){this.listeners.set(t,f);}send(raw){this.messages.push(JSON.parse(raw));}input(m){this.listeners.get('message')({data:JSON.stringify(m)});}last(t){return this.messages.findLast(m=>m.t===t);}get state(){return this.last('state').s;}close(){this.readyState=3;this.listeners.get('close')?.();}}
const tv=new Client();tv.input({t:'tv:hello'});const room=tv.last('tv:room').code;
const join=name=>{const c=new Client();c.input({t:'join',room,name});return c;},a=join('Ann'),b=join('Bo');
assert.deepEqual(tv.state.games.map(g=>g.id),['poker','kart','volley','coop','karaoke']);
b.input({t:'pick',game:'karaoke'});assert.equal(tv.state.selected,'poker','only the host picks');
a.input({t:'pick',game:'karaoke'});a.input({t:'start'});
assert.equal(tv.state.phase,'game','karaoke starts right away, with no setup screen');assert.equal(b.state.g.kind,'karaoke');
tv.input({t:'song:hello',queue:{now:null,next:[],turn:0}});b.input({t:'song:add',id:'aaaaaaaaaa1'});await tick();a.input({t:'song:add',id:'bbbbbbbbbb2'});await tick();
assert.equal(tv.last('songs').now.name,'Bo','songs carry the names people joined with');
b.input({t:'game:pause',paused:true});assert.equal(tv.state.paused,false,'the games\' pause screen stays away');
b.input({t:'mic:signal',session:'abcdefgh',kind:'offer',data:{type:'offer',sdp:'x'}});assert.equal(tv.last('mic:signal').p,b.last('joined').pid);
const late=join('Cy');assert.equal(late.state.g.kind,'karaoke','a late guest lands in karaoke');assert.equal(late.last('songs').next.length,1);
b.input({t:'quit'});assert.equal(tv.state.phase,'game','only the host ends it for everyone');
a.input({t:'quit'});assert.equal(tv.state.phase,'lobby');assert.equal(tv.state.g,null);
late.close();assert.equal(tv.state.players.length,2,'someone who leaves in the menu is gone from the list');
a.input({t:'pick',game:'volley'});a.input({t:'start'});assert.equal(tv.state.phase,'setup');a.input({t:'menu'});
a.input({t:'pick',game:'karaoke'});a.input({t:'start'});tv.input({t:'song:hello',queue:{now:null,next:[],turn:0}});assert.equal(tv.last('songs').now.name,'Bo','the queue is still there after a break');
// The Roku app can't sing: it offers OK to leave, which it sends as "menu".
tv.input({t:'tv:key',k:'menu'});assert.equal(tv.state.phase,'lobby');
for(const c of [a,b,tv])c.close();
console.log('PASS karaoke in the game menu');
