import fs from 'node:fs';
import {build} from 'esbuild';
import {Mp3Encoder} from '@breezystack/lamejs';
import {renderVolleyMusic,VOLLEY_MUSIC} from './volley-music-score.mjs';
fs.mkdirSync('dist',{recursive:true});
await build({stdin:{contents:"export {instrumentSamples} from './web/kart/game/instruments';",resolveDir:process.cwd(),loader:'ts'},bundle:true,platform:'node',format:'esm',outfile:'dist/volley-instruments.mjs'});
const {instrumentSamples}=await import('../dist/volley-instruments.mjs');
function encode(track,seconds=track.seconds,kbps=128){const encoder=new Mp3Encoder(2,track.sampleRate,kbps),parts=[],len=Math.min(track.left.length,Math.round(seconds*track.sampleRate));for(let i=0;i<len;i+=1152){const n=Math.min(1152,len-i),l=new Int16Array(n),r=new Int16Array(n);for(let j=0;j<n;j++){l[j]=Math.round(track.left[i+j]*32767);r[j]=Math.round(track.right[i+j]*32767);}parts.push(Buffer.from(encoder.encodeBuffer(l,r)));}parts.push(Buffer.from(encoder.flush()));return Buffer.concat(parts);}
for(const victory of [false,true]){const track=renderVolleyMusic(instrumentSamples,{victory}),name='volley-'+(victory?'victory':'match');fs.writeFileSync('audio/'+name+'.mp3',encode(track));fs.writeFileSync('dist/'+name+'-preview.mp3',encode(track,17.15,96));if(!Number.isFinite(track.rms)||track.rms<.04||track.rms>.4)throw Error('Unexpected audio loudness');console.log(name,VOLLEY_MUSIC.bpm+' BPM',track.seconds.toFixed(2)+'s','peak',track.peak,'RMS',track.rms.toFixed(3));}
