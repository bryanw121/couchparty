import {createRequire} from 'module';const {chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright');
const b=await chromium.launch({env:{...process.env,CHROMIUM_WEBGL_RENDERER:'lavapipe',CHROMIUM_LAVAPIPE_THREADS:'auto'},args:['--ignore-gpu-blocklist']});
const tv=await b.newPage({viewport:{width:960,height:540}});const errs=[];tv.on('pageerror',e=>errs.push(e.message));tv.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url());});
let room;tv.on('websocket',ws=>ws.on('framereceived',f=>{try{const m=JSON.parse(f.payload);if(m.t==='tv:room')room=m.code;}catch{}}));
await tv.goto('http://localhost:8140/tv?look=real');for(let i=0;i<40&&!room;i++)await tv.waitForTimeout(250);console.log('room',!!room);
class P{constructor(n){this.n=n;this.ws=new WebSocket('ws://localhost:8140'+(process.env.WS||'/ws'));this.ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.t==='state'){this.s=m;if(m.s.g)this.f=m.s.g;}if(m.t==='volley:frame')this.f=m.g;};}
 open(){return new Promise((r,j)=>{this.ws.onopen=()=>{this.send({t:'join',room,name:this.n});r();};this.ws.onerror=j;});}send(m){this.ws.send(JSON.stringify(m));}}
const phones=['Mia','Rio','Dev','Ari'].map(n=>new P(n));for(const p of phones)await p.open();await tv.waitForTimeout(400);
const h=phones[0];h.send({t:'pick',game:'volley'});h.send({t:'start'});h.send({t:'set',game:'volley',key:'points',value:+process.env.PTS||7});await tv.waitForTimeout(300);h.send({t:'deal'});
const T=Date.now();let shots=0,next=8000;let ended=false;
const act=setInterval(()=>{for(const p of phones){const g=p.f;if(!g||!p.s)continue;const id=p.s.you.id,me=g.players.find(q=>q.id===id);if(!me)continue;p.send({t:'volley:input',x:0,z:0,ax:0,az:0,hit:false,jump:false,set:false,pass:false,serve:g.phase==='serve'&&g.serverId===id,serveRound:g.serveRound});}},120);
while(Date.now()-T<+(process.env.MAX||75000)){await tv.waitForTimeout(500);if(h.s?.s?.phase==='final'||h.s?.phase==='final'){ended=true;break;}if(Date.now()-T>next&&shots<2){next+=12000;await tv.screenshot({path:`/home/claude/work/e2e-${shots++}.jpg`,type:'jpeg',timeout:60000});}}
clearInterval(act);if(!ended)h.send({t:'quit'});await tv.waitForTimeout(3000);await tv.screenshot({path:'/home/claude/work/e2e-end.jpg',type:'jpeg',timeout:60000});
console.log('ended by play',ended,'secs',(Date.now()-T)/1000,'score',h.f?.score,'errors',errs);await b.close();process.exit(0);
