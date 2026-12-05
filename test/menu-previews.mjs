import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
import {page,lobby,players} from '../scripts/party-review-fixtures.mjs';
import {assetType,menuVideoResponse,gameAsset} from '../src/assets.js';
import {createHash} from 'node:crypto';
const provenance=JSON.parse(fs.readFileSync('public/menu-previews/model-provenance.json'));
for(const [file,expected] of Object.entries({...provenance.drivers,...provenance.inputs,...provenance.outputs,...provenance.gameplay})){
 assert.equal(createHash('sha256').update(fs.readFileSync(file)).digest('hex'),expected,'Re-render previews after model/art changes: '+file);
}
const games=[...lobby.games,{id:'volley',name:'Bolleyvall',min:1,max:4}];
for(const surface of ['tv','play']){
 const p=page(surface);try{
  const w=p.w,d=w.document,render=s=>surface==='tv'?w.reviewRender(s):w.render(s,{...players[0],g:null});
  render({...lobby,games});
  const root=d.getElementById(surface==='tv'?'tiles':'gameOpts'),videos=[...root.querySelectorAll('video')];
  assert.equal(videos.length,3);assert.equal(videos.filter(v=>v._reviewPlaying).length,1);
  assert.ok(videos[0].getAttribute('src'));assert.equal(videos[1].getAttribute('src'),null,'unselected films do not download');
  const selected=root.querySelector('[data-preview-game="poker"]');if(surface==='play')selected.focus();
  render({...lobby,games,players:[...players,{id:'extra',name:'Extra',connected:true}]});
  assert.equal(root.querySelector('video'),videos[0],'roster updates preserve playback and DOM');if(surface==='play')assert.equal(d.activeElement,selected,'roster updates preserve focus');
  const kart=root.querySelector('[data-preview-game="kart"]');kart.dispatchEvent(new w.Event('pointerover',{bubbles:true}));
  assert.equal(videos[0]._reviewPlaying,false);assert.equal(videos[1]._reviewPlaying,true,'hover overrides selected card');
  kart.dispatchEvent(new w.MouseEvent('pointerout',{bubbles:true,relatedTarget:root}));assert.equal(videos[0]._reviewPlaying,true,'leaving hover returns to selection/focus');
  selected.blur();render({...lobby,games,selected:'volley'});assert.equal(videos[2]._reviewPlaying,true);assert.equal(videos[0]._reviewPlaying,false);
  videos[2].dispatchEvent(new w.Event('error'));assert.equal(videos[2]._reviewPlaying,false);assert.equal(videos[2].classList.contains('is-playing'),false,'failed film keeps original artwork');
  render({...lobby,games,phase:'setup'});assert.ok(videos.every(v=>!v._reviewPlaying),'leaving game picker stops all previews');
  render({...lobby,games,selected:'kart'});assert.equal(videos[1]._reviewPlaying,true);
  Object.defineProperty(d,'hidden',{configurable:true,value:true});d.dispatchEvent(new w.Event('visibilitychange'));assert.ok(videos.every(v=>!v._reviewPlaying));
  Object.defineProperty(d,'hidden',{configurable:true,value:false});d.dispatchEvent(new w.Event('visibilitychange'));assert.equal(videos[1]._reviewPlaying,true);
  if(surface==='play'){w.render({...lobby,games},{...players[1],g:null,isHost:false});assert.ok(videos.every(v=>!v._reviewPlaying),'host transfer stops hidden picker');}
  assert.deepEqual(p.errors,[]);
 }finally{p.close();}
}
const dom=new JSDOM('<div id="menu"></div>',{runScripts:'outside-only',pretendToBeVisual:true}),w=dom.window;
const preference={matches:true,addEventListener(type,fn){this.changed=fn;}};
w.matchMedia=()=>preference;let plays=0;w.HTMLMediaElement.prototype.play=function(){plays++;return Promise.resolve();};w.HTMLMediaElement.prototype.pause=function(){};
w.eval(fs.readFileSync('public/menu-previews.js','utf8'));
w.CPMenuPreviews.render(w.document.getElementById('menu'),'<button data-preview-game="poker"><video data-preview-src="/film.mp4"></video></button>','poker',true);
assert.equal(plays,0);assert.equal(w.document.querySelector('video').src,'','reduced motion loads no video');
preference.matches=false;preference.changed();assert.equal(plays,1);
preference.matches=true;preference.changed();assert.equal(w.document.querySelector('video')._cpWanted,false);dom.window.close();
const data=Buffer.from('0123456789'),request=(range,method='GET')=>new Request('https://test.invalid/',{method,headers:range?{range}:{}});
for(const [range,status,body] of [[null,200,'0123456789'],['bytes=0-1',206,'01'],['bytes=5-',206,'56789'],['bytes=-3',206,'789'],['bytes=8-100',206,'89'],['bytes=10-',416,''],['bytes=5-2',416,''],['bytes=-0',416,''],['bytes=0-1,4-5',416,'']]){
 const r=menuVideoResponse(data,request(range),'public');assert.equal(r.status,status,range);assert.equal(await r.text(),body);assert.equal(r.headers.get('accept-ranges'),'bytes');
}
const localHead=menuVideoResponse(data,request('bytes=0-1','HEAD'),'public');assert.equal(localHead.headers.get('content-length'),'2');assert.equal(await localHead.text(),'');
for(const game of ['poker','kart','kart-50','kart-100','kart-150','volley']){assert.equal(assetType('public/menu-previews/'+game+'.mp4'),'video/mp4');const bytes=fs.readFileSync('public/menu-previews/'+game+'.mp4');assert.ok(bytes.includes(Buffer.from('ftyp')));assert.ok(bytes.includes(Buffer.from('moov')),'encoding completed');assert.ok(bytes.length<1500000,'small menu download');}
assert.equal(assetType('public/menu-previews/other.mp4'),null);
const original=globalThis.fetch;let fetched=0;try{
 globalThis.fetch=async()=>{fetched++;return new Response(data);};
 const url=new URL('https://test.invalid/game-assets/public/menu-previews/poker.mp4?ref=1234567');
 assert.equal((await gameAsset(url,request('bytes=0-1'))).status,206);
 const cached=await gameAsset(url,request('bytes=8-'));assert.equal(await cached.text(),'89');assert.equal(fetched,1,'range requests reuse the cached clip');
}finally{globalThis.fetch=original;}
console.log('PASS actual TV/phone picker fixtures: hover/focus/selection, lazy loading, stable roster updates, lifecycle/motion/error fallbacks; valid MP4s and Safari byte ranges/cache (not a browser playback test)');
