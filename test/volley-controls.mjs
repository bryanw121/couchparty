import assert from 'node:assert/strict';
import fs from 'node:fs';
import {build} from 'esbuild';
import {JSDOM} from 'jsdom';
import {decoratePage} from '../scripts/presentation.mjs';
const compiled=await build({entryPoints:['web/volley-controls.js'],bundle:true,write:false,format:'iife',globalName:'VolleyControls'});
const dom=new JSDOM(decoratePage(fs.readFileSync('public/volley.html','utf8')),{url:'https://review.invalid/volley',runScripts:'outside-only',pretendToBeVisual:true});
const w=dom.window,doc=w.document,sent=[];w.setInterval=()=>1;w.eval(compiled.outputFiles[0].text+';window.VolleyControls=VolleyControls;');
for(const el of doc.querySelectorAll('button,[role=group]')){el.setPointerCapture=()=>{};el.releasePointerCapture=()=>{};el.getBoundingClientRect=()=>({left:0,top:0,width:200,height:200});}
const controls=w.VolleyControls.installControls(m=>sent.push(m));
function pointer(id,type,pid,x=100,y=100){const e=new w.Event(type,{bubbles:true,cancelable:true});Object.assign(e,{pointerId:pid,clientX:x,clientY:y});doc.getElementById(id).dispatchEvent(e);}
pointer('move','pointerdown',1);pointer('move','pointermove',1,148,100);assert.equal(sent.at(-1).x,1);
pointer('hit','pointerdown',2);assert.equal(sent.at(-1).hit,true);assert.equal(sent.at(-1).x,1,'stick and action can be held with two fingers');
pointer('hit','pointerdown',3);pointer('hit','pointerup',3);assert.equal(sent.at(-1).hit,true,'unrelated finger cannot release another finger’s action');
pointer('hit','pointercancel',2);assert.equal(sent.at(-1).hit,false);assert.equal(sent.at(-1).x,1);
pointer('move','lostpointercapture',1);assert.equal(sent.at(-1).x,0);
pointer('aim','pointerdown',4,200,0);assert.equal(sent.at(-1).ax,1);assert.equal(sent.at(-1).az,-1);pointer('aim','pointerup',4);
pointer('jump','pointerdown',5);pointer('dive','pointerdown',6);w.dispatchEvent(new w.Event('blur'));assert.equal(sent.at(-1).jump,false);assert.equal(sent.at(-1).dive,false);assert.equal(doc.querySelectorAll('.held').length,0);
w.dispatchEvent(new w.KeyboardEvent('keydown',{key:'d'}));assert.equal(sent.at(-1).x,1);w.dispatchEvent(new w.KeyboardEvent('keyup',{key:'d'}));assert.equal(sent.at(-1).x,0);
controls.update({players:[],score:[0,0],target:7},{id:'spectator'});pointer('hit','pointerdown',7);assert.equal(sent.at(-1).hit,false,'spectator cannot activate buttons');
controls.update({players:[{id:'you',name:'You',bot:false,team:1}],score:[2,3],target:7},{id:'you',isHost:true});assert.match(doc.getElementById('identity').textContent,/CORAL/);
pointer('aim','pointerdown',9,200,0);assert.equal(sent.at(-1).ax,-1,'Coral aim mirrors court depth so dragging right still lands right');pointer('aim','pointerup',9);
pointer('set','pointerdown',8);w.dispatchEvent(new w.Event('resize'));assert.equal(sent.at(-1).set,false,'rotation clears held actions');
const serveState={phase:'serve',serverId:'you',serveRound:4,players:[{id:'you',name:'You',bot:false,team:1}],score:[2,3],target:7};
pointer('hit','pointerdown',10);controls.update(serveState,{id:'you',isHost:true});assert.equal(sent.at(-1).hit,false,'entering serve phase releases a previously held hit');assert.equal(sent.at(-1).serve,false);assert.equal(doc.getElementById('hit').textContent,'SERVE');assert.equal(doc.getElementById('hit').disabled,false);assert.equal(doc.getElementById('jump').disabled,true);assert.match(doc.getElementById('matchHint').textContent,/YOUR SERVE/);
pointer('hit','pointerdown',11);assert.equal(sent.at(-1).serve,true);assert.equal(sent.at(-1).serveRound,4);assert.equal(sent.at(-1).hit,false);pointer('hit','pointerup',11);assert.equal(sent.at(-1).serve,false);w.dispatchEvent(new w.KeyboardEvent('keydown',{key:'j'}));assert.equal(sent.at(-1).serve,true);w.dispatchEvent(new w.KeyboardEvent('keyup',{key:'j'}));assert.equal(sent.at(-1).serve,false);
controls.update({...serveState,serverId:'other',players:[...serveState.players,{id:'other',name:'Mia',bot:false,team:0}]},{id:'you'});assert.equal(doc.getElementById('hit').textContent,'WAIT');pointer('hit','pointerdown',12);assert.equal(sent.at(-1).serve,false,'non-server cannot press the disabled serve control');w.dispatchEvent(new w.KeyboardEvent('keydown',{key:'j'}));assert.equal(sent.at(-1).serve,false);
controls.update({...serveState,phase:'rally'},{id:'you'});assert.equal(doc.getElementById('hit').textContent,'HIT');assert.equal(doc.getElementById('jump').disabled,false);
controls.stop();w.close();console.log('PASS actual volleyball controls: concurrent touches, pointer ownership/cancel/lost capture, aiming, blur/rotation reset, keyboard release and spectator lockout');
