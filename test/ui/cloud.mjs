// Save to iCloud in the iPhone and iPad app, with a stand-in for Apple's side that follows the rules of ios/App/App/CloudSave.swift. Two devices share it.
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { ready } from '../tools/ready.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox'] }), errs = [], URL_ = process.env.URL || 'http://localhost:8787/', shot = process.env.SHOT;
const game = week => { const s = ready({ week }); s.fresh = []; s.founder.set = 1; s.ch = 99; return JSON.stringify(s); };
let box = null, fail = '', lose = false, saves = 0; // lose: the save arrives, but the answer does not
const ck = async (k, o) => {
  if (fail) return { code: fail };
  if (k === 'remove') { box = null; return {}; }
  if (k === 'load') return box ? { ...box } : { none: true };
  if (box ? !o.known.includes(box.rev) : !o.create) return box ? { clash: true } : { gone: true };
  box = { rev: o.rev, at: Date.now(), data: o.data }; saves++; if (lose) { lose = false; return { code: 'network' }; } return { at: box.at };
};
const device = async (set, { width = 360, height = 740, scheme = 'light', app = true, scale = 1 } = {}) => {
  const c = await b.newContext({ viewport: { width, height }, reducedMotion: 'reduce', colorScheme: scheme, deviceScaleFactor: scale }); if (app) { await c.exposeFunction('ck_', ck); await c.addInitScript(() => { localStorage.setItem('rtg-stats', 'off'); /* the app sends play stats to the live server, and a test must not */ const f = k => async o => { const r = await window.ck_(k, o); if (r.code) throw Object.assign(new Error('no'), { code: r.code }); return r; }; window.Capacitor = { Plugins: { CloudSave: { save: f('save'), load: f('load'), remove: f('remove') } } }; }); }
  const p = await c.newPage(); p.setDefaultTimeout(6000); p.on('pageerror', e => errs.push(e.message)); await p.goto(URL_); await p.evaluate(set => { localStorage.clear(); localStorage.setItem('rtg-3d', 'off'); for (const k in set) localStorage.setItem(k, set[k]); }, set); await p.reload(); return p;
};
const get = (p, k) => p.evaluate(k => localStorage.getItem(k), k), week = async (p, n = 1) => { const t = await get(p, 'roomtogrow' + n); return t && JSON.parse(t).week; }, there = () => JSON.parse(box.data).slots[1].week, menu = async p => { if (!await p.locator('#cloudline').count()) await p.click('#title:visible [data-a=menu], #menu:visible'); };
const line = (p, t) => p.locator('#cloudline').filter({ hasText: t }).waitFor(), fits = async p => assert.ok(await p.evaluate(() => [...document.querySelectorAll('#title, #body, dialog[open]')].every(e => e.scrollWidth <= e.clientWidth + 1)), 'too wide');
const asks = p => p.locator('dialog[open]').filter({ hasText: 'Which games do you want to keep' }).waitFor(), until = async (f, t) => { for (let i = 0; i < 60; i++) { if (await f()) return; await new Promise(r => setTimeout(r, 50)); } assert.fail(t); };
const hide = (p, on) => p.evaluate(on => { Object.defineProperty(document, 'hidden', { configurable: true, value: on }); document.dispatchEvent(new Event('visibilitychange')); }, on);
const change = (p, w) => p.evaluate(w => { const s = JSON.parse(localStorage.getItem('roomtogrow1')); s.week = w; localStorage.setItem('roomtogrow1', JSON.stringify(s)); }, w).then(() => p.reload());

// on the web there is no switch, and nothing else changed
{ const p = await device({ roomtogrow1: game(12) }, { app: false }); await p.click('#title [data-a=menu]'); await p.locator('#synccode').waitFor(); assert.equal(await p.locator('[data-a=cloud]').count(), 0); await p.context().close(); }

// off until asked, then it saves, says when, and saves again as the player leaves
const one = await device({ roomtogrow1: game(12), roomtogrow2: game(40) }); await menu(one); await line(one, 'your own iCloud'); assert.equal(saves, 0); await fits(one);
await one.click('[data-a=cloud]'); await line(one, 'Last saved to iCloud'); assert.equal(there(), 12); assert.equal(await one.locator('#synccode').count(), 0, 'one or the other'); await fits(one);
{ const n = saves; await hide(one, true); await until(() => saves > n, 'saves on leaving'); await hide(one, false); await until(() => saves > n + 1, 'and looks again on coming back'); }

// a second device asks before anything changes. Later means later
const two = await device({ roomtogrow1: game(3) }, { width: 390, scheme: 'dark' }); await menu(two); await two.click('[data-a=cloud]'); await asks(two); await fits(two); assert.match(await two.locator('dialog[open]').innerText(), /week 12, week 40.*week 3\./);
await two.click('dialog [data-a=x]'); assert.equal(await week(two), 3); assert.equal(there(), 12); assert.equal(await two.locator('[data-a=cloud]').getAttribute('aria-checked'), 'false');
await two.click('[data-a=cloud]'); await asks(two); await two.click('dialog [data-a=cloudtake]'); await until(async () => await week(two) === 12, 'the games came over'); assert.equal(await week(two, 2), 40); await until(async () => await get(two, 'rtg-cloud') === 'on', 'on');

