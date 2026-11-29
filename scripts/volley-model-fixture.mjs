// Native parsing of the actual self-contained game GLBs, without a browser.
import fs from 'node:fs';
import {loadImage} from '@napi-rs/canvas';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export async function readAthleteTemplates(style='standard'){
  globalThis.self??=globalThis;
  globalThis.createImageBitmap??=async blob=>loadImage(Buffer.from(await blob.arrayBuffer()));
  const loader=new GLTFLoader();
  return Promise.all(['male','female'].map(async name=>{
    const bytes=fs.readFileSync('public/volley-assets/'+(style==='anime'?'anime-':'')+'athlete-'+name+'.glb');
    const parsed=await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');return parsed.scene;
  }));
}
