// What the build 12 testers could not make sense of (#524, #525, #533, #535): figures that reconcile, prices that say why they are shut, a question before big spends, and choices that say what they do. Needs Chrome and a running "npm run dev".
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { game as G } from '../load.mjs'; import { ready } from '../tools/ready.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [], SHOT = process.env.SHOT, URL_ = process.env.URL || 'http://localhost:8787/';
const game = (o, f) => { const s = ready(o); Object.assign(s, { ev: null, report: null, fresh: [] }); s.founder.set = 1; if (f) f(s, G.mine(s)[0]); return s; }, dollars = t => +t.replace(/[^\d-]/g, '');
for (const [width, height, scheme] of [[360, 740, 'light'], [390, 844, 'dark'], [820, 1180, 'light'], [820, 1180, 'dark'], [390, 844, 'light']]) {
  const c = await b.newContext({ viewport: { width, height }, colorScheme: scheme, reducedMotion: 'reduce', deviceScaleFactor: SHOT ? 2 : 1 }), p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message)); await p.goto(URL_);
  const load = async s => { await p.evaluate(x => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); }, JSON.stringify(s)); await p.reload(); await p.click('[data-a=play]'); }, saved = () => p.evaluate(() => JSON.parse(localStorage.getItem('roomtogrow1'))), body = () => p.locator('#body').innerText(), dlg = () => p.locator('#dlg').innerText();
  const fits = async at => assert.ok(await p.evaluate(() => [...document.querySelectorAll('#body, #hud, dialog[open]')].every(e => e.scrollWidth <= e.clientWidth + 1)), `${at} at ${width}`), shot = async (n, sel) => { if (!SHOT) return; if (sel) await p.locator(sel).first().evaluate(e => e.scrollIntoView({ block: 'center' })); await p.screenshot({ path: `${SHOT}${n}-${width}-${scheme}.png` }); };
  const hotel = async (s, tab) => { const h = G.mine(s)[0]; await p.click('#goto'); await p.click(`#body [data-a=sel][data-v="${h.id}"]`); if (tab) await p.click(`#subs [data-v=${tab}]`); };

  // the hotel and the company are two results, and the lines between them add up
  const s = game({ seed: 3, week: 22, hotels: 1, cash: 53100, cond: 60, rep: 60 }, s => { s.co.you.debt = 9e5; while (s.week < 31) { G.step(s); Object.assign(s, { ev: null, report: null, fresh: [] }); } s.co.you.cash = 53100; }), h = G.mine(s)[0]; await load(s);
  assert.match(await p.locator('#stats').innerText(), /\$53k/); await fits('top bar'); await hotel(s); assert.match(await body(), /Hotel operating result before debt and head office\.[^]*The company (made|lost) \$[\d,]+ last week after \$[\d,]+ in loan interest/); await fits('run'); await shot('run', '.figs');
  await p.click('#subs [data-v=num]'); const rows = await p.locator('#body .acct + .hint + h4 + .ledger .lab b').allInnerTexts(), sums = rows.map(dollars); assert.ok(rows.length > 3); assert.ok(Math.abs(sums.slice(0, -1).reduce((a, x) => a + x, 0) - sums.at(-1)) <= rows.length, rows.join()); await fits('numbers'); await shot('numbers', '#body .acct + .hint');
  assert.equal((await p.locator('.mixl dd').allInnerTexts()).reduce((a, x) => a + parseInt(x), 0), 100); assert.match(await p.locator('.weekx').first().innerText(), /Week \d+[^]*Week 30/); await shot('weeks', '.weekx');
  await p.click('#subs [data-v=rooms]'); assert.equal((await p.locator('.grp span').allInnerTexts()).reduce((a, x) => a + (parseInt(x) || 0), 0), 100);

  // a price that is only just out of reach is shown to the dollar. Ordering asks first, says what it is, and the page stays put
  await p.click('#subs [data-v=fix]'); const go = p.locator('#body [data-a=work]:not(:disabled)').first(); await go.evaluate(e => e.scrollIntoView({ block: 'center' })); const v = await go.getAttribute('data-v'), row = await go.evaluate(e => e.closest('.item').querySelector('b').textContent), at = () => p.locator('#body .item').filter({ has: p.locator('b', { hasText: row }) }).first(), inPage = async () => (await at().boundingBox()).y - (await p.locator('#body').boundingBox()).y, y0 = await inPage(), cash = (await saved()).co.you.cash;
  await go.click(); assert.match(await dlg(), /It costs \$[\d,]+k? in company cash, which leaves you \$[\d,]+/); await fits('question'); await shot('sure'); await p.click('#dlg [data-a=x]'); assert.equal((await saved()).co.you.cash, cash, 'Not now changes nothing');
  await go.click(); await p.click('#dlg [data-a=sure]'); const w = G.mine(await saved())[0].work; assert.equal([w.k, w.a].filter(Boolean).join(), v); assert.ok((await saved()).co.you.cash < cash); assert.match(await p.locator('#toast').innerText(), /work has started\. Ready in \d+ weeks?/);
  assert.ok(Math.abs(await inPage() - y0) < 3, 'the page moved'); assert.match(await at().innerText(), /Being built, \d+ weeks? left/); await p.click('#subs [data-v=run]'); const sell = p.locator('#body [data-a=sell]'); assert.ok(await sell.isDisabled()); assert.match(await sell.innerText(), /Builders busy/); await shot('sell', '#body [data-a=sell]');

  // a lot in a city with no office, and one that costs too much
  const poor = game({ seed: 3, week: 60, hotels: 1, cash: 2e5 }); await load(poor); await p.locator('#city [data-a=lot]').first().click(); for (const t of await p.locator('#body [data-a=build]').allInnerTexts()) assert.match(t, /short|Needs the board/); await fits('lot'); await shot('lot');
  const lotSays = await body(); assert.doesNotMatch(lotSays, /about \d{3,} years/);

  // the table: one warning, in company money, and a slider that ends where the bank does
  const deal = game({ seed: 3, week: 60, hotels: 2, cash: 1e5 }), t = deal.hotels.find(x => x.o === 'ind' && !x.work && deal.cities.includes(G.cityOf(x))); t.cool = 0; await load(deal); await p.click(`#city [data-a=sel][data-v="${t.id}"]`); await p.click('[data-a=talk]'); await p.locator('#split').waitFor();
  const most = +await p.locator('#fin').getAttribute('max'); assert.ok(most < 100, `${most}`); assert.match(await p.locator('#finlab').innerText(), most ? /the most it will lend/ : /lends nothing/); assert.ok(await p.locator('[data-a=bid]').isDisabled(), 'an offer the company cannot pay is shut (#821)'); assert.match(await p.locator('[data-a=bid]').innerText(), /\$[\dkM.,]+ short/);
  assert.equal(await p.locator('#body .bad:visible').filter({ hasText: /short/ }).count(), 1, 'said once'); assert.match(await p.locator('#split').innerText(), /The company has \$100k\. \$[\dkM.,]+ short/); await fits('table'); await shot('table', '#split');

  // every choice says what it does
  const ev = game({ seed: 3, week: 60, hotels: 1 }, (s, h) => { s.ev = { i: G.EVI('A guest has a complaint'), h: h.id }; }); await load(ev); assert.match(await p.locator('#dlg .does').first().innerText(), /Cash -\$\d+; reputation \+4/); assert.equal(await p.locator('#dlg .does').count(), 2); await fits('event'); await shot('event');

  // marketing asks too, and a quarter closes with Continue
  const ad = game({ seed: 3, week: 60, hotels: 1 }); await load(ad); await hotel(ad); await p.locator('#body [data-a=adset]:not(:disabled)').first().click(); assert.equal(await p.locator('#dlg[open]').count(), 0, 'a small advert is one tap'); assert.ok(Object.values(G.mine(await saved())[0].promo).some(x => x.l)); await shot('ads', '.levels');
  await load(game({ seed: 3, week: 14, hotels: 1 }, s => { s.report = { w: 13, net: 1e4, rev: 1e5, now: 1.2e6, was: 1e6, grade: 'A', best: null, worst: null, riv: null }; })); assert.equal(await p.locator('#dlg [data-a=rok]').innerText(), 'Continue'); await p.click('#dlg [data-a=rok]'); await p.click('#goto'); await p.click('#body [data-v=money]').catch(() => { }); await shot('worth', '#mine'); await c.close();
}
// the app asks once about iCloud, right after the sign goes up. The web never does
for (const app of [true, false]) {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' }); if (app) await c.addInitScript(() => { localStorage.setItem('rtg-stats', 'off'); window.saves_ = 0; window.Capacitor = { Plugins: { CloudSave: { save: async () => { window.saves_++; return { at: Date.now() }; }, load: async () => ({ none: true }), remove: async () => ({}) } } }; });
  const p = await c.newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message)); await p.goto(URL_); await p.click('#title [data-a=play]'); await p.click('#dlg [data-a=fdok]');
  if (!app) { assert.equal(await p.locator('#dlg[open]').count(), 0); await c.close(); continue; }
  assert.match(await p.locator('#dlg').innerText(), /Save your games to iCloud\?/); if (SHOT) await p.screenshot({ path: `${SHOT}icloud-390-light.png` }); await p.click('#dlg [data-a=cloudyes]'); await p.waitForFunction(() => window.saves_ > 0 && localStorage.getItem('rtg-cloud') === 'on'); await p.locator('#toast').filter({ hasText: 'now save to iCloud' }).waitFor(); assert.equal(await p.evaluate(() => localStorage.getItem('rtg-cloud-asked')), '1'); await c.close();
}
await b.close(); assert.deepEqual(errs, []); console.log('Hotel and company results add up, shut prices say why, big spends ask first, choices say what they do.');
