// Original Couch Party compositions. No sampled recordings or third-party melodies.
export const VOLLEY_MUSIC={title:'Sunset Sideout',bpm:112,bars:32};
const chords=[[45,[61,64,68,71]],[50,[62,66,69,73]],[47,[62,66,69,73]],[52,[62,64,68,71]],
 [45,[61,64,68,71]],[54,[61,64,69,73]],[50,[62,66,69,73]],[52,[62,64,68,71]]];
const melody=[[[.5,76],[1.25,73],[2,71],[2.75,73],[3.5,76]],[[0,78],[1.5,76],[2.5,73],[3.25,74]],
 [[.5,78],[1.25,76],[2,74],[3,73]],[[0,71],[1.5,68],[2.5,71],[3.5,73]],
 [[0,76],[.75,80],[1.5,81],[2.75,80],[3.5,76]],[[.5,73],[1.5,76],[2.25,73],[3.25,69]],
 [[0,74],[1,78],[2.5,76],[3.25,74]],[[.5,71],[1.25,73],[2,68],[3,71]]];
export function renderVolleyMusic(instrumentSamples,{victory=false,sampleRate=44100}={}){
 const beat=60/VOLLEY_MUSIC.bpm,bars=victory?8:VOLLEY_MUSIC.bars,length=Math.round(bars*4*beat*sampleRate),left=new Float32Array(length),right=new Float32Array(length),cache=new Map();
 let seed=87231;const noise=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1;};
 function mix(pcm,time,volume,pan=0){const at=Math.round(time*sampleRate),l=Math.sqrt((1-pan)/2)*volume,r=Math.sqrt((1+pan)/2)*volume;for(let i=0;i<pcm.length;i++){const ix=(at+i)%length;left[ix]+=pcm[i]*l;right[ix]+=pcm[i]*r;}}
 function note(kind,midi,t,d,v,pan=0){const key=[kind,midi,d].join(':');if(!cache.has(key))cache.set(key,instrumentSamples(kind,440*2**((midi-69)/12),d,sampleRate));const pcm=cache.get(key);mix(pcm,t,v,pan);if(kind==='marimba'){mix(pcm,t+beat*.75,v*.14,-pan);mix(pcm,t+beat*1.5,v*.045,pan);}}
 function drum(kind,t,v){const dur=kind==='kick'?.34:kind==='clap'?.13:.065,pcm=new Float32Array(Math.ceil(dur*sampleRate));let phase=0,prev=0;for(let i=0;i<pcm.length;i++){const age=i/sampleRate,n=noise(),hi=n-prev;prev=n;phase+=2*Math.PI*(46+105*Math.exp(-age*40))/sampleRate;pcm[i]=Math.min(1,age/.001)*(kind==='kick'?Math.sin(phase)*Math.exp(-age*17):kind==='clap'?hi*.35*Math.exp(-age*32):hi*.18*Math.exp(-age*65));}mix(pcm,t,v,kind==='hat'?.4:kind==='clap'?-.2:0);}
 for(let bar=0;bar<bars;bar++){
  const [bass,chord]=chords[bar%8],at=bar*4*beat,section=Math.floor(bar/8),breakdown=!victory&&section===2;
  for(const pos of [.5,1.5,2.5,3.5])for(let j=0;j<chord.length;j++)note('piano',chord[j],at+pos*beat+j*.009,beat*.48,.18,-.3);
  for(const [pos,pitch]of [[0,bass],[1.5,bass],[2,bass+12],[2.75,bass+7],[3.5,bass]])note('bass',pitch,at+pos*beat,beat*.54,.58);
  if(!breakdown||bar%2===0)for(const pos of [0,1,2,3])drum('kick',at+pos*beat,.6);
  if(!breakdown)for(const pos of [1,3])drum('clap',at+pos*beat,.4);
  for(let i=0;i<8;i++)drum('hat',at+(i*.5+(i%2?.025:0))*beat,i%2?.3:.16);
  for(const [pos,pitch]of melody[bar%8]){
   note('marimba',pitch+(victory?12:0),at+pos*beat,beat*.62,breakdown?.24:.4,.22);
   if(section===1||section===3||victory)note('piano',pitch-12,at+pos*beat,beat*.55,.13,-.12);
  }
  if((section===1||section===3)&&bar%2===0)for(const pitch of chord)note('strings',pitch,at,beat*3.5,.055,.1);
  if(bar%8===7)for(const pos of [3,3.25,3.5,3.75])drum('clap',at+pos*beat,.18);
 }
 let peak=0;for(let i=0;i<length;i++)peak=Math.max(peak,Math.abs(left[i]),Math.abs(right[i]));
 const gain=.86/peak;let sum=0;for(let i=0;i<length;i++){left[i]*=gain;right[i]*=gain;sum+=left[i]**2+right[i]**2;}
 return {left,right,sampleRate,seconds:length/sampleRate,peak:.86,rms:Math.sqrt(sum/(2*length))};
}
