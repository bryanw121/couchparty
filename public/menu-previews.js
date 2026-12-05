/* Silent, lazy-loaded menu films. Only one decoder runs per menu surface. */
var CPMenuPreviews = (function () {
  'use strict';
  var menus = [], reduced = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : {matches:false};
  function card(target, root) { var c=target&&target.closest&&target.closest('[data-preview-game]');return c&&root.contains(c)?c:null; }
  function stop(video) {
    if (!video) return;
    video._cpWanted=false;video.pause();video.classList.remove('is-playing');
    try { video.currentTime=0; } catch (_) {}
  }
  function refresh(menu) {
    var root=menu.root, target=menu.hover||card(document.activeElement,root)||root.querySelector('[data-preview-selected="true"]');
    if (!menu.enabled || document.hidden || reduced.matches) target=null;
    var active=target&&target.querySelector('video');
    root.querySelectorAll('video').forEach(function(video){if(video!==active)stop(video);});
    if(!active || active._cpWanted || active._cpFailed)return;
    active._cpWanted=true;active.muted=true;active.defaultMuted=true;
    if(!active.getAttribute('src'))active.src=active.getAttribute('data-preview-src');
    var rate=Number(active.getAttribute('data-preview-rate'))||1;active.playbackRate=Math.max(.5,Math.min(2,rate));
    var promise=active.play();
    if(promise&&promise.catch)promise.catch(function(){active._cpWanted=false;active.classList.remove('is-playing');});
  }
  function render(root,html,selected,enabled) {
    var menu=root._cpMenu;
    if(!menu){
      menu=root._cpMenu={root:root,enabled:true,hover:null,html:null};menus.push(menu);
      root.addEventListener('pointerover',function(e){if(e.pointerType==='touch')return;var c=card(e.target,root);if(c!==menu.hover){menu.hover=c;refresh(menu);}});
      root.addEventListener('pointerout',function(e){if(e.pointerType==='touch')return;menu.hover=card(e.relatedTarget,root);refresh(menu);});
      root.addEventListener('focusin',function(){refresh(menu);});
      root.addEventListener('focusout',function(e){if(!root.contains(e.relatedTarget)){menu.hover=null;}setTimeout(function(){refresh(menu);},0);});
    }
    if(menu.html!==html){
      root.querySelectorAll('video').forEach(stop);menu.hover=null;root.innerHTML=html;menu.html=html;
      // Cards fly in when a menu opens, not again when only the selection moves.
      var ids=[].map.call(root.querySelectorAll('[data-preview-game]'),function(c){return c.getAttribute('data-preview-game');}).join();
      root.classList.toggle('cp-settled',!!ids&&ids===menu.ids);menu.ids=ids;
      root.querySelectorAll('video').forEach(function(video){
        video.addEventListener('playing',function(){if(video._cpWanted)video.classList.add('is-playing');else stop(video);});
        video.addEventListener('error',function(){video._cpFailed=true;stop(video);});
      });
    }
    root.querySelectorAll('[data-preview-game]').forEach(function(c){var on=c.getAttribute('data-preview-game')===selected;c.setAttribute('data-preview-selected',String(on));if(c.matches('.tile,.kcard,.kmcard'))c.classList.toggle('sel',on);if(c.tagName==='BUTTON')c.setAttribute('aria-pressed',String(on));});
    menu.enabled=enabled!==false;refresh(menu);
  }
  function stopAll(){menus.forEach(function(menu){menu.enabled=false;menu.hover=null;refresh(menu);});}
  document.addEventListener('visibilitychange',function(){menus.forEach(refresh);});
  window.addEventListener('pagehide',function(){menus.forEach(function(menu){menu.resume=menu.enabled;menu.enabled=false;menu.hover=null;refresh(menu);});});
  window.addEventListener('pageshow',function(e){if(e.persisted)menus.forEach(function(menu){menu.enabled=!!menu.resume;refresh(menu);});});
  if(reduced.addEventListener)reduced.addEventListener('change',function(){menus.forEach(refresh);});
  else if(reduced.addListener)reduced.addListener(function(){menus.forEach(refresh);});
  return {render:render,stop:stopAll};
})();
