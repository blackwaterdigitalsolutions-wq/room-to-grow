// Temporary CI harness for #337. Same seeds, bots and 260-week run as balance.mjs.
// No game code, prices, or random draws are changed by this harness.
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const STRATEGIES = ['idle', 'tidy', 'steady', 'full', 'roam', 'chief', 'person', 'reader', 'keeper', 'settler', 'reckless', 'maxed', 'credit', 'builder', 'everything'];
const N = 300, seedAt = i => i * 7919 + 3;
const [mode, ...args] = process.argv.slice(2);
const put = (file, data) => { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, data); };

if (mode === 'simulate') {
  const [base, candidate, bot, startRaw, countRaw, baseSha, candidateSha, out] = args;
  const start = Number(startRaw), count = Number(countRaw);
  assert.ok(STRATEGIES.includes(bot) && Number.isInteger(start) && Number.isInteger(count) && start >= 0 && count > 0 && start + count <= N);
  assert.match(baseSha, /^[a-f0-9]{40}$/); assert.match(candidateSha, /^[a-f0-9]{40}$/);
  const load = path => import(pathToFileURL(resolve(path, 'test/tools/bots.mjs')).href);
  const [a, b] = await Promise.all([load(base), load(candidate)]);
  assert.deepEqual(Object.keys(a.bots), STRATEGIES); assert.deepEqual(Object.keys(b.bots), STRATEGIES);
  const play = (module, seed) => {
    const { win, bust, worth } = module.run(bot, seed, 'normal', 'starlite');
    assert.ok(Number.isFinite(win) && Number.isFinite(worth) && typeof bust === 'boolean');
    return { win, bust, worth };
  };
  const pairs = [];
  for (let i = start; i < start + count; i++) {
    const seed = seedAt(i);
    pairs.push({ i, seed, base: play(a, seed), candidate: play(b, seed) });
    if (pairs.length % 10 === 0 || i === start + count - 1) console.log(bot, start, pairs.length + '/' + count);
  }
  put(out, JSON.stringify({ bot, baseSha, candidateSha, pairs }, null, 2));
} else if (mode === 'summarize') {
  const [dir, outDir] = args;
  const files = readdirSync(dir).filter(n => n.endsWith('.json'));
  const parts = files.map(n => JSON.parse(readFileSync(join(dir, n), 'utf8')));
  assert.ok(parts.length > 0);
  const { baseSha, candidateSha } = parts[0], byBot = Object.fromEntries(STRATEGIES.map(b => [b, new Map()]));
  for (const part of parts) {
    assert.equal(part.baseSha, baseSha); assert.equal(part.candidateSha, candidateSha);
    const m = byBot[part.bot]; assert.ok(m, 'known strategy');
    for (const p of part.pairs) {
      assert.ok(Number.isInteger(p.i) && p.i >= 0 && p.i < N && p.seed === seedAt(p.i) && !m.has(p.i), 'unique, correct seed');
      for (const r of [p.base, p.candidate]) assert.ok(Number.isFinite(r.win) && Number.isFinite(r.worth) && typeof r.bust === 'boolean');
      m.set(p.i, p);
    }
  }
  const med = a => a.sort((x, y) => x - y)[a.length >> 1] ?? null;
  const stats = a => ({
    win: a.filter(x => x.win).length, bust: a.filter(x => x.bust).length,
    week: med(a.filter(x => x.win).map(x => x.win)), worthM: med(a.map(x => x.worth)) / 1e6
  });
  const paired = (pairs, field) => {
    const d = pairs.map(p => Number(Boolean(p.candidate[field])) - Number(Boolean(p.base[field])));
    const m = d.reduce((a,b) => a+b, 0) / N, se = Math.sqrt(d.reduce((a,b) => a + (b-m)**2,0)/(N-1)/N);
    return { deltaPp: 100*m, approx95Pp: [100*(m-1.96*se), 100*(m+1.96*se)] };
  };
  const fmt = n => (n >= 0 ? '+' : '') + n.toFixed(1), pct = n => (n * 100 / N).toFixed(1) + '%';
  const interval = x => fmt(x.deltaPp) + ' [' + x.approx95Pp.map(fmt).join(', ') + ']';
  const rows = STRATEGIES.map(bot => {
    const m = byBot[bot]; assert.equal(m.size, N, bot + ': every seed present');
    const pairs = [...m.values()].sort((a,b) => a.i-b.i), base = stats(pairs.map(p => p.base)), candidate = stats(pairs.map(p => p.candidate));
    return { bot, n: N, base, candidate, winChange: paired(pairs,'win'), bustChange: paired(pairs,'bust') };
  });
  const text = [
    '# Issue #337 paired balance evidence', '', 'Standard / Starlite, 300 paired seeds per strategy, 260-week simulations.',
    'Baseline: ' + baseSha, 'Candidate: ' + candidateSha, '',
    '| Strategy | Baseline win / bust | Candidate win / bust | Win delta pp [approx 95%] | Bust delta pp [approx 95%] | Median win week base / candidate | Median worth $M base / candidate |',
    '|---|---|---|---|---|---|---|',
    ...rows.map(r => '| ' + [r.bot, pct(r.base.win)+' / '+pct(r.base.bust), pct(r.candidate.win)+' / '+pct(r.candidate.bust), interval(r.winChange), interval(r.bustChange), (r.base.week ?? '-')+' / '+(r.candidate.week ?? '-'), r.base.worthM.toFixed(1)+' / '+r.candidate.worthM.toFixed(1)].join(' | ') + ' |'),
    '', 'Paired approximate intervals describe sampling uncertainty, not a pass/fail gate. Compare with docs/BALANCE.md, including its known baseline deviations; do not declare equivalence from a nonsignificant difference.'
  ].join('\n') + '\n';
  put(join(outDir, 'balance-summary.md'), text);
  put(join(outDir, 'balance-summary.json'), JSON.stringify({ baseSha, candidateSha, rows }, null, 2));
  console.log(text);
} else throw Error('Use simulate or summarize');
