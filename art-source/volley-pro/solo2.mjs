import {createRequire} from 'module';const {chromium,devices}=createRequire('/opt/node22/lib/node_modules/')('playwright');
const [vw,vh,tag]=[+process.argv[2],+process.argv[3],process.argv[4]];
const b=await chromium.launch({env:{...process.env,CHROMIUM_WEBGL_RENDERER:'lavapipe',CHROMIUM_LAVAPIPE_THREADS:'auto'},args:['--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:vw,height:vh},hasTouch:vw<900,isMobile:vw<900});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{let T=0,q=[];window.__adv=ms=>{T+=ms;const r=q;q=[];r.forEach(f=>f(T));};performance.now=()=>T;window.requestAnimationFrame=f=>q.push(f);window.cancelAnimationFrame=()=>{};for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const P=WebGL2RenderingContext.prototype,o=P[k];P[k]=function(...a){if(!window.__skip)return o.apply(this,a);};}});
await p.goto('http://localhost:8140/volley-solo'+(process.argv[5]||'')+'');await p.waitForFunction("!document.getElementById('begin').disabled",null,{timeout:90000,polling:300});
const adv=(n,skip=true)=>p.evaluate(({n,skip})=>{for(let i=0;i<n;i++){window.__skip=skip&&i<n-1;__adv(16.667);}window.__skip=false;},{n,skip});
const shot=k=>p.screenshot({path:`solo-${tag}-${k}.jpg`,type:'jpeg',quality:88,timeout:60000});
await adv(3,false);await shot(0);await p.evaluate("document.getElementById('begin').click()");await adv(240);await shot(1);
await p.keyboard.press('KeyJ');await adv(80);await shot(2);

await p.waitForTimeout(500);await adv(2,false);await shot(3);await p.evaluate("document.getElementById('resultsMenu').click();document.getElementById('watchMoves').click()");await adv(150);await p.waitForTimeout(500);await adv(120);await shot(4);console.log('ok',tag);await b.close();
