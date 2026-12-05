(function(root){
  function esc(v){return String(v??'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  var columns=[['pointsWon','Pts won'],['aces','Aces'],['spikes','Spikes'],['perfects','Perfect'],['blocks','Blocks'],['passes','Passes'],['sets','Sets'],['saves','Saves'],['errors','Errors']];
  function render(rows,playerId){
    rows=rows||[];var meta=rows[0]?.match,score=meta?.score||[rows.find(function(p){return p.team===0;})?.score||0,rows.find(function(p){return p.team===1;})?.score||0];
    var seconds=meta?.seconds||0,time=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
    var h='<section class="vr-results" aria-label="Volleyball match statistics"><div class="vr-score"><span class="vr-mint">MINT <b>'+score[0]+'</b></span><small>FINAL'+(meta&&!meta.complete?' · ENDED EARLY':'')+'</small><span class="vr-coral"><b>'+score[1]+'</b> CORAL</span></div>';
    if(meta)h+='<div class="vr-meta"><span>'+time+' match time</span><span>'+meta.rallies+' rallies</span><span>Longest rally · '+meta.longestRally+' contacts</span></div>';
    for(var team=0;team<2;team++){
      h+='<div class="vr-team"><h3 class="'+(team?'vr-coral':'vr-mint')+'">'+(team?'Coral':'Mint')+' team</h3><div class="vr-players">';
      for(var pi=0;pi<rows.length;pi++){
        var p=rows[pi];if(p.team!==team)continue;
        h+='<article class="vr-player'+(p.id===playerId?' vr-you':'')+'"><div class="vr-name">'+esc(p.name)+'<small>'+(p.id===playerId?'YOU':p.bot?'CPU':'PLAYER')+'</small></div><dl class="vr-stats">';
        for(var ci=0;ci<columns.length;ci++){var col=columns[ci];h+='<div><dt>'+col[1]+'</dt><dd>'+Math.max(0,Number(p.stats?.[col[0]])||0)+'</dd></div>';}
        h+='</dl></article>';
      }h+='</div></div>';
    }
    return h+'<p class="vr-note">Points won = untouched serves and rally-ending shots. Errors = out balls and fourth touches.</p></section>';
  }
  root.CPVolleyResults={render:render};
})(typeof window==='object'?window:globalThis);
