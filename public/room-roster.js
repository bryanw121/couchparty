(function(){
  var root=document.getElementById('roomRoster');if(!root)return;
  var toggle=document.getElementById('rosterToggle'),panel=document.getElementById('rosterPanel'),list=document.getElementById('rosterList'),count=document.getElementById('rosterCount'),status=document.getElementById('rosterStatus');
  var lobby=true,open=true,signature='';
  function expand(value){open=value;panel.hidden=!value;toggle.setAttribute('aria-expanded',String(value));if(value&&!lobby){if(window.clearKartFocus)window.clearKartFocus(document.hidden);if(window.clearVolleyFocus)window.clearVolleyFocus();}}
  toggle.onclick=function(){expand(!open);};
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&open&&!lobby){expand(false);toggle.focus();}});
  document.addEventListener('click',function(e){if(!lobby&&open&&!root.contains(e.target))expand(false);});
  window.CPRoomRoster={
    update:function(state,you){
      root.hidden=state.phase==='final'||!!state.g&&state.g.kind==='karaoke';var nextLobby=state.phase==='lobby'||state.phase==='setup';
      if(nextLobby!==lobby){lobby=nextLobby;expand(lobby);}
      var docked=!lobby&&!!state.g&&state.g.kind==='poker';root.classList.toggle('roster-floating',!lobby&&!docked);root.classList.toggle('roster-docked',docked);status.textContent='Room '+state.code; 
      var players=state.players||[],key=JSON.stringify([players.map(function(p){return[p.id,p.name,p.color,p.connected,p.isHost];}),you.id]);
      if(key===signature)return;signature=key;
      count.textContent='Players · '+players.filter(function(p){return p.connected;}).length+' online';
      // Older Safari can join successfully but lacks replaceChildren. The
      // optional roster must not interrupt opening the player's lobby.
      while(list.firstChild)list.removeChild(list.firstChild);
      players.forEach(function(p){
        var row=document.createElement('li'),avatar=document.createElement('span'),name=document.createElement('span'),tags=document.createElement('span');
        row.className='roster-player'+(p.connected?'':' roster-away');avatar.className='roster-avatar';avatar.textContent=(p.name||'?').charAt(0).toUpperCase();if(/^#[0-9a-f]{3,8}$/i.test(p.color||''))avatar.style.backgroundColor=p.color;
        name.className='roster-name';name.textContent=p.name;tags.className='roster-tags';tags.textContent=[p.isHost?'Host':'',p.id===you.id?'You':'',p.connected?'':'Disconnected'].filter(Boolean).join(' · ');
        row.append(avatar,name,tags);list.appendChild(row);
      });
    },
    hide:function(){root.hidden=true;},
    reconnecting:function(){status.textContent='Reconnecting… player list may be out of date';}
  };
  expand(true);
}());
