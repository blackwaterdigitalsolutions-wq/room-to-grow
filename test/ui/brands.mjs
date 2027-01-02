// A second brand is launched, a hotel joins it and leaves it again, on a phone. Needs Chrome and a running "npm run dev".
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { run } from '../tools/bots.mjs'; import { game as G } from '../load.mjs';
const URL_ = process.env.URL || 'http://localhost:8787/', b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [];
let s; for (let i = 1; i < 40; i++) { s = run('full', i * 7919 + 3, 'normal', 'starlite', 150, null, 4).s; if (!s.over && G.mine(s).length > 2) break; }
Object.assign(s, { ev: null, report: null, over: null, fresh: [], brand: { n: 'Harbor Inn Company', str: 60, avg: 500, camp: 0 } }); s.co.you.cash = 5e6; const h = G.mine(s)[0]; Object.assign(h, { t: 2, cond: 88, rep: 75, am: ['gym'], work: null }); h.rate = Math.round(G.fair(h) * 1.05);
for (const colorScheme of ['light', 'dark']) {
  const p = await (await b.newContext({ viewport: { width: 360, height: 740 }, colorScheme, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(5000); p.on('pageerror', e => errs.push(e.message)); await p.goto(URL_);
  await p.evaluate(x => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); }, JSON.stringify(s)); await p.reload(); await p.click('[data-a=play]'); await p.click('#goto'); await p.click('#body .tile[data-k=office]'); await p.click('#subs [data-v=team]');
  await p.click('[data-a=brlaunch][data-v=biz]'); assert.match(await p.locator('.br-card.open').innerText(), /Harbor Inn Company Business/);
  await p.click(`[data-a=bron][data-v="${h.id},biz"]`); assert.match(await p.locator('.br-card.open').innerText(), /1 hotel/); if (process.env.SHOT) await p.locator('.br-list').screenshot({ path: `${process.env.SHOT}/brands-${colorScheme}.png` });
  assert.ok(await p.evaluate(() => { const e = document.getElementById('body'); return e.scrollWidth <= e.clientWidth + 1; }), 'no sideways scrolling'); assert.ok(await p.locator('.br-card button').evaluateAll(a => a.every(e => e.getBoundingClientRect().height >= 43.5)), 'buttons are big enough');
  await p.click(`[data-a=broff][data-v="${h.id}"]`); assert.equal(await p.locator('[data-a=broff]').count(), 0); await p.close();
}
await b.close(); assert.deepEqual(errs, []); console.log('A hotel joins a second brand and leaves it again.');
