// Rival acquisitions (#460). An announced bid gives the player six weeks to make an offer.
// The four-year race keeps its original rival economics and random stream.
const RIVDEAL = { from: END + 1, notice: 6, gap: 156, chance: 1 / 104, maxLtv: .72, down: .2 };
const activeRivals = s => RIV.filter(o => !s.co[o].gone && mine(s, o).length);
const rivalIndependent = (s, o) => RIV.includes(o) && !s.co[o].gone && mine(s, o).length && !runs_(s, symOf(o)) && heldPct(s, o) < .5;
const rivalTier = (s, o) => {
  const a = activeRivals(s).sort((x, y) => group(s, x).eq - group(s, y).eq);
  return a.length === 1 || a.indexOf(o) === a.length - 1 ? 'Major rival' : a[0] === o ? 'First target' : 'Mid-game target';
};
// Management productivity offsets the old unbounded real wage premium after year four.
// All input costs already follow the price index. No second inflation factor.
const rivalStaffFactor = s => 1 + Math.max(0, Math.min(Math.max(s.week, 0), END) - Math.max(0, s.week - END) * .65) * .0021;
function rivalDealsStart(s) {
  const d = s.rivalDeals && typeof s.rivalDeals === 'object' ? s.rivalDeals : {};
  const integer = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
  const p = d.pending;
  s.rivalDeals = {
    seed: Number.isInteger(d.seed) ? d.seed : s.seed ^ 0x4f33b2,
    next: integer(d.next, RIVDEAL.from, s.week + RIVDEAL.gap) ? d.next : RIVDEAL.from,
    count: integer(d.count, 0, 3) ? d.count : 0,
    pending: p && RIV.includes(p.buyer) && RIV.includes(p.target) && p.buyer !== p.target &&
      integer(p.at, RIVDEAL.from, s.week + RIVDEAL.notice) && Number.isFinite(p.pct) && p.pct >= 1 && p.pct <= 1.6
      ? { buyer: p.buyer, target: p.target, at: p.at, pct: p.pct } : null
  };
}
const rivalPending = (s, o) => {
  const p = s.rivalDeals && s.rivalDeals.pending;
  return p && p.target === o && rivalIndependent(s, p.buyer) && rivalIndependent(s, p.target) ? p : null;
};
// Value the offer at the pending percentage of current equity, never at a stale quoted price.
// The acquiring group assumes all debt, keeps target cash, borrows only against combined property,
// and contributes at least 20% of the share price from its own cash.
function rivalDealPlan(s, buyer, target, pct) {
  if (buyer === target || !rivalIndependent(s, buyer) || !rivalIndependent(s, target) || !Number.isFinite(pct) || pct < 1 || pct > 1.6 || activeRivals(s).length < 2) return null;
  const b = s.co[buyer], t = s.co[target], assets = port(s, buyer) + port(s, target), debt = b.debt + t.debt;
  const price = Math.round(group(s, target).eq * pct), reserve = Math.max(1e5 * priceNow, assets * .015);
  const loan = Math.max(0, Math.min(Math.round(price * (1 - RIVDEAL.down)), Math.floor(assets * RIVDEAL.maxLtv - debt)));
  const cash = b.cash + t.cash + loan - price;
  if (b.cash < price - loan || cash < reserve || debt + loan > assets * RIVDEAL.maxLtv) return null;
  return { buyer, target, pct, price, loan, cash, debt: debt + loan };
}
// Both portfolios own real shares. Settle them before deleting the old listing's raid state.
// Bonds remain outstanding obligations of the acquirer, not a default or a free write-off.
function rivalDealClose(s, p) {
  const q = rivalDealPlan(s, p.buyer, p.target, p.pct); if (!q) return false;
  const { buyer, target, price, cash, debt } = q, b = s.co[buyer], t = s.co[target], y = symOf(target), shares = sharesOf(s, y);
  const me = s.me.port[y], co = s.fund.port[y];
  if (me) { const x = personalSale(s, price * me.n / shares, me.cost); s.me.cash += x; delete s.me.port[y]; say(s, `Your ${CO[target]} shares paid ${usd(x)} after tax.`, 'good'); }
  if (co) { const x = price * co.n / shares; s.co.you.cash += x; book(s, 'prop', x); realizedShares(s, x, co.cost); delete s.fund.port[y]; say(s, `The company's ${CO[target]} shares paid ${usd(x)}.`, 'good'); }
  const h = s.bond.held[target];
  if (h) { const a = s.bond.held[buyer] || { f: 0, c: 0 }; s.bond.held[buyer] = { f: a.f + h.f, c: a.c + h.c }; delete s.bond.held[target]; }
  for (const n of s.notes || []) if (n.o === target) { n.o = buyer; n.to = CO[buyer]; }
  delete s.bond.riv[target]; delete s.raid.t[y];
  if (s.ev && s.ev.x && s.ev.x.y === y) s.ev = null;
  // A company that no longer exists cannot complete a hostile vote against us.
  if (s.raid.foe && s.raid.foe.o === target) {
    s.raid.foe = null; s.raid.calm = s.week + FOE.calm;
    if (s.ev && [EVI(EVRAID.foe), EVI(EVRAID.vote)].includes(s.ev.i)) s.ev = null;
    say(s, `${CO[target]}'s bid for your company was withdrawn.`, 'good');
  }
  for (const h of mine(s, target)) { h.o = buyer; h.ask = 0; h.war = 0; h.grand = 0; h.cool = 12; }
  b.cash = cash; b.debt = debt; b.overdrawn = 0;
  t.cash = t.debt = 0; t.plan = null; t.gone = 'merged'; t.mergedInto = buyer;
  if (s.talk && s.hotels.some(h => h.id === s.talk.id && h.o === buyer)) s.talk = null;
  s.rivalDeals.count++;
  say(s, `${CO[buyer]} took over ${CO[target]} for ${usd(price)}.`, 'rival', 3);
  return true;
}
function rivalDealsWeek(s) {
  if (!s.rivalDeals) rivalDealsStart(s);
  const d = s.rivalDeals;
  if (s.week < RIVDEAL.from) return;
  if (d.pending) {
    const p = d.pending;
    if (!rivalPending(s, p.target) || s.week >= p.at) {
      if (!rivalPending(s, p.target) || !rivalDealClose(s, p)) say(s, `The proposed takeover of ${CO[p.target]} by ${CO[p.buyer]} fell through.`, 'rival');
      d.pending = null; d.next = s.week + RIVDEAL.gap;
    }
    return;
  }
  if (s.week < d.next || d.count >= 3 || activeRivals(s).length < 2 || rnd(d) >= RIVDEAL.chance) return;
  const a = activeRivals(s), pairs = [];
  for (const buyer of a) for (const target of a) {
    if (buyer === target) continue;
    const pct = Math.min(1.6, Math.max(1.1, Math.ceil(groupNeed(s, target) * 100) / 100));
    const p = rivalDealPlan(s, buyer, target, pct);
    if (p) pairs.push(p);
  }
  if (!pairs.length) return;
  const { buyer, target, pct } = pairs[Math.floor(rnd(d) * pairs.length)];
  d.pending = { buyer, target, pct, at: s.week + RIVDEAL.notice };
  say(s, `${CO[buyer]} plans to take over ${CO[target]} in ${RIVDEAL.notice} weeks at ${Math.round(pct * 100)}% of net worth. You can bid first.`, 'rival', 3);
}
// A competing bid is a floor for a friendly CEO offer, never for shares already controlled.
const rivalBidFloor = (s, o) => rivalPending(s, o)?.pct || 0;
