import test from 'node:test'; import assert from 'node:assert/strict';
import { game as G } from './load.mjs'; import { play } from './tools/delegate.mjs';
// Everybody hired, everything handed over, and a player who only answers what reaches them (#469). One long game, so this file takes over a minute
const YOURS = ['A letter from Uncle Walt', 'The winter gala', 'The board meets', 'What is it all for?', 'An offer for everything', 'The account is empty', 'Somebody is buying your shares', 'The vote on your company'];
test('twenty years with everything handed over: only the big decisions reach you, and the company stands', () => {
  const small = [], calls = {}, asks = new Set(); let weeks = 0;
  const { s, over } = play('all', 7, 1040, s => {
    weeks++; for (const a of G.asksNow(s)) { asks.add(`${a.r},${a.w}`); if (a.k !== 'office' && a.size <= G.soloMax(s, a.x)) small.push(a.n); // opening a city office always reaches you (#590: it carries the unlock gate) }
    if (s.ev) { const t = G.EV[s.ev.i].t, c = G.CALLS[t], x = c && s.hq.exec[c[0]]; calls[t] = (calls[t] || 0) + 1; if (YOURS.includes(t) || !x || !x.on[c[1]]) { if (!YOURS.includes(t) && x) small.push(t); return; } const n = G.callTry(s, c[2](s.hotels.find(h => h.id === s.ev.h), s, s.ev.x)); if (n.size <= G.soloMax(s, x) && n.cost <= G.execLeft(s, x) && n.cost <= G.spare(s)) small.push(`${t}, ${n.size}`); }
  });
  assert.equal(over, null); assert.ok(weeks >= 1040); assert.deepEqual([...new Set(small)], [], 'these did not need you'); assert.ok(s.co.you.cash > 0 && G.ltv(s) < .6, 'the company stands'); assert.ok(G.mine(s).length > 12); assert.ok(asks.size < 20 * 30, `${asks.size} decisions in twenty years`);
  const n = Object.values(calls).reduce((a, b) => a + b, 0); assert.ok(n < 20 * 12, `${n} calls in twenty years: ${JSON.stringify(calls)}`);
});
