// Visual snapshots are replaceable; game actions and button edges are not.
export function wireFrame(value){
  if(typeof value==='number')return Number.isInteger(value)?value:Math.round(value*1000)/1000;
  if(Array.isArray(value))return value.map(wireFrame);
  if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,wireFrame(v)]));
  return value;
}
export function controllerFrame(g){return {kind:g.kind,phase:g.phase,paused:!!g.paused,serverId:g.serverId,serveRound:g.serveRound,time:g.time,score:g.score,target:g.target,event:g.event,call:g.call,winner:g.winner,touches:g.touches,touchTeam:g.touchTeam,matchPoint:g.matchPoint,receiver:g.receiver,perfect:g.perfect,players:g.players.map(({id,name,team,bot,queuedShot,hits})=>({id,name,team,bot,queuedShot,hits}))};}
export function volatileSend(ws,data){if(ws?.readyState!==1||(ws.bufferedAmount||0)>65536)return false;try{ws.send(data);return true;}catch{return false;}}
export class RelayOutbox{
  constructor(){this.items=[];this.slots=new Map();}
  get length(){return this.items.length;}
  push(dest,body){
    let key=null,channel=dest,m;
    try{m=JSON.parse(body);}catch{}
    if(m?.c)channel+=':'+m.c;
    if(m?.d){try{m=JSON.parse(m.d);}catch{m=null;}}
    if(m?.t==='volley:frame'||m?.t==='khud'||(m?.t==='coop:frame'&&m.g?.world==='isle'))key=channel+':'+m.t;
    // Only merge movement while every action/button level is unchanged.
    if(m?.t==='kin')key=channel+':kin:'+JSON.stringify([m.g,m.b,m.d,m.i,m.a]);
    if(m?.t==='volley:input')key=channel+':volley:'+JSON.stringify([m.jump,m.spike,m.pass,m.set,m.hit,m.dive,m.reset]);
    const prior=this.slots.get(channel);
    if(key&&prior?.key===key){this.items[prior.index]=[dest,body];return;}
    const index=this.items.push([dest,body])-1;
    if(key)this.slots.set(channel,{key,index});else this.slots.delete(channel);
  }
  take(){const batch=this.items;this.items=[];this.slots.clear();return batch;}
  prepend(batch){const rest=this.take();for(const [dest,body]of [...batch,...rest])this.push(dest,body);}
}
