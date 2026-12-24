import fs from 'node:fs';
const root=new URL('../public/',import.meta.url);
export function decoratePage(html){
  if(html.includes('new WebSocket('))html=html.replace('<script>',()=>'<script>'+fs.readFileSync(new URL('touch-controls.js',root),'utf8')+fs.readFileSync(new URL('pause-controls.js',root),'utf8'));
  html=html.replace('/*PAUSE_CONTROLS_JS*/',()=>fs.readFileSync(new URL('pause-controls.js',root),'utf8'));
  html=html.replace('/*VOLLEY_RESULTS_JS*/',()=>fs.readFileSync(new URL('volley-results.js',root),'utf8')).replace('/*VOLLEY_RESULTS_CSS*/',()=>fs.readFileSync(new URL('volley-results.css',root),'utf8'));
  html=html.replace('/*QRCODE_JS*/',()=>fs.readFileSync(new URL('../node_modules/qrcode-generator/dist/qrcode.js',root),'utf8').replace(/\(function \(factory\)[\s\S]*$/,''));
  if(html.includes('/*MENU_PREVIEWS_JS*/'))html=html.replace('/*MENU_PREVIEWS_JS*/',()=>fs.readFileSync(new URL('menu-previews.js',root),'utf8')+fs.readFileSync(new URL('speed-preview.js',root),'utf8'));
  html=html.replace('/*MENU_PREVIEWS_CSS*/',()=>fs.readFileSync(new URL('menu-previews.css',root),'utf8'));
  if(html.includes('id="roomRoster"'))html=html.replace('<script>',()=>'<script>'+fs.readFileSync(new URL('room-roster.js',root),'utf8'));
  if(html.includes('new WebSocket('))html=html.replace('<script>',()=>'<script>'+fs.readFileSync(new URL('network-health.js',root),'utf8')+fs.readFileSync(new URL('direct-kart.js',root),'utf8'));
  if(html.includes('data-controller-fullscreen'))html=html.replace('<script>',()=>'<script>'+fs.readFileSync(new URL('controller-fullscreen.js',root),'utf8'));
  html=html.replace('/*ROOM_ROSTER_CSS*/',()=>fs.readFileSync(new URL('room-roster.css',root),'utf8'));
  let artIndex=0;
  for(const [marker,file]of [['/*CONTROLLER_FULLSCREEN_CSS*/','controller-fullscreen.css'],['/*POKER_CELEBRATION_CSS*/','poker-celebrations.css'],['/*KART_CONTROLLER_CSS*/','kart-controller.css'],['/*PARTY_THEME_CSS*/','party-theme.css'],['<!--PARTY_LOUNGE-->','party-lounge.svg'],['<!--POKER_NIGHT-->','poker-night.svg'],['/*PHONE_TEST_JS*/','phone-test.js'],['/*KARAOKE_TEST_JS*/','karaoke-test.js'],['/*KARAOKE_TUNE_JS*/','karaoke-tune.js'],['/*KARAOKE_RELAY_JS*/','karaoke-relay.js'],['/*KARAOKE_CLAP_JS*/','karaoke-clap.js'],['/*QR_LOCAL_JS*/','qr-local.js'],['/*VOLLEY_CSS*/','volley.css'],['/*VOLLEY_BOOT*/','volley-boot.js'],['/*COOP_CSS*/','coop.css'],['/*COOP_BOOT*/','coop-boot.js']])
    html=html.replaceAll(marker,()=>{
      let content=fs.readFileSync(new URL(file,root),'utf8');
      if(file.endsWith('.svg')){const prefix='party-'+(++artIndex)+'-';content=content.replace(/id="([^"]+)"/g,(_,id)=>'id="'+prefix+id+'"').replace(/url\(#([^)]+)\)/g,(_,id)=>'url(#'+prefix+id+')');}
      return content;
    });
  return html.replaceAll('__VOLLEY_ART__',()=> 'data:image/jpeg;base64,'+fs.readFileSync(new URL('volley-cover.jpg',root)).toString('base64')).replaceAll('__COOP_ART__',()=> 'data:image/jpeg;base64,'+fs.readFileSync(new URL('coop-cover.jpg',root)).toString('base64')).replaceAll('__KARAOKE_ART__',()=> 'data:image/jpeg;base64,'+fs.readFileSync(new URL('karaoke-cover.jpg',root)).toString('base64')).replaceAll('__POKER_NIGHT_ART__',()=> 'data:image/svg+xml,'+encodeURIComponent(fs.readFileSync(new URL('poker-night.svg',root),'utf8')))
    .replace(/__SPEED_POSTER_(50|100|150)__/g,(_,cc)=> 'data:image/jpeg;base64,'+fs.readFileSync(new URL('menu-previews/kart-'+cc+'.jpg',root)).toString('base64')).replaceAll('__KART_COVER_ART__',()=> 'data:image/jpeg;base64,'+fs.readFileSync(new URL('kart-cover.jpg',root)).toString('base64'));
}
