// Room to Grow: buying up another company through its shares, how it fights back, and what happens when somebody does the same to you. Rules only, no drawing.
// Nothing here starts by itself. A company reacts only once you own part of it. Your own shares (s.me.port) and the company's (s.fund.port) are added together and counted once, in stakeOf
// s.raid = { seed: its own dice, t: { symbol: what has happened between you and that company }, own: { symbol: { w } } companies that are all yours, foe: somebody after your company, or null, calm: nobody tries before this week }
// t: { seen: 0, 5, 10 or 25, mood: '', 'calm', 'talk' or 'war', sh: shares now against at the start, def: { pill, jewel, back, stag, knight: week }, block: the rescuer's part, next: no new defense before this week, run: week you took over, quiet: 1 if you chose not to, cool: no talks before this week, asked: 1 once the half-way question is on the table }
// foe: { o: rival or 'fund', pct, at, end: week of the vote, called, pill, friend: a friendly investor's part }
// sh: shares, boss: who runs it, own: the boss's own block, debt and pe: against its value and its profit, k and x: the one lasting thing it does for you once it is yours to run
const LISTED = {
  WING: { sh: 32e5, boss: 'Isolde Farrant', face: 188, bg: '#2a55a5', own: .14, debt: .45, pe: 13, k: 'pull', x: .04, d: '4% more guests look at your hotels' },
  SNAX: { sh: 12e5, boss: 'Barnaby Pell', face: 402, bg: '#8a6a2f', own: .3, debt: .2, pe: 17, k: 'supplies', x: .1, d: 'Supplies cost 10% less' },
  VOLT: { sh: 26e5, boss: 'Greta Lindqvist-Moss', face: 256, bg: '#4a5a6a', own: .04, debt: .5, pe: 15, k: 'building', x: .15, d: 'Running the buildings costs 15% less' },
  CHIP: { sh: 25e5, boss: 'Theo Quill', face: 311, bg: '#3b3557', own: .24, debt: .05, pe: 28, k: 'office', x: .25, d: 'Your head office costs 25% less' },
  BOTS: { sh: 12e5, boss: 'Winifred Tidy', face: 95, bg: '#2f7f86', own: .34, debt: .1, pe: 34, k: 'staff', x: .05, d: 'Robots fold the towels, so staff cost 5% less' },
  BLDR: { sh: 14e5, boss: 'Amos Barrow', face: 163, bg: '#a5503c', own: .28, debt: .35, pe: 11, k: 'build', x: .1, d: 'Building work costs 10% less' },
  PILL: { sh: 17e5, boss: 'Dr. Leona Sable', face: 229, bg: '#6b5a8a', own: .1, debt: .15, pe: 21, k: 'ill', x: 1, d: 'Its doctors look after your kitchens, so guests do not fall ill' },
  BANK: { sh: 4e6, boss: 'Edmund Vale', face: 366, bg: '#17695c', own: .08, debt: .3, pe: 10, k: 'rate', x: .005, d: 'Your loan costs half a point less' } };
