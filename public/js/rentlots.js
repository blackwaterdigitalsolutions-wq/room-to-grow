// Room to Grow: rental buildings that stand on the city map (#468). Rules only, no drawing.
// What a building earns is in invest.js, and what happens to it is in rentals.js. This file says where it stands, who may put one up, and what the rest of the town owns.
// A building on the map has at: which lot of its city. 0 and up: a rental lot. BIGLOT: the one big site. HOTLOT and up: a hotel lot of its street b.d, by slot
// b.work: weeks until the builders are done. Nobody rents it before that
// s.plots = { seed: its own dice, held: [buildings the people of the town own that are not for sale], seen: [cities that have their first buildings], w: week the list of buildings for sale was last made up }
// The ones for sale are in s.fund.list, as before. A city that is not in RENTLOTS yet has no rental lots on its map: there the list makes them up, and only the limit holds
const BIGLOT = 50, HOTLOT = 100;
// [which of the city's three streets each rental lot counts as, the same for the big site, what stands on the first lots when the game starts]. In the order of plan.rentals in models/cities. A redrawn city needs one line here
const RENTLOTS = { 0: ['01100112', 1, ['flats', 'shops', 'depot']], 1: ['12011202', 1, ['shops', 'flats', 'flats']], 2: ['01200122120', 1, ['flats', 'shops', 'flats']], 3: ['0110001', 1, ['flats', 'shops', 'flats']], 4: ['011210022', 2, ['flats', 'depot', 'flats']], 5: ['112022', 2, ['flats', 'flats', 'shops']], 6: ['2002221', 0, ['flats', 'shops', 'flats']], 7: ['2022222120', 2, ['flats', 'shops', 'flats']], 8: ['110020', 1, ['flats', 'flats', 'shops']], 9: ['0112022', 1, ['flats', 'depot', 'shops']], 10: ['2112010102', 1, ['flats', 'shops', 'flats']], 11: ['20011202', 1, ['shops', 'flats', 'depot']], 12: ['1021100020', 1, ['shops', 'flats', 'flats']], 13: ['1011121', 1, ['shops', 'flats', 'flats']], 14: ['221222221222', 2, ['flats', 'shops', 'flats']] };
const LETWORK = { shops: 12, flats: 20, depot: 12, desks: 26, arcade: 30, tower: 52, offices: 65, mall: 78, stadium: 104 }, FORBIG = ['mall', 'stadium'];
const TOWNHAS = 5, TOWNPACE = .07, TOWNROOM = 3; // the town never owns more than five in a city, starts one about every four years, and leaves room for three more
const hasLots = c => Object.hasOwn(RENTLOTS, c), lotCity = b => Math.floor(b.d / 3), streetAt = (c, at) => c * 3 + (at === BIGLOT ? RENTLOTS[c][1] : +RENTLOTS[c][0][at]);
// ---------- a third of the lots ----------
// One rental for every two hotel lots makes a third of the whole. The rental lots and the big site add up to about the same number, so what stands on a hotel's lot leaves one of those empty for good
// Two cities have one site more than that. There the sites are the limit, so every site on the map can be used (#577)
const letCap = c => Math.max(Math.floor((lotsOn(c * 3) + lotsOn(c * 3 + 1) + lotsOn(c * 3 + 2)) / 2), hasLots(c) ? RENTLOTS[c][0].length + 1 : 0);
const townLets = s => s.plots ? s.plots.held : [], letsIn = (s, c) => [...allLets(s), ...hasLots(c) ? [...townLets(s), ...s.fund.list] : []].filter(b => lotCity(b) === c), letRoom = (s, c) => letCap(c) - letsIn(s, c).length;
const onLot = (s, d, at) => s.fund && s.fund.own.concat(townLets(s), s.fund.list, letsOf(s).own).find(b => b.at === at && (at < HOTLOT ? lotCity(b) === Math.floor(d / 3) : b.d === d));
// a city without rental lots on its map: once it has all the rentals it may have, nothing more is for sale there
const fullUp = s => { s.fund.list = s.fund.list.filter(b => b.at !== undefined || letRoom(s, lotCity(b)) > 0); };
// is this hotel lot taken, by a hotel or by a rental?
const lotTaken = (s, d, slot) => s.hotels.some(h => h.d === d && h.slot === slot) || !!onLot(s, d, HOTLOT + slot);
// ---------- putting one up ----------
const newLet = (s, k, d, at, v = PLOT[k].c) => ({ id: s.fund.id++, k, d, v, w: s.week, pl: priceNow, x: 1, ask: 1, u: Array(PLOT[k].u).fill(null), c: 100, at });
// The price of building is what the finished one is worth today, and never less than it is worth in an ordinary year. So nobody gets rich building and selling
const raiseCost = (s, k, d) => { const b = { k, d, v: PLOT[k].c, pl: priceNow, c: 100 }; return Math.round(Math.max(plotFine(s, b), PLOT[k].c * hoodPrice(s, d)) / 1e3) * 1e3; };
const lotFits = (k, at) => FORBIG.includes(k) === (at === BIGLOT), lotReal = (d, at) => { const c = Math.floor(d / 3); return !!D[d] && Number.isInteger(at) && (at >= HOTLOT ? at - HOTLOT < lotsOn(d) : hasLots(c) && at >= 0 && (at === BIGLOT || at < RENTLOTS[c][0].length) && streetAt(c, at) === d); };
const kindsFor = (s, at) => plotsOpen(s).filter(k => lotFits(k, at)); // the big kinds wait until you could carry one, as they do on the list
// what stops anybody from building a rental here: the lot, or the city. The same for you, the company and the people of the town
function siteWhy(s, k, d, at) { const c = Math.floor(d / 3); return !Object.hasOwn(PLOT, k) || !lotReal(d, at) || !lotFits(k, at) ? 'no' : at >= HOTLOT ? lotTaken(s, d, at - HOTLOT) ? 'taken' : letRoom(s, c) < 1 ? 'third' : '' : onLot(s, d, at) ? 'taken' : letRoom(s, c) < 1 ? 'third' : ''; }
// fin: how it is paid for. For the company see finPlan. For you it is the part a bank lends on the building, as when you buy one: the payments start at once, and the rent only when the builders are done
function raiseWhy(s, who, k, d, at, fin) {
  const q = siteWhy(s, k, d, at); if (q) return q; if (!s.cities.includes(Math.floor(d / 3))) return 'office'; if (!kindsFor(s, at).includes(k)) return 'later'; const p = raiseCost(s, k, d);
  return who === 'me' ? myWhy(s, { k, d }, fin || 0, p) : !buyOk(s, p) ? 'board' : s.co.you.cash < finPlan(s, p, fin).cash ? 'cash' : '';
}
function raiseLet(s, who, k, d, at, fin) {
  if (raiseWhy(s, who, k, d, at, fin)) return null; const p = raiseCost(s, k, d); if (who !== 'me' && !finTake(s, finPlan(s, p, fin))) return null; const b = newLet(s, k, d, at); b.work = LETWORK[k]; b.paid = p;
  if (who === 'me') takeMine(s, b, fin || 0, p); else { s.co.you.cash -= p; book(s, 'prop', -p); s.fund.own.push(b); } fullUp(s);
  say(s, `${who === 'me' ? 'You are' : 'The company is'} putting up a building for ${usd(p)}: ${plotName(b)}. It takes ${wks_(b.work)}.`, 'good'); return b;
}
// what it should leave in a year once it is let, against the price: nine tenths full, after upkeep and what it takes from others like it
function raiseYield(s, k, d) { const b = { ...newLetFake(k, d), u: Array(PLOT[k].u).fill(null) }, full = raiseCost(s, k, d), g = glutOf(s, b); return (full * (PLOT[k].y * .9 * g - PLOT[k].up) - twinLoss(s, b) * 52) / full; }
const newLetFake = (k, d) => ({ id: -1, k, d, v: PLOT[k].c, pl: priceNow, c: 100, ask: 1 });
// ---------- the people of the town ----------
// whatever you or the company let go of still stands there. Somebody in town has it now
function backToTown(s, b) { if (!s.plots || b.at === undefined) return; const { paid, loan, ...rest } = b; s.plots.held.push({ ...rest, ask: 1, x: 1 }); }
const freeRent = (s, c) => [...RENTLOTS[c][0]].map((_, at) => at).filter(at => !onLot(s, c * 3, at));
function townHas(s, k, c, at, die) { const b = newLet(s, k, streetAt(c, at), at, Math.round(PLOT[k].c * (.8 + rnd(die) * .5) / 1e4) * 1e4); b.c = 60 + (rnd(die) * 41 | 0); b.u = b.u.map(() => rnd(die) < .72 ? lease(s, b, die) : null); return b; }
// every 13 weeks: some owners in town want to sell, others change their minds, and their tenants come and go
function townSells(s) {
  const q = s.plots, f = s.fund; q.w = s.week; for (const b of f.list.filter(b => b.at !== undefined)) q.held.push(b); f.list = f.list.filter(b => b.at === undefined);
  for (const b of q.held) if (!b.work) { b.c = b.c < 50 && rnd(q) < .5 ? 85 : Math.max(25, b.c - WEARY / 4); b.u = b.u.map(t => t && s.week < t.until ? t : rnd(q) < .7 ? lease(s, b, q) : null); }
  for (const c of s.cities.filter(hasLots)) { const can = q.held.filter(b => lotCity(b) === c && !b.work), out = can.filter(() => rnd(q) < .55), go = out.length || !can.length ? out : [can[rnd(q) * can.length | 0]]; for (const b of go) { q.held.splice(q.held.indexOf(b), 1); b.x = +(.96 + rnd(q) * .14).toFixed(3); f.list.push(b); } }
}
function lotsWeek(s) {
  const q = s.plots; if (!q) return; const done = b => { if (!b.work || --b.work > 0) return false; delete b.work; b.w = s.week; return true; };
  for (const b of allLets(s)) if (done(b)) say(s, `The builders are done: ${plotName(b)}. It is ready for tenants.`, 'good', 3); for (const b of q.held) if (done(b)) b.u = b.u.map(() => rnd(q) < .72 ? lease(s, b, q) : null);
  if (s.week % FRESHEN === 6 && econ(s) > .95) for (const c of Object.keys(RENTLOTS).map(Number)) { const free = freeRent(s, c), n = letsIn(s, c).filter(b => !allLets(s).includes(b)).length; if (rnd(q) >= TOWNPACE || !free.length || n >= TOWNHAS || letRoom(s, c) <= TOWNROOM) continue;
    const at = free[rnd(q) * free.length | 0], ks = ['shops', 'flats', 'depot', 'desks', 'arcade'], k = ks[rnd(q) * ks.length | 0], b = newLet(s, k, streetAt(c, at), at); if (siteWhy(s, k, b.d, at)) continue; b.work = LETWORK[k]; q.held.push(b); if (s.cities.includes(c)) say(s, `Somebody in ${CITY[c].n} is putting up a building to rent out ${onSt(b.d)}.`); }
}
// ---------- the property chief ----------
const siteFor = (s, c, k) => FORBIG.includes(k) ? onLot(s, c * 3, BIGLOT) ? undefined : BIGLOT : freeRent(s, c)[0]; // hotel lots are left for hotels
Object.assign(DECIDE, { raise: { j: 'lets', n: (s, x, k, d, at) => `Put up a building to rent out for ${usd(raiseCost(s, k, d))}: ${plotName({ k, d })}`, size: (s, x, k, d) => raiseCost(s, k, d), ok: (s, x, k, d, at) => ['', 'cash'].includes(raiseWhy(s, 'co', k, d, at)),
  why: (s, x, k, d) => `Once it is let it should leave about ${usd(raiseCost(s, k, d) * raiseYield(s, k, d))} a year, ${percent(raiseYield(s, k, d))} of what it costs. The builders need ${wks_(LETWORK[k])}.`, did: (s, x, k, d) => `started a building to rent out: ${plotName({ k, d })}`, go: (s, x, k, d, at) => !!raiseLet(s, 'co', k, d, at) } });
{ const buys = DO.cre.lets; DO.cre.lets = (s, x) => {
  buys(s, x); if (s.week % 26 !== 6 || !calm_(s) || s.hq.asks.cre || s.econ.k === 3) return; const cash = idle(s), held = s.fund.own.reduce((a, b) => a + plotVal(s, b), 0), most = worth(s) * (cash > port(s) * .3 ? .25 : .1); if (cash <= port(s) * .15) return; // more care than when they buy one: this money earns nothing until the builders are done
  const best = s.cities.filter(c => hasLots(c) && letRoom(s, c) > 0).flatMap(c => plotsOpen(s).map(k => ({ k, at: siteFor(s, c, k), c }))).filter(o => o.at !== undefined).map(o => ({ ...o, d: streetAt(o.c, o.at), p: raiseCost(s, o.k, o.c * 3) })).filter(o => o.p <= cash * .25 && held + o.p <= most && !s.hq.nope[moveKey('raise', [o.k, o.d, o.at])]).map(o => ({ ...o, y: raiseYield(s, o.k, o.d) })).filter(o => o.y >= .055).sort((a, b) => b.y * b.p - a.y * a.p)[0]; if (best) bring(s, x, 'raise', best.k, best.d, best.at);
}; }
// ---------- older and imported saves, and a city that has just been redrawn ----------
// two buildings can never stand on one lot, so the second one loses its place. It keeps paying rent, and it is in the list. A city new to the map gives what you already own there the first free lots
function lotsStart(s) {
  const o = s.plots && typeof s.plots === 'object' && !Array.isArray(s.plots) ? s.plots : {}, q = s.plots = { seed: Number.isInteger(o.seed) ? o.seed : s.seed ^ 0x3d90b7, held: plotsRead(s, o.held), seen: Array.isArray(o.seen) ? [...new Set(o.seen)].filter(c => Number.isInteger(c) && hasLots(c)) : [], w: Number.isInteger(o.w) && o.w >= 0 && o.w <= s.week ? o.w : 0 };
  const f = s.fund, mine_ = letsOf(s).own, taken = new Set(s.hotels.map(h => `${h.d},${HOTLOT + h.slot}`)), key = b => b.at < HOTLOT ? `c${lotCity(b)},${b.at}` : `${b.d},${b.at}`, ids = new Set();
  for (const b of [...f.own, ...mine_, ...f.list, ...q.held]) { if (b.at !== undefined && (!lotReal(b.d, b.at) || !lotFits(b.k, b.at) || taken.has(key(b)))) delete b.at; if (b.at !== undefined) taken.add(key(b)); if (b.work !== undefined && !(Number.isInteger(b.work) && b.work > 0 && b.work <= 104)) delete b.work; if (ids.has(b.id)) { while (ids.has(b.id)) b.id = f.id++; } ids.add(b.id); if (b.id >= f.id) f.id = b.id + 1; }
  q.held = q.held.filter(b => b.at !== undefined);
  for (const c of Object.keys(RENTLOTS).map(Number)) {
    if (!q.seen.includes(c)) { f.list = f.list.filter(b => b.at !== undefined || lotCity(b) !== c); // what the old list made up here is gone
      for (const b of [...f.own, ...mine_].filter(b => b.at === undefined && lotCity(b) === c)) { const at = siteFor(s, c, b.k); if (at !== undefined) { b.at = at; b.d = streetAt(c, at); } }
      for (const k of RENTLOTS[c][2]) { const at = freeRent(s, c)[0]; if (at === undefined || letRoom(s, c) < 1) break; q.held.push(townHas(s, k, c, at, q)); } q.seen.push(c); }
  }
}
// ---------- answers for the map ----------
// everything on the map of one city: each rental lot, the big site, and the hotel lots with a rental on them. b: what stands there, or nothing. who: 'co', 'me', 'sale' or 'town'
const lotsMap = (s, c) => { const whose = b => !b ? '' : isMyLet(s, b) ? 'me' : s.fund.own.includes(b) ? 'co' : s.fund.list.includes(b) ? 'sale' : 'town', one = (d, at) => { const b = onLot(s, d, at); return { at, d, b, who: whose(b) }; }; return [...hasLots(c) ? [...[...RENTLOTS[c][0]].map((_, at) => one(streetAt(c, at), at)), one(streetAt(c, BIGLOT), BIGLOT)] : [], ...letsIn(s, c).filter(b => b.at >= HOTLOT).map(b => ({ at: b.at, d: b.d, b, who: whose(b) }))]; };
const rentAny = (s, id) => letBy(s, id) || s.fund.list.find(b => b.id === id) || townLets(s).find(b => b.id === id);
