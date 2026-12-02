// Live HTTP/byte checks only; does not claim physical browser playback.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const base=process.argv[2]?.replace(/\/$/,''),pages=process.argv[3];
if(!base||!pages)throw Error('Supply base URL and pages commit');
const menu=fs.readFileSync('web-dist/MENU_REF','utf8').trim(),hash=x=>createHash('sha256').update(x).digest('hex');
for(const name of ['tv','play','kart-solo']){
 const r=await fetch(base+'/'+name+'?menu-check='+Date.now());assert.equal(r.status,200);
 const html=await r.text(),expected=execFileSync('git',['show',pages+':web-dist/pages/'+name+'.html'],{maxBuffer:20000000}).toString();
 assert.equal(hash(Buffer.from(html)),hash(Buffer.from(expected)),'live '+name+' page hash must match its published commit');assert.ok(html.includes(menu));assert.ok(!html.includes('__MENU_REF__'));assert.match(html,/CPMenuPreviews/);
 if(name==='kart-solo')for(const label of ['50cc','100cc','150cc'])assert.ok(html.includes(label));
}
for(const game of ['poker','kart','kart-50','kart-100','kart-150','volley']){
 const file='public/menu-previews/'+game+'.mp4',url=base+'/game-assets/'+file+'?ref='+menu,expected=fs.readFileSync(file);
 const r=await fetch(url);assert.equal(r.status,200);assert.equal(r.headers.get('content-type'),'video/mp4');assert.equal(hash(Buffer.from(await r.arrayBuffer())),hash(expected));
 const range=await fetch(url,{headers:{range:'bytes=0-1'}});assert.equal(range.status,206);assert.equal(range.headers.get('content-range'),'bytes 0-1/'+expected.length);assert.deepEqual(Buffer.from(await range.arrayBuffer()),expected.subarray(0,2));
 const tail=await fetch(url,{headers:{range:'bytes=-8'}});assert.equal(tail.status,206);assert.deepEqual(Buffer.from(await tail.arrayBuffer()),expected.subarray(-8));
 const head=await fetch(url,{method:'HEAD'});assert.equal(head.status,200);assert.equal(head.headers.get('content-type'),'video/mp4');assert.equal(head.headers.get('accept-ranges'),'bytes');
 // The Neon edge omits Content-Length on HEAD, which HTTP permits. GET/range
 // integrity above verifies the actual length and every byte independently.
 if(head.headers.has('content-length'))assert.equal(head.headers.get('content-length'),String(expected.length));
 console.log('PASS live',game,'film bytes, MIME, Safari byte ranges and HEAD');
}
console.log('PASS exact live TV/phone pages and pinned preview source; physical browser/TV playback not measured');
