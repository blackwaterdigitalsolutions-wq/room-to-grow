// Cloud restore must be all-or-nothing, including the accepted revision on two devices.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { game as G } from '../load.mjs';
const URL_ = process.env.URL || 'http://localhost:8787/', b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] });
const errors = [], code = 'RTG-7K2P-9QX4-M3ND', game = week => {
  const s = G.newGame(week); Object.assign(s, { week, fresh: [], ev: null, over: null });
  s.founder = { n: 'Ada Bell', co: 'Bay', p: 0, logo: 'bell', c: 'teal', set: 1 };
  return s;
};
const p = await (await b.newContext({ reducedMotion: 'reduce', viewport: { width: 360, height: 740 } })).newPage();
p.setDefaultTimeout(10000); p.on('pageerror', e => errors.push(e.message));
await p.addInitScript(([games, code]) => {
  games.forEach((s, i) => localStorage.setItem('roomtogrow' + (i + 1), JSON.stringify(s)));
  localStorage.setItem('roomtogrow-slot', '1'); localStorage.setItem('rtg-sync-code', code);
  localStorage.setItem('rtg-sync-base', '42'); localStorage.setItem('rtg-sync-hold', '1');
}, [[game(11), game(12), game(13)], code]);
let cloud = { updated: 99, data: { slots: { 1: game(21), 2: { week: 55, seed: 1 } }, slot: 1 } };
await p.route('**/api/save', r => r.fulfill({ status: 200, json: cloud }));
await p.goto(URL_); await p.click('[data-a=play]');
while (await p.locator('dialog[open]').count()) await p.locator('dialog[open] button').last().click();
await p.click('#menu');
const snapshot = () => p.evaluate(() => ({
  weeks: [1, 2, 3].map(n => JSON.parse(localStorage.getItem('roomtogrow' + n))?.week ?? null),
  base: localStorage.getItem('rtg-sync-base'), hold: localStorage.getItem('rtg-sync-hold'),
  code: localStorage.getItem('rtg-sync-code'), slot: localStorage.getItem('roomtogrow-slot'),
}));
const before = await snapshot();
const restore = async () => { await p.click('[data-a=syncpull]'); await p.click('[data-a=syncyes]'); };
await restore();
await p.locator('#toast').filter({ hasText: 'Those games did not load' }).waitFor();
assert.deepEqual(await snapshot(), before, 'malformed and missing slots keep local games and revision');
cloud = { updated: 100, data: { slots: { 1: game(21), 2: { week: 55, seed: 1 }, 3: null }, slot: 1 } };
await restore();
assert.deepEqual(await snapshot(), before, 'explicit null does not excuse an invalid game');
cloud = { updated: 101, data: { slots: { 1: game(21), 2: null, 3: game(29) }, slot: 3 } };
await restore();
await p.waitForFunction(() => localStorage.getItem('rtg-sync-base') === '101');
assert.deepEqual(await snapshot(), { weeks: [21, null, 29], base: '101', hold: null, code, slot: '3' });
await b.close(); assert.deepEqual(errors, []); console.log('Cloud restore replaces only a fully validated set and then acknowledges its revision.');
