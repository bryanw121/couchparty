import fs from 'node:fs';
import {createCanvas,loadImage} from '@napi-rs/canvas';
const output=process.argv[2];if(!output)throw Error('Specify the review destination');
let html=fs.readFileSync('scripts/volley-anime-review.template.html','utf8');
for(const [key,name] of Object.entries({MALE:'male-portrait',FEMALE:'female-portrait',PAIR:'athletes-pair',ACTION:'athletes-action',REAR:'athletes-rear',COURT:'court',SPIKE:'spike'})){
 const img=await loadImage(`dist/anime-${name}.png`),w=Math.min(900,img.width),h=Math.round(w*img.height/img.width),c=createCanvas(w,h);
 c.getContext('2d').drawImage(img,0,0,w,h);
 html=html.replace(`__${key}__`,'data:image/jpeg;base64,'+c.toBuffer('image/jpeg',85).toString('base64'));
}
if(/__[A-Z]+__/.test(html))throw Error('Unresolved review image');
if(Buffer.byteLength(html)>1_000_000)throw Error('Review exceeds inline size budget');
fs.writeFileSync(output,html);console.log(`Saved self-contained actual model review: ${Buffer.byteLength(html)} bytes`);
