// Three save slots: an old save opens in slot 1, a new game never overwrites it, switching and deleting work.
import { pick as pickCity } from '../tools/pick.mjs'; import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { run } from '../tools/bots.mjs';
const URL_ = process.env.URL || 'http://localhost:8787/', b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [];
const old = run('steady', 11, 'normal', 'starlite', 60).s; old.ev = null; old.over = null; delete old.ch;
const p = await (await b.newContext({ reducedMotion: 'reduce', viewport: { width: 360, height: 740 } })).newPage(); p.setDefaultTimeout(5000); p.on('pageerror', e => errs.push(e.message));
await p.goto(URL_); await p.evaluate(s => { localStorage.clear(); localStorage.setItem('roomtogrow1', s); }, JSON.stringify(old)); await p.reload();
const clear = async () => { while (await p.locator('dialog[open]').count()) await p.locator('dialog[open] button').last().click(); }, week = async () => +(await p.locator('#stats').innerText()).match(/Week (\d+)/)[1], stored = n => p.evaluate(k => { const s = JSON.parse(localStorage.getItem('roomtogrow' + k)); return s && s.week; }, n);
await p.click('[data-a=play]'); assert.equal(await week(), 61);
const pick = async story => { await p.click('#menu'); await p.click('#body [data-a=new]'); await p.click('dialog [data-a=fdok]'); await p.click('dialog [data-a=mode][data-v=tycoon]'); if (story === 'mess') await p.click('[data-a=scen][data-v=mess]'); else { await pickCity(p, '#picktown', '1'); await p.click('dialog [data-a=level]'); } };
const fresh = async story => { await clear(); await pick(story); await p.click('dialog [data-a=reset][data-v=normal]'); await clear(); };
await fresh('snow'); assert.equal(await week(), 1); assert.equal(await stored(1), 61); assert.equal(await stored(2), 1);
await p.click('#next'); await fresh('mess'); assert.equal(await stored(3), 1); assert.equal(await stored(2), 2); assert.equal(await stored(1), 61);
await p.click('#next'); await clear(); await pick('snow'); await p.click('dialog [data-a=reset][data-v=normal]'); await p.locator('dialog h2').filter({ hasText: 'Which game goes' }).waitFor(); await p.click('dialog [data-a=x]'); assert.equal(await stored(1), 61);
await p.click('#body [data-a=slot][data-v="1"]'); await clear(); assert.equal(await week(), 61);
await p.click('#menu'); await p.click('#body [data-a=wipe][data-v="2"]'); await p.click('dialog [data-a=wipeyes]'); assert.equal(await stored(2), null);
await p.reload(); await p.click('#title [data-v=saves]'); await p.click('#body [data-a=slot][data-v="3"]'); await clear(); assert.equal(await stored(1), 61); assert.equal(await week(), 2);
await b.close(); assert.deepEqual(errs, []); console.log('Save slots keep three games apart.');
