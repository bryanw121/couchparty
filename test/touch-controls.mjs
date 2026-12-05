import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
import {build} from 'esbuild';
const dom=new JSDOM('<div id="cluster"><button id="top">Drift</button><button id="right">Drive</button><button id="bottom">Brake</button><button id="left">Item</button></div>',{runScripts:'outside-only'}),w=dom.window,d=w.document;
w.eval(fs.readFileSync('public/touch-controls.js','utf8'));const {curve,sample,closest,fillActionGaps}=w.CPThumb;
assert.equal(curve(.04),0);assert.equal(curve(-.06),0);assert.equal(curve(1),1);assert.equal(curve(-1),-1);
let last=0;for(let x=0;x<=1;x+=.001){const current=curve(x);assert.ok(current>=last);assert.ok(current<=x+.00001);assert.ok(Math.abs(current+curve(-x))<1e-10);last=current;}
const origin={x:100,y:100};assert.equal(sample(102,102,origin,60).x,0);assert.equal(sample(400,100,origin,60).x,1);assert.equal(origin.x,340);assert.ok(sample(385,100,origin,60).x<.75,'15px return immediately reduces an overextended full-lock turn');assert.equal(sample(340,100,origin,60).x,0);
const diagonal=sample(60,60,{x:0,y:0},60);assert.ok(Math.abs(Math.hypot(diagonal.x,diagonal.y)-1)<1e-8,'diagonal speed is normalized');
const buttons=['top','right','bottom','left'].map(id=>d.getElementById(id));const centers=[[100,30],[170,100],[100,170],[30,100]],presses=[];
buttons.forEach((button,i)=>{button.getBoundingClientRect=()=>({left:centers[i][0]-35,top:centers[i][1]-35,width:70,height:70});button.addEventListener('pointerdown',e=>presses.push({id:button.id,pid:e.pointerId}));});
const cluster=d.getElementById('cluster');fillActionGaps(cluster,buttons);
function down(target,x,y,pointerId){const e=new w.Event('pointerdown',{bubbles:true,cancelable:true});Object.assign(e,{pointerId,clientX:x,clientY:y,button:0,buttons:1,pointerType:'touch',isPrimary:false});target.dispatchEvent(e);}
for(const [x,y,expected]of [[100,2,'top'],[198,100,'right'],[100,198,'bottom'],[2,100,'left'],[147,147,'right']]){const before=presses.length;down(cluster,x,y,12);assert.equal(presses.length,before+1);assert.equal(presses.at(-1).id,expected);assert.equal(presses.at(-1).pid,12);}
const before=presses.length;down(buttons[0],100,30,13);assert.equal(presses.length,before+1,'native button press is not duplicated');
for(const button of buttons)button.disabled=true;down(cluster,100,100,14);assert.equal(presses.length,before+1,'paused/disabled controls cannot activate through a gap');dom.window.close();
// Real Bolleyvall controller: oversized gaps dispatch exactly one owned action;
// moving/releasing outside it retains pointer ownership and clears cleanly.
const compiled=await build({entryPoints:['web/volley-controls.js'],bundle:true,write:false,format:'iife',globalName:'VC'});
const page=new JSDOM(fs.readFileSync('public/volley.html','utf8'),{runScripts:'outside-only'}),p=page.window,doc=p.document,sent=[];p.setInterval=()=>1;
for(const el of doc.querySelectorAll('button,[role=group]')){el.setPointerCapture=()=>{};el.releasePointerCapture=()=>{};el.getBoundingClientRect=()=>({left:0,top:0,width:200,height:200});}
p.eval(compiled.outputFiles[0].text+';window.VC=VC;');const controls=p.VC.installControls(m=>sent.push(m),{pauseButton:true});controls.update({phase:'rally',players:[{id:'you',name:'You',bot:false,team:0}],score:[0,0],target:7},{id:'you'});
assert.equal(doc.getElementById('aim').hidden,true,'the aiming card only appears in Motion mode');
const actionButtons=[...doc.querySelectorAll('[data-action]')];actionButtons.forEach((button,i)=>{button.getBoundingClientRect=()=>({left:i%2*100,top:Math.floor(i/2)*100,width:90,height:90});});
const gap=new p.Event('pointerdown',{bubbles:true,cancelable:true});Object.assign(gap,{pointerId:22,clientX:95,clientY:145,button:0,buttons:1,pointerType:'touch'});doc.querySelector('.actions').dispatchEvent(gap);assert.equal(sent.at(-1).pass,true,'tap in the gap activates the nearest real Pass control');
const slip=new p.Event('pointermove',{bubbles:true});Object.assign(slip,{pointerId:22,clientX:160,clientY:145,pointerType:'touch',buttons:1});doc.getElementById('pass').dispatchEvent(slip);assert.equal(sent.at(-1).pass,true);assert.equal(sent.at(-1).jump,false,'sliding away retains the original action');
const release=new p.Event('pointerup');Object.assign(release,{pointerId:22});p.dispatchEvent(release);assert.equal(sent.at(-1).pass,false,'window release clears a gap-originated action');
doc.getElementById('volleyPause').click();assert.equal(sent.at(-1).t,'game:pause');assert.equal(sent.at(-1).paused,true);
controls.stop();page.window.close();console.log('PASS gradual/dead-zone/full-range thumb response, overdrag reversal, normalized diagonals, one-action expanded hit zones, disabled controls and visible embedded Pause');
