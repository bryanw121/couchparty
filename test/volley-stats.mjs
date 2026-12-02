import assert from 'node:assert/strict';
import {createMatch,step,setInput,point,snapshot,matchResults} from '../src/games/volley-sim.js';
import {page,lobby,players} from '../scripts/party-review-fixtures.mjs';
const setup=()=>{const s=createMatch(Array.from({length:4},(_,i)=>({id:'p'+(i+1),name:['Bryan','Mia','Rio','Ari'][i]})));s.phase='rally';s.players[0].x=-4;s.players[0].z=0;Object.assign(s.ball,{x:-3.6,y:1.5,z:0,vx:0,vy:0,vz:0});return s;};
for(const kind of ['pass','set','spike','save','block']){
 const s=setup(),p=s.players[0];
 if(kind==='spike'){p.y=.8;s.ball.y=2.8;}
 if(kind==='save'){s.ball.y=.6;s.ball.x=-2.3;}
 if(kind==='block'){p.x=-.55;p.y=.8;Object.assign(s.ball,{x:-.2,y:2.7,vx:-8});}
 setInput(s,p.id,kind==='set'?{set:true}:kind==='save'?{dive:true,hit:true}:{hit:true});step(s);
 const key={pass:'passes',set:'sets',spike:'spikes',save:'saves',block:'blocks'}[kind];assert.equal(p.stats[key],1,kind+' counts actual contact');assert.equal(p.hits,1);assert.equal(s.rallyContacts,1);
 point(s,0,'Ball down');assert.equal(p.stats.pointsWon,1);assert.equal(p.stats.aces,0);point(s,0,'Ball down');assert.equal(p.stats.pointsWon,1,'point animation cannot duplicate credit');
}
const miss=setup();setInput(miss,'p1',{hit:true});miss.ball.x=6;step(miss);assert.equal(miss.players[0].stats.passes,0,'missed button presses are not contacts');
const ace=createMatch();for(let i=0;i<181;i++)step(ace);const server=ace.players.find(p=>p.id===ace.lastPlayer);assert.equal(server.stats.serves,1);point(ace,server.team,'Ball down');assert.equal(server.stats.aces,1);assert.equal(server.stats.pointsWon,1);
const out=setup();setInput(out,'p1',{hit:true});step(out);point(out,1,'Out');assert.equal(out.players[0].stats.errors,1);assert.equal(out.players[0].stats.pointsWon,0);
const four=setup();four.lastPlayer='p3';four.lastTeam=0;four.touches=3;setInput(four,'p1',{hit:true});step(four);assert.equal(four.players[0].stats.errors,1);assert.equal(four.players[2].stats.errors,0,'fourth-touch error belongs to offending player');
const win=setup();win.score=[6,0];win.time=63;setInput(win,'p1',{hit:true});step(win);point(win,0,'Ball down');const results=matchResults(win);assert.equal(results[0].match.complete,true);assert.equal(results[0].match.seconds,63);assert.equal(results[0].match.rallies,7);assert.equal(results[0].match.longestRally,1);step(win);assert.equal(matchResults(win)[0].match.seconds,63,'results duration freezes at finish');results[0].stats.passes=999;results[0].match.score[0]=999;assert.equal(win.players[0].stats.passes,1);assert.equal(win.score[0],7);assert.equal('stats' in snapshot(win).players[0],false,'no per-frame stats payload growth');assert.equal(matchResults(out)[0].match.complete,false,'quit results are explicitly partial');
for(const surface of ['tv','play']){const p=page(surface);try{const render=s=>surface==='tv'?p.w.reviewRender(s):p.w.render(s,{...players[0],g:null});render({...lobby,selected:'volley',phase:'final',results:matchResults(win)});const d=p.w.document;assert.equal(d.querySelectorAll('.vr-player').length,4);assert.equal(d.querySelectorAll('.vr-stats dt').length,32);assert.match(d.querySelector('.vr-meta').textContent,/1:03/);assert.match(d.querySelector('.vr-stats').textContent,/Pts won/);if(surface==='play')assert.equal(d.querySelectorAll('.vr-you').length,1);const escaped=matchResults(win);escaped[0].name='<img src=x onerror=evil()>';render({...lobby,selected:'volley',phase:'final',results:escaped});assert.equal(d.querySelector('.vr-player img'),null);render({...lobby,selected:'poker',phase:'final',results:[]});assert.equal(d.querySelectorAll('.vr-player').length,0,'other game results clear volleyball stats');assert.deepEqual(p.errors,[]);}finally{p.close();}}
console.log('PASS real-contact stat attribution, aces/winners/errors, no duplicate credit, frozen/copy-safe final metadata, partial games, TV/phone results and escaping');
