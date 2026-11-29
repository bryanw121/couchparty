import fs from 'node:fs';
import {createCanvas,loadImage} from '@napi-rs/canvas';
const output=process.argv[2];if(!output)throw Error('Specify inline review output');
const cases={
 'full-house':{title:'FULL HOUSE',cards:['As','Ah','Ad','Kc','Ks']},
 flush:{title:'FLUSH',cards:['Ah','Kh','9h','7h','3h']},
 'four-kind':{title:'FOUR OF A KIND',cards:['As','Ah','Ad','Ac','Ks']},
 'royal-flush':{title:'ROYAL FLUSH',cards:['As','Ks','Qs','Js','Ts']},
 'three-kind':{title:'SET',cards:['As','Ah','Ad','Kc','Ts']},
 straight:{title:'STRAIGHT',cards:['9s','8h','7d','6c','5s']},
 'straight-flush':{title:'STRAIGHT FLUSH',cards:['9h','8h','7h','6h','5h']},
 'split-pot':{title:'SPLIT POT',cards:[]},
};
const posters={};for(const kind of Object.keys(cases)){const img=await loadImage('dist/poker-'+kind+'.png'),cv=createCanvas(512,288);cv.getContext('2d').drawImage(img,0,0,512,288);posters[kind]='data:image/jpeg;base64,'+cv.toBuffer('image/jpeg',72).toString('base64');}
let html=fs.readFileSync('scripts/poker-celebration-playback.template.html','utf8')
 .replace('/*__CELEBRATION_CSS__*/',()=>fs.readFileSync('public/poker-celebrations.css','utf8').replaceAll('#cele','#poker-celebration-playback #cele'))
 .replace('/*__CELEBRATION_BUNDLE__*/',()=>fs.readFileSync('web-dist/poker-celebrations.js','utf8').replace(/<\/script/gi,'<\\/script'))
 .replace('/*__CASES__*/',()=>JSON.stringify(cases)).replace('/*__POSTERS__*/',()=>JSON.stringify(posters));
if(Buffer.byteLength(html)>1_000_000)throw Error('Inline size budget exceeded');
fs.writeFileSync(output,html);console.log('Built shared-code animation/audio playback:',Buffer.byteLength(html),'bytes');
