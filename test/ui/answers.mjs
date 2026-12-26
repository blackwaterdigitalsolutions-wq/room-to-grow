// Offers get an answer the player can see, prices follow the terms, and costly choices ask first. Needs Chrome and a running "npm run dev".
import { pick } from '../tools/pick.mjs'; import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { run } from '../tools/bots.mjs'; import { game as G } from '../load.mjs';
const URL_ = process.env.URL || 'http://localhost:8787/', b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox'] }), errs = [];
let s; for (let i = 1; i < 40; i++) { s = run('full', i * 7919 + 3, 'normal', 'starlite', 150).s; if (!s.over && G.mine(s).length > 2) break; }
Object.assign(s, { ev: null, report: null, over: null }); s.co.you.cash = 9e7; s.me.cash = 4e6; s.co.mer.cool = 0; s.house.on = 1; if (!s.done.includes(10)) s.done.push(10); s.team.ops = { r: 'ops', k: 2, name: 'Nora Tan', pay: 900, face: 44 }; s.pool = [{ ...s.team.ops, k: 4, name: 'Luca Marsh', pay: 1500 }];
const h = s.hotels.find(h => h.o === 'ind' && s.cities.includes(G.cityOf(h))); h.cool = 0; h.work = null; const own = G.mine(s)[0]; own.work = null; own.mgr = true;
const p = await (await b.newContext({ reducedMotion: 'reduce', viewport: { width: 360, height: 740 } })).newPage(); p.setDefaultTimeout(5000); p.on('pageerror', e => errs.push(e.message)); await p.goto(URL_); await p.evaluate(x => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); }, JSON.stringify(s)); await p.reload(); await p.click('[data-a=play]');
const nav = async (k, sub) => { if (await p.locator('#x').isVisible()) await p.click('#x'); await p.click('#goto'); await p.click(k === 'hotel' ? `#body [data-a=sel][data-v="${own.id}"]` : `#body .tile[data-v=${k}]`); if (sub) await p.click(`#subs [data-v=${sub}]`); };
const inView = sel => p.evaluate(q => { const r = document.querySelector(q).getBoundingClientRect(), v = document.getElementById('body').getBoundingClientRect(); return r.top >= v.top - 1 && r.bottom <= v.bottom + 1; }, sel);
const heard = () => p.locator('#toast').textContent(), low = sel => p.locator(sel).evaluate(e => { e.value = e.min; e.dispatchEvent(new Event('input', { bubbles: true })); });
const want = async () => +(await p.locator('#body').innerText()).match(/, (\d+)% of value/)[1];
// talks
for (let c = 0; c < 3 && !await p.locator('#body [data-a=talk]').count(); c++) { if (c) await pick(p, '#pickcity', String(c)); await p.evaluate(id => document.querySelector(`#city [data-a=sel][data-v="${id}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), h.id); }
await p.click('#body [data-a=talk]'); const plain = await want(); await p.click('[data-a=term][data-v=staff]'); const terms = await want(); await p.click('[data-a=match]'); const at = +(await p.locator('#offlab').innerText()).match(/(\d+)% of value/)[1]; assert.equal(at, Math.min(150, Math.max(70, terms)), 'the price shown is the price matched'); assert.ok(terms <= plain, 'keeping the staff never raises the price');
await low('#offer'); await p.click('[data-a=bid]'); assert.ok(await inView('#reply'), 'the owner\'s answer is on screen'); assert.equal(await heard(), await p.locator('#reply').innerText());
for (let i = 0; i < 4 && await p.locator('[data-a=bid]').count(); i++) await p.click('[data-a=bid]'); assert.match(await heard(), /walked away/); assert.ok(await inView('#reply'), 'the walk-out is on screen');
// takeover
await nav('stocks', 'rivals'); assert.doesNotMatch(await p.locator('#body').innerText(), /Your goal is/); if (!s.co.mer.gone) { await p.click('[data-a=hopen][data-v="riv,mer"]'); await low('#hbid'); await p.click('[data-a=hbidgo]'); assert.match(await heard(), /board turned it down/); assert.ok(await inView('#reply'), 'the board\'s answer is on screen'); }
// a sitting department head
await nav('money', 'people'); await p.click('[data-a=hire][data-v="0"]'); assert.match(await p.locator('#dlg').innerText(), /Nora Tan.*leaves today and Luca Marsh/s); assert.match(await p.locator('#dlg').innerText(), /\$6,000 now/); await p.click('dialog [data-a=hireok]'); assert.match(await p.locator('#body').innerText(), /Luca Marsh\./);
// the rate switch and the forecast
await nav('hotel'); const sw = p.locator('[data-a=mgr]'); assert.equal(await sw.getAttribute('aria-checked'), 'true'); await sw.click(); assert.equal(await sw.getAttribute('aria-checked'), 'false'); assert.match(await p.locator('#ratefc').innerText(), /a week/);
await b.close(); assert.deepEqual(errs, []); console.log('Offers are answered on screen and costly choices ask first.');
