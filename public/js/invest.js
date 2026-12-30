// Room to Grow: what the company does with spare money. Shares in other companies, and buildings that pay rent.
// Rules only, no page access. Your own shares and homes are in life.js and world.js, and the two never mix.
// s.fund = { seed, port: { TOWN: { n, cost } }, own: [building], list: [building for sale], id, div: last dividend }
// building: { id, k: kind, d: street, v: base value, w: week it was priced, pl: the price level that week, x: asking price against value, ask: 0 to 2, u: [{ r: rent, until } or null], c: condition 0 to 100 }
// Condition, damage, insurance, and the buildings you own yourself are in rentals.js. The rules for one building are the same whoever owns it
// It draws from its own seed, so investing never changes what else happens in a game.
// y: yearly rent when full, up: yearly upkeep, both against value. b: how hard the economy moves it, u: tenants
// L: weeks a lease runs, at least and at most on top (one to three years if it is not there). f: how quickly an empty floor fills, against an ordinary building
const PLOT = {
  shops: { n: 'Row of shops', c: 4e5, y: .153, up: .026, b: 1.5, u: 4, d: 'Busy in good times. Shops close in bad ones.' },
  flats: { n: 'Apartments', c: 9e5, y: .128, up: .022, b: .5, u: 8, d: 'People always need somewhere to live.' },
  depot: { n: 'Warehouse', c: 16e5, y: .134, up: .018, b: 1, u: 1, d: 'One tenant. Full or empty, nothing between.' },
  desks: { n: 'Office block', c: 45e5, y: .147, up: .025, b: 1.4, u: 6, d: 'Long leases, until a slump.' },
  arcade: { n: 'Shopping arcade', c: 14e6, y: .152, up: .028, b: 1.6, u: 12, d: 'Glass roof, forty shoe shops.' },
  tower: { n: 'Apartment tower', c: 45e6, y: .127, up: .021, b: .5, u: 20, big: 6e7, d: 'Two hundred homes, and one elevator everybody complains about.' },
  offices: { n: 'Office tower', c: 13e7, y: .152, up: .026, b: 1.3, u: 18, L: [156, 260], f: .5, big: 2e8, d: 'Leases run for years. So can an empty floor.' },
  mall: { n: 'Shopping mall', c: 28e7, y: .163, up: .031, b: 1.7, u: 30, big: 5e8, d: 'A mile and a half of windows. Nobody shops in a slump.' },
  stadium: { n: 'Stadium', c: 7e8, y: .132, up: .022, b: .35, u: 3, L: [260, 520], f: .2, big: 12e8, d: 'A ball club, a concert promoter and the food stands. They sign for ten years.' } };
