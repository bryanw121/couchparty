// Game-owned deadlines freeze while a room is paused. Wall-clock time and
// network heartbeats continue normally.
export function createGameClock(){
 let frozen=null,offset=0;const timers=new Set();
 const now=()=> (frozen??Date.now())-offset;
 function clear(handle){if(!handle)return;clearTimeout(handle.native);timers.delete(handle);}
 function arm(handle){handle.native=setTimeout(()=>{timers.delete(handle);handle.fn();},Math.max(0,handle.at-now()));handle.native.unref?.();}
 return {now,clearTimeout:clear,setTimeout(fn,ms){const handle={fn,at:now()+ms,native:null};timers.add(handle);if(frozen===null)arm(handle);return handle;},
   setPaused(value){if(value&&frozen===null){frozen=Date.now();for(const h of timers)clearTimeout(h.native);}else if(!value&&frozen!==null){offset+=Date.now()-frozen;frozen=null;for(const h of timers)arm(h);}},
 };
}
