// Without 3D the city is a list: nothing floats over it, and team lead candidates show their worth after pay. Needs Chrome and a running "npm run dev".
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { game as G } from '../load.mjs'; import { ready } from '../tools/ready.mjs'; import { no3d } from '../tools/no3d.mjs';
const URL_ = process.env.URL || 'http://localhost:8787/', SHOT = process.env.SHOT, errs = [], b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] });
const fresh = ready({ seed: 7922, week: 2, hotels: 1, cash: 4e5 }), s = ready({ seed: 7922, week: 121, hotels: 3, away: 1, debt: 5e6, mgrs: true });
for (const x of [fresh, s]) Object.assign(x, { ev: null, report: null, over: null, fresh: [], told: 1 });
const h = G.mine(s)[0]; Object.assign(h, { work: null, gm: null, crew: {} });
G.newLeads(s); s.crew.pool = [[1.5, 5000], [9, 1]].map(([k, pay]) => ({ ...s.crew.pool[0], r: 'desk', k, pay })); // one who can never pay their way, one nearly free
const open = async (state, width, height, colorScheme) => {
  const p = await (await b.newContext({ reducedMotion: 'reduce', colorScheme, viewport: { width, height }, deviceScaleFactor: SHOT ? 2 : 1 })).newPage(); p.setDefaultTimeout(10000); p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(no3d);
  await p.goto(URL_); await p.evaluate(x => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); localStorage.setItem('rtg-tips', '["hotel","people","hall"]'); }, JSON.stringify(state)); await p.reload(); await p.click('[data-a=play]'); return p;
};
const over = p => p.evaluate(() => { const box = e => e.getBoundingClientRect(), city = box(document.querySelector('#city')), seen = r => ({ left: r.left, right: r.right, top: Math.max(r.top, city.top), bottom: Math.min(r.bottom, city.bottom) });
  const rows = [...document.querySelectorAll('.no3d h2,.no3d p,.no3d h3,.no3d button')].map(e => [e.textContent, seen(box(e))]).filter(([, r]) => r.bottom > r.top), top = document.querySelector('#city').scrollTop === 0, floats = [...document.querySelectorAll(`#show button,#cam${top ? ',#hud dl,#menu,#top>*' : ''}`)].filter(e => e.checkVisibility() && e.childNodes.length).map(e => [e.id || e.textContent, box(e)]);
  return floats.flatMap(([f, a]) => rows.filter(([, r]) => r.left < a.right && r.right > a.left && r.top < a.bottom && r.bottom > a.top).map(([t]) => `${f} covers ${t}`)); });
for (const [w, hi, c] of [[360, 740, 'light'], [500, 900, 'dark'], [820, 1180, 'light'], [820, 1180, 'dark'], [360, 740, 'dark'], [568, 320, 'light']]) for (const [n, state] of [['new', fresh], ['later', s]]) {
  const p = await open(state, w, hi, c); await p.waitForSelector('.no3d [data-a=sel]'); await p.waitForTimeout(150); if (SHOT) await p.screenshot({ path: `${SHOT}/city-${n}-${w}-${c}.png` });
  assert.deepEqual(await over(p), [], `${w}x${hi}, ${n}, at the top`); await p.evaluate(() => { document.querySelector('#city').scrollTop = 200; }); assert.deepEqual(await over(p), [], `${w}x${hi}, ${n}, part way down`);
  await p.evaluate(() => { document.querySelector('#city').scrollTop = 1e6; }); assert.deepEqual(await over(p), [], `${w}x${hi}, ${n}, at the end`); await p.context().close();
}
for (const [w, hi, c] of [[360, 740, 'light'], [360, 740, 'dark'], [820, 1180, 'light'], [820, 1180, 'dark']]) for (const none of [false, true]) {
  const st = structuredClone(s); if (none) for (const x of G.mine(st)) x.gm = null;
  const p = await open(st, w, hi, c); await p.click('#goto'); await p.click('#body .tile[data-k=office]'); await p.click('#subs [data-v=people]');
  const heads = p.locator('#body :is(h3,h4)', { hasText: /^Team leads$/ }); assert.equal(await heads.count(), 1, 'one Team leads heading'); if (SHOT) { await heads.evaluate(e => e.scrollIntoView({ block: 'center' })); await p.screenshot({ path: `${SHOT}/office-${none ? 'none' : 'some'}-${w}-${c}.png` }); }
  if (!none) { await p.reload(); await p.click('[data-a=play]'); await p.click(`#city [data-a=sel][data-v="${h.id}"]`); await p.click(`#body [data-a=visit][data-v="${h.id},crew"], [data-a=sub][data-v=crew]`); await p.click(`#body [data-a=post][data-v="${h.id},desk"]`);
    const said = await p.locator('#body .item:has([data-a=leadhire])').evaluateAll(a => a.map(e => [e.querySelector('.good')?.textContent || '', e.querySelector('.bad')?.textContent || ''])); assert.equal(said.length, 2);
    assert.match(said[0][1], /^Costs about \$[\d,]+ a week more than it brings you now\.$/); assert.equal(said[0][0], ''); assert.match(said[1][0], /^Worth about \$[\d,]+ a week to you now, after pay\.$/);
    if (SHOT) { await p.locator('#body [data-a=leadhire]').first().evaluate(e => e.scrollIntoView({ block: 'center' })); await p.screenshot({ path: `${SHOT}/leads-${w}-${c}.png` }); } }
  await p.context().close();
}
await b.close(); assert.deepEqual(errs, []); console.log('The city list is clear of the buttons, and team leads show their worth after pay.');
