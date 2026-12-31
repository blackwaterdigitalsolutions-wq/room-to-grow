// Room to Grow: what you and the company have invested in, one line for each holding (#769). Rules only. Never touches the page.
// n: how many shares. cost: what was paid for what is still held, null where the game keeps no fair price to compare. value: what it is worth today. week: what it brings in a week
// at: where it is managed, as a tab and the holding on it. mkt: 1 if it is traded on the exchange
const symName = (s, y) => (stockOf(s, y) || {}).n || CO[RSYM[y]];
function folio(s, who) {
  const co = who === 'co', out = [], add = (n, at, id, value, cost, week, more = {}) => { if (Number.isFinite(value) && value > 0) out.push({ who, n, at, id: String(id), value, cost: cost > 0 ? cost : null, week, mkt: 0, ...more }); };
  const port = co ? s.fund.port : s.me.port;
  for (const y of Object.keys(port)) { const v = port[y].n * priceOf(s, y); add(symName(s, y), 'stocks', y, v, port[y].cost, v * divOf(s, y) / 52, { n_: port[y].n, px: priceOf(s, y), part: heldBy(s, y, who), mkt: 1, sym: y }); }
  for (const h of securityLots(s, who)) add(SECURITY[h.k].n, 'securities', h.id, h.face * securityPrice(s, h), h.face, SECURITY[h.k].short ? 0 : h.face * h.coupon / 52, { mkt: 1, due: h.due });
  for (const c of startupList(s)) if (c[who].n) add(startupName(c), 'vc', c.id, c[who].n * startupRoundPrice(c), c[who].cost, 0, { n_: c[who].n, px: startupRoundPrice(c), part: c[who].n / c.total, mkt: 1 });
  if (co) {
    for (const o of Object.keys(s.bond.held)) { const h = s.bond.held[o]; add(CO[o] + ' bonds', 'bonds', o, h.f * (s.bond.riv[o]?.px || 0) * (1 - RIVB.sell), h.c, h.f * RIVB.r / 52, { mkt: 1 }); }
    for (const y of Object.keys(s.raid.own)) add(symName(s, y), 'stocks', y, ownWorth(s, y), s.raid.own[y].cost ?? null, ownEarn(s, y), { mkt: 1, sym: y, all: 1 });
    for (const b of s.fund.own) add(plotName(b), 'lets', b.id, plotSale(s, b), b.paid, plotNet(s, b));
    for (const k of DESTKEYS) if (destAt(s, k)) add(DEST[k].n, 'dest', k, destHeld(s, k), destAt(s, k).st > 2 ? destAt(s, k).paid : null, destWeekly(s, k));
    for (const k of firmsOwned(s)) add(OUTFIT[k].n, 'firms', k, firmSale(s, k), firmOf(s, k).paid, firmEarn(s, k));
    for (const k of Object.keys(s.biz || {})) if (s.biz[k]) add(BIZ[k].n, 'labs', k, s.biz[k].paid * .6, null, 0, { used: 1 });
    add('Property trust', 'reit', '', trustValue(s), null, trustDividend(s));
  } else {
    // a loan on a building comes off what it is worth, not off what it gained
    for (const b of letsOf(s).own) { const v = plotSale(s, b), owe = loanOwed(b); add(plotName(b), 'lets', b.id, v - owe, b.paid ? b.paid - owe : null, plotNet(s, b), { owe }); }
    for (const k of Object.keys(s.me.things)) add(THING[k].n, THING[k].cat === 'team' ? CLUBS[k]?.sp === 'hoop' || CLUBS[k]?.sp === 'foot' ? CLUBS[k].sp : 'club' : 'you', k, thingVal(s, k), null, s.me.things[k].let ? homeRent(s, k) : 0, { own: 1 });
    add('Art and collectibles', 'auction', '', artVal(s), s.me.art.reduce((a, x) => a + (x.paid || 0), 0), 0);
    add('Estate', 'you', '', estateWorth(s), null, 0, { own: 1 });
    add('Earlier startup holdings', 'vc', '', s.vc.held.reduce((a, v) => a + v.in, 0), null, 0);
  }
  return out.sort((a, b) => b.value - a.value);
}
// the categories, in the order they are listed (#778)
const FOLIOK = [['stock', 'Stocks'], ['bond', 'Bonds and notes'], ['startup', 'Startups'], ['biz', 'Businesses'], ['land', 'Property'], ['club', 'Sports clubs'], ['home', 'Homes and possessions'], ['art', 'Art and collectibles']];
const FOLIOAT = { stocks: 'stock', securities: 'bond', bonds: 'bond', vc: 'startup', firms: 'biz', labs: 'biz', lets: 'land', dest: 'land', reit: 'land', club: 'club', hoop: 'club', foot: 'club', you: 'home', auction: 'art' };
const folioKind = x => x.all ? 'biz' : x.sym === 'BOND' ? 'bond' : FOLIOAT[x.at] || 'biz'; // a company you own all of is a business, not shares, and the City Bonds fund goes with the bonds
const folioGroups = a => FOLIOK.map(([k, n]) => ({ k, n, list: a.filter(x => folioKind(x) === k) })).filter(g => g.list.length).map(g => ({ ...g, value: g.list.reduce((t, x) => t + x.value, 0) }));
// gain: only from holdings with a price to compare, so homes and cars never read as a loss
const gainOf = x => x.cost === null ? null : { x: x.value - x.cost, f: x.cost > 0 ? (x.value - x.cost) / x.cost : 0 };
function folioSum(a) { const c = a.filter(x => x.cost !== null), cost = c.reduce((t, x) => t + x.cost, 0), value = a.reduce((t, x) => t + x.value, 0); return { value, cost, gain: c.length ? gainOf({ cost, value: c.reduce((t, x) => t + x.value, 0) }) : null, week: a.reduce((t, x) => t + x.week, 0), rest: a.length - c.length }; }
// one company's shares: yours, the company's, and the two together
function shareHeld(s, y) { const a = ['me', 'co'].map(who => folio(s, who).find(x => x.sym === y && !x.all)).filter(Boolean); if (a.length < 2) return a; const t = k => a.reduce((x, h) => x + h[k], 0); return [...a, { ...a[0], who: 'both', n_: t('n_'), value: t('value'), cost: t('cost'), part: t('part'), week: t('week') }]; }
