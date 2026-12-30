// Dec 29 tester fixes, real phone and tablet screenshots when SHOT is set.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { game as G } from '../load.mjs';
import { ready } from '../tools/ready.mjs';
const s = ready({ seed: 670, week: 60, hotels: 3, cash: 2e7, rep: 75 });
Object.assign(s, { ev: null, report: null, over: null, fresh: [], told: 1, cl: null });
s.founder = { ...s.founder, n: 'Ann Lee', co: 'Lee Hotels', set: 1 };
const city = G.CITY.findIndex(c => c.n === 'Millbrook');
assert.ok(city >= 0 && !s.cities.includes(city));
const rival = s.hotels.find(h => G.cityOf(h) === city && h.o !== 'you');
Object.assign(rival, { last: 0, hist: [], occ: .96 });
delete rival.nights;
s.co.you.cash = G.officeFee(s, city) + 453000;
const shotDir = process.env.SHOT;
if (shotDir) mkdirSync(shotDir, { recursive: true });
const browser = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] });
const errors = [];
for (const width of [360,390,820]) for (const colorScheme of ['light','dark']) {
  const ctx = await browser.newContext({ viewport: { width, height: width === 820 ? 1180 : 844 }, colorScheme, reducedMotion: width === 390 ? 'no-preference' : 'reduce' });
  const p = await ctx.newPage(); p.setDefaultTimeout(12000); p.on('pageerror', e => errors.push(e.message));
  await p.goto(process.env.URL || 'http://localhost:8787/');
  await p.evaluate(x => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); }, JSON.stringify(s));
  await p.reload(); await p.click('[data-a=play]');
  const saved = () => p.evaluate(() => JSON.parse(localStorage.getItem('roomtogrow1')));
  const cash = () => p.locator('[data-n=cash]').textContent();
  const shot = async (name, selector) => {
    if (selector) await p.locator(selector).first().evaluate(e => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
    assert.ok(await p.locator('#hud').evaluate(e => e.scrollWidth <= e.clientWidth + 1), name + ' header');
    if (await p.locator('#app.open').count()) assert.ok(await p.locator('#body').evaluate(e => e.scrollWidth <= e.clientWidth + 1), name + ' page');
    if (shotDir && width !== 360) { await p.waitForTimeout(350); await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: shotDir + '/' + name + '-' + width + '-' + colorScheme + '.png', animations: 'disabled' }); }
  };
  if (await p.locator('#app.open').count()) await p.click('#x');
  assert.equal(await cash(), G.usd(s.co.you.cash));
  await p.click('#pickcity'); await p.click('#atlas [data-a=city][data-v="' + city + '"]');
  const cityOffice = p.locator('#where [data-a=office]');
  assert.ok(await cityOffice.isEnabled()); await shot('city-office');
  await p.click('#goto'); await p.click('#body .tile[data-v=deals]');
  assert.ok(await p.locator('#body [data-a=office]').isEnabled()); await shot('property-office'); await p.click('#x');
  await p.click('#city [data-a=sel][data-v="' + rival.id + '"]');
  assert.match(await p.locator('#body').innerText(), /Actual last week\s+Not known yet/);
  assert.match(await p.locator('#body').innerText(), /Buyer forecast:/);
  assert.match(await p.locator('#body').innerText(), /Rooms full\s+96%/); await shot('hotel-overview', '#body .figs');
  const office = p.locator('#body [data-a=office]'); assert.ok(await office.isEnabled()); await shot('hotel-office', '#body [data-a=office]');
  await office.click(); assert.match(await p.locator('#dlg').innerText(), /leaves you \$453k/);
  await shot('office-confirm'); await p.click('#dlg [data-a=x]');
  assert.equal((await saved()).co.you.cash, s.co.you.cash);
  await office.click(); await p.click('#dlg [data-a=sure]');
  assert.equal((await saved()).co.you.cash, 453000); assert.equal(await cash(), '$453k');
  assert.ok((await saved()).cities.includes(city));
  if (await p.locator('#app.open').count()) await p.click('#x');
  const prior = (await saved()).co.you.cash;
  await p.click('#next');
  const after = await saved(); assert.equal(await cash(), G.usd(after.co.you.cash));
  if (width === 390 && Math.abs(after.co.you.cash - prior) >= 1) assert.equal(await p.locator('#stats .delta').textContent(), 'Cash ' + (after.co.you.cash > prior ? '+' : '') + G.usd(after.co.you.cash - prior));
  await shot('week-header');
  // A week may open a story event; dismiss to reach the bank.
  if (await p.locator('#dlg[open]').count()) { await p.keyboard.press('Escape'); }
  if (await p.locator('#app.open').count()) await p.click('#x');
  await p.click('#goto'); await p.click('#body .tile[data-v=bank]');
  assert.doesNotMatch(await p.locator('#body').innerText(), /Emergency reserve/i);
  assert.equal(await p.locator('#body h3#credit').count(), 0); await shot('bank-borrow', '#body h3');
  await p.click('#subs [data-v=credit]'); assert.match(await p.locator('#body').innerText(), /Covers you automatically when cash runs short/);
  assert.equal(await p.locator('#body h3#credit').count(), 1); await shot('bank-reserve', '#credit');
  await p.click('#x'); await p.click('#goto'); await p.click('#body .tile[data-v=money]'); await p.click('#subs [data-v=people]');
  await shot('recruit-names', '#body h3:has-text("Managers looking for work")');
  await ctx.close();
}
await browser.close(); assert.deepEqual(errors, []); console.log('Deep playthrough: committed HUD, office paths, unknown profits, honest reserve, recruitment names.');
