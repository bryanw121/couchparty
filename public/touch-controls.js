(function(root){
 if(root.document&&root.document.head){var style=root.document.createElement('style');style.textContent='[data-game-input],[data-game-input] *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important;-webkit-user-drag:none}[data-game-input] input,[data-game-input] textarea,[data-game-input] select,[data-game-input] [contenteditable="true"]{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important}';root.document.head.appendChild(style);}
 function protect(surface,reset){
  if(!surface)return function(){};
  surface.setAttribute('data-game-input','true');var doc=surface.ownerDocument||root.document,clearing=false;
  function editable(node){var element=node&&node.nodeType===3?node.parentElement:node;return !!(element&&element.closest&&element.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"])'));}
  function clearSelection(){
   if(clearing)return;var selection=doc.defaultView&&doc.defaultView.getSelection?doc.defaultView.getSelection():null;
   if(!selection||selection.isCollapsed||editable(selection.anchorNode)||editable(selection.focusNode))return;
   if(!surface.contains(selection.anchorNode)&&!surface.contains(selection.focusNode))return;
   clearing=true;try{selection.removeAllRanges();reset();}finally{clearing=false;}
  }
  function prevent(e){if(!editable(e.target))e.preventDefault();}
  for(var i=0;i<3;i++)surface.addEventListener(['selectstart','dragstart','contextmenu'][i],prevent,true);
  surface.addEventListener('pointerdown',clearSelection,true);doc.addEventListener('selectionchange',clearSelection);
  return function(){for(var i=0;i<3;i++)surface.removeEventListener(['selectstart','dragstart','contextmenu'][i],prevent,true);surface.removeEventListener('pointerdown',clearSelection,true);doc.removeEventListener('selectionchange',clearSelection);surface.removeAttribute('data-game-input');};
 }
 function curve(value){var magnitude=Math.min(1,Math.abs(value));return magnitude<=.06?0:Math.sign(value)*Math.pow((magnitude-.06)/.94,1.2);}
 function sample(x,y,origin,radius){
  var dx=x-origin.x,dy=y-origin.y,length=Math.hypot(dx,dy);
  // Follow an overextended thumb so reversing does not require returning all
  // the way to the first touch. No time filtering or extra network delay.
  if(length>radius){var excess=1-radius/length;origin.x+=dx*excess;origin.y+=dy*excess;dx*=radius/length;dy*=radius/length;length=radius;}
  var magnitude=curve(length/radius),factor=length?magnitude/length:0;
  return {dx:dx,dy:dy,x:dx*factor,y:dy*factor};
 }
 function closest(buttons,x,y){
  var winner=null,best=Infinity;
  buttons.forEach(function(button){if(button.disabled||button.hidden)return;var r=button.getBoundingClientRect();if(!r.width||!r.height)return;var d=Math.pow((x-r.left-r.width/2)/r.width,2)+Math.pow((y-r.top-r.height/2)/r.height,2);if(d<best){best=d;winner=button;}});
  return winner;
 }
 function fillActionGaps(container,buttons){
  if(!container)return function(){};
  var route=function(e){
   if(e.button!=null&&e.button!==0)return;
   if(buttons.some(function(b){return b===e.target||b.contains(e.target);}))return;
   var button=closest(buttons,e.clientX,e.clientY);if(!button)return;
   e.preventDefault();e.stopPropagation();
   // The original physical pointer remains active; the chosen button owns
   // its capture and release. Each empty-space tap selects exactly one action.
   var forwarded;
   try{forwarded=new PointerEvent('pointerdown',{bubbles:true,cancelable:true,pointerId:e.pointerId,pointerType:e.pointerType,isPrimary:e.isPrimary,clientX:e.clientX,clientY:e.clientY,button:e.button,buttons:e.buttons});}
   catch(_){forwarded=new Event('pointerdown',{bubbles:true,cancelable:true});['pointerId','pointerType','isPrimary','clientX','clientY','button','buttons'].forEach(function(k){Object.defineProperty(forwarded,k,{value:e[k]});});}
   button.dispatchEvent(forwarded);
  };
  container.addEventListener('pointerdown',route);return function(){container.removeEventListener('pointerdown',route);};
 }
 root.CPThumb={curve:curve,sample:sample,closest:closest,fillActionGaps:fillActionGaps,protect:protect};
})(globalThis);
