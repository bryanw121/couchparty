import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
import {build} from 'esbuild';
import {page as makePage,lobby,kartMenu,players} from '../scripts/party-review-fixtures.mjs';
const dom=new JSDOM('<div id="pad"><span id="label">Player One</span><button id="drive">Drive</button><input id="setting" value="Copy me"></div><p id="outside">Room code ABCD</p>',{runScripts:'outside-only'}),w=dom.window,d=w.document;
w.eval(fs.readFileSync('public/touch-controls.js','utf8'));let resets=0;const cleanup=w.CPThumb.protect(d.getElementById('pad'),()=>resets++);
function event(id,type){const e=new w.Event(type,{bubbles:true,cancelable:true});d.getElementById(id).dispatchEvent(e);return e;}
for(const type of ['selectstart','contextmenu','dragstart']){
 assert.equal(event('label',type).defaultPrevented,true,type+' blocked on control labels');
 assert.equal(event('setting',type).defaultPrevented,false,type+' allowed in editable fields');
 assert.equal(event('outside',type).defaultPrevented,false,type+' allowed outside controls');
}
assert.equal(resets,0,'prevented long-press events do not cancel a valid held action');
function select(id){const range=d.createRange();range.selectNodeContents(d.getElementById(id));w.getSelection().removeAllRanges();w.getSelection().addRange(range);d.dispatchEvent(new w.Event('selectionchange'));}
select('outside');assert.equal(w.getSelection().toString(),'Room code ABCD');assert.equal(resets,0,'ordinary page selection is preserved');
select('label');assert.equal(w.getSelection().isCollapsed,true);assert.equal(resets,1,'existing controller highlight is cleared and inputs released');
select('label');event('drive','pointerdown');assert.equal(w.getSelection().isCollapsed,true,'fresh pointer starts without a leftover selection');
cleanup();assert.equal(event('label','selectstart').defaultPrevented,false);dom.window.close();
// Actual volleyball handlers recover after a selection interrupts two touches.
const compiled=await build({entryPoints:['web/volley-controls.js'],bundle:true,write:false,format:'iife',globalName:'VC'});
const page=new JSDOM(fs.readFileSync('public/volley.html','utf8'),{runScripts:'outside-only'}),p=page.window,doc=p.document,sent=[];p.setInterval=()=>1;
for(const el of doc.querySelectorAll('button,[role=group]')){el.setPointerCapture=()=>{};el.releasePointerCapture=()=>{};el.getBoundingClientRect=()=>({left:0,top:0,width:200,height:200});}
p.eval(compiled.outputFiles[0].text+';window.VC=VC;');const controls=p.VC.installControls(m=>sent.push(m));
function pointer(id,type,pid,x=100,y=100){const e=new p.Event(type,{bubbles:true,cancelable:true});Object.assign(e,{pointerId:pid,clientX:x,clientY:y});doc.getElementById(id).dispatchEvent(e);}
pointer('move','pointerdown',1);pointer('move','pointermove',1,148,100);pointer('pass','pointerdown',2);assert.equal(sent.at(-1).x,1);assert.equal(sent.at(-1).pass,true);
const range=doc.createRange();range.selectNodeContents(doc.getElementById('identity'));p.getSelection().addRange(range);doc.dispatchEvent(new p.Event('selectionchange'));
assert.equal(sent.at(-1).x,0);assert.equal(sent.at(-1).pass,false);assert.equal(doc.querySelectorAll('.held').length,0);
pointer('move','pointerdown',3);pointer('move','pointermove',3,148,100);pointer('hit','pointerdown',4);assert.equal(sent.at(-1).x,1);assert.equal(sent.at(-1).hit,true,'fresh controls respond after selection interruption');
controls.stop();page.window.close();
const kart=makePage('play');try{
 const sent=[],kw=kart.w,kd=kw.document;kart.sockets[0].send=raw=>sent.push(JSON.parse(raw));
 kw.render({...lobby,phase:'game',selected:'kart',g:{...kartMenu,phase:'race',raceId:'selection-test'}},{...players[0],g:{racing:true,racer:true}});
 function pointer(id,type,pid){const el=kd.getElementById(id);el.setPointerCapture=()=>{};const e=new kw.Event(type,{bubbles:true,cancelable:true});Object.assign(e,{pointerId:pid,clientX:100,clientY:100,button:0});el.dispatchEvent(e);}
 pointer('kGas','pointerdown',20);assert.equal(sent.at(-1).g,true);
 const range=kd.createRange();range.selectNodeContents(kd.getElementById('kGas'));kw.getSelection().addRange(range);kd.dispatchEvent(new kw.Event('selectionchange'));
 assert.equal(kw.getSelection().isCollapsed,true);assert.equal(sent.at(-1).b,false);assert.equal(sent.at(-1).s,0,'actual kart controls release after text selection without defeating automatic acceleration');
 pointer('kGas','pointerdown',21);assert.equal(sent.at(-1).g,true,'fresh kart press works after selection recovery');assert.deepEqual(kart.errors,[]);
}finally{kart.close();}
console.log('PASS selection/callout/drag prevention, preserved text fields and room-code selection, and actual Kario Mart/Bolleyvall multitouch recovery');
