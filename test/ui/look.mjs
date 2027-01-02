// Walks every place in a long game and checks what a person would notice: faint text, small buttons, cut-off words and anything outside its column.
// Then checks that the things players could not find or read before are where they should be.
import { yes } from '../tools/yes.mjs'; import { chromium } from 'playwright-core'; import assert from 'node:assert/strict'; import { bots } from '../tools/bots.mjs'; import { game as G } from '../load.mjs';
const URL_ = process.env.URL || 'http://localhost:8787/', errs = [];
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] });
const s = G.newGame(777, 'normal', 'starlite');
for (let i = 0; i < 110; i++) { if (i % 26 === 0) { s.co.you.cash += 9e6; s.me.cash += 1e6; } if (i > 30) for (const c of [1, 2, 5]) G.openCity(s, c); bots.full(s); G.step(s); s.report = null; if (s.ev) G.resolve(s, 0); s.over = null; }
Object.assign(s, { ev: null, report: null, over: null, fresh: [] }); s.founder = { ...s.founder, set: 1, n: 'Sam Lee', co: 'Lee Hotels' };
for (const h of G.mine(s)) if (!h.gm && s.gms.length) { s.co.you.cash += 1e5; G.hireGm(s, h, 0); }
s.done = s.done.filter(i => G.GO[i].at !== 'heads'); for (const k in s.team) s.team[k] = null;
const check = () => {
  const out = [], px = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), rgb = c => { if (/^rgb/.test(c)) return c; px.canvas.width = 1; px.fillStyle = c; px.fillRect(0, 0, 1, 1); const d = px.getImageData(0, 0, 1, 1).data; return `rgba(${d[0]}, ${d[1]}, ${d[2]}, ${d[3] / 255})`; } /* newer color formats, as they are painted */, lum = c => { const m = rgb(c).match(/[\d.]+/g).map(Number), a = m.slice(0, 3).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return [.2126 * a[0] + .7152 * a[1] + .0722 * a[2], m[3] ?? 1]; };
  const back = e => { for (; e; e = e.parentElement) { const c = getComputedStyle(e); if (c.backgroundImage !== 'none') return null; const [l, a] = lum(c.backgroundColor); if (a > .95) return l; } return null; };
  const box = document.getElementById('body').getBoundingClientRect();
  for (const e of document.querySelectorAll('#sheet *')) {
    if (e.closest('svg') || !e.offsetParent || e.closest('.vh')) continue; const r = e.getBoundingClientRect(), c = getComputedStyle(e), t = (e.textContent || e.id).trim().slice(0, 40); if (!r.width) continue;
    if (e.matches('button,select,input:not([type=range])') && r.height < 43.5) out.push(`small button: ${t}`);
    if (r.right > box.right + 1 && !e.parentElement.closest('.carrow') /* the next cars wait off to the side, to be swiped to; the row itself must still fit */) out.push(`past the edge: ${t}`);
    if (e.children.length || !e.textContent.trim()) continue; const p = e.parentElement.getBoundingClientRect();
    if (r.right > p.right + 2 || r.left < p.left - 2) out.push(`outside its column: ${t}`);
    if (e.closest(':disabled,.locked')) continue; const l = back(e); if (l === null) continue;
    const [f] = lum(c.color), k = (Math.max(l, f) + .05) / (Math.min(l, f) + .05), z = parseFloat(c.fontSize), big = z >= 24 || z >= 18.6 && +c.fontWeight >= 700; if (k < (big ? 3 : 4.5)) out.push(`faint ${k.toFixed(1)}: ${t}`);
  }
  return [...new Set(out)];
};
const open = async (scheme, width = 360) => {
  const p = await (await b.newContext({ viewport: { width, height: 740 }, colorScheme: scheme, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
  await p.goto(URL_); await p.evaluate(x => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); }, JSON.stringify(s)); await p.reload(); await p.click('[data-a=play]'); return p;
};
const list = async p => { if (await p.locator('#x').isVisible()) await p.click('#x'); await p.click('#goto'); }, sub = (p, v) => p.click(`#subs [data-v="${v}"]`), tile = async (p, v) => { await list(p); await p.click(`.tile[data-v="${v}"]`); };
await Promise.all(['light', 'dark'].map(async scheme => {
  const p = await open(scheme), look = async n => { const bad = await p.evaluate(check); if (bad.length) errs.push(`${scheme}, ${n}: ${bad.slice(0, 4).join('; ')}`); };
  await list(p); await look('go to'); let n = 0;
  for (const t of await p.evaluate(() => [...document.querySelectorAll('.tile:not(.locked)')].map(x => x.dataset.v))) {
    await tile(p, t); const subs = await p.evaluate(() => [...document.querySelectorAll('#subs button:not(.locked)')].map(x => x.dataset.v)); if (!subs.length) { await look(t); n++; }
    for (const q of subs) { if (!await p.locator(`#subs [data-v="${q}"]`).count()) await tile(p, t); /* Companies opens the investment house (#803) */ await sub(p, q); await look(`${t} ${q}`); n++; }
  }
  assert.ok(n > 18, `only ${n} screens were checked`);
  await list(p); if (await p.locator('.gorow[data-a=inncity]').count()) await p.locator('.gorow[data-a=inncity]').first().click(); await p.locator('#body [data-a=sel]').first().click(); for (const q of await p.evaluate(() => [...document.querySelectorAll('#subs button')].map(x => x.dataset.v))) { await sub(p, q); await look(`hotel ${q}`); }
  await p.click('#x'); await p.click('#menu'); await look('menu'); await p.close();
}));
const p = await open('light'), body = p.locator('#body');
// managers: one short row each, unhappiest first, and Manage opens that hotel's staff page
await tile(p, 'hq'); await sub(p, 'people'); const gms = G.mine(s).filter(h => h.gm).sort((a, z) => a.gm.mood - z.gm.mood); assert.ok(gms.length > 2);
assert.equal(await body.locator('.gm').count(), 0); await body.locator('[data-a=visit]').first().click(); assert.equal(await p.locator('#head').textContent(), gms[0].name); await body.locator(".idcard").waitFor();
// the department head goal lands on the department heads
await list(p); await p.click('.gogoal'); await p.waitForFunction(() => document.activeElement?.id === 'heads');
// each city shows its price on the button
await tile(p, 'deals'); await sub(p, 'cities'); for (const t of await body.locator('[data-a=office]').allTextContents()) assert.match(t, /^Open, \$/);
// goals: the next few, and the rest on request
await tile(p, 'goals'); await sub(p, 'goals'); const some = await body.locator('.goalrow').count(); assert.ok(some <= 6); await body.locator('[data-a=allgoals]').click(); assert.ok(await body.locator('.goalrow').count() > some);
// the bank offers the full amount, and the loan is that amount
await tile(p, 'bank'); await p.click('#subs [data-v=credit]'); const top_ = body.locator('[data-a=moneymost][data-v=borrow]'); if (await top_.count()) { await top_.click(); const most = body.locator('#money-result-borrow [data-a=borrow]'), v = +await most.getAttribute('data-v'), was = await p.evaluate(() => JSON.parse(localStorage.getItem('roomtogrow1')).co.you.debt); await most.click(); await yes(p); await p.waitForFunction(([w, x]) => Math.abs(JSON.parse(localStorage.getItem('roomtogrow1')).co.you.debt - w - x) < 1, [was, v]); }
// a wrong sync code is answered beside the sync box, a wrong save code beside the save box
if (await p.locator('#x').isVisible()) await p.click('#x'); await p.click('#menu'); await p.fill('#synccode', 'nope'); await p.click('[data-a=syncjoin]'); assert.equal(await p.evaluate(() => document.getElementById('codemsg').previousElementSibling.id), 'syncbox');
await p.fill('#code', 'nope'); await p.click('[data-a=loadcode]'); await p.waitForFunction(() => document.getElementById('codemsg').previousElementSibling.id === 'codebox');
await b.close(); assert.deepEqual(errs, []); console.log('Every place reads clearly in light and dark, and things are where players look for them.');
