// The title screen (#272): one picture, the name and a short menu, and everything else one tap away under Saved games.
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { ready } from '../tools/ready.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox'] }), errs = [], s = JSON.stringify(ready({ seed: 272, week: 9 }));
const hall = JSON.stringify([{ title: 'The <b>keeper</b> of the coast', week: 208, worth: 48250000 }]);
for (const [width, height, colorScheme] of [[320, 568, 'light'], [360, 640, 'dark'], [390, 844, 'light'], [820, 1180, 'dark'], [568, 320, 'light'], [540, 405, 'dark'], [844, 390, 'dark'], [1366, 1024, 'light'], [1920, 1080, 'dark']]) for (const saved of [false, true]) {
  const p = await (await b.newContext({ reducedMotion: 'reduce', colorScheme, viewport: { width, height } })).newPage(), at = `${width} x ${height}, ${saved ? 'saved' : 'new'}`, got = []; p.setDefaultTimeout(5000); p.on('pageerror', e => errs.push(e.message)); p.on('response', r => { if (r.ok() && /title-\w+\.svg/.test(r.url())) got.push(r.url().match(/title-(\w+)/)[1]); });
  await p.addInitScript(([s, hall, saved]) => { if (saved && !localStorage.getItem('roomtogrow1')) { localStorage.setItem('roomtogrow1', s); localStorage.setItem('roomtogrow2', s); localStorage.setItem('roomtogrow-hall', hall); } }, [s, hall, saved]);
  await p.goto(process.env.URL || 'http://localhost:8787/'); await p.waitForLoadState('networkidle');
  assert.deepEqual([...new Set(got)], [colorScheme === 'dark' ? 'night' : 'day'], at + ' loads the one picture it needs');
  assert.deepEqual((await p.locator('#title button').allInnerTexts()).map(t => t.split('\n')[0]), [saved ? 'Continue' : 'Check in', saved ? 'New game' : 'Choose how to play', 'Saved games', 'Weekly challenge'], at);
  // nothing scrolls or runs off the side, every button is on the screen, and the name stands clear of the menu
  const m = await p.evaluate(() => { const t = document.getElementById('title'), h = document.querySelector('#title h1'), g = document.createRange(); g.selectNodeContents(h); const n = g.getBoundingClientRect(), a = getComputedStyle(document.querySelector('#title .art')); return { over: [t.scrollWidth - t.clientWidth, t.scrollHeight - t.clientHeight], low: Math.max(...[...t.querySelectorAll('button')].map(e => e.getBoundingClientRect().bottom)) - innerHeight, small: Math.min(...[...t.querySelectorAll('button')].map(e => e.getBoundingClientRect().height)), right: innerWidth - n.right, gap: document.querySelector('#title .picks').getBoundingClientRect().top - n.bottom, pic: a.backgroundImage }; });
  assert.ok(m.over[0] <= 0 && m.over[1] <= 0 && m.low <= 0, `${at} fits: ${JSON.stringify(m)}`); assert.ok(m.small >= 44 && m.right > 0 && m.gap > -8, `${at}: ${JSON.stringify(m)}`);
  await p.click('#title [data-v=saves]'); const body = await p.locator('#body').innerText(); assert.match(body, /Slot 1, playing now/); assert.match(body, /Copy save code/);
  const y = await p.evaluate(() => [document.getElementById('saves').getBoundingClientRect().top, innerHeight]); assert.ok(y[0] >= 0 && y[0] < y[1], `${at} opens at the saved games: ${y}`);
  if (saved) { assert.match(body, /The b?keeper.* of the coast, week 208/); await p.click('#body [data-a=slot][data-v="2"]'); assert.equal(await p.evaluate(() => localStorage.getItem('roomtogrow-slot')), '2'); } else assert.doesNotMatch(body, /Guest book/);
  await p.context().close();
}
await b.close(); assert.deepEqual(errs, []); console.log('The title screen fits every shape of screen, and other saves are one tap away.');
