// A self-contained review of the actual solo game, with no network dependencies.
import fs from 'node:fs';
import {loadImage,createCanvas} from '@napi-rs/canvas';
import {decoratePage} from './presentation.mjs';
const dest=process.argv[2]||'dist/beach-rally-preview.html';
const bundle=fs.readFileSync('web-dist/volley-view.js','utf8');
if(/fetch\(|XMLHttpRequest|WebSocket/.test(bundle))throw Error('The detailed Blender assets require a hosted game preview. Use build-volley-blender-review.mjs for the self-contained character review.');
const script='window.BEACH_PREVIEW=true;document.body.className="solo";'+bundle;
const html=decoratePage(fs.readFileSync('public/volley.html','utf8')).replace(/<script>[\s\S]*?<\/script>/,()=>'<script>'+script.replace(/<\/script/gi,'<\\/script')+'</script>');
const attr=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
let render='';
if(fs.existsSync('dist/volley-runtime-review.png')){
 const img=await loadImage('dist/volley-runtime-review.png'),canvas=createCanvas(960,540);canvas.getContext('2d').drawImage(img,0,0,960,540);
 const jpeg=canvas.toBuffer('image/jpeg',78).toString('base64');
 render='<details><summary>View court render · actual game meshes, Blender lighting</summary><img alt="Offline render of the actual Beach Rally court and four player meshes; this is not a browser screenshot" src="data:image/jpeg;base64,'+jpeg+'"></details>';
 if(fs.existsSync('dist/volley-athlete-review.png')){
  const athlete=await loadImage('dist/volley-athlete-review.png'),a=createCanvas(480,480);a.getContext('2d').drawImage(athlete,0,0,480,480);
  render=render.replace('</details>','<img style="max-width:480px;margin-top:12px" alt="Close inspection of the actual jointed athlete mesh during a spike; Blender render" src="data:image/jpeg;base64,'+a.toBuffer('image/jpeg',80).toString('base64')+'"></details>');
 }
}
const fragment='<div id="beach-rally-preview"><style>#beach-rally-preview{width:100%}#beach-rally-preview iframe{display:block;width:100%;height:660px;border:0;border-radius:18px;background:#142d3f}#beach-rally-preview details{margin-top:12px}#beach-rally-preview summary{min-height:44px;display:list-item;padding:10px 0}#beach-rally-preview details img{display:block;width:100%;height:auto;border-radius:14px}</style><iframe title="Play Beach Rally: actual 2v2 prototype with phone controls and three bots" sandbox="allow-scripts" allow="autoplay" srcdoc="'+attr(html)+'"></iframe>'+render+'</div>';
fs.writeFileSync(dest,fragment);if(Buffer.byteLength(fragment)>1_000_000)throw Error('Review exceeds 1 MB');
const check=fs.readFileSync(dest,'utf8');if(check.includes('/*VOLLEY_'))throw Error('Unresolved review markers');
console.log('Saved self-contained actual-game review:',Buffer.byteLength(fragment),'bytes');
