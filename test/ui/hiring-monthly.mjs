// Monthly hiring countdown is visible in the hotel and company hiring screens.
// SHOT saves actual phone and iPad review images outside the PR branch.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { game as G } from '../load.mjs';
import { ready } from '../tools/ready.mjs';
const s = ready({ seed: 657, week: 5, hotels: 3, cash: 2e7, mgrs: false, rep: 75 });
Object.assign(s, { ev: null, report: null, over: null, fresh: [], told: 1 });
s.founder = { ...s.founder, n: 'Ann Lee', co: 'Lee Hotels', set: 1 };
const h = G.mine(s)[0];
h.gm = null; h.crew = null;
const shotDir = process.env.SHOT;
if (shotDir) mkdirSync(shotDir, { recursive: true });
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] });
const errors = [];
for (const width of [360,390,820]) for (const colorScheme of ['light','dark']) {
  const ctx = await b.newContext({ viewport: { width, height: width === 820 ? 1180 : 844 }, colorScheme, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  p.setDefaultTimeout(12000); p.on('pageerror', e => errors.push(e.message));
  await p.addInitScript(x => localStorage.setItem('roomtogrow1', x), JSON.stringify(s));
  await p.goto(process.env.URL || 'http://localhost:8787/');
  await p.click('[data-a=play]');
  const countdown = /Next refresh in 1 week\./;
  const shot = async (name, heading) => {
    const loc = p.getByRole('heading', { name: new RegExp('^' + heading) }).first();
    await loc.waitFor();
    await loc.evaluate(e => e.scrollIntoView({ block: 'start' }));
    assert.ok(await p.locator('#body').evaluate(e => e.scrollWidth <= e.clientWidth + 1), name);
    if (shotDir && width !== 360) {
      await p.evaluate(() => document.fonts.ready);
      await p.screenshot({ path: shotDir + '/' + name + '-' + width + '-' + colorScheme + '.png', animations: 'disabled' });
    }
  };
  await p.click('#goto');
  await p.click('#body [data-a=sel][data-v="' + h.id + '"]');
  await p.click('#subs [data-v=crew]');
  assert.equal((await p.locator('#body').innerText()).match(new RegExp(countdown.source,'g')).length, 2);
  await shot('hotel-managers','Managers looking for work');
  await shot('hotel-leads','Team leads');
  await p.click('#x'); await p.click('#goto'); await p.click('#body .tile[data-k=office]');
  await p.click('#subs [data-v=people]');
  assert.equal((await p.locator('#body').innerText()).match(new RegExp(countdown.source,'g')).length, 2);
  await shot('company-managers','Managers looking for work');
  await shot('company-heads','Heads looking for work');
  await ctx.close();
}
await b.close(); assert.deepEqual(errors,[]);
console.log('Monthly hiring countdown: 360/390/820, light and dark, reduced motion.');
