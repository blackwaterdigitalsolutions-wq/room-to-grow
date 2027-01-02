// The Property office knows which city you are in (#322): its name is under the title, its hotels come first and none are left out, and a city with no office says so. Needs Chrome and a running "npm run dev".
import { yes } from '../tools/yes.mjs';
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { game as G } from '../load.mjs'; import { ready } from '../tools/ready.mjs';
import { mapTools } from '../tools/pick.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [];
const s = ready({ seed: 7922, week: 61, hotels: 2, debt: 2e6 }); Object.assign(s, { ev: null, report: null, over: null, talk: null, fresh: [], told: 1, done: [...G.GO.keys()], mode: 'tycoon' }); s.founder = { n: 'Ann Lee', co: 'Blackwater', p: 0, logo: 'bell', c: 'teal', set: 1 }; s.co.you.cash = 5e6; s.cities = [0, 1, 4];
const free = c => s.hotels.filter(h => G.cityOf(h) === c && h.o === 'ind'); for (const h of s.hotels) h.cool = 0; assert.ok(free(3).length > 0); for (const c of [0, 1, 4]) for (const h of free(c)) h.cond = 20; // cheap hotels elsewhere, which used to push the ones here off the list
for (const [width, height] of [[390, 844], [540, 405]]) {
  const p = await (await b.newContext({ reducedMotion: 'reduce', viewport: { width, height } })).newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(s => { if (!localStorage.getItem('roomtogrow1')) { localStorage.setItem('roomtogrow1', s); } }, JSON.stringify(s)); await p.goto(process.env.URL || 'http://localhost:8787/'); await p.click('[data-a=play]');
  const sub = () => p.locator('#subhead').innerText(), tile = async k => { if (await p.locator('#x').isVisible()) await p.click('#x'); await p.click('#goto'); await p.click(`#body .tile[data-v=${k}]`); }, town = async c => { if (await p.locator('#x').isVisible()) await p.click('#x'); await mapTools(p); await p.click('#pickcity'); await p.evaluate(c => document.querySelectorAll('#atlas[open] .town')[c].click(), c); await p.locator('#atlas:not([open])').waitFor({ state: 'attached' }); };
  await tile('deals'); assert.equal(await sub(), 'Port Avalon');
  await town(3); await tile('deals'); assert.equal(await sub(), 'Millbrook'); assert.match(await p.locator('#body').innerText(), /no office in Millbrook/);
  await p.click('#subs [data-v=cities]'); await p.click('#body [data-a=office][data-v="3"]'); await yes(p); await tile('deals'); assert.equal(await sub(), 'Millbrook', 'a city you have just opened'); const text = await p.locator('#body').innerText(); assert.doesNotMatch(text, /no office in/); for (const h of free(3)) assert.ok(text.includes(h.name), `${h.name} is on the list`);
  await tile('bank'); assert.equal(await sub(), 'Millbrook'); await tile('deals'); await p.click('#subs [data-v=lots]'); assert.equal(await sub(), 'Millbrook'); await p.close();
}
await b.close(); assert.deepEqual(errs, []); console.log('The Property office lists the city you are in.');
