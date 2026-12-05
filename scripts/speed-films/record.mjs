// Record a race in film mode (/kart-art?view=film): node record.mjs <dir> <chill|fast|turbo> <course> [secs]. Writes <speed>-raw.webm and <speed>-log.json.
import fs from 'node:fs';
const {chromium}=await import('playwright'); // not a dependency: npx playwright, or any install that has Chrome
const [out,speed,course,secs]=[process.argv[2],process.argv[3],process.argv[4],Number(process.argv[5]||70)];
const b=await chromium.launch({channel:'chrome',args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage({viewport:{width:1280,height:720}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`${process.env.BASE||'http://localhost:8131'}/kart-art?view=film&speed=${speed}&course=${course}`);
await p.waitForFunction(()=>window.filmLog&&window.filmLog.some(x=>x.type==='sample'&&x.racing),null,{timeout:60000,polling:200});
const res=await p.evaluate(async secs=>{const c=document.querySelector('canvas');const type='video/webm;codecs=vp9';const r=new MediaRecorder(c.captureStream(30),{mimeType:type,videoBitsPerSecond:12e6});const ch=[];r.ondataavailable=e=>ch.push(e.data);const t0=performance.now();r.start();await new Promise(x=>setTimeout(x,secs*1000));await new Promise(x=>{r.onstop=x;r.stop();});const bl=new Blob(ch,{type});const b64=await new Promise(res=>{const f=new FileReader();f.onload=()=>res(f.result.split(',')[1]);f.readAsDataURL(bl);});return {b64,log:window.filmLog.filter(e=>e.t>=t0).map(e=>({...e,t:(e.t-t0)/1000}))};},secs);
fs.writeFileSync(`${out}/${speed}-raw.webm`,Buffer.from(res.b64,'base64'));fs.writeFileSync(`${out}/${speed}-log.json`,JSON.stringify(res.log));
await b.close();
const ev=res.log.filter(e=>e.type!=='sample');console.log(speed,'events',ev.length,[...new Set(ev.map(e=>e.type))].join(','));
console.log('air samples',res.log.filter(e=>e.type==='sample'&&e.air>.3).length,'glide',res.log.filter(e=>e.glide).length,'trick',res.log.filter(e=>e.trick).length);
