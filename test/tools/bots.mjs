// Simple players used to check the economy. They know sellers' lowest prices, so they beat most people.
import { game as G } from '../load.mjs';
const care = s => G.mine(s).forEach(h => { h.mgr = true; if (h.cond < 50 && !h.work && s.co.you.cash > G.workCost(s, h, 'refresh') + 3e4) G.doWork(s, h, 'refresh'); });
// the next office, once worth enough to need one: Pine Summit, then Kingsbridge
// in Story it is the cheapest one that has opened up, once there is cash to buy something there too
const nextTown = (s, keep) => { const c = [...G.CITY.keys()].filter(c => !s.cities.includes(c) && !G.locked(s, c)).sort((a, b) => G.CITY[a].fee - G.CITY[b].fee)[0], f = c === undefined ? 0 : G.officeFee(s, c); if (c !== undefined && (!f || s.co.you.cash > f + keep)) G.openCity(s, c); };
const grow = s => { if (s.mode === 'story') { if (s.cities.length < 2 + G.stake(s) / 4e6) nextTown(s, 15e4); return; } for (const [i, w] of [[1, 2e6], [2, 6e6]]) if (!s.cities.includes(i) && G.stake(s) > w && s.co.you.cash > G.CITY[i].fee * 2) G.openCity(s, i); };
// the best deal in any of the fifteen cities, opening an office there if needed
const hunt = s => { const c = s.co.you, o = s.hotels.filter(h => h.o === 'ind' && !h.flag && !h.cool && !h.work).map(h => { const n = G.lowest(s, h) + .01, fee = s.cities.includes(G.cityOf(h)) ? 0 : G.CITY[G.cityOf(h)].fee, p = G.value(h) * n; return { h, n, fee, p, y: G.noi(h) / (p + fee) }; }).filter(x => x.n < 1.2 && x.y > .06 && x.p * .5 + x.fee < c.cash - 15e4).sort((a, b) => b.y - a.y)[0]; if (!o) return; if (o.fee) G.openCity(s, G.cityOf(o.h)); G.offer(s, o.h, o.n, Math.min(.5, G.room(s, [o.h]) / o.p)); };
const buy = (s, share, keep, skipFlags) => {
  const c = s.co.you; grow(s);
  const list = s.hotels.filter(h => h.o !== 'you' && !(skipFlags && h.flag) && !h.cool && !h.work && s.cities.includes(G.cityOf(h))).map(h => ({ h, n: G.lowest(s, h) })).filter(x => x.n < 1.2 && G.noi(x.h) / G.value(x.h) > .055).sort((a, b) => a.n - b.n);
  for (const { h, n } of list) { const p = G.value(h) * (n + .01), loan = Math.min(p * share, G.room(s, [h])); if (p - loan < c.cash - keep) { G.offer(s, h, n + .01, share); break; } }
};
const amenities = s => G.mine(s).forEach(h => { if (h.work || h.cond < 55) return; const m = G.D[h.d].mix, a = Object.keys(G.AM).filter(k => G.AM[k].t <= h.t && !h.am.includes(k)).map(k => [k, G.AM[k].s.reduce((q, x, i) => q + x * m[i], 0) + G.AM[k].p]).sort((a, b) => b[1] - a[1])[0]; if (a && a[1] > .12 && s.co.you.cash > G.workCost(s, h, 'amen', a[0]) + 5e4) G.doWork(s, h, 'amen', a[0]); });
const team = s => { if (G.mine(s).length < 3) return; const i = s.pool.findIndex(p => !s.team[p.r] && p.k > 2); if (i >= 0) G.hire(s, i); };
const brand = s => { if (s.brand && G.flags(s).length >= G.flagMax(s)) return; if (G.canBrand(s) && s.co.you.cash > 75e3) G.launch(s, 'Test'); if (!s.brand) return; if (!s.brand.camp && s.brand.str < 62 && s.co.you.cash > G.campCost(s) + 1e5) G.campaign(s); for (const h of s.hotels) if (h.o === 'ind' && !h.flag && s.brand.str >= G.flagNeed(h)) G.askFlag(s, h); };
const extras = s => { G.mine(s).forEach(h => { h.surge = 20; }); s.bids.slice().forEach(b => { const h = s.hotels.find(x => x.id === b.h); if (b.rate > G.fair(h) * .68 || h.occ < .72) G.takeBid(s, b.id); }); };
// uses the people, side businesses, interiors, salary and market
const living = s => {
  for (const h of G.mine(s)) { const g = h.gm; if (!g) { const i = s.gms.findIndex(p => p.k >= 3 + h.t && p.pay < h.rooms * 22); if (i >= 0 && s.co.you.cash > 8e4) G.hireGm(s, h, i); } else { if (g.mood < 45) { G.raiseGm(s, h); G.bonusGm(s, h); } if (g.k < 8 && s.co.you.cash > 2e5) G.trainGm(s, h); } }
  const c = s.co.you; if (G.mine(s).length > 3) for (const k in G.BIZ) if (c.cash > 6e5) G.startBiz(s, k); if (c.cash > 5e5 && G.mine(s).length > 2) { const w = s.sig.w; if (!w) G.startSig(s, G.sigPlan(s, Object.keys(G.SIG)[s.week % 5])); else if (G.sigReady(s)) w.r < 3 ? G.tasteSig(s) : G.serveSig(s); } // three tastings each, which costs what one test did before
  if (c.cash > 5e5) for (const h of G.mine(s)) if (!h.deco) { G.setDeco(s, h, ['nord', 'sea', 'garden'][G.D[h.d].mix.indexOf(Math.max(...G.D[h.d].mix))]); break; }
  G.setPay(s, s.led && s.led.net > 3e4 ? 3 : s.led && s.led.net > 8e3 ? 2 : 1); if (s.week % 13 === 0 && G.mine(s).length > 3 && c.cash > 8e5) G.dividend(s, Math.min(c.cash * .1, G.divMax(s)));
  for (const k of ['loft', 'cottage', 'conv', 'sail', 'house', 'chalet', 'pent', 'jet', 'team']) if (s.me.cash > G.THING[k].c * 1.15) G.buyThing(s, k); if (s.me.cash > 6e4 && s.week % 4 === 0) G.trade(s, 'TOWN', s.me.cash * .1); for (const o of s.vc.offers.slice()) if (o.team > 3 && o.idea > 3 && o.ask < s.me.cash * .15) G.backVc(s, o.id); for (const c of G.startupList(s)) if (!c.me.n && G.startupQuality(c) >= 3.4) { const p = G.startupOffers(s,c,'me').find(p=>!p.why&&p.cost<s.me.cash*.15); if(p)G.startupInvest(s,c.id,'me',p.i); } if (s.auc && !s.auc.car && !s.auc.over && s.auc.price < s.auc.est * .8) G.bidUp(s);
};
// asks the seller to wait for a fifth of the price and borrows the rest: as little cash down as the rules allow
const credit = s => {
  const c = s.co.you; grow(s);
  const list = s.hotels.filter(h => h.o === 'ind' && !h.cool && !h.work && s.cities.includes(G.cityOf(h))).map(h => { const t = { carry: true, staff: true }; return { h, t, n: G.needOf(s, h) - G.talkWorth(s, h, t) + .002 }; }).filter(x => x.n < 1.15 && G.noi(x.h) / G.value(x.h) > .05).sort((a, b) => a.n - b.n);
  for (const { h, t, n } of list) if (G.plan(s, h, n, t, 1).cash < c.cash - 6e4 && G.talkOpen(s, h)) { G.talkOffer(s, n, t, 1); break; }
};
const office = s => {
  const q = s.hq, c = s.co.you, n = G.hqNext(s); if (n && !n.why && c.cash > n.price * 1.4 + 2e5) G.moveHq(s); else if (n && n.can.rent && c.cash > n.dep + 25e4 && s.led && s.led.net > n.rent * 6) G.moveHq(s, 'rent'); if (!q.lv) return;
  for (const k in G.DEPT) if (c.cash > G.deptCost(s, k) + 3e5 && G.dept(s, k) < 3 && s.week % 4 === 0) { const g = G.deptGain(s, k), run = 150 + 25 * G.mine(s).length; if (g > run * 1.3) G.growDept(s, k); }
  if (s.led && s.led.net > 9e3) { const i = q.pool.findIndex((p, i) => p.k > 3.5 && G.execCheck(s, i).ok && !q.exec[p.r]); if (i >= 0 && c.cash > 2e5) G.hireExec(s, i); }
  for (const r in q.exec) if (q.exec[r] && q.exec[r].mood < 40) G.raiseExec(s, r);
};
// the first purchase: the hotel that needs the least cash, with the biggest loan, paying 6% more than the seller would have taken
const firstBuy = s => { if (!G.firstDeal(s) || s.week < 9) return; const o = s.hotels.filter(h => h.o === 'ind' && !h.cool && !h.work && s.cities.includes(G.cityOf(h))).map(h => ({ h, n: G.lowest(s, h) + .06 })).filter(x => x.n < 1.3 && G.noi(x.h) / G.value(x.h) > .05).map(x => ({ ...x, cash: G.plan(s, x.h, x.n, {}, 1).cash })).sort((a, b) => a.cash - b.cash)[0]; if (o && o.cash < s.co.you.cash - 4e4) G.offer(s, o.h, o.n, 1); };
// the next step of a landmark, once the company keeps a cushion after paying for it
const landmark = s => { for (const c of s.cities) { if (!G.markWhy(s, c) && s.co.you.cash > G.markCost(s, c, G.markAt(s, c).st) * 1.3 + 2e5) G.markStart(s, c); if (G.markFound(s, c)) { const m = [0, 1, 2].reduce((a, i) => a + G.D[c * 3 + i].mix[1] - G.D[c * 3 + i].mix[0], 0); G.markAd(s, c, m > 0); } } };
const far = (s, only) => {
  const c = s.co.you; for (const k of G.DESTKEYS) if (G.destAt(s, k) && G.destAt(s, k).fix) G.destMend(s, k); if (!s.dest.on) return;
  const at = G.destSites(s).find(k => !G.destAt(s, k).w), free = G.DESTKEYS.filter(k => (!only || k === only) && !G.destAt(s, k) && !['city', 'other'].includes(G.destWhy(s, k)) && c.cash > G.DEST[k].cost * .5).sort((a, b) => G.destYear(s, b, []) / G.DEST[b].cost - G.destYear(s, a, []) / G.DEST[a].cost), k = at || free[0]; if (!k) return;
  const v = G.destView(s, k), i = v.st, o = v.stages[i].o.map((x, j) => [x.year - x.cost * .13, j]).sort((a, b) => b[0] - a[0])[0][1]; if (!G.destWhy(s, k, o) && c.cash > v.stages[i].o[o].cost * 1.15 + 5e5) G.destStart_(s, k, o);
};
export const bots = {
  idle: () => { }, tidy: care,
  steady: s => { care(s); firstBuy(s); amenities(s); extras(s); buy(s, .5, 15e4, true); team(s); brand(s); },
  full: s => { bots.steady(s); living(s); },
  roam: s => { care(s); firstBuy(s); amenities(s); extras(s); hunt(s); team(s); brand(s); },
  // the full player, who also grows a head office and hands the daily work to executives
  chief: s => { bots.full(s); office(s); },
  // plays like a person: sees only what the screens show, pays the asking price or guesses, and buys when the bank and a cash cushion allow
  person: s => {
    care(s); const c = s.co.you; if (s.week < 4) for (const h of G.mine(s)) if (!h.work && h.cond < 60 && c.cash > G.workCost(s, h, 'refresh') + 1e4) G.doWork(s, h, 'refresh'); // Tough starts with $30,000 more than the job costs (#745)
    if (s.week % 4 === 0) amenities(s); if (s.week % 3 || c.debt - Math.max(0, c.cash - 2e5) > .6 * G.mine(s).reduce((a, h) => a + G.value(h), 0)) return; // cash in hand counts: someone who just sold a hotel goes shopping
    const f = G.farPick(s); if (f && s.cities.length === 1) G.openCity(s, G.cityOf(f.h)); // the city the goal card names
    if (s.mode === 'story') grow(s); else if (G.stake(s) > 3e6 && s.cities.length < 2 && c.cash > 4e5) G.openCity(s, 1); if (s.mode !== 'story' && G.stake(s) > 7e6 && s.cities.length < 3 && c.cash > 1e6) G.openCity(s, 2);
    const o = s.hotels.filter(h => h.o === 'ind' && !h.flag && !h.cool && !h.work && s.cities.includes(G.cityOf(h)) && G.noi(h) / G.value(h) > .09).map(h => ({ h, n: h.ask || 1.12, p: G.plan(s, h, h.ask || 1.12, {}, 1).cash })).filter(x => x.n < 1.16 && x.p < c.cash - 1e5).sort((a, b) => G.noi(b.h) / G.value(b.h) - G.noi(a.h) / G.value(a.h))[0]; if (o) G.offer(s, o.h, o.n, 1);
  },
  // person, and does what the goal card says
  reader: s => {
    bots.person(s); const g = G.nextGoal(s), c = s.co.you, h = G.mine(s).find(h => !h.gm && !h.work);
    if (g === 7 && s.cities.length > 1 && s.week % 3 === 1 && c.debt - Math.max(0, c.cash - 2e5) < .7 * G.mine(s).reduce((a, h) => a + G.value(h), 0)) { const o = s.hotels.filter(h => h.o === 'ind' && !h.cool && !h.work && G.cityOf(h) !== G.cityOf(G.mine(s)[0]) && s.cities.includes(G.cityOf(h)) && G.noi(h) / G.value(h) > .06).map(h => ({ h, n: h.ask || 1.12 })).map(x => ({ ...x, p: G.plan(s, x.h, x.n, {}, 1).cash })).filter(x => x.p < c.cash - 8e4).sort((a, b) => a.p - b.p)[0]; if (o) G.offer(s, o.h, o.n, 1); }
    if (g === 14 && h && s.gms.length) { const i = s.gms.map((p, i) => [p.pay, i]).sort((a, b) => a[0] - b[0])[0][1]; if (c.cash > 6e4) G.hireGm(s, h, i); }
    if (g === 4 && s.pool.length && c.cash > 1e5) G.hire(s, 0); if (g === 20) { const n = G.hqNext(s); if (n && n.can && n.can.rent && c.cash > n.dep + 1e5) G.moveHq(s, 'rent'); else if (n && !n.why && c.cash > n.price + 1e5) G.moveHq(s); }
    if (g === 8 && G.canBrand(s) && c.cash > 1e5) G.launch(s, 'Test');
    if (g === 29 && s.brand) { const o = s.hotels.find(h => h.o === 'ind' && !h.flag && s.brand.str >= G.flagNeed(h) && G.askFlag(s, h).ok); if (!o && !s.brand.camp && c.cash > G.campCost(s) + 1e5) G.campaign(s); }
  },
  // full, plus a landmark whenever there is cash to spare for one, with every secret advertised where guests come for fun
  keeper: s => { bots.full(s); landmark(s); },
  // full, plus the far places of destinations.js: the one that would earn most on its price, a stage whenever a cushion is left, and repairs at once
  settler: s => { bots.full(s); far(s); },
  reckless: s => { care(s); buy(s, 1, 5e4); },
  // reckless, and spends a line of credit to its limit as well
  maxed: s => { if (!s.cl) G.openCredit(s); else { G.raiseCredit(s); if (s.co.you.cash < 3e5) G.drawCredit(s, G.creditFree(s)); } bots.reckless(s); },
  credit: s => { care(s); amenities(s); credit(s); buy(s, 1, 9e4); team(s); brand(s); extras(s); },
  // steady, plus better amenities and extra rooms that pay back within about three years, rooms only once there are three hotels
  builder: s => { bots.steady(s); if (s.week % 4) return; for (const h of G.mine(s)) { if (h.work || h.cond < 55) continue; const o = [...h.am.filter(k => G.amUp(h, k) === 1).map(k => ['better', k]), ['wing', 10], ['wing', 20], ['wing', 40]].map(([k, a]) => [k, a, G.workGain(s, h, k, a) * 52 / G.workBill(s, h, k, a)]).filter(x => x[2] > (x[0] === 'better' ? .4 : .3) && (x[0] === 'better' || G.mine(s).length > 2) && s.co.you.cash > G.workCost(s, h, x[0], x[1]) + 1e5).sort((a, b) => b[2] - a[2])[0]; if (o) G.doWork(s, h, o[0], o[1]); } },
  everything: s => { care(s); amenities(s); credit(s); buy(s, 1, 9e4); team(s); brand(s); extras(s); if (G.canList(s)) G.goPublic(s, .25); for (const o of G.RIV) if (!s.co[o].gone && !s.co[o].cool) { const q = G.groupNeed(s, o) + .01, p = G.takePlan(s, o, q); if (p.cash < s.co.you.cash - 2e5) G.takeover(s, o, q); } } };
export function run(bot, seed, level = 'normal', story = 'starlite', weeks = 260, watch, n = 4, mode = 'story', at, funds) { // Story is what the title screen starts. 'classic' is only for saves from before the modes (#745)
  const s = G.newGame(seed, level, story, n, mode, at, funds); let win = 0, nw4 = null;
  for (let w = 0; w < weeks; w++) { bots[bot](s); G.step(s); s.report = null; if (s.ev) { const v = G.evView(s); G.resolve(s, bot === 'reckless' && v.t === 'The account is empty' && s.called >= 2 ? v.c.length - 1 : Math.min(v.c.length - 1, G.rnd(s) < .6 || v.t === 'An offer for everything' ? 0 : 1)); } if (watch) watch(s); if (w === 206) nw4 = G.stake(s); if (s.over === 'win') win = s.week; if (s.over === 'win' || s.over === 'time') s.over = null; if (s.over) break; }
  return { s, win, bust: s.over === 'bust', worth: nw4 ?? G.stake(s) };
}
// for tests of one far place on its own
export const settle = far;