const FOUNDER = { mer: .2, cro: .1, pik: .36, mar: .4, van: .15, ost: .35, dun: .3, tal: .22, col: .12 }, BACKERS = [['Ferrow Pensions', .12], ['Gantry Street Partners', .08], ['Old Mill Savings', .06]], BACKED = .26, RIVALD = .012;
const RAID = { free: .05, slope: 1.4, fund: .2, boss: .4, half: .5, all: .995, merge: 1.08, runs: .04, resale: .95, stag: 26, wait: 5, luck: .11, most: 3, block: .15, talk: 13 };
const canOwn = y => !!RSYM[y] || Object.hasOwn(LISTED, y), raidOf = (s, y) => s.raid && s.raid.t[y] || null, nameOf = y => RSYM[y] ? CO[RSYM[y]] : STOCK[y].n;
const raidT = (s, y) => s.raid.t[y] || (s.raid.t[y] = { seen: 0, mood: '', sh: 1, def: {}, block: 0, next: 0, run: 0, quiet: 0, cool: 0, asked: 0 });
const sharesOf = (s, y) => (RSYM[y] ? SHARES : (LISTED[y] || stockOf(s,y)).sh) * ((s.raid && s.raid.own[y] || raidOf(s, y) || {}).sh || 1), capOf = (s, y) => priceOf(s, y) * sharesOf(s, y);
const heldBy = (s, y, who) => { const p = who === 'co' ? s.fund && s.fund.port[y] : s.me && s.me.port[y]; return p && marketStock(y,s) ? p.n / sharesOf(s, y) : 0; };
const stakeOf = (s, y) => marketStock(y,s) ? Math.min(1, heldBy(s, y, 'me') + heldBy(s, y, 'co')) : 0, runs_ = (s, y) => !!(raidOf(s, y) && raidOf(s, y).run) || !!(s.raid && s.raid.own[y]);
const bossOwn = y => RSYM[y] ? FOUNDER[RSYM[y]] : LISTED[y].own, floatOf = (s, y) => 1 - bossOwn(y) - BACKED, bossOf = y => RSYM[y] ? { ...CEO[RSYM[y]], bg: { mer: '#2a55a5', cro: '#a8322a', pik: '#6d7b2f', mar: '#5a3b6e', van: '#0f6b73', ost: '#a04a1a', dun: '#8c2f62', tal: '#55681a', col: '#8a6414' }[RSYM[y]] } : LISTED[y] ? { name: LISTED[y].boss, face: LISTED[y].face, bg: LISTED[y].bg } : { name: `The chair of ${nameOf(y)}`, face: 40 + Object.keys(STOCK).indexOf(y) * 7, bg: '#526d78' };
// the most you could hold today. The boss and a rescuer sell only once the company is yours to run
const stakeCap = (s, y) => runs_(s, y) ? 1 : 1 - bossOwn(y) - (raidOf(s, y) ? raidOf(s, y).block : 0);
// ---------- buying a block ----------
// what a stake costs, in whole companies at today's price: ordinary shares first, then the funds, who want a fifth more, then the boss. The price climbs as you go, from the first share of a rival and from 5% of anything else
const climb = (s, y, x) => { const f = floatOf(s, y), k = RSYM[y] ? 0 : RAID.free; return x + RAID.slope / 2 * Math.max(0, x - k) ** 2 + RAID.fund * Math.max(0, x - f) + (RAID.boss - RAID.fund) * Math.max(0, x - f - BACKED); };
const blockCost = (s, y, a, b) => capOf(s, y) * (climb(s, y, b) - climb(s, y, a));
// how many shares x dollars buys, and what is really paid
function order(s, y, x) {
  if (!live(s, y)) return null;
  const p = priceOf(s, y), net = x * (1 - FEE); if (!(p > 0) || !(x > 0)) return null; if (!canOwn(y)) {
    const n = portfolioStock(y,s) ? Math.min(net / p, Math.max(0, (startupPublic(s,y) ? .25 : 1) - stakeOf(s, y)) * sharesOf(s, y)) : net / p;
    return n > 1e-7 ? { n, pay: Math.min(x, n * p / (1 - FEE)), px: p } : null;
  }
  const a = stakeOf(s, y), top = stakeCap(s, y), sh = sharesOf(s, y); if (top - a < 1e-7) return null; const all = blockCost(s, y, a, top); let n;
  if (net >= all) return { n: (top - a) * sh, pay: all / (1 - FEE), px: all / ((top - a) * sh) };
  if (!RSYM[y] && a + net / p / sh <= RAID.free) n = net / p; else { let lo = a, hi = top; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (blockCost(s, y, a, m) < net) lo = m; else hi = m; } n = (hi - a) * sh; } return n > 0 ? { n, pay: x, px: net / n } : null;
}
const coMay = (s, y) => !RSYM[y] || s.mode === 'tycoon' || s.pub.on || canList(s) || !!(s.house && s.house.on); // the company buys into rivals through the investment house
// the board looks at everything the company has put into one name, so small slices do not slip past it
const coAsk = (s, y, x) => buyOk(s, x + (marketStock(y,s) && s.fund.port[y] ? s.fund.port[y].cost : 0));
// ---------- what your stake sets off ----------
const hasD = (t, k) => !!t.def[k], defs = t => Object.keys(t.def).length;
const EVRAID = { call: 'Their boss is calling', half: 'You own more than half', knight: 'Somebody wants your shares', foe: 'Somebody is buying your shares', vote: 'The vote on your company' };
const ring = (s, k, x) => { if (s.ev || s.over) return false; s.ev = { i: EVI(EVRAID[k]), x }; return true; };
function raidWeek(s) {
  const r = s.raid;
  for (const y of [...Object.keys(RSYM), ...Object.keys(LISTED)]) {
    const a = stakeOf(s, y), had = raidOf(s, y); if (r.own[y] || RSYM[y] && !live(s, y) || !a && !had) continue; if (a < .02 && !had) continue;
    const t = raidT(s, y), n = nameOf(y);
    if (a < .02) { if (t.run) { t.run = 0; handBack(s, y); } if (t.cool <= s.week && !t.block && t.sh === 1 && !defs(t)) delete r.t[y]; else if (t.seen) { t.seen = 0; t.mood = ''; t.asked = t.quiet = 0; } continue; }
    if (t.run && a <= RAID.half) { t.run = 0; t.asked = 0; handBack(s, y); say(s, `You no longer own most of ${n}, so it runs itself again.`, 'bad'); }
    if (!t.run && a >= .05 && t.seen < 5) { t.seen = 5; say(s, `You own ${(a * 100).toFixed(1)}% of ${n}, and now everybody knows it.`); }
    if (!t.run && a >= .1 && t.seen < 10 && ring(s, 'call', { y })) t.seen = 10;
    if (a >= .25 && t.seen === 10 && !t.run) { t.seen = 25; say(s, `You own a quarter of ${n}. ${RSYM[y] ? 'They stop fighting you in the street. ' : ''}${t.mood === 'talk' ? 'They will take a fair offer.' : 'Their board has called its lawyers.'}`, 'good'); }
    if (a > RAID.half && !t.run && !t.quiet) { if (hasD(t, 'stag') && s.week < t.def.stag + RAID.stag) { /* only part of their board can be voted out this year */ } else if (!t.asked && ring(s, 'half', { y })) t.asked = 1; }
    if (!t.run && a <= RAID.half && (t.seen === 25 && t.mood !== 'talk' || t.seen >= 10 && t.mood === 'war') && s.week >= t.next && defs(t) < RAID.most && rnd(r) < RAID.luck) defend(s, y, t);
  }
  foeWeek(s);
}
// one move at a time, each once. All of them change the price or the count of shares for everybody, you included
function defend(s, y, t) {
  const n = nameOf(y), o = RSYM[y], c = o && s.co[o], hs = o ? mine(s, o).filter(h => !h.work) : [], can = ['pill', 'back', 'stag', ...!o || hs.length > 2 ? ['jewel'] : [], ...1 - bossOwn(y) - RAID.block > RAID.half + .03 ? ['knight'] : []].filter(k => !hasD(t, k)); if (!can.length) return; const k = can[rnd(s.raid) * can.length | 0], cap = capOf(s, y), q = s.mkt.q[y], nudge = f => { q.p = +(q.p * f).toFixed(3); if (!o) q.f *= f; };
  if (k === 'knight' && !ring(s, 'knight', { y })) return; t.def[k] = s.week; t.next = s.week + RAID.wait;
  if (k === 'pill') { t.sh *= 1.2; if (o) c.cash += cap * .1; nudge(1.1 / 1.2); say(s, `${n} sold cheap new shares to everybody but you. Your part shrank to ${(stakeOf(s, y) * 100).toFixed(1)}%.`, 'bad'); }
  if (k === 'back') { t.sh *= .9; if (o) c.debt += cap * .11; nudge(.89 / .9); say(s, `${n} borrowed to buy back a tenth of its shares. Your part grew, and so did its debt.`, 'bad'); }
  if (k === 'stag') say(s, `${n} changed its rules. Only a third of its board can be replaced in one year, so taking over will take ${RAID.stag} weeks longer.`, 'bad');
  if (k === 'jewel') { if (o) { const h = hs.sort((a, b) => value(b) - value(a))[0], v = value(h), pay_ = Math.min(c.debt, v * .6); c.cash += v * .9 - pay_; c.debt -= pay_; h.o = 'ind'; release(h); h.want = 1.1; h.cool = 12; meet(s, h); say(s, `${n} sold ${h.name}, the best hotel it had, to keep it from you.`, 'bad'); } else { nudge(.93); say(s, `${n} sold the best part of its business to keep it from you. The shares fell.`, 'bad'); } }
}
// ---------- taking over ----------
const mayRun = (s, y) => { const t = raidOf(s, y); return (canOwn(y) || canSub(y)) && !runs_(s, y) && stakeOf(s, y) > RAID.half && !(t && hasD(t, 'stag') && s.week < t.def.stag + RAID.stag); };
function takeControl(s, y) {
  if (!mayRun(s, y)) return false; const t = raidT(s, y), o = RSYM[y], q = s.mkt.q[y]; t.run = s.week; t.quiet = 0; t.asked = 1; t.block = 0;
  if (o) { s.co[o].plan = null; mine(s, o).forEach(h => { h.rep = Math.max(20, h.rep - 3); h.war = 0; h.ask = 0; if (s.talk && s.talk.id === h.id) s.talk = null; if (s.talks) s.talks = s.talks.filter(t => t.id !== h.id); }); } else { q.f *= .96; q.p = +(q.p * .96).toFixed(3); subSet(s, y); }
  say(s, `You run ${nameOf(y)} now. ${canOwn(y) ? `${bossOf(y).name} cleared out the desk, and some good people left too.` : 'Some good people left, and the shares slipped 4%.'}${o ? ' Fold it into your company whenever you like, from its page on the exchange.' : ''}${LISTED[y] ? ` ${LISTED[y].d}.` : ''}`, 'good'); return true;
}
// ---------- a rival group that is yours to run ----------
// More than half of a rival group puts you in charge of its hotels. The group keeps its own cash, debt and other shareholders until you own all of it:
// its hotels pay for their own work out of the group's cash, and everybody else who holds shares keeps their part of what it is worth (#810)
const underYou = (s, h) => !!h && RIV.includes(h.o) && !s.co[h.o].gone && runs_(s, symOf(h.o));
const handBack = (s, y) => { const o = RSYM[y]; if (o) mine(s, o).forEach(h => { h.mgr = true; }); };
const groupRates = h => [Math.round(fair(h) * .45), Math.round(fair(h) * 1.6)];
// v: a rate a night, or 'auto' to give it back to the front desk
function groupRate(s, h, v) { if (!underYou(s, h) || h.war) return false; if (v === 'auto') { h.mgr = true; return true; } if (!Number.isFinite(v)) return false; const [lo, hi] = groupRates(h); h.mgr = false; h.rate = clamp(Math.round(v), lo, hi); return true; }
const groupJobs = h => [['refresh'], ...fits(h, 'upgrade') ? [['upgrade']] : [], ...h.am.length < T[h.t].am ? Object.keys(AM).filter(a => AM[a].t <= h.t && fits(h, 'amen', a) && !h.am.includes(a)).map(a => ['amen', a]) : []];
const groupJobWhy = (s, h, k, a) => !underYou(s, h) || !groupJobs(h).some(j => j[0] === k && j[1] === a) ? 'no' : h.work ? 'busy' : s.co[h.o].cash < workCost(s, h, k, a) ? 'cash' : '';
const groupWork = (s, h, k, a) => !groupJobWhy(s, h, k, a) && doWork(s, h, k, a);
// ---------- folding a group you run into your company (#815) ----------
// The other shareholders get 8% over net worth. Your own shares are bought at today's price, as when any other company is folded in (subs.js), so they are never given to the company for free.
// loan: how much of the price the bank lends, from least to most. Left out, the company pays all the cash it can first. Nothing here changes the game
function foldPlan(s, y, loan) {
  const o = RSYM[y]; if (!o || !live(s, y) || !runs_(s, y) || stakeOf(s, y) <= RAID.half || !mine(s, o).length) return null;
  const c = s.co.you, r = s.co[o], hs = mine(s, o), { price: others, overdraft } = takePlan(s, o, RAID.merge), me = heldBy(s, y, 'me'), yours = Math.round(capOf(s, y) * me), price = others + yours, total = price + overdraft;
  const bank = loanTerms(s, hs, price, 0, r.debt), most = bank.most, least = Math.min(most, Math.max(0, Math.ceil(total - c.cash))), x = loan ?? least, tax = me ? personalSaleQuote(s, yours, s.me.port[y].cost).tax : 0, offset = Math.min(r.debt, heldBond(s, o));
  return { o, hotels: hs.length, assets: port(s, o), rest: Math.max(0, 1 - stakeOf(s, y)), me, others, yours, tax, net: yours - tax, price, carry: 0, overdraft, total, bank, most, least, loan: x, cash: total - x, debt: r.debt, offset, notes: owedTo(s, o), gets: Math.max(0, Math.round(r.cash)), afterCash: c.cash + r.cash - price + x, afterDebt: c.debt + r.debt + x - offset, afterMe: s.me.cash + yours - tax };
}
// the rate on the bank loan and what it takes each week, interest and repayment: now, once the group is in, and the part that is down to what you borrow for it. Tried on and put back, so nothing changes
function foldPay(s, p) {
  const c = s.co.you, { cash, debt } = c, notes = s.notes, hs = mine(s, p.o), at = d => { c.debt = d; const r = rateOf(s); return { rate: r, pay: d * (r / 52 + .0005) }; }, now = at(debt);
  s.notes = notes.filter(n => n.o !== p.o); hs.forEach(h => { h.o = 'you'; }); c.cash = p.afterCash - p.loan; const bare = at(p.afterDebt - p.loan); c.cash = p.afterCash; const then = at(p.afterDebt);
  s.notes = notes; hs.forEach(h => { h.o = p.o; }); c.cash = cash; c.debt = debt; return { r0: now.rate, r1: then.rate, was: now.pay, now: then.pay, adds: then.pay - bare.pay };
}
// what it costs the company to own all of it, and the least cash that could take
const restCost = (s, y, pct = RAID.merge) => RSYM[y] ? (foldPlan(s, y) || takePlan(s, RSYM[y], pct)).price : (subFoldPlan(s, y, pct) || { price: 0 }).price, restCash = (s, y) => { if (!RSYM[y]) return (subFoldPlan(s, y) || { need: 0 }).need; const p = foldPlan(s, y); return p ? p.total - p.most : takePlan(s, RSYM[y], RAID.merge).cash; }, debtOf = (s, y) => Math.round(RSYM[y] ? s.co[RSYM[y]].debt : debtFor(s, y));
const mergeWhy = (s, y) => !runs_(s, y) || s.raid.own[y] || RSYM[y] && !foldPlan(s, y) ? 'no' : s.co.you.cash < restCash(s, y) ? 'cash' : !buyOk(s, restCost(s, y)) ? 'board' : '';
// terms, for a hotel group: { brand: 'keep' or 'retire', loan }. Both are yours to choose, so without them nothing happens, and nobody can fold a group in for you
const foldOk = (s, y, terms) => { const p = terms && ['keep', 'retire'].includes(terms.brand) && Number.isInteger(terms.loan) && foldPlan(s, y, terms.loan); return !!p && p.loan >= 0 && p.loan <= p.most && p.cash <= s.co.you.cash; };
const buyRest = (s, y, terms) => !mergeWhy(s, y) && (RSYM[y] ? foldOk(s, y, terms) && !!takeover(s, RSYM[y], RAID.merge, { fold: terms }).ok : mergeIn(s, y, RAID.merge));
// a listed company that is not a hotel group keeps its own debt, pays it from its own profit, and pays you for your own shares. See subs.js
const mergeIn = (s, y, pct) => subFold(s, y, pct);
// ---------- a friendly offer for the whole of a listed company ----------
// for a rival group this is the buyout the game always had. The hidden number is fixed by the game's seed, and owning a quarter or talking nicely brings it down
// a rival's board listens to the same two things
const moodCut = (s, y) => { const t = raidOf(s, y); return !t ? 0 : t.mood === 'talk' ? .05 : t.mood === 'war' ? -.08 : 0; };
const dealWant = (s, y) => 1.22 + ((s.seed >>> 4) + LISTED[y].face * 7) % 16 / 100 - (stakeOf(s, y) >= .25 ? .08 : 0) - moodCut(s, y);
const dealWhy = (s, y) => !Object.hasOwn(LISTED, y) || runs_(s, y) ? 'no' : stakeOf(s, y) < .1 ? 'small' : raidT(s, y).cool > s.week ? 'cool' : '';
function dealOffer(s, y, pct) {
  if (dealWhy(s, y) || !(pct >= .9 && pct <= 2)) return { ok: 0, msg: 'They are not taking offers now.' }; const x = restCost(s, y, pct), t = raidT(s, y); if (x > s.co.you.cash) return { ok: 0, msg: `You are ${usd(x - s.co.you.cash)} short in cash.` }; if (!buyOk(s, x)) return { ok: 0, msg: boardNo(s) };
  if (pct < dealWant(s, y) - .004) { t.cool = s.week + RAID.talk; return { ok: 0, msg: `${nameOf(y)}'s board turned it down. They want closer to ${Math.round(dealWant(s, y) * 100)}% of the market price. No talks for a quarter.` }; } mergeIn(s, y, pct); return { ok: 1 };
}
// ---------- companies that are all yours ----------
// the one who runs a company decides what it pays out: 4 points more a year than before, but never more than its profit
const runDiv = y => Math.min(1 / LISTED[y].pe, STOCK[y].d + RAID.runs);
const ownWorth = (s, y) => Math.round(capOf(s, y) * RAID.resale), raidValue = s => s.raid ? Object.keys(s.raid.own).reduce((a, y) => a + ownWorth(s, y), 0) : 0;
const ownEarn = (s, y) => Math.round(capOf(s, y) * divPays(y) / 52);
function sellOwn(s, y) { if (!s.raid.own[y]) return false; const x = ownWorth(s, y), { cost, sh = 1 } = s.raid.own[y]; s.co.you.cash += x; book(s, 'biz', x); if (Number.isFinite(cost)) realizedShares(s, x, cost); delete s.raid.own[y]; if (sh !== 1) raidT(s, y).sh = sh; say(s, `You sold ${nameOf(y)} for ${usd(x)}.`); return true; }
// the lasting thing each company does. Asked for every hotel every week, so it only looks at what you have
function perk(s, k) { const r = s.raid; let a = famX(s, k); if (!r) return a; for (const y in r.own) if (LISTED[y] && LISTED[y].k === k) a += LISTED[y].x; for (const y in r.t) if (r.t[y].run && LISTED[y] && LISTED[y].k === k) a += LISTED[y].x; return a; }
// what is all yours pays you every week. What you run pays the same rate as dividends, and leaves you alone if it is a rival
function raidPay(s) { let x = 0; for (const y in s.raid.own) x += ownEarn(s, y); if (!x) return; s.co.you.cash += x; book(s, 'firm', x); s.led.firm = (s.led.firm || 0) + x; s.led.net += x; s.qtr.net += x; }
const divOf = (s, y) => stockOf(s,y) ? stockDividend(s, y, canOwn(y) && runs_(s, y) ? runDiv(y) : stockOf(s,y).d) : RIVALD;
// ---------- one trade, before and after you make it ----------
const purse_ = (s, who) => who === 'co' ? { cash: s.co.you.cash, port: s.fund.port } : { cash: s.me.cash, port: s.me.port };
// f runs from -1, sell it all, to 1, spend it all. Nothing here changes the game
function tradeSum(s, who, y, f) {
  const m = purse_(s, who), h = m.port[y], p = priceOf(s, y), a = stakeOf(s, y), sh = marketStock(y,s) ? sharesOf(s, y) : 0;
  if (f < 0) { const n = h ? h.n * -f : 0, proceeds = n * p * (1 - FEE), basis = h ? h.cost * ((h.n - n) * p < 1 ? 1 : -f) : 0, q = who === 'me' ? personalSaleQuote(s, proceeds, basis) : { net: proceeds, tax: 0 }; return { buy: false, n, px: p, get: q.net, tax: q.tax, to: sh ? a - n / sh : 0, gain: proceeds - basis, why: h ? '' : 'none' }; }
  const x = Math.max(0, m.cash) * f, q = x >= 100 && order(s, y, x); return { buy: true, n: q ? q.n : 0, px: q ? q.px : p, pay: q ? q.pay : 0, to: q && sh ? a + q.n / sh : a, max: !!q && q.pay < x * .999, why: x < 100 ? 'cash' : !q ? 'max' : who === 'co' && !coMay(s, y) ? 'house' : who === 'co' && !coAsk(s, y, q.pay) ? 'board' : '' };
}
function tradeGo(s, who, y, f) { const m = purse_(s, who), h = m.port[y], go = who === 'co' ? fundTrade : trade; if (!f || !Number.isFinite(f) || Math.abs(f) > 1) return false; return f > 0 ? go(s, y, m.cash * f) : !!h && go(s, y, h.n * priceOf(s, y) * f - (f === -1 ? 1 : 0)); }
// ---------- what the screen shows ----------
const eps = (s, y) => { if (!RSYM[y]) {const p=(LISTED[y] || stockOf(s,y)).pe;return p>0?s.mkt.q[y].f/p:0;} const o = RSYM[y], hs = mine(s, o); return (hs.reduce((a, h) => a + noi(h), 0) - s.co[o].debt * (s.base + .015) - 52 * groupRun(hs.length)) / sharesOf(s, y); }, peOf = (s, y) => { const e = marketStock(y,s) ? eps(s, y) : 0; return e > 0 ? priceOf(s, y) / e : 0; };
const yearRange = (s, y) => { const h = s.mkt.q[y].h.slice(-52); return [Math.min(...h), Math.max(...h)]; };
// who owns it, the largest first. You are one line for your own shares and one for the company's
function holders(s, y) {
  if (startupPublic(s,y)) {const me=heldBy(s,y,'me'),co=heldBy(s,y,'co'),founders=Math.min(startupPublic(s,y).founders,1-me-co),rest=Math.max(0,1-me-co-founders);return [['me','You',me],['co','Your company',co],['boss','Founders',founders],['rest','Other shareholders',rest]].filter(x=>x[2]>.0005).sort((a,b)=>b[2]-a[2]);}
  if (portfolioStock(y,s)) {
    const me = heldBy(s, y, 'me'), co = heldBy(s, y, 'co'), a = me + co;
    const boss = Math.min(.2, Math.max(0, 1 - a)), left = Math.max(0, 1 - a - boss);
    const fund = Math.min(BACKED, left), rest = Math.max(0, left - fund);
    return [['me', 'You', me], ['co', 'Your company', co], ['boss', 'Founding shareholders', boss], ...BACKERS.map(([n, x]) => ['fund', n, fund * x / BACKED]), ['rest', 'Everybody else', rest]].filter(x => x[2] > .0005).sort((p, q) => (p[0] === 'rest') - (q[0] === 'rest') || q[2] - p[2]);
  }
  const me = heldBy(s, y, 'me'), co = heldBy(s, y, 'co'), a = me + co, t = raidOf(s, y), blk = t ? t.block : 0, boss = Math.min(bossOwn(y), Math.max(0, 1 - a - blk)), left = Math.max(0, 1 - a - blk - boss), fund = Math.min(BACKED, left), rest = Math.max(0, left - fund);
  return [['me', 'You', me], ['co', 'Your company', co], ['boss', bossOf(y).name, boss], ['blk', 'A friend of theirs', blk], ...BACKERS.map(([n, x]) => ['fund', n, fund * x / BACKED]), ['rest', 'Everybody else', rest]].filter(x => x[2] > .0005).sort((p, q) => (p[0] === 'rest') - (q[0] === 'rest') || q[2] - p[2]);
}
// ---------- somebody after your company ----------
// only when you own less than half of a public company. They buy in the open for weeks, and then it goes to a vote
const FOE = { luck: .005, start: .05, step: [.008, .014], weeks: 20, most: .42, pill: 1.25, pillFaith: 8, friend: .1, off: 1.25, calm: 104, win: 1, rest: 26 }, FUNDFOE = { name: 'Cassius Gantry', face: 147, bg: '#3a3f58' };
const foeName = f => f.o === 'fund' ? 'Gantry Street Partners' : CO[f.o], foeFace = f => f.o === 'fund' ? FUNDFOE : bossOf(symOf(f.o));
// if the vote were today: your shares and your friend's, theirs, and everybody else split by how much investors trust you
const forYou = s => { const f = s.raid.foe, rest = Math.max(0, 1 - s.pub.own - f.pct - f.friend); return clamp(s.pub.own + f.friend + rest * (.22 + .66 * s.pub.faith / 100), 0, 1); };
function foeWeek(s) {
  const r = s.raid, p = s.pub, f = r.foe; if (!p.on || p.own >= RAID.half || s.over) { if (f) { r.foe = null; if (p.on && !s.over) say(s, `You own half the company again. ${foeName(f)} sold up and left.`, 'good'); } return; }
  if (!f) {
    if (s.week < r.calm || s.week - p.since < FOE.rest) return; if (rnd(r) >= FOE.luck * (1 + (p.sent < 1 ? 1 : 0) + (p.faith < 50 ? 1 : 0))) return;
    const big = foes(s).filter(o => !s.co[o].gone && !runs_(s, symOf(o)) && stakeOf(s, symOf(o)) < .25 && worth(s, o) > mcap(s) * .25); r.foe = { o: big.length && rnd(r) < .6 ? big[rnd(r) * big.length | 0] : 'fund', pct: FOE.start, at: s.week, end: s.week + FOE.weeks, called: 0, pill: 0, friend: 0 }; say(s, `${foeName(r.foe)} bought 5% of your company. They may want the rest.`, 'bad'); return;
  }
  if (f.o !== 'fund' && (s.co[f.o].gone || runs_(s, symOf(f.o)))) { r.foe = null; r.calm = s.week + FOE.calm; say(s, `${foeName(f)} is in no state to buy anybody. Its part of your company was sold.`, 'good'); return; }
  if (s.week >= f.end) { ring(s, 'vote', {}); return; }
  if (!(f.pill && s.week < f.pill + 8)) f.pct = Math.min(FOE.most, 1 - p.own - f.friend, f.pct + FOE.step[0] + rnd(r) * (FOE.step[1] - FOE.step[0]) * (p.sent < 1 ? 1.4 : 1)); if (!f.called && f.pct >= .1 && ring(s, 'foe', {})) f.called = 1;
}
const foeOffCost = s => Math.round(mcap(s) * s.raid.foe.pct * FOE.off);
const FOEMOVE = {
  pill: { n: 'Sell cheap shares to everybody but them', d: 'Their part shrinks by a fifth and they cannot buy for 8 weeks. Investors trust you less.', can: s => !s.raid.foe.pill, go: s => { const f = s.raid.foe; f.pill = s.week; f.pct /= FOE.pill; s.pub.faith = Math.max(5, s.pub.faith - FOE.pillFaith); say(s, `Your cheap shares went to everybody but ${foeName(f)}. They own ${(f.pct * 100).toFixed(1)}% now.`); } },
  friend: { n: 'Bring in a friend', d: 'Old Mill Savings buys a tenth of the company in new shares, a little cheap, and votes with you.', can: s => !s.raid.foe.friend, go: s => { const f = s.raid.foe, x = Math.round(mcap(s) * FOE.friend / (1 - FOE.friend) * .92); reprice(s, x); s.co.you.cash += x; book(s, 'own', x); s.pub.own *= 1 - FOE.friend; reshare(s, 1 / (1 - FOE.friend)); f.friend = FOE.friend; say(s, `Old Mill Savings put in ${usd(x)} and will vote with you.`, 'good'); } },
  off: { n: 'Pay them to leave', d: 'The company buys all their shares for a quarter more than the price. Investors do not like it.', can: s => s.co.you.cash >= foeOffCost(s), go: s => { const f = s.raid.foe, x = foeOffCost(s), k = f.pct; reprice(s, -x); s.co.you.cash -= x; book(s, 'own', -x); s.raid.foe = null; reshare(s, 1 - k); s.pub.own = Math.min(1, s.pub.own / (1 - k)); s.pub.faith = Math.max(5, s.pub.faith - 8); s.raid.calm = s.week + FOE.calm; say(s, `You paid ${foeName(f)} ${usd(x)} to go away.`); } } };
