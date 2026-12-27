// The offer sliders when the game changes under them (#386): another tab plays the same game further while you are at the table, so the page behind still holds the old sliders. Needs Chrome and a running "npm run dev".
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { game as G } from '../load.mjs'; import { ready } from '../tools/ready.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox'] }), errs = [];
const s = ready({ seed: 3, week: 60, hotels: 2, cash: 6e6 }), h = s.hotels.find(h => h.o === 'ind' && !h.work && s.cities.includes(G.cityOf(h))); Object.assign(s, { ev: null, report: null, fresh: [] }); s.founder.set = 1; h.cool = 0;
const p = await (await b.newContext({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
await p.goto(process.env.URL || 'http://localhost:8787/'); await p.evaluate(x => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); localStorage.setItem('rtg-3d', 'off'); }, JSON.stringify(s)); await p.reload(); await p.click('[data-a=play]');
const slide = (id, v) => p.evaluate(([id, v]) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [id, v]), open = async () => { await p.click(`#city [data-a=sel][data-v="${h.id}"]`); if (await p.locator('[data-a=talk]').count()) await p.click('[data-a=talk]'); await p.locator('#split').waitFor(); };
await open(); await slide('offer', 97); await slide('fin', 40); assert.match(await p.locator('#offlab').innerText(), /97% of value/); assert.equal(await p.locator('#finlab').innerText(), '40%');
// the other tab saved a later game with the same talk still open
await p.evaluate(() => { const x = JSON.parse(localStorage.getItem('roomtogrow1')); if (!x.talk) throw new Error('no talk was saved'); x.saved += 1000; x.week++; localStorage.setItem('roomtogrow1', JSON.stringify(x)); dispatchEvent(new StorageEvent('storage', { key: 'roomtogrow1' })); });
assert.equal(await p.locator('#split').count(), 1, 'the old page is still there'); const was = await p.locator('#split').innerHTML();
for (const [id, v] of [['offer', 120], ['fin', 70], ['offer', 80]]) await slide(id, v);
assert.deepEqual(errs, []); assert.equal(await p.locator('#split').innerHTML(), was, 'sliders from the old page change nothing');
// back at the table the offer starts fresh, and the sliders work
await open(); await slide('offer', 103); await slide('fin', 55); assert.match(await p.locator('#offlab').innerText(), /103% of value/); assert.equal(await p.locator('#finlab').innerText(), '55%'); assert.match(await p.locator('#split').innerText(), /Company cash needed/);
await b.close(); assert.deepEqual(errs, []); console.log('Old sliders change nothing, and the next offer starts fresh.');
