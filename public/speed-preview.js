/* One speed-art component for the TV, phone and solo setup. */
var CPSpeedPreview=(function(){
  var tiers={chill:{rate:1,bars:1,clip:'50'},fast:{rate:1,bars:2,clip:'100'},turbo:{rate:1,bars:3,clip:'150'}};
  // Each class shows a still from its own film until the film plays.
  var posters={'50':'__SPEED_POSTER_50__','100':'__SPEED_POSTER_100__','150':'__SPEED_POSTER_150__'};
  function key(id){return tiers[id]?id:'fast';}
  function art(id){
    var k=key(id),tier=tiers[k];
    return '<span class="cp-menu-art cp-speed-art" data-tier="'+k+'"><img alt="Karts racing at '+tier.clip+'cc" src="'+posters[tier.clip]+'" decoding="async"><video muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" disablepictureinpicture data-preview-rate="'+tier.rate+'" data-preview-src="/game-assets/public/menu-previews/kart-'+tier.clip+'.mp4?ref=__MENU_REF__"></video><span class="cp-speed-streaks" aria-hidden="true"><i></i><i></i><i></i></span><span class="cp-speed-bars" aria-hidden="true">'+[1,2,3].map(function(n){return '<i'+(n<=tier.bars?' class="lit"':'')+'></i>';}).join('')+'</span></span>';
  }
  function gauge(id){
    var k=key(id),n=tiers[k].bars;
    return '<span class="cp-speed-gauge" data-tier="'+k+'" aria-hidden="true">'+[1,2,3].map(function(i){return '<b'+(i<=n?' class="lit"':'')+'>›</b>';}).join('')+'</span>';
  }
  function solo(){
    var root=document.getElementById('soloSpeedPreview'),select=document.getElementById('speed'),setup=document.getElementById('setup');
    if(!root||!select||!setup)return;
    function update(){var id=key(select.value);CPMenuPreviews.render(root,'<span data-preview-game="'+id+'">'+art(id)+'</span>',id,!setup.hidden);}
    select.addEventListener('change',update);window.addEventListener('load',update);
    new MutationObserver(update).observe(setup,{attributes:true,attributeFilter:['hidden']});
    update();
  }
  return {art:art,gauge:gauge,solo:solo};
})();