const CUT = .95, FRESHEN = 13, newFund = s => ({ seed: s.seed ^ 0x51ab3c, port: {}, own: [], list: [], id: 1 + [letsOf(s).own].flat().reduce((a, b) => b && Number.isInteger(b.id) ? Math.max(a, b.id) : a, 0), div: 0, reit: [] }); // your own buildings keep their numbers when the company starts over
// what it is worth in perfect order, and as it stands
const plotName = b => `${PLOT[b.k].n}, ${D[b.d].name}`, plotFine = (s, b) => { const e = econ(s); return b.v * priceNow / b.pl * hoodPrice(s, b.d) * (1 + (e - 1) * PLOT[b.k].b * (e < 1 ? 1.25 : 1)); }, plotVal = (s, b) => Math.round(plotFine(s, b) * (1 - RUNDOWN * (1 - b.c / 100)));
const plotPrice = (s, b) => Math.round(plotVal(s, b) * b.x), plotFull = b => b.u.filter(Boolean).length;
const unitRent = (s, b, ask = b.ask) => Math.round(plotVal(s, b) * PLOT[b.k].y * ASK[ask].m / PLOT[b.k].u / 52), plotUp = (s, b) => b.work ? 0 : Math.round(plotVal(s, b) * PLOT[b.k].up / 52);
const plotRent = (s, b) => Math.round(b.u.reduce((a, t) => a + (t ? t.r : 0), 0) * glutOf(s, b)), plotNet = (s, b) => plotRent(s, b) - plotUp(s, b), rentNet = s => s.fund ? s.fund.own.reduce((a, b) => a + plotNet(s, b), 0) : 0;
const fundStock = s => Object.keys(s.fund.port).reduce((a, y) => a + (s.raid?.own[y] ? 0 : s.fund.port[y].n * priceOf(s, y)), 0);
const fundValue = s => s.fund ? Math.round(fundStock(s) + s.fund.own.reduce((a, b) => a + plotVal(s, b) * CUT, 0) + heldBonds(s) + trustValue(s) + securityValue(s, 'co') + startupValue(s, 'co')) : 0; // and the bonds of rivals it holds, see bonds.js
const lease = (s, b, die = s.fund) => { const L = PLOT[b.k].L || [52, 104]; return { r: unitRent(s, b), until: s.week + L[0] + (rnd(die) * L[1] | 0) }; };
// three for sale at first. Once the company, or you, could carry a tower, there is always a small one, a middling one, and up to three of the big ones
const plotsOpen = s => { const m = Math.max(port(s), meWorth(s)); return Object.keys(PLOT).filter((k, i) => i < 3 || (PLOT[k].big ? m > PLOT[k].big : port(s) > (i > 3 ? 25e6 : 6e6))); };
function newPlots(s) {
  const f = s.fund, open = plotsOpen(s), large = open.filter(k => PLOT[k].big), ks = open.filter(k => !PLOT[k].big), one = a => a.splice(rnd(f) * a.length | 0, 1)[0]; if (ks.length > 4) ks.shift(); f.list = f.list.filter(b => b.at !== undefined); const off = s.cities.filter(c => !hasLots(c) && letRoom(s, c) > 0); townSells(s); if (!off.length) return; // cities with rental lots on their map: see rentlots.js
  const kinds = large.length ? [one(ks.slice(0, 2)), one(ks.slice(2)), ...large.slice(-3)] : [one(ks), one(ks), one(ks)];
  for (const k of kinds) { const c = off[rnd(f) * off.length | 0], b = { id: f.id++, k, d: c * 3 + (rnd(f) * 3 | 0), v: Math.round(PLOT[k].c * (.8 + rnd(f) * .5) / 1e4) * 1e4, w: s.week, pl: priceNow, x: +(.96 + rnd(f) * .14).toFixed(3), ask: 1, u: [], c: 60 + (rnd(f) * 41 | 0) }; for (let j = 0; j < PLOT[k].u; j++) b.u.push(rnd(f) < .72 ? lease(s, b) : null); f.list.push(b); }
}
// ---------- buildings ----------
// a full or half empty building says what it earns today. The board has a say in big ones, as with hotels
function buyPlot(s, id, fin) { const f = s.fund, i = f.list.findIndex(b => b.id === id), b = f.list[i]; if (!b) return false; const p = plotPrice(s, b), l = finPlan(s, p, fin); if (s.co.you.cash < l.cash || !buyOk(s, p) || !finTake(s, l)) return false; s.co.you.cash -= p; book(s, 'prop', -p); f.list.splice(i, 1); f.own.push(b); b.paid = p; fullUp(s); say(s, `The company paid ${usd(p)} for a building: ${plotName(b)}.`, 'good'); return true; }
const plotSale = (s, b) => Math.round(plotVal(s, b) * CUT);
function sellPlot(s, id) { const f = s.fund, i = f.own.findIndex(b => b.id === id); if (i < 0) return false; const p = plotSale(s, f.own[i]), b = f.own.splice(i, 1)[0]; s.co.you.cash += p; book(s, 'prop', p); backToTown(s, b); say(s, `The company sold a building for ${usd(p)}: ${plotName(b)}.`); return true; }
function setPlotAsk(s, id, i) { const b = s.fund.own.find(b => b.id === id); if (!b || !ASK[i]) return false; b.ask = i; return true; }
// ---------- shares ----------
// shares in a rival count toward running it, together with your own. See raid.js
function fundTrade(s, y, x) { // x is dollars, negative sells
  const p = priceOf(s, y), c = s.co.you, h = s.fund.port[y]; if (!live(s,y) || !stockOf(s,y) && !(RSYM[y] && (x < 0 || coMay(s, y))) || !(p > 0) || !Number.isFinite(x) || !x) return false;
  if (x > 0) { x = Math.min(x, c.cash); if (x < 100) return false; const q = order(s, y, x); if (!q || !coAsk(s, y, q.pay)) return false; c.cash -= q.pay; book(s, 'prop', -q.pay); s.fund.port[y] = { n: (h ? h.n : 0) + q.n, cost: (h ? h.cost : 0) + q.pay }; return true; }
  if (!h) return false; const n = Math.min(h.n, -x / p), left = h.n - n; const proceeds = n * p * (1 - FEE); c.cash += proceeds; book(s, 'prop', proceeds); realizedShares(s, proceeds, h.cost * (left * p < 1 ? 1 : n / h.n)); if (left * p < 1) delete s.fund.port[y]; else s.fund.port[y] = { n: left, cost: h.cost * left / h.n }; return true;
}
// ---------- the week ----------
// rent and dividends reach company cash and the books before anything else happens that week
function fundPay(s) {
  const f = s.fund, rent = rentNet(s); let div = 0; if ((s.week + 1) % 13 === 0) for (const y in f.port) div += f.port[y].n * priceOf(s, y) * divOf(s, y) / 4; div = Math.round(div); f.div = div || f.div; div += trustDividend(s);
  s.co.you.cash += rent + div; book(s, 'rent', rent + div); Object.assign(s.led, { rent, div, net: s.led.net + rent + div }); s.qtr.net += rent + div;
}
// leases end, tenants give up in a slump, and empty floors fill. Nobody signs for a building that is falling apart. True when the last one just left
function tenantsWeek(s, b, die) {
  if (b.work) return false; const e = econ(s), p = PLOT[b.k], had = plotFull(b), draw = b.c < SHABBY ? 0 : ASK[b.ask].p * (p.f || 1) * (1 + (e - 1) * p.b);
  b.u.forEach((t, i) => { if (t && (s.week >= t.until || e < .95 && rnd(die) < .01 * p.b)) b.u[i] = null; else if (!t && rnd(die) < draw) b.u[i] = lease(s, b, die); }); return had > 0 && !plotFull(b);
}
function fundWeek(s) {
  const f = s.fund, gone = f.own.filter(b => tenantsWeek(s, b, f)); for (const b of f.own) harmWeek(s, b, f, 'co');
  if (gone.length) say(s, `A building of yours is empty: ${plotName(gone[0])}.`, 'bad');
  if (s.week % FRESHEN === 0 || !f.list.length && (!s.plots.w || s.cities.some(c => !hasLots(c) && letRoom(s, c) > 0))) newPlots(s);
  if (s.co.you.cash < 0 && Object.keys(f.port).length) { for (const y of Object.keys(f.port)) if (s.co.you.cash < 0) fundTrade(s, y, s.co.you.cash * 1.01 - 1e3); say(s, 'The company was short on cash, so it sold some shares.', 'bad'); }
  if (s.co.you.cash < 0) securitiesLiquidate(s, 'co');
}
// buildings from an older save had no condition. They load in perfect order. Before #449 they grew 3% a year, and they keep what they had grown
const plotOk = (s, b) => { const num = (x, lo, hi) => Number.isFinite(x) && x >= lo && x <= hi; return !!b && Object.hasOwn(PLOT, b.k) && Number.isInteger(b.id) && !!D[b.d] && num(b.v, 1, 1e12) && num(b.w, 0, s.week) && num(b.x, .5, 2) && !!ASK[b.ask] && Array.isArray(b.u) && b.u.length === PLOT[b.k].u && b.u.every(t => t === null || t && num(t.r, 0, 1e9) && num(t.until, 0, 1e6)); };
const plotsRead = (s, a) => (Array.isArray(a) ? a.filter(b => plotOk(s, b)) : []).map(b => Number.isFinite(b.pl) && b.pl >= .1 && b.pl <= 1e3 ? b : { ...b, v: Math.round(b.v * 1.03 ** ((s.week - b.w) / 52)), pl: priceNow }).map(b => ({ ...b, c: Number.isFinite(b.c) ? clamp(b.c, 0, 100) : 100, ...b.paid === undefined ? {} : { paid: Number.isFinite(b.paid) && b.paid >= 0 ? b.paid : Math.round(b.v) } }));
function fundStart(s) {
  const f = s.fund = { ...newFund(s), ...s.fund }; trustStart(s); const num = (x, lo, hi) => Number.isFinite(x) && x >= lo && x <= hi; if (!Number.isInteger(f.seed)) f.seed = 1; if (!Number.isInteger(f.id)) f.id = 1e6; if (!num(f.div, 0, 1e12)) f.div = 0;
  for (const k of ['own', 'list']) f[k] = plotsRead(s, f[k]); f.port = f.port && typeof f.port === 'object' ? { ...f.port } : {};
  for (const y in f.port) if (!stockOf(s,y) && !Object.hasOwn(RSYM, y) || !f.port[y] || !num(f.port[y].n, 0, 1e12) || !num(f.port[y].cost, 0, 1e13)) delete f.port[y];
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
  const payments = debtService(s) - p.bank * (rateOf(s) + .026);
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
