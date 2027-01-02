// The city map: a tap on the middle of any sign picks that city, on small phones held either way and on a tablet, and no sign is hidden by another. Needs Chrome and a running "npm run dev".
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { ready } from '../tools/ready.mjs'; import { game as G } from '../load.mjs';
import { mapTools } from '../tools/pick.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [];
const s = ready({ seed: 7922, week: 151, hotels: 3 }); Object.assign(s, { ev: null, report: null, over: null, talk: null, bids: [], notes: [], fresh: [], cl: null });
const p = await (await b.newContext({ reducedMotion: 'reduce', hasTouch: true, viewport: { width: 360, height: 640 } })).newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
await p.goto(process.env.URL || 'http://localhost:8787/'); await p.evaluate(x => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); }, JSON.stringify(s)); await p.reload(); await p.tap('[data-a=play]'); if (await p.locator('#app.open').count()) await p.tap('#x');
// the signs with something else over the middle of the sign, its name or its price, once you scroll to them
const hidden = () => p.evaluate(() => [...document.querySelectorAll('#atlas .town')].flatMap(t => { t.scrollIntoView({ block: 'center' }); return [t, t.querySelector('b'), t.querySelector('span')].filter(e => { if (!e) return false; const r = e.getBoundingClientRect(), x = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !x || x.closest('.town') !== t; }).map(e => `${t.querySelector('b').textContent}: ${e.className || e.tagName}`); }));
for (const [width, height] of [[540, 405], [568, 320], [667, 375], [844, 390], [360, 640], [390, 844], [820, 1180], [1180, 820]]) {
  const at = `${width}x${height}`; await p.setViewportSize({ width, height });
  await mapTools(p); await p.tap('#pickcity'); assert.deepEqual(await hidden(), [], `${at}: every sign can be read and tapped`); assert.equal(await p.locator('#atlas').evaluate(e => e.scrollWidth > e.clientWidth), false, `${at}: no sideways scrolling`); await p.keyboard.press('Escape');
  if (width < 600 || height < 600) for (let c = G.CITY.length - 1; c >= 0; c--) {
    // each time it opens, the city you are in is in sight, and the title does not cover it
    await mapTools(p); await p.tap('#pickcity'); const now = p.locator('#atlas [aria-current]'), box = await p.locator('#atlas').boundingBox(), top = await p.locator('#atlas header').boundingBox(), on = await now.boundingBox(); assert.ok(on.y + on.height / 4 >= top.y + top.height && on.y + on.height <= box.y + box.height + 1, `${at}: ${await now.innerText()} is in sight`);
    await p.locator('#atlas .town').nth(c).tap(); await p.locator('#atlas:not([open])').waitFor({ state: 'attached' }); assert.equal(await p.locator('#pickcity b').innerText(), G.CITY[c].n, `${at}: a tap on ${G.CITY[c].n}`);
  }
}
await b.close(); assert.deepEqual(errs, []); console.log('Every city on the map can be tapped, upright and sideways.');
