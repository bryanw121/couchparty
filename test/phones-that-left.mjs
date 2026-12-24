// The live host sometimes never reports a closed page, so the server has to notice by itself.
import assert from 'node:assert/strict';
import {mock} from 'node:test';
mock.timers.enable({apis:['setInterval','Date'],now:1e12});
const pass=ms=>{for(let t=0;t<ms;t+=1000)mock.timers.tick(1000);}; // small steps, so each ping sees its own time
const {handleSocket}=await import('../src/game.js');
class Client{readyState=1;alive=true;messages=[];listeners=new Map();constructor(){handleSocket(this);}addEventListener(t,f){this.listeners.set(t,f);}send(raw){const m=JSON.parse(raw);this.messages.push(m);if(m.t==='ping'&&this.alive&&this.answers!==false)this.input({t:'pong'});}input(m){this.listeners.get('message')({data:JSON.stringify(m)});}last(t){return this.messages.findLast(m=>m.t===t);}get state(){return this.last('state').s;}close(){this.closed=true;}}
const tv=new Client();tv.input({t:'tv:hello'});const room=tv.last('tv:room').code,old=new Client();old.answers=false;old.input({t:'tv:hello',room});
const join=(name,pid)=>{const c=new Client();c.input({t:'join',room,name,pid});return c;},names=()=>tv.state.players.map(p=>p.name+(p.isHost?'*':''));
const a=join('Ann'),b=join('Bo'),c=join('Cy');assert.deepEqual(names(),['Ann*','Bo','Cy']);
c.input({t:'bye'});assert.deepEqual(names(),['Ann*','Bo'],'a phone that says goodbye is gone at once');
pass(60000);assert.deepEqual(names(),['Ann*','Bo'],'phones that answer stay');
a.alive=false;pass(20000);assert.deepEqual(names(),['Ann*','Bo'],'one missed ping is fine');
pass(60000);assert.deepEqual(names(),['Bo*'],'a silent host makes way for the next player');assert.equal(a.closed,true);
b.input({t:'pick',game:'kart'});assert.equal(tv.state.selected,'kart');
const again=join('Ann',a.last('joined').pid);assert.deepEqual(names(),['Bo*','Ann']);
pass(100000);assert.ok(!old.closed,'screens that never answer pings, like older apps, are left alone');assert.ok(again.last('state'));
console.log('PASS phones that left');process.exit(0);
