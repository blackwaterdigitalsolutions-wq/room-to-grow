// The offer sliders when the game changes under them (#386): another tab plays the same game further while you are at the table, so the page behind still holds the old sliders. Needs Chrome and a running "npm run dev".
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { game as G } from '../load.mjs'; import { ready } from '../tools/ready.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [];
const s = ready({ seed: 3, week: 60, hotels: 2, cash: 6e6 }), h = s.hotels.find(h => h.o === 'ind' && !h.work && s.cities.includes(G.cityOf(h))); Object.assign(s, { ev: null, report: null, fresh: [] }); s.founder.set = 1; h.cool = 0;
const p = await (await b.newContext({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
await p.goto(process.env.URL || 'http://localhost:8787/'); await p.evaluate(x => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); }, JSON.stringify(s)); await p.reload(); await p.click('[data-a=play]');
const slide = (id, v) => p.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v]), open = async () => { await p.click(`#city [data-a=sel][data-v="${h.id}"]`); if (await p.locator('[data-a=talk]').count()) await p.click('[data-a=talk]'); await p.locator('#split').waitFor(); };
await open(); await slide('offer', 97); await slide('fin', 40); assert.match(await p.locator('#offlab').innerText(), /97% of value/); assert.equal(await p.locator('#finlab').innerText(), '40%');
// the other tab saved a later game with the same talk still open
await p.evaluate(() => { const x = JSON.parse(localStorage.getItem('roomtogrow1')); if (!x.talk) throw new Error('no talk was saved'); x.saved += 1000; x.week++; localStorage.setItem('roomtogrow1', JSON.stringify(x)); dispatchEvent(new StorageEvent('storage', { key: 'roomtogrow1' })); });
assert.equal(await p.locator('#split').count(), 1, 'the old page is still there'); const was = await p.locator('#split').innerHTML();
for (const [id, v] of [['offer', 120], ['fin', 70], ['offer', 80]]) await slide(id, v);
assert.deepEqual(errs, []); assert.equal(await p.locator('#split').innerHTML(), was, 'sliders from the old page change nothing');
// back at the table the offer starts fresh, and the sliders work
await open(); await slide('offer', 103); await slide('fin', 55); assert.match(await p.locator('#offlab').innerText(), /103% of value/); assert.equal(await p.locator('#finlab').innerText(), '55%'); assert.match(await p.locator('#split').innerText(), /Company cash needed/);
// what the deal does to the interest on everything you owe (#414). It follows the sliders and the terms, and an office says it too
{
  const s = ready({ seed: 3, week: 60, hotels: 4, cash: 6e6, debt: 3e6 }), h = s.hotels.find(h => h.name === 'Shell Cottage'); Object.assign(s, { ev: null, report: null, fresh: [] }); s.founder.set = 1; h.cool = 0; G.talkOpen(s, h);
  const p = await (await b.newContext({ viewport: { width: +process.env.WIDE || 360, height: 844 }, deviceScaleFactor: process.env.SHOT ? 2 : 1, colorScheme: process.env.DARK ? 'dark' : 'light', reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
  await p.goto(process.env.URL || 'http://localhost:8787/'); await p.evaluate(x => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); }, JSON.stringify(s)); await p.reload(); await p.click('[data-a=play]'); await p.click(`#city [data-a=sel][data-v="${h.id}"]`); if (await p.locator('[data-a=talk]').count()) await p.click('[data-a=talk]'); await p.locator('#split').waitFor();
  const set = (id, v) => p.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v]), says = () => p.locator('#split .hint').innerText(), r = x => (x * 100).toFixed(2) + '%';
  const right = async (pct, terms, fin) => { const d = G.plan(s, h, pct, terms, fin), m = G.loanMove(s, d.loan, h, d.carry), k = m.now - m.was, t = await says(); assert.ok(t.startsWith(`This deal ${k < 0 ? 'saves' : 'adds'} about $${Math.abs(k).toLocaleString('en-US')} a week in interest.`), t); assert.ok(t.includes(`from ${r(m.r0)} to ${r(m.r1)}`), t); return k; };
  await set('offer', 142); await set('fin', 100); const big = await right(1.42, {}, 1); assert.ok(big > 5000); assert.equal(await p.evaluate(() => document.querySelector('#body').scrollWidth > document.querySelector('#body').clientWidth), false);
  if (process.env.SHOT) { await p.locator('#split').scrollIntoViewIfNeeded(); await p.evaluate(() => { const e = document.querySelector('#body'); e.scrollTop += document.querySelector('#offer').getBoundingClientRect().top - 260; }); await p.screenshot({ path: `${process.env.SHOT}offer.png` }); }
  await set('fin', 30); assert.ok(await right(1.42, {}, .3) < big, 'a smaller loan costs less');
  await p.click('[data-a=term][data-v=carry]'); await right(1.42, { carry: 1 }, .3); await p.click('[data-a=term][data-v=carry]'); await p.click('[data-a=term][data-v=cash]'); assert.ok(await right(1.42, { cash: 1 }, .3) < 0, 'cash lowers the rate');
  // moving into an office with a bank loan
  const o = ready({ seed: 3, week: 160, hotels: 4, cash: 6e6, debt: 1e6 }), m = G.loanMove(o, G.hqNext(o).loan); Object.assign(o, { ev: null, report: null, fresh: [] }); o.founder.set = 1; assert.ok(G.hqNext(o).loan > 0);
  const q = await (await b.newContext({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce' })).newPage(); q.setDefaultTimeout(8000); q.on('pageerror', e => errs.push(e.message)); await q.goto(process.env.URL || 'http://localhost:8787/'); await q.evaluate(x => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); }, JSON.stringify(o)); await q.reload(); await q.click('[data-a=play]'); await q.click('#goto'); await q.click('#body [data-v=money]'); await q.click('#subs [data-v=hq]');
  assert.ok((await q.locator('#body').innerText()).includes(`The bank loan adds about $${(m.now - m.was).toLocaleString('en-US')} a week in interest.`)); await q.close();
  await p.close();
}
await b.close(); assert.deepEqual(errs, []); console.log('Old sliders change nothing, the next offer starts fresh, and it says what the interest does.');