// play on the second, then open the first: it asks by itself, and playing on meanwhile never writes over the other games
await change(two, 20); await until(() => there() === 20, 'saved from the second'); await change(one, 15); await asks(one); assert.equal(there(), 20); await one.click('dialog [data-a=x]');
{ const n = saves; await hide(one, true); await one.waitForTimeout(300); assert.equal(saves, n); assert.equal(there(), 20); await hide(one, false); await asks(one); await one.click('dialog [data-a=x]'); }
await menu(one); await line(one, 'waits until you choose'); await fits(one); await one.click('[data-a=cloudpick]'); await asks(one); await one.click('dialog [data-a=cloudkeep]'); await line(one, 'Last saved'); assert.equal(there(), 15); assert.equal(await week(one), 15);

// an answer that got lost is not another device
lose = true; await change(one, 16); await until(() => there() === 16, 'arrived'); await change(one, 17); await until(() => there() === 17, 'and goes on without asking'); assert.equal(await one.locator('dialog[open]').count(), 0);

// every reason it cannot save is said in words, and the switch stays on
await menu(one); for (const [k, t] of [['full', 'storage is full'], ['network', 'No connection'], ['account', 'not signed in'], ['odd', 'did not answer']]) { fail = k; await hide(one, true); await line(one, t); await fits(one); } fail = ''; await hide(one, false); await line(one, 'Last saved');

// games that would not open here are never taken, and never written over
{ const was = box; box = { ...box, rev: 'other', data: JSON.stringify({ slots: { 1: { week: 9, v: 999 }, 2: null, 3: null }, slot: 1 }) }; await hide(one, false); await asks(one); await one.click('dialog [data-a=cloudtake]'); await one.waitForTimeout(200); assert.equal(await week(one), 17); assert.equal(box.rev, 'other'); box = { ...box, data: '{' }; await one.click('[data-a=cloudpick]'); await line(one, 'would not open here'); box = was; await hide(one, false); await line(one, 'Last saved'); }

// a game here that will not open is not sent, so the good copy in iCloud stays
{ const p = await device({ roomtogrow1: game(5).slice(0, -60), 'rtg-cloud': 'on', 'rtg-cloud-rev': box.rev }), n = saves; await menu(p); await line(p, 'would not open'); assert.equal(saves, n); await p.click('[data-a=cloudpick]'); await asks(p); await p.click('dialog [data-a=cloudtake]'); await until(async () => await week(p) === 17, 'back from iCloud'); assert.equal(await get(p, 'rtg-sync-hold'), null); await p.context().close(); }

// turned off with the copy left there, then on again: the same games, so nothing to ask
await menu(one); await one.click('[data-a=cloud]'); await one.click('dialog [data-a=cloudoff]'); await line(one, 'your own iCloud'); assert.ok(box); await one.click('[data-a=cloud]'); await line(one, 'Last saved'); assert.equal(await one.locator('dialog[open]').count(), 0);
// turned off and deleted: the other device stops too, keeps its games and does not put the copy back
await one.click('[data-a=cloud]'); await fits(one); await one.click('dialog [data-a=cloudwipe]'); await until(() => !box, 'deleted'); await line(one, 'your own iCloud');
await two.reload(); await until(async () => await get(two, 'rtg-cloud') === 'off', 'off on the other device'); assert.equal(box, null); assert.equal(await week(two), 20); await menu(two); await line(two, 'was deleted');

// with a sync code on, the switch steps aside
{ const p = await device({ roomtogrow1: game(5), 'rtg-sync-code': 'RTG-AAAA-BBBB-CCCC' }); await p.click('#title [data-a=menu]'); await p.getByText('turn sync off below first').waitFor(); assert.equal(await p.locator('[data-a=cloud]').count(), 0); await fits(p); await p.context().close(); }

// the weekly challenge stays out of iCloud: playing it, leaving the app and coming back send nothing, and the player's own game still saves there afterwards
{ box = null; const p = await device({ roomtogrow1: game(12) }); await menu(p); await p.click('[data-a=cloud]'); await line(p, 'Last saved'); await p.reload(); await until(() => box && there() === 12, 'on'); await p.waitForTimeout(300);
  const own = await get(p, 'roomtogrow1'), n = saves; await p.click('#title [data-a=weeklyopen]'); await p.click('[data-a=weeklyplay]'); await p.click('#next');
  box = { ...box, rev: 'elsewhere', data: JSON.stringify({ slots: { 1: JSON.parse(game(20)), 2: null, 3: null }, slot: 1 }) }; for (const on of [true, false]) { await hide(p, on); await p.waitForTimeout(300); } assert.equal(saves, n, 'nothing sent'); assert.equal(await get(p, 'roomtogrow1'), own); assert.equal(await p.getByText('Which games do you want to keep').count(), 0, 'nothing asked');
  await p.reload(); await asks(p); assert.equal(await week(p), 12); await p.click('dialog [data-a=cloudkeep]'); await until(() => saves > n, 'own games save again'); assert.equal(there(), 12); await p.context().close(); }

if (shot) for (const [n, width, height] of [['phone', 390, 844], ['ipad', 820, 1180]]) for (const scheme of ['light', 'dark']) { box = null; const o = { width, height, scheme, scale: 2 }, p = await device({ roomtogrow1: game(212), roomtogrow2: game(48) }, o); await menu(p); await p.click('[data-a=cloud]'); await line(p, 'Last saved'); await p.evaluate(() => document.getElementById('saves').scrollIntoView()); await p.waitForTimeout(400); await p.screenshot({ path: `${shot}/cloud-${n}-${scheme}.png` }); await p.context().close(); const q = await device({ roomtogrow1: game(9) }, o); await menu(q); await q.click('[data-a=cloud]'); await asks(q); await q.waitForTimeout(400); await q.screenshot({ path: `${shot}/ask-${n}-${scheme}.png` }); await q.context().close(); }
await b.close(); assert.deepEqual(errs, []); console.log('iCloud: two devices, no game lost');
