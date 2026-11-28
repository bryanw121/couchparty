// Original composition: "Come On In" — a warm, lightly swung game-night groove.
// Offline score/mix only: players receive the rendered MP3, not this synthesizer.
export const THEME={title:'Come On In',bpm:112,bars:32};
const chords=[
 [50,[57,61,64,66]],[47,[54,57,61,62]],[43,[54,57,59,62]],[45,[55,59,61,66]],
 [42,[52,57,61,64]],[47,[54,57,61,62]],[40,[55,59,62,66]],[45,[55,59,61,64]],
];
// Eight original two-part phrases. Entries are [eighth-note position, MIDI pitch].
const phrases=[
 [[1,78],[2.5,76],[4,73],[5.5,69],[7,73]],
 [[0,74],[1.5,73],[3,69],[5,66],[6.5,69]],
 [[1,71],[2.5,74],[4,78],[5.5,76],[7,74]],
 [[0,73],[2,71],[3.5,69],[5,66],[6.5,64]],
 [[1,69],[2.5,73],[4,76],[5.5,73],[7,69]],
 [[0,74],[1.5,78],[3,76],[5,73],[6.5,69]],
 [[1,71],[2.5,74],[4,78],[5.5,81],[7,78]],
 [[0,76],[1.5,73],[3,71],[4.5,69],[6,73]],
];
export function renderMenuTheme(instrumentSamples,sampleRate=44100){
 const beat=60/THEME.bpm,length=Math.round(THEME.bars*4*beat*sampleRate),left=new Float32Array(length),right=new Float32Array(length);
 let seed=12491;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296*2-1;};
 const hz=m=>440*Math.pow(2,(m-69)/12),cache=new Map();
 function mix(samples,time,volume,pan=0){
  const at=Math.round(time*sampleRate),l=Math.sqrt((1-pan)/2)*volume,r=Math.sqrt((1+pan)/2)*volume;
  for(let i=0;i<samples.length;i++){const ix=(at+i)%length;left[ix]+=samples[i]*l;right[ix]+=samples[i]*r;}
 }
 function note(kind,pitch,time,duration,volume,pan=0){
  const key=[kind,pitch,duration].join(':');if(!cache.has(key))cache.set(key,instrumentSamples(kind,hz(pitch),duration,sampleRate));mix(cache.get(key),time,volume,pan);
 }
 function drum(kind,time,volume){
  const duration=kind==='kick'?.26:kind==='rim'?.08:.07,pcm=new Float32Array(Math.ceil(sampleRate*duration));let phase=0,prev=0;
  for(let i=0;i<pcm.length;i++){
   const t=i/sampleRate,noise=random(),attack=Math.min(1,t/.0015);phase+=2*Math.PI*(43+95*Math.exp(-t*30))/sampleRate;
   const high=noise-prev;prev=noise;
   pcm[i]=attack*(kind==='kick'?Math.sin(phase)*Math.exp(-t*22):kind==='rim'?(Math.sin(t*2*Math.PI*830)+high*.3)*Math.exp(-t*95):high*Math.exp(-t*75)*.25);
  }mix(pcm,time,volume,kind==='hat'?.3:kind==='rim'?-.25:0);
 }
 for(let bar=0;bar<THEME.bars;bar++){
  const [root,voicing]=chords[bar%8],at=bar*4*beat,section=Math.floor(bar/8),lift=section===2?1.08:section===3?.88:1;
  for(const [pos,vel] of [[0,.34],[1.75,.22],[3,.25]])for(let n=0;n<voicing.length;n++)note('piano',voicing[n],at+pos*beat+n*.009,beat*.85,vel*lift,-.22);
  for(const [pos,pitch] of [[0,root],[1.5,root+7],[2.5,root+12],[3.5,root+7]])note('bass',pitch,at+pos*beat,beat*.6,.58,0);
  for(const [pos,pitch] of phrases[bar%8]){
   const swing=(pos%2===1?.045:0)*beat,when=at+pos*beat/2+swing;
   note(section===1?'piano':'marimba',pitch,when,beat*.72,.37*lift,.18);
   if(section===2&&pos===4)note('marimba',pitch+12,when,beat*.7,.12,-.18);
  }
  if(section!==0||bar>=4)for(const pos of [0,2.5])drum('kick',at+pos*beat,.25);
  for(const pos of [1,3])drum('rim',at+pos*beat,.095);
  for(let k=0;k<8;k++)drum('hat',at+(k*.5+(k%2?.035:0))*beat,k%2?.08:.11);
  // The last bar leaves some air before the first phrase returns.
  if(bar%8===7)note('piano',voicing[0]+12,at+3.65*beat,beat*.55,.13,.2);
 }
 // A short stereo room and dotted-eighth echo; circular tails preserve the loop.
 const dryL=left.slice(),dryR=right.slice();
 for(const [delay,level] of [[.031,.13],[.071,.09],[beat*.75,.12],[beat*1.5,.045]]){
  const offset=Math.round(delay*sampleRate);for(let i=0;i<length;i++){const ix=(i+offset)%length;left[ix]+=dryR[i]*level;right[ix]+=dryL[i]*level;}
 }
 let peak=0,sum=0;for(let i=0;i<length;i++){peak=Math.max(peak,Math.abs(left[i]),Math.abs(right[i]));sum+=left[i]**2+right[i]**2;}
 const rms=Math.sqrt(sum/(length*2)),gain=Math.min(.78/peak,.14/rms);
 for(let i=0;i<length;i++){left[i]*=gain;right[i]*=gain;}
 return {left,right,sampleRate,seconds:length/sampleRate,peak:peak*gain,rms:rms*gain};
}
