// DOM fixtures execute the real page render functions without a browser or network.
// jsdom is a development dependency; it is not shipped in the game bundles.
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {decoratePage} from './presentation.mjs';
import {DRIVERS} from '../src/games/kart-roster.js';
import {MODES,SPEEDS,COURSES} from '../src/games/kart.js';
import {OPTIONS as POKER_OPTIONS} from '../src/games/poker.js';
const require=createRequire(import.meta.url),{JSDOM,VirtualConsole}=require('jsdom');
export const players=[{id:'p1',name:'Bryan',color:'#f2c887',connected:true,isHost:true},{id:'p2',name:'Mia',color:'#a6edcc',connected:true},{id:'p3',name:'Dev',color:'#e9a4b9',connected:true}];
export const lobby={phase:'lobby',code:'PLAY',players,selected:'poker',notice:'',settings:{poker:{buyIn:200,blinds:'1/2',rebuys:true}},games:[{id:'poker',name:"Texas Hold'em",min:2,max:12,options:{buyIn:[100,200,500],blinds:['1/2','2/5','5/10'],rebuys:[true,false]}},{id:'kart',name:'Kario Mart',min:1,max:4}]};
export const poker={kind:'poker',phase:'hand',street:'flop',hands:4,sb:1,bb:2,buyIn:200,pot:86,board:['Ah','Tc','7s'],winners:[],turnEndsIn:23000,seats:players.map((p,i)=>({pid:p.id,name:p.name,color:p.color,chips:[164,208,142][i],net:[-36,8,-58][i],bet:[24,24,12][i],turn:i===0,dealer:i===2,dealt:true,cards:null,last:i===1?'Calls $24':'',bought:200,pending:0}))};
export const privatePoker={seated:true,cards:['As','Ad'],chips:164,net:-36,dealt:true,folded:false,allIn:false,myTurn:true,toCall:12,canCheck:false,canRaise:true,minTo:48,maxTo:188,currentBet:24,bb:2,hand:'Three of a kind',buyIn:200,canRebuy:false,canCashOut:true};
export const kartMenu={kind:'kart',phase:'menu',step:'mode',steps:['mode','speed','driver','course','rules'],cursor:0,mode:'race',speed:'fast',course:'meadow',laps:3,items:true,captain:'p1',captainName:'Bryan',spectators:[],racers:players.map((p,i)=>({...p,driver:DRIVERS[i].id})),picks:players.map((p,i)=>({id:p.id,driver:DRIVERS[i].id,ready:false})),lists:{drivers:DRIVERS,modes:MODES,speeds:SPEEDS,courses:COURSES,laps:[2,3,5]}};
export function page(surface,search='',prepare){
  const html=decoratePage(fs.readFileSync('public/'+surface+'.html','utf8'));
  const errors=[];const console=new VirtualConsole();console.on('jsdomError',error=>{if(error.type!=='css parsing')errors.push(error.message);});
  const dom=new JSDOM(html,{url:'https://review.invalid/'+(surface==='play'?'play':'tv')+search,runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:console});
  const w=dom.window;w.setTimeout=w.setInterval=()=>1;w.clearTimeout=w.clearInterval=()=>{};
  w.Audio=class{constructor(){this.paused=true;this.volume=1;}play(){this.paused=false;return Promise.resolve();}pause(){this.paused=true;}load(){}addEventListener(){}};
  w.HTMLMediaElement.prototype.play=function(){this._reviewPlaying=true;this.dispatchEvent(new w.Event('playing'));return Promise.resolve();};
  w.HTMLMediaElement.prototype.pause=function(){this._reviewPlaying=false;};
  const sockets=[];w.WebSocket=class{readyState=1;constructor(){sockets.push(this);}send(){}close(){}addEventListener(){}};
  w.KART_ITEMS={};w.KART_COURSES={};w.KART_PORTRAITS={};
  prepare?.(w);
  let code=html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  if(code){code=code.replace('/*KART_ART*/',()=>decoratePage(fs.readFileSync('public/kart-art.js','utf8')));if(surface==='tv')code=code.replace('  connect();','  window.reviewRender=render;window.reviewMenu=renderKartMenu;\n  connect();');w.eval(code);}
  return {dom,w,errors,html,sockets,snapshot(){const d=w.document.cloneNode(true);d.querySelectorAll('script').forEach(node=>node.remove());return '<!doctype html>'+d.documentElement.outerHTML;},close(){dom.window.close();}};
}
export function reviewScenes(){
 const scenes=[];
 function take(name,surface,render,kind=surface==='tv'?'tv':'phone'){
   const p=page(surface);try{render?.(p.w);if(p.errors.length)throw Error(p.errors.join('\n'));scenes.push({name,kind,html:p.snapshot()});}finally{p.close();}
 }
 take('TV home','tv',w=>{w.reviewRender(lobby);w.document.getElementById('code').textContent='PLAY';w.document.getElementById('joinUrl').textContent='couchparty / play';w.document.getElementById('qr').alt='Room QR code appears here in the live app';w.document.getElementById('qr').removeAttribute('src');});
 take('Phone join','play');
 take('Phone host lobby','play',w=>w.render(lobby,{...players[0],g:null}));
 take('Phone poker setup','play',w=>w.render({...lobby,phase:'setup',games:lobby.games.map(g=>g.id==='poker'?{...g,options:POKER_OPTIONS}:g)},{...players[0],g:null}));
 take('TV poker setup','tv',w=>w.reviewRender({...lobby,phase:'setup'}));
 take('Phone waiting','play',w=>w.render(lobby,{...players[1],g:null,isHost:false}));
 take('TV poker','tv',w=>w.reviewRender({...lobby,phase:'game',g:poker}));
 take('Full poker table','tv',w=>w.reviewRender({...lobby,phase:'game',g:{...poker,seats:Array.from({length:12},(_,i)=>({...poker.seats[i%3],pid:'seat'+i,name:['Bryan','Mia','Dev','Alex','Sam','Jo','Taylor','Jamie','Casey','Riley','Ari','Morgan'][i],turn:i===3,dealer:i===0,bet:i%3===0?24:0}))}}));
 take('Phone poker','play',w=>w.render({...lobby,phase:'game',g:poker},{...players[0],g:privatePoker}));
 take('Kart menu','tv',w=>w.reviewRender({...lobby,phase:'game',g:kartMenu}));
 take('Phone controller','play',w=>w.render({...lobby,phase:'game',g:{...kartMenu,phase:'race',raceId:'sample'}},{...players[0],g:{racer:true,racing:true,hud:null}}),'landscape');
 take('Results','tv',w=>w.reviewRender({...lobby,phase:'final',results:players.map((p,i)=>({...p,money:true,score:[60,-20,-40][i],bought:200,final:[260,180,160][i]}))}));
 take('Phone results','play',w=>w.render({...lobby,phase:'final',results:players.map((p,i)=>({...p,money:true,score:[60,-20,-40][i],bought:200,final:[260,180,160][i]}))},{...players[0],g:null}));
 take('Connecting','play',w=>w.show('connecting'));
 take('Solo setup','kart-solo',w=>{for(const d of DRIVERS){const option=w.document.createElement('option');option.value=d.id;option.textContent=d.name;w.document.getElementById('driver').appendChild(option);}for(const c of COURSES){const option=w.document.createElement('option');option.textContent=c.name;w.document.getElementById('course').appendChild(option);}w.document.getElementById('driver').value='ace';w.document.getElementById('status').textContent='Ready. Sound starts when you tap LET’S RACE.';});
 return scenes;
}
