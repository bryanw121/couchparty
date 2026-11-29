// The menu cover uses the same runtime court/models inspected in Blender.
import fs from 'node:fs';
import {createCanvas,loadImage} from '@napi-rs/canvas';
const image=await loadImage('dist/volley-runtime-review.png');
if(image.width!==1280||image.height!==720)throw Error('Export/render the full runtime court before preparing the cover');
const canvas=createCanvas(960,540);canvas.getContext('2d').drawImage(image,0,0,960,540);
fs.writeFileSync('public/volley-cover.jpg',canvas.toBuffer('image/jpeg',85));
console.log('Prepared original runtime-mesh volleyball cover');
