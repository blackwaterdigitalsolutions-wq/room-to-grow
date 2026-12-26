// What the farm brings in: left alone, planted by hand with no store, and with a store and a farm manager (docs/BALANCE.md, #279).
// node test/tools/supply-balance.mjs [games]. Bots grow the companies on purpose here, to get a spread of real sizes.
import { game as G } from '../load.mjs'; import { bots } from './bots.mjs';
const N = +process.argv[2] || 24, YEARS = 4, med = a => a.sort((x, y) => x - y)[a.length >> 1] || 0, usd = x => (x < 0 ? '-$' : '$') + Math.abs(Math.round(x)).toLocaleString('en-US');
const copy = s => G.migrate(JSON.parse(JSON.stringify(s)));
const PLAN = {
  'Never opened': () => { }, 'Best crop, no store': s => { const f = s.biz.farm; if (!f.next) f.next = G.bestCrop(s, f, (Math.floor((s.week - 1) % 52 / 13) + 1) % 4); },
  'Store, sells every week': s => { PLAN['Best crop, no store'](s); G.openStore(s); G.sellSpare(s); }, 'Store and manager': s => { G.openStore(s); if (!s.biz.farm.boss) G.setBoss(s); },
};
const sizes = [['Small', 1, 2, 3], ['Medium', 2, 4, 8], ['Large', 3, 12, 99]], out = Object.fromEntries(sizes.map(z => [z[0], Object.fromEntries(Object.keys(PLAN).map(k => [k, { food: [], sold: [], net: [], last: [], share: [] }]))]));
for (let i = 0; i < N; i++) { const s = G.newGame(i * 7919 + 3, 'normal', 'starlite'); let w = 0; for (const [name, lv, lo, hi] of sizes) { // the same company, looked at each time it reaches the next size
  for (; w < 420 && !(G.mine(s).length >= lo && w > 100); w++) { if (s.over === 'bust') break; s.over = null; if (s.ev) G.resolve(s, 0); bots.full(s); G.step(s); }
  const n = G.mine(s).length; if (s.over === 'bust' || n < lo || n > hi) continue;
  for (const k in PLAN) {
    const p = copy(s); p.biz = {}; p.co.you.cash += 1e6; G.startBiz(p, 'farm'); Object.assign(p.biz.farm, { lv, slv: lv, w: 0 }); let food = 0, op = 0, late = 0; const T = YEARS * 52, paid0 = p.biz.farm.paid;
    for (let w = 0; w < T; w++) { p.ev = null; p.over = null; p.hold = 0; if (p.co.you.cash < 5e5) p.co.you.cash = 5e5; const f = p.biz.farm, was = f.sold; PLAN[k](p); G.step(p); const part = f.lv * .25 * (G.storeOn(f) ? f.fed : f.hv), x = G.foodBill(p) * Math.min(.9, part) - (f.boss ? G.bossPay(p, f) : 0) + f.sold - was - (f.crop === 'mix' ? 0 : 1500 * f.lv / 13); food += x; if (w >= T - 52) late += x; op += p.led.op; }
    const r = out[name][k], f = p.biz.farm; r.food.push(food / T); r.sold.push(f.sold / T); r.net.push((food - (f.paid - paid0)) / T); r.last.push(late / 52); r.share.push(f.sold / op * 100);
  }
} }
for (const z in out) { console.log(`${z}, ${out[z]['Never opened'].food.length} companies`); for (const k in PLAN) { const r = out[z][k]; console.log(`  ${k}: farm brings ${usd(med(r.food))} a week, sales ${usd(med(r.sold))}, after paying for varieties ${usd(med(r.net))}, in the last year ${usd(med(r.last))}, sales are ${med(r.share).toFixed(1)}% of hotel profit`); } }
