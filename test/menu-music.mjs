import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {build} from 'esbuild';
import {renderMenuTheme,THEME} from '../scripts/menu-theme-score.mjs';
await build({stdin:{contents:"export {instrumentSamples} from './web/kart/game/instruments';",resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',outfile:'dist/menu-instruments-test.mjs'});
const {instrumentSamples}=await import('../dist/menu-instruments-test.mjs');
const pcm=renderMenuTheme(instrumentSamples,22050);
assert.ok(pcm.seconds>68&&pcm.seconds<69);assert.equal(THEME.bars,32);
assert.ok(pcm.peak<=.79&&pcm.rms>.04&&pcm.rms<.2);
for(const channel of [pcm.left,pcm.right]){
 assert.ok(channel.every(Number.isFinite));assert.ok(Math.abs(channel[0]-channel.at(-1))<.04,'loop boundary has no large discontinuity');
 for(let bar=0;bar<32;bar++){
  const begin=Math.round(bar*pcm.left.length/32),end=Math.round((bar+1)*pcm.left.length/32);let energy=0;
  for(let i=begin;i<end;i++)energy+=channel[i]**2;assert.ok(energy/(end-begin)>.0005,'each bar contains audible music');
 }
}
assert.ok(pcm.left.some((value,i)=>Math.abs(value-pcm.right[i])>.005),'stereo room/panning present');
assert.ok(fs.statSync('audio/main-menu.mp3').size>100000);

const tv=fs.readFileSync('public/tv.html','utf8'),tracks=[],timers=new Map();let timerId=0;
class Audio{
 constructor(src){this.src=src;this.paused=true;this.volume=1;this.plays=0;this.currentTime=0;tracks.push(this);}
 play(){this.paused=false;this.plays++;return Promise.resolve();}pause(){this.paused=true;}
}
const context=vm.createContext({Audio,KART:{engine:null},MUSIC_BASE:'/game-assets/audio/',AUDIO_BASE:'https://example.test/',
 $:()=>({style:{}}),setInterval:fn=>{timers.set(++timerId,fn);return timerId;},clearInterval:id=>timers.delete(id)});
vm.runInContext(tv.slice(tv.indexOf('  var musicWant ='),tv.indexOf('  var FX =')),context);
const tick=n=>{for(let i=0;i<n;i++)for(const fn of [...timers.values()])fn();};
context.musicFor({phase:'lobby'});assert.equal(tracks.length,0,'no playback before user interaction');
context.music(true);const theme=tracks[0];assert.ok(theme.src.endsWith('/main-menu.mp3'));assert.equal(theme.loop,true);assert.equal(theme.volume,0);tick(18);assert.equal(theme.volume,.28);assert.equal(timers.size,0);
theme.currentTime=13;const plays=theme.plays;
context.musicFor({phase:'game',g:{kind:'kart',phase:'menu'}});context.music(true);assert.equal(tracks.length,1);assert.equal(theme.plays,plays);assert.equal(theme.currentTime,13,'home to kart menus does not restart theme');
context.musicFor({phase:'setup',selected:'poker'});assert.equal(theme.plays,plays,'poker setup keeps menu music');
context.musicFor({phase:'game',g:{kind:'poker'}});const poker=tracks[1];tick(9);assert.ok(theme.volume>0&&poker.volume>0,'crossfade overlaps gently');tick(9);assert.equal(theme.paused,true);assert.equal(poker.volume,.22);
context.musicFor({phase:'lobby'});tick(4);context.musicFor({phase:'game',g:{kind:'poker'}});tick(18);assert.equal(theme.paused,true);assert.equal(poker.paused,false);assert.equal(timers.size,0,'rapid menu switching leaves one active track and no fade timer');
context.music(false);assert.ok(tracks.every(t=>t.paused));assert.equal(timers.size,0);
context.KART.engine={};context.musicWant='lobby';context.music(true);assert.ok(tracks.every(t=>t.paused),'race key presses cannot resume menu music');
context.musicWant='kart-victory';context.music(true);assert.equal(tracks.at(-1).paused,false,'victory music is allowed during replay');tick(5);context.music(false);tick(25);assert.ok(tracks.every(t=>t.paused),'stopping cancels pending fades');
console.log('PASS original menu score, stereo PCM/loop bounds, interaction gate, continuous setup theme, crossfades, rapid changes, race silence and victory handoff');
