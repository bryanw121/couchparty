import {createMatch,setInput,step,snapshot,matchResults} from './volley-sim.js';
export const meta={id:'volley',name:'Bolleyvall',min:1,max:4,blurb:'2v2 volleyball · bots fill the court'};
export const OPTIONS={points:[7,11,15]};
export const DEFAULTS={points:7};
export function start(ctx){
  const s=createMatch(ctx.players().slice(0,4),ctx.settings?.points);
  s.phase='loading';s.call='Loading detailed players';
  let stopped=false,last=performance.now(),nextBroadcast=last,accumulator=0,resultsAt=null;
  const results=()=>matchResults(s);
  const timer=setInterval(()=>{
    if(stopped)return;
    const now=performance.now(),elapsed=(now-last)/1000;last=now;
    if(s.paused)return;
    if(s.phase==='loading')return;
    if(elapsed>.6)for(const p of s.players)if(!p.bot)p.lastInput=-100;
    // Timers can run late on TVs/hosts. Accumulate elapsed time into bounded
    // fixed physics steps so the game and stale-input deadline don't slow down.
    accumulator+=Math.min(.25,elapsed);
    while(accumulator>=1/60){step(s,1/60);accumulator-=1/60;}
    if(now>=nextBroadcast){if(now-nextBroadcast>1000/15)nextBroadcast=now;nextBroadcast+=1000/30;if(ctx.stream)ctx.stream(snapshot(s));else ctx.broadcast();}
    if(s.phase==='finished'){
      if(resultsAt===null)resultsAt=now+2600;
      if(now>=resultsAt){stop();ctx.end(results());}
    }
  },1000/60);
  timer.unref?.();
  function stop(){stopped=true;clearInterval(timer);}
  return {
    pub:()=>snapshot(s),priv:p=>({playing:s.players.some(q=>q.id===p.id),team:s.players.find(q=>q.id===p.id)?.team}),
    input(p,m){if(m.t==='volley:input')setInput(s,p.id,m);},
    tvInput(m){if(m.a==='volley:ready'&&s.phase==='loading'){s.phase='countdown';s.phaseTime=3;last=performance.now();accumulator=0;ctx.broadcast();}},
    leave(p){const q=s.players.find(q=>q.id===p.id);if(q){q.bot=true;q.previous={};if(s.phase==='serve'&&s.serverId===q.id){s.serveRound++;s.serveRequested=false;s.serveReadyAt=s.time+.9;}}},
    join(p){const q=s.players.find(q=>q.id===p.id);if(q){q.bot=false;q.lastInput=-100;q.input={};q.previous={};if(s.phase==='serve'&&s.serverId===q.id){s.serveRound++;s.serveRequested=false;}}},
    quit(){stop();ctx.end(results());},stop,
    setPaused(value){s.paused=value;s.serveRequested=false;last=performance.now();accumulator=0;resultsAt=null;for(const p of s.players){p.input={};p.previous={};p.lastInput=-100;p.buffer=0;p.vx=p.vz=0;}},
  };
}
