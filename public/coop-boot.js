(function(){
  var role=new URLSearchParams(location.search).get('role');
  window.__COOP_REF__='__KART_REF__';
  document.body.className=role==='controller'?'controller':role==='tv'?'tv':'solo';
  var begin=document.getElementById('begin');
  if(begin&&role!=='controller'&&role!=='tv'){
    begin.textContent='Loading 3D Lighthouse…';
    begin.onclick=function(){window.__COOP_AUTOSTART__=true;begin.textContent='Starting…';};
  }
  var script=document.createElement('script');
  script.src='/game-assets/web-dist/coop-'+(role==='controller'?'controller':'view')+'.js?ref=__KART_REF__';
  script.async=true;
  script.onerror=function(){var e=document.getElementById('call');if(e)e.textContent='Could not load Lumen & Tide. Reload to try again.';};
  document.head.appendChild(script);
})();
