// Millbrook with a hotel on every lot, on a phone 360 wide (#464): each of the sixteen takes a real tap in the 3D city, and each is in the list a device without 3D gets.
// Needs Chrome and a running "npm run dev".
import { pick } from '../tools/pick.mjs'; import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { game as G } from '../load.mjs'; import { ready } from '../tools/ready.mjs'; import { no3d } from '../tools/no3d.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), errs = [], s = ready({ seed: 9, week: 90, hotels: 2, cash: 9e7 });
if (!s.cities.includes(3)) G.openCity(s, 3); s.co.mer.cash = 9e8; for (let d = 9; d < 12; d++) for (let i = 0; i < G.lotsOn(d); i++) if (!s.hotels.some(h => h.d === d && h.slot === i)) assert.ok(G.build(s, i % 2 ? 'you' : 'mer', d, i, 2, `House ${d - 8}${i + 1}`), `lot ${d},${i}`);
for (const h of s.hotels) h.work = null; Object.assign(s, { ev: null, over: null, report: null, told: 1, fresh: [] }); s.founder.set = 1; const here = s.hotels.filter(h => G.cityOf(h) === 3); assert.equal(here.length, 16);
const open = async (colorScheme, flat) => {
  const p = await (await b.newContext({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce', colorScheme })).newPage(); p.setDefaultTimeout(20000); p.on('pageerror', e => errs.push(e.message)); if (flat) await p.addInitScript(no3d);
  await p.addInitScript(x => { if (!localStorage.getItem('roomtogrow1')) localStorage.setItem('roomtogrow1', x); }, JSON.stringify(s)); await p.goto(process.env.URL || 'http://localhost:8787/'); await p.click('[data-a=play]'); if (await p.locator('#app.open').count()) await p.click('#x'); await pick(p, '#pickcity', '3'); return p;
};
const opened = async p => await p.locator('#app.open').count() ? await p.locator('#head').innerText() : '', close = async p => { if (await p.locator('#x').isVisible()) await p.click('#x'); };
for (const colorScheme of ['light', 'dark']) { const p = await open(colorScheme, true); assert.equal(await p.locator('#city [data-a=sel]').count(), 16); for (const h of here) { await p.click(`#city [data-a=sel][data-v="${h.id}"]`); assert.equal(await opened(p), h.name, colorScheme); await close(p); } await p.close(); }
let straight = 0; { const p = await open(process.env.NIGHT ? 'dark' : 'light'); await p.waitForSelector(`#city.three [data-a=sel][data-v="${here[0].id}"]`, { timeout: 60000 }); assert.equal(await p.locator('#city [data-a=sel]').count(), 16);
  const info = () => p.evaluate(() => { const { x, z, s, left } = document.querySelector('.street3').info(); return { x, z, s, left }; }), rest = async () => { let a, c = await info(); do { a = c; await p.waitForTimeout(100); c = await info(); } while (c.left || a.x !== c.x || a.z !== c.z || a.s !== c.s); }, at = id => p.evaluate(id => document.querySelector('.street3').info().at(id), id), lim = (v, m) => Math.max(-m, Math.min(m, v));
  await rest(); const box = await p.locator('#city').boundingBox(), cx = box.x + box.width * .42, cy = box.y + box.height * .62;
  for (const d of [9, 10, 11]) { await p.click('#goto'); await p.click(`#body [data-a=dist][data-v="${d - 9}"]`); await close(p); await rest(); for (const h of here.filter(h => h.d === d)) {
    // drag until the hotel is in the free part of the map, the way a player would
    let [x, y] = await at(h.id); for (let i = 0; i < 40 && Math.hypot(cx - x, cy - y) > 60; i++) { const dx = lim(cx - x, box.width * .4), dy = lim(cy - y, box.height * .28), x0 = cx - dx / 2, y0 = cy - dy / 2, was = [x, y]; await p.mouse.move(x0, y0); await p.mouse.down(); for (let k = 1; k < 5; k++) await p.mouse.move(x0 + dx * k / 4, y0 + dy * k / 4); await p.waitForTimeout(80); await p.mouse.up(); await rest(); [x, y] = await at(h.id); if (Math.hypot(was[0] - x, was[1] - y) < 4) break; }
    await p.mouse.click(x, y); let name = await opened(p); if (name === h.name) straight++; else { await close(p); const t = await p.locator(`#city [data-a=sel][data-v="${h.id}"]`).boundingBox(); await p.mouse.click(t.x + t.width / 2, t.y + t.height / 2); name = await opened(p); } assert.equal(name, h.name, `a tap on lot ${h.slot + 1} of street ${d}`); await close(p);
  } }
  await p.close();
}
assert.ok(straight > 12, `only ${straight} buildings take a tap themselves`); // a taller neighbor may stand in front of one or two, and those open by their name tag
await b.close(); assert.deepEqual(errs, []); console.log(`Every hotel in Millbrook takes a tap on a phone, ${straight} of 16 on the building itself.`);
