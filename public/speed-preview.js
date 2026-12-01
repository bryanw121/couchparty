/* One speed-art component for the TV, phone and solo setup. */
var CPSpeedPreview=(function(){
  var tiers={chill:{rate:.8,bars:1},fast:{rate:1,bars:2},turbo:{rate:1.2,bars:3}};
  function art(id){
    var tier=tiers[id]||tiers.fast,key=tiers[id]?id:'fast';
    return '<span class="cp-menu-art cp-speed-art" data-tier="'+key+'"><img alt="Karts racing on a village track" src="__KART_COVER_ART__" decoding="async"><video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" disablepictureinpicture data-preview-rate="'+tier.rate+'" data-preview-src="/game-assets/public/menu-previews/kart.mp4?ref=__MENU_REF__"></video><span class="cp-speed-streaks" aria-hidden="true"><i></i><i></i><i></i></span><span class="cp-speed-bars" aria-hidden="true">'+[1,2,3].map(function(n){return '<i'+(n<=tier.bars?' class="lit"':'')+'></i>';}).join('')+'</span></span>';
  }
  function solo(){
    var root=document.getElementById('soloSpeedPreview'),select=document.getElementById('speed'),setup=document.getElementById('setup');
    if(!root||!select||!setup)return;
    function update(){var id=tiers[select.value]?select.value:'fast';CPMenuPreviews.render(root,'<span data-preview-game="'+id+'">'+art(id)+'</span>',id,!setup.hidden);}
    select.addEventListener('change',update);window.addEventListener('load',update);
    new MutationObserver(update).observe(setup,{attributes:true,attributeFilter:['hidden']});
    update();
  }
  return {art:art,solo:solo};
})();
