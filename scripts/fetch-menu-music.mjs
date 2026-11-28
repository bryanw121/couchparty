// Explicit authoring command only. Normal builds use the committed MP3 offline.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const source=JSON.parse(fs.readFileSync(new URL('../audio/main-menu-source.json',import.meta.url),'utf8'));
const response=await fetch(source.downloadUrl);
if(!response.ok)throw Error('Menu music download failed: '+response.status);
const bytes=Buffer.from(await response.arrayBuffer());
if(bytes.length!==source.bytes||createHash('sha256').update(bytes).digest('hex')!==source.sha256)throw Error('The downloaded track changed; review the source and license before updating it.');
fs.writeFileSync(new URL('../audio/main-menu.mp3',import.meta.url),bytes);
console.log('Restored verified original recording:',source.title,'by',source.artist,'('+source.license+').');
