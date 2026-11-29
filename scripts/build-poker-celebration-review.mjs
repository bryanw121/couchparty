import fs from 'node:fs';
import {createCanvas,loadImage} from '@napi-rs/canvas';
const output=process.argv[2];if(!output)throw Error('Specify review destination');
const root='art-source/poker-celebrations/',{concepts}=JSON.parse(fs.readFileSync(root+'storyboards.json'));
let html=fs.readFileSync('scripts/poker-celebration-review.template.html','utf8');
const boards=new Map();
for(const concept of concepts){
 let img=boards.get(concept.board);if(!img){img=await loadImage(root+'concepts/'+concept.board);boards.set(concept.board,img);}
 // Generated boards have slightly different horizontal gutter positions.
 const split=concept.board==='hero-hands-board.png'?488:511,top=concept.quadrant<2;
 const sw=img.width/2,sh=top?split-1:img.height-split-3,x=(concept.quadrant%2)*sw,y=top?0:split+3,c=createCanvas(720,Math.round(720*sh/sw));
 c.getContext('2d').drawImage(img,x,y,sw,sh,0,0,c.width,c.height);
 const jpg=c.toBuffer('image/jpeg',84);fs.writeFileSync(root+'concepts/'+concept.id+'.jpg',jpg);
 const inline=createCanvas(640,Math.round(c.height*640/c.width));inline.getContext('2d').drawImage(c,0,0,inline.width,inline.height);
 html=html.replace('__'+concept.id+'__','data:image/jpeg;base64,'+inline.toBuffer('image/jpeg',73).toString('base64'));
}
if(/__[a-z-]+__/.test(html))throw Error('Unresolved image');
if(Buffer.byteLength(html)>1_000_000)throw Error('Review exceeds inline size budget');
fs.writeFileSync(output,html);console.log('Saved eight static animation concepts:',Buffer.byteLength(html),'bytes');
