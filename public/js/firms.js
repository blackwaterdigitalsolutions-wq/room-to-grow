// Room to Grow: companies you can buy that are not hotels. Rules only, no page access.
// Each one earns a profit, helps your hotels, and has one lasting choice to make. Any of them can be left alone safely.
// s.firms = { seed, own: { linen: { w: week bought, paid, size, pol, keep } }, got: last week's profit }
// c: price at the start in a normal economy. It follows prices from there. b: how hard the economy moves it. In pol, m: profit against normal, and x: what it does for you
const OUTFIT = {
  linen: { n: 'Tidewater Linen', d: 'Washes sheets for half the hotels you know.', c: 18e5, b: .6, ask: 'Who comes first', pol: [{ n: 'Your hotels', x: .25, m: .75 }, { n: 'Everyone', x: .15, m: 1 }, { n: 'Big clients', x: .05, m: 1.25 }], fx: x => `Supplies cost ${Math.round(x * 100)}% less` },
  tours: { n: 'Compass Coach Tours', d: 'Forty coaches and one very good map.', c: 35e5, b: 1.5, ask: 'Where the coaches go', get pol() { return CITY.map((y, c) => ({ n: y.n, x: .08, m: 1, c })); }, fx: (x, p) => `${Math.round(x * 100)}% more guests look at your hotels in ${p.n}` },
  build: { n: 'Harker and Daughters', d: 'Builders. They turn up when they said they would.', c: 55e5, b: 1.8, ask: 'Whose jobs they take', pol: [{ n: 'Only yours', x: .2, m: .55 }, { n: 'Both', x: .12, m: 1 }, { n: 'Mostly others', x: .04, m: 1.25 }], fx: x => `Building work costs ${Math.round(x * 100)}% less` },
  site: { n: 'Roomfinder', d: 'The travel site everyone checks first.', c: 12e6, b: 1.2, ask: 'What travelers see first', pol: [{ n: 'Best match', x: .02, m: 1 }, { n: 'Your hotels', x: .07, m: .9, risk: .012 }], fx: x => `${Math.round(x * 100)}% more guests look at your hotels` } };
