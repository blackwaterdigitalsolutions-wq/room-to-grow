// Full-game unlock (#419): grandfathering in hydrate(), web unaffected, no hardcoded price.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

const copy = o => JSON.parse(JSON.stringify(o));

test('newGame starts with unlock === 0', () => {
  const s = G.newGame(7, 'normal', 'starlite', 2, 'story');
  assert.equal(s.unlock, 0);
});

test('hydrate keeps unlock === 0 for a fresh single-city save', () => {
  const s = ready({ hotels: 1, cash: 500e3 });
  s.unlock = 0;
  s.cities = [0];
  const out = G.hydrate(copy(s));
  assert.equal(out.unlock, 0);
});

test('hydrate grandfathers saves created before the paywall build', () => {
  const s = ready({ hotels: 1 });
  delete s.unlock;
  assert.equal(G.hydrate(copy(s)).unlock, 1);

  const bad = ready({ hotels: 1 });
  bad.unlock = 'yes';
  assert.equal(G.hydrate(copy(bad)).unlock, 1);
});

test('unlock gate grandfathers saves already in two or more cities', () => {
  const src = fs.readFileSync(new URL('../public/js/tab-unlock.js', import.meta.url), 'utf8');
  assert.match(src, /s\.cities\.length > 1/);
  assert.match(src, /new Set\(mine\(s\)\.map\(cityOf\)\)\.size > 1/);

  // And hydrate() keeps s.unlock === 0 idempotent on live saves so round-trips stay exact
  const twoCities = ready({ hotels: 1 });
  twoCities.unlock = 0;
  twoCities.cities = [0, 3];
  assert.equal(G.hydrate(copy(twoCities)).unlock, 0);
});

test('save/load round-trip preserves unlock value deterministically', () => {
  const a = G.newGame(123, 'normal', 'starlite', 2, 'story');
  a.unlock = 0;
  const b = G.hydrate(copy(a));
  assert.equal(b.unlock, 0);
  a.unlock = 1;
  assert.equal(G.hydrate(copy(a)).unlock, 1);
});

test('unlock UI has no hardcoded price and stays disabled on web', () => {
  const tab = fs.readFileSync(new URL('../public/js/tab-unlock.js', import.meta.url), 'utf8');
  assert.doesNotMatch(tab, /\$?\b2\.99\b/, 'price must come from StoreKit displayPrice, never hardcoded');
  assert.match(tab, /Restore purchases/);
  assert.match(tab, /Keep playing/);

  const host = fs.readFileSync(new URL('../public/js/host.js', import.meta.url), 'utf8');
  assert.match(host, /const IAP = APP && window\.Capacitor/);
  assert.match(host, /const unlock = IAP \?/);

  const swift = fs.readFileSync(new URL('../ios/App/App/FullGameUnlock.swift', import.meta.url), 'utf8');
  assert.match(swift, /com\.blackwaterdigitalsolutions\.inncharge\.unlock/);
  assert.match(swift, /Transaction\.currentEntitlements/);
  assert.match(swift, /AppStore\.sync\(\)/);
});

test('shared files register tab-unlock.js cleanly with no duplicates', () => {
  const html = fs.readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');
  const iUnlock = html.indexOf('js/tab-unlock.js');
  const iUi = html.indexOf('js/ui.js');
  assert.ok(iUnlock > 0 && iUi > iUnlock, 'tab-unlock.js must load before ui.js');

  const sw = fs.readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
  const m = sw.match(/FILES = \[([^\]]+)\]/);
  assert.ok(m, 'FILES list missing in sw.js');
  const files = [...m[1].matchAll(/'([^']+)'/g)].map(x => x[1]);
  assert.ok(files.includes('js/tab-unlock.js'));
  assert.equal(new Set(files).size, files.length, 'duplicate entries in sw.js FILES');
});

test('unlock handles live updates, busy buttons, and refresh ownership cleanly', () => {
  const swift = fs.readFileSync(new URL('../ios/App/App/FullGameUnlock.swift', import.meta.url), 'utf8');
  assert.match(swift, /notifyListeners\("unlockChanged"/);
  assert.match(swift, /tx\.revocationDate == nil/);

  const host = fs.readFileSync(new URL('../public/js/host.js', import.meta.url), 'utf8');
  assert.match(host, /addListener\('unlockChanged'/);

  const tab = fs.readFileSync(new URL('../public/js/tab-unlock.js', import.meta.url), 'utf8');
  assert.match(tab, /if \(r\.owned\) finishUnlock\(\)/);
  assert.match(tab, /b\.disabled = on/);
});

test('Head of Development always asks before opening a new city and UI gates approval (#590)', () => {
  const chiefs = fs.readFileSync(new URL('../public/js/chiefs.js', import.meta.url), 'utf8');
  assert.match(chiefs, /office:\s*\{\s*ceo:\s*true,/);

  const tabChiefs = fs.readFileSync(new URL('../public/js/tab-chiefs.js', import.meta.url), 'utf8');
  assert.match(tabChiefs, /a\.k === 'office' && q && U\.gate\(s, q\.a\[0\]\)/); // TAB belongs to ui.js: naming it here broke every yes (#727)
  assert.match(fs.readFileSync(new URL('../public/js/ui.js', import.meta.url), 'utf8'), /U\.gate = \(s, c\) => !!\(TAB\.unlock && TAB\.unlock\.gate\(s, c\)\)/);

  const s = ready({ hotels: 3, cash: 20e6 });
  s.cities = [0];
  s.towns = G.CITY.length;
  s.hq = { ...(s.hq || {}), lv: 3, exec: {}, asks: {}, nope: {}, big: 100e6, did: 0 };
  const x = { r: 'cre', name: 'Pat', k: 5, on: { build: 1 }, log: [], spent: 0, year: 0 };
  s.hq.exec.cre = x;
  const target = [1, 2, 3].find(c => !G.locked(s, c) && !s.cities.includes(c));
  const res = G.bring(s, x, 'office', target);
  assert.equal(res, 'asked');
  assert.equal(s.cities.includes(target), false, 'chief must not open a second city autonomously');
  assert.equal(s.hq.asks.cre.k, 'office');
  assert.equal(s.hq.asks.cre.a[0], target);
});
