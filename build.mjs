// Bundles the Neon Function: minifies the pages' inline CSS/JS, then bundles server + pages.
import { build, transformSync } from 'esbuild';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import {decoratePage} from './scripts/presentation.mjs';
const rootDir = fileURLToPath(new URL('.', import.meta.url));
process.chdir(rootDir);
const mini = (html, target) => html
  .replace(/<script>([\s\S]*?)<\/script>/g, (_, js) => `<script>${transformSync(js, { minify: true, target }).code}</script>`)
  .replace(/<style>([\s\S]*?)<\/style>/g, (_, css) => `<style>${transformSync(css, { loader: 'css', minify: true }).code}</style>`)
  .replace(/>\s+</g, '><');
fs.mkdirSync('dist', { recursive: true });
await build({absWorkingDir:rootDir,entryPoints:{'volley-view':'web/volley-view.js','volley-controller':'web/volley-controller.js','coop-view':'web/coop-view.js','coop-controller':'web/coop-controller.js','isle-view':'web/isle/main.js','poker-celebrations':'web/poker-celebrations.js'},bundle:true,minify:true,legalComments:'none',platform:'browser',target:'es2018',format:'iife',outdir:'web-dist'});
// The 3D kart game loads from the public repo at a pinned commit (web-dist/KART_REF), so TVs never get a stale cached copy.
const kartArt = fs.readFileSync('public/kart-art.js', 'utf8').replace('/*KART_PORTRAITS*/', () => fs.readFileSync('public/kart-portraits.js', 'utf8')).replace('/*KART_ITEMS*/', () => 'var KART_ITEMS = ' + fs.readFileSync('public/kart-items.json', 'utf8') + ';').replace('/*KART_COURSES*/', () => fs.readFileSync('public/kart-courses.js', 'utf8'));
const inc = (html) => decoratePage(html.replace('/*KART_ART*/', () => kartArt)).replaceAll('__MENU_REF__',menuRef);
// The TV and phone pages ship the kart menu pictures (~1.6 MB) as a separate file that loads in the background,
// so the lobby and join QR code appear without waiting for them. The server fills in __PAGES_REF__ (src/pages.js).
const kartMenuArt = 'var KART_ITEMS = ' + fs.readFileSync('public/kart-items.json', 'utf8') + ';\n' + fs.readFileSync('public/kart-courses.js', 'utf8') + fs.readFileSync('public/kart-portraits.js', 'utf8');
const kartArtCode = fs.readFileSync('public/kart-art.js', 'utf8').replace('/*KART_PORTRAITS*/', '').replace('/*KART_ITEMS*/', '').replace('/*KART_COURSES*/', '');
const KART_MENU_ART_TAG = '<script async src="/game-assets/web-dist/kart-menu-art.js?ref=__PAGES_REF__" onload="window.CPKartArtReady&&window.CPKartArtReady()"></script>';
const incLight = (html) => decoratePage(html.replace('/*KART_ART*/', () => kartArtCode).replace('</head>', () => KART_MENU_ART_TAG + '</head>')).replaceAll('__MENU_REF__',menuRef);
const kartRef = (process.env.KART_REF || (fs.existsSync('web-dist/KART_REF') ? fs.readFileSync('web-dist/KART_REF', 'utf8') : 'main')).trim();
const menuRef = (fs.existsSync('web-dist/MENU_REF') ? fs.readFileSync('web-dist/MENU_REF','utf8') : kartRef).trim();
fs.writeFileSync('dist/tv.html', mini(incLight(fs.readFileSync('public/tv.html', 'utf8')).replaceAll('__KART_REF__', kartRef).replace('__MUSIC_REF__', kartRef), 'es5'));
fs.writeFileSync('dist/play.html', mini(incLight(fs.readFileSync('public/play.html', 'utf8')).replaceAll('__KART_REF__', kartRef), 'es2018'));
fs.writeFileSync('dist/kart-art-review.html',mini(inc(fs.readFileSync('public/kart-art-review.html','utf8')).replace('__KART_REF__',kartRef),'es2018'));
fs.writeFileSync('dist/kart-solo.html',mini(inc(fs.readFileSync('public/kart-solo.html','utf8')).replace('__KART_REF__',kartRef),'es2018'));
fs.writeFileSync('dist/phone-test.html',mini(inc(fs.readFileSync('public/phone-test.html','utf8')),'es2018'));
fs.writeFileSync('dist/karaoke-test.html',mini(inc(fs.readFileSync('public/karaoke-test.html','utf8')),'es2018'));
fs.writeFileSync('dist/volley.html',mini(inc(fs.readFileSync('public/volley.html','utf8')).replaceAll('__KART_REF__',kartRef),'es2018'));
fs.writeFileSync('web-dist/kart-menu-art.js', kartMenuArt);
fs.writeFileSync('dist/coop.html',mini(inc(fs.readFileSync('public/coop.html','utf8')).replaceAll('__KART_REF__',kartRef),'es2018'));
fs.writeFileSync('dist/isle.html',mini(inc(fs.readFileSync('public/isle.html','utf8')).replaceAll('__KART_REF__',kartRef),'es2018'));
// Same pages go to web-dist/pages for the public repo; the server fetches them at PAGES_REF.
fs.mkdirSync('web-dist/pages', { recursive: true });
for (const n of ['tv', 'play']) fs.copyFileSync(`dist/${n}.html`, `web-dist/pages/${n}.html`);
fs.copyFileSync('dist/kart-art-review.html','web-dist/pages/kart-art-review.html');
fs.copyFileSync('dist/kart-solo.html','web-dist/pages/kart-solo.html');
fs.copyFileSync('dist/phone-test.html','web-dist/pages/phone-test.html');
fs.copyFileSync('dist/karaoke-test.html','web-dist/pages/karaoke-test.html');
fs.copyFileSync('dist/volley.html','web-dist/pages/volley.html');
fs.copyFileSync('dist/coop.html','web-dist/pages/coop.html');
fs.copyFileSync('dist/isle.html','web-dist/pages/isle.html');
await build({
  absWorkingDir: rootDir,
  entryPoints: ['src/function.js'], bundle: true, minify: true, legalComments: 'none',
  platform: 'node', target: 'node24', format: 'esm', outfile: 'dist/index.mjs',
  loader: { '.html': 'text' },
  plugins: [{ name: 'pages', setup(b) { b.onResolve({ filter: /public\/(tv|play)\.html$/ }, (a) => ({ path: fileURLToPath(new URL(`./dist/${a.path.split('/').pop()}`, import.meta.url)) })); } }],
});
console.log('built', fs.statSync('dist/index.mjs').size, 'bytes');
