// The pictures behind the Dec 30 night tester round: the palace of Aurelia (#781), one zoom for every city and a jump that stays put (#785, #809), and no pool nobody bought (#788).
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { canvas } from './tools/stage.mjs';
canvas(); const { make } = await import('../models/models.js'); const src = f => readFileSync(new URL('../models/' + f, import.meta.url), 'utf8');

test('#781 the palace of Aurelia stands square to its avenue and looks at it', async () => {
  const { city, RP } = await import('../models/cities/aurelia.js'), turn = city.site.at[2], a = RP(0, 0, 10), b = RP(0, 0), d = Math.hypot(b[0] - a[0], b[1] - a[1]); // straight down the middle, from the top of the inner ring to the avenue
  const dot = (Math.sin(turn) * (b[0] - a[0]) + Math.cos(turn) * (b[1] - a[1])) / d; assert.ok(dot > .999, `the front is turned ${(Math.acos(Math.min(1, dot)) * 180 / Math.PI).toFixed(0)} degrees away`);
});
test('#785 every city opens at the same zoom, and #809 a jump ends a slide that is still going', () => {
  const s = src('street.js'); assert.match(s, /const std = \(\) => \{ const wide = W > 700 \? 420 : 235/); for (const f of ['dist', 'open']) assert.match(s, new RegExp(`const ${f} = [^;]*?[\\s\\S]{0,120}std\\(\\)`), f);
  assert.match(s, /if \(calm \|\| !mounted\) \{ fly = null; vel = \[0, 0\];/);
});
test('#788 a refreshed Starlite has no pool until the player buys one', () => {
  const s = src('models.js'), from = s.indexOf('function motel('), motel = s.slice(from, s.indexOf('\nfunction ', from + 9)); assert.ok(motel.length > 500); assert.ok(!/\.water\(|POOL/.test(motel)); assert.match(s, /function poolUp\(k, up\)[^\n]*\n?[^\n]*\.water\(/);
  const size = n => { const b = []; make(n).traverse(m => { if (m.isMesh) b.push(m); }); return b.length; }; assert.ok(size('motelNew') > 0);
});
