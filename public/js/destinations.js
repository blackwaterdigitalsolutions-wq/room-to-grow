// Room to Grow: destination projects (#214), the ski lodge, the private island and the cruise ship. Rules only, no drawing.
// Once the company is worth DESTAT you can build one far from any city, in three stages of a year each. Each stage has a choice, and you pay for it when it starts.
// Only one is under way at a time. Between stages it waits for free, and any time you can sell it as it stands. Once open it earns every week, and once a year it can have bad luck.
// Nothing here rolls the dice until you own one that is open, so a game that leaves them alone plays out exactly as it always did.
// s.dest = { on: 1 once you may build, p: { ski: { st: stages finished, 0 to 3, w: weeks left on the stage under way, pick: the choice for each stage paid for, paid: what you have put in, in: earned so far, dry: weeks left of a poor winter, fix: a repair bill it is shut for, mend: weeks of repairs left } } }
const DESTAT = 25e6, DESTWK = 52, DESTYIELD = .135, DESTFIT = [.85, .3], DESTMULT = 7.5, DESTKEEP = .7, DESTHALF = .5, DRYLOSS = .5, DRYWK = 24;
const DESTPART = [.3, .42, .28];
// c: what the choice does to the price of its stage, e: to what it earns, r: to the odds of bad luck, off: how much of the season is evened out, sw: how hard the economy moves it
const DEST = {
  ski: { n: 'Snowline', kind: 'Ski lodge', cost: 12e6, d: 'A mountain two hours past the last town. Most of the money comes in winter.', fit: '10 hotels of any size', need: 10, bad: 'A winter with little snow', badD: 'It earns about half as much that season.', p: .3, at: 47, sw: 1, stages: [
    { n: 'The runs', o: [{ n: 'Gentle runs', d: 'Wide and easy. Families learn here and come back.', c: 1, e: 1 }, { n: 'Steep runs', d: 'Down from the very top. Skiers pay more, and thin snow hurts more often.', c: 1.2, e: 1.08, r: 1.25 }] },
    { n: 'The lodge', o: [{ n: 'One grand lodge', d: 'A fire in the hall and one big sign.', c: 1.25, e: 1.12 }, { n: 'A village of cabins', d: 'Cheaper to build, and people come in summer too.', c: 1, e: 1, off: .3 }] },
    { n: 'The finishing touch', o: [{ n: 'Snow machines', d: 'A poor winter hurts half as often.', c: 1, e: 1, r: .5 }, { n: 'Hot pools', d: 'Something to do without skis, all year.', c: 1.15, e: 1.1, off: .2 }] }] },
  isle: { n: 'Palm Hollow', kind: 'Private island', cost: 20e6, d: 'White sand and an old volcano. A few rich guests, all year round.', fit: '4 grand hotels', need: 4, bad: 'A storm', badD: 'It shuts until the damage is repaired.', p: .22, at: 34, sw: .5, weeks: 8, bill: .04, stages: [
    { n: 'The way in', o: [{ n: 'A yacht harbor', d: 'Guests sail in, and some of them stay for weeks.', c: 1, e: 1 }, { n: 'A seaplane dock', d: 'An hour from the city, so short trips pay too.', c: 1.2, e: 1.07 }] },
    { n: 'The rooms', o: [{ n: 'Villas over the water', d: 'The dearest beds you will ever sell. Storms find them more often.', c: 1.3, e: 1.14, r: 1.2 }, { n: 'Beach houses', d: 'Simple, close to the sand and cheaper to build.', c: 1, e: 1 }] },
    { n: 'The finishing touch', o: [{ n: 'A sea wall', d: 'Storms do harm half as often.', c: 1, e: 1, r: .5 }, { n: 'A reef and a spa', d: 'A reason to come, and a reason to stay longer.', c: 1.15, e: 1.08 }] }] },
  ship: { n: 'Morning Tide', kind: 'Cruise ship', cost: 34e6, d: 'A hotel that moves. Full in good times, and the first thing people cut in bad ones.', fit: 'hotels in 4 port cities', need: 4, bad: 'Engine trouble', badD: 'It stays in the yard until it is fixed.', p: .25, at: 10, sw: 2.2, weeks: 6, bill: .03, stages: [
    { n: 'The hull', o: [{ n: 'A grand liner', d: 'Big enough to see from the hills. The economy moves it more.', c: 1.2, e: 1.08, sw: 1.25 }, { n: 'A smaller ship', d: 'Easier to fill when times are bad.', c: 1, e: 1, sw: .7 }] },
    { n: 'The cabins', o: [{ n: 'Balcony suites', d: 'Everybody wants a door to the sea.', c: 1.2, e: 1.1 }, { n: 'More cabins', d: 'Small and plenty of them, for less.', c: 1, e: 1 }] },
    { n: 'The finishing touch', o: [{ n: 'Pools and a slide', d: 'The part that goes on the posters.', c: 1.1, e: 1.07 }, { n: 'An engine workshop', d: 'Trouble at sea happens half as often.', c: 1, e: 1, r: .5 }] }] } };
