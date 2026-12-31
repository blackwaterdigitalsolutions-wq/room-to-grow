import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

const copy = s => JSON.parse(JSON.stringify(s));
const read = f => readFileSync(new URL('../public/js/' + f + '.js', import.meta.url), 'utf8');
test('#394: finance makes extra bank and credit payments only after profitable weeks, never from rescue money', () => {
  const s = ready({ week: 200, hotels: 5, cash: 3e6, debt: 9e6 });
  s.hq.lv = 2; s.hq.floors = Array(G.HQ[2].spare).fill(null); G.newExecs(s);
  const i = s.hq.pool.findIndex(p => p.r === 'cfo'); s.hq.pool[i].k = 10; assert.ok(G.hireExec(s, i));
  const x = s.hq.exec.cfo; for (const k in x.on) x.on[k] = k === 'debt' ? 1 : 0;
  s.co.you.debt = G.port(s) * .7; s.cl = { lim: 2e6, used: 1e6, auto: 0, at: 1, k: 0, over: 0 };
  const debt = s.co.you.debt, used = s.cl.used, cash = s.co.you.cash;
  for (const history of [[], [-2e4, -2e4, -2e4, -2e4], [2e4, 2e4, 2e4, -1e3]]) {
    s.opsHistory = history;
    for (let k = 0; k < 8; k++) { s.week++; G.hqWeek(s); }
    assert.equal(s.co.you.debt, debt); assert.equal(s.cl.used, used); assert.equal(s.co.you.cash, cash);
  }
  s.opsHistory = [2e4, 2e4, 2e4, 2e4]; s.notes.push({ amt: 4e5, due: s.week + 52, shark: 1, r: .18, to: 'Last Harbor Lending', h:'rescue' });
  for (let k = 0; k < 8; k++) { s.week++; G.hqWeek(s); }
  assert.equal(s.co.you.debt, debt); assert.equal(s.cl.used, used); assert.equal(s.co.you.cash, cash);
  s.notes = []; for (let k = 0; k < 8; k++) { s.week++; G.hqWeek(s); }
  assert.ok(s.co.you.debt < debt); assert.ok(s.cl.used < used);
});
test('#395: seller principal changes the hole but not the recurring burn estimate', () => {
  const s = ready({ week: 120, hotels: 4, cash: -175e3 });
  const offer = () => G.rescues(s).find(x => x.k === 'shark').x;
  s.led = { net: 4e3 }; s.notePaid = 0; const normal = offer();
  s.notePaid = 348e3; /* led.net leaves repaid loans out by itself, see leftovers.test.mjs */ assert.equal(offer(), normal);
  s.led.net -= 14e3; assert.ok(offer() > normal, 'real recurring losses still get a buffer');
});
test('#392: persistent rival overdraft forces a hotel sale and the last sale closes the group', () => {
  const s = ready({ week: 150, cash: 1e8 }); const r = s.co.cro;
  r.cash = -5e7; r.debt = G.port(s, 'cro') * .9;
  const count = G.mine(s, 'cro').length; assert.ok(count);
  for (let k = 0; k < 5; k++) { s.week++; G.rivals(s); }
  assert.equal(G.mine(s, 'cro').length, count); assert.equal(r.overdrawn, 5);
  s.week++; G.rivals(s); assert.equal(G.mine(s, 'cro').length, count - 1);
  for (let k = 0; k < count * 6; k++) { s.week++; G.rivals(s); }
  assert.equal(r.gone, 'closed'); assert.equal(G.mine(s, 'cro').length, 0); assert.equal(r.plan, null);
});
test('#392: buyout list and offer show the actual equity plus overdraft, with financing separate', () => {
  const s = ready({ week: 150, cash: 1e8 }), o = 'cro'; s.co[o].cash = -5e7;
  const p = G.takePlan(s, o, G.OFFER0), row = G.buyouts(s).find(x => x.id === o);
  assert.equal(p.overdraft, 5e7); assert.equal(p.total, p.price + p.overdraft);
  assert.equal(p.cash, p.total - p.loan); assert.equal(row.full, p.total); assert.equal(row.pay, p.total);
  const src = read('tab-house'), code = src.slice(src.indexOf('  const rivSum'), src.indexOf('  const offerLabel'));
  const sum = new Function('group','offerOf','pctOf','heldPct','line','usd','pct1',code+';return rivSum;')(G.group,(s,o)=>G.takePlan(s,o,1.15),()=>115,G.heldPct,(a,b)=>a+': '+b+'\n',G.usd,String)(s,o);
  assert.match(sum,/Overdraft to clear: \$50\.0M/); assert.ok(sum.includes('Total price: '+G.usd(p.total)));
});
test('#393: controlled rivals never initiate rival events during 100 weeks', () => {
  for (const seed of [1, 2, 3]) {
    const s = ready({ seed, week: 120, hotels: 5, cash: 3e8, debt: 0 });
    for (const [o,y] of [['mer','MRDN'],['cro','CRWN']]) {
      s.fund.port[y] = { n: G.sharesOf(s,y) * .8, cost: 1e7 }; assert.ok(G.takeControl(s,y), o);
    }
    assert.ok(G.CALL.find(k => k.t === 'A fund backs your rival').w(s) === 0);
    s.emp.on = s.week; s.emp.next = s.week + 1;
    for (let w = 0; w < 100; w++) {
      s.ev = null; s.report = null; s.over = null; s.entry.at = s.week + 40; s.entry.big.at = s.week + 20; G.step(s); // no newcomer or giant (#723, #780): this is about the two we run
      if (s.ev) {
        const t = G.EV[s.ev.i].t;
        assert.notEqual(t, 'A fund backs your rival'); assert.notEqual(t, 'Someone is hiring your people'); assert.notEqual(t, 'Their boss is calling');
        if (t !== 'An offer for everything') G.resolve(s, G.evView(s).c.length - 1); else G.resolve(s, 0);
      }
      assert.ok(!s.co.mer.plan && !s.co.cro.plan);
    }
  }
});
test('#394 and #392: old and damaged saves get bounded defaults', () => {
  const s = ready(); delete s.opsHistory; delete s.co.cro.overdrawn;
  const a = G.migrate(copy(s)); assert.deepEqual(a.opsHistory, []); assert.equal(a.co.cro.overdrawn, 0);
  a.opsHistory = [1,2,3,4,5,6, null]; a.co.cro.overdrawn = -10;
  const b = G.migrate(copy(a)); assert.deepEqual(b.opsHistory,[3,4,5,6]); assert.equal(b.co.cro.overdrawn, 0);
});
test('#397: annual earnings copy explicitly describes a forecast and its yield uses that figure', () => {
  const s = ready({ hotels: 1 }), h = G.mine(s)[0], code = read('ui').match(/  const sellerYearly = h => [^\n]+/)[0];
  const show = new Function('yearRate','usd','value',code+';return sellerYearly;')(() => .08,G.usd,G.value);
  assert.match(show(h), /At today's room rate it is forecast to earn/);
  assert.ok(show(h).includes(G.usd(G.value(h)*.08))); assert.match(show(h), /8\.0%/);
  const loss = new Function('yearRate','usd','value',code+';return sellerYearly;')(() => -.02,G.usd,G.value);
  assert.match(loss(h), /forecast to lose/); assert.ok(loss(h).includes(G.usd(G.value(h)*.02)));
});
