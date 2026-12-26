// node test/tools/valuation.mjs [games] [opening|strategies] [strategy]
// Fixed seeds and event choices make before/after runs comparable.
import { game as G } from '../load.mjs';
import { run } from './bots.mjs';
const N = Number(process.argv[2]) || 60;
const median = xs => xs.sort((a, b) => a - b)[xs.length >> 1] ?? null;
const money = xs => xs.length ? Math.round(median(xs)) : null;
if (process.argv[3] !== 'strategies') {
  for (const strategy of ['idle', 'refresh', 'breakfast']) {
    const rows = new Map([1, 10, 18, 26, 36, 52, 104].map(w => [w, []]));
    for (let i = 0; i < N; i++) {
      const s = G.newGame(i * 7919 + 3), h = G.mine(s)[0]; h.rate = 56;
      while (s.week <= 104 && !s.over) {
        if (rows.has(s.week)) rows.get(s.week).push({ cash: s.co.you.cash, worth: G.worth(s), value: G.value(h), borrow: G.room(s) });
        if (s.week === 1 && strategy !== 'idle') G.doWork(s, h, 'refresh');
        if (s.week >= 6 && strategy === 'breakfast' && !h.work && !h.am.includes('bfast')) G.doWork(s, h, 'amen', 'bfast');
        G.step(s); s.report = null;
        if (s.ev) G.resolve(s, 0);
      }
    }
    for (const [week, rowsAtWeek] of rows) console.log(JSON.stringify({ strategy, week, games: rowsAtWeek.length, ...Object.fromEntries(['cash', 'worth', 'value', 'borrow'].map(k => [k, money(rowsAtWeek.map(r => r[k]))])) }));
  }
} else {
  for (const strategy of ['idle', 'steady', 'full', 'person', 'credit', 'reckless', 'reader'].filter(b => !process.argv[4] || b === process.argv[4])) {
    const results = Array.from({ length: N }, (_, i) => {
      let second = null; const chapters = [];
      const r = run(strategy, i * 7919 + 3, 'normal', 'starlite', strategy === 'reader' ? 312 : 260, s => {
        if (second === null && G.mine(s).length > 1) second = s.week;
        for (let c = 0; c < G.partOf(s); c++) if (!chapters[c]) chapters[c] = s.week;
      }, 2, strategy === 'reader' ? 'story' : 'classic');
      return { ...r, second, chapters };
    });
    console.log(JSON.stringify({ strategy, games: N, win: results.filter(r => r.win).length, bust: results.filter(r => r.bust).length,
      winWeek: median(results.filter(r => r.win).map(r => r.win)), worth4: money(results.map(r => r.worth)),
      second: median(results.filter(r => r.second !== null).map(r => r.second)),
      chapters: strategy === 'reader' ? G.PARTS.map((_, c) => ({ completed: results.filter(r => r.chapters[c]).length, week: median(results.filter(r => r.chapters[c]).map(r => r.chapters[c])) })) : undefined }));
  }
}
