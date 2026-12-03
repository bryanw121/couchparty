// Multi-touch controls are independent of the renderer and never require WebGL.
import {servingPrompt} from './volley-serving.js';
import '../public/touch-controls.js';
export function installControls(send,{pauseButton=false}={}){
  const $=id=>document.getElementById(id),stickInput={x:0,z:0},touchActions=new Set(),keys=new Set(),bindings=[],listeners=[];
  let playing=true,host=false,team=0,waiting=false,canServe=false,serveRound=0,serveHeld=false,stopped=false;
  const mapping={' ':'jump',j:'hit',k:'set',l:'pass'};
  function listen(el,type,fn,opts){el.addEventListener(type,fn,opts);listeners.push(()=>el.removeEventListener(type,fn,opts));}
  function packet(){
    let x=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'));
    let z=Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup'));
    if(!x&&!z){x=stickInput.x;z=stickInput.z;}
    const m={t:'volley:input',x:playing?x:0,z:playing?z:0,hit:false,jump:false,set:false,pass:false,serve:false,serveRound};
    if(playing){
      if(waiting){m.serve=canServe&&(serveHeld||keys.has('j'));}
      else{
        for(const k of ['hit','jump','set','pass'])m[k]=touchActions.has(k);
        for(const [key,action] of Object.entries(mapping))if(keys.has(key))m[action]=true;
      }
    }
    return m;
  }
  const emit=(explicitReset=false)=>{if(!stopped)send(explicitReset?{...packet(),reset:true}:packet());};
  function bind(el,down,move,up){
    let owner=null,captured=false;
    function release(){if(owner===null)return false;const id=owner;owner=null;captured=false;up();try{el.releasePointerCapture(id);}catch{}return true;}
    listen(el,'pointerdown',e=>{if(owner!==null||!playing||el.disabled)return;e.preventDefault();owner=e.pointerId;try{el.setPointerCapture(owner);captured=true;}catch{}down(e);emit();});
    listen(el,'pointermove',e=>{if(e.pointerId!==owner)return;if(e.pointerType==='mouse'&&e.buttons===0){if(release())emit();return;}if(move){e.preventDefault();move(e);emit();}});
    const end=e=>{if(e.pointerId===owner&&release())emit();};
    for(const n of ['pointerup','pointercancel'])listen(window,n,end,true);
    listen(el,'lostpointercapture',end);
    listen(window,'pointermove',e=>{if(e.pointerType==='mouse'&&e.buttons===0)end(e);},true);
    listen(window,'pointerdown',e=>{if(owner!==null&&e.pointerId!==owner&&e.isPrimary&&release())emit();},true);
    bindings.push({release,check(){if(owner!==null&&captured&&el.hasPointerCapture&&!el.hasPointerCapture(owner)&&release())emit();}});
  }
  const stick=$('move'),base=stick.querySelector('.stick-base'),knob=stick.querySelector('.stick-knob'),origin={x:0,y:0};let radius=48;
  const move=e=>{const sample=globalThis.CPThumb.sample(e.clientX,e.clientY,origin,radius),r=stick.getBoundingClientRect();stickInput.x=sample.x;stickInput.z=sample.y;base.style.left=(origin.x-r.left)+'px';base.style.top=(origin.y-r.top)+'px';knob.style.transform=`translate(${sample.dx}px,${sample.dy}px)`;};
  bind(stick,e=>{const r=stick.getBoundingClientRect();origin.x=e.clientX;origin.y=e.clientY;radius=Math.min(64,Math.max(44,r.width*.24));stickInput.x=stickInput.z=0;base.style.left=(origin.x-r.left)+'px';base.style.top=(origin.y-r.top)+'px';},move,()=>{stickInput.x=0;stickInput.z=0;knob.style.transform='';base.style.left='50%';base.style.top='50%';});
  for(const el of document.querySelectorAll('[data-action]')){
    const k=el.dataset.action;
    const press=()=>{if(k==='hit'&&waiting)serveHeld=canServe;else touchActions.add(k);el.classList.add('held');try{navigator.vibrate?.(8);}catch{}},release=()=>{touchActions.delete(k);if(k==='hit')serveHeld=false;el.classList.remove('held');};
    bind(el,press,null,release);
    listen(el,'click',e=>{if(e.detail===0&&playing&&!el.disabled){press();emit();release();emit();}});
  }
  const unbindGaps=globalThis.CPThumb.fillActionGaps($('controls').querySelector('.actions'),[...document.querySelectorAll('[data-action]')]);
  function clearHeld(){bindings.forEach(b=>b.release());touchActions.clear();stickInput.x=0;stickInput.z=0;serveHeld=false;}
  function reset(explicit=true){clearHeld();keys.clear();for(const el of document.querySelectorAll('[data-action]'))el.classList.remove('held','queued');emit(explicit);}
  const unprotect=globalThis.CPThumb.protect($('controls'),()=>reset(true));
  const unprotectHeader=globalThis.CPThumb.protect($('scoreboard'),()=>reset(true));
  for(const e of ['blur','pagehide','resize','orientationchange'])listen(window,e,()=>reset(true));
  // Natural finger lift sends neutral levels rather than reset:true so a quick
  // tap released between ticks still triggers its buffered shot on the server.
  for(const e of ['touchend','touchcancel'])listen(window,e,event=>{if(!event.touches?.length){clearHeld();emit(false);}},true);
  listen(document,'visibilitychange',()=>{if(document.hidden)reset(true);});
  const accepted=['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright',' ','j','k','l','r'];
  function key(e,held){
    if(held&&e.repeat)return;
    const k=e.key.toLowerCase();if(!playing||!accepted.includes(k))return;
    e.preventDefault();if(k==='r'){if(held)reset(true);return;}
    if(held)keys.add(k);else keys.delete(k);
    emit();
  }
  listen(window,'keydown',e=>key(e,true));listen(window,'keyup',e=>key(e,false));
  const timer=setInterval(()=>{if(playing&&!document.hidden){bindings.forEach(b=>b.check());emit();}},100);
  $('exit').onclick=()=>{reset(true);send({t:'volley:quit'});};
  const end=document.createElement('button');end.textContent='End';end.hidden=true;end.onclick=()=>{reset(true);send({t:'volley:quit'});};$('controls').querySelector('.control-head').appendChild(end);
  const pause=pauseButton?document.createElement('button'):null;if(pause){pause.type='button';pause.textContent='Pause';pause.id='volleyPause';pause.onclick=()=>{reset(true);send({t:'game:pause',paused:true});};$('controls').querySelector('.control-head').appendChild(pause);}
  return {reset,update(g,you){
    const p=g.players.find(p=>p.id===you?.id);const next=!!p&&!p.bot&&!g.paused;
    const prompt=servingPrompt(g,you?.id);
    if(waiting!==prompt.waiting||serveRound!==(g.serveRound||0))reset(true);
    waiting=prompt.waiting;canServe=prompt.canServe;serveRound=g.serveRound||0;
    if(playing&&!next)reset(true);playing=next;host=!!you?.isHost;team=p?.team??0;end.hidden=!host;
    if(pause)pause.disabled=!playing;
    $('controls').classList.toggle('spectator',!playing);
    $('identity').textContent=p?`${p.name} · ${p.team===0?'MINT':'CORAL'}`:'SPECTATING · 4 PLAYERS MAX';
    $('matchHint').textContent=prompt.hint;
    for(const el of document.querySelectorAll('[data-action]')){
      el.disabled=!playing||waiting&&(el.dataset.action!=='hit'||!canServe);
      el.classList.toggle('queued',!waiting&&p?.queuedShot===el.dataset.action);
    }
    $('hit').textContent=prompt.button;$('hit').classList.toggle('serve-ready',canServe);$('hit').setAttribute('aria-label',canServe?'Serve the ball':waiting?'Waiting for the server':'Hit the ball');
  },stop(){if(stopped)return;reset(true);stopped=true;unprotect();unprotectHeader();unbindGaps();clearInterval(timer);listeners.forEach(fn=>fn());$('exit').onclick=null;end.remove();pause?.remove();}};
}

// Embedded phone page: communicate only with the same-origin parent that owns
// the actual WebSocket/player identity. Watchdog clears held input on lost state.
export function startController(){
  document.body.className='controller';let last=performance.now();
  const controls=installControls(m=>parent.postMessage(m,location.origin),{pauseButton:true});
  window.addEventListener('message',e=>{
    if(e.source!==parent||e.origin!==location.origin)return;
    if(e.data?.t==='volley:state'){last=performance.now();controls.update(e.data.g,e.data.you);}
    if(e.data?.t==='volley:reset')controls.reset();
  });
  setInterval(()=>{if(performance.now()-last>1200)controls.reset();},500);
  parent.postMessage({t:'volley:ready'},location.origin);
}
