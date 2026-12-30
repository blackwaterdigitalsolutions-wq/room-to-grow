// Room to Grow: destinations (#214, #463). How they are built, what they earn, and what can go wrong. Rules only, no drawing. The places themselves are in dest-list.js and the lists after it.
// Once the company is worth DESTAT you can build one, in three stages. Each stage has a choice, and you pay for it when it starts. A dear one takes longer.
// A bigger company can have more of them under way at once. Between stages one waits for free, and any time you can sell it as it stands. Once open it earns every week, and once a year it can have bad luck.
// Nothing here rolls the dice until you own one that is open, so a game that leaves them alone plays out exactly as it always did.
// s.dest = { v: 2, on: 1 once you may build, p: { ski: { st: stages finished, 0 to 3, w: weeks left on the stage under way, pick: the choice for each stage paid for, paid: what you have put in, in: earned so far, dry: weeks left of a poor season, fix: a repair bill it is shut for, mend: weeks of repairs left } } }
const DESTAT = 10e6, DESTCREWS = [0, 50e6, 250e6], DESTFIT = [.85, .3], DESTMARK = .05, DESTMULT = 10, DESTTOP = 1.1, DESTKEEP = .7, DESTHALF = .5; // DESTCREWS: what the company must be worth for one, two and three at once
const DESTPART = [.3, .42, .28], DESTTIME = [[30e6, [17, 17, 18]], [120e6, [34, 35, 35]], [Infinity, [52, 52, 52]]]; // weeks for each stage, by price: a year, two or three
const DESTKEYS = Object.keys(DEST).sort((a, b) => DEST[a].cost - DEST[b].cost);
for (const D_ of Object.values(DEST)) {
  if (!D_.have) { D_.need = 3; D_.fit = `3 hotels in ${CITY[D_.city].n}`; D_.have = s => destHotels(s).filter(h => cityOf(h) === D_.city).length; }
  const raw = Array.from({ length: 52 }, (_, w) => D_.season ? D_.season(w) : 1), all = raw.reduce((a, b) => a + b); D_.curve = raw.map(v => v * 52 / all); D_.time = DESTTIME.find(t => D_.cost <= t[0])[1]; D_.rate = D_.year / D_.cost; // a share, so income follows the price
}
const destAt = (s, k) => s.dest && Object.hasOwn(s.dest.p, k) ? s.dest.p[k] : null, destOpen = (s, k) => { const x = destAt(s, k); return !!x && x.st > 2; };
const destShut = x => x.fix > 0 || x.mend > 0;
const destSites = s => DESTKEYS.filter(k => { const x = destAt(s, k); return x && x.st < 3; }), destCrewAt = n => DESTCREWS[n] * priceNow, destCrews = s => Math.max(1, DESTCREWS.filter((v, i) => worth(s) >= destCrewAt(i)).length); // the ones still being built, and how many you may have at once
const destYears = k => DESTTIME.findIndex(t => t[1] === DEST[k].time) + 1;
const destSum = (k, pick, f, start = 1) => pick.reduce((a, i, j) => a * (DEST[k].stages[j].o[i][f] ?? 1), start);
const destCost = (k, i, o) => Math.round(DEST[k].cost * DESTPART[i] * DEST[k].stages[i].o[o].c / 5e4) * 5e4;
const destRisk = (k, pick) => DEST[k].p * destSum(k, pick, 'r');
// how well it fills, by the hotels that send it guests
const destHave = (s, k) => DEST[k].have(s), destFit = (s, k) => DESTFIT[0] + DESTFIT[1] * Math.min(1, destHave(s, k) / DEST[k].need) + (DEST[k].mark && markOpen(s, DEST[k].city) ? DESTMARK : 0);
// how a year is spread over its weeks. It always adds up to one year
const destSeason = (k, pick, week) => { const off = Math.min(1, pick.reduce((a, i, j) => a + (DEST[k].stages[j].o[i].off || 0), 0)); return off + (1 - off) * DEST[k].curve[week % 52]; };
// what one piece of bad luck takes: a share of the year's income, and a bill
const destHit = (k, pick) => { const D_ = DEST[k]; return D_.dry ? D_.loss * Array.from({ length: D_.dry }, (_, i) => destSeason(k, pick, D_.at + 1 + i)).reduce((a, b) => a + b) / 52 : D_.weeks / 52; };
// the plainest plan, and what it must earn before bad luck to come out at the income on the list
const destFull = pick => [0, 1, 2].map(i => pick[i] || 0), destPlain = k => DEST[k].stages.map(g => g.o.findIndex(o => o.c === 1 && o.e === 1));
for (const k of DESTKEYS) { const p = destPlain(k), D_ = DEST[k], r = destRisk(k, p); D_.gross = (D_.rate + r * (D_.bill || 0)) / (1 - r * destHit(k, p)); }
const destGross = (s, k, pick) => DEST[k].cost * DEST[k].gross * destFit(s, k) * destSum(k, pick, 'e');
// a normal year, bad luck included. A stage not chosen yet counts as the first choice
const destYear = (s, k, pick) => { const p = destFull(pick), g = destGross(s, k, p); return Math.round(g - destRisk(k, p) * (g * destHit(k, p) + destBill(k))); };
const destWeekly = (s, k) => { const x = destAt(s, k); return !x || x.st < 3 || destShut(x) ? 0 : Math.round(destGross(s, k, x.pick) / 52 * destSeason(k, x.pick, s.week) * Math.max(.2, 1 + (econ(s) - 1) * DEST[k].sw * destSum(k, x.pick, 'sw')) * (x.dry ? 1 - DEST[k].loss : 1)); };
// what a buyer pays today: a share of the money in it until it opens. After that, years of its profit, but not much more than building the same thing would cost
const destPlan = (k, pick) => pick.reduce((a, o, i) => a + destCost(k, i, o), 0);
const destHeld = (s, k) => { const x = destAt(s, k); if (!x) return 0; if (x.st > 2) return Math.max(0, Math.round(Math.min(destYear(s, k, x.pick) * (DEST[k].mult || DESTMULT), destPlan(k, x.pick) * DESTTOP) - x.fix)); const now = x.w ? destCost(k, x.st, x.pick[x.st]) : 0; return Math.round((x.paid - now) * DESTKEEP + now * DESTHALF); };
const destValue = s => s.dest ? DESTKEYS.reduce((a, k) => a + destHeld(s, k), 0) : 0;
const destShutOut = (s, k) => DEST[k].city !== undefined && locked(s, DEST[k].city); // its city comes in a later chapter
// why the next stage cannot start. Empty when it can
function destWhy(s, k, o = 0, fin = null) { const x = destAt(s, k); return !s.dest.on ? 'small' : x && x.st > 2 ? 'open' : x && x.w ? 'busy' : !x && destShutOut(s, k) ? 'city' : !x && destSites(s).length >= destCrews(s) ? 'other' : s.co.you.cash < (fin ? finPlan(s, destCost(k, x ? x.st : 0, o), fin).cash : destCost(k, x ? x.st : 0, o)) ? 'cash' : ''; }
function destStart_(s, k, o, fin = null) {
  if (!Object.hasOwn(DEST, k) || o !== 0 && o !== 1 || destWhy(s, k, o, fin)) return false; const cost = destCost(k, destAt(s,k)?.st || 0, o), q = finPlan(s, cost, fin); if (q.amt && (!buyOk(s, cost) || !finTake(s, q))) return false; const x = destAt(s, k) || (s.dest.p[k] = { st: 0, w: 0, pick: [], paid: 0, in: 0, dry: 0, fix: 0, mend: 0 }), c = destCost(k, x.st, o);
  s.co.you.cash -= c; bookFar(s, -c); x.paid += c; x.pick[x.st] = o; x.w = DEST[k].time[x.st]; say(s, x.st ? `The builders are back at ${DEST[k].n}.` : `Work has started on ${DEST[k].n}, your own ${DEST[k].kind.toLowerCase()}.`, 'good'); return true;
}
function destSell(s, k) { const x = destAt(s, k); if (!x) return false; const v = destHeld(s, k); s.co.you.cash += v; bookFar(s, v); delete s.dest.p[k]; say(s, `You sold ${DEST[k].n} for ${usd(v)}.`); return true; }
const destBill = k => Math.round(DEST[k].cost * (DEST[k].bill || 0));
function destMend(s, k) { const x = destAt(s, k); if (!x || !x.fix || s.co.you.cash < x.fix) return false; s.co.you.cash -= x.fix; x.fix = 0; x.mend = DEST[k].weeks; return true; }
const destBoss = s => { const e = s.hq && s.hq.exec, x = e && (e.cdo || e.coo); return x && x.on.dest ? x : null; }, destRuns = s => !!destBoss(s); // the destinations chief looks after them, or the operating officer while that seat is empty
function destsWeek(s) {
  if (!s.dest.on && worth(s) >= DESTAT) { s.dest.on = 1; say(s, 'Your company is big enough to build a destination: somewhere people travel to for its own sake.', 'good'); }
  let got = 0; for (const k of DESTKEYS) {
    const x = destAt(s, k), P_ = DEST[k]; if (!x) continue;
    if (x.st < 3) { if (x.w && !--x.w) { x.st++; if (x.st > 2) { const q = s.hq && s.hq.exec.coo; if (q && q.on.dest === undefined) q.on.dest = 1; say(s, `${P_.n} is open. The first guests are here.`, 'good'); } else say(s, `${P_.n}: "${P_.stages[x.st - 1].n}" is done. What comes next is up to you.`, 'good'); } continue; }
    const v = destWeekly(s, k); got += v; x.in += v; if (x.dry) x.dry--;
    if (x.mend && !--x.mend) say(s, `${P_.n} is open again.`, 'good');
    if (s.week % 52 === P_.at && !destShut(x) && rnd(s) < destRisk(k, x.pick)) { if (P_.dry) x.dry = P_.dry; else x.fix = destBill(k); say(s, x.fix ? `${P_.news} Repairs cost ${usd(x.fix)}.` : P_.news, 'bad'); }
  }
  if (got) { s.co.you.cash += got; book(s, 'firm', got); s.qtr.net += got; } s.led.dest = got; s.led.net += got;
}
// old saves have none of this. Anything that does not add up is dropped. Before v: 2 the three places cost a twentieth of today's price, so those are handed back for what was paid
function destsStart(s) {
  const was = s.dest && typeof s.dest === 'object' && s.dest.p && typeof s.dest.p === 'object' ? s.dest : { p: {}, v: 2 }, out = {}, num = (v, most = 1e12) => Number.isFinite(v) && v > 0 ? Math.min(most, Math.round(v)) : 0; let site = 0;
  if (was.v !== 2) { let back = 0; for (const k of ['ski', 'isle', 'ship']) back += num(Object.hasOwn(was.p, k) && was.p[k] && was.p[k].paid, 60e6); if (back) s.co.you.cash += back; }
  else for (const k of DESTKEYS) {
    const m = Object.hasOwn(was.p, k) && was.p[k], P_ = DEST[k]; if (!m || typeof m !== 'object' || !Array.isArray(m.pick)) continue; const st = Number.isInteger(m.st) && m.st >= 0 && m.st <= 3 ? m.st : 0, w = st < 3 ? num(m.w, P_.time[st]) : 0, n = st + (w ? 1 : 0); if (!n || st < 3 && site++ >= DESTCREWS.length) continue;
    const pick = Array.from({ length: n }, (_, i) => m.pick[i] === 1 ? 1 : 0), open = st > 2, fix = open && P_.bill ? num(m.fix, destBill(k) * 20) : 0;
    out[k] = { st, w, pick, paid: num(m.paid, destPlan(k, pick) * 20), in: num(m.in), dry: open && P_.dry ? num(m.dry, P_.dry) : 0, fix, mend: open && !fix && P_.weeks ? num(m.mend, P_.weeks) : 0 };
  }
  s.dest = { v: 2, on: was.on || Object.keys(out).length ? 1 : 0, p: out };
}
// the operating officer pays for repairs, inside their limit, until there is a destinations chief. See duties.js and chiefs.js
DUTY.coo.dest = ['Destinations', 'Covers the repairs while you have no destinations chief.']; EXEC.coo.jobs.dest = DUTY.coo.dest;
DO.coo.dest = (s, x) => { if (!s.hq.exec.cdo) destFix(s, x); };
// what the screens show
function destView(s, k) {
  const P_ = DEST[k], x = destAt(s, k), pick = x ? x.pick : [], st = x ? x.st : 0, at = destSites(s), have = destHave(s, k);
  return { k, n: P_.n, kind: P_.kind, d: P_.d, own: !!x, st, w: x ? x.w : 0, pick, open: st > 2, why: destWhy(s, k), at: at.filter(q => q !== k).map(q => DEST[q].n), crews: destCrews(s), city: P_.city, years: destYears(k), h: P_.h, dryLuck: !!P_.dry, marked: P_.mark ? markOpen(s, P_.city) ? 2 : 1 : 0, bill: destBill(k), held: destHeld(s, k), paid: x ? x.paid : 0, took: x ? x.in : 0, week: destWeekly(s, k), year: destYear(s, k, pick), dry: x ? x.dry : 0, fix: x ? x.fix : 0, mend: x ? x.mend : 0,
    from: [0, 1, 2].reduce((a, i) => a + Math.min(destCost(k, i, 0), destCost(k, i, 1)), 0), fit: P_.fit, have: Math.min(have, P_.need), need: P_.need, fitUp: Math.round(DESTFIT[1] * Math.min(1, have / P_.need) / DESTFIT[0] * 100), fitMax: Math.round(DESTFIT[1] / DESTFIT[0] * 100), bad: P_.bad, badD: P_.badD, odds: Math.round(destRisk(k, destFull(pick)) * 100), runs: destRuns(s), by: (destBoss(s) || {}).name || '',
    stages: P_.stages.map((g, i) => ({ n: g.n, done: i < st, on: i === st && !!x && x.w > 0, next: i === st && !(x && x.w), pick: pick[i] === undefined ? '' : g.o[pick[i]].n, o: g.o.map((o, j) => { const p = [...pick.slice(0, i), j]; return { n: o.n, d: o.d, cost: destCost(k, i, j), wks: P_.time[i], year: destYear(s, k, p), odds: Math.round(destRisk(k, destFull(p)) * 100) }; }) })) };
}
