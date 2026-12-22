import * as THREE from 'three';
import {createMatch,setInput,step,snapshot,matchResults} from '../src/games/volley-sim.js';
import {createVolleyMusic} from './volley-music.js';
import {servingPrompt} from './volley-serving.js';
import {createBallMarkers} from './volley-ball-markers.js';
import {installControls} from './volley-controls.js';
import {createAthlete,animateAthlete,loadAthleteTemplates} from './volley-skinned-athlete.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {loadProAthletes,createProAthlete,animateProAthlete} from './volley-pro-athlete.js';
import {loadProVenue,createProVenue,PLATE,PLATE_LIMIT,plateAngles,plateDirection} from './volley-pro-venue.js';
import {createVolleyEffects} from './volley-effects.js';
import {sampleShowcase} from './volley-showcase.js';

const sourceRef=new URL(document.currentScript?.src||location.href).searchParams.get('ref')||'main';
const animeModels=new URLSearchParams(location.search).get('models')!=='standard';
// Realistic look for everyone. The first look is the backup: ?look=classic asks for it, and a
// device that can't load or keep up with the new one gets it for the rest of the visit.
// ?look=real never falls back and shows the frame rate.
const look=new URLSearchParams(location.search).get('look');
const remembered=()=>{try{return sessionStorage.getItem('volley-look');}catch{return null;}};
const pro=look==='real'||look!=='classic'&&remembered()!=='classic';
function useClassic(reload){
  if(look==='real')return false;
  try{sessionStorage.setItem('volley-look','classic');}catch{return false;} // without storage a reload would loop
  if(reload)location.reload();
  return true;
}
const proUrl=f=>'/game-assets/public/volley-pro/'+f+'?ref='+encodeURIComponent(sourceRef);
async function startBeach(){
if(pro)document.body.classList.add('pro');
const $=id=>document.getElementById(id);
// Preview uses the same renderer/simulation without any network requests.
const embedded=document.body.classList.contains('tv'),preview=!!window.BEACH_PREVIEW;
const matchMusic=!embedded?createVolleyMusic(sourceRef):null;
let match=createMatch([{id:'you',name:'You',color:'#8fe9d0'}]),state=snapshot(match),latest=state;
let started=embedded,lastFrame=performance.now(),lastPacket=performance.now(),lastEvent=-1,eventAt=0,count=-1,showcase=false,showStart=0;
let audio=null,audioOn=false;
function unlock(){
  try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;if(!audio)audio=new C();audio.resume();audioOn=true;matchMusic?.setEnabled(true);$('sound').textContent='Sound on';$('sound').setAttribute('aria-pressed','true');}catch{}
}
window.CPVolleySound=unlock;
$('sound').onclick=()=>{if(audioOn){audioOn=false;matchMusic?.setEnabled(false);$('sound').textContent='Sound off';$('sound').setAttribute('aria-pressed','false');}else unlock();if(embedded)parent.postMessage({t:'volley:audio',enabled:audioOn},location.origin);};
function tone(f,d=.12,delay=0,volume=.08){
  if(!audioOn||audio?.state!=='running')return;
  const t=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain();
  o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.45,t+d);
  g.gain.setValueAtTime(volume,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+d+.01);
}
function sound(call){
  if(/ to serve$/.test(call)){tone(520,.12,0,.04);tone(780,.15,.09,.04);return;}
  if(/point/.test(call)){[660,830,990].forEach((f,i)=>tone(f,.2,i*.1,.09));return;}
  if(/Net/.test(call)){tone(95,.15);return;}
  if(/Perfect/.test(call)){tone(880,.09,.05,.06);tone(1320,.12,.11,.05);}
  tone(/spike/i.test(call)?165:/Block/.test(call)?230:330,.1,0,.13);
  if(!audioOn||audio?.state!=='running')return;
  const length=Math.floor(audio.sampleRate*.045),buffer=audio.createBuffer(1,length,audio.sampleRate),data=buffer.getChannelData(0);
  for(let i=0;i<length;i++)data[i]=(Math.random()*2-1)*(1-i/length)**2*.12;
  const src=audio.createBufferSource();src.buffer=buffer;src.connect(audio.destination);src.start();
}
let renderer;
try{
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});
}catch{
  $('error').hidden=false;$('error').innerHTML='Bolleyvall needs WebGL 2 for its 3D court. Try a newer browser or a laptop on your TV. <a href="/tv">Back to CouchParty</a>';
  throw new Error('Bolleyvall: WebGL 2 unavailable');
}
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
$('court').appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color('#9bd9da');scene.fog=new THREE.Fog('#afdfe0',38,85);
// The classic set is parked off-scene when the realistic one is on.
const set=pro?new THREE.Group():scene;
const camera=new THREE.PerspectiveCamera(40,1,.1,pro?3000:150);camera.position.set(0,19,23);camera.lookAt(0,0,0);
set.add(new THREE.HemisphereLight('#fff1d9','#438e91',1.65));
const sun=new THREE.DirectionalLight('#ffedbf',3.5);sun.position.set(-12,22,8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-18;sun.shadow.camera.right=18;sun.shadow.camera.top=13;sun.shadow.camera.bottom=-13;sun.shadow.normalBias=.04;set.add(sun);
const rim=new THREE.DirectionalLight('#a2e5ef',1.3);rim.position.set(4,6,-12);set.add(rim);
const material=(color,roughness=.8)=>new THREE.MeshStandardMaterial({color,roughness});
const sand=material('#f4cc91'),line=material('#fff5d8'),mint=material('#38b8aa'),coral=material('#f37e59'),wood=material('#957056'),navy=material('#173d53');
function mesh(geo,mat,parent=set,x=0,y=0,z=0){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function box(w,h,d,mat,parent=set,x=0,y=0,z=0){return mesh(new THREE.BoxGeometry(w,h,d),mat,parent,x,y,z);}
function sphere(r,mat,parent=set,x=0,y=0,z=0){return mesh(new THREE.SphereGeometry(r,20,14),mat,parent,x,y,z);}
function cylinder(r1,r2,h,mat,parent=set,x=0,y=0,z=0){return mesh(new THREE.CylinderGeometry(r1,r2,h,12),mat,parent,x,y,z);}
// Procedural sand: a fine grain with broad wind marks, not a repeating flat fill.
let seed=873;const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
const grain=document.createElement('canvas');grain.width=256;grain.height=256;const gc=grain.getContext('2d');gc.fillStyle='#edca94';gc.fillRect(0,0,256,256);
for(let i=0;i<15000;i++){gc.fillStyle=i%2?'#fff4d32c':'#835a3225';gc.fillRect(rand()*256,rand()*256,1,1);}
for(let i=0;i<24;i++){gc.strokeStyle='#fff7d822';gc.beginPath();gc.ellipse(rand()*256,rand()*256,50,5,-.2,0,Math.PI*2);gc.stroke();}
const tex=new THREE.CanvasTexture(grain);tex.colorSpace=THREE.SRGBColorSpace;tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(5,4);sand.map=tex;
// Fine, low-amplitude relief keeps grain from reading as large dark blotches.
sand.bumpMap=tex;sand.bumpScale=.018;
box(37,.5,25,sand,set,0,-.32,0);
const ocean=material('#54bfc6',.28);box(180,.2,180,ocean,set,0,-.8,-30);
const waves=[];
for(let i=0;i<8;i++)waves.push(box(90,.02,.11,material(i%2?'#abe2d5':'#82d4d1'),set,0,-.67,-15-i*3));
// Bright court ribbons and painted team end-zones.
for(const z of [-4.5,4.5])box(18.1,.035,.09,line,set,0,.015,z);
for(const x of [-9,9])box(.09,.035,9,line,set,x,.015,0);
for(const x of [-3,3])box(.05,.025,9,line,set,x,.01,0);
box(.9,.025,9,mint,set,-9.6,.01,0);box(.9,.025,9,coral,set,9.6,.01,0);
// Actual mesh net: crossed strands, tape, sleeved poles and antennae.
for(const z of [-5,5]){cylinder(.075,.1,2.9,navy,set,0,1.45,z);cylinder(.21,.21,1.5,z<0?mint:coral,set,0,.75,z);cylinder(.02,.02,.8,line,set,0,2.9,z*.93);}
box(.055,.12,10,line,set,0,2.4,0);box(.035,.04,10,line,set,0,.9,0);
const strands=new THREE.BufferGeometry(),verts=[];
for(let z=-5;z<=5;z+=.28)verts.push(0,.9,z,0,2.4,z);
for(let y=.9;y<=2.4;y+=.22)verts.push(0,y,-5,0,y,5);
strands.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));set.add(new THREE.LineSegments(strands,new THREE.LineBasicMaterial({color:'#244d56',transparent:true,opacity:.55})));
// A small original beach club around the playable space.
const foliage=[];
function palm(x,z,height){
  const g=new THREE.Group();g.position.set(x,0,z);set.add(g);
  const trunk=cylinder(.12,.24,height,wood,g,0,height/2,0);trunk.rotation.z=.1;
  for(let i=0;i<7;i++){
    const leaf=new THREE.Group();leaf.position.set(-height*.05,height,0);leaf.rotation.y=i*Math.PI*2/7;g.add(leaf);
    foliage.push({leaf,phase:i+x});
    const shape=new THREE.Shape();shape.moveTo(0,0);shape.quadraticCurveTo(.6,1.5,0,3);shape.quadraticCurveTo(-.6,1.5,0,0);
    const blade=mesh(new THREE.ShapeGeometry(shape,6),new THREE.MeshStandardMaterial({color:i%2?'#377d59':'#4b9d62',side:THREE.DoubleSide}),leaf,0,0,0);blade.rotation.x=-1.1;blade.rotation.z=.25;
  }
}
palm(-14,-7,5.4);palm(14,-8,6);palm(-16,5,4.8);palm(17,6,5.3);
function umbrella(x,z,color){
  cylinder(.04,.04,2.3,line,set,x,1.15,z);
  const g=new THREE.Group();g.position.set(x,2.3,z);set.add(g);
  const cap=mesh(new THREE.ConeGeometry(1.5,.65,12,1,true),new THREE.MeshStandardMaterial({color,side:THREE.DoubleSide}),g,0,.12,0);cap.rotation.y=.1;
  box(1,.12,1.9,line,set,x,.2,z+1.2);box(.85,.1,1.75,material(color),set,x,.29,z+1.2);
}
umbrella(-11.5,-7,'#f1aa72');umbrella(11.8,-7,'#73c8bd');umbrella(-13,7,'#829dd3');
box(3,2.5,2.5,material('#f5e6c6'),set,16,1.25,-9);box(3.8,.2,3.2,coral,set,16,2.6,-9);box(1.2,1.3,.06,mint,set,16,1.2,-7.72);
for(let i=0;i<5;i++){const hill=sphere(5+i,material(i%2?'#76b9a7':'#64a3a0'),set,-32+i*16,-1,-34-i%2*9);hill.scale.y=.45;}
// A compact beach-club stand gives the court a place and a crowd without
// surrounding the play area with expensive full character rigs.
box(12,.35,1.6,wood,set,0,.18,-8.2);box(12,.35,1.6,wood,set,0,.53,-9.2);
const crowd=[];
for(let i=0;i<8;i++){
  const x=-5+i*1.4,z=-8.6-(i%2)*.7,g=new THREE.Group();g.position.set(x,.65,z);set.add(g);
  const shirt=material(['#db8f71','#6c9fb2','#e9c17b','#7ca78b'][i%4]);
  const body=sphere(.23,shirt,g,0,.2,0);body.scale.y=1.3;
  sphere(.17,material(i%2?'#ae7958':'#e4b990'),g,0,.65,0);
  const arms=[];for(const sign of [-1,1]){const a=box(.08,.32,.08,shirt,g,sign*.28,.35,0);a.rotation.z=sign*.4;arms.push(a);}crowd.push({g,arms});
}
const sign=document.createElement('canvas');sign.width=1024;sign.height=128;const signCtx=sign.getContext('2d');signCtx.fillStyle='#1c6170';signCtx.fillRect(0,0,1024,128);signCtx.fillStyle='#f6cf8a';for(let i=0;i<8;i++){signCtx.beginPath();signCtx.moveTo(i*160,0);signCtx.lineTo(i*160+35,0);signCtx.lineTo(i*160-35,128);signCtx.lineTo(i*160-70,128);signCtx.fill();}signCtx.fillStyle='#fff7d9';signCtx.font='italic 900 70px Arial';signCtx.textAlign='center';signCtx.fillText('BOLLEYVALL  /  COUCHPARTY',512,90);
const signMap=new THREE.CanvasTexture(sign);signMap.colorSpace=THREE.SRGBColorSpace;
mesh(new THREE.PlaneGeometry(12,.95),new THREE.MeshStandardMaterial({map:signMap,roughness:.8}),set,0,.55,-6.7);
// Warm translucent contact shadows keep feet and the ball grounded.
const shadowCanvas=document.createElement('canvas');shadowCanvas.width=64;shadowCanvas.height=64;const sc=shadowCanvas.getContext('2d'),sg=sc.createRadialGradient(32,32,0,32,32,32);sg.addColorStop(0,'#1b44396b');sg.addColorStop(1,'#1b443900');sc.fillStyle=sg;sc.fillRect(0,0,64,64);const shadowMap=new THREE.CanvasTexture(shadowCanvas);
function blob(r){const m=mesh(new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false}),scene,0,.04,0);m.rotation.x=-Math.PI/2;m.castShadow=false;return m;}
function proLabel(text,team,highlight){
  // Small broadcast tag: team tick, name, nothing else.
  const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.font='800 46px system-ui, Arial';const t=text.slice(0,14).toUpperCase(),w=Math.min(470,g.measureText(t).width+(highlight?56:70)),x=256-w/2,main=team?'#f0532d':'#12a594';
  g.fillStyle=highlight?main:'#0d141ccc';g.beginPath();g.roundRect(x,30,w,72,12);g.fill();if(!highlight){g.fillStyle=main;g.beginPath();g.roundRect(x,30,14,72,[12,0,0,12]);g.fill();}
  g.fillStyle='#fff';g.textAlign='center';g.fillText(t,256+(highlight?0:6),83);g.fillStyle=highlight?main:'#0d141ccc';g.beginPath();g.moveTo(240,30);g.lineTo(272,30);g.lineTo(256,8);g.fill();
  const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map,depthTest:false,toneMapped:false}));sprite.scale.set(1.9,.475,1);return sprite;
}
function label(text,color,highlight=false,p=null){
  if(pro&&p)return proLabel(p.name,p.team,highlight);
  const c=document.createElement('canvas');c.width=256;c.height=64;const ctx=c.getContext('2d');ctx.fillStyle=highlight?color:'#153c48e8';if(highlight)color='#153c48';ctx.beginPath();ctx.roundRect(1,1,254,62,22);ctx.fill();ctx.fillStyle=color;ctx.font='800 28px system-ui';ctx.textAlign='center';ctx.fillText(text.slice(0,17),128,42);
  const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map,depthTest:false}));sprite.scale.set(2.2,.55,1);return sprite;
}
function playerCaption(p,i,time,receiver){const cue=p.queuedShot||(time-p.actionAt<.5&&p.action!=='ready'?p.action:null);if(!cue&&receiver===p.id)return p.name.toUpperCase()+"'S BALL";return (cue?cue.toUpperCase()+' · ':'')+(i+1)+' '+p.name+(p.bot?' · CPU':'');}
function avatar(p,i){
  const athlete=pro?createProAthlete(p,i,athleteTemplates):createAthlete(p,i,athleteTemplates);scene.add(athlete.root);
  const caption=playerCaption(p,i,state.time,null),name=label(caption,p.team?'#ffc4a9':'#a0f0d7',false,p);scene.add(name);
  return {...athlete,shadow:blob(.85),name,tag:caption};
}
$('error').hidden=false;$('error').textContent='Loading detailed Blender players…';
$('begin').disabled=true;$('watchMoves').disabled=true;
const [athleteTemplates,venueAssets]=pro?await Promise.all([loadProAthletes(new GLTFLoader(),proUrl),loadProVenue(proUrl)]):[await loadAthleteTemplates(new GLTFLoader(),sourceRef,animeModels?'anime':'standard'),null];
const venue=pro?createProVenue(scene,renderer,venueAssets,matchMedia('(prefers-reduced-motion: reduce)').matches):null;
if(pro){renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.8;renderer.shadowMap.type=THREE.PCFShadowMap;}
$('error').textContent='Getting the court ready…';
const avatars=state.players.map(avatar);
let ballMat=material('#fff3ce',.42);
const paint=document.createElement('canvas');paint.width=512;paint.height=256;const pc=paint.getContext('2d');pc.fillStyle='#fff6db';pc.fillRect(0,0,512,256);
for(let i=0;i<6;i++){pc.fillStyle=i%2?'#efb537':'#236b88';pc.beginPath();pc.moveTo(i*86-20,0);pc.bezierCurveTo(i*86+95,70,i*86-45,175,i*86+68,256);pc.lineTo(i*86+103,256);pc.bezierCurveTo(i*86-10,175,i*86+130,70,i*86+15,0);pc.fill();}
ballMat.map=new THREE.CanvasTexture(paint);ballMat.map.colorSpace=THREE.SRGBColorSpace;
if(pro)ballMat=venue.ballMaterial;
const ball=mesh(new THREE.SphereGeometry(pro?.18:animeModels?.16:.24,pro?40:20,pro?28:14),ballMat,scene),ballMarkers=createBallMarkers(scene,shadowMap);
const effects=createVolleyEffects(scene,pro);
// A queued human hit shows its aim on the far court in the hitter's team colour.
const aimMarks=state.players.map(p=>{const m=new THREE.Mesh(new THREE.RingGeometry(.5,.82,40),new THREE.MeshBasicMaterial({color:p.team?'#ff936f':'#6ce3d4',transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.y=.07;m.visible=false;scene.add(m);return m;});
function updateAimMarks(now){latest.players.forEach((p,i)=>{const m=aimMarks[i],a=p.aim;m.visible=!!a&&latest.phase==='rally'&&!showcase;if(!m.visible)return;const dir=p.team===0?1:-1;m.position.x=dir*(4.7+Math.max(-1,Math.min(1,a.ax))*2.8);m.position.z=Math.max(-1,Math.min(1,a.az))*3.6;m.scale.setScalar(1+.08*Math.sin(now*.012));});}
const controls=!embedded?installControls(m=>{
  if(m.t==='volley:quit'){started=false;showcase=false;matchMusic?.setPhase('menu');$('matchResults').hidden=true;document.body.classList.remove('showcase');match=createMatch([{id:'you',name:'You'}]);latest=snapshot(match);state=latest;$('help').style.display='flex';$('begin').textContent='Play again';$('exit').textContent='Menu';return;}
  setInput(match,'you',m);
}):null;
const soloPause=!embedded&&window.CPGamePause?window.CPGamePause({container:$('controls').querySelector('.control-head'),reset:()=>controls?.reset(),send:m=>{
  if(m.t==='game:pause'){match.paused=m.paused;match.serveRequested=false;for(const p of match.players){p.input={};p.previous={};p.buffer=0;p.vx=p.vz=0;}controls?.reset();latest=snapshot(match);accumulator=0;}
}}):null;
$('begin').onclick=()=>{controls?.reset();showcase=false;document.body.classList.remove('showcase');match=createMatch([{id:'you',name:'You'}]);latest=snapshot(match);state=latest;started=true;lastEvent=-1;$('matchResults').hidden=true;$('help').style.display='none';matchMusic?.setPhase('countdown');unlock();};
$('rematch').onclick=()=>$('begin').click();
$('resultsMenu').onclick=()=>{controls?.reset();started=false;matchMusic?.setPhase('menu');$('matchResults').hidden=true;$('help').style.display='flex';};
$('watchMoves').onclick=()=>{controls?.reset();matchMusic?.setPhase('menu');showcase=true;showStart=performance.now();started=false;document.body.classList.add('showcase');$('help').style.display='none';$('exit').textContent='Play instead';};
let rosterKey='';
// Broadcast-style status: serving team, touches on the ball's side, match point.
function hud(g){
  const server=g.players.find(p=>p.id===g.serverId),serving=g.phase==='serve'?server?.team:-1;
  $('tvServeMint').classList.toggle('on',serving===0);$('tvServeCoral').classList.toggle('on',serving===1);
  const mp=g.matchPoint??-1,tag=$('tvMatchPoint');tag.hidden=!(mp>=0&&(g.phase==='serve'||g.phase==='rally'));tag.textContent='MATCH POINT · '+(mp===0?'MINT':'CORAL');
  const t=$('tvTouches'),team=g.touchTeam,count=g.phase==='rally'&&team>=0?g.touches||0:0;
  t.className='tv-touches '+(count?team?'coral':'mint':'idle');t.firstChild.textContent=count?(team?'CORAL':'MINT')+' TOUCH':'';
  [...t.querySelectorAll('i')].forEach((d,i)=>d.classList.toggle('on',i<count));
}
function accept(g){latest=g;lastPacket=performance.now();}
if(embedded){
  window.addEventListener('message',e=>{if(e.source!==parent||e.origin!==location.origin)return;if(e.data?.t==='volley:state')accept(e.data.g);});
}
// The TV camera: fixed tripod, the operator pans and zooms to keep the players and the ball framed.
const proView={x:0,y:0,h:0},proPoint=new THREE.Vector3(),proAngle=new THREE.Vector2();
function followPlay(dt,g){
  let x0=9,x1=-9,y0=9,y1=-9;const add=(x,y,z)=>{plateAngles(proPoint.set(x,y,z),proAngle);x0=Math.min(x0,proAngle.x);x1=Math.max(x1,proAngle.x);y0=Math.min(y0,proAngle.y);y1=Math.max(y1,proAngle.y);};
  const upright=camera.aspect<1.3;
  {for(const p of g.players){add(p.x-.7,0,p.z+.5);add(p.x+.7,p.y+2.5,p.z);}add(g.ball.x,Math.min(g.ball.y+.4,7),g.ball.z);add(-3.2,0,4.6);add(3.2,2.8,-4.5);}
  const pad=upright?1.02:1.1,limitX=PLATE_LIMIT.x*.985,limitY=PLATE_LIMIT.y*.985;
  let h=Math.max((y1-y0)/2*1.2,(x1-x0)/2*pad/camera.aspect);
  if(!upright)h=Math.min(Math.max(h,.165),limitY,limitX/camera.aspect);
  let x=(x0+x1)/2,y=(y0+y1)/2+(upright?0:h*.02);
  if(!upright){x=THREE.MathUtils.clamp(x,-limitX+h*camera.aspect,limitX-h*camera.aspect);y=THREE.MathUtils.clamp(y,-limitY+h,limitY-h);}
  const snap=!proView.h||reduced&&upright,ease=r=>snap?1:1-Math.exp(-r*dt),slow=reduced?.5:1;
  // Widen quickly, tighten slowly: nobody leaves the frame and the picture never hunts.
  proView.x+=(x-proView.x)*ease(1.7*slow);proView.y+=(y-proView.y)*ease(1.5*slow);proView.h+=(h-proView.h)*ease((h>proView.h?2.6:.55)*slow);
  camera.position.copy(PLATE.cam);camera.lookAt(plateDirection(proView.x,proView.y,proPoint));
  // Edges of a panned view reach a little further than the flat plate angles suggest.
  const fov=2*Math.atan(proView.h/(1+proView.x*proView.x+proView.y*proView.y))*180/Math.PI;if(Math.abs(fov-camera.fov)>.001){camera.fov=fov;camera.updateProjectionMatrix();}
}
function resize(){
  const w=$('court').clientWidth,h=$('court').clientHeight;if(!w||!h)return;
  renderer.setSize(w,h,false);camera.aspect=w/h;
  // The whole court remains visible in the portrait phone test preview.
  const distance=camera.aspect<1.3?30/Math.max(.5,camera.aspect):24;
  camera.position.set(distance*.22,distance*.66,distance*.75);camera.lookAt(0,.3,0);camera.updateProjectionMatrix();
  if(pro){proView.h=0;if(camera.aspect<1.6)venue?.wide();}
}
new ResizeObserver(resize).observe($('court'));resize();
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let fpsFrames=0,fpsSince=performance.now();const fpsTag=look==='real'&&embedded?document.createElement('div'):null;if(fpsTag){fpsTag.id='fps';$('beach').appendChild(fpsTag);}
let sandPhase='',accumulator=0,presentationClock=0,servedAt=-1e9,heroShot=false,slow=0,quality=0,crawl=0;const served=new THREE.Vector3();
function draw(now){
  const dt=Math.max(0,Math.min(.1,(now-lastFrame)/1000));lastFrame=now;
  if(showcase)latest=sampleShowcase((now-showStart)/1000);
  else if(!embedded&&started){accumulator+=dt;let n=0;while(accumulator>=1/60&&n++<6){step(match,1/60);accumulator-=1/60;}latest=snapshot(match);}
  if(!embedded){controls.update(latest,{id:'you',isHost:false});}
  soloPause?.update({phase:started?'game':'lobby',g:latest,paused:!!latest.paused,pausedBy:latest.paused?'you':null,players:[{id:'you',name:'You'}]},{id:'you',isHost:true});
  // Exponential smoothing only on the display; collision/scoring stay authoritative.
  const a=embedded?1-Math.exp(-20*dt):1;
  state={...latest,ball:{...latest.ball,x:THREE.MathUtils.lerp(state.ball.x,latest.ball.x,a),y:THREE.MathUtils.lerp(state.ball.y,latest.ball.y,a),z:THREE.MathUtils.lerp(state.ball.z,latest.ball.z,a)},players:latest.players.map((p,i)=>({...p,x:THREE.MathUtils.lerp(state.players[i].x,p.x,a),y:THREE.MathUtils.lerp(state.players[i].y,p.y,a),z:THREE.MathUtils.lerp(state.players[i].z,p.z,a)}))};
  if(latest.event!==lastEvent){lastEvent=latest.event;eventAt=now;if(started)sound(latest.call);}
  const c=latest.phase==='countdown'?Math.ceil(latest.phaseTime):0;
  if(c!==count){count=c;if(c&&started)tone(500,.12);}
  $('count').textContent=started?(c||''):'';
  $('scoreMint').textContent=latest.score[0];$('scoreCoral').textContent=latest.score[1];
  $('call').textContent=latest.paused?'Paused':embedded&&now-lastPacket>1600?'Connection paused · reconnecting…':latest.phase==='finished'?(latest.winner===0?'Mint':'Coral')+' wins!':servingPrompt(latest,embedded?null:'you').call;
  $('call').style.opacity=showcase||latest.phase==='finished'||latest.phase==='point'||latest.phase==='serve'||now-eventAt<1100||embedded&&now-lastPacket>1600?'1':'0';
  if(latest.phase==='finished'&&!embedded&&started){started=false;controls?.reset();$('help').style.display='none';$('matchResults').hidden=false;$('resultTitle').textContent=(latest.winner===0?'Mint':'Coral')+' wins!';$('resultStats').innerHTML=CPVolleyResults.render(matchResults(match),'you');$('begin').textContent='Play again';}
  matchMusic?.setPhase(latest.paused?'paused':latest.phase==='finished'&&!$('matchResults').hidden?'finished':started?latest.phase:'menu');
  const rk=latest.players.map(p=>p.id+p.name+p.bot).join('|');
  if(rk!==rosterKey){rosterKey=rk;$('roster').replaceChildren(...[0,1].map(t=>{const group=document.createElement('div');for(const [i,p] of latest.players.entries())if(p.team===t){const span=document.createElement('span');span.textContent=(i+1)+' '+p.name+(p.bot?' · CPU':'');group.appendChild(span);}return group;}));}
  const wantedClock=latest.time+(latest.paused?0:embedded?Math.min(.08,(now-lastPacket)/1000):latest.phase==='finished'?(now-eventAt)/1000:0);
  presentationClock=embedded&&wantedClock>=presentationClock-.5?Math.max(presentationClock,wantedClock):wantedClock;
  if(showcase){
    const p=state.players[0],fit=Math.max(1,.85/camera.aspect),close=pro?new THREE.Vector3(p.x+2.4*fit*Math.sign(p.x||1),p.y+1.9*fit,p.z+5.4*fit):new THREE.Vector3(p.x+3.3*fit,p.y+2.3*fit,p.z+3.6*fit); // stay on the player's side of the net
   
    if(pro&&camera.fov!==40){camera.fov=40;camera.updateProjectionMatrix();}
    camera.position.lerp(close,reduced?1:1-Math.exp(-5.5*dt));camera.lookAt(p.x,p.y+1.1,p.z);
  }
  state.players.forEach((p,i)=>{
    const v=avatars[i],clock=presentationClock;
    v.root.visible=!showcase||i===0;v.name.visible=!showcase;v.shadow.visible=!showcase||i===0;
    (pro?animateProAthlete:animateAthlete)(v,p,state,clock,embedded&&now-lastPacket>1600?0:dt,reduced);
    if(!reduced){
      if(clock>=p.actionAt&&p.actionAt>v.motion.lastAction){v.motion.lastAction=p.actionAt;if(clock-p.actionAt<.6&&p.contact&&p.action!=='Serve')effects.burst(p.contact.x,p.contact.y,p.contact.z);}
      if(p.landAt>v.motion.lastLand){v.motion.lastLand=p.landAt;if(clock-p.landAt<.4)effects.burst(p.x,.08,p.z,true);}
      if(p.diveAt>v.motion.lastDive){v.motion.lastDive=p.diveAt;if(clock-p.diveAt<.4)effects.burst(p.x,.1,p.z,true);}
    }
    if(pro)v.shadow.visible=false;v.shadow.position.set(p.x,.045,p.z);v.shadow.material.opacity=Math.max(.18,1-p.y*.17);
    // Realistic tags sit on the sand at the feet, clear of the ball and hands.
    const placeName=()=>pro?v.name.position.set(v.root.position.x,-.12,v.root.position.z+.35):v.name.position.set(v.root.position.x,v.root.position.y+2.8,v.root.position.z);placeName();
    const caption=playerCaption(p,i,latest.time,latest.receiver);if(v.tag!==caption){v.name.material.map.dispose();v.name.material.dispose();scene.remove(v.name);v.name=label(caption,p.team?'#ffc4a9':'#a0f0d7',/'S BALL$/.test(caption),p);placeName();scene.add(v.name);v.tag=caption;}
  });
  ball.position.set(state.ball.x,state.ball.y,state.ball.z);
  if(pro){
    // Sand flies where the ball lands and off running feet.
    if(sandPhase==='rally'&&latest.phase!=='rally'&&latest.ball.y<.7&&!reduced)effects.burst(latest.ball.x,.05,latest.ball.z,true,1.9,110);
    sandPhase=latest.phase;
    if(!reduced)avatars.forEach((v,i)=>v.legs.forEach((l,k)=>{l.toe.getWorldPosition(proPoint);const m=v.motion,high=proPoint.y>.13,was=m['up'+k];m['up'+k]=high||was&&proPoint.y>.075;if(was&&!m['up'+k]&&m.move>.45&&!showcase&&state.players[i].y<.05)effects.burst(proPoint.x,.03,proPoint.z,true,.55,14);}));
    // The server rests the ball on the palm, then it leaves the hand smoothly.
    const holder=avatars.find(v=>v.ballHold);if(holder){served.copy(holder.ballHold);servedAt=now;}
    const w=holder?1:Math.max(0,1-(now-servedAt)/160);if(w>0)ball.position.lerp(served,w);
    const over=latest.phase==='point'||latest.phase==='finished',smash=/spike|block|save/i.test(latest.call)&&now-eventAt<900;
    venue.update(dt,over?1:smash?.45:0,latest.call==='Net!'?(now-eventAt)/1000:9,heroShot||!!showcase);
    avatars.forEach((v,i)=>v.legs.forEach((l,k)=>{const f=venue.feet[i*2+k];if(!v.root.visible){f.set(0,9,0,.2);return;}l.toe.getWorldPosition(proPoint);f.x=proPoint.x;f.z=proPoint.z;l.c.getWorldPosition(proPoint);f.x=(f.x+proPoint.x)/2;f.z=(f.z+proPoint.z)/2;f.y=proPoint.y-.09;f.w=.2;}));venue.feet[8].set(ball.position.x,ball.position.y-.18,ball.position.z,.2);
    if(!showcase&&!heroShot)followPlay(dt,state);
    // Between points nothing is in play, so cut to the scorer like TV does.
    const hero=latest.phase==='point'&&latest.phaseTime<1.6&&latest.phaseTime>.4&&!reduced&&!showcase?avatars[latest.players.reduce((best,p,i)=>p.team===latest.serving&&(best<0||p.actionAt>latest.players[best].actionAt)?i:best,-1)]:null;
    if(hero){
      const r=hero.root.position,side=r.x<0?1:-1,k=1.6-latest.phaseTime;
      camera.position.set(r.x+side*(2.5-k*.2),r.y+1.25,r.z+3.1-k*.25);camera.lookAt(r.x,r.y+1.42,r.z);
    }
    if(!!hero!==heroShot){heroShot=!!hero;if(heroShot){camera.fov=30;camera.updateProjectionMatrix();}else followPlay(0,state);}
    if(heroShot)for(const v of avatars)v.name.visible=false;
  }if(!reduced){ball.rotation.x+=dt*state.ball.vz*1.4;ball.rotation.z-=dt*state.ball.vx*1.4;}
  if(!reduced){for(const {leaf,phase}of foliage)leaf.rotation.z=Math.sin(now*.0012+phase)*.055;waves.forEach((w,i)=>w.position.z=-15-i*3+Math.sin(now*.00065+i)*.35);}
  if(!reduced)crowd.forEach(({arms},i)=>arms.forEach((arm,j)=>arm.rotation.z=(j?1:-1)*(.55+(latest.phase==='point'?.8:.15)*Math.sin(now*.006+i))));
  const netAge=(now-eventAt)/1000,netHit=latest.call==='Net!'&&!reduced&&netAge<.6;
  for(let i=0;i<verts.length;i+=3)strands.attributes.position.array[i]=netHit?Math.sin(verts[i+2]*4+verts[i+1]*3-netAge*35)*.09*Math.exp(-netAge*7):0;
  strands.attributes.position.needsUpdate=true;
  effects.update(dt,state,camera,reduced);
  ballMarkers.update(state.ball,latest.phase,started&&!showcase);
  if(pro){ballMarkers.outline.visible=ballMarkers.shadow.visible=false;ballMarkers.ring.material.color.set('#ffd23f');ballMarkers.ring.material.toneMapped=false;}
  updateAimMarks(now);
  hud(latest);
  // Weaker TVs: drop resolution, then shadow detail, until frames keep up.
  if(pro&&!document.hidden){slow=dt>.024?slow+1:Math.max(0,slow-2);if(slow>70&&quality<3){slow=0;quality++;renderer.setPixelRatio([1,1,.8,.6][quality]*Math.min(1,devicePixelRatio||1));if(quality===2){venue.sun.shadow.mapSize.set(1024,1024);venue.sun.shadow.map?.dispose();venue.sun.shadow.map=null;}resize();}}
  // Still under about 20 frames a second at the lowest detail: use the first look instead.
  // Solo keeps the current game and switches on the next visit.
  if(pro&&!document.hidden&&quality===3&&crawl>=0){crawl=dt>.048?crawl+1:Math.max(0,crawl-2);if(crawl>80){crawl=-1;useClassic(embedded);}}
  // With ?look=real, show how smoothly this TV runs it.
  if(fpsTag){fpsFrames++;if(now-fpsSince>=1000){fpsTag.textContent=Math.round(fpsFrames*1000/(now-fpsSince))+' fps'+(quality?' · detail -'+quality:'');fpsFrames=0;fpsSince=now;}}
  renderer.render(scene,camera);requestAnimationFrame(draw);
}
document.addEventListener('visibilitychange',()=>{matchMusic?.setHidden(document.hidden);if(document.hidden)controls?.reset();else{lastFrame=performance.now();accumulator=0;}});
window.addEventListener('pagehide',()=>{matchMusic?.dispose();controls?.stop();renderer.dispose();audio?.close();});
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();controls?.reset();$('error').hidden=false;$('error').textContent='The 3D view was interrupted. Reload this page to return to the court.';});
if(preview){$('exit').textContent='Restart';}
if(renderer.compileAsync)await renderer.compileAsync(scene,camera);
$('error').hidden=true;$('begin').disabled=false;$('watchMoves').disabled=false;
if(pro)window.CPVolleyInfo=()=>({...renderer.info.render,textures:renderer.info.memory.textures,quality});
requestAnimationFrame(draw);
if(embedded)parent.postMessage({t:'volley:ready'},location.origin);
}
window.CPVolleyReady=startBeach().catch(error=>{if(pro&&!String(error.message).includes('WebGL')&&useClassic(true))return;const el=document.getElementById('error');el.hidden=false;if(!String(error.message).includes('WebGL'))el.textContent='The detailed players could not load. Reload to try again.';throw error;});
