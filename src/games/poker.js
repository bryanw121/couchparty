// Texas Hold'em with play money: buy-ins, rebuys, cash-outs and a final ledger.
// Hole cards go only to their owner's phone.
import { best, handName, newDeck } from './handeval.js';
import {revealedHand, celebrationFor} from './poker-celebration.js';
import {createGameClock} from '../game-clock.js';

export const meta = { id: 'poker', name: "Texas Hold'em", min: 2, max: 12, blurb: 'Cards on your phone. Chips on the TV. Play money only.' };

// Table options the host picks after selecting the game.
export const OPTIONS = {
  buyIn: [100, 200, 500],
  blinds: ['1/2', '2/5', '5/10'],
  rebuys: [true, false],
  rebuyLimit: [0, 1, 2, 3, 5],
  bots: Array.from({length:12},(_,i)=>i),
};
export const DEFAULTS = { buyIn: 200, blinds: '1/2', rebuys: true, rebuyLimit: 2, bots: 0 };

const FAST = typeof process !== 'undefined' && process.env && process.env.CP_FAST; // speeds up tests
const ACT_MS = 30000, AWAY_MS = 5000, SHOW_MS = FAST ? 30 : 7000, RUNOUT_MS = FAST ? 10 : 1500;

export function start(ctx) {
  const clock=createGameClock(),setTimeout=clock.setTimeout,clearTimeout=clock.clearTimeout;
  const cfg = Object.fromEntries(Object.entries(DEFAULTS).map(([k,v])=>[k,OPTIONS[k].includes(ctx.settings?.[k])?ctx.settings[k]:v]));
  const BUYIN = cfg.buyIn;
  const [SB, BB] = cfg.blinds.split('/').map(Number);
  const REBUYS = cfg.rebuys;
  const initial=ctx.players().slice(0,12),bots=Array.from({length:Math.min(cfg.bots,12-initial.length)},(_,i)=>({id:'cpu-poker-'+i,name:['River','Clover','Ace','Sunny','Chip','Bluff','Maple','Scout','Jade','Finch','Skye'][i],color:['#8FB4FF','#5EE6C8','#B79CFF','#FF9F6B','#FFC83D'][i%5],connected:true,bot:true}));
  const seats = []; // { pid, name, color, chips, cards, bet, total, folded, allIn, acted, dealt, last }
  let dealer = -1, turn = -1, board = [], deck = [], street = 'preflop', currentBet = 0, minRaise = BB;
  let phase = 'hand', hands = 0, turnEnds = 0, timer = null, winners = [], ended = false, celebration = null, awardedPots = [];

  const later = (fn, ms) => { clearTimeout(timer); timer = setTimeout(fn, ms); };
  const playerOf = (s) => bots.find(p=>p.id===s.pid)||ctx.allPlayers().find((p) => p.id === s.pid);
  const live = (s) => { const p = playerOf(s); return p && p.connected; };

  function seat(p,slot) {
    let s = seats.find((x) => x.pid === p.id);
    if (!s && seats.length < 12) {
      const dealerSeat=seats[dealer],turnSeat=seats[turn];
      const seatId=slot??Array.from({length:12},(_,i)=>i).find(i=>!seats.some(s=>s.seatId===i));
      s = { pid: p.id, seatId, bot:!!p.bot, chips: BUYIN, bought: BUYIN, buyIns: 1, extraRebuys:0, rebuyRequested:false, requestDenied:false, pending: 0, cashed: false, cards: [], bet: 0, total: 0, folded: true, allIn: false, acted: false, dealt: false, smallBlind:false,bigBlind:false,last: 'Joins next hand' };
      seats.push(s);
      seats.sort((a,b)=>a.seatId-b.seatId);
      dealer=dealerSeat?seats.indexOf(dealerSeat):-1;turn=turnSeat?seats.indexOf(turnSeat):-1;
    }
    if (s) { s.name = p.name; s.color = p.color; if (s.cashed && p.connected) s.last = 'Cashed out'; }
    return s;
  }
  [...initial,...bots].forEach((p,i)=>seat(p,Math.floor(i*12/(initial.length+bots.length))));
  const quota=s=>(REBUYS?cfg.rebuyLimit:0)+s.extraRebuys;
  const remaining=s=>Math.max(0,quota(s)-(s.buyIns-1));
  const bankable=s=>!s.cashed&&s.chips===0&&s.pending===0&&!(phase==='hand'&&s.dealt&&!s.folded);
  const approvals=p=>ctx.isHost?.(p)?seats.filter(o=>!o.bot&&bankable(o)&&remaining(o)===0).map(o=>({pid:o.pid,name:o.name,used:o.buyIns-1,requested:o.rebuyRequested})):[];
  function rebuy(s){
    if(!bankable(s)||remaining(s)<=0)return false;
    s.chips+=BUYIN;s.bought+=BUYIN;s.buyIns++;s.rebuyRequested=false;s.requestDenied=false;s.last=`Rebought $${BUYIN}`;return true;
  }

  const nextFrom = (i, ok) => {
    for (let k = 1; k <= seats.length; k++) { const j = (i + k) % seats.length; if (ok(seats[j])) return j; }
    return -1;
  };
  const isDealt = (s) => s.dealt;
  const canAct = (s) => s.dealt && !s.folded && !s.allIn;
  const inHand = () => seats.filter((s) => s.dealt && !s.folded);

  function post(s, amt) {
    const a = Math.max(0, Math.min(amt, s.chips));
    s.chips -= a; s.bet += a; s.total += a;
    if (s.chips === 0) s.allIn = true;
    return a;
  }

  function newHand() {
    if (ended) return;
    winners = [];
    celebration = null; awardedPots = [];
    // Rebuys bought during the last hand land now; players who left the room cash out.
    for (const s of seats) {
      if (s.pending) { s.chips += s.pending; s.pending = 0; }
      if (!playerOf(s)) s.cashed = true;
      if(s.bot&&s.chips===0&&!s.cashed){
        // Bots follow the same finite allowance and never receive host overrides.
        s.dealt=false;
        if(!rebuy(s)){s.cashed=true;s.last='CPU out';}
      }
    }
    const playing = (s) => s.chips > 0 && live(s) && !s.cashed;
    const eligible = seats.filter(playing);
    if (eligible.length < 2) {
      // With rebuys on, wait for a busted player to buy back in (the host can still end the game).
      const couldRebuy = seats.some((s) => !s.bot&&s.chips === 0 && live(s) && !s.cashed);
      if (couldRebuy) {
        phase = 'waiting';
        turn = -1;
        turnEnds=0;
        for (const s of seats) { s.dealt = false; s.cards = [];s.bet=s.total=0; s.last = s.cashed ? 'Sitting out' : s.chips ? 'Waiting' : 'Choose rebuy or sit out'; }
        ctx.broadcast();
        return;
      }
      finish();
      return;
    }
    hands += 1;
    deck = newDeck();
    board = [];
    street = 'preflop';
    for (const s of seats) {
      const play = playing(s);
      Object.assign(s, { cards: play ? [deck.pop(), deck.pop()] : [], bet: 0, total: 0, folded: !play, allIn: false, acted: false, dealt: play,smallBlind:false,bigBlind:false,last: play ? '' : (s.cashed ? 'Sitting out' : s.chips > 0 ? 'Sitting out' : 'Rebuy decision · seat held') });
    }
    dealer = nextFrom(dealer < 0 ? seats.length - 1 : dealer, (s) => s.dealt);
    const heads = eligible.length === 2;
    const sb = heads ? dealer : nextFrom(dealer, isDealt);
    const bb = nextFrom(sb, isDealt);
    seats[sb].smallBlind=true;seats[bb].bigBlind=true;
    post(seats[sb], SB); seats[sb].last = `Small blind $${SB}`;
    post(seats[bb], BB); seats[bb].last = `Big blind $${BB}`;
    currentBet = BB; minRaise = BB;
    phase = 'hand';
    ctx.fx('shuffle');
    setTurn(nextFrom(bb, canAct));
  }

  function setTurn(i) {
    turn = i;
    if (i < 0) { advance(); return; }
    const s = seats[i];
    const wait = s.bot ? (FAST?10:900+Math.floor(Math.random()*800)) : live(s) ? ACT_MS : AWAY_MS;
    turnEnds = clock.now() + wait;
    later(() => s.bot?botAct(s):act(s, s.bet >= currentBet ? 'check' : 'fold', 0, true), wait);
    ctx.broadcast();
    ctx.fx('turn', s.pid);
  }

  function botAct(s){
    // Deliberately uses only this bot's cards and the public board.
    const category=Math.floor(best(s.cards.concat(board))/15**5),ranks=s.cards.map(c=>'23456789TJQKA'.indexOf(c[0])+2),toCall=currentBet-s.bet;
    const strong=category>=2||(category===1&&Math.max(...ranks)>=10);
    if(toCall>Math.max(BB*3,s.chips*.22)&&!strong&&Math.random()<.65){act(s,'fold');return;}
    if(strong&&s.chips>toCall+minRaise&&currentBet<BB*10&&Math.random()<.18){act(s,'raise',currentBet+minRaise);return;}
    act(s,toCall>0?'call':'check');
  }

  function act(s, kind, amount, auto) {
    if (phase !== 'hand' || seats[turn] !== s) return;
    const toCall = currentBet - s.bet;
    if (kind === 'check' && toCall > 0) kind = 'call';
    if (kind === 'fold') { s.folded = true; s.last = auto ? 'Folded (timeout)' : 'Folded'; ctx.fx('fold'); }
    else if (kind === 'check') { s.last = 'Check'; ctx.fx('check'); }
    else if (kind === 'call') { post(s, toCall); s.last = s.allIn ? 'All in' : `Call $${toCall}`; ctx.fx(s.allIn ? 'allin' : 'chip'); }
    else if (kind === 'raise') {
      const maxTo = s.bet + s.chips;
      let to = Math.floor(Number(amount) || 0);
      to = Math.max(to, currentBet + minRaise);
      if (to >= maxTo) to = maxTo;
      if (to <= currentBet) { act(s, 'call'); return; }
      if (to - currentBet >= minRaise) minRaise = to - currentBet;
      currentBet = to;
      post(s, to - s.bet);
      for (const o of seats) if (o !== s) o.acted = false;
      s.last = s.allIn ? `All in $${to}` : `Raise to $${to}`;
      ctx.fx(s.allIn ? 'allin' : 'raise');
    } else return;
    s.acted = true;
    advance();
  }

  function advance() {
    const remaining = inHand();
    if (remaining.length === 1) { award(false); return; }
    // Someone still owes chips, or hasn't acted while there's someone left to bet against.
    const multi = seats.filter(canAct).length > 1;
    const needs = (s) => canAct(s) && (s.bet < currentBet || (!s.acted && multi));
    if (seats.some(needs)) { setTurn(nextFrom(turn < 0 ? dealer : turn, needs)); return; }
    // Betting round over.
    for (const s of seats) { s.bet = 0; s.acted = false; }
    currentBet = 0; minRaise = BB;
    const actors = seats.filter(canAct);
    if (street === 'river') { award(true); return; }
    dealStreet();
    if (actors.length <= 1) {
      // Everyone else is all in: run out the board.
      turn = -1;
      ctx.broadcast();
      later(advance, RUNOUT_MS);
      return;
    }
    turn = dealer;
    setTurn(nextFrom(dealer, canAct));
  }

  function dealStreet() {
    if (street === 'preflop') { board.push(deck.pop(), deck.pop(), deck.pop()); street = 'flop'; }
    else if (street === 'flop') { board.push(deck.pop()); street = 'turn'; }
    else if (street === 'turn') { board.push(deck.pop()); street = 'river'; }
    ctx.fx('deal');
  }

  // Split the money into main and side pots by how much each player put in.
  function pots() {
    const levels = [...new Set(seats.filter((s) => s.total > 0).map((s) => s.total))].sort((a, b) => a - b);
    const out = [];
    let prev = 0;
    for (const L of levels) {
      let amount = 0;
      for (const s of seats) amount += Math.max(0, Math.min(s.total, L) - Math.min(s.total, prev));
      const elig = seats.filter((s) => s.dealt && !s.folded && s.total >= L);
      if (!elig.length && out.length) out[out.length - 1].amount += amount;
      else if (out.length && out[out.length - 1].elig.length === elig.length) out[out.length - 1].amount += amount;
      else out.push({ amount, elig });
      prev = L;
    }
    return out;
  }

  function award(showdown) {
    clearTimeout(timer);
    turn = -1;
    const won = new Map();
    const scores = new Map();
    for (const s of inHand()) scores.set(s, best(s.cards.concat(board)));
    for (const pot of pots()) {
      let elig = pot.elig.length ? pot.elig : inHand();
      const top = Math.max(...elig.map((s) => scores.get(s)));
      const wins = showdown ? elig.filter((s) => scores.get(s) === top) : elig;
      awardedPots.push({amount:pot.amount,pids:wins.map(s=>s.pid)});
      const share = Math.floor(pot.amount / wins.length);
      let rest = pot.amount - share * wins.length;
      // Odd chips go to the first winner left of the dealer.
      wins.sort((a, b) => ((seats.indexOf(a) - dealer + seats.length) % seats.length) - ((seats.indexOf(b) - dealer + seats.length) % seats.length));
      for (const w of wins) { const amt = share + (rest-- > 0 ? 1 : 0); w.chips += amt; won.set(w, (won.get(w) || 0) + amt); }
    }
    winners = [...won.entries()].map(([s, amount]) => ({ pid: s.pid, name: s.name, amount, hand: showdown ? handName(scores.get(s)) : '', ...(showdown?{reveal:revealedHand(s.cards,board)}:{}) }));
    celebration = celebrationFor(winners, awardedPots, showdown);
    for (const s of seats) { s.bet = 0; s.total = 0; }
    phase = showdown ? 'showdown' : 'won';
    ctx.fx('pot');
    ctx.broadcast();
    later(newHand, SHOW_MS);
  }

  function finish() {
    if (ended) return;
    ended = true;
    clearTimeout(timer);
    // Unfinished hand: return what everyone put in; unplayed rebuys count as cash.
    for (const s of seats) { s.chips += s.total + s.pending; s.total = 0; s.pending = 0; }
    ctx.end(seats.map((s) => ({ id: s.pid, name: s.name, color: s.color, score: s.chips - s.bought, unit: 'net', bought: s.bought, final: s.chips, money: true }))
      .sort((a, b) => b.score - a.score));
  }

  later(newHand, 500);

  return {
    pub() {
      const show = phase === 'showdown';
      // Physical seat identity/order never changes. Display spacing follows the
      // current circle, including seats held for a rebuy decision.
      const tableSeats = seats.filter(s => !s.cashed);
      return {
        kind: 'poker', phase, street, board, hands, sb: SB, bb: BB, buyIn: BUYIN, rebuys: REBUYS,rebuyLimit:REBUYS?cfg.rebuyLimit:0,bots:bots.length,layoutSlots:tableSeats.length,actionSeconds:30,
        pot: seats.reduce((a, s) => a + s.total, 0),
        turnEndsIn: turn >= 0 ? Math.max(0, turnEnds - clock.now()) : 0,
        winners, celebration, awardedPots,
        seats: seats.map((s, i) => ({
          pid: s.pid,seat:s.seatId+1,tableIndex:s.cashed?null:tableSeats.indexOf(s),bot:s.bot, name: s.name, color: s.color, chips: s.chips, bet: s.bet, folded: s.folded, allIn: s.allIn,
          bought: s.bought, net: s.chips + s.total + s.pending - s.bought, cashed: s.cashed, pending: s.pending,
          dealt: s.dealt, dealer: i === dealer,smallBlind:s.smallBlind,bigBlind:s.bigBlind,turn: i === turn, last: s.last, away: !live(s),rebuyUsed:s.buyIns-1,rebuyRemaining:remaining(s),rebuyRequested:s.rebuyRequested,
          cards: show && s.dealt && !s.folded ? s.cards : null,
          hand: show && s.dealt && !s.folded ? handName(best(s.cards.concat(board))) : '',
        })),
      };
    },
    priv(p) {
      const s = seats.find((x) => x.pid === p.id);
      if (!s) return { seated: false,rebuyApprovals:approvals(p) };
      const myTurn = seats[turn] === s && phase === 'hand';
      const toCall = Math.max(0, currentBet - s.bet);
      return {
        seated: true, cards: s.cards, chips: s.chips, bet: s.bet, dealt: s.dealt, folded: s.folded, allIn: s.allIn, myTurn,
        seat:s.seatId+1,dealer:seats[dealer]===s,smallBlind:s.smallBlind,bigBlind:s.bigBlind,rebuyUsed:s.buyIns-1,rebuyRemaining:remaining(s),rebuyRequested:s.rebuyRequested,requestDenied:s.requestDenied,
        canRequestRebuy:bankable(s)&&remaining(s)===0&&!s.rebuyRequested&&!s.requestDenied,
        rebuyApprovals:approvals(p),
        bought: s.bought, buyIns: s.buyIns, net: s.chips + s.total + s.pending - s.bought, pending: s.pending, cashed: s.cashed, buyIn: BUYIN, bb: BB,
        // A busted player chooses a full buy-in within their remaining allowance.
        canRebuy: bankable(s)&&remaining(s)>0,
        // Cash out only between hands or once you're not in the current hand.
        canCashOut: !s.cashed && (phase !== 'hand' || !s.dealt || s.folded),
        toCall: Math.min(toCall, s.chips), canCheck: toCall === 0,
        minTo: Math.min(currentBet + minRaise, s.bet + s.chips), maxTo: s.bet + s.chips, currentBet,
        hand: s.dealt && s.cards.length ? handName(best(s.cards.concat(board))) : '',
      };
    },
    input(p, m) {
      if(['rebuy:approve','rebuy:deny'].includes(m.t)){
        if(!ctx.isHost?.(p))return;
        const target=seats.find(o=>o.pid===m.pid);
        if(!target||target.bot||!bankable(target)||remaining(target)>0)return;
        if(m.t==='rebuy:approve'){target.extraRebuys++;target.rebuyRequested=false;target.requestDenied=false;target.last='Extra rebuy approved';}
        else if(target.rebuyRequested){target.rebuyRequested=false;target.requestDenied=true;target.last='Extra rebuy declined';}
        ctx.broadcast();return;
      }
      const s = seats.find((x) => x.pid === p.id);
      if (!s) return;
      if (m.t === 'act' && ['fold', 'check', 'call', 'raise'].includes(m.a)) act(s, m.a, m.to);
      else if (m.t === 'rebuy' && rebuy(s)) {
        ctx.fx('chip');
        if (phase === 'waiting') later(newHand, 800);
        ctx.broadcast();
      } else if(m.t==='rebuy:request'&&bankable(s)&&remaining(s)===0&&!s.rebuyRequested&&!s.requestDenied){
        s.rebuyRequested=true;s.last='Extra rebuy requested';ctx.broadcast();
      } else if (m.t === 'cashout' && !s.cashed && (phase !== 'hand' || !s.dealt || s.folded)) {
        s.cashed = true; s.dealt = false; s.cards = []; s.last = `Cashed out $${s.chips}`;
        ctx.broadcast();
        if (phase === 'waiting' || seats.filter((x) => !x.cashed && x.chips > 0 && live(x)).length < 2) later(newHand, 500);
      }
    },
    join(p) { seat(p);if(phase==='waiting')later(newHand,800); },
    leave() {
      const s = seats[turn];
      if (s && !live(s) && phase === 'hand') { turnEnds = clock.now() + AWAY_MS; later(() => act(s, s.bet >= currentBet ? 'check' : 'fold', 0, true), AWAY_MS); }
    },
    quit() { finish(); },
    setPaused(value){clock.setPaused(value);},
    stop() { ended = true; clearTimeout(timer); },
  };
}
