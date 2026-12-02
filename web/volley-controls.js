// Multi-touch controls are independent of the renderer and never require WebGL.
import {servingPrompt} from './volley-serving.js';
import '../public/touch-controls.js';
export function installControls(send,{pauseButton=false}={}){
  const $=id=>document.getElementById(id),input={x:0,z:0,hit:false,jump:false,set:false,pass:false,serve:false};
  const resets=[],keys=new Set();let playing=true,host=false,team=0,waiting=false,canServe=false,serveRound=0;
  const emit=()=>send({t:'volley:input',...input,serveRound});
  function bind(el,down,move,up){
    let owner=null;
    function release(){if(owner===null)return;const id=owner;owner=null;up();try{el.releasePointerCapture(id);}catch{}}
    el.addEventListener('pointerdown',e=>{if(owner!==null||!playing||el.disabled)return;e.preventDefault();owner=e.pointerId;try{el.setPointerCapture(owner);}catch{}down(e);emit();});
    el.addEventListener('pointermove',e=>{if(e.pointerId===owner&&move){e.preventDefault();move(e);emit();}});
    const end=e=>{if(e.pointerId===owner){release();emit();}};
    for(const n of ['pointerup','pointercancel'])window.addEventListener(n,end,true);
    el.addEventListener('lostpointercapture',end);
    window.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&e.buttons===0)end(e);},true);
    window.addEventListener('pointerdown',e=>{if(owner!==null&&e.pointerId!==owner&&e.isPrimary){release();emit();}},true);
    resets.push(release);
  }
  const stick=$('move'),base=stick.querySelector('.stick-base'),knob=stick.querySelector('.stick-knob'),origin={x:0,y:0};let radius=48;
  const move=e=>{const sample=globalThis.CPThumb.sample(e.clientX,e.clientY,origin,radius),r=stick.getBoundingClientRect();input.x=sample.x;input.z=sample.y;base.style.left=(origin.x-r.left)+'px';base.style.top=(origin.y-r.top)+'px';knob.style.transform=`translate(${sample.dx}px,${sample.dy}px)`;};
  bind(stick,e=>{const r=stick.getBoundingClientRect();origin.x=e.clientX;origin.y=e.clientY;radius=Math.min(64,Math.max(44,r.width*.24));input.x=input.z=0;base.style.left=(origin.x-r.left)+'px';base.style.top=(origin.y-r.top)+'px';},move,()=>{input.x=0;input.z=0;knob.style.transform='';base.style.left='50%';base.style.top='50%';});
  for(const el of document.querySelectorAll('[data-action]')){
    const k=el.dataset.action;
    const press=()=>{if(k==='hit'&&waiting)input.serve=canServe;else input[k]=true;el.classList.add('held');try{navigator.vibrate?.(8);}catch{}},release=()=>{input[k]=false;if(k==='hit')input.serve=false;el.classList.remove('held');};
    bind(el,press,null,release);
    el.addEventListener('click',e=>{if(e.detail===0&&playing&&!el.disabled){press();emit();release();emit();}});
  }
  const unbindGaps=globalThis.CPThumb.fillActionGaps($('controls').querySelector('.actions'),[...document.querySelectorAll('[data-action]')]);
  function reset(){resets.forEach(fn=>fn());keys.clear();input.x=0;input.z=0;for(const k of ['hit','jump','set','pass','serve'])input[k]=false;emit();}
  const unprotect=globalThis.CPThumb.protect($('controls'),reset);
  const unprotectHeader=globalThis.CPThumb.protect($('scoreboard'),reset);
  for(const e of ['blur','pagehide','resize'])window.addEventListener(e,reset);
  for(const e of ['touchend','touchcancel'])window.addEventListener(e,event=>{if(!event.touches?.length)reset();},true);
  window.addEventListener('orientationchange',reset);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
  const mapping={' ': 'jump',j:'hit',k:'set',l:'pass'};
  function key(e,held){
    if(held&&e.repeat)return;
    const k=e.key.toLowerCase();if(!playing||!['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright',' ','j','k','l'].includes(k))return;
    e.preventDefault();if(held)keys.add(k);else keys.delete(k);
    input.x=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'));
    input.z=Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup'));
    if(mapping[k]){if(k==='j'&&waiting)input.serve=held&&canServe;else if(!waiting)input[mapping[k]]=held;}emit();
  }
  window.addEventListener('keydown',e=>key(e,true));window.addEventListener('keyup',e=>key(e,false));
  const timer=setInterval(()=>{if(playing&&!document.hidden)emit();},120);
  $('exit').onclick=()=>{reset();send({t:'volley:quit'});};
  const end=document.createElement('button');end.textContent='End';end.hidden=true;end.onclick=()=>{reset();send({t:'volley:quit'});};$('controls').querySelector('.control-head').appendChild(end);
  const pause=pauseButton?document.createElement('button'):null;if(pause){pause.type='button';pause.textContent='Pause';pause.id='volleyPause';pause.onclick=()=>{reset();send({t:'game:pause',paused:true});};$('controls').querySelector('.control-head').appendChild(pause);}
  return {reset,update(g,you){
    const p=g.players.find(p=>p.id===you?.id);const next=!!p&&!p.bot&&!g.paused;
    const prompt=servingPrompt(g,you?.id);
    if(waiting!==prompt.waiting||serveRound!==(g.serveRound||0))reset();
    waiting=prompt.waiting;canServe=prompt.canServe;serveRound=g.serveRound||0;
    if(playing&&!next)reset();playing=next;host=!!you?.isHost;team=p?.team??0;end.hidden=!host;
    if(pause)pause.disabled=!playing;
    $('controls').classList.toggle('spectator',!playing);
    $('identity').textContent=p?`${p.name} · ${p.team===0?'MINT':'CORAL'}`:'SPECTATING · 4 PLAYERS MAX';
    $('matchHint').textContent=prompt.hint;
    for(const el of document.querySelectorAll('[data-action]'))el.disabled=!playing||waiting&&(el.dataset.action!=='hit'||!canServe);
    $('hit').textContent=prompt.button;$('hit').classList.toggle('serve-ready',canServe);$('hit').setAttribute('aria-label',canServe?'Serve the ball':waiting?'Waiting for the server':'Hit the ball');
  },stop(){reset();unprotect();unprotectHeader();unbindGaps();clearInterval(timer);}};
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
