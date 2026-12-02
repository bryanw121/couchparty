// Multi-touch controls are independent of the renderer and never require WebGL.
import {servingPrompt} from './volley-serving.js';
export function installControls(send){
  const $=id=>document.getElementById(id),input={x:0,z:0,ax:0,az:0,hit:false,jump:false,set:false,dive:false,serve:false};
  const resets=[],keys=new Set();let playing=true,host=false,team=0,waiting=false,canServe=false,serveRound=0;
  const emit=()=>send({t:'volley:input',...input,serveRound});
  function bind(el,down,move,up){
    let owner=null;
    function release(){if(owner===null)return;const id=owner;owner=null;up();try{el.releasePointerCapture(id);}catch{}}
    el.addEventListener('pointerdown',e=>{if(owner!==null||!playing||el.disabled)return;e.preventDefault();owner=e.pointerId;try{el.setPointerCapture(owner);}catch{}down(e);emit();});
    el.addEventListener('pointermove',e=>{if(e.pointerId===owner&&move){e.preventDefault();move(e);emit();}});
    for(const n of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(n,e=>{if(e.pointerId===owner){release();emit();}});
    resets.push(release);
  }
  const stick=$('move'),base=stick.querySelector('.stick-base'),knob=stick.querySelector('.stick-knob');let sx=0,sy=0;
  const move=e=>{let dx=e.clientX-sx,dy=e.clientY-sy,len=Math.hypot(dx,dy),r=48;if(len>r){dx*=r/len;dy*=r/len;}input.x=dx/r;input.z=dy/r;knob.style.transform=`translate(${dx}px,${dy}px)`;};
  bind(stick,e=>{const r=stick.getBoundingClientRect();sx=e.clientX;sy=e.clientY;base.style.left=(sx-r.left)+'px';base.style.top=(sy-r.top)+'px';},move,()=>{input.x=0;input.z=0;knob.style.transform='';base.style.left='50%';base.style.top='50%';});
  const aim=e=>{const r=$('aim').getBoundingClientRect(),x=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1)),z=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));input.ax=x*(team===0?1:-1);input.az=z;$('reticle').style.left=(50+x*44)+'%';$('reticle').style.top=(50+z*44)+'%';};
  bind($('aim'),aim,aim,()=>{});
  for(const el of document.querySelectorAll('[data-action]')){
    const k=el.dataset.action;
    const press=()=>{if(k==='hit'&&waiting)input.serve=canServe;else input[k]=true;el.classList.add('held');try{navigator.vibrate?.(8);}catch{}},release=()=>{input[k]=false;if(k==='hit')input.serve=false;el.classList.remove('held');};
    bind(el,press,null,release);
    el.addEventListener('click',e=>{if(e.detail===0&&playing&&!el.disabled){press();emit();release();emit();}});
  }
  function reset(){resets.forEach(fn=>fn());keys.clear();input.x=0;input.z=0;for(const k of ['hit','jump','set','dive','serve'])input[k]=false;emit();}
  for(const e of ['blur','pagehide','resize'])window.addEventListener(e,reset);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
  const mapping={' ': 'jump',j:'hit',k:'set',l:'dive'};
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
  return {reset,update(g,you){
    const p=g.players.find(p=>p.id===you?.id);const next=!!p&&!p.bot;
    const prompt=servingPrompt(g,you?.id);
    if(waiting!==prompt.waiting||serveRound!==(g.serveRound||0))reset();
    waiting=prompt.waiting;canServe=prompt.canServe;serveRound=g.serveRound||0;
    if(playing&&!next)reset();playing=next;host=!!you?.isHost;team=p?.team??0;end.hidden=!host;
    $('controls').classList.toggle('spectator',!playing);
    $('identity').textContent=p?`${p.name} · ${p.team===0?'MINT':'CORAL'}`:'SPECTATING · 4 PLAYERS MAX';
    $('matchHint').textContent=prompt.hint;
    for(const el of document.querySelectorAll('[data-action]'))el.disabled=!playing||waiting&&(el.dataset.action!=='hit'||!canServe);
    $('hit').textContent=prompt.button;$('hit').classList.toggle('serve-ready',canServe);$('hit').setAttribute('aria-label',canServe?'Serve the ball':waiting?'Waiting for the server':'Hit the ball');
  },stop(){reset();clearInterval(timer);}};
}

// Embedded phone page: communicate only with the same-origin parent that owns
// the actual WebSocket/player identity. Watchdog clears held input on lost state.
export function startController(){
  document.body.className='controller';let last=performance.now();
  const controls=installControls(m=>parent.postMessage(m,location.origin));
  window.addEventListener('message',e=>{
    if(e.source!==parent||e.origin!==location.origin)return;
    if(e.data?.t==='volley:state'){last=performance.now();controls.update(e.data.g,e.data.you);}
    if(e.data?.t==='volley:reset')controls.reset();
  });
  setInterval(()=>{if(performance.now()-last>1200)controls.reset();},500);
  parent.postMessage({t:'volley:ready'},location.origin);
}
