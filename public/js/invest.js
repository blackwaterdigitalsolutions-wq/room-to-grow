// Room to Grow: what the company does with spare money. Shares in other companies, and buildings that pay rent.
// Rules only, no page access. Your own shares and homes are in life.js and world.js, and the two never mix.
// s.fund = { seed, port: { TOWN: { n, cost } }, own: [building], list: [building for sale], id, div: last dividend }
// building: { id, k: kind, d: street, v: base value, w: week it was priced, pl: the price level that week, x: asking price against value, ask: 0 to 2, u: [{ r: rent, until } or null] }
// It draws from its own seed, so investing never changes what else happens in a game.
// y: yearly rent when full, up: yearly upkeep, both against value. b: how hard the economy moves it
const PLOT = {
  shops: { n: 'Row of shops', c: 4e5, y: .105, up: .025, b: 1.5, u: 4, d: 'Busy in good times. Shops close in bad ones.' },
  flats: { n: 'Apartments', c: 9e5, y: .085, up: .022, b: .5, u: 8, d: 'People always need somewhere to live.' },
  depot: { n: 'Warehouse', c: 16e5, y: .1, up: .018, b: 1, u: 1, d: 'One tenant. Full or empty, nothing between.' },
  desks: { n: 'Office block', c: 45e5, y: .1, up: .025, b: 1.4, u: 6, d: 'Long leases, until a slump.' },
  arcade: { n: 'Shopping arcade', c: 14e6, y: .1, up: .027, b: 1.6, u: 12, d: 'Glass roof, forty shoe shops.' } };
