// Bake the actual runtime IK into temporary textured GLBs for native menu renders.
// Geometry, skin weights, images and materials remain copied from the game GLB.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {loadDriver,wheelFor,DriverGrip} from './driver-grip-fixture.mjs';
const models=JSON.parse(fs.readFileSync('dist/menu-karts.json'));
fs.mkdirSync('dist/driver-grip-animation',{recursive:true});
const hash=b=>createHash('sha256').update(b).digest('hex');
const clamp=(t,a,b)=>Math.max(a,Math.min(b,t));
export function wheelAngle(mode,frame){
 if(mode==='review')return .62*Math.sin(2*Math.PI*(frame-1)/48);
 let t=(frame-1)/24;if(mode!=='home')t={50:.8,100:1.1,150:3}[mode]+t*{50:.58,100:1,150:1.25}[mode];
 const drift=mode==='50'?0:Math.sin(Math.PI*clamp((t-1.1)/2,0,1));
 const y=14*(t-.5+.5*Math.exp(-2*t));return clamp(-.5*drift-.28*Math.sin(y*.06),-.65,.65);
}
for(const model of models){
 const who=model.name.toLowerCase(),source=fs.readFileSync(model.driverGlb.path);if(hash(source)!==model.driverGlb.sha256)throw Error('Stale kart export');
 model.driverAnimations={};
 for(const mode of ['home','50','100','150','review']){
  const avatar=await loadDriver(who),{body,wheel}=wheelFor(who);body.add(avatar);const grip=new DriverGrip(avatar,wheel,who);
  const length=source.readUInt32LE(12),json=JSON.parse(source.subarray(20,20+length).toString()),bin=source.subarray(28+length);
  const pieces=[bin];let offset=bin.length;
  const addAccessor=(values,type)=>{const buffer=Buffer.from(new Float32Array(values).buffer);const pad=(4-offset%4)%4;if(pad){pieces.push(Buffer.alloc(pad));offset+=pad;}const view=json.bufferViews.length;json.bufferViews.push({buffer:0,byteOffset:offset,byteLength:buffer.length});pieces.push(buffer);offset+=buffer.length;const accessor=json.accessors.length;json.accessors.push({bufferView:view,componentType:5126,count:values.length/(type==='SCALAR'?1:4),type,...(type==='SCALAR'?{min:[Math.min(...values)],max:[Math.max(...values)]}:{})});return accessor;};
  const frames=mode==='home'?192:mode==='review'?49:96,angles=[];
  const tracks=new Map();for(const node of json.nodes)if(/^Grip(?:Upper|Fore|Hand)[LR]$/.test(node.name))tracks.set(node.name,[]);
  for(let frame=1;frame<=frames;frame++){
   wheel.rotation.z=wheelAngle(mode,frame);angles.push(wheel.rotation.z);if(grip.update()>.002)throw Error('Baked hands lost grip: '+who+' '+mode+' '+frame);
   for(const [name,values]of tracks)values.push(...avatar.getObjectByName(name).quaternion.toArray());
  }
  const input=addAccessor(Array.from({length:frames},(_,i)=>(i+1)/24),'SCALAR');
  const animation={name:'SteeringGrip',samplers:[],channels:[]};
  for(const [name,values]of tracks){const sampler=animation.samplers.length;animation.samplers.push({input,output:addAccessor(values,'VEC4'),interpolation:'LINEAR'});animation.channels.push({sampler,target:{node:json.nodes.findIndex(n=>n.name===name),path:'rotation'}});}
  json.animations=[animation];json.buffers[0].byteLength=offset;
  let j=Buffer.from(JSON.stringify(json));j=Buffer.concat([j,Buffer.alloc((4-j.length%4)%4,32)]);let b=Buffer.concat(pieces);b=Buffer.concat([b,Buffer.alloc((4-b.length%4)%4)]);
  const header=Buffer.alloc(12),jh=Buffer.alloc(8),bh=Buffer.alloc(8);header.writeUInt32LE(0x46546c67,0);header.writeUInt32LE(2,4);header.writeUInt32LE(28+j.length+b.length,8);jh.writeUInt32LE(j.length);jh.writeUInt32LE(0x4e4f534a,4);bh.writeUInt32LE(b.length);bh.writeUInt32LE(0x004e4942,4);
  const path='dist/driver-grip-animation/'+who+'-'+mode+'.glb';fs.writeFileSync(path,Buffer.concat([header,jh,j,bh,b]));
  model.driverAnimations[mode]={path,sourceSha256:model.driverGlb.sha256,angles};
 }
 console.log('Baked live IK for',model.name,'into all four menu films and close-up review');
}
fs.writeFileSync('dist/menu-karts.json',JSON.stringify(models));
