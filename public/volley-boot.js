(function(){
  var role=new URLSearchParams(location.search).get('role');
  document.body.className=role==='controller'?'controller':role==='tv'?'tv':'solo';
  var script=document.createElement('script');
  script.src='/game-assets/web-dist/volley-'+(role==='controller'?'controller':'view')+'.js?ref=__KART_REF__';
  script.onerror=function(){var e=document.getElementById('error');e.hidden=false;e.textContent='Could not load Beach Rally. Reload to try again.';};
  document.head.appendChild(script);
})();
