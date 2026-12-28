// Millbrook with a hotel on every lot, on a phone (#464): each of the sixteen takes a tap, by day and by night, with nothing drawn in front of it. Runs without 3D, so it
// covers the view a player gets when 3D cannot start. Needs Chrome and a running "npm run dev".
import { pick } from '../tools/pick.mjs'; import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { game as G } from '../load.mjs'; import { ready } from '../tools/ready.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [], s = ready({ seed: 9, week: 90, hotels: 2, cash: 9e7 });
if (!s.cities.includes(3)) G.openCity(s, 3); s.co.mer.cash = 9e8; for (let d = 9; d < 12; d++) for (let i = 0; i < G.lotsOn(d); i++) if (!s.hotels.some(h => h.d === d && h.slot === i)) assert.ok(G.build(s, i % 2 ? 'you' : 'mer', d, i, 2, `House ${d - 8}${i + 1}`), `lot ${d},${i}`);
for (const h of s.hotels) h.work = null; Object.assign(s, { ev: null, over: null, report: null, told: 1, fresh: [] }); s.founder.set = 1; const here = s.hotels.filter(h => G.cityOf(h) === 3); assert.equal(here.length, 16);
for (const colorScheme of ['light', 'dark']) {
  const p = await (await b.newContext({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce', colorScheme })).newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
  await p.goto(process.env.URL || 'http://localhost:8787/'); await p.evaluate(x => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); }, JSON.stringify(s)); await p.reload(); await p.click('[data-a=play]'); if (await p.locator('#app.open').count()) await p.click('#x');
  await pick(p, '#pickcity', '3'); assert.equal(await p.locator('#city [data-a=sel]').count(), 16);
  for (const h of here) { await p.click(`#city [data-a=sel][data-v="${h.id}"]`); await p.locator('#app.open').waitFor(); assert.ok((await p.locator('#sheet').innerText()).includes(h.name), `${colorScheme}: a tap on ${h.name} opens it`); if (process.env.SHOT && (h.slot === 1 || h.slot === 4)) { await p.click('#x'); await p.waitForTimeout(400); await p.screenshot({ path: `${process.env.SHOT}millbrook-${colorScheme}-${h.d - 8}${h.slot}.png` }); } else await p.click('#x'); }
  await p.close();
}
await b.close(); assert.deepEqual(errs, []); console.log('Every hotel in Millbrook takes a tap on a phone, day and night.');
