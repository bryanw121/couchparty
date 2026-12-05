/* Fullscreen is always initiated by a controller button tap. */
(function () {
  var root = document.documentElement, buttons = document.querySelectorAll('[data-controller-fullscreen]'), message = null;
  function active() { if(window.parent!==window){try{if(parent.CPControllerFullscreen)return parent.CPControllerFullscreen.active();}catch(e){}}return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function standalone() { return !!navigator.standalone || !!(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches); }
  function release() { if (window.clearKartFocus) window.clearKartFocus(document.hidden); if (window.clearVolleyFocus) window.clearVolleyFocus(); }
  function update() { for (var i = 0; i < buttons.length; i++) { buttons[i].hidden = standalone(); buttons[i].setAttribute('aria-pressed', String(active())); buttons[i].setAttribute('aria-label', active() ? 'Exit fullscreen' : 'Enter fullscreen'); buttons[i].textContent = (active() ? '↙' : '⛶') + (buttons[i].hasAttribute('data-fullscreen-label') ? (active() ? ' Exit fullscreen' : ' Fullscreen') : ''); } }
  function explain() {
    if (message) { message.hidden = false; message.querySelector('button').focus(); return; }
    message = document.createElement('div'); message.className = 'fullscreen-help'; message.setAttribute('role', 'dialog'); message.setAttribute('aria-label', 'Fullscreen controls');
    var text = document.createElement('p'), close = document.createElement('button');
    var apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    var mac = !apple && /Mac/.test(navigator.platform || navigator.userAgent);
    text.textContent = apple ? 'For edge-to-edge controls: in Safari, tap Share → Add to Home Screen. Turn on Open as Web App if offered, then launch Couch Party from that icon and rejoin your room.' : mac ? 'This browser could not enter fullscreen. Use the green window button to enter Full Screen. In Safari, open View and turn off Always Show Toolbar in Full Screen to hide the browser toolbar.' : 'This browser could not enter fullscreen. Open Couch Party in its own browser tab and try again.';
    close.type = 'button'; close.textContent = 'Got it'; close.onclick = function () { message.hidden = true; if (buttons[0]) buttons[0].focus(); }; message.appendChild(text); message.appendChild(close); document.body.appendChild(message); close.focus();
  }
  function toggle() {
    release();
    // Controller iframes use the enclosing page, retaining the original tap gesture.
    if (window.parent !== window) { try { if (parent.CPControllerFullscreen) return parent.CPControllerFullscreen.toggle(); } catch (e) {} }
    var operation;
    try {
      if (active()) { var exit = document.exitFullscreen || document.webkitExitFullscreen; operation = exit && exit.call(document); }
      else { var enter = root.requestFullscreen || root.webkitRequestFullscreen; if (!enter) { explain(); return; } operation = enter.call(root); }
      if (operation && operation.catch) operation.catch(explain);
    } catch (e) { explain(); }
  }
  window.CPControllerFullscreen = { toggle: toggle,active:active };
  for (var i = 0; i < buttons.length; i++) { buttons[i].type = 'button'; buttons[i].onclick = toggle; buttons[i].addEventListener('keydown',function(event){if(event.key==='Enter'||event.key===' ')event.stopPropagation();}); }
  for (var j = 0; j < 2; j++) document.addEventListener(j ? 'webkitfullscreenchange' : 'fullscreenchange', function () { release(); update(); });
  function parentChanged(){release();update();}
  if(window.parent!==window){try{parent.document.addEventListener('fullscreenchange',parentChanged);parent.document.addEventListener('webkitfullscreenchange',parentChanged);window.addEventListener('pagehide',function(){parent.document.removeEventListener('fullscreenchange',parentChanged);parent.document.removeEventListener('webkitfullscreenchange',parentChanged);});}catch(e){}}
  document.addEventListener('keydown', function (event) { if (event.key === 'Escape' && message) message.hidden = true; });
  update();
}());
