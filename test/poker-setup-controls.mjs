import assert from 'node:assert/strict';
import {handleSocket} from '../src/game.js';
import {OPTIONS} from '../src/games/poker.js';
import {page} from '../scripts/party-review-fixtures.mjs';
class Client{readyState=1;messages=[];listeners=new Map();constructor(){handleSocket(this);}addEventListener(t,fn){this.listeners.set(t,fn);}send(v){this.messages.push(JSON.parse(v));}input(m){this.listeners.get('message')({data:JSON.stringify(m)});}get state(){return this.messages.findLast(m=>m.t==='state');}close(){this.readyState=3;this.listeners.get('close')?.();}}
const tv=new Client();tv.input({t:'tv:hello'});const room=tv.state.s.code,host=new Client();host.input({t:'join',room,name:'Host'});
const guest=new Client();guest.input({t:'join',room,name:'Guest'});
const ui=page('tv');ui.sockets[0].send=text=>tv.input(JSON.parse(text));
const phone=page('play');phone.sockets[0].send=text=>host.input(JSON.parse(text));
try{
 tv.input({t:'tv:setting',key:'bots',value:4});assert.equal(tv.state.s.settings.poker.bots,0,'no setup changes in lobby');
 host.input({t:'start'});ui.w.reviewRender(tv.state.s);const d=ui.w.document;
 const bots=d.getElementById('pkSetup-bots');assert.equal(bots.options.length,11,'two joined leaves ten computer seats');bots.focus();bots.value='4';bots.dispatchEvent(new ui.w.Event('change',{bubbles:true}));assert.equal(tv.state.s.settings.poker.bots,4);assert.equal(host.state.s.settings.poker.bots,4,'TV settings synchronize with phone');ui.w.reviewRender(tv.state.s);assert.equal(d.getElementById('pkSetup-bots'),bots,'broadcast retains the native control and focus');assert.equal(d.activeElement,bots);assert.match(d.getElementById('pkSetupPlayers').textContent,/2 joined \+ 4 computer = 6/);
 bots.dispatchEvent(new ui.w.KeyboardEvent('keydown',{bubbles:true,keyCode:13}));assert.equal(tv.state.s.phase,'setup','Enter on a setting must not deal');
 const select=(key,value)=>{const el=d.getElementById('pkSetup-'+key);el.value=String(value);el.dispatchEvent(new ui.w.Event('change',{bubbles:true}));ui.w.reviewRender(tv.state.s);};
 select('buyIn',500);select('blinds','2/5');select('rebuys',false);assert.equal(d.getElementById('pkSetup-rebuyLimit').disabled,true);select('rebuys',true);select('rebuyLimit',3);
 for(const m of [{key:'bots',value:99},{key:'bots',value:'4'},{key:'__proto__',value:0},{key:'constructor',value:0}])tv.input({t:'tv:setting',...m});assert.equal(tv.state.s.settings.poker.bots,4,'malformed settings rejected');guest.input({t:'tv:setting',key:'bots',value:1});assert.equal(tv.state.s.settings.poker.bots,4,'guest cannot impersonate room TV');
 phone.w.render(host.state.s,host.state.you);phone.w.document.querySelector('[data-k="bots"][data-v="7"]').click();assert.equal(tv.state.s.settings.poker.bots,7,'phone host retains working count controls');ui.w.reviewRender(tv.state.s);assert.equal(d.getElementById('pkSetup-bots').value,'7');
 d.getElementById('pkSetupDeal').click();assert.equal(tv.state.s.phase,'game');assert.equal(tv.state.s.g.seats.length,9);assert.equal(tv.state.s.g.bots,7);assert.equal(tv.state.s.g.buyIn,500);assert.equal(tv.state.s.g.sb,2);assert.equal(tv.state.s.g.rebuyLimit,3);assert.ok(tv.state.s.g.seats.every(p=>p.name&&/^#[0-9a-f]{6}$/i.test(p.color)),'all expanded bot seats have valid identity');tv.input({t:'tv:setting',key:'buyIn',value:100});assert.equal(tv.state.s.settings.poker.buyIn,500,'cannot mutate a running hand');
 host.input({t:'quit'});host.input({t:'start'});host.input({t:'start'});ui.w.reviewRender(tv.state.s);d.getElementById('pkSetupBack').click();assert.equal(tv.state.s.phase,'lobby');
 assert.deepEqual(ui.errors,[]);assert.deepEqual(phone.errors,[]);
}finally{ui.close();phone.close();host.close();guest.close();tv.close();}
assert.deepEqual(OPTIONS.bots,Array.from({length:12},(_,i)=>i));
console.log('PASS real TV/phone setting events through authoritative room: player counts, native focus/Enter, all stakes, permissions/invalid inputs, nine-seat deal and back');
