import fs from 'node:fs';
import {createCanvas,loadImage} from '@napi-rs/canvas';
const output=process.argv[2];if(!output)throw Error('Specify review destination');
const specs=[['Male athlete · face and uniform','dist/volley-blender-male-portrait.png'],['Female athlete · face and uniform','dist/volley-blender-female-portrait.png'],['Both Blender-built athletes','dist/volley-blender-athletes.png']];
let sections='';
for(const [i,[label,path]]of specs.entries()){
 const image=await loadImage(path),w=Math.min(960,image.width),h=Math.round(w*image.height/image.width),canvas=createCanvas(w,h);canvas.getContext('2d').drawImage(image,0,0,w,h);
 const src='data:image/jpeg;base64,'+canvas.toBuffer('image/jpeg',88).toString('base64');
 sections+='<section data-variant="'+label+'" aria-label="'+label+'"'+(i?' hidden':'')+'><div class="asset-stage"><img alt="'+label+' · native Blender render of the actual skinned game asset, adapted from Quaternius CC0 models" src="'+src+'"></div></section>';
}
const fragment='<div id="volley-blender-review" class="viz-carousel" aria-label="Blender character upgrade"><style>#volley-blender-review .asset-stage{height:clamp(360px,112vw,720px);background:#17313d;border-radius:14px;overflow:hidden;display:flex;align-items:center;justify-content:center}#volley-blender-review img{width:100%;height:100%;object-fit:contain;display:block}</style>'+sections+'</div>';
fs.writeFileSync(output,fragment);if(Buffer.byteLength(fragment)>1_000_000)throw Error('Review exceeds 1 MB');console.log('Saved large Blender character review:',Buffer.byteLength(fragment),'bytes');
