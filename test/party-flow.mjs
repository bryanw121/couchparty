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
phones[0].input({t:'set',game:'poker',key:'buyIn',value:500});assert.equal(tv.state.s.settings.poker.buyIn,200,'poker settings wait until table setup');
phones[0].input({t:'start'});assert.equal(tv.state.s.phase,'setup');assert.equal(tv.state.s.g,null,'starting poker opens setup without dealing');
phones[1].input({t:'set',game:'poker',key:'buyIn',value:500});phones[1].input({t:'start'});assert.equal(tv.state.s.phase,'setup');assert.equal(tv.state.s.settings.poker.buyIn,200,'only host can configure or deal');
phones[0].input({t:'set',game:'poker',key:'buyIn',value:500});phones[0].input({t:'set',game:'poker',key:'blinds',value:'2/5'});phones[0].input({t:'set',game:'poker',key:'rebuys',value:false});
phones[0].input({t:'set',game:'poker',key:'buyIn',value:-1});assert.equal(tv.state.s.settings.poker.buyIn,500,'invalid settings rejected');
phones[0].input({t:'menu'});assert.equal(tv.state.s.phase,'lobby');phones[0].input({t:'start'});assert.equal(tv.state.s.phase,'setup');assert.equal(tv.state.s.settings.poker.buyIn,500,'back preserves table choices');
phones[0].input({t:'start',game:'kart'});assert.equal(tv.state.s.phase,'setup','duplicate start cannot accidentally deal');
phones[0].input({t:'deal',game:'kart'});await new Promise(resolve=>setTimeout(resolve,550));const poker=tv.state.s.g;
assert.equal(poker.kind,'poker','setup cannot be used to switch games');assert.equal(poker.buyIn,500);assert.equal(poker.sb,2);assert.equal(poker.bb,5);assert.equal(poker.rebuys,false);
assert.equal(poker.seats.length,12);assert.ok(poker.seats.every(s=>s.cards===null),'TV must not receive private hole cards before showdown');
for(const phone of phones){assert.equal(phone.state.you.g.cards.length,2);assert.ok(phone.state.s.g.seats.every(s=>s.cards===null),'phones cannot see other players’ hole cards');}
const bought=poker.seats.reduce((sum,s)=>sum+s.bought,0),inPlay=poker.pot+poker.seats.reduce((sum,s)=>sum+s.chips+s.pending,0);assert.equal(inPlay,bought,'chips and pot balance');
phones[0].input({t:'quit'});assert.equal(tv.state.s.phase,'final');assert.equal(tv.state.s.results.reduce((sum,r)=>sum+r.score,0),0,'settled ledger sums to zero');
phones[0].input({t:'start'});assert.equal(tv.state.s.phase,'lobby');phones[0].input({t:'pick',game:'kart'});phones[0].input({t:'start'});assert.equal(tv.state.s.g.kind,'kart');assert.equal(tv.state.s.g.racers.length,4,'four controllers are seated; others watch');
const watcher=phones[8];assert.equal(watcher.state.you.g.racer,false);assert.equal(watcher.state.you.g.racing,false);
phones[0].input({t:'quit'});for(const phone of phones)phone.close();tv.close();
const setupTv=new Client();setupTv.input({t:'tv:hello'});const setupRoom=setupTv.messages.find(m=>m.t==='tv:room').code;
const host=new Client();host.input({t:'join',room:setupRoom,name:'Host'});host.input({t:'start'});assert.equal(setupTv.state.s.phase,'setup','a host can configure before friends join');
host.input({t:'deal'});assert.equal(setupTv.state.s.phase,'setup');assert.equal(setupTv.state.s.g,null,'cannot deal with fewer than two connected players');
const nextHost=new Client();nextHost.input({t:'join',room:setupRoom,name:'Next'});host.close();assert.equal(nextHost.state.you.isHost,true);nextHost.input({t:'set',game:'poker',key:'buyIn',value:100});assert.equal(setupTv.state.s.settings.poker.buyIn,100,'new host can finish setup');
setupTv.input({t:'tv:key',k:'back'});assert.equal(setupTv.state.s.phase,'lobby');setupTv.input({t:'tv:key',k:'ok'});assert.equal(setupTv.state.s.phase,'setup');
const friend=new Client();friend.input({t:'join',room:setupRoom,name:'Friend'});setupTv.input({t:'tv:key',k:'ok'});assert.equal(setupTv.state.s.phase,'game','TV remote can confirm the configured table');
nextHost.input({t:'quit'});nextHost.close();friend.close();setupTv.close();
console.log('PASS real room lifecycle: 12-player joining, host permissions, private poker cards, chip accounting, final/rejoin, four kart seats and spectators');
const missing=await route(new URL('https://example.invalid/missing'),{});assert.equal(missing.status,404);assert.match(missing.headers['content-type'],/text\/html/);assert.ok(missing.body.includes('href="/play"'));assert.equal((await route(new URL('https://example.invalid/health'),{})).body,'ok');
