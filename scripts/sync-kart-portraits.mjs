import fs from 'node:fs';
import { DRIVERS } from '../src/games/kart-roster.js';

const embedded = {};
for (const d of DRIVERS) {
  const png = fs.readFileSync(`public/kart-portraits/${d.id}.png`);
  embedded[d.id] = 'data:image/png;base64,' + png.toString('base64');
}
fs.writeFileSync('public/kart-portraits.js', 'var KART_PORTRAITS = ' + JSON.stringify(embedded) + ';\n');
console.log('Synced public/kart-portraits.js for', DRIVERS.length, 'drivers');
