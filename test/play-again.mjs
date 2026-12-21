// Play again restarts the same game with the same settings from the results, for the host phone and the TV remote.
import assert from 'node:assert/strict';
import {handleSocket} from '../src/game.js';
class Client{
  readyState=1;messages=[];listeners=new Map();
  constructor(){handleSocket(this);}
  addEventListener(type,fn){this.listeners.set(type,fn);}
  send(text){this.messages.push(JSON.parse(text));}
  input(message){this.listeners.get('message')({data:JSON.stringify(message)});}
  get state(){return this.messages.findLast(m=>m.t==='state');}
  close(){this.readyState=3;this.listeners.get('close')?.();}
}
const party=(...names)=>{
  const tv=new Client();tv.input({t:'tv:hello'});const room=tv.messages.find(m=>m.t==='tv:room').code;
  const phones=names.map(name=>{const p=new Client();p.input({t:'join',room,name});return p;});
  return {tv,room,phones,s:()=>tv.state.s,close(){phones[0].input({t:'quit'});for(const p of phones)p.close();tv.close();}};
};

for(const [game,key,value] of [['poker','buyIn',500],['volley','points',15],['coop']]){
  const p=party('Host','Guest'),[host,guest]=p.phones;
  host.input({t:'pick',game});host.input({t:'start'});
  if(key)host.input({t:'set',game,key,value});
  host.input({t:'deal'});assert.equal(p.s().phase,'game',game+' starts');
  host.input({t:'again'});p.tv.input({t:'tv:key',k:'again'});assert.equal(p.s().phase,'game','play again does nothing mid-game');
  host.input({t:'quit'});assert.equal(p.s().phase,'final');
  guest.input({t:'again'});assert.equal(p.s().phase,'final','only the host can start another');
  host.input({t:'again'});assert.equal(p.s().phase,'game');assert.equal(p.s().g.kind,game);
  if(key)assert.equal(p.s().settings[game][key],value,game+' keeps its settings');
  host.input({t:'quit'});p.tv.input({t:'tv:key',k:'again'});assert.equal(p.s().phase,'game','the TV can start another');assert.equal(p.s().g.kind,game);
  host.input({t:'quit'});p.tv.input({t:'tv:key',k:'back'});assert.equal(p.s().phase,'lobby','left on the TV goes to the menu');
  host.input({t:'again'});assert.equal(p.s().phase,'lobby','play again only works from the results');
  p.close();
}

// Too few people left for Hold'em: say so and stay on the results.
{
  const p=party('Host','Guest'),[host,guest]=p.phones;
  host.input({t:'pick',game:'poker'});host.input({t:'start'});host.input({t:'deal'});host.input({t:'quit'});
  guest.close();host.input({t:'again'});assert.equal(p.s().phase,'final');p.tv.input({t:'tv:key',k:'ok'});assert.equal(p.s().phase,'lobby','Roku still sends OK for the menu');
  p.close();
}

// Kart goes straight into a new race: same drivers, course, speed, laps and items, no menus.
{
  const p=party('Host','Guest'),[host,guest]=p.phones,g=()=>p.s().g;
  const [hid,gid]=p.phones.map(x=>x.state.you.id),driver=id=>g().picks.find(x=>x.id===id).driver;
  host.input({t:'pick',game:'kart'});host.input({t:'start'});
  host.input({t:'quit'});host.input({t:'again'});assert.equal(g().phase,'menu','nothing to repeat before the first race, so the menus open');
  const {modes,speeds,drivers}=g().lists,single=modes.find(m=>m.id==='vs').id,speed=speeds.at(-1).id;
  host.input({t:'kmenu',a:'choose',v:single});host.input({t:'kmenu',a:'choose',v:speed});
  host.input({t:'kmenu',a:'driver',v:drivers[3].id});guest.input({t:'kmenu',a:'driver',v:drivers[0].id});
  host.input({t:'kmenu',a:'ready'});guest.input({t:'kmenu',a:'ready'});
  for(let i=0;i<g().lists.courses.length&&g().step==='course';i++)p.tv.input({t:'tv:key',k:i<2?'right':'ok'});
  assert.equal(g().step,'rules');host.input({t:'kmenu',a:'laps',v:g().lists.laps.at(-1)});host.input({t:'kmenu',a:'items',v:false});
  host.input({t:'kmenu',a:'go'});assert.equal(g().phase,'race');
  const before=g(),keep=({mode,speed,course,laps,items})=>({mode,speed,course,laps,items});
  const done=()=>p.tv.input({t:'tv:game',k:'done',raceId:g().raceId,order:[{id:hid,time:80},{id:gid,time:82}]});
  done();assert.equal(p.s().phase,'final');
  const late=new Client();late.input({t:'join',room:p.room,name:'Late'});p.phones.push(late);
  p.tv.input({t:'tv:key',k:'again'});
  assert.equal(p.s().phase,'game');assert.equal(g().phase,'race','no menus');assert.notEqual(g().raceId,before.raceId);
  assert.deepEqual(keep(g()),keep(before));assert.equal(driver(hid),drivers[3].id);assert.equal(driver(gid),drivers[0].id);
  assert.equal(g().racers.length,3,'someone who joined on the results races too');
  assert.equal(new Set(g().picks.map(x=>x.driver)).size,3,'and gets a driver nobody has');
  done();host.input({t:'again'});assert.equal(g().phase,'race','again and again');assert.deepEqual(keep(g()),keep(before));
  p.close();
}
console.log('PASS play again: all four games, host phone and TV, same settings, kart straight into a race');
