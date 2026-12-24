import { gzipSync } from 'node:zlib';

// Serve pinned public game files with browser-safe MIME types. The growing art
// repository exceeds jsDelivr's package limit, so fetch GitHub's raw files.
const assetCache = new Map();
let assetCacheBytes = 0;
const MAX_ASSET_CACHE_BYTES = 64 * 1024 * 1024;

function isCompressible(type) {
  return type.startsWith('text/javascript') || type === 'model/gltf-binary';
}

function cachePut(key, entry) {
  const prev = assetCache.get(key);
  if (prev) {
    assetCacheBytes -= prev.size;
    assetCache.delete(key);
  }
  assetCache.set(key, entry);
  assetCacheBytes += entry.size;
  while (assetCacheBytes > MAX_ASSET_CACHE_BYTES && assetCache.size > 1) {
    const [oldestKey, oldest] = assetCache.entries().next().value;
    assetCache.delete(oldestKey);
    assetCacheBytes -= oldest.size;
  }
}

export function assetType(path) {
  if(/^public\/menu-previews\/(?:poker|kart(?:-50|-100|-150)?|volley|coop)\.mp4$/.test(path))return 'video/mp4';
  if(/^public\/volley-assets\/(?:anime-)?athlete-(?:male|female)\.glb$/.test(path))return 'model/gltf-binary';
  if(/^public\/volley-pro\/pro-(?:mia|rio|dev|ari)\.glb$/.test(path))return 'model/gltf-binary';
  if(path==='public/volley-pro/pro-motion.json')return 'application/json';
  if(path==='public/volley-pro/crowd.mp4')return 'video/mp4';
  if(path==='public/volley-pro/crowd.webm')return 'video/webm';
  if(path==='public/volley-pro/sky.hdr')return 'application/octet-stream';
  if(/^public\/volley-pro\/[a-z-]+\.webp$/.test(path))return 'image/webp';
  if(/^public\/isle-assets\/[a-z0-9_]+\.(?:webp|jpg|glb|hdr)$/.test(path))return {webp:'image/webp',jpg:'image/jpeg',glb:'model/gltf-binary',hdr:'application/octet-stream'}[path.split('.').pop()];
  if(/^public\/coop-assets\/[a-z0-9-]+\.glb$/.test(path))return 'model/gltf-binary';
  if(/^public\/coop-audio\/[a-z0-9_]+\.mp3$/.test(path))return 'audio/mpeg';
  return ['web-dist/kart.js','web-dist/kart-menu-art.js','web-dist/kart-art-review.js','web-dist/kart-solo.js','web-dist/volley-view.js','web-dist/volley-controller.js','web-dist/coop-view.js','web-dist/coop-controller.js','web-dist/isle-view.js','web-dist/poker-celebrations.js'].includes(path)
    ? 'text/javascript; charset=utf-8'
    : ['audio/kart-instrumental-preview.wav','audio/kart-countdown-preview.wav','audio/kart-driver-voices-preview.wav'].includes(path) ? 'audio/wav'
    : /^audio\/(?:volley-(?:match|victory)|kart-(?:meadow|sunset|frosty|neon|menu|victory)|lobby|main-menu|airport-lounge|card(?:Fan1|Place[12]|Shove1|Shuffle|Slide[123]))\.mp3$/.test(path)
      ? 'audio/mpeg' : (['public/art-review/four-player-lighting-study.png','public/art-review/presentation-study.png'].includes(path)||/^public\/app-icon-(?:180|192|512)\.png$/.test(path)) ? 'image/png'
      : /^public\/models\/(?:drivers|karts|items|courses)\/[a-z0-9_-]+\.glb$/.test(path) ? 'model/gltf-binary'
      : /^public\/textures\/[a-z0-9_-]+\.jpg$/.test(path) ? 'image/jpeg'
      : /^public\/textures\/[a-z0-9_-]+\.png$/.test(path) ? 'image/png' : null;
}
// Safari requests byte ranges before it will play an inline MP4.
export function menuVideoResponse(raw,request,cacheControl) {
  const headers={'content-type':'video/mp4','accept-ranges':'bytes','cache-control':cacheControl,'x-content-type-options':'nosniff'};
  const size=raw.byteLength,range=request?.headers?.get('range');
  const head=request?.method==='HEAD';
  if(range){
    const match=/^bytes=(\d*)-(\d*)$/.exec(range);
    let start=match&&match[1]?Number(match[1]):0,end=match&&match[2]?Number(match[2]):size-1;
    if(match&&!match[1]&&match[2]){start=Math.max(0,size-Number(match[2]));end=size-1;}
    if(!match||(!match[1]&&!match[2])||!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=size||end<start||(!match[1]&&Number(match[2])===0)){
      return new Response(null,{status:416,headers:{...headers,'content-range':'bytes */'+size}});
    }
    end=Math.min(end,size-1);headers['content-range']='bytes '+start+'-'+end+'/'+size;headers['content-length']=String(end-start+1);
    return new Response(head?null:raw.subarray(start,end+1),{status:206,headers});
  }
  headers['content-length']=String(size);return new Response(head?null:raw,{headers});
}
export async function gameAsset(url, request) {
  const path = url.pathname.slice('/game-assets/'.length);
  const type = assetType(path);
  if (!type) return new Response('Not found', { status: 404 });
  const pinned = url.searchParams.has('ref');
  const ref = url.searchParams.get('ref') || String(process.env.PAGES_REF || '').trim();
  if (!/^[0-9a-f]{7,40}$/.test(ref)) return new Response('Release unavailable', { status: 503 });
  const acceptsGzip = /\bgzip\b/i.test(request?.headers?.get('accept-encoding') || '');
  const cacheKey = `${ref}/${path}`;

  if (pinned && assetCache.has(cacheKey)) {
    const entry = assetCache.get(cacheKey);
    assetCache.delete(cacheKey);
    assetCache.set(cacheKey, entry);
    if(type==='video/mp4')return menuVideoResponse(entry.raw,request,'public, max-age=31536000, immutable');
    if (acceptsGzip && isCompressible(type) && entry.raw.byteLength >= 1024) {
      if (!entry.gz) {
        entry.gz = gzipSync(entry.raw, { level: 6 });
        entry.size += entry.gz.byteLength;
        assetCacheBytes += entry.gz.byteLength;
      }
      return new Response(entry.gz, { headers: {
        'content-type': type,
        'content-encoding': 'gzip',
        'vary': 'Accept-Encoding',
        'cache-control': 'public, max-age=31536000, immutable',
        'x-content-type-options': 'nosniff',
      } });
    }
    return new Response(entry.raw, { headers: {
      'content-type': type,
      'vary': 'Accept-Encoding',
      'cache-control': 'public, max-age=31536000, immutable',
      'x-content-type-options': 'nosniff',
    } });
  }

  const upstream = await fetch('https://raw.githubusercontent.com/bryanw121/couchparty/' + ref + '/' + path);
  if (!upstream.ok) return new Response('Asset temporarily unavailable', { status: 502 });

  if(type==='video/mp4'){
    const raw=Buffer.from(await upstream.arrayBuffer());
    if(pinned&&raw.byteLength<=MAX_ASSET_CACHE_BYTES/2)cachePut(cacheKey,{raw,gz:null,size:raw.byteLength});
    return menuVideoResponse(raw,request,pinned?'public, max-age=31536000, immutable':'public, max-age=60');
  }

  if (!pinned) {
    return new Response(upstream.body, { headers: {
      'content-type': type,
      'cache-control': 'public, max-age=60',
      'x-content-type-options': 'nosniff',
    } });
  }

  const raw = Buffer.from(await upstream.arrayBuffer());
  const gz = acceptsGzip && isCompressible(type) && raw.byteLength >= 1024 ? gzipSync(raw, { level: 6 }) : null;
  const entry = { raw, gz, size: raw.byteLength + (gz ? gz.byteLength : 0) };
  if (entry.size <= MAX_ASSET_CACHE_BYTES / 2) cachePut(cacheKey, entry);

  const headers = {
    'content-type': type,
    'vary': 'Accept-Encoding',
    'cache-control': 'public, max-age=31536000, immutable',
    'x-content-type-options': 'nosniff',
  };
  if (gz) headers['content-encoding'] = 'gzip';
  return new Response(gz || raw, { headers });
}
