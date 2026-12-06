// Multi-touch controls are independent of the renderer and never require WebGL.
import {servingPrompt} from './volley-serving.js';
import '../public/touch-controls.js';
import {createMotion} from './volley-motion.js';
export function installControls(send,{pauseButton=false}={}){
  const $=id=>document.getElementById(id),stickInput={x:0,z:0},touchActions=new Set(),keys=new Set(),bindings=[],listeners=[];
  let playing=true,host=false,team=0,waiting=false,canServe=false,serveRound=0,serveHeld=false,stopped=false,swing=0,lastHits=null,lastReceiver=null,lastScore=null,youId=null;
  const store={get(k){try{return localStorage.getItem(k);}catch{return null;}},set(k,v){try{localStorage.setItem(k,v);}catch{}}};
  const buzz=p=>{try{navigator.vibrate?.(p);}catch{}};
  const mapping={' ':'jump',j:'hit',k:'set',l:'pass'};
  function listen(el,type,fn,opts){el.addEventListener(type,fn,opts);listeners.push(()=>el.removeEventListener(type,fn,opts));}
  function packet(){
    let x=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'));
    let z=Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup'));
    if(!x&&!z){x=stickInput.x;z=stickInput.z;}
    // Aim: Motion mode tilts a target; Buttons mode aims where you hold the stick.
    // ax is depth on the far court (+1 deep), az the lane, both from the TV's view.
    const dir=team===0?1:-1,aim=motion.active()?motion.aim():{x,z};
    const m={t:'volley:input',x:playing?x:0,z:playing?z:0,ax:playing?clampUnit(aim.x*dir):0,az:playing?clampUnit(aim.z):0,hit:false,jump:false,set:false,pass:false,serve:false,serveRound};
    if(playing){
      if(waiting){m.serve=canServe&&(serveHeld||keys.has('j')||performance.now()<swing);}
      else{
        for(const k of ['hit','jump','set','pass'])m[k]=touchActions.has(k);
        if(performance.now()<swing)m.hit=true;
        for(const [key,action] of Object.entries(mapping))if(keys.has(key))m[action]=true;
      }
    }
    return m;
  }
  const clampUnit=n=>Math.max(-1,Math.min(1,Math.round(n*100)/100||0));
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
  // When an upright phone shows the controller sideways (rotated 90° clockwise),
  // touches are mapped into the controller's own frame so up is still up.
  const turned=()=>document.body.classList.contains('controller')&&matchMedia('(orientation: portrait)').matches;
  const local=e=>{const r=stick.getBoundingClientRect();return turned()?{x:e.clientY-r.top,y:r.right-e.clientX,w:r.height}:{x:e.clientX-r.left,y:e.clientY-r.top,w:r.width};};
  const move=e=>{const p=local(e),sample=globalThis.CPThumb.sample(p.x,p.y,origin,radius);stickInput.x=sample.x;stickInput.z=sample.y;base.style.left=origin.x+'px';base.style.top=origin.y+'px';knob.style.transform=`translate(${sample.dx}px,${sample.dy}px)`;};
  bind(stick,e=>{const p=local(e);origin.x=p.x;origin.y=p.y;radius=Math.min(64,Math.max(44,p.w*.24));stickInput.x=stickInput.z=0;base.style.left=origin.x+'px';base.style.top=origin.y+'px';},move,()=>{stickInput.x=0;stickInput.z=0;knob.style.transform='';base.style.left='50%';base.style.top='50%';});
  for(const el of document.querySelectorAll('[data-action]')){
    const k=el.dataset.action;
    const press=()=>{if(k==='hit'&&waiting)serveHeld=canServe;else touchActions.add(k);el.classList.add('held');try{navigator.vibrate?.(8);}catch{}},release=()=>{touchActions.delete(k);if(k==='hit')serveHeld=false;el.classList.remove('held');};
    bind(el,press,null,release);
    listen(el,'click',e=>{if(e.detail===0&&playing&&!el.disabled){press();emit();release();emit();}});
  }
  // Motion mode: tilt the phone to aim, flick it to hit. Buttons keep working.
  const motion=createMotion({
    extraAngle:()=>turned()?90:0,
    onAim(a){drawAim(a);emit();},
    onSwing(){if(!playing)return;swing=performance.now()+140;buzz(10);$('hit').classList.add('held');emit();setTimeout(()=>{$('hit').classList.remove('held');emit();},150);},
    onState(){layout();},
  });
  let mode=store.get('cp_volley_mode')==='motion'?'motion':'buttons';
  function drawAim(a){
    const r=$('reticle');if(!r)return;const dir=team===0?1:-1,depth=(4.7+Math.max(-1,Math.min(1,a.x*dir))*2.8)/9;
    r.style.left=(50+dir*depth*50)+'%';r.style.top=(50+Math.max(-1,Math.min(1,a.z))*40)+'%';
  }
  function layout(){
    const on=mode==='motion';
    for(const b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
    $('aim').hidden=!on;$('allowMotion').hidden=!on||motion.enabled();$('recenter').hidden=!on||!motion.enabled();
    $('controls').classList.toggle('motion-mode',on);
    $('move').setAttribute('aria-label',on?'Movement joystick':'Movement joystick; the direction you hold also aims');
    motion.setActive(on);
  }
  async function setMode(next){mode=next;store.set('cp_volley_mode',next);if(next==='motion')await motion.enable();layout();emit();}
  for(const b of document.querySelectorAll('[data-mode]'))listen(b,'click',()=>{reset(true);setMode(b.dataset.mode);});
  listen($('allowMotion'),'click',()=>setMode('motion'));
  listen($('recenter'),'click',()=>{motion.recenter();buzz(8);});
  // Browsers that grant motion without a tap resume a saved Motion choice at once;
  // iPhone refuses without a tap, which leaves the Allow motion button showing.
  if(mode==='motion')motion.enable().then(layout);
  layout();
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
  // Ending the match takes two taps: the first arms the button for 3 seconds.
  const end=document.createElement('button');end.type='button';end.textContent='End';end.hidden=true;end.className='end-match';let endTimer=0;
  const disarm=()=>{clearTimeout(endTimer);endTimer=0;end.classList.remove('armed');end.textContent='End';end.setAttribute('aria-label','End the match');};
  end.onclick=()=>{if(!endTimer){end.classList.add('armed');end.textContent='Tap again to end';end.setAttribute('aria-label','Tap again to end the match');buzz(15);endTimer=setTimeout(disarm,3000);return;}disarm();reset(true);send({t:'volley:quit'});};disarm();$('controls').querySelector('.control-head').appendChild(end);
  const pause=pauseButton?document.createElement('button'):null;if(pause){pause.type='button';pause.textContent='Pause';pause.id='volleyPause';pause.onclick=()=>{reset(true);send({t:'game:pause',paused:true});};$('controls').querySelector('.control-head').appendChild(pause);}
  // Feedback that keeps eyes on the TV: whose ball, team touches, score, haptics.
  function status(g,p){
    const score=g.score||[0,0],mine=!!p&&g.receiver===p.id&&g.phase==='rally';
    $('padMint').textContent=score[0];$('padCoral').textContent=score[1];
    $('padServeMint').classList.toggle('on',g.phase==='serve'&&g.players?.find(q=>q.id===g.serverId)?.team===0);
    $('padServeCoral').classList.toggle('on',g.phase==='serve'&&g.players?.find(q=>q.id===g.serverId)?.team===1);
    const mp=g.matchPoint??-1;$('padMatchPoint').hidden=mine||!(mp>=0&&g.phase!=='finished');$('padMatchPoint').textContent=mp===(p?.team??-2)?'MATCH POINT':mp>=0?'THEIR MATCH POINT':'';
    const bar=$('yourBall'),who=g.players?.find(q=>q.id===g.receiver);
    bar.classList.toggle('mine',mine);bar.classList.toggle('mint',(p?.team??0)===0);
    $('ballText').textContent=mine?'YOUR BALL':who&&p&&who.team===p.team?who.name+"'s ball":g.phase==='rally'?'':prompt(g);
    const touches=p&&g.touchTeam===p.team&&g.phase==='rally'?g.touches||0:0;
    [...$('touchPips').children].forEach((dot,i)=>dot.classList.toggle('on',i<touches));
    $('touchPips').setAttribute('aria-label',touches+' of 3 touches');
    if(mine&&lastReceiver!==p.id)buzz(25);
    lastReceiver=mine?p.id:g.receiver;
    const hits=p?.hits;if(lastHits!==null&&hits>lastHits)buzz(12);lastHits=hits??null;
    const key=score.join(':');if(lastScore!==null&&key!==lastScore&&p){const won=score[p.team]>Number(lastScore.split(':')[p.team]);if(won)buzz([20,50,30]);}lastScore=key;
  }
  function prompt(g){return g.phase==='serve'?'':g.phase==='point'?g.call||'':'';}
  return {reset,update(g,you){
    const p=g.players.find(p=>p.id===you?.id);const next=!!p&&!p.bot&&!g.paused;
    const prompt=servingPrompt(g,you?.id);
    if(waiting!==prompt.waiting||serveRound!==(g.serveRound||0))reset(true);
    waiting=prompt.waiting;canServe=prompt.canServe;serveRound=g.serveRound||0;
    if(playing&&!next)reset(true);playing=next;host=!!you?.isHost;team=p?.team??0;end.hidden=!host;if(!host)disarm();
    if(pause)pause.disabled=!playing;
    $('controls').classList.toggle('spectator',!playing);
    $('identity').textContent=p?`${p.name} · ${p.team===0?'MINT':'CORAL'}`:'SPECTATING · 4 PLAYERS MAX';
    status(g,p);
    $('matchHint').textContent=prompt.waiting?prompt.hint:'';
    for(const el of document.querySelectorAll('[data-action]')){
      el.disabled=!playing||waiting&&(el.dataset.action!=='hit'||!canServe);
      el.classList.toggle('queued',!waiting&&p?.queuedShot===el.dataset.action);
    }
    $('hit').dataset.state=prompt.button;$('hitWord').textContent=prompt.button;$('hit').classList.toggle('serve-ready',canServe);$('hit').setAttribute('aria-label',canServe?'A: serve the ball':waiting?'A: waiting for the server':'A: hit the ball');
  },stop(){if(stopped)return;reset(true);stopped=true;motion.stop();unprotect();unprotectHeader();unbindGaps();clearInterval(timer);clearTimeout(endTimer);listeners.forEach(fn=>fn());$('exit').onclick=null;end.remove();pause?.remove();}};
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
