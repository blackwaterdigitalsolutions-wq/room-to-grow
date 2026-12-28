// Where do you start (#347): the picker and its map say how hard each city is. And what heavy debt adds to the rate (#348). Every size, light and dark. Needs Chrome and a running "npm run dev".
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { game as G } from '../load.mjs'; import { pick } from '../tools/pick.mjs'; import { ready } from '../tools/ready.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [];
for (const [width, height, colorScheme] of [[360, 740, 'light'], [390, 844, 'light'], [390, 844, 'dark'], [820, 1180, 'light'], [820, 1180, 'dark'], [740, 360, 'light']]) {
  const c = await b.newContext({ viewport: { width, height }, colorScheme, reducedMotion: 'reduce', deviceScaleFactor: process.env.SHOT ? 2 : 1 }), p = await c.newPage(), at = `${width} ${colorScheme}`; p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
  const shot = n => process.env.SHOT ? p.screenshot({ path: `${process.env.SHOT}${n}-${width}-${colorScheme}.png` }) : 0;
  await p.goto(process.env.URL || 'http://localhost:8787/'); await p.click('#title [data-a=new]'); await p.click('dialog [data-a=mode][data-v=tycoon]');
  assert.match(await p.locator('#picktown').innerText(), /Port Avalon\s+Fair start/, at); await p.click('#picktown');
  const signs = await p.locator('#atlas .town').allInnerTexts(); assert.equal(signs.length, G.CITY.length); signs.forEach((t, i) => assert.ok(t.includes(G.CITY[i].n) && t.includes(G.startWord(i)), `${at}: ${t}`));
  const hidden = await p.evaluate(() => [...document.querySelectorAll('#atlas .town')].flatMap(t => { t.scrollIntoView({ block: 'center' }); return [t.querySelector('b'), t.querySelector('span')].filter(e => { const r = e.getBoundingClientRect(), x = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return !t.contains(x); }).map(e => t.innerText); }));
  assert.deepEqual(hidden, [], `${at}: every sign can be read`); assert.equal(await p.locator('#atlas').evaluate(e => e.scrollWidth > e.clientWidth), false, at); await p.locator('#atlas .town').nth(5).scrollIntoViewIfNeeded(); await shot('map'); await p.keyboard.press('Escape');
  await pick(p, '#picktown', 5); assert.match(await p.locator('#dlg').innerText(), /Hard start[\s\S]*Money is tight/, at); assert.ok(await p.locator('#dlg').evaluate(e => e.scrollWidth <= e.clientWidth + 1), at); await shot('picker'); await p.keyboard.press('Escape');
  // a company that owes a lot reads what that adds to its rate, and one that does not reads nothing
  for (const [x, on] of [[.75, 1], [.4, 0]]) {
    const s = ready({ seed: 5, week: 100, hotels: 2, cash: 3e5 }); Object.assign(s, { ev: null, report: null, page: null, fresh: [], notes: [], cl: null }); s.co.you.debt = Math.round(G.port(s) * x); await p.evaluate(v => localStorage.setItem('roomtogrow1', v), JSON.stringify(s)); await p.reload(); await p.click('[data-a=play]');
    if (await p.locator('#app.open').count()) await p.click('#x'); await p.click('#goto'); await p.click('#body .tile[data-v=bank], #body .tile[data-v=borrow]'); if (await p.locator('#subs [data-v=borrow]').count()) await p.click('#subs [data-v=borrow]');
    assert.equal(await p.locator('#heavy').count(), on, `${at} ${x}`); if (on) { assert.match(await p.locator('#heavy').innerText(), /Past 55%, the bank adds extra to your rate, now \d\.\d\d points/); assert.ok(await p.locator('#body').evaluate(e => e.scrollWidth <= e.clientWidth + 1), at); await shot('borrow'); }
  }
  await c.close();
}
await b.close(); assert.deepEqual(errs, []); console.log('The starting city picker says how hard each city is, and the Borrow page says what heavy debt adds.');
