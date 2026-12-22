// node cap.mjs <outdir> <port> <t0> <t1> <fps> [w h] : films the real TV page from a deterministic bot match
import {rally} from './play.mjs';import {step} from '/home/claude/couchparty/src/games/volley-sim.js';
import {createRequire} from 'module';import fs from 'fs';
const {chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright');
const [out,port,t0,t1,fps,w=1280,h=720]=process.argv.slice(2).map((v,i)=>i?+v:v);
const QS=process.env.QS||'';fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({env:{...process.env,CHROMIUM_WEBGL_RENDERER:'lavapipe',CHROMIUM_LAVAPIPE_THREADS:'auto'},args:['--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()!='log'||/CAP/.test(m.text()))console.log(m.type(),m.text().slice(0,300));});
await p.addInitScript(()=>{const play=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){return this.id==='crowd-loop'?Promise.resolve():play.call(this);};window.__seek=async t=>{const v=window.__crowd;if(!v||!v.duration)return;await new Promise(r=>{v.onseeked=r;v.currentTime=(t%v.duration)*.999+.001;setTimeout(r,400);});};const mk=document.createElement;document.createElement=function(n,...a){const e=mk.call(this,n,...a);if(n==='video')window.__crowd=e;return e;};let T=0,q=[];window.__adv=ms=>{T+=ms;const r=q;q=[];r.forEach(f=>f(T));};performance.now=()=>T;window.requestAnimationFrame=f=>q.push(f);window.cancelAnimationFrame=()=>{};for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const P=WebGL2RenderingContext.prototype,o=P[k];P[k]=function(...a){if(!window.__skip)return o.apply(this,a);};}});
await p.route('**/harness',r=>r.fulfill({contentType:'text/html',body:'<body style="margin:0;background:#000;overflow:hidden"><script>window.ready=0;addEventListener("message",e=>{if(e.data?.t=="volley:ready")ready=1})</script><iframe id=f src="/volley?role=tv'+QS+'" style="border:0;width:100vw;height:100vh"></iframe>'}));
await p.goto(`http://localhost:${port}/harness`);
await p.waitForFunction('window.ready===1',null,{timeout:180000,polling:500});
const R=rally();if(process.env.BOTS){R.s.players.forEach(p=>p.bot=true);R.tick=()=>step(R.s,1/60);}if(process.env.SCORE)R.s.score=process.env.SCORE.split(',').map(Number);const stills=process.env.STILLS?.split(',').map(Number);const dt=1/fps;let n=0,acc=0;
const names=['Mia','Rio','Dev','Ari'];
for(let i=0;i*dt<t1;i++){
  acc+=dt;while(acc>=1/60-1e-9){R.tick();acc-=1/60;}
  const t=i*dt,rec=t>=t0&&(process.env.EVERY?i%+process.env.EVERY===0:true)&&(!stills||stills.some(x=>Math.abs(x-t)<dt/2)),g=R.snap();g.players.forEach((p,i)=>p.name=names[i]);
  if(!rec&&t<t0-1.5)continue; // the view only needs a short run-in
  const evs=await p.evaluate(async({g,ms,rec,t})=>{const f=document.getElementById('f').contentWindow;if(rec)await f.__seek(t);if(!window.first){window.first=1;f.__norender=1}f.dispatchEvent(new MessageEvent('message',{data:{t:'volley:state',g},source:window,origin:location.origin}));f.__n=(f.__n||0)+1;f.__skip=!rec&&f.__n>2;f.__adv(ms);},{g,ms:dt*1000,rec,t});
  if(rec){await p.screenshot({path:`${out}/${String(n++).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
}
if(process.env.INFO)console.log('CAP info',await p.evaluate(()=>JSON.stringify(document.getElementById('f').contentWindow.CPVolleyInfo?.())));await b.close();console.log('CAP frames',n);
