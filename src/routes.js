// Plain HTTP routes shared by the local server and the Neon Function.
// The TV draws its join QR code itself (qrcode-generator, inlined by build.mjs), so no outside service is needed.
export function phoneTestRedirect(url,userAgent='') {
  if(url.pathname!=='/'||url.searchParams.has('room')||url.searchParams.get('tv')==='1')return false;
  if(/TV|Tizen|WebOS|web0s|Silk|AFT|Roku|CrKey/i.test(userAgent))return false;
  return /iPhone|iPod|Android.*Mobile|Mobile.*Android/i.test(userAgent);
}
// Lets a phone add Couch Party to its home screen and open it with no browser bars (Android; iPhone uses the apple-mobile-web-app meta tags).
const MANIFEST = JSON.stringify({
  id: '/play', name: 'Couch Party', short_name: 'Couch Party', start_url: '/play', scope: '/',
  display: 'fullscreen', display_override: ['fullscreen', 'standalone'], background_color: '#0E1020', theme_color: '#0E1020',
  icons: [192, 512].map((size) => ({ src: `/game-assets/public/app-icon-${size}.png`, sizes: `${size}x${size}`, type: 'image/png', purpose: 'any maskable' })),
});
export async function route(url, pages, userAgent='') {
  const path = url.pathname.replace(/\/+$/, '') || '/';
  const html = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache', vary:'User-Agent' };
  if(phoneTestRedirect(url,userAgent))return {status:302,headers:{location:'/test','cache-control':'no-store',vary:'User-Agent'},body:''};
  if (path === '/' || path === '/tv') return { status: 200, headers: html, body: pages.tv };
  if (path === '/play' || path === '/join') return { status: 200, headers: html, body: pages.play };
  if (path === '/manifest.webmanifest') return { status: 200, headers: { 'content-type': 'application/manifest+json', 'cache-control': 'no-cache' }, body: MANIFEST };
  if (path === '/health') return { status: 200, headers: { 'content-type': 'text/plain' }, body: 'ok' };
  return { status: 404, headers: html, body: `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>CouchParty · Page not found</title><style>*{box-sizing:border-box}body{margin:0;min-height:100dvh;display:grid;place-items:center;padding:24px;background:radial-gradient(ellipse at top,#294c59,#0e192c 65%);color:#f5f0e5;font-family:system-ui,sans-serif}main{max-width:440px}b{color:#a6edcc;font-size:22px}small{display:block;color:#f2c887;margin-top:40px;letter-spacing:3px}h1{font-size:42px;letter-spacing:-2px;line-height:1.1}p{color:#b6c6da;line-height:1.6}nav{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}a{padding:14px 20px;min-height:48px;border-radius:14px;text-decoration:none;background:#a6edcc;color:#173b31;font-weight:750}a+ a{background:#20354b;color:#e4ecf5;border:1px solid #7390b144}a:focus-visible{outline:3px solid #f2c887;outline-offset:3px}</style><main><b>CouchParty</b><small>404 / WRONG TURN</small><h1>The party's one tap away.</h1><p>We couldn't find that page. Join your friends or head back to the main screen.</p><nav><a href="/play">Join a party</a><a href="/tv">Open TV screen</a></nav></main></html>` };
}
