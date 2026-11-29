import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {createCanvas} from '@napi-rs/canvas';
import {revealedHand,celebrationFor} from '../src/games/poker-celebration.js';
import {buildCelebration,DURATIONS} from '../web/poker-celebration-scene.js';
import {createCelebrationPlayer,scoreCelebration} from '../web/poker-celebrations.js';
import {page,lobby,poker} from '../scripts/party-review-fixtures.mjs';
const cases=[
 ['royal-flush',['As','Ks'],['Qs','Js','Ts','2d','3c']],
 ['straight-flush',['9h','8h'],['7h','6h','5h','2d','3c']],
 ['four-kind',['As','Ah'],['Ad','Ac','Ts','2d','3c']],
 ['full-house',['As','Ah'],['Ad','Kc','Ks','2d','3c']],
 ['flush',['Ah','Th'],['8h','6h','3h','2d','4c']],
 ['straight',['9h','8h'],['7c','6h','5s','2d','3c']],
 ['three-kind',['As','Ah'],['Ad','Kc','Ts','2d','3c']],
 ['pot',['As','Ah'],['Qd','Kc','Ts','2d','3c']],
];
for(const [kind,hole,board]of cases){const m=revealedHand(hole,board);assert.equal(m.kind,kind);assert.equal(m.cards.length,5);assert.ok(m.cards.every(c=>hole.concat(board).includes(c)));}
assert.equal(revealedHand(['As','Ah'],['Ad','Kc','Ts','2d','3c']).title,'SET');
assert.equal(revealedHand(['As','Kh'],['Ad','Ac','Ts','2d','3c']).title,'THREE OF A KIND');
assert.equal(revealedHand(['2s','2h'],['Ad','Ac','Ah','Kd','3c']).title,'FULL HOUSE','board trips plus a pocket pair makes a full house');
assert.equal(revealedHand(['2s','Kh'],['Ad','Ac','Ah','9d','3c']).title,'THREE OF A KIND','playing board trips is not a set');
assert.equal(revealedHand(['Ah','Kh'],['Qh','Jh','Th','9h','2s']).kind,'royal-flush','best five determines royal even with six flush cards');
assert.equal(revealedHand(['Ah','2h'],['3h','4h','5h','9c','2s']).kind,'straight-flush','wheel is not royal');
const winner=(pid,i)=>({pid,name:pid,amount:i?45:90,reveal:revealedHand(cases[i][1],cases[i][2])});
const winners=[winner('a',0),winner('b',1)];
assert.equal(celebrationFor(winners,[{amount:90,pids:['a']},{amount:45,pids:['b']}],true).kind,'royal-flush','separate side-pot wins are not a tie');
assert.equal(celebrationFor([...winners].reverse(),[],true).kind,'royal-flush','royal has presentation priority over another straight flush');
assert.equal(celebrationFor(winners,[{amount:135,pids:['a','b']}],true).kind,'split-pot');
assert.deepEqual(celebrationFor(winners,[],false).cards,[],'fold win never exposes cards');

const makeCanvas=()=>createCanvas(256,384);
for(const kind of Object.keys(DURATIONS)){
 const scene=buildCelebration(kind,cases.find(c=>c[0]===kind)?.slice(1).flat().slice(0,5)||[],makeCanvas);
 let disposals=0;scene.scene.traverse(o=>o.geometry?.addEventListener('dispose',()=>disposals++));
 for(let t=0;t<=scene.duration+.1;t+=.1){scene.update(t);scene.scene.updateMatrixWorld(true);let visible=0;scene.scene.traverse(o=>{assert.ok(o.matrixWorld.elements.every(Number.isFinite),kind+' finite transforms');if(o.isMesh){let shown=o.visible;for(let p=o.parent;p;p=p.parent)shown=shown&&p.visible;if(shown)visible++;}});assert.ok(visible<250,kind+' stays within mesh budget');}
 scene.update(.2);scene.scene.updateMatrixWorld(true);const pose=new Map();scene.scene.traverse(o=>pose.set(o,o.matrixWorld.clone()));scene.update(1.3);scene.scene.updateMatrixWorld(true);let changed=false;scene.scene.traverse(o=>{if(!pose.get(o).equals(o.matrixWorld))changed=true;});assert.ok(changed,kind+' actually animates geometry');
 assert.ok(scene.actors.length>0);assert.equal(scene.update(scene.duration+.1),false);scene.dispose();assert.ok(disposals>0,'geometry freed');
}

