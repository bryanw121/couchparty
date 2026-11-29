import * as T from 'three';
import {buildCelebration,DURATIONS} from './poker-celebration-scene.js';
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// A short original score for each gag; all sources are stopped on interruption.
export function scoreCelebration(ctx,kind){
  if(!ctx||ctx.state!=='running')return ()=>{};
  const sources=[],nodes=[],start=ctx.currentTime;
  const note=(freq,at,len=.18,gain=.045,type='triangle',end)=>{
    const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,start+at);if(end)o.frequency.exponentialRampToValueAtTime(end,start+at+len);
    g.gain.setValueAtTime(.0001,start+at);g.gain.exponentialRampToValueAtTime(gain,start+at+.015);g.gain.exponentialRampToValueAtTime(.0001,start+at+len);
    o.connect(g);g.connect(ctx.destination);o.start(start+at);o.stop(start+at+len+.02);sources.push(o);nodes.push(g);
  };
  const chord=(at,root=523)=>[1,1.25,1.5].forEach(r=>note(root*r,at,.4,.025));
  if(kind==='full-house'){note(180,.1,.45,.04,'sine',360);note(90,1.18,.2,.12,'sine',40);chord(1.4);}
  else if(kind==='flush'){for(let i=0;i<9;i++)note(300+i*100,i*.1,.23,.025,'sine');chord(1.25,659);}
  else if(kind==='four-kind'){for(let i=0;i<4;i++)note(120+i*25,.2+i*.24,.15,.08,'triangle',65);chord(1.25,392);chord(1.6);}
  else if(kind==='royal-flush'){[392,523,659,784,1047].forEach((f,i)=>note(f,.15+i*.2,.3,.05));note(90,1.3,1,.035,'sawtooth',520);chord(2.6);chord(2.95,784);}
  else if(kind==='three-kind'){[.12,.38,.64].forEach(t=>note(150,t,.13,.08,'triangle',50));chord(.9,392);}
  else if(kind==='straight'){[392,440,494,523,587].forEach((f,i)=>note(f,.15+i*.2,.2));note(900,1.25,.18,.025,'sine',500);chord(1.5,587);}
  else if(kind==='straight-flush'){note(1200,.05,.3,.04,'sine');for(let i=0;i<10;i++)note(100,.5+i*.15,.08,.04);note(200,2.3,.5,.025,'triangle',900);chord(2.9,659);}
  else if(kind==='split-pot'){note(700,.25,.3,.04,'sine',1100);note(2000,.9,.1,.035);note(2400,1.1,.1,.035);chord(1.5,440);}
  else chord(.1);
  return ()=>{sources.forEach(o=>{try{o.stop();}catch{}o.disconnect();});nodes.forEach(n=>n.disconnect());};
}

export function createCelebrationPlayer(root,options={}){
  let renderer=null,scene=null,frame=0,timer=0,stopSound=()=>{},started=0,epoch=0;
  const raf=options.raf||requestAnimationFrame,caf=options.caf||cancelAnimationFrame;
  function stop(){epoch++;caf(frame);clearTimeout(timer);frame=0;stopSound();stopSound=()=>{};if(scene){scene.dispose();scene=null;}root.className='';root.replaceChildren();}
  function play(g,{audioContext=null,reducedMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,previewStill=false}={}){
    if(previewStill)reducedMotion=true;
    stop();const own=epoch,c=g.celebration||{kind:'pot',title:'SHIP IT!',cards:[]},duration=DURATIONS[c.kind]||1.7;
    root.className='on cp-celebration'+(reducedMotion?' cp-celebration-reduced':'');root.dataset.kind=c.kind;
    // List every actual payout separately, including side-pot winners and odd chips.
    root.innerHTML='<div class="cp-celebration-glow"></div><div class="cp-celebration-stage" aria-hidden="true"></div><div class="cp-celebration-caption" role="status"><span class="cp-celebration-eyebrow">'+(g.phase==='showdown'?'SHOWDOWN':'POT WON')+'</span><h2>'+escape(c.title)+'</h2><div class="cp-celebration-payouts">'+g.winners.map(w=>'<span>'+escape(w.name)+' <b>+$'+Number(w.amount).toLocaleString('en-US')+'</b></span>').join('')+'</div></div>';
    const stage=root.querySelector('.cp-celebration-stage');
    function fallback(){stage.innerHTML='<div class="cp-celebration-cards">'+(c.cards||[]).map(card=>'<span class="cp-celebration-card'+(/[hd]/.test(card[1])?' red':'')+'">'+escape(card[0]==='T'?'10':card[0])+escape({s:'♠',h:'♥',d:'♦',c:'♣'}[card[1]]||'')+'</span>').join('')+'</div>';}
    try{
      renderer=renderer|| (options.rendererFactory?options.rendererFactory():new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'}));
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
      if(renderer.shadowMap){renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;}
      stage.appendChild(renderer.domElement);scene=buildCelebration(c.kind,c.cards,options.makeCanvas);started=performance.now();
      function draw(now){if(own!==epoch||!scene)return;const t=reducedMotion?1.6:Math.min((now-started)/1000,duration),w=stage.clientWidth||1280,h=stage.clientHeight||720;
        if(renderer.domElement.width!==Math.round(w*renderer.getPixelRatio())||renderer.domElement.height!==Math.round(h*renderer.getPixelRatio()))renderer.setSize(w,h,false);
        // Preserve the action at narrow aspect ratios, including mobile /test.
        scene.camera.aspect=w/h;scene.camera.position.z=Math.max(15.5,15.5*(16/9)/(w/h));scene.camera.updateProjectionMatrix();scene.update(t);renderer.render(scene.scene,scene.camera);
        if(!reducedMotion && t<duration)frame=raf(draw);
      }
      draw(started);
    }catch{if(scene){scene.dispose();scene=null;}fallback();}
    if(!reducedMotion)stopSound=scoreCelebration(audioContext,c.kind);
    if(!previewStill)timer=setTimeout(stop,(reducedMotion?2.2:duration)*1000);return duration;
  }
  function hidden(){if(document.hidden)stop();}
  document.addEventListener('visibilitychange',hidden);
  function destroy(){stop();document.removeEventListener('visibilitychange',hidden);if(renderer){renderer.dispose();renderer=null;}}
  return {play,stop,destroy};
}
if(typeof window!=='undefined')window.CPPokerCelebrations={createPlayer:createCelebrationPlayer,DURATIONS};
