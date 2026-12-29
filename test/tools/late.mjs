// node test/tools/late.mjs [games] [player,player] [first seed]   Twelve-year Story games on Standard, for the late game (#349). Read "The late game, tuned" in docs/BALANCE.md.
import { game as G } from '../load.mjs'; import { bots, run } from './bots.mjs';
const N = +process.argv[2] || 12, who = (process.argv[3] || 'chief,steady,person,everything').split(','), from = +process.argv[4] || 1, YEARS = [4, 6, 8, 10, 12];
const mid = a => a.length ? a.sort((x, y) => x - y)[a.length >> 1] : 0, M = x => (x / 1e6).toFixed(1), pc = x => Math.round(x * 100) + '%';
for (const k of who) {
  if (!bots[k]) { console.log('No player called ' + k); continue; }
  const rows = YEARS.map(() => []); let bust = 0;
  for (let i = 0; i < N; i++) {
    const r = run(k, from + i, 'normal', 'starlite', 624, s => {
      const y = YEARS.findIndex(y => s.week === y * 52); if (y < 0) return; const hs = G.mine(s), op = hs.reduce((a, h) => a + h.last, 0), ind = s.hotels.filter(h => h.o === 'ind');
      rows[y].push({ w: G.stake(s), cash: s.co.you.cash, own: hs.length, hq: op > 0 ? G.hqRun(s) / op : 0, left: ind.length, open: ind.filter(h => s.cities.includes(G.cityOf(h))).length, sale: ind.filter(h => h.ask && s.cities.includes(G.cityOf(h))).length, towns: s.cities.length, debt: s.co.you.debt });
    }, 2, 'story'); if (r.bust) bust++; // a game that goes bust drops out of the years after it
  }
  for (const [i, y] of YEARS.entries()) { const g = f => mid(rows[i].map(f)); console.log(`${k.padEnd(10)} year ${String(y).padStart(2)}  games ${rows[i].length}  worth ${M(g(x => x.w)).padStart(6)}  cash ${M(g(x => x.cash)).padStart(6)}  debt ${M(g(x => x.debt)).padStart(6)}  hotels ${g(x => x.own)}  office ${pc(g(x => x.hq))}  cities ${g(x => x.towns)}  independents ${g(x => x.left)}, in open cities ${g(x => x.open)}, for sale ${g(x => x.sale)}`); }
  console.log(`${k.padEnd(10)} bust ${bust} of ${N}`);
}