const dom=new JSDOM('<div id="cele"></div>',{pretendToBeVisual:true});
globalThis.window=dom.window;globalThis.document=dom.window.document;
const root=document.getElementById('cele'),frames=new Map();let frameId=0,rendered=0;
const renderer={domElement:document.createElement('canvas'),setPixelRatio(v){this.ratio=v;},getPixelRatio(){return this.ratio;},setSize(w,h){this.domElement.width=w*this.ratio;this.domElement.height=h*this.ratio;},render(){rendered++;},dispose(){}};
const player=createCelebrationPlayer(root,{rendererFactory:()=>renderer,makeCanvas,raf:fn=>{frames.set(++frameId,fn);return frameId;},caf:id=>frames.delete(id)});
const g={hands:1,phase:'showdown',winners:[{pid:'a',name:'<img onerror=bad>',amount:101},{pid:'b',name:'Bo',amount:100}],celebration:{kind:'split-pot',title:'SPLIT POT',cards:[]}};
player.play(g);assert.equal(root.querySelectorAll('canvas').length,1);assert.equal(root.querySelectorAll('img').length,0);assert.match(root.textContent,/\+\$101/);assert.match(root.textContent,/\+\$100/);assert.equal(frames.size,1);
player.play({...g,celebration:{kind:'royal-flush',title:'ROYAL FLUSH',cards:cases[0].slice(1).flat().slice(0,5)}});assert.equal(frames.size,1,'replacing scene cancels old animation');
player.stop();assert.equal(frames.size,0);assert.equal(root.children.length,0);assert.equal(root.className,'');assert.ok(rendered>=2);
player.play(g,{reducedMotion:true});assert.equal(frames.size,0,'reduced motion is one still frame and no loop');player.destroy();
const fallback=createCelebrationPlayer(root,{rendererFactory:()=>{throw Error('No WebGL');},raf:()=>1,caf:()=>{}});fallback.play({...g,celebration:{kind:'flush',title:'FLUSH',cards:['Ah','Kh','9h','7h','3h']}});assert.equal(root.querySelectorAll('.cp-celebration-card').length,5);fallback.destroy();

const audio={state:'running',currentTime:0,destination:{},nodes:[],createOscillator(){const p={setValueAtTime(){},exponentialRampToValueAtTime(){}};const n={frequency:p,connect(){},disconnect(){},start(){},stops:0,stop(){this.stops++;}};this.nodes.push(n);return n;},createGain(){return {gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},disconnect(){}};}};
for(const kind of Object.keys(DURATIONS)){const n=audio.nodes.length,stop=scoreCelebration(audio,kind);assert.ok(audio.nodes.length>n);stop();assert.ok(audio.nodes.slice(n).every(n=>n.stops===2),'scheduled score is cancelled on interruption');}
dom.window.close();delete globalThis.window;delete globalThis.document;

const tv=page('tv');let plays=0,stops=0;tv.w.CPPokerCelebrations={createPlayer:()=>({play(){plays++;},stop(){stops++;}})};
try{
 assert.equal(tv.w.getComputedStyle(tv.w.document.getElementById('cele')).position,'absolute','celebration is a full-screen overlay outside the normal page flow');
 const state={...lobby,phase:'game',g:{...poker,...g}};
 tv.w.reviewRender(state);tv.w.reviewRender(state);assert.equal(plays,1,'repeated snapshots never replay a hand');
 tv.w.reviewRender({...state,g:{...poker,hands:2}});assert.ok(stops>0,'next hand cancels scene');
 tv.w.reviewRender({...state,g:{...state.g,hands:2}});assert.equal(plays,2,'new showdown plays once');
 const before=stops;tv.w.reviewRender(lobby);assert.ok(stops>before,'leaving poker cancels animation and sound');assert.equal(tv.errors.length,0);
}finally{tv.close();}
console.log('PASS celebrations: eight hand/tie triggers, royal/wheel/set correctness, side pots, concealed fold wins, finite 3D action/mesh budget/disposal, actual payout text, WebGL fallback, reduced motion, audio cancellation, once-per-hand TV lifecycle');