const REINVEST = [{ n: 'Pay it all out', k: 0 }, { n: 'Half', k: .5 }, { n: 'Grow', k: 1 }], EARN = .09, RESALE = .92, BIGGEST = 2.5, CAUGHT = .02, HOLD = 13; // weeks the builders stick to what you told them, or you could switch for the length of one bill
const firmOf = (s, k) => s.firms && Object.hasOwn(s.firms.own, k) ? s.firms.own[k] : null, firmsOwned = s => Object.keys(OUTFIT).filter(k => firmOf(s, k));
const firmAt = (s, k, size = 1) => Math.round(OUTFIT[k].c * size * (1 + (econ(s) - 1) * OUTFIT[k].b) / 1e4) * 1e4;
const firmPrice = (s, k) => firmAt(s, k), firmSale = (s, k) => Math.round(firmAt(s, k, firmOf(s, k).size) * RESALE), firmValue = s => firmsOwned(s).reduce((a, k) => a + firmSale(s, k), 0);
const firmEarn = (s, k, pol) => { const f = firmOf(s, k) || { size: 1, pol: 1 }, p = OUTFIT[k].pol[pol ?? f.pol]; return Math.round(firmAt(s, k, f.size) * EARN * p.m / 52); };
// what it does for your hotels right now, as a share. City 0 to 2 matters only for the coaches
const firmX = (s, k) => { const f = firmOf(s, k); return f ? OUTFIT[k].pol[f.pol].x : 0; };
const firmPull = (s, c) => { const t = firmOf(s, 'tours'); return (t && OUTFIT.tours.pol[t.pol].c === c ? OUTFIT.tours.pol[t.pol].x : 0) + firmX(s, 'site'); };
const newFirm = (s, k, pol) => ({ w: s.week, paid: 0, size: 1, pol: pol !== undefined ? pol : k === 'tours' ? s.cities.map(c => [c, firmGain(s, k, c)]).sort((a, b) => b[1] - a[1])[0][0] : k === 'site' ? 0 : 1, keep: 0 });
// what it is worth to your hotels in an average week. The builder is judged on the work you paid for in the last year
function firmGain(s, k, pol) {
  if (k === 'build') { const f = firmOf(s, k), qs = [...s.bk.q.slice(-4), s.bk.cur], n = Math.max(13, s.week - qs[0].w); return Math.round(-qs.reduce((a, b) => a + b.work - (b.far || 0), 0) / n / (1 - firmX(s, k)) * OUTFIT.build.pol[pol ?? (f ? f.pol : 1)].x); }
  const own = s.firms.own, was = own[k], hs = mine(s).filter(h => !shut(h)), at = () => yearly(s, () => hs.reduce((a, h) => a + profitAt(s, h, h.rate), 0));
  own[k] = { ...(was || newFirm(s, k, pol)) }; if (pol !== undefined) own[k].pol = pol; const w = at(); delete own[k]; const wo = at(); if (was) own[k] = was; return Math.round(w - wo);
}
// fin: a term loan for part of the price, see finPlan. The hotels you own back it, never the company you buy
function buyFirm(s, k, fin) { if (!Object.hasOwn(OUTFIT, k) || firmOf(s, k)) return false; const p = firmPrice(s, k), l = finPlan(s, p, fin); if (s.co.you.cash < l.cash || !buyOk(s, p) || !finTake(s, l)) return false; s.co.you.cash -= p; book(s, 'biz', -p); s.firms.own[k] = { ...newFirm(s, k), paid: p }; say(s, `You bought ${OUTFIT[k].n} for ${usd(p)}.`, 'good'); return true; }
function sellFirm(s, k) { if (!firmOf(s, k)) return false; const p = firmSale(s, k); s.co.you.cash += p; book(s, 'biz', p); delete s.firms.own[k]; say(s, `You sold ${OUTFIT[k].n} for ${usd(p)}.`); return true; }
const firmHeld = (s, k) => { const f = firmOf(s, k); return k === 'build' && f && f.set ? Math.max(0, f.set + HOLD - s.week) : 0; }; // weeks until their choice can change again
function setFirm(s, k, what, i) { const f = firmOf(s, k); if (!f) return false; if (what === 'pol' && i === f.pol) return true; if (what === 'pol' && firmHeld(s, k)) return false; if (what === 'pol' && OUTFIT[k].pol[i] && (k !== 'tours' || s.cities.includes(i))) { f.pol = i; if (k === 'build') f.set = s.week; } else if (what === 'keep' && REINVEST[i]) f.keep = i; else return false; return true; }
// profit goes to company cash, or back into the company to make it bigger. Each step up costs more than the last
function firmsPay(s) {
  let got = 0; for (const k of firmsOwned(s)) { const f = firmOf(s, k), e = firmEarn(s, k), put = f.size < BIGGEST ? e * REINVEST[f.keep].k : 0; f.size = Math.min(BIGGEST, f.size + Math.max(0, put) / firmAt(s, k) * 1.3 / f.size); got += e - put; }
  got = Math.round(got); s.firms.got = got; if (got) { s.co.you.cash += got; book(s, 'firm', got); } Object.assign(s.led, { firm: got, net: s.led.net + got }); s.qtr.net += got;
}
function firmsWeek(s) { const f = firmOf(s, 'site'); if (f && OUTFIT.site.pol[f.pol].risk && rnd(s.firms) < OUTFIT.site.pol[f.pol].risk) { const x = Math.round(firmAt(s, 'site', f.size) * CAUGHT); f.pol = 0; pay(s, x); say(s, `Travelers noticed Roomfinder putting your hotels first. The fine is ${usd(x)}, and it shows the best match again.`, 'bad'); } }
function firmsStart(s) {
  const o = s.firms && typeof s.firms === 'object' ? s.firms : {}, num = (x, lo, hi) => Number.isFinite(x) && x >= lo && x <= hi, own = {};
  if (o.own && typeof o.own === 'object') for (const k in OUTFIT) { const f = Object.hasOwn(o.own, k) && o.own[k]; if (f && typeof f === 'object') { const n = { ...newFirm(s, k), ...f }; if (!num(n.size, 1, BIGGEST)) n.size = 1; if (!num(n.paid, 0, 1e10)) n.paid = 0; if (!num(n.w, 0, s.week)) n.w = s.week; if (!OUTFIT[k].pol[n.pol]) n.pol = 0; if (!REINVEST[n.keep]) n.keep = 0; if (!num(n.set, 1, s.week)) delete n.set; own[k] = n; } }
  s.firms = { seed: Number.isInteger(o.seed) ? o.seed : s.seed ^ 0x2d7f19, own, got: num(o.got, -1e9, 1e9) ? o.got : 0 };
}
// ---------- a goal, added at the end because saves store goals by position ----------
GO.push({ t: 'Buy a company that is not a hotel', h: 'The property office sells them, under Companies. Once the investment house is open, look there, under Buyouts.', r: 0, go: 'firms', p: s => firmsOwned(s).length ? 1 : 0 });
ORDER.splice(ORDER.indexOf(13), 0, GO.length - 1);