function foeMove(s, k) { if (!s.raid.foe || !FOEMOVE[k] || !FOEMOVE[k].can(s)) return false; FOEMOVE[k].go(s); return true; }
const foePrice = s => Math.round(mcap(s) * s.pub.own * FOE.win);
function foeVote(s) { const f = s.raid.foe; if (!f) return; if (forYou(s) > .5) { s.raid.foe = null; s.raid.calm = s.week + FOE.calm; s.pub.faith = Math.min(100, s.pub.faith + 6); say(s, `Shareholders voted for you. ${foeName(f)} sold its shares and left.`, 'good'); } else loseCompany(s); }
// they take the company. You are paid for your part, with one hotel in the price, and start again as a private company
function loseCompany(s) {
  const f = s.raid.foe, o = f.o !== 'fund' && !s.co[f.o].gone ? f.o : null, hs = mine(s), keep = [...hs].filter(h => !h.work).sort((a, b) => value(a) - value(b))[0] || hs[0], paid = foePrice(s), cash = Math.max(3e5, paid - value(keep)), n = foeName(f); let took = 0;
  for (const h of hs) if (h !== keep) { took += value(h); h.o = o || 'ind'; release(h); h.mgr = true; h.want = 1.15; h.cool = 26; if (!o) meet(s, h); } if (o) s.co[o].debt += took * .55;
  compLeave(s, compCashOut(s)); s.hotels.forEach(h => { h.flag = null; }); Object.assign(s.co.you, { cash, debt: 0 }); s.pub = { on: false, own: 1, sent: 1 }; s.tre = noKept(); s.brand = null; brandsStart(s); s.biz = {}; s.notes = []; s.termLoans = []; s.cl = null; s.lock = null; s.sur = s.weak = s.hold = s.late = 0; [...s.fund.own, ...s.fund.list].forEach(b => backToTown(s, b)); s.securities.co = []; startupCompanyExit(s); s.fund = s.firms = null; fundStart(s); lotsStart(s); firmsStart(s); s.dest = { ...s.dest, p: {} }; s.marks = {}; s.raid.own = {}; s.raid.foe = null; s.raid.calm = s.week + FOE.calm; for (const y in s.raid.t) s.raid.t[y].run = 0; if (s.bond) { s.bond = null; bondStart(s); } s.team = { ops: null, fin: null, mkt: null, dev: null }; s.bids = []; s.me.pay = 0;
  Object.assign(s.hq, { lv: 0, w: 0, how: 'own', rent: 0, dep: 0, next: null, floors: [], dept: {} }); for (const k in s.hq.exec) s.hq.exec[k] = null; s.board.seats = []; shutAca(s); if (s.ben) s.ben.amt = {}; if (s.cov) { s.cov.on = {}; s.cov.from = {}; } delete s.bk; moneyStart(s); s.qtr = { net: 0, rev: 0, nw: stake(s), riv: RIV.map(o => worth(s, o)) }; setPx(s); say(s, `${n} won the vote and took the company. You got ${usd(paid)} for your part: ${keep.name}, and ${usd(cash)} in cash. Time to build another one.`, 'bad');
}
// ---------- the calls ----------
EV.push(
  { t: EVRAID.call, skip: 1, f: () => null, p: (h, s, x) => bossOf(x.y), b: (h, s, x) => `"You own ${(stakeOf(s, x.y) * 100).toFixed(1)}% of ${nameOf(x.y)} now. I like to know who I am working for. So, what do you want?"`, c: (h, s, x) => [['I like the company. That is all', s => { raidT(s, x.y).mood = 'calm'; }], ['I would like to buy it, on good terms', s => { raidT(s, x.y).mood = 'talk'; }], ['I want to run it', s => { raidT(s, x.y).mood = 'war'; }]] },
  { t: EVRAID.half, skip: 1, f: () => null, p: (h, s, x) => bossOf(x.y), b: (h, s, x) => `"You own ${(stakeOf(s, x.y) * 100).toFixed(1)}% of ${nameOf(x.y)}. That is most of it, so I suppose this is your office now. Unless you would rather I stayed."${canSub(x.y) ? ' Running it lets you decide what it pays out, put money in, and fold it into your company.' : ''}`, c: (h, s, x) => [...mayRun(s, x.y) ? [[`Take over ${nameOf(x.y)}`, s => { takeControl(s, x.y); }]] : [], ['Stay a quiet owner', s => { raidT(s, x.y).quiet = 1; }]] },
  { t: EVRAID.knight, skip: 1, f: () => null, p: () => ({ name: 'Philippa Ferrow', face: 274, bg: '#5a4632' }), b: (h, s, x) => `"${nameOf(x.y)} asked me to save it from you. I will take every share you have, for ${usd(knightPay(s, x.y))}. Or keep them, and I will buy ${Math.round(RAID.block * 100)}% and vote against you."`, c: (h, s, x) => [[`Sell it all for ${usd(knightPay(s, x.y))}`, s => { knightSell(s, x.y); }], ['Keep my shares', s => { raidT(s, x.y).block = RAID.block; }]] },
  { t: EVRAID.foe, skip: 1, f: () => null, p: (h, s) => s.raid.foe ? foeFace(s.raid.foe) : 'walt', b: (h, s) => s.raid.foe ? `"We own ${(s.raid.foe.pct * 100).toFixed(1)}% of your company, and we are still buying. In ${wks_(Math.max(1, s.raid.foe.end - s.week))} we will ask shareholders to put us in charge. Nothing personal."` : 'They have sold up and gone.', c: () => [['We will see about that', () => { }]] },
  { t: EVRAID.vote, skip: 1, f: () => null, p: (h, s) => s.raid.foe ? foeFace(s.raid.foe) : 'walt', b: (h, s) => s.raid.foe ? `The shareholders are in the room. ${foeName(s.raid.foe)} holds ${(s.raid.foe.pct * 100).toFixed(1)}%. You${s.raid.foe.friend ? ' and your friend' : ''} hold ${((s.pub.own + s.raid.foe.friend) * 100).toFixed(1)}%. The rest will vote for whoever they trust.` : 'The meeting was called off.', c: (h, s) => [['Count the votes', s => { foeVote(s); }]] });