const DESTKEYS = Object.keys(DEST), PORTS = [0, 4, 8, 10, 12, 13]; // Port Avalon, Fort Calder, Frosthaven, Santa Brisa, Silver Bay, Coral Key
const destAt = (s, k) => s.dest && Object.hasOwn(s.dest.p, k) ? s.dest.p[k] : null, destOpen = (s, k) => { const x = destAt(s, k); return !!x && x.st > 2; };
const destShut = x => x.fix > 0 || x.mend > 0;
const destSite = s => DESTKEYS.find(k => { const x = destAt(s, k); return x && x.st < 3; }); // the one still being built, if any
const destSum = (k, pick, f, start = 1) => pick.reduce((a, i, j) => a * (DEST[k].stages[j].o[i][f] ?? 1), start);
const destCost = (k, i, o) => Math.round(DEST[k].cost * DESTPART[i] * DEST[k].stages[i].o[o].c / 5e4) * 5e4;
const destRisk = (k, pick) => DEST[k].p * destSum(k, pick, 'r');
// the hotels that send it guests: any for the mountain, grand ones for the island, and port cities for the ship
const destHave = (s, k) => { const hs = mine(s).filter(h => !(h.work && h.work.k === 'build')); return k === 'ski' ? hs.length : k === 'isle' ? hs.filter(h => h.t > 2).length : new Set(hs.map(cityOf).filter(c => PORTS.includes(c))).size; };
const destFit = (s, k) => DESTFIT[0] + DESTFIT[1] * Math.min(1, destHave(s, k) / DEST[k].need);
// how a year is spread over its weeks. It always adds up to one year
const skiRaw = w => .2 + 2.6 * Math.max(0, Math.cos((w - 3) / 52 * 2 * Math.PI)) ** 1.5, SKIAVG = Array.from({ length: 52 }, (_, w) => skiRaw(w)).reduce((a, b) => a + b) / 52;
const destSeason = (k, pick, week) => { if (k !== 'ski') return 1; const off = pick.reduce((a, i, j) => a + (DEST.ski.stages[j].o[i].off || 0), 0); return off + (1 - off) * skiRaw(week % 52) / SKIAVG; };
// a normal year before bad luck, then after it. A plan not chosen yet counts as the first choice
const destFull = pick => [0, 1, 2].map(i => pick[i] || 0);
const destGross = (s, k, pick) => DEST[k].cost * DESTYIELD * destFit(s, k) * destSum(k, pick, 'e');
const destYear = (s, k, pick) => { const p = destFull(pick), D_ = DEST[k], g = destGross(s, k, p), hit = k === 'ski' ? g * DRYLOSS * [...Array(DRYWK).keys()].reduce((a, i) => a + destSeason(k, p, D_.at + 1 + i), 0) / 52 : g * D_.weeks / 52 + D_.cost * D_.bill; return Math.round(g - destRisk(k, p) * hit); };
const destWeekly = (s, k) => { const x = destAt(s, k); return !x || x.st < 3 || destShut(x) ? 0 : Math.round(destGross(s, k, x.pick) / 52 * destSeason(k, x.pick, s.week) * Math.max(.2, 1 + (econ(s) - 1) * DEST[k].sw * destSum(k, x.pick, 'sw')) * (x.dry ? 1 - DRYLOSS : 1)); };
// what a buyer pays today: a share of the money in it until it opens, and years of its profit after that
const destHeld = (s, k) => { const x = destAt(s, k); if (!x) return 0; if (x.st > 2) return Math.max(0, Math.round(destYear(s, k, x.pick) * DESTMULT - x.fix)); const now = x.w ? destCost(k, x.st, x.pick[x.st]) : 0; return Math.round((x.paid - now) * DESTKEEP + now * DESTHALF); };
const destValue = s => s.dest ? DESTKEYS.reduce((a, k) => a + destHeld(s, k), 0) : 0;
// why the next stage cannot start. Empty when it can
function destWhy(s, k, o = 0) { const x = destAt(s, k), at = destSite(s); return !s.dest.on ? 'small' : x && x.st > 2 ? 'open' : x && x.w ? 'busy' : at && at !== k ? 'other' : s.co.you.cash < destCost(k, x ? x.st : 0, o) ? 'cash' : ''; }
function destStart_(s, k, o) {
  if (!Object.hasOwn(DEST, k) || o !== 0 && o !== 1 || destWhy(s, k, o)) return false; const x = destAt(s, k) || (s.dest.p[k] = { st: 0, w: 0, pick: [], paid: 0, in: 0, dry: 0, fix: 0, mend: 0 }), c = destCost(k, x.st, o);
  s.co.you.cash -= c; bookFar(s, -c); x.paid += c; x.pick[x.st] = o; x.w = DESTWK; say(s, x.st ? `The builders are back at ${DEST[k].n}.` : `Work has started on ${DEST[k].n}, your own ${DEST[k].kind.toLowerCase()}.`, 'good'); return true;
}
function destSell(s, k) { const x = destAt(s, k); if (!x) return false; const v = destHeld(s, k); s.co.you.cash += v; bookFar(s, v); delete s.dest.p[k]; say(s, `You sold ${DEST[k].n} for ${usd(v)}.`); return true; }
const destBill = k => Math.round(DEST[k].cost * (DEST[k].bill || 0));
function destMend(s, k) { const x = destAt(s, k); if (!x || !x.fix || s.co.you.cash < x.fix) return false; s.co.you.cash -= x.fix; x.fix = 0; x.mend = DEST[k].weeks; return true; }
const destBoss = s => { const e = s.hq && s.hq.exec, x = e && (e.cdo || e.coo); return x && x.on.dest ? x : null; }, destRuns = s => !!destBoss(s); // the destinations chief looks after them, or the operating officer while that seat is empty
function destsWeek(s) {
  if (!s.dest.on && worth(s) >= DESTAT) { s.dest.on = 1; say(s, 'Your company is big enough to build somewhere of its own: a mountain, an island or a ship.', 'good'); }
  let got = 0; for (const k of DESTKEYS) {
    const x = destAt(s, k), P_ = DEST[k]; if (!x) continue;
    if (x.st < 3) { if (x.w && !--x.w) { x.st++; if (x.st > 2) { const q = s.hq && s.hq.exec.coo; if (q && q.on.dest === undefined) q.on.dest = 1; say(s, `${P_.n} is open. The first guests are here.`, 'good'); } else say(s, `${P_.n}: "${P_.stages[x.st - 1].n}" is done. What comes next is up to you.`, 'good'); } continue; }
    const v = destWeekly(s, k); got += v; x.in += v; if (x.dry) x.dry--;
    if (x.mend && !--x.mend) say(s, `${P_.n} is open again.`, 'good');
    if (s.week % 52 === P_.at && !destShut(x) && rnd(s) < destRisk(k, x.pick)) { if (k === 'ski') { x.dry = DRYWK; say(s, `There is hardly any snow at ${P_.n} this winter.`, 'bad'); } else { x.fix = destBill(k); say(s, k === 'isle' ? `A storm hit ${P_.n}. Repairs cost ${usd(x.fix)}.` : `${P_.n} lost an engine at sea. Repairs cost ${usd(x.fix)}.`, 'bad'); } }
  }
  if (got) { s.co.you.cash += got; book(s, 'firm', got); s.qtr.net += got; } s.led.dest = got; s.led.net += got;
}
// old saves have none of this. Anything that does not add up is dropped
function destsStart(s) {
  const was = s.dest && typeof s.dest === 'object' && s.dest.p && typeof s.dest.p === 'object' ? s.dest : { p: {} }, out = {}, num = (v, most = 1e12) => Number.isFinite(v) && v > 0 ? Math.min(most, Math.round(v)) : 0; let site = 0;
  for (const k of DESTKEYS) {
    const m = Object.hasOwn(was.p, k) && was.p[k]; if (!m || typeof m !== 'object' || !Array.isArray(m.pick)) continue; const st = Number.isInteger(m.st) && m.st >= 0 && m.st <= 3 ? m.st : 0, w = st < 3 ? num(m.w, DESTWK) : 0, n = st + (w ? 1 : 0); if (!n || st < 3 && site++) continue;
    const pick = Array.from({ length: n }, (_, i) => m.pick[i] === 1 ? 1 : 0), paid = pick.reduce((a, o, i) => a + destCost(k, i, o), 0), open = st > 2, fix = open && DEST[k].bill && m.fix > 0 ? destBill(k) : 0;
    out[k] = { st, w, pick, paid, in: num(m.in), dry: open && k === 'ski' ? num(m.dry, DRYWK) : 0, fix, mend: open && !fix && DEST[k].weeks ? num(m.mend, DEST[k].weeks) : 0 };
  }
  s.dest = { on: was.on || Object.keys(out).length ? 1 : 0, p: out };
}
// the operating officer pays for repairs, inside their limit, until there is a destinations chief. See duties.js and chiefs.js
DUTY.coo.dest = ['Far places', 'Covers the repairs while you have no destinations chief.']; EXEC.coo.jobs.dest = DUTY.coo.dest;
DO.coo.dest = (s, x) => { if (!s.hq.exec.cdo) destFix(s, x); };
// what the screens show
function destView(s, k) {
  const P_ = DEST[k], x = destAt(s, k), pick = x ? x.pick : [], st = x ? x.st : 0, at = destSite(s), have = destHave(s, k);
  return { k, n: P_.n, kind: P_.kind, d: P_.d, own: !!x, st, w: x ? x.w : 0, pick, open: st > 2, why: destWhy(s, k), at: at && at !== k ? DEST[at].n : '', held: destHeld(s, k), paid: x ? x.paid : 0, took: x ? x.in : 0, week: destWeekly(s, k), year: destYear(s, k, pick), dry: x ? x.dry : 0, fix: x ? x.fix : 0, mend: x ? x.mend : 0,
    from: [0, 1, 2].reduce((a, i) => a + Math.min(destCost(k, i, 0), destCost(k, i, 1)), 0), fit: P_.fit, have: Math.min(have, P_.need), need: P_.need, fitUp: Math.round((destFit(s, k) / DESTFIT[0] - 1) * 100), fitMax: Math.round(DESTFIT[1] / DESTFIT[0] * 100), bad: P_.bad, badD: P_.badD, odds: Math.round(destRisk(k, destFull(pick)) * 100), runs: destRuns(s), by: (destBoss(s) || {}).name || '',
    stages: P_.stages.map((g, i) => ({ n: g.n, done: i < st, on: i === st && !!x && x.w > 0, next: i === st && !(x && x.w), pick: pick[i] === undefined ? '' : g.o[pick[i]].n, o: g.o.map((o, j) => { const p = [...pick.slice(0, i), j]; return { n: o.n, d: o.d, cost: destCost(k, i, j), year: destYear(s, k, p), odds: Math.round(destRisk(k, destFull(p)) * 100) }; }) })) };
}