const CUT = .95, FRESHEN = 13, newFund = s => ({ seed: s.seed ^ 0x51ab3c, port: {}, own: [], list: [], id: 1, div: 0, reit: [] });
const plotName = b => `${PLOT[b.k].n}, ${D[b.d].name}`, plotVal = (s, b) => Math.round(b.v * priceNow / b.pl * (1 + (econ(s) - 1) * PLOT[b.k].b));
const plotPrice = (s, b) => Math.round(plotVal(s, b) * b.x), plotFull = b => b.u.filter(Boolean).length;
const unitRent = (s, b, ask = b.ask) => Math.round(plotVal(s, b) * PLOT[b.k].y * ASK[ask].m / PLOT[b.k].u / 52), plotUp = (s, b) => Math.round(plotVal(s, b) * PLOT[b.k].up / 52);
const plotNet = (s, b) => b.u.reduce((a, t) => a + (t ? t.r : 0), 0) - plotUp(s, b), rentNet = s => s.fund ? s.fund.own.reduce((a, b) => a + plotNet(s, b), 0) : 0;
const fundStock = s => Object.keys(s.fund.port).reduce((a, y) => a + s.fund.port[y].n * priceOf(s, y), 0);
const fundValue = s => s.fund ? Math.round(fundStock(s) + s.fund.own.reduce((a, b) => a + plotVal(s, b) * CUT, 0) + heldBonds(s) + trustValue(s)) : 0; // and the bonds of rivals it holds, see bonds.js
const lease = (s, b) => ({ r: unitRent(s, b), until: s.week + 52 + (rnd(s.fund) * 104 | 0) });
function newPlots(s) {
  const f = s.fund, big = port(s) > 25e6 ? 5 : port(s) > 6e6 ? 4 : 3, ks = Object.keys(PLOT).slice(0, big); if (big > 4) ks.shift(); f.list = [];
  for (let i = 0; i < 3; i++) { const k = ks.splice(rnd(f) * ks.length | 0, 1)[0], c = s.cities[rnd(f) * s.cities.length | 0], b = { id: f.id++, k, d: c * 3 + (rnd(f) * 3 | 0), v: Math.round(PLOT[k].c * (.8 + rnd(f) * .5) / 1e4) * 1e4, w: s.week, pl: priceNow, x: +(.96 + rnd(f) * .14).toFixed(3), ask: 1, u: [] }; for (let j = 0; j < PLOT[k].u; j++) b.u.push(rnd(f) < .72 ? lease(s, b) : null); f.list.push(b); }
}
// ---------- buildings ----------
// a full or half empty building says what it earns today. The board has a say in big ones, as with hotels
function buyPlot(s, id) { const f = s.fund, i = f.list.findIndex(b => b.id === id), b = f.list[i]; if (!b) return false; const p = plotPrice(s, b); if (s.co.you.cash < p || !buyOk(s, p)) return false; s.co.you.cash -= p; book(s, 'prop', -p); f.list.splice(i, 1); f.own.push(b); b.paid = p; say(s, `The company paid ${usd(p)} for a building: ${plotName(b)}.`, 'good'); return true; }
const plotSale = (s, b) => Math.round(plotVal(s, b) * CUT);
function sellPlot(s, id) { const f = s.fund, i = f.own.findIndex(b => b.id === id); if (i < 0) return false; const p = plotSale(s, f.own[i]), b = f.own.splice(i, 1)[0]; s.co.you.cash += p; book(s, 'prop', p); say(s, `The company sold a building for ${usd(p)}: ${plotName(b)}.`); return true; }
function setPlotAsk(s, id, i) { const b = s.fund.own.find(b => b.id === id); if (!b || !ASK[i]) return false; b.ask = i; return true; }
// ---------- shares ----------
// shares in a rival count toward running it, together with your own. See raid.js
function fundTrade(s, y, x) { // x is dollars, negative sells
  const p = priceOf(s, y), c = s.co.you, h = s.fund.port[y]; if (!STOCK[y] && !(RSYM[y] && live(s, y) && (x < 0 || coMay(s, y))) || !(p > 0) || !Number.isFinite(x) || !x) return false;
  if (x > 0) { x = Math.min(x, c.cash); if (x < 100 || !coAsk(s, y, x)) return false; const q = order(s, y, x); if (!q) return false; c.cash -= q.pay; book(s, 'prop', -q.pay); s.fund.port[y] = { n: (h ? h.n : 0) + q.n, cost: (h ? h.cost : 0) + q.pay }; return true; }
  if (!h) return false; const n = Math.min(h.n, -x / p), left = h.n - n; const proceeds = n * p * (1 - FEE); c.cash += proceeds; book(s, 'prop', proceeds); realizedShares(s, proceeds, h.cost * (left * p < 1 ? 1 : n / h.n)); if (left * p < 1) delete s.fund.port[y]; else s.fund.port[y] = { n: left, cost: h.cost * left / h.n }; return true;
}
// ---------- the week ----------
// rent and dividends reach company cash and the books before anything else happens that week
function fundPay(s) {
  const f = s.fund, rent = rentNet(s); let div = 0; if ((s.week + 1) % 13 === 0) for (const y in f.port) div += f.port[y].n * priceOf(s, y) * divOf(s, y) / 4; div = Math.round(div); f.div = div || f.div; div += trustDividend(s);
  s.co.you.cash += rent + div; book(s, 'rent', rent + div); Object.assign(s.led, { rent, div, net: s.led.net + rent + div }); s.qtr.net += rent + div;
}
function fundWeek(s) {
  const f = s.fund, e = econ(s), gone = [];
  for (const b of f.own) { const p = PLOT[b.k]; b.u.forEach((t, i) => { if (t && (s.week >= t.until || e < .95 && rnd(f) < .01 * p.b)) { b.u[i] = null; if (!plotFull(b)) gone.push(b); } else if (!t && rnd(f) < ASK[b.ask].p * (1 + (e - 1) * p.b)) { b.u[i] = lease(s, b); } }); }
  if (gone.length) say(s, `A building of yours is empty: ${plotName(gone[0])}.`, 'bad');
  if (!f.list.length || s.week % FRESHEN === 0) newPlots(s);
  if (s.co.you.cash < 0 && Object.keys(f.port).length) { for (const y of Object.keys(f.port)) if (s.co.you.cash < 0) fundTrade(s, y, s.co.you.cash * 1.01 - 1e3); say(s, 'The company was short on cash, so it sold some shares.', 'bad'); }
}
function fundStart(s) {
  const f = s.fund = { ...newFund(s), ...s.fund }; trustStart(s); const num = (x, lo, hi) => Number.isFinite(x) && x >= lo && x <= hi; if (!Number.isInteger(f.seed)) f.seed = 1; if (!Number.isInteger(f.id)) f.id = 1e6; if (!num(f.div, 0, 1e12)) f.div = 0;
  const ok = b => b && Object.hasOwn(PLOT, b.k) && Number.isInteger(b.id) && D[b.d] && num(b.v, 1, 1e9) && num(b.w, 0, s.week) && num(b.x, .5, 2) && !!ASK[b.ask] && Array.isArray(b.u) && b.u.length === PLOT[b.k].u && b.u.every(t => t === null || t && num(t.r, 0, 1e6) && num(t.until, 0, 1e6));
  for (const k of ['own', 'list']) f[k] = Array.isArray(f[k]) ? f[k].filter(ok) : [];
  for (const b of [...f.own, ...f.list]) if (!num(b.pl, .1, 1e3)) { b.v = Math.round(b.v * 1.03 ** ((s.week - b.w) / 52)); b.pl = priceNow; } // before #449 buildings grew 3% a year
  f.port = f.port && typeof f.port === 'object' ? { ...f.port } : {};
  for (const y in f.port) if (!Object.hasOwn(STOCK, y) && !Object.hasOwn(RSYM, y) || !f.port[y] || !num(f.port[y].n, 0, 1e12) || !num(f.port[y].cost, 0, 1e13)) delete f.port[y];
}

