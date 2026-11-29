import fs from 'node:fs';
import {page,lobby,players,poker,privatePoker} from './party-review-fixtures.mjs';
import {OPTIONS,DEFAULTS} from '../src/games/poker.js';
const output=process.argv[2];if(!output)throw Error('Specify review destination');
const state={...lobby,settings:{...lobby.settings,poker:{...DEFAULTS,bots:2}},games:lobby.games.map(g=>g.id==='poker'?{...g,options:OPTIONS}:g)};
const game={...poker,layoutSlots:12,seats:poker.seats.map((s,i)=>({...s,seat:[1,5,9][i],smallBlind:i===1,bigBlind:i===2,dealer:i===1,turn:i===2,rebuyUsed:i===0?1:0,rebuyRemaining:i===0?1:2,chips:i===0?0:s.chips,dealt:i!==0,bet:i===0?0:s.bet,last:i===0?'Rebuy decision · seat held':s.last}))};
const cases=[
 {name:'Poker setup · bots and rebuy limit',surface:'play',render:w=>w.render({...state,phase:'setup'},{...players[0],g:null})},
 {name:'Busted player · seat held',surface:'play',render:w=>w.render({...state,phase:'game',g:game},{...players[0],g:{...privatePoker,seat:1,chips:0,net:-200,pending:0,myTurn:false,dealt:false,cards:[],canCashOut:true,canRebuy:true,canRequestRebuy:false,rebuyUsed:1,rebuyRemaining:1}})},
 {name:'Phone · 30-second action clock',surface:'play',render:w=>w.render({...state,phase:'game',g:{...poker,turnEndsIn:30000}},{...players[0],g:{...privatePoker,seat:1,pending:0,smallBlind:true}})},
 {name:'Host · approve an extra rebuy',surface:'play',render:w=>w.render({...state,phase:'game',g:game},{...players[0],g:{...privatePoker,pending:0,myTurn:false,folded:true,canCashOut:true,rebuyUsed:0,rebuyRemaining:2,rebuyApprovals:[{pid:'p2',name:'Mia',used:2,requested:true}]}})},
 {name:'TV · held seat and D / SB / BB',surface:'tv',render:w=>w.reviewRender({...state,phase:'game',g:game})}
];
const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
let panels='';
for(const [index,c]of cases.entries()){
 const p=page(c.surface);let html;
 try{
  c.render(p.w);if(p.errors.length)throw Error(p.errors.join('\n'));
  p.w.document.querySelectorAll('.screen:not(.on)').forEach(n=>n.remove());p.w.document.querySelectorAll('link[rel="stylesheet"]').forEach(n=>n.remove());
  html=p.snapshot();
 }finally{p.close();}
 const width=c.surface==='tv'?1280:390,height=c.surface==='tv'?720:c.name.startsWith('Poker setup')?1050:780;
 panels+=`<section data-variant="${escape(c.name)}"${index?' hidden':''}><div class="review-stage"><div class="screen-frame" data-width="${width}" data-height="${height}"><iframe title="${escape(c.name)} · actual UI with sample data" width="${width}" height="${height}" sandbox="" srcdoc="${escape(html)}"></iframe></div></div></section>\n`;
}
const html=fs.readFileSync('scripts/poker-table-review.template.html','utf8').replace('<!--POKER_REVIEW_PANELS-->',()=>panels);
if(Buffer.byteLength(html)>1_000_000)throw Error('Review exceeds inline budget');
fs.writeFileSync(output,html);console.log(`Saved ${cases.length} actual UI snapshots (${Buffer.byteLength(html)} bytes); sample data, no live sockets or publishing`);
