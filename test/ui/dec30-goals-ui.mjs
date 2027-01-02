// Real pages for the second batch of rtg-183 fixes (#730, #732, #733, #736, #739, #741, #748, #749, #754). SHOT=folder takes pictures.
import assert from 'node:assert/strict'; import { mkdirSync } from 'node:fs'; import { chromium } from 'playwright-core'; import { game as G } from '../load.mjs'; import { ready } from '../tools/ready.mjs';
const out = process.env.SHOT; if (out) mkdirSync(out, { recursive: true });
const named = s => { s.founder = { ...s.founder, n: 'Ann Lee', co: 'Lee Hotels', set: 1 }; s.ev = s.report = null; s.fresh = []; return s; };
const far = named(ready({ seed: 3, week: 46, hotels: 2, cash: 258e3, debt: 4e5, doneAll: false })); far.mode = 'story'; far.heard = 1; far.ch = 99; far.done = [0, 1, 2, 3, 14]; far.cities = [0];
const pick = G.farPick(far); assert.ok(pick && G.cityOf(pick.h) !== 0);
const talk = named(ready({ week: 31, hotels: 2, cash: 2e6, debt: 5e5 })), seller = talk.hotels.find(h => h.o === 'ind' && G.cityOf(h) === 0 && !h.work); seller.cool = 0; assert.ok(G.talkOpen(talk, seller));
const rich = named(ready({ week: 700, hotels: 4, cash: 1.2e9 })); rich.page = { k: 'bil', w: 670 }; rich.dest.on = 1;
const browser = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] });
const one = async (width, colorScheme) => {
  const ctx = await browser.newContext({ viewport: { width, height: width === 820 ? 1180 : 740 }, deviceScaleFactor: out ? 2 : 1, colorScheme, reducedMotion: 'reduce' }), p = await ctx.newPage(), errors = [], tag = `${width} ${colorScheme}`; p.setDefaultTimeout(20000); p.on('pageerror', e => errors.push(e.message));
  const body = p.locator('#body'), text = () => body.innerText(), saved = () => p.evaluate(() => JSON.parse(localStorage.getItem('roomtogrow1')));
  const shot = async n => { assert.ok(await body.evaluate(e => e.scrollWidth <= e.clientWidth + 1), `${n} is too wide at ${tag}`); if (out && width !== 360) { await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: `${out}/${n}-${width === 390 ? 'phone' : 'ipad'}-${colorScheme}.jpg`, type: 'jpeg', quality: 80, animations: 'disabled' }); } };
  const load = async (s, tip) => { await p.goto(process.env.URL || 'http://localhost:8787/'); await p.evaluate(([x, tip]) => { localStorage.clear(); if (!tip) localStorage.setItem('rtg-turn-tip', '1'); localStorage.setItem('roomtogrow1', x); }, [JSON.stringify(s), tip]); await p.reload(); await p.click('[data-a=play]'); };
  // 730 and 736: the card says what the figure is, and opens the hotel it names
  await load(far, true); assert.match(await p.locator('#goal .gp>i').innerText(), /[a-z]{2}/); assert.doesNotMatch(await p.locator('#goal .gp').innerText(), /%/); assert.doesNotMatch(await p.locator('#goal .gh').innerText(), /as little as 12%/); assert.match(await p.locator('#goal .gh').innerText(), /company needs/); await shot('goal-card');
  // 732: the tip about the map stays on the map
  if (width < 600) assert.match(await p.locator('#toast.on').innerText(), /sideways/); await p.click('#goto'); assert.equal(await p.locator('#toast.on').count(), 0, 'map tip over a page');
  const top0 = await body.evaluate(e => e.getBoundingClientRect().top); await p.evaluate(() => { const e = document.getElementById('toast'); e.inert = false; e.textContent = 'Someone set off the sprinklers.'; e.classList.add('on'); });
  assert.equal(await body.evaluate(e => e.getBoundingClientRect().top), top0, 'a message moves the page'); assert.ok(await p.evaluate(() => document.getElementById('toast').getBoundingClientRect().top >= document.getElementById('body').getBoundingClientRect().bottom - 1), 'a message covers the page'); await shot('message');
  await p.click('#x'); await p.click('#goal'); assert.equal(await p.locator('#head').innerText(), pick.h.name); assert.ok(await p.locator(`#body [data-a=office][data-v="${G.cityOf(pick.h)}"]`).count()); await shot('goal-hotel');
  await p.locator('#body [data-a=office]').first().click(); await p.locator('#dlg[open] [data-a=sure]').click({ timeout: 1500 }).catch(() => { }); assert.equal(await p.locator('#head').innerText(), pick.h.name); assert.ok(await p.locator('#body [data-a=talk]').count());
  // 739: back to where you were on Company, and a place opens on the tab you left
  await load(talk); await p.click('#goto'); const bank = p.locator('#body .tile[data-v=bank]'); await bank.scrollIntoViewIfNeeded(); await body.evaluate(e => { e.scrollTop += 60; }); const y = await body.evaluate(e => e.scrollTop); assert.ok(y > 0);
  await bank.evaluate(e => e.click()); await p.click('#subs [data-v=repay]'); await p.click('#hub-back'); assert.ok(Math.abs(await body.evaluate(e => e.scrollTop) - y) < 2, 'Company forgot its place'); await bank.evaluate(e => e.click()); assert.equal(await p.locator('#subs [data-v=repay]').getAttribute('aria-current'), 'page');
  // 733: the terms are there after a reload, so Match their price still counts them
  await p.click('#x'); const open = async () => { await p.click('#goto'); await p.click(`#body [data-a=sel][data-v="${seller.id}"]`); }; await open(); await p.click('#body [data-a=term][data-v=name]'); await p.click('#body [data-a=match]'); const off = await p.locator('#offlab').innerText();
  await p.reload(); await p.click('[data-a=play]'); await open(); assert.equal(await p.locator('#body [data-a=term][data-v=name]').getAttribute('aria-pressed'), 'true'); assert.equal(await p.locator('#offlab').innerText(), off); await p.click('#body [data-a=match]'); assert.equal(await p.locator('#offlab').innerText(), off); await shot('talk');
  // 749: Escape counts as seen
  await load(rich); await p.waitForSelector('#moment'); await p.keyboard.press('Escape'); assert.equal(await p.locator('#dlg[open]').count(), 0); assert.equal((await saved()).page, null); await p.click('#goto'); assert.equal(await p.locator('#dlg[open]').count(), 0);
  // 748: every name on the destinations map is whole, on the whole map and close up on each one
  await p.evaluate(() => document.querySelector('#body .tile[data-v=dest]').click()); const cut = () => p.evaluate(() => { const w = document.querySelector('.destmap .mapview').getBoundingClientRect(); return [...document.querySelectorAll('.destmap .pin :is(b,span)')].filter(e => { const r = e.getBoundingClientRect(); return r.left < w.left || r.right > w.right; }).map(e => e.textContent); });
  assert.deepEqual(await cut(), []); for (const k of G.DESTKEYS) { await p.evaluate(k => document.querySelector(`.destmap .pin[data-v="${k}"]`)?.click(), k); assert.deepEqual(await cut(), [], `${k} at ${tag}`); if (await p.locator('.mapcard').count()) { if (k === 'splash') await shot('dest-map'); await p.click('.mapcard button:not(.go)'); } }
  // 754: the keyboard starts at the top bar, in reading order, with a ring at each stop
  await load(talk); await p.reload(); await p.focus('#title [data-a=play]'); await p.keyboard.press('Enter'); const at = () => p.evaluate(() => { const e = document.activeElement, c = getComputedStyle(e); return { id: e.id, ring: c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) > 0 }; }), seen = [await at()]; for (let i = 0; i < 60 && seen.at(-1).id !== 'next'; i++) { await p.keyboard.press('Tab'); seen.push(await at()); }
  const ids = seen.map(x => x.id); assert.equal(ids[0], 'stats'); assert.ok(ids.indexOf('menu') < ids.indexOf('goal') || !ids.includes('goal')); assert.equal(ids.at(-1), 'next'); assert.deepEqual(seen.filter(x => !x.ring), [], `no ring at ${tag}`);
  assert.deepEqual(errors, []); await ctx.close();
};
try { for (const w of [360, 390, 820]) await Promise.all(['light', 'dark'].map(c => one(w, c))); } finally { await browser.close(); }
console.log('Dec 30, second batch: goals, messages, saved offers, places, moments, map names and keyboard order.');
