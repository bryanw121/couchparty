(function(){
 var style=document.createElement('style');style.textContent='.cp-pause-button{margin-left:auto;min-height:44px;padding:8px 14px;border-radius:12px;border:1px solid #ffffff55;background:#23334e;color:#fff;font:700 14px system-ui}.cp-pause-cover{position:fixed;inset:0;z-index:10000;background:#0b1823db;display:grid;place-items:center;padding:20px;color:#fff;font-family:system-ui}.cp-pause-cover[hidden],.cp-pause-button[hidden]{display:none!important}.cp-pause-panel{width:min(100%,360px);padding:24px;border-radius:24px;background:#173647;border:1px solid #ffffff33;box-shadow:0 16px 70px #0006}.cp-pause-panel h2{margin:0 0 8px;font-size:28px}.cp-pause-panel p{line-height:1.5}.cp-pause-panel button{display:block;width:100%;min-height:52px;margin-top:12px;border:0;border-radius:14px;font:800 16px system-ui;background:#b8f4d5;color:#14342f}.cp-pause-panel button:disabled{opacity:.45}.cp-pause-panel .cp-reset-input{background:#324e64;color:white}.cp-pause-panel .cp-end-race{background:transparent;color:#ffb4a8;border:1px solid #ffb4a866}.cp-pause-panel .cp-end-race.armed{background:#c0392b;color:#fff}.cp-pause-panel .cp-end-race[hidden]{display:none}.cp-tv-pause{position:fixed;right:185px;top:16px;z-index:20}';document.head.appendChild(style);
 style.textContent+='.cp-pause-cover,.cp-pause-panel{box-sizing:border-box}.cp-pause-panel button{cursor:pointer;touch-action:manipulation}';
 window.CPGamePause=function(options){
  var state=null,you=null,wasPaused=false,focus=null;
  var button=document.createElement('button');button.type='button';button.className='cp-pause-button'+(options.tv?' cp-tv-pause':'');button.textContent='Pause';button.hidden=true;
  (options.container||document.body).appendChild(button);
  var cover=document.createElement('section');cover.className='cp-pause-cover';cover.hidden=true;cover.setAttribute('role','dialog');cover.setAttribute('aria-modal','true');cover.setAttribute('aria-label','Game paused');
  cover.innerHTML='<div class="cp-pause-panel"><h2>Paused</h2><p class="cp-pause-who"></p><p>All game controls have been released.</p><button type="button" class="cp-resume">Resume game</button><button type="button" class="cp-reset-input">Reset controls</button><button type="button" class="cp-end-race" hidden>End race</button><p class="cp-pause-status" role="status"></p></div>';document.body.appendChild(cover);
  var resume=cover.querySelector('.cp-resume'),reset=cover.querySelector('.cp-reset-input'),end=cover.querySelector('.cp-end-race'),endTimer=null;
  function disarm(){clearTimeout(endTimer);end.classList.remove('armed');end.textContent='End race';}
  // Ending takes two taps, so a stray tap can't stop everyone's race.
  end.onclick=function(){if(end.classList.contains('armed')){disarm();options.send({t:'quit'});return;}end.classList.add('armed');end.textContent='Tap again to end';endTimer=setTimeout(disarm,3000);};
  function request(value){options.reset();options.send({t:'game:pause',paused:value});}
  button.onclick=function(){request(true);};resume.onclick=function(){if(!resume.disabled)request(false);};reset.onclick=function(){options.reset();cover.querySelector('.cp-pause-status').textContent='Controls reset. Lift your fingers before resuming.';};
  document.addEventListener('keydown',function(e){
   if(e.key==='Escape'&&state&&state.phase==='game'&&!button.hidden){e.preventDefault();e.stopImmediatePropagation();if(!wasPaused||!resume.disabled)request(!wasPaused);}
   else if(wasPaused&&e.key==='Tab'){var buttons=[resume,reset,end].filter(function(b){return !b.disabled&&!b.hidden;});var i=buttons.indexOf(document.activeElement);e.preventDefault();buttons[(i+(e.shiftKey?-1:1)+buttons.length)%buttons.length].focus();}
   else if(wasPaused&&!cover.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();}
  },true);
  return {button:button,update:function(s,p){state=s;you=p;var active=s&&s.phase==='game'&&s.g&&s.g.kind!=='karaoke'&&(s.g.kind!=='kart'||s.g.phase==='race');button.hidden=!active;var paused=!!(active&&s.paused);cover.hidden=!paused;
    resume.disabled=!(options.tv||p&&(p.isHost||p.id===s.pausedBy));
    end.hidden=!(paused&&s.g.kind==='kart'&&(options.tv||p&&p.isHost));if(!paused)disarm();
    var owner=(s.players||[]).find(function(player){return player.id===s.pausedBy;});cover.querySelector('.cp-pause-who').textContent=owner?'Paused by '+owner.name:'Game paused';
    if(resume.disabled)cover.querySelector('.cp-pause-who').textContent+=' · Host or pausing player can resume';
    if(paused!==wasPaused){options.reset();if(paused){focus=document.activeElement;(resume.disabled?reset:resume).focus();}else if(focus&&focus.isConnected)focus.focus();cover.querySelector('.cp-pause-status').textContent='';}
    wasPaused=paused;
  }};
 };
})();
