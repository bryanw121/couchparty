// Resize embedded authoring maps without changing geometry, UVs or skin data.
import fs from 'node:fs';
import {loadImage,createCanvas} from '@napi-rs/canvas';
const anime=process.argv.includes('--anime');
for(const gender of ['male','female']){
 const path='public/volley-assets/'+(anime?'anime-':'')+'athlete-'+gender+'.glb',source=fs.readFileSync(path);
 if(source.toString('ascii',0,4)!=='glTF')throw Error('Not a GLB');
 const jsonSize=source.readUInt32LE(12),doc=JSON.parse(source.toString('utf8',20,20+jsonSize)),binStart=28+jsonSize;
 if(doc.buffers.length!==1||doc.buffers[0].uri)throw Error('Expected one self-contained binary buffer');
 const replacements=new Map();
 for(const image of doc.images){
  const view=doc.bufferViews[image.bufferView],start=binStart+(view.byteOffset||0),bytes=source.subarray(start,start+view.byteLength),img=await loadImage(bytes);
  const limit=anime?1024:/Normal|Roughness|Hair/.test(image.name)?512:1024;
  if(Math.max(img.width,img.height)<=limit)continue;
  const scale=limit/Math.max(img.width,img.height),c=createCanvas(Math.round(img.width*scale),Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  replacements.set(image.bufferView,c.toBuffer('image/png'));image.mimeType='image/png';
 }
 const chunks=[];let cursor=0;
 for(const [i,view]of doc.bufferViews.entries()){
  const pad=(-cursor)&3;if(pad){chunks.push(Buffer.alloc(pad));cursor+=pad;}
  const start=binStart+(view.byteOffset||0),bytes=replacements.get(i)||source.subarray(start,start+view.byteLength);view.byteOffset=cursor;view.byteLength=bytes.length;chunks.push(bytes);cursor+=bytes.length;
 }
 if(cursor%4){const pad=4-cursor%4;chunks.push(Buffer.alloc(pad));cursor+=pad;}
 const binary=Buffer.concat(chunks);doc.buffers[0].byteLength=binary.length;
 let json=Buffer.from(JSON.stringify(doc));json=Buffer.concat([json,Buffer.alloc((-json.length)&3,32)]);
 const header=Buffer.alloc(20);header.write('glTF');header.writeUInt32LE(2,4);header.writeUInt32LE(28+json.length+binary.length,8);header.writeUInt32LE(json.length,12);header.write('JSON',16);
 const binHeader=Buffer.alloc(8);binHeader.writeUInt32LE(binary.length);binHeader.write('BIN\0',4);
 const result=Buffer.concat([header,json,binHeader,binary]);if(result.length>8_000_000)throw Error('Runtime model exceeds budget');
 fs.writeFileSync(path+'.tmp',result);fs.renameSync(path+'.tmp',path);console.log(gender,source.length,'→',result.length,'bytes; geometry and skin buffers preserved');
 if(anime)fs.copyFileSync(path,'art-source/volley-anime/exports/anime-athlete-'+gender+'.glb');
}
