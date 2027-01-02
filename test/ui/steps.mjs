// The four small steps on the way to the second hotel (#345): the goal card, where a tap on it leads, and the Goals page. Needs Chrome and a running "npm run dev".
import { yes } from '../tools/yes.mjs';
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { ready } from '../tools/ready.mjs'; import { game as G } from '../load.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [], shots = process.env.SHOT, URL_ = process.env.URL || 'http://localhost:8787/';
const wait = (done = [], cash = 9e4) => { const s = ready({ seed: 3, week: 18, hotels: 1, cash, debt: 2e5, cond: 88, rep: 72, doneAll: false }), h = G.mine(s)[0]; s.mode = 'story'; s.heard = 0; s.ch = 99; s.done = [0, 1, 2, ...done]; h.am = ['bfast']; h.ads = 0; G.setFounder(s, { n: 'Ann Lee', co: 'Lee Hotels' }); return Object.assign(s, { ev: null, report: null, fresh: [], feed: [] }); };
for (const [width, height, colorScheme] of [[360, 740, 'light'], [360, 740, 'dark'], [820, 1180, 'light'], [820, 1180, 'dark'], [740, 360, 'light']]) {
  const p = await (await b.newContext({ viewport: { width, height }, colorScheme, reducedMotion: 'reduce', deviceScaleFactor: shots ? 2 : 1 })).newPage(), at = `${width} ${colorScheme}`; p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
  const shot = async n => { if (shots) { await p.waitForTimeout(2500); await p.screenshot({ path: `${shots}${n}-${width}-${colorScheme}.png` }); } }, fits = async () => assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll('#body, #goal')].every(e => e.scrollWidth <= e.clientWidth + 1)), at);
  const load = async s => { await p.goto(URL_); await p.evaluate(([x]) => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); }, [JSON.stringify(s)]); await p.reload(); await p.click('[data-a=play]'); }, card = () => p.locator('#goal').evaluate(e => [...e.querySelectorAll('.part, .gt, .gp>i')].map(x => x.textContent).join(' ')); // a phone on its side hides the small line
  // first step: a tap opens Marketing on the Run page
  await load(wait()); assert.match(await card(), /On the way to your second hotel\s+Run your first marketing campaign/); assert.equal(await p.locator('#goal svg').count(), 1); await fits(); await shot('card1');
  await p.click('#goal'); await p.waitForFunction(() => document.activeElement.id === 'ads'); await p.locator('#body [data-a=adset]:not(:disabled)').first().click(); await yes(p); await p.click('#x'); await p.click('#next');
  await p.waitForFunction(() => /Uncle Walt/.test(document.getElementById('banner').textContent)); assert.match(await p.locator('#banner').innerText(), /Goal done\s+Uncle Walt: "I once put up a billboard/); if (shots) await p.screenshot({ path: `${shots}walt-${width}-${colorScheme}.png` });
  // second step opens Amenities, third the property office with the hotel the card names, fourth the official stars
  await load(wait([G.STEPGOALS[0]])); assert.match(await card(), /Add a second amenity/); await p.click('#goal'); await p.waitForFunction(() => document.activeElement.id === 'amens');
  await load(wait(G.STEPGOALS.slice(0, 2))); assert.match(await card(), /Save \$150k[^]*Company cash \$90k of \$150k/); await fits(); await shot('card3'); await p.click('#goal'); assert.match(await p.locator('#body').innerText(), /For sale/);
  await load(wait(G.STEPGOALS.slice(0, 3))); assert.match(await card(), /Earn official stars/); await fits(); await shot('card4'); await p.click('#goal'); await p.waitForFunction(() => document.activeElement.id === 'stars');
  // the Goals page keeps them apart from the chapter and from side goals
  await load(wait(G.STEPGOALS.slice(0, 2))); await p.click('#goto'); assert.match(await p.locator('#body .gogoal').innerText(), /Save \$150k/); await p.click('#body .tile[data-v=goals]'); const t = await p.locator('#body').innerText();
  assert.match(t, /Own two hotels[^]*On the way to your second hotel[^]*you can skip any of them[^]*Run your first marketing campaign\s+Done[^]*\$90k of \$150k[^]*Good enough\. Waiting for the critic[^]*Still to come/); assert.equal(t.split('Add a second amenity').length, 2); await fits(); await shot('page');
  // all four done: back to the second hotel
  await load(wait(G.STEPGOALS)); assert.match(await card(), /Chapter 1: The Starlite\s+Own two hotels/); await p.close();
}
await b.close(); assert.deepEqual(errs, []); console.log('The steps on the way to the second hotel show, open and finish as they should.');
