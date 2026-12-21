(function(){
 'use strict';
 var tv=document.getElementById('testTV'),phone=document.getElementById('testPhone'),viewport=document.getElementById('tvViewport'),room=null,state=null,guests=[],closed=false;
 var toggle=document.getElementById('testPlayers'),status=document.getElementById('testStatus'),lastWidth=0;
 function fit(){var width=viewport.clientWidth;if(lastWidth&&lastWidth!==width)clearInput();lastWidth=width;tv.style.transform='scale('+(width/1280)+')';}
 if(window.ResizeObserver)new ResizeObserver(fit).observe(viewport);else window.addEventListener('resize',fit);
 fit();
 function clearInput(){try{if(phone.contentWindow.clearKartFocus)phone.contentWindow.clearKartFocus(true);if(phone.contentWindow.clearVolleyFocus)phone.contentWindow.clearVolleyFocus();if(phone.contentWindow.clearCoopFocus)phone.contentWindow.clearCoopFocus();}catch(e){}}
 document.getElementById('tvOnly').onclick=function(){clearInput();var on=this.getAttribute('aria-pressed')!=='true';this.setAttribute('aria-pressed',String(on));this.textContent=on?'Show controls':'TV only';document.getElementById('testStage').classList.toggle('tv-only',on);fit();};
 document.getElementById('testSound').onclick=function(){try{if(tv.contentWindow.CPTestSound){tv.contentWindow.CPTestSound();this.textContent='Sound enabled';}else status.textContent='The TV is still loading. Tap Enable sound again in a moment.';}catch(e){status.textContent='Tap the TV preview to enable sound.';}};
 function stopGuests(){for(var i=0;i<guests.length;i++){clearTimeout(guests[i].timer);guests[i].stopped=true;guests[i].ws.close();}guests=[];}
 function addGuest(name){
  var guest={ws:new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws'),timer:null,stopped:false};guests.push(guest);
  guest.ws.onopen=function(){if(guest.stopped)return;guest.ws.send(JSON.stringify({t:'join',room:room,name:name}));};
  guest.ws.onmessage=function(event){
   var m;try{m=JSON.parse(event.data);}catch(e){return;}
   if(m.t==='ping'){guest.ws.send(JSON.stringify({t:'pong'}));return;}
   if(m.t!=='state')return;
   clearTimeout(guest.timer);
   if(!m.you||!m.you.g||!m.s.g||m.s.g.kind!=='poker')return;
   var hand=m.you.g;
   if(hand.myTurn)guest.timer=setTimeout(function(){if(!guest.stopped&&guest.ws.readyState===1)guest.ws.send(JSON.stringify({t:'act',a:hand.canCheck?'check':'call'}));},750);
  };
  guest.ws.onerror=function(){status.textContent='A simulated player could not connect. Reload this test view to retry.';};
  guest.ws.onclose=function(){clearTimeout(guest.timer);if(!guest.stopped){guest.stopped=true;guests=guests.filter(function(g){return g!==guest;});}};
 }
 function syncGuests(){
  if(closed)return;
  var poker=state&&state.selected==='poker'&&(state.phase==='setup'||state.phase==='final'||(state.g&&state.g.kind==='poker'));
  if(!toggle.checked||!poker){stopGuests();return;}
  if(!guests.length&&room&&state.players.some(function(p){return p.connected&&p.isHost;}))for(var i=0;i<3;i++)addGuest(['Test Mia','Test Dev','Test Ari'][i]);
 }
 toggle.onchange=syncGuests;
 window.addEventListener('message',function(event){
  if(event.origin!==location.origin||event.source!==tv.contentWindow||!event.data)return;
  var m=event.data;
  if(m.t==='cp:test-room'&&/^[A-Z0-9]{4}$/.test(m.room)){
   if(room!==m.room){stopGuests();room=m.room;phone.src='/play?room='+room+'&test=1';}
   document.getElementById('testRoom').textContent='TEST ROOM '+room;
  }else if(m.t==='cp:test-state'&&m.s&&m.s.code===room){
   state=m.s;toggle.disabled=!!(state.g&&state.g.kind==='poker')||state.phase==='final';syncGuests();
   status.textContent=state.selected==='volley'&&state.phase!=='lobby'?'Bolleyvall · First four play; built-in bots fill empty spots. Move left, aim right. Jump + hit to spike.':state.phase==='setup'?'Choose your poker settings below. Simulated players check or call so you can test a hand.':state.g&&state.g.kind==='kart'?'Choose race settings below, then drive with the phone controls. The race uses the actual TV renderer.':'Separate test room · Your regular party and saved player profile are untouched.';
  }
 });
 window.addEventListener('pagehide',function(){closed=true;clearInput();stopGuests();});
 window.addEventListener('pageshow',function(event){if(event.persisted)location.reload();});
})();
