// The desk, the investment chief, the company menu and room types: #724, #725, #726, #727, #729
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync, readdirSync } from 'node:fs';
import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const dir = new URL('../public/js/', import.meta.url), src = f => readFileSync(new URL(f, dir), 'utf8'), copy = s => JSON.parse(JSON.stringify(s));
const base = ready({ seed: 3, week: 208, hotels: 8, cash: 9e7, mgrs: true, cond: 80, rep: 70 });
const firm = (...rs) => { const s = copy(base); s.hq.lv = 3; s.hq.floors = Array(8).fill(null); G.newExecs(s); for (const r of rs) { assert.ok(G.hireExec(s, s.hq.pool.findIndex(p => p.r === r)), r); s.hq.exec[r].lim = 3; for (const j in G.EXEC[r].jobs) s.hq.exec[r].on[j] = 1; } s.fresh = []; return s; };

test('no screen file reaches for TAB, which only ui.js has (#727)', () => {
  for (const f of readdirSync(dir).filter(f => /^tab-/.test(f))) assert.doesNotMatch(src(f).replace(/\/\/.*$/gm, ''), /(?<![\w.$])TAB\./, f);
});
test('a yes to an office opens it, pays once and clears the desk (#727)', () => {
  const s = firm('cre'), c = [...G.CITY.keys()].find(c => c < s.towns && !s.cities.includes(c) && !G.locked(s, c)), fee = G.officeFee(s, c); s.co.you.cash = fee * 4;
  assert.ok(G.file(s, s.hq.exec.cre, 'office', [c])); assert.equal(G.asksNow(s).length, 1); const cash = s.co.you.cash;
  assert.ok(G.sayYes(s, 'cre')); assert.ok(s.cities.includes(c)); assert.equal(s.co.you.cash, cash - fee); assert.equal(G.asksNow(s).length, 0); assert.ok(s.fresh.some(t => /office is open/.test(t)));
});
test('a mid-size company under $1M in spare cash gets its money invested, a little at a time (#724)', () => {
  const s = firm('cio'), x = s.hq.exec.cio, due = G.taxEstimate(s); s.co.you.cash = due + G.port(s) * .01 + 6e5; assert.ok(G.idle(s) < 1e6); assert.ok(G.loose(s) >= G.investFloor(s)); assert.equal(G.cioWaits(s).k, '');
  for (let i = 0; i < 26; i++) { s.week++; G.DO.cio.shares(s, x); } assert.ok(G.fundStock(s) > 0, 'some shares were bought'); assert.ok(G.loose(s) > 0, 'the reserve and the tax money are still there');
});
test('the investment chief says what is missing, and the number is right (#724)', () => {
  const s = firm('cio'), x = s.hq.exec.cio; s.co.you.cash = 2e5; const w = G.cioWaits(s); assert.equal(w.k, 'cash'); assert.ok(w.short > 0);
  for (let i = 0; i < 60; i++) { s.week++; G.DO.cio.shares(s, x); } assert.equal(G.fundStock(s), 0); const t = firm('cio'); t.co.you.cash = 2e5; t.co.you.cash += Math.ceil(G.cioWaits(t).short); assert.equal(G.cioWaits(t).k, '');
  t.late = 1; assert.equal(G.cioWaits(t).k, 'crisis'); t.late = 0; for (const j in x.on) t.hq.exec.cio.on[j] = 0; assert.equal(G.cioWaits(t).k, 'off'); assert.equal(G.cioWaits(firm('cre')), null);
});
test('the floor follows the size of the company and never passes the old $1M (#724)', () => {
  const s = firm('cio'), f = G.investFloor(s); assert.ok(f >= 1e5 && f <= 1e6); for (const h of G.mine(s)) h.val = (h.val || 0) + 1e9; assert.ok(G.investFloor(s) >= f); assert.ok(G.investFloor(s) <= 1e6);
});
test('a dividend the finance chief suggests has somewhere to go until it is acted on (#725)', () => {
  const s = firm('cfo'); assert.equal(G.dividendHint(s), null, 'a private company has no board to ask'); s.pub.on = true; s.divPolicy.advice = 23e4; s.divPolicy.regular = 0; assert.equal(G.dividendHint(s).amt, 23e4);
  s.divPolicy.regular = 23e4; assert.equal(G.dividendHint(s), null); s.divPolicy.regular = 0; s.divPolicy.wait.regular = s.week + 5; assert.equal(G.dividendHint(s), null);
});
test('the product chief already picks room types, and stops when told to (#729)', () => {
  const go = on => { const s = firm('cto'), x = s.hq.exec.cto; x.on.beds = on; for (let i = 0; i < 40; i++) { s.week++; if (x.on.beds) G.DO.cto.beds(s, x); } return [G.mine(s).filter(h => h.redo).length, x.log.length]; };
  const [n, log] = go(1); assert.ok(n > 0); assert.ok(log > 0, 'it is in their log'); assert.deepEqual(go(0), [0, 0]);
});
