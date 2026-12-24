// npm run balance [games]   Prints how each strategy does. Read docs/BALANCE.md for the targets.
import { bots, run } from './bots.mjs';
const N = +process.argv[2] || 60, med = a => a.sort((x, y) => x - y)[a.length >> 1];
for (const [level, story] of [['easy', 'starlite'], ['normal', 'starlite'], ['hard', 'starlite'], ['normal', 'mess'], ['normal', 'snow']]) { const t = {}; for (const b in bots) { const r = Array.from({ length: N }, (_, i) => run(b, i * 7919 + 3, level, story)); t[b] = { win: Math.round(r.filter(x => x.win).length / N * 100) + '%', week: med(r.filter(x => x.win).map(x => x.win)) || '-', bust: Math.round(r.filter(x => x.bust).length / N * 100) + '%', worthM: +(med(r.map(x => x.worth)) / 1e6).toFixed(1) }; } console.log(level + ', ' + story); console.table(t); }
