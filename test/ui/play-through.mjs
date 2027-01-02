// Slips found by playing the whole game through (#396, #398 to #400, #402, #403, #405 to #407). Needs Chrome and a running "npm run dev".
import { yes } from '../tools/yes.mjs'; import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { ready } from '../tools/ready.mjs'; import { game as G } from '../load.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [], shots = process.env.SHOT, URL_ = process.env.URL || 'http://localhost:8787/';
const base = (o = {}) => { const s = ready({ seed: 3, week: 200, hotels: 8, away: 2, cash: 5e7, ...o }); s.mode = 'story'; s.house.on = 1; s.co.mer.cool = 0; G.setFounder(s, { n: 'Ann Lee', co: 'Porter and Daughters' }); Object.assign(s, { ev: null, report: null, fresh: [] }); return s; };
for (const [width, height, colorScheme] of [[360, 740, 'light'], [390, 844, 'dark'], [820, 1180, 'light'], [820, 1180, 'dark']]) {
  const p = await (await b.newContext({ viewport: { width, height }, colorScheme, reducedMotion: 'reduce', deviceScaleFactor: shots ? 2 : 1 })).newPage(), at = `${width} ${colorScheme}`; p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
  const shot = n => shots ? p.screenshot({ path: `${shots}${n}-${width}-${colorScheme}.png` }) : 0, fits = async () => assert.equal(await p.evaluate(() => { const y = document.querySelector('#body'); return y.scrollWidth > y.clientWidth; }), false, at);
  const load = async (s, badges = true) => { await p.goto(URL_); await p.evaluate(([x, k]) => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); if (k) localStorage.setItem('roomtogrow-badges', k); }, [JSON.stringify(s), badges ? JSON.stringify(G.BADGE.map(x => x[0])) : '']); await p.reload(); await p.click('[data-a=play]'); }, go = async (v, tab) => { if (await p.locator('#x').isVisible()) await p.click('#x'); await p.click('#goto'); await p.click(v === 'hotel' ? '#body [data-a=tab][data-v=hotel]' : `#body .tile[data-v=${v}]`); if (tab) await p.click(`#subs [data-v=${tab}]`); };
  const toast = () => p.locator('#toast').innerText();

  // the weekly challenge ends, so it never says there is no finish line (#398)
  await p.goto(URL_); assert.match(await p.locator('.goal-line').innerText(), /by the end of year 4/); await p.click('[data-a=weeklyopen]'); assert.match(await p.locator('#title').innerText(), /You have 52 weeks/); assert.doesNotMatch(await p.locator('#title').innerText(), /no finish line/); await shot('challenge');

  // week 1 has no last week (#403)
  const one = G.newGame(3, 'normal', 'starlite', 2, 'story'); G.setFounder(one, { n: 'Ann Lee' }); await load(one); await p.click('#goto'); if (!await p.locator('#body [data-a=sel]').count()) await p.click('#body .tile[data-v=hotel]'); else await p.locator('#body [data-a=sel]').first().click();
  assert.match(await p.locator('#body .figs').first().innerText(), /Expected this week/); assert.doesNotMatch(await p.locator('#body').innerText(), /Made last week/); await fits(); await shot('week1');

  // Forecasts are not historical earnings, including during a first-week refresh (#433).
  assert.ok(G.doWork(one,G.mine(one)[0],'refresh')); await load(one); await p.click('#goto');
  assert.match(await p.locator('#body').innerText(), /Forecast/); await p.locator('#body [data-a=sel]').first().click();
  const first = await p.locator('#body .figs').first().innerText();
  assert.match(first, /Available rooms expected full/);
  const forecast = await p.locator('#ratefc').innerText();
  assert.ok(first.includes(forecast.match(/\$[\d,.]+[kM]?/)[0]), first + ' vs ' + forecast);
  await fits();

  // Current-quarter allowance, cash and due week agree with the estimated bill (#425).
  const tx = base({week:104}); tx.tax.free=250000; tx.tax.loss=4542; tx.bk.cur.rev=268542;
  await load(tx); await go('hq', 'money');
  const tax = await p.locator('#body p').filter({hasText:'Company tax ('}).innerText();
  assert.match(tax, /estimated so far/); assert.match(tax, /bill comes in week \d+/);
  assert.match(tax, /money is still in company cash/); assert.match(tax, /company's life/);
  assert.doesNotMatch(tax, /allowance remains|earlier losses still to use|set aside/); await fits();

  // two purchases in a row: each message is about its own press, and badges share one line (#402)
  const s = base(); await load(s, false); await go('public', 'buyouts'); const firms = (await p.locator('[data-a=hpick][data-v^=firm]').evaluateAll(a => a.map(x => x.dataset.v.split(',')[1]))).slice(0, 2), said = [];
  for (const k of firms) { await p.click(`[data-a=hpick][data-v="firm,${k}"]`); if (k === firms[0]) assert.doesNotMatch(await p.locator('#body').innerText(), /Full price/); await p.click('[data-a=hfirm]'); await yes(p); said.push(await toast()); if (k === firms[0]) await shot('message'); }
  const name = k => G.OUTFIT[k].n; assert.match(said[0], new RegExp(name(firms[0])), at); assert.match(said[0], /New badges?: /); assert.ok(said[0].match(/New badge/g).length === 1, said[0]); assert.match(said[1], new RegExp(name(firms[1])), at); assert.doesNotMatch(said[1], new RegExp(name(firms[0])), at);
  // a tap that does nothing newsworthy leaves the message alone, and Next week still sums up the week
  await p.click('[data-a=hpick][data-v="riv,mer"]'); assert.equal(await toast(), said[1]);

  // the offer has a plain name and a hint of what the board wants, and the hint is honest (#396)
  const [lo, hi] = G.boardRange(s, 'mer'); assert.match(await p.locator('#hwant').innerText(), new RegExp(`likely to want ${lo}% to ${hi}%`)); assert.match(await p.locator('#hbidsum').innerText(), /Shares at 115% of net worth/); assert.doesNotMatch(await p.locator('#body').innerText(), /Full price/); await fits(); await p.locator('#hbid').scrollIntoViewIfNeeded(); await shot('offer');

  // another city's ruin opens at the top, under its own city, with the focus on the heading (#400)
  await go('mark'); const here = await p.locator('#subhead').innerText(), other = p.locator('#body [data-a=markin]').first(); await other.scrollIntoViewIfNeeded(); const c = +await other.getAttribute('data-v'); await other.focus(); await p.keyboard.press('Enter');
  assert.equal(await p.locator('#subhead').innerText(), G.CITY[c].n); assert.notEqual(here, G.CITY[c].n); assert.equal(await p.evaluate(() => document.querySelector('#body').scrollTop), 0, at); assert.equal(await p.evaluate(() => document.activeElement.id), 'head'); assert.match(await p.locator('.marksay').innerText(), new RegExp(G.LEGENDS[c].n)); await shot('landmark');

  // the company menu stays open while you work in it, and All hotels is always the list (#406). Its heading keeps the count apart (#407)
  await go('hotel'); await p.click('[data-a=stdshow][data-v="1"]'); await p.click('[data-a=std][data-v="surge,20"]'); assert.equal(await p.locator('#head').innerText(), 'Company menu');
  const gap = await p.evaluate(() => { const h = [...document.querySelectorAll('.menucard h3')].find(x => /Signatures/.test(x.textContent)), r = document.createRange(); r.selectNodeContents(h.firstChild); h.scrollIntoView(); return [h.querySelector('em').getBoundingClientRect().left - r.getBoundingClientRect().right, getComputedStyle(h.querySelector('em')).fontStyle]; }); assert.ok(gap[0] >= 12 && gap[1] === 'normal', `${at} ${gap}`); await fits(); if (shots) await p.waitForTimeout(4000); await shot('menu');
  await go('hotel'); assert.equal(await p.locator('#head').innerText(), 'Your hotels'); await p.click('[data-a=stdshow][data-v="1"]'); await go('hotel'); assert.equal(await p.locator('#head').innerText(), 'Your hotels');

  // weekly upkeep counts the estate (#405)
  const e = base(); e.me.cash = 5e6; G.buyEstate(e); e.fresh = []; await load(e); await go('you', 'shop'); assert.match(await p.locator('#body .figs').innerText(), new RegExp(`Weekly upkeep\\s+\\${G.usd(G.estateUpkeep(e))}`)); await fits(); await shot('upkeep');

  // a new hotel is empty while it is built, and the brand box holds the whole company name (#407)
  const n = base(); let h = null; for (let i = 0; i < 5 && !h; i++) h = G.build(n, 'you', 0, i, 1, 'Test House'); assert.ok(h); n.fresh = []; G.mine(n)[0].rep = 75; await load(n); await go('hotel'); await p.click(`#body [data-a=sel][data-v="${h.id}"]`); assert.match(await p.locator('#body').innerText(), /Rooms full\s+0%/i); await shot('building');
  await go('hq', 'team'); assert.equal(await p.locator('#brandname').inputValue(), 'Porter and Daughters'); await fits(); await p.close();
}
// sideways, the goal sits under the name and clear of every edge (#399)
for (const [width, height, colorScheme] of [[844, 390, 'light'], [844, 390, 'dark'], [568, 320, 'light'], [1180, 820, 'light']]) {
  const p = await (await b.newContext({ viewport: { width, height }, colorScheme, reducedMotion: 'reduce', deviceScaleFactor: shots ? 2 : 1 })).newPage(); await p.goto(URL_); await p.waitForLoadState('networkidle'); if (shots) await p.screenshot({ path: `${shots}title-${width}-${colorScheme}.png` });
  const m = await p.evaluate(() => { const box = (e, r = document.createRange()) => { r.selectNodeContents(e); return r.getBoundingClientRect(); }, t = document.querySelector('#title'), g = box(t.querySelector('.goal-line')), h = box(t.querySelector('h1')), k = t.querySelector('.picks').getBoundingClientRect(), a = t.querySelector('.cover').getBoundingClientRect(); return { under: g.top - h.top, left: g.left - h.left, side: a.left - g.right, top: h.top, menu: k.top - g.bottom, over: t.scrollHeight - t.clientHeight, art: a.height - t.clientHeight, low: Math.max(...[...t.querySelectorAll('button')].map(e => e.getBoundingClientRect().bottom)) - innerHeight }; });
  assert.ok(m.under > 20 && Math.abs(m.left) < 8 && m.side >= 0 && m.menu >= 0 && m.over <= 0 && m.low <= 0 && Math.abs(m.art) < 1, `${width} x ${height}: ${JSON.stringify(m)}`); await p.close();
}
await b.close(); assert.deepEqual(errs, []); console.log('The slips from the long play-through stay fixed.');