// ---------- property trust ----------
// The hotel keeps its gross appraisal (h.val), but its operator only owns the remaining business.
// The title and fixed rent follow the property even if the operator sells or is taken over.
// The company's 30% interest in each property it contributed lives in its investment portfolio.
const REIT = { building: .6, share: .3, fee: .04, rent: .075, distribute: .85, week: 104, hotels: 4, worth: 8e6 };
const trustRent = h => h.trustLease ? h.trustLease.rent : 0;
const trustBuilding = h => h.trustLease ? Math.round(Math.round(h.val) * REIT.building) : 0;
const trustHotels = s => (s.fund && Array.isArray(s.fund.reit) ? s.fund.reit : []).map(id => s.hotels.find(h => h.id === id && h.trustLease)).filter(Boolean);
const trustHeld = h => Math.round(trustBuilding(h) * REIT.share);
const trustPay = rent => Math.round(rent * REIT.distribute * REIT.share);
const trustValue = s => trustHotels(s).reduce((a, h) => a + trustHeld(h), 0);
const trustDividend = s => trustHotels(s).reduce((a, h) => a + trustPay(trustRent(h)), 0);
const trustOpen = s => trustHotels(s).length > 0 || OPEN.public(s) && s.week >= REIT.week && mine(s).length >= REIT.hotels && worth(s) >= REIT.worth;
function trustPlan(s, h) {
  const building = Math.round(value(h) * REIT.building), stake = Math.round(building * REIT.share), gross = building - stake, fee = Math.round(gross * REIT.fee), proceeds = gross - fee;
  const c = s.co.you, left = port(s) - building, limit = s.bond.list.some(b => b.cov) ? Math.min(BOND.ltv, bankOf(s).ltv) : bankOf(s).ltv;
  // The bank releases the property title only once its proportional loan is repaid and the rest still fits the collateral limit.
  const bank = Math.min(c.debt, Math.max(0, Math.ceil(c.debt * building / Math.max(1, port(s))), Math.ceil(c.debt + owed(s) - left * limit)));
  const rent = Math.round(building * REIT.rent / 52), dividend = trustPay(rent);
  const before = c.debt * rateOf(s) / 52;
  const hypothetical = { ...s, co: { ...s.co, you: { ...c, debt: c.debt - bank } }, hotels: s.hotels.map(x => x.id === h.id ? { ...x, trustLease: { rent } } : x) };
  const interestSaved = Math.round(before - hypothetical.co.you.debt * rateOf(hypothetical) / 52);
  return { building, stake, gross, fee, proceeds, bank, cash: proceeds - bank, rent, dividend, interestSaved, cost: rent - dividend - interestSaved, left, limit, ltv: (c.debt - bank + owed(s)) / Math.max(1, left) };
}
function trustWhy(s, h) {
  if (!h || !s.hotels.includes(h) || h.o !== 'you') return 'Only your own hotels can join.';
  if (h.trustLease) return 'The building is already in a trust.';
  if (!trustOpen(s)) return 'The trust opens in year three with four hotels and $8M in company worth.';
  if (h.work || h.redo) return 'Finish the work first.';
  if (h.homes) return 'The owners of the private residences already hold part of this building.';
  if (s.hold) return 'The bank must release the title. It is already waiting for payments.';
  const p = trustPlan(s, h);
  if (p.cash < 0 || p.left <= 0 || p.ltv > p.limit + 1e-9) return 'The bank cannot release this building with the debt you owe.';
  if (p.rent <= 0 || noi(h) <= p.rent * 52) return 'The hotel must earn enough to cover the rent.';
  if (!buyOk(s, p.building)) return boardNo(s);
  // Existing covenants must remain covered after the sale and the new fixed rent.
  const payments = (s.co.you.debt - p.bank) * (rateOf(s) + .026) + (owed(s) - bondOwed(s)) * .09 + bondCost(s) * 52;
  const earnings = mine(s).reduce((a, x) => a + noi(x), fees(s) * 52) - p.rent * 52;
  if (s.bond.list.some(b => b.cov) && payments > 0 && earnings < payments * BOND.cover) return 'The rent would break your promise to bondholders.';
  return '';
}
function trustTransfer(s, id) {
  const h = s.hotels.find(x => x.id === id);
  if (trustWhy(s, h)) return false;
  const p = trustPlan(s, h), c = s.co.you;
  h.past = h.past || newPast(h);
  h.trustLease = { rent: p.rent };
  s.fund.reit.push(h.id);
  c.cash += p.cash; c.debt -= p.bank;
  book(s, 'hotels', p.proceeds);
  say(s, `The trust bought the building at ${h.name}. You received ${usd(p.cash)} after the bank was paid, and the hotel pays ${usd(p.rent)} in rent each week.`, 'good');
  return true;
}
function trustStart(s) {
  for (const h of s.hotels) if (h.trustLease !== undefined) {
    const p = h.trustLease;
    if (!p || !Number.isInteger(p.rent) || p.rent <= 0 || p.rent > 1e8) delete h.trustLease;
    else h.trustLease = { rent: p.rent };
  }
  s.fund.reit = Array.isArray(s.fund.reit) ? [...new Set(s.fund.reit)].filter(id => Number.isInteger(id) && s.hotels.some(h => h.id === id && h.trustLease)) : [];
}
