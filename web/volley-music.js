// Solo court only. The TV host owns its own match/results soundtrack so the
// iframe cannot double the music or restart it when final results replace it.
export function createVolleyMusic(ref,AudioClass=globalThis.Audio){
 const tracks=new Map();let enabled=false,hidden=false,phase='menu',current=null,disposed=false;
 function sync(){
  const name=['countdown','serve','rally','point'].includes(phase)?'match':phase==='finished'?'victory':null;
  if(disposed||!enabled||hidden||!name){for(const el of tracks.values())el.pause();current=null;return;}
  if(!tracks.has(name)){const el=new AudioClass('/game-assets/audio/volley-'+name+'.mp3?ref='+encodeURIComponent(ref));el.loop=true;el.preload='none';tracks.set(name,el);}
  const el=tracks.get(name);for(const other of tracks.values())if(other!==el)other.pause();el.volume=phase==='point'?.15:.25;
  if(current!==el||el.paused){current=el;const play=el.play();play?.catch(()=>{if(current===el)current=null;});}
 }
 return {setPhase(value){if(phase===value)return;phase=value;sync();},setEnabled(value){enabled=value;sync();},setHidden(value){hidden=value;sync();},dispose(){disposed=true;sync();for(const el of tracks.values()){el.removeAttribute?.('src');el.load?.();}tracks.clear();}};
}
