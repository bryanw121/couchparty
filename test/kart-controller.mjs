import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
class Target {
  listeners=new Map();style={};dataset={};classes=new Set();
  classList={add:(...x)=>x.forEach(v=>this.classes.add(v)),remove:(...x)=>x.forEach(v=>this.classes.delete(v)),toggle:(v,on)=>on?this.classes.add(v):this.classes.delete(v)};
  addEventListener(type,fn){const list=this.listeners.get(type)||[];list.push(fn);this.listeners.set(type,list);}
  emit(type,event={}){for(const fn of this.listeners.get(type)||[])fn({preventDefault(){},button:0,...event});}
  setAttribute(name,value){this[name]=value;}
  setPointerCapture(){if(this.failCapture)throw Error('capture unavailable');}
  hasPointerCapture(){return false;}
  querySelector(){return this.cluster??=new Target();}
  getBoundingClientRect(){return {left:0,top:0,bottom:100,height:100,width:200};}
}
const html=fs.readFileSync('public/play.html','utf8'),nodes=new Map(),$=id=>{if(!nodes.has(id))nodes.set(id,new Target());return nodes.get(id);};
const win=new Target(),doc=new Target();doc.hidden=false;doc.querySelectorAll=()=>[...nodes.values()];
const sent=[],K={autoGas:false,active:true,steerMode:'stick',stick:0,brake:false,aim:'front'};
const context=vm.createContext({K,S:{paused:false},clearVolleyFocus(){},$,window:win,document:doc,Date,setTimeout,clearTimeout,send:m=>sent.push(m),buzz(){},setSteerMode(){}});
vm.runInContext(fs.readFileSync('public/touch-controls.js','utf8'),context);win.CPThumb=context.CPThumb;
vm.runInContext(html.slice(html.indexOf('function kartSend(force)'),html.indexOf("$('kRecenter').onclick")),context);
const stick=$('kStick'),gas=$('kGas'),drift=$('kDrift'),brake=$('kBrake');
context.kartSend(true);assert.equal(sent.at(-1).g,false,'manual mode never accelerates without A');
K.autoGas=true;context.kartSend(true);assert.equal(sent.at(-1).g,true,'saved auto acceleration works with the same controls');K.autoGas=false;
stick.emit('pointerdown',{pointerId:1,clientX:100,clientY:100});
assert.equal(K.stick,0,'floating origin is wherever the thumb lands');
assert.equal($('kStickBase').style.left,'100px');
stick.emit('pointermove',{pointerId:1,clientX:150,clientY:160});assert.equal(K.brake,false,'vertical steering travel never brakes');assert.ok(K.stick<0);
stick.emit('pointerdown',{pointerId:2,clientX:300,clientY:300});
const beforeSecond=K.stick;win.emit('pointerup',{pointerId:2});assert.equal(K.stick,beforeSecond,'second finger cannot steal or release radial steering');
stick.emit('lostpointercapture',{pointerId:1});assert.equal(K.stick,0);assert.equal(K.brake,false);
// Capture failure still receives a release outside the control.
brake.failCapture=true;brake.emit('pointerdown',{pointerId:3,clientY:99});assert.equal(K.brake,true);
win.emit('pointerup',{pointerId:3});assert.equal(K.brake,false);
brake.emit('pointerdown',{pointerId:30});stick.emit('pointerdown',{pointerId:31,clientX:100,clientY:50});stick.emit('pointermove',{pointerId:31,clientX:130,clientY:100});assert.equal(K.brake,true,'steering cannot release a held Brake');win.emit('pointerup',{pointerId:31});assert.equal(K.brake,true,'steering release cannot release Brake');win.emit('pointerup',{pointerId:30});assert.equal(K.brake,false);
// Steering + drift + item remain independent.
stick.emit('pointerdown',{pointerId:4,clientX:50,clientY:50});
stick.emit('pointermove',{pointerId:4,clientX:0,clientY:50});
drift.emit('pointerdown',{pointerId:5});$('kItem').emit('pointerdown',{pointerId:6,clientY:10});
win.emit('pointercancel',{pointerId:5});assert.equal(K.drift,false);assert.equal(K.item,true);assert.ok(K.stick>0);
win.emit('blur');assert.equal(K.stick,0);assert.equal(K.item,false);assert.equal(K.stickId,null);assert.equal(sent.at(-1).g,false);
win.emit('focus');stick.emit('pointerdown',{pointerId:7,clientX:50,clientY:50});
stick.emit('pointermove',{pointerId:7,clientX:100,clientY:100});assert.ok(K.stick<0);
win.emit('pagehide');assert.equal(K.stick,0);assert.equal(K.brake,false);
win.emit('pageshow');assert.equal(K.background,false);
brake.emit('pointerdown',{pointerId:8,clientY:99});context.clearKartFocus(false);assert.equal(K.brake,false);
brake.emit('pointermove',{pointerId:8,clientY:99});assert.equal(K.brake,false,'old gesture cannot revive after reset');
gas.emit('pointerdown',{pointerId:9,clientY:1});assert.equal(K.gas,true);
assert.equal(sent.at(-1).g,true,'A accelerates in manual joystick mode');
gas.emit('lostpointercapture',{pointerId:8});assert.equal(K.gas,true,'stale lost-capture cannot cancel a new gesture');
win.emit('pointerup',{pointerId:9});assert.equal(K.gas,false);
brake.emit('pointerdown',{pointerId:40});gas.emit('pointerdown',{pointerId:41,clientY:0});
assert.equal(K.brake,true,'drive pad cannot cancel Brake');win.emit('pointerup',{pointerId:41});assert.equal(K.brake,true);
assert.equal(sent.at(-1).g,false,'B overrides acceleration');
win.emit('orientationchange');assert.equal(K.brake,false,'rotation clears all held gestures');
stick.emit('pointerdown',{pointerId:60,clientX:50,clientY:50});stick.emit('pointermove',{pointerId:60,clientX:100,clientY:50});win.emit('touchend',{touches:[]});assert.equal(K.stick,0,'missing pointer release is recovered from an empty touch list');
gas.emit('pointerdown',{pointerId:61});win.emit('pointermove',{pointerId:61,pointerType:'mouse',buttons:0});assert.equal(K.gas,false,'mouse button-up state recovers lost release');
context.S.paused=true;K.autoGas=true;K.stick=1;context.kartSend(true);assert.equal(sent.at(-1).g,false);assert.equal(sent.at(-1).s,0);context.S.paused=false;K.autoGas=false;context.clearKartFocus(false);
context.screen={orientation:{angle:0}};
vm.runInContext(html.slice(html.indexOf('function tiltAngle(e)'),html.indexOf('async function enableTilt()')),context);
K.steerMode='tilt';K.steer=1;K.ref=0;
context.onMotion({accelerationIncludingGravity:{x:0,y:0}});assert.equal(K.steer,0,'flat phone cannot latch an old steering angle');
context.onMotion({accelerationIncludingGravity:{x:6,y:8}});assert.ok(K.steer>0);
K.lastMotionAt=Date.now()-2000;context.kartSend(true);assert.equal(sent.at(-1).s,0,'sensor interruption neutralizes steering despite heartbeats');
context.clearKartFocus(true);context.onMotion({accelerationIncludingGravity:{x:6,y:8}});assert.equal(K.steer,0,'background sensor cannot revive steering');
console.log('PASS phone controller: lost capture, capture failure, second finger, multi-control release, focus/page lifecycle and fresh gestures');
// Item direction comes from the item and the stick, never from where the thumb lands on the pad.
context.clearKartFocus(false);K.steerMode='stick';const item=$('kItem');
for(const [kind,stickY,want] of [['banana',0,'back'],['fake',0,'back'],['green',0,'front'],['red',0,'front'],['banana',-.8,'front'],['green',.8,'back']]){
 K.heldKind=kind;K.stickY=stickY;item.emit('pointerdown',{pointerId:40,clientY:stickY?50:99});assert.equal(sent.at(-1).i,true);assert.equal(sent.at(-1).a,want,kind+' with stick '+stickY+' goes '+want);
 win.emit('pointerup',{pointerId:40});assert.equal(sent.at(-1).i,false);assert.equal(sent.at(-1).a,want,'release keeps the same direction');
}
K.heldKind='banana';K.stickY=0;item.emit('pointerdown',{pointerId:41});assert.equal(K.aim,'back');
stick.emit('pointerdown',{pointerId:42,clientX:100,clientY:100});stick.emit('pointermove',{pointerId:42,clientX:100,clientY:20});
assert.equal(K.aim,'front','pushing the stick up while holding a banana shield throws it ahead');
win.emit('pointerup',{pointerId:41});assert.equal(sent.at(-1).a,'front');win.emit('pointerup',{pointerId:42});
console.log('PASS item direction: natural default per item, stick up/down overrides, tap position ignored');
