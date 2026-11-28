import fs from 'node:fs';
import {build} from 'esbuild';
import {Mp3Encoder} from '@breezystack/lamejs';
import {renderMenuTheme,THEME} from './menu-theme-score.mjs';
fs.mkdirSync('dist',{recursive:true});
await build({stdin:{contents:"export {instrumentSamples} from './web/kart/game/instruments';",resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',outfile:'dist/menu-instruments.mjs'});
const {instrumentSamples}=await import('../dist/menu-instruments.mjs');
const theme=renderMenuTheme(instrumentSamples);
function mp3(seconds,kbps){
 const encoder=new Mp3Encoder(2,theme.sampleRate,kbps),parts=[],length=Math.min(theme.left.length,Math.round(seconds*theme.sampleRate));
 for(let i=0;i<length;i+=1152){
  const count=Math.min(1152,length-i),l=new Int16Array(count),r=new Int16Array(count);
  for(let j=0;j<count;j++){l[j]=Math.round(theme.left[i+j]*32767);r[j]=Math.round(theme.right[i+j]*32767);}
  parts.push(Buffer.from(encoder.encodeBuffer(l,r)));
 }parts.push(Buffer.from(encoder.flush()));return Buffer.concat(parts);
}
fs.writeFileSync('dist/original-menu-study.mp3',mp3(theme.seconds,160));
fs.writeFileSync('dist/original-menu-study-preview.mp3',mp3(17.15,96));
console.log(THEME.title+': '+theme.seconds.toFixed(2)+'s stereo, '+THEME.bpm+' BPM, peak '+theme.peak.toFixed(3)+', RMS '+theme.rms.toFixed(3)+'. Rendered an archived composition study; the active licensed track is unchanged.');