// a rescuer pays the market price, and up to 12% more if that is what it takes to give your money back. It never pays you to have come
const knightPay = (s, y) => { const p = priceOf(s, y); return Math.round(['me', 'fund'].reduce((a, w) => { const h = s[w].port[y]; return a + (h ? h.n * Math.max(p, Math.min(p * 1.12, h.cost / h.n)) : 0); }, 0) * (1 - FEE)); };
function knightSell(s, y) { const p = priceOf(s, y), px = h => h.n * Math.max(p, Math.min(p * 1.12, h.cost / h.n)) * (1 - FEE), a = s.me.port[y], b = s.fund.port[y]; if (a) { s.me.cash += personalSale(s, px(a), a.cost); delete s.me.port[y]; } if (b) { s.co.you.cash += px(b); book(s, 'prop', px(b)); realizedShares(s, px(b), b.cost); delete s.fund.port[y]; } const t = raidT(s, y); t.cool = s.week + 52; say(s, `You sold your ${nameOf(y)} shares to a rescuer.`); }
// ---------- older and imported saves ----------
function raidStart(s) {
  const every_ = [...Object.keys(RSYM), ...Object.keys(STOCK).filter(y => canSub(y))];
  const o = s.raid && typeof s.raid === 'object' ? s.raid : {}, num = (x, lo, hi) => Number.isFinite(x) && x >= lo && x <= hi, t = {}, own = {}, wk = x => num(x, 0, 1e6) ? x : 0;
  for (const y of every_) {
    const a = o.t && typeof o.t === 'object' && Object.hasOwn(o.t, y) && o.t[y]; if (a && typeof a === 'object') { const d = {}; if (a.def && typeof a.def === 'object') for (const k of ['pill', 'back', 'stag', 'jewel', 'knight']) if (num(a.def[k], 0, 1e6)) d[k] = a.def[k]; t[y] = { seen: [0, 5, 10, 25].includes(a.seen) ? a.seen : 0, mood: ['calm', 'talk', 'war'].includes(a.mood) ? a.mood : '', sh: num(a.sh, .1, 1e6) ? a.sh : 1, def: d, block: num(a.block, 0, .3) ? a.block : 0, next: wk(a.next), run: wk(a.run), quiet: a.quiet ? 1 : 0, cool: wk(a.cool), asked: a.asked ? 1 : 0 }; }
    const b = !RSYM[y] && o.own && typeof o.own === 'object' && Object.hasOwn(o.own, y) && o.own[y]; if (b && num(b.w, 0, s.week)) own[y] = { w: b.w, ...num(b.sh, .1, 1e6) && b.sh !== 1 ? { sh: b.sh } : {}, ...num(b.cost, 0, 1e15) ? { cost: b.cost } : {} };
  }
  const f = o.foe, ok = f && typeof f === 'object' && (f.o === 'fund' || RIV.includes(f.o)) && num(f.pct, 0, 1) && num(f.at, 0, 1e6) && num(f.end, 0, 1e6);
  s.raid = { seed: Number.isInteger(o.seed) ? o.seed : s.seed ^ 0x6e2b91, t, own, foe: ok ? { o: f.o, pct: f.pct, at: f.at, end: f.end, called: f.called ? 1 : 0, pill: wk(f.pill), friend: num(f.friend, 0, .5) ? f.friend : 0 } : null, calm: wk(o.calm) };
  subsStart(s, o.subs);
}
