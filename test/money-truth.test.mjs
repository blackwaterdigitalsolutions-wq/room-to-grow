// The game must not lie about money, take money it should not, or punish a company that can pay (#572, #533, #838, #837, #835, #834, #833, #821, #826, #852).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), js = f => readFileSync(new URL('../public/js/' + f, import.meta.url), 'utf8');
const week = s => { s.ev = null; s.report = null; G.step(s); }, feed = s => s.feed.map(f => f.t).join('\n');
const debtAt = (s, x) => { s.co.you.debt = Math.round(x * G.mine(s).reduce((a, h) => a + G.value(h), 0)); };

test('#572 runaway executive pay in an old save comes down on load, and pay you set by hand does not', () => {
  const s = ready({ seed: 31, hotels: 8, cash: 5e7, week: 300 }); G.moveHq(s, 'own'); for (let i = 0; i < 20; i++) week(s);
  s.hq.exec.coo = { ...(s.hq.exec.coo || {}), r: 'coo', name: 'Ada Bell', face: 1, k: 7, pay: 98e6, mood: 70 };
  const fair = G.execPay(7, s), g = G.migrate(copy(s)); assert.ok(g.hq.exec.coo.pay <= fair * 1.6 + 1, `${g.hq.exec.coo.pay}`); assert.ok(g.hq.exec.coo.pay >= fair); assert.match(feed(g), /Ada Bell's pay had run away to \$98\.0M a week/);
  const again = G.migrate(copy(g)); assert.equal(again.hq.exec.coo.pay, g.hq.exec.coo.pay); assert.equal(feed(again), feed(g), 'said once');
  for (const x of [1, 1.6, 2.9]) { const t = copy(s); t.hq.exec.coo.pay = Math.round(fair * x); assert.equal(G.migrate(t).hq.exec.coo.pay, Math.round(fair * x), `${x} times the going rate is left alone`); }
});

test('#533 every event choice that moves money says so, and the amount to confirm is the most it can take', () => {
  const at = (t, x, s) => { s.ev = { i: G.EV.findIndex(e => e.t === t), h: G.mine(s)[0].id, x }; return s; }, s = ready({ seed: 7, hotels: 4, cash: 1e6, debt: 1e6 });
  s.team.ops = { r: 'ops', k: 4, name: 'Nils Ray', face: 1, pay: 2000 }; at('Someone is hiring your people', { r: 'ops' }, s);
  assert.match(G.evEffect(s, 0, undefined, true), /Pay \+\$500 a week/); assert.match(G.evEffect(s, 1, undefined, true), /Pay -\$2,000 a week/);
  at('An offer for your hotel', undefined, s); assert.match(G.evEffect(s, 0, undefined, true), /company net worth/); assert.match(G.evView(s).b, /bank loan of \$1\.00M stays/);
  at('The bank has a deal', { r: 1 }, s); assert.match(G.evEffect(s, 0, undefined, true), /Loan rate -0\.25 points/i); assert.deepEqual(G.evCost(s, 0), { cost: 6000, who: 'co', sure: true }); assert.equal(G.evCost(s, 1).cost, 0);
  const before = JSON.stringify(s); G.evCost(s, 0); assert.equal(JSON.stringify(s), before, 'looking changes nothing');
  assert.match(js('ui.js'), /const c = evCost\(S, \+v\)[^;]*[\s\S]{0,200}materialSpend\(c\.cost, cash\)/);
});

test('#533 every button that spends money carries its price, or has its own question', () => {
  // the act a button calls, by file. These open a question of their own, or spend nothing of yours
  const own = { bid: 'asks', groupwork: 'their money', hgo: 'asks', rrest: 'asks', giveyear: 'yearly', letmove: 'asks', bankask: 'asks', letbuild: 'asks' }, ui = js('ui.js'), spend = ui.match(/SPEND = new Set\(\[([^\]]+)\]/)[1].match(/\w+/g), sure = new Set([...ui.slice(ui.indexOf('  const SURE = {'), ui.indexOf('  // Actions that open a question')).matchAll(/(?:^ {4}|, |\{ )(\w+): (?:\w+|\([^)]*\)) =>/gm)].map(m => m[1]));
  const bare = []; for (const f of readdirSync(new URL('../public/js/', import.meta.url)).filter(f => /^(ui|tab-.*)\.js$/.test(f))) for (const [, a] of js(f).matchAll(/(?<![A-Za-z])btn\((?:[^()'`]|'[^']*'|`[^`]*`|\((?:[^()]|\([^()]*\))*\))*?, ?'(\w+)'/g)) if ([...spend, 'hqmove', 'hqbuy', 'dinner', 'stop', 'clopen', 'clraise', 'putin', 'acastart', 'debtswap', 'hfirm', 'ventureamount', 'cldraw', 'borrow', 'take', 'hbidgo', 'rbidgo', 'rgo', 'destgo'].includes(a) && !own[a] && !sure.has(a)) bare.push(`${f} ${a}`);
  assert.deepEqual([...new Set(bare)].filter(x => !/askyes|workgo|workall|subputgo/.test(x)), []);
  assert.match(ui, /caution = false, who = 'co'\)/, 'a price button names the company purse unless told otherwise');
  for (const f of ['tab-estate.js', 'tab-rentals.js', 'tab-players.js', 'tab-clubs.js']) for (const [b] of js(f).matchAll(/priceBtn\([^\n]{0,160}?\.me\.cash[^\n]{0,90}/g)) assert.match(b, /'me'\)/, `${f}: ${b}`);
});

test('#838 a loan too small to mean anything is not offered or taken', () => {
  const s = ready({ seed: 7, hotels: 4, cash: 5e6 }); debtAt(s, .2); let lo = 0, hi = 2; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; debtAt(s, m); if (G.termMax(s, 10, s.bank.k) > 43) lo = m; else hi = m; }
  debtAt(s, lo); const fin = { part: 1, years: 10, bank: s.bank.k }, most = G.termMax(s, 10, s.bank.k); assert.ok(most < 1e4, `${most} left to borrow`);
  const p = G.finPlan(s, 5e5, fin), n = (s.termLoans || []).length; assert.equal(p.amt, 0); assert.equal(p.cash, 5e5); G.finTake(s, p); assert.equal((s.termLoans || []).length, n);
  debtAt(s, .1); assert.ok(G.finPlan(s, 5e5, fin).amt >= 1e4, 'a real loan still works');
});

test('#837 the first offer never opens above what the hotel is worth, and the question shows what it would cost you', () => {
  for (const ask of [.6, .9, 1.04, 1.12, 1.29, 1.6]) { const x = G.openingBid({ ask }); assert.ok(x <= 100 && x >= 75, `${ask} opens at ${x}`); }
  assert.ok(G.openingBid({ ask: 1.04 }) === 94); const s = ready({ seed: 12, hotels: 3, cash: 9e7 }), h = s.hotels.find(h => h.o === 'ind' && !h.ask && !h.cool && !h.work && s.cities.includes(G.cityOf(h))); G.talkOpen(s, h);
  const look = G.bidLook(s, h, 1.19, {}, 1), before = G.worth(s); assert.equal(look.over, look.price - G.value(h)); assert.ok(G.talkOffer(s, Math.max(1.19, s.talk.ask), {}, 1).ok);
  assert.ok(G.worth(s) < before - look.over * .9, 'net worth really drops by about what the question said');
  assert.match(js('ui.js'), /Your net worth drops by about \$\{usd\(p\.over\)\}/); assert.match(js('ui.js'), /pct: openingBid\(t\)/);
});

test('#835 the bank sells a hotel of a company with little debt, and takes one that owes too much', () => {
  const s = ready({ seed: 7, hotels: 6 }); debtAt(s, .34); const n = G.mine(s).length; s.late = 0; let seen = '';
  for (let w = 0; w < 6; w++) { s.co.you.cash = -166e3; week(s); if (w === 2) seen = feed(s); } assert.equal(s.over, null); assert.equal(G.mine(s).length, n - 1); assert.ok(s.co.you.cash >= 0); assert.equal(s.late, 0);
  assert.match(seen, /The bank sells .* in 3 weeks to cover it, if you do not/); assert.match(feed(s), /so the bank sold .* to cover it/); assert.doesNotMatch(feed(s), /You sold/);
  const t = ready({ seed: 7, hotels: 6 }); debtAt(t, .8); t.late = 0; for (let w = 0; w < 6 && !t.over; w++) { t.co.you.cash = -166e3; week(t); } assert.equal(t.over, 'bust'); assert.match(feed(t), /The bank takes over/);
  const one = ready({ seed: 7, hotels: 1 }); debtAt(one, .1); one.late = 0; for (let w = 0; w < 6 && !one.over; w++) { one.co.you.cash = -166e3; week(one); } assert.equal(one.over, 'bust', 'the last hotel is not sold from under you');
});

test('#835 the last page names the overdraft first, and blames no bill in a week that made money', () => {
  const s = ready({ seed: 7, hotels: 6 }); debtAt(s, .8); s.co.you.cash = -166e3; s.late = 6; s.over = 'bust'; s.led = { op: 90000, int: 41000, am: 5000, hq: 5000, note: 0, net: 39000 };
  const f = G.endFacts(s); assert.match(f.say[0], /overdrawn six weeks in a row, by \$166k/); assert.ok(!f.say.some(x => /took/.test(x)), f.say.join(' ')); assert.match(f.say[1], /made \$39k in its last week/);
  s.led.net = -2e4; s.led.int = 1e5; assert.ok(G.endFacts(s).say.some(x => /Loan payments took/.test(x)));
});

test('#834 while the bank waits, the rate is the usual one plus 2 points, whatever the recession does', () => {
  const s = ready({ seed: 7, hotels: 5 }); debtAt(s, .7); s.econ = { k: 3, left: 60, v: .8, n: 1 }; s.co.you.cash = -2e5; s.held = 0; G.econ(s);
  const usual = G.rateOf(s) - G.thinRate(s); assert.ok(G.thinRate(s) > .02, 'the low-cash extra is large here');
  const o = G.rescues(s).find(x => x.k === 'hold'); assert.ok(o && !o.why, o && o.why); assert.ok(G.rescue(s, 'hold')); const offer = feed(s);
  for (let i = 0; i < 8 && s.hold; i++) { const d = s.co.you.debt; s.co.you.cash = Math.min(s.co.you.cash, -2e5); week(s); if (!s.hold) break; const r = (s.co.you.debt / d - 1) * 52; assert.ok(r < usual + .0215, `week ${i}: ${(r * 100).toFixed(2)}% against ${((usual + .02) * 100).toFixed(2)}%`); }
  assert.match(offer, new RegExp(`${((usual + .02) * 100).toFixed(2)}% a year`.replace('.', '\\.'))); assert.match(offer, /plus 2 points/);
  const old = ready({ seed: 7, hotels: 5 }); debtAt(old, .7); old.econ = { k: 3, left: 60, v: .8, n: 1 }; old.co.you.cash = -2e5; old.hold = old.week + 10; delete old.holdRate; const g = G.migrate(copy(old)); assert.ok(g.holdRate > 0 && Math.abs(G.rateOf(g) - g.holdRate) < 1e-9, 'a wait in an old save gets the promised rate');
  g.hold = 0; G.hydrate(g); assert.equal(g.holdRate, 0);
});

test('#833 selling a hotel for cash does not hurt the credit rating', () => {
  for (const at of [.3, .5, .65]) { const s = ready({ seed: 7, hotels: 6, cash: 5e5 }); debtAt(s, at); const before = G.ratingParts(s), lev = a => a.find(p => p.k === 'lev') || a.lev; const was = lev(before); G.sell(s, G.mine(s).sort((a, b) => G.value(b) - G.value(a))[0]); const now = lev(G.ratingParts(s)); assert.ok(was && now); assert.ok(now.v <= was.v + .02, `${at}: owed ${was.v} then ${now.v}`); }
  const a = ready({ seed: 7, hotels: 6, cash: 0 }), lev = s => { const r = G.ratingParts(s); return (r.find ? r.find(p => p.k === 'lev') : r.lev).v; }; debtAt(a, .5); const thin = lev(a); a.co.you.cash = -1e6; assert.equal(lev(a), thin, 'an overdraft is not counted as cash');
});

test('#821 an offer the company cannot pay for shuts the button and says how much is missing', () => {
  const ui = js('ui.js'), take = (a, b) => ui.slice(ui.indexOf(a), ui.indexOf(b)); assert.ok(ui.includes('const bidShut ='), 'the table checks the cash before the tap'); let ok = true; const b = {}, $ = () => ({ querySelector: () => b }), S = { co: { you: { cash: 1e5 } } };
  const f = new Function('S', 'usd', 'buyOk', '$', take('  const bidShut =', '  function split()') + 'return bidButton;')(S, G.usd, () => ok, $);
  f({}, { cash: 15e4, price: 1e6 }); assert.equal(b.disabled, true); assert.equal(b.className, 'price'); assert.match(b.innerHTML, /\$50k short/);
  f({}, { cash: 9e4, price: 1e6 }); assert.equal(b.disabled, false); assert.equal(b.className, 'go'); assert.equal(b.innerHTML, 'Make the offer'); ok = false; f({}, { cash: 9e4, price: 1e6 }); assert.match(b.innerHTML, /Needs the board/);
  assert.match(take('  function split()', '  const paysSay'), /bidButton\(h, p\)/);
});

test('#826 a goal that would lose money now says so, and names a hire that pays when there is one', () => {
  const s = ready({ seed: 7, hotels: 1, doneAll: false }), p = (r, k, pay, name) => ({ r, k, pay, name, face: 1 }); s.pool = [p('ops', 1, 9000, 'Dear One'), p('fin', 1, 8000, 'Dear Two')];
  assert.match(G.goalHint(s, 4), /Hiring now would lose money/); assert.match(G.goalHint(s, 4), /You can wait/);
  const t = ready({ seed: 7, hotels: 8 }); t.pool = [p('ops', 1, 90000, 'Dear One'), p('mkt', 4, 10, 'Good Deal')]; assert.match(G.goalHint(t, 4), /^Good Deal, for .* should bring in about/); t.pool = []; assert.match(G.goalHint(t, 4), /Nobody is looking/);
  const u = ready({ seed: 7, hotels: 3, rep: 72, cash: 1e6 }); assert.match(G.goalHint(u, 8), /\$50k, then about \$300 a week, and earns nothing until an owner joins/); assert.ok(G.launch(u, 'Test'));
  assert.match(G.goalHint(u, 29), /No owner would join yet/); assert.match(G.goalHint(u, 29), /loses money every week|No campaign gets there|That takes about/);
  const a = G.brandPath(u, 0), b = G.brandPath(u, 3); assert.ok(b.weeks !== null && (a.weeks === null || b.weeks < a.weeks), 'a campaign gets there sooner'); assert.equal(a.need, G.flagNeed(a.h));
  const was = JSON.stringify(u); G.brandPath(u, 2); G.goalHint(u, 29); assert.equal(JSON.stringify(u), was, 'looking changes nothing');
  G.setPromo(u, null, 'brand', 3); let n = 0; while (!G.brandPath(u).weeks !== true && G.brandPath(u).weeks !== 0 && n < 200) { for (const h of G.mine(u)) { h.rep = 72; h.cond = 80; } u.co.you.cash = 1e7; week(u); n++; } assert.ok(Math.abs(n - b.weeks) <= Math.max(6, b.weeks * .25), `said ${b.weeks} weeks, took ${n}`);
});

test('#852 impossible amounts in a save are set right and reported, and a real save is left alone', () => {
  const base = ready({ seed: 5, hotels: 6, cash: 5e6, debt: 2e6 }); base.me.cash = 3e5; const load = f => { const s = copy(base); f(s); return G.migrate(s); };
  for (const [what, f, get] of [['cash', s => { s.co.you.cash = 1e308; }, g => g.co.you.cash], ['cash below', s => { s.co.you.cash = -1e300; }, g => g.co.you.cash], ['debt', s => { s.co.you.debt = 1e300; }, g => g.co.you.debt], ['negative debt', s => { s.co.you.debt = -1e18; }, g => g.co.you.debt], ['your cash', s => { s.me.cash = 1e300; }, g => g.me.cash], ['a term loan', s => { s.termLoans = [{ amt: 1e300, r: .08, pay: 1e299, w: 100, bank: 'x' }]; }, g => g.termLoans.length], ['a note', s => { s.notes = [{ to: 'A', h: 'B', amt: 1e300, due: 900, r: .09 }]; }, g => g.notes.length], ['the credit line', s => { s.cl = { lim: 1e300, used: 1e300, auto: 0 }; }, g => g.cl ? 1 : 0]]) {
    const g = load(f); assert.equal(get(g), 0, what); assert.match(feed(g), /too large to be real/, `${what} is reported`); for (let i = 0; i < 5; i++) { g.over = null; week(g); } assert.ok(Math.abs(G.worth(g)) < 1e13 && Number.isFinite(G.stake(g)), what); assert.equal(feed(G.migrate(copy(g))).match(/too large to be real/g)?.length || 0, feed(g).match(/too large to be real/g)?.length || 0, 'said once');
  }
  const pay = load(s => { s.team.ops = { r: 'ops', k: 3, name: 'Nils Ray', face: 1, pay: 1e12 }; }); assert.ok(pay.team.ops.pay < 1e5); const room = load(s => { const h = G.mine(s)[0]; h.val = 1e300; h.rate = 1e200; }); assert.ok(G.value(G.mine(room)[0]) < 1e9 && G.mine(room)[0].rate < 1e5);
  for (const cash of [5e6, 9.9e14, -4e7]) { const s = copy(base); s.co.you.cash = cash; const g = G.migrate(copy(s)); assert.equal(g.co.you.cash, cash, 'a large but possible amount stays'); assert.equal(g.co.you.debt, 2e6); assert.equal(g.me.cash, 3e5); assert.doesNotMatch(feed(g), /too large/); }
});
