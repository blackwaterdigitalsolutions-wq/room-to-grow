// node test/tools/rentals.mjs [games]   What rental buildings pay, and who should own them (#459, #466). Numbers in docs/BALANCE.md.
// Each building is bought at its value and kept by somebody sensible: insured at the middle step, repaired below 72, the rent set by how full it is. The economy, the tenants and the bad luck are the game's own. Nothing else runs, so a thousand games take a minute
import { game as G } from '../load.mjs'; import { ready } from './ready.mjs';
const YEARS = [10, 20], KINDS = Object.keys(G.PLOT);
export const irr = flows => { let lo = -.9, hi = 1; const at = r => flows.reduce((a, x, i) => a + x / Math.pow(1 + r, i), 0); for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (at(m) > 0) lo = m; else hi = m; } return lo; };
const world = (seed, cities = [0]) => { const s = ready({ seed, week: 208, hotels: 3, cash: 1e12, openCities: cities }); s.fund.own = []; s.fund.list = []; s.me.cash = 1e12; s.me.things = {}; s.me.pay = 0; return s; };
const put = (s, k, n) => { const c = [0, 1, 2][s.seed % 3 | 0] || 0, out = []; for (let i = 0; i < n; i++) { const b = { id: 5e5 + i, k, d: c * 3 + i % 3, v: G.PLOT[k].c, w: s.week, pl: G.priceLevel(), x: 1, ask: 1, u: Array(G.PLOT[k].u).fill(null), c: 85 }; b.u = b.u.map(() => Math.random() < 0 ? null : { r: G.unitRent(s, b), until: s.week + 26 + (i * 37 + 53) % 104 }); out.push(b); } return out; };
// the company: company tax on what is left, no loan of its own
export function company(seed, k, years, n = 1, cover = 2) {
  const s = world(seed); s.fund.own = put(s, k, n); s.cov.on.let = cover; const cost = s.fund.own.reduce((a, b) => a + G.plotVal(s, b), 0), flows = [-cost]; let y = 0;
  for (let w = 0; w < years * 52; w++) { const c0 = s.co.you.cash; s.week++; G.economy(s); G.pricesWeek(s); s.ev = null; s.feed = []; s.fresh = []; s.co.you.cash += G.rentNet(s) - G.premium(s, 'let'); G.fundWeek(s); s.fund.list = []; for (const b of s.fund.own) { b.ask = G.askFor(s, b); if (b.c < 72) G.fixPlot(s, b.id); } y += s.co.you.cash - c0; if (s.week % 52 === 0) { flows.push(y - Math.max(0, y) * G.TAX_RATE); y = 0; } }
  flows[flows.length - 1] += s.fund.own.reduce((a, b) => a + G.plotVal(s, b) * G.CUT, 0); return { flows, r: irr(flows) };
}
// you: 30% on what is left, up to 60% borrowed
export function own(seed, k, years, part = 0, n = 1, cover = 2, man = 1) {
  const s = world(seed), bs = put(s, k, n); let spent = 0; for (const b of bs) { s.fund.list = [b]; const p = G.myPlan(s, b, part); spent += p.cash; if (!G.buyMine(s, b.id, part)) throw Error('not bought'); } s.fund.list = []; G.setMyCover(s, cover); G.setMan(s, man); const flows = [-spent]; let y = 0;
  for (let w = 0; w < years * 52; w++) { const c0 = s.me.cash; s.week++; G.economy(s); G.pricesWeek(s); s.ev = null; s.feed = []; s.fresh = []; G.letsWeek(s); if (!man) for (const b of s.me.lets.own) { b.ask = G.askFor(s, b); if (b.c < 72) G.fixPlot(s, b.id); } y += s.me.cash - c0; if (s.week % 52 === 0) { flows.push(y); y = 0; } }
  const c0 = s.me.cash; for (const b of [...s.me.lets.own]) G.sellMine(s, b.id); flows[flows.length - 1] += s.me.cash - c0; return { flows, r: irr(flows) };
}
// ---------- who should own them ----------
// The same money, spent the same way: every quarter whoever it is buys the best building on the list that it can pay for, and keeps a year of loan payments in cash. Offices in five cities. It only buys what leaves 5.5% of the price after upkeep. The rest is put back into more buildings
const pick = (s, may) => s.fund.list.filter(b => b.c >= 55 && b.x <= 1.06 && G.plotAdds(s, b) * 52 >= G.plotPrice(s, b) * .055 && may(b)).sort((a, b) => G.plotAdds(s, b) / G.plotPrice(s, b) - G.plotAdds(s, a) / G.plotPrice(s, a))[0];
export function route(seed, who, start, years = 20, part = .6, at = {}) {
  const s = world(seed, [0, 1, 2, 3, 4]); s.co.you.cash = who === 'co' ? start : 0; s.me.cash = who === 'co' ? 0 : start; s.cov.on.let = 2; G.setMyCover(s, 2); G.setMan(s, 1); let year = 0, lost = 0; const out = {};
  for (let w = 0; w < years * 52; w++) {
    s.week++; G.economy(s); G.pricesWeek(s); s.ev = null; s.feed = []; s.fresh = [];
    if (who === 'co') { const c0 = s.co.you.cash; s.co.you.cash += G.rentNet(s) - G.premium(s, 'let'); G.fundWeek(s); for (const b of s.fund.own) { b.ask = G.askFor(s, b); if (b.c < 72) G.fixPlot(s, b.id); } year += s.co.you.cash - c0; if (s.week % 13 === 0) { s.co.you.cash -= Math.max(0, year) * G.TAX_RATE; year = 0; } }
    else { const n = s.me.lets.own.length; s.me.cash += Math.max(0, s.me.cash) * (s.base - .025) / 52 * .7; if (!s.fund.list.length || s.week % 13 === 0) G.newPlots(s); G.letsWeek(s); G.letsShort(s); lost += Math.max(0, n - s.me.lets.own.length); }
    if (s.week % 13 === 1) for (let i = 0; i < 3; i++) {
      if (who === 'co') { const b = pick(s, b => G.plotPrice(s, b) <= s.co.you.cash * .98); if (!b || !G.buyPlot(s, b.id)) break; }
      else { const keep = s.me.lets.own.reduce((a, b) => a + (b.loan ? b.loan.pay * 52 : 0), 0), p = G.barred(s) ? 0 : part, b = pick(s, b => { const q = G.myPlan(s, b, p); return q.cash + q.pay * 52 + keep <= s.me.cash; }); if (!b || !G.buyMine(s, b.id, p)) break; }
    }
    if ((w + 1) % 520 === 0) { const y = (w + 1) / 52, paper = who === 'co' ? s.co.you.cash + s.fund.own.reduce((a, b) => a + G.plotVal(s, b) * G.CUT, 0) : s.me.cash + G.letsWorth(s); out[y] = { paper, hand: who === 'co' ? paper * .85 : s.me.cash + s.me.lets.own.reduce((a, b) => a + G.mySale(s, b).get, 0), lost, n: who === 'co' ? s.fund.own.length : s.me.lets.own.length }; }
  }
  return out;
}
const mean = a => a.reduce((x, y) => x + y, 0) / a.length, pc = x => (x * 100).toFixed(1).padStart(5) + '%', low = a => [...a].sort((x, y) => x - y)[a.length * .1 | 0];
if (process.argv[1] && process.argv[1].endsWith('rentals.mjs')) {
  const N = +process.argv[2] || 60, only = process.argv[3], seeds = [...Array(N).keys()].map(i => i * 7 + 1);
  if (only !== 'who') for (const y of YEARS) {
    console.log(`\n${y} years, a year on your money, after tax and after selling. Mean of ${N} games (one in ten does worse than the number after it)`); console.log('kind     | company      | you, cash    | you, 60% loan | company, 4 of a kind in one city');
    for (const k of KINDS) { const f = g => { const a = seeds.map(q => g(q).r); return `${pc(mean(a))} (${pc(low(a)).trim()})`; }; console.log(`${k.padEnd(8)} | ${f(q => company(q, k, y))} | ${f(q => own(q, k, y))} | ${f(q => own(q, k, y, .6))} | ${f(q => company(q, k, y, 4))}`); }
  }
  if (only !== 'kinds') for (const start of [3e6, 5e7]) {
    console.log(`\n$${start / 1e6}M to spend on rentals, everything put back into more of them. Times your money, mean of ${N} games (one in ten below)`); console.log('                                                    | 10 years, on paper | 10 years, in your pocket | 20 years, on paper | 20 years, in your pocket | lost to the bank');
    for (const [n, who, x, part] of [['Company money, the company buys', 'co', 1], ['Company money, paid out to you first, you buy cash', 'me', .85, 0], ['Company money, paid out to you first, 60% loans', 'me', .85, .6], ['Your own money, you buy cash', 'me', 1, 0], ['Your own money, 30% loans', 'me', 1, .3], ['Your own money, 60% loans', 'me', 1, .6]]) {
      const a = seeds.map(q => route(q, who, start * x, 20, part)), f = (y, k) => `${(mean(a.map(r => r[y][k])) / start).toFixed(2)} (${(low(a.map(r => r[y][k])) / start).toFixed(2)})`; console.log(`${n.padEnd(51)} | ${f(10, 'paper').padEnd(18)} | ${f(10, 'hand').padEnd(24)} | ${f(20, 'paper').padEnd(18)} | ${f(20, 'hand').padEnd(24)} | ${mean(a.map(r => r[20].lost)).toFixed(2)}`); }
  }
}
