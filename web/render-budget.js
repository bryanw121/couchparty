// Keep game controls responsive on large/Retina displays without reducing HUD resolution.
export class RenderBudget{
 constructor(){this.scale=1;this.ceiling=1;this.elapsed=0;this.frames=0;this.good=0;}
 resize(width,height,dpr){this.ceiling=Math.min(dpr||1,Math.sqrt(2500000/Math.max(1,width*height)));this.floor=Math.min(.6,this.ceiling*.6);this.scale=this.configured?Math.min(this.scale,this.ceiling):this.ceiling;this.configured=true;return this.scale;}
 sample(milliseconds){
  if(milliseconds<=0||milliseconds>120){this.elapsed=0;this.frames=0;return null;}
  this.elapsed+=milliseconds;this.frames++;if(this.elapsed<2000)return null;
  const mean=this.elapsed/this.frames;this.elapsed=0;this.frames=0;let next=this.scale;
  if(mean>22){next=Math.max(this.floor,this.scale*.85);this.good=0;}else if(mean<18){if(++this.good>=4){next=Math.min(this.ceiling,this.scale*1.08);this.good=0;}}else this.good=0;
  if(Math.abs(next-this.scale)<.01)return null;this.scale=next;return next;
 }
}
