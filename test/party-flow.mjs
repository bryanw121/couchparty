import assert from 'node:assert/strict';
import {handleSocket} from '../src/game.js';
import {route} from '../src/routes.js';
class Client{
  readyState=1;messages=[];listeners=new Map();
  constructor(){handleSocket(this);}
  addEventListener(type,fn){this.listeners.set(type,fn);}
  send(text){this.messages.push(JSON.parse(text));}
  input(message){this.listeners.get('message')({data:JSON.stringify(message)});}
  get state(){return this.messages.findLast(m=>m.t==='state');}
  close(){this.readyState=3;this.listeners.get('close')?.();}
}
const tv=new Client();tv.input({t:'tv:hello'});const room=tv.messages.find(m=>m.t==='tv:room').code;
const phones=Array.from({length:12},(_,i)=>{const p=new Client();p.input({t:'join',room,name:'Player '+(i+1)});return p;});
assert.equal(tv.state.s.players.length,12);assert.equal(phones[0].state.you.isHost,true);assert.equal(phones[1].state.you.isHost,false);
phones[1].input({t:'pick',game:'kart'});assert.equal(tv.state.s.selected,'poker','only the host chooses the game');
phones[0].input({t:'start'});await new Promise(resolve=>setTimeout(resolve,550));const poker=tv.state.s.g;
assert.equal(poker.seats.length,12);assert.ok(poker.seats.every(s=>s.cards===null),'TV must not receive private hole cards before showdown');
for(const phone of phones){assert.equal(phone.state.you.g.cards.length,2);assert.ok(phone.state.s.g.seats.every(s=>s.cards===null),'phones cannot see other players’ hole cards');}
const bought=poker.seats.reduce((sum,s)=>sum+s.bought,0),inPlay=poker.pot+poker.seats.reduce((sum,s)=>sum+s.chips+s.pending,0);assert.equal(inPlay,bought,'chips and pot balance');
phones[0].input({t:'quit'});assert.equal(tv.state.s.phase,'final');assert.equal(tv.state.s.results.reduce((sum,r)=>sum+r.score,0),0,'settled ledger sums to zero');
phones[0].input({t:'start'});assert.equal(tv.state.s.phase,'lobby');phones[0].input({t:'pick',game:'kart'});phones[0].input({t:'start'});assert.equal(tv.state.s.g.kind,'kart');assert.equal(tv.state.s.g.racers.length,4,'four controllers are seated; others watch');
const watcher=phones[8];assert.equal(watcher.state.you.g.racer,false);assert.equal(watcher.state.you.g.racing,false);
phones[0].input({t:'quit'});for(const phone of phones)phone.close();tv.close();
console.log('PASS real room lifecycle: 12-player joining, host permissions, private poker cards, chip accounting, final/rejoin, four kart seats and spectators');
const missing=await route(new URL('https://example.invalid/missing'),{});assert.equal(missing.status,404);assert.match(missing.headers['content-type'],/text\/html/);assert.ok(missing.body.includes('href="/play"'));assert.equal((await route(new URL('https://example.invalid/health'),{})).body,'ok');
