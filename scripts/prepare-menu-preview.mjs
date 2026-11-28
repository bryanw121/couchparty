// Frame-aligned listening excerpt of the actual MP3; no re-encoding.
import fs from 'node:fs';
const bytes=fs.readFileSync(new URL('../audio/main-menu.mp3',import.meta.url));
let offset=0,seconds=0,frames=[];
if(bytes.toString('ascii',0,3)==='ID3')offset=10+((bytes[6]&127)<<21)+((bytes[7]&127)<<14)+((bytes[8]&127)<<7)+(bytes[9]&127)+(bytes[5]&16?10:0);
while(offset+4<bytes.length&&seconds<17){
 const h=bytes.readUInt32BE(offset),version=(h>>>19)&3,layer=(h>>>17)&3,rateIndex=(h>>>10)&3,bitIndex=(h>>>12)&15;
 if(((h&0xffe00000)>>>0)!==0xffe00000||version===1||layer!==1||rateIndex===3||bitIndex===0||bitIndex===15){offset++;continue;}
 const rate=[44100,48000,32000][rateIndex]/(version===3?1:version===2?2:4);
 const bitrates=version===3?[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320]:[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160];
 const length=Math.floor((version===3?144000:72000)*bitrates[bitIndex]/rate)+((h>>>9)&1);
 if(offset+length>bytes.length)break;
 const frame=bytes.subarray(offset,offset+length),text=frame.toString('latin1');offset+=length;
 // Omit stream-length metadata so the short excerpt has the right duration.
 if(!frames.length&&(text.includes('Xing')||text.includes('Info')||text.includes('VBRI')))continue;
 frames.push(frame);seconds+=(version===3?1152:576)/rate;
}
if(seconds<16)throw Error('Could not prepare a complete listening excerpt.');
fs.mkdirSync(new URL('../dist/',import.meta.url),{recursive:true});
fs.writeFileSync(new URL('../dist/licensed-menu-preview.mp3',import.meta.url),Buffer.concat(frames));
console.log('Prepared '+seconds.toFixed(2)+'s of the actual recorded track without re-encoding.');
