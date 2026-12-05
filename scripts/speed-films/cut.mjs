// Pick up to 3 short shots of different kinds from a film log, then dump their frames as JPEGs.
import fs from 'node:fs';import http from 'node:http';
const {chromium}=await import('playwright'); // not a dependency: npx playwright, or any install that has Chrome
const [dir,speed,shotLen]=[process.argv[2],process.argv[3],Number(process.argv[4]||2.8)];
const log=JSON.parse(fs.readFileSync(`${dir}/${speed}-log.json`));const end=Math.max(...log.map(e=>e.t))-0.5;
const cand=[];const add=(t,kind,w,lead)=>{const s=Math.max(0.3,t-lead);if(s+shotLen<end)cand.push({s,kind,w});};
for(const e of log){if(e.type==='sample')continue;
 if(e.type==='use'&&e.racer==='film')add(e.t,'throw',10,0.7);
 if(e.type==='hit'&&e.by==='film')add(e.t,'hit',12,1.6);
 if((e.type==='hit'||e.type==='boom')&&e.racer==='film')add(e.t,'spin',6,0.8);
 if(e.type==='overtake'&&e.racer==='film')add(e.t,'pass',4,1.2);
 if(e.type==='mtboost'&&e.racer==='film')add(e.t,'drift',4,1.4);}
let prevGlide=false;for(const e of log.filter(e=>e.type==='sample')){if(e.glide&&!prevGlide)add(e.t,'glide',9,0.9);prevGlide=e.glide;}
// combine throw+hit when close
for(const c of cand){c.score=c.w+log.filter(e=>e.type!=='sample'&&e.t>=c.s&&e.t<c.s+shotLen&&(e.by==='film'||e.racer==='film')&&['use','hit','boom','overtake'].includes(e.type)).length*2;}
cand.sort((a,b)=>b.score-a.score);const pick=[];
for(const c of cand){if(pick.length>=3)break;if(pick.some(p=>p.kind===c.kind&&pick.length<2))continue;if(pick.some(p=>Math.abs(p.s-c.s)<shotLen+0.2))continue;pick.push(c);}
pick.sort((a,b)=>a.s-b.s);console.log(speed,pick.map(p=>p.kind+'@'+p.s.toFixed(1)).join(' '));
fs.writeFileSync(`${dir}/${speed}-shots.json`,JSON.stringify(pick));
const raw=fs.readFileSync(`${dir}/${speed}-raw.webm`);const fdir=`${dir}/${speed}-frames`;fs.rmSync(fdir,{recursive:true,force:true});fs.mkdirSync(fdir);
const srv=http.createServer((q,r)=>{if(q.url==='/v.webm'){r.writeHead(200,{'content-type':'video/webm','content-length':raw.length});r.end(raw);}else{r.writeHead(200,{'content-type':'text/html'});r.end('<body></body>');}}).listen(0);
const b=await chromium.launch({channel:'chrome',args:['--autoplay-policy=no-user-gesture-required']});const p=await b.newPage();
await p.exposeFunction('saveFrame',(name,d)=>fs.writeFileSync(`${fdir}/${name}.jpg`,Buffer.from(d,'base64')));
await p.goto(`http://localhost:${srv.address().port}/`);
await p.evaluate(async([shots,len])=>{const v=document.createElement('video');v.muted=true;v.src='/v.webm';await new Promise(r=>v.onloadeddata=r);
 const c=document.createElement('canvas');c.width=640;c.height=360;const x=c.getContext('2d');const n=shots.map(()=>0);let pending=[];
 await new Promise(done=>{const f=(now,meta)=>{const t=meta.mediaTime;x.drawImage(v,0,0,640,360);shots.forEach((s,i)=>{if(t>=s.s&&t<s.s+len){pending.push(window.saveFrame(`s${i}_${String(n[i]++).padStart(4,'0')}`,c.toDataURL('image/jpeg',.9).split(',')[1]));}});if(t>=shots[shots.length-1].s+len){v.pause();done();return;}v.requestVideoFrameCallback(f);};v.requestVideoFrameCallback(f);v.play();});
 await Promise.all(pending);},[pick,shotLen]);
await b.close();srv.close();console.log('frames',fs.readdirSync(fdir).length);
