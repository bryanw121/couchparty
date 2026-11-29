// Presentation metadata only: never changes ranking, payouts, or hidden-card policy.
import {best, score5} from './handeval.js';
export function revealedHand(hole, board) {
  const all = hole.concat(board), score = best(all), category = Math.floor(score / 15 ** 5);
  let cards = [];
  function choose(start, hand) {
    if (cards.length) return;
    if (hand.length === 5) { if (score5(hand) === score) cards = hand; return; }
    for (let i = start; i < all.length; i++) choose(i + 1, hand.concat(all[i]));
  }
  choose(0, []);
  const rank=c=>'23456789TJQKA'.indexOf(c[0])+2;
  const counts={};for(const c of cards)counts[c[0]]=(counts[c[0]]||0)+1;
  cards.sort((a,b)=>counts[b[0]]-counts[a[0]]||rank(b)-rank(a));
  const royal = category === 8 && Math.floor(score / 15 ** 4) % 15 === 14;
  const tripRank = category === 3 ? Math.floor(score / 15 ** 4) % 15 : 0;
  const set = category === 3 && hole.length === 2 && hole[0][0] === hole[1][0] && '23456789TJQKA'.indexOf(hole[0][0]) + 2 === tripRank;
  const kinds = {3:'three-kind',4:'straight',5:'flush',6:'full-house',7:'four-kind',8:royal?'royal-flush':'straight-flush'};
  const kind = kinds[category] || 'pot';
  const names = {'three-kind':set?'SET':'THREE OF A KIND',straight:'STRAIGHT',flush:'FLUSH','full-house':'FULL HOUSE','four-kind':'FOUR OF A KIND','royal-flush':'ROYAL FLUSH','straight-flush':'STRAIGHT FLUSH',pot:'SHIP IT!'};
  return {kind, title:names[kind], cards, category};
}

export function celebrationFor(winners, pots, showdown) {
  if (!winners.length) return null;
  // Distinct winners of different side pots are not a split pot.
  const tied = showdown && pots.find(p => p.pids.length > 1 && p.amount > 0);
  if (tied) return {kind:'split-pot',title:'SPLIT POT',pids:tied.pids,cards:[],potAmount:tied.amount};
  const priority=w=>w.reveal?.kind==='royal-flush'?9:(w.reveal?.category??-1);
  const top = winners.reduce((a,b) => priority(b) > priority(a) ? b : a);
  return {kind:showdown?top.reveal.kind:'pot',title:showdown?top.reveal.title:'SHIP IT!',pids:[top.pid],cards:showdown?top.reveal.cards:[]};
}
