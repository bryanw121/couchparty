import assert from 'node:assert/strict';
import {start,OPTIONS,DEFAULTS} from '../src/games/poker.js';
import {page,lobby,players,poker,privatePoker} from '../scripts/party-review-fixtures.mjs';
import {handleSocket} from '../src/game.js';

const original={setTimeout:globalThis.setTimeout,clearTimeout:globalThis.clearTimeout,now:Date.now,random:Math.random};
let now=0,nextId=1,jobs=new Map();
globalThis.setTimeout=(fn,ms=0)=>{const id=nextId++;jobs.set(id,{fn,at:now+ms});return id;};
globalThis.clearTimeout=id=>jobs.delete(id);Date.now=()=>now;Math.random=()=>.314159;
function advance(ms){const end=now+ms;let guard=0;for(;;){const entry=[...jobs].filter(([,j])=>j.at<=end).sort((a,b)=>a[1].at-b[1].at)[0];if(!entry)break;if(++guard>1000)throw Error('Timer loop');jobs.delete(entry[0]);now=entry[1].at;entry[1].fn();}now=end;}
function next(){const at=Math.min(...[...jobs.values()].map(j=>j.at));assert.ok(Number.isFinite(at));advance(at-now);}
function table(count=2,settings={}){
 const ps=Array.from({length:count},(_,i)=>({id:'p'+i,name:'Player '+i,color:'#5EE6C8',connected:true}));let results=null;
 const game=start({players:()=>ps.filter(p=>p.connected),allPlayers:()=>ps,isHost:p=>p.id===ps[0].id,settings:{...DEFAULTS,buyIn:100,...settings},broadcast(){},fx(){},end:r=>results=r});
 return {game,ps,get results(){return results;},pub:()=>game.pub(),priv:p=>game.priv(p),input:(p,m)=>game.input(p,m),stop:()=>game.stop()};
}
function allIn(t){
 let guard=0;
 while(t.pub().phase==='hand'){
  if(++guard>20)throw Error('All-in hand did not resolve');
  const s=t.pub().seats.find(s=>s.turn),p=s&&t.ps.find(p=>p.id===s.pid);
  if(p){const me=t.priv(p);t.input(p,{t:'act',a:'raise',to:me.maxTo});}else next();
 }
}
function balance(t){const g=t.pub();assert.equal(g.pot+g.seats.reduce((v,s)=>v+s.chips+s.pending,0),g.seats.reduce((v,s)=>v+s.bought,0),'play-money ledger stays balanced');}
function circle(g){const shown=g.seats.filter(s=>!s.cashed);assert.equal(g.layoutSlots,shown.length);assert.deepEqual(shown.map(s=>s.tableIndex),shown.map((_,i)=>i),'display indices are evenly spaced around the circle');return shown.map(s=>s.pid);}
try{
 // Enforced 30 seconds, plus check rather than fold when nothing is owed.
 const timed=table();advance(500);let g=timed.pub(),actor=g.seats.find(s=>s.turn),p=timed.ps.find(p=>p.id===actor.pid);
 assert.equal(g.turnEndsIn,30000);advance(29999);assert.equal(timed.pub().phase,'hand');assert.equal(timed.pub().seats.find(s=>s.turn).pid,p.id);
 advance(1);assert.equal(timed.pub().phase,'won');assert.equal(timed.pub().seats.find(s=>s.pid===p.id).last,'Folded (timeout)');timed.stop();
 const checked=table();advance(500);
 for(let i=0;i<2;i++){const a=checked.pub().seats.find(s=>s.turn),p=checked.ps.find(p=>p.id===a.pid);checked.input(p,{t:'act',a:checked.priv(p).canCheck?'check':'call'});}
 assert.equal(checked.pub().street,'flop');const checkActor=checked.pub().seats.find(s=>s.turn).pid;advance(30000);
 assert.equal(checked.pub().seats.find(s=>s.pid===checkActor).folded,false);assert.equal(checked.pub().seats.find(s=>s.pid===checkActor).last,'Check');checked.stop();

 // Real all-in losses, finite rebuys, explicit decision, host-only exception.
 const t=table(2,{rebuyLimit:1});advance(500);const places=new Map(t.pub().seats.map(s=>[s.pid,s.seat]));
 assert.equal(t.pub().seats.filter(s=>s.dealer&&s.smallBlind).length,1,'heads-up dealer is also small blind');assert.equal(t.pub().seats.filter(s=>s.bigBlind).length,1);
 assert.equal(t.pub().celebration,null,'no hand presentation or cards exposed during betting');
 allIn(t);assert.equal(t.pub().phase,'showdown');assert.ok(t.pub().celebration);assert.equal(t.pub().awardedPots.reduce((sum,p)=>sum+p.amount,0),t.pub().winners.reduce((sum,w)=>sum+w.amount,0));
 for(const w of t.pub().winners){assert.equal(w.reveal.cards.length,5);const seat=t.pub().seats.find(s=>s.pid===w.pid);assert.ok(w.reveal.cards.every(c=>seat.cards.concat(t.pub().board).includes(c)));}
 let busted=t.pub().seats.find(s=>s.chips===0);assert.ok(busted,'fixed deck creates a real bust');const target=t.ps.find(p=>p.id===busted.pid),host=t.ps[0],guest=t.ps[1];
 assert.equal(t.priv(target).canRebuy,true);t.input(target,{t:'rebuy'});balance(t);const bought=t.priv(target).bought;t.input(target,{t:'rebuy'});assert.equal(t.priv(target).bought,bought,'duplicate rebuy does not charge twice');
 advance(7000);allIn(t);assert.equal(t.priv(target).chips,0);assert.equal(t.priv(target).canRebuy,false);assert.equal(t.priv(target).canRequestRebuy,true);
 const limitBought=t.priv(target).bought;t.input(target,{t:'rebuy'});assert.equal(t.priv(target).bought,limitBought,'server enforces cap');advance(7000);assert.equal(t.pub().phase,'waiting');assert.equal(t.results,null,'busted human gets a decision before game ends');
 t.input(target,{t:'rebuy:request'});assert.equal(t.priv(target).rebuyRequested,true);t.input(guest,{t:'rebuy:approve',pid:target.id});assert.equal(t.priv(target).rebuyRemaining,0,'guest cannot grant extra rebuys');
 t.input(host,{t:'rebuy:approve',pid:target.id});assert.equal(t.priv(target).rebuyRemaining,1);assert.equal(t.priv(target).bought,limitBought,'approval does not spend the player buy-in');t.input(host,{t:'rebuy:approve',pid:target.id});assert.equal(t.priv(target).rebuyRemaining,1,'duplicate approval grants no second credit');
 t.input(target,{t:'rebuy'});advance(800);allIn(t);balance(t);advance(7000);t.input(target,{t:'rebuy:request'});t.input(host,{t:'rebuy:deny',pid:target.id});assert.equal(t.priv(target).requestDenied,true);
 assert.deepEqual(new Map(t.pub().seats.map(s=>[s.pid,s.seat])),places,'busts and rebuys never move physical seats');assert.deepEqual(circle(t.pub()),t.ps.map(p=>p.id),'rebuy decisions keep every held place in the circle');
 t.input(target,{t:'cashout'});advance(500);assert.ok(t.results,'only explicit sit-out resolves the last rebuy decision');t.stop();
 Math.random=()=>.7;
 const multi=table(3),multiPositions=new Map(multi.pub().seats.map(s=>[s.pid,s.seat]));advance(500);
 const first=multi.pub().seats.find(s=>s.turn),firstPlayer=multi.ps.find(p=>p.id===first.pid);
 multi.input(firstPlayer,{t:'act',a:'raise',to:multi.priv(firstPlayer).maxTo});
 const firstBought=multi.priv(firstPlayer).bought;multi.input(firstPlayer,{t:'rebuy'});assert.equal(multi.priv(firstPlayer).bought,firstBought,'all-in chips cannot be replenished before the hand resolves');
 allIn(multi);assert.equal(multi.pub().seats.filter(s=>s.chips===0).length,2,'one pot knocks out two players');advance(7000);assert.equal(multi.pub().phase,'waiting');
 assert.equal(multi.pub().layoutSlots,3,'double knockout holds both places rather than compacting the circle');circle(multi.pub());
 for(const s of multi.pub().seats){assert.equal(s.seat,multiPositions.get(s.pid));if(s.chips===0)assert.equal(multi.priv(multi.ps.find(p=>p.id===s.pid)).canRebuy,true);}
 multi.stop();Math.random=()=>.314159;

 // Buy-ins redistribute spacing, preserving clockwise order and current action.
 for(const count of [3,5,7,11]){const spaced=table(count);circle(spaced.pub());spaced.stop();}
 const late=table(3);advance(500);const before=late.pub(),current=before.seats.find(s=>s.turn).pid;
 const oldOrder=circle(before),oldDealer=before.seats.find(s=>s.dealer).pid;
 const added={id:'late',name:'Late',color:'#FFC83D',connected:true};late.ps.push(added);late.game.join(added);
 for(const s of before.seats)assert.equal(late.pub().seats.find(o=>o.pid===s.pid).seat,s.seat);
 assert.deepEqual(circle(late.pub()).filter(pid=>pid!==added.id),oldOrder,'new buy-in inserts without reordering existing players');
 assert.equal(late.pub().seats.find(s=>s.dealer).pid,oldDealer,'buy-in cannot move the dealer button to another player');
 assert.equal(late.pub().seats.find(s=>s.turn).pid,current);assert.equal(late.priv(added).dealt,false);added.connected=false;late.game.leave(added);added.connected=true;late.game.join(added);assert.equal(late.pub().seats.length,4);
 const after=late.pub();late.stop();
 const departure=table(4);advance(500);const departureOrder=circle(departure.pub()),folding=departure.pub().seats.find(s=>s.turn),foldPlayer=departure.ps.find(p=>p.id===folding.pid);
 departure.input(foldPlayer,{t:'act',a:'fold'});const nextActor=departure.pub().seats.find(s=>s.turn).pid;
 departure.input(foldPlayer,{t:'cashout'});const departed=departure.pub();assert.deepEqual(circle(departed),departureOrder.filter(id=>id!==folding.pid));assert.equal(departed.seats.find(s=>s.pid===folding.pid).tableIndex,null);assert.equal(departed.seats.find(s=>s.turn).pid,nextActor,'layout changes never change whose turn it is');assert.equal(departed.seats.length,4,'ledger keeps the departed player');departure.stop();

 // Virtual opponents use real server turns, stay private, and fit table capacity.
 const bots=table(1,{bots:2});advance(500);assert.equal(bots.pub().seats.filter(s=>s.bot).length,2);
 for(let i=0;i<30&&!bots.results;i++){
  const g=bots.pub();balance(bots);if(g.phase==='waiting')break;
  if(g.phase==='hand'){assert.ok(g.seats.every(s=>s.cards===null),'bot and human holes stay private before showdown');const a=g.seats.find(s=>s.turn);if(a&&!a.bot){const me=bots.priv(bots.ps[0]);bots.input(bots.ps[0],{t:'act',a:me.canCheck?'check':'call'});}else next();}else next();
 }
 assert.ok(bots.pub().hands>=2,'server bots finish hands without simulated phones');bots.stop();
 const full=table(12,{bots:5});assert.equal(full.pub().seats.length,12);assert.equal(full.pub().bots,0);full.stop();
 Math.random=()=>.7;
 const override=table(12,{rebuyLimit:0});advance(500);allIn(override);const out=override.pub().seats.find(s=>s.chips===0);assert.ok(out);
 const spectatorHost={id:'spectator-host',name:'Host',color:'#FFC83D',connected:true};override.ps.unshift(spectatorHost);
 assert.equal(override.priv(spectatorHost).seated,false);assert.ok(override.priv(spectatorHost).rebuyApprovals.some(r=>r.pid===out.pid));
 override.input(spectatorHost,{t:'rebuy:approve',pid:out.pid});assert.equal(override.priv(override.ps.find(p=>p.id===out.pid)).rebuyRemaining,1,'current host can approve even while spectating');override.stop();Math.random=()=>.314159;
 class Client{
  readyState=1;messages=[];listeners=new Map();constructor(){handleSocket(this);}addEventListener(t,fn){this.listeners.set(t,fn);}send(s){this.messages.push(JSON.parse(s));}input(m){this.listeners.get('message')({data:JSON.stringify(m)});}get state(){return this.messages.findLast(m=>m.t==='state');}close(){this.readyState=3;this.listeners.get('close')?.();}
 }
 const screen=new Client();screen.input({t:'tv:hello'});const hostPhone=new Client();hostPhone.input({t:'join',room:screen.state.s.code,name:'Solo host'});hostPhone.input({t:'start'});hostPhone.input({t:'deal'});assert.equal(screen.state.s.phase,'setup','a human still needs an opponent');
 hostPhone.input({t:'set',game:'poker',key:'bots',value:1});hostPhone.input({t:'set',game:'poker',key:'rebuyLimit',value:3});hostPhone.input({t:'deal'});advance(500);
 assert.equal(screen.state.s.phase,'game');assert.equal(screen.state.s.g.bots,1);assert.equal(screen.state.s.g.rebuyLimit,3);assert.equal(screen.state.s.g.seats.length,2);assert.ok(screen.state.s.g.seats.every(s=>s.cards===null));hostPhone.input({t:'quit'});hostPhone.close();screen.close();

 // Actual TV placement, labels, phone bank controls, setup and countdown.
 const tv=page('tv');try{
  for(const state of [before,after,departed]){
   tv.w.reviewRender({...lobby,phase:'game',g:state});assert.equal(tv.w.document.querySelectorAll('#pkSeats [data-pid]').length,state.layoutSlots);
   for(const s of state.seats.filter(s=>!s.cashed)){const n=tv.w.document.querySelector(`[data-pid="${s.pid}"]`),angle=-Math.PI/2+s.tableIndex*Math.PI*2/state.layoutSlots;assert.equal(n.style.left,(50+42*Math.cos(angle)).toFixed(2)+'%');assert.equal(n.style.top,(50+38*Math.sin(angle)).toFixed(2)+'%');if(s.bet){const bet=tv.w.document.querySelector(`.table-bet[data-seat="${s.seat}"]`);assert.equal(bet.style.left,(50+29*Math.cos(angle)).toFixed(2)+'%');}}
  }
  tv.w.reviewRender({...lobby,phase:'game',g:after});
  assert.equal(tv.w.document.querySelectorAll('.poker-marker.small-blind').length,1);assert.equal(tv.w.document.querySelectorAll('.poker-marker.big-blind').length,1);assert.equal(tv.w.document.querySelectorAll('.poker-marker.dealer').length,1);
 }finally{tv.close();}
 const phone=page('play');try{
  const w=phone.w;w.render({...lobby,phase:'setup',players:[players[0]],settings:{...lobby.settings,poker:{...DEFAULTS,bots:1}},games:lobby.games.map(g=>g.id==='poker'?{...g,options:OPTIONS}:g)},{...players[0],g:null});
  assert.equal(w.document.getElementById('startBtn').disabled,false);assert.equal(w.document.querySelectorAll('[data-k="bots"]').length,OPTIONS.bots.length);
  const clocks=new Map();let clockTime=10000,counter=0;w.Date.now=()=>clockTime;w.setInterval=fn=>{clocks.set(++counter,fn);return counter;};w.clearInterval=id=>clocks.delete(id);
  w.render({...lobby,phase:'game',g:{...poker,turnEndsIn:30000}},{...players[0],g:privatePoker});assert.match(w.document.getElementById('pkActionTimer').textContent,/30s/);
  clockTime+=25000;[...clocks.values()][0]();assert.match(w.document.getElementById('pkActionTimer').textContent,/5s/);assert.equal(w.document.getElementById('pkActionTimer').classList.contains('urgent'),true);
  const out={...privatePoker,myTurn:false,chips:0,dealt:false,canRebuy:false,canCashOut:true,canRequestRebuy:true,rebuyRemaining:0,rebuyUsed:2};
  w.render({...lobby,phase:'game',g:{...poker,phase:'waiting'}},{...players[0],g:out});assert.equal(w.document.getElementById('pkActionTimer').hidden,true);assert.equal(w.document.getElementById('rebuyRequestBtn').style.display,'block');assert.match(w.document.getElementById('cashBtn').textContent,/Sit out/);
  assert.equal(clocks.size,0,'turn clock stops when actions disappear');assert.deepEqual(phone.errors,[]);
 }finally{phone.close();}
 console.log('PASS poker: evenly spaced circle, order-preserving buy-ins/sit-outs, held knockout/rebuy positions, stable dealer/turn, limits/host exceptions, D/SB/BB, 30s check/fold, bots, chip accounting, private cards and actual TV/phone DOM');
}finally{globalThis.setTimeout=original.setTimeout;globalThis.clearTimeout=original.clearTimeout;Date.now=original.now;Math.random=original.random;}
