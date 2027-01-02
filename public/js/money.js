// Room to Grow: the company's books, and what you can do when the money runs out. Rules only, no drawing.
// A spend asks first only when it is at least a quarter of the account it comes from, so routine spending stays one tap
const materialSpend = (cost, cash) => Number.isFinite(cost) && cost >= 25e3 && cost >= Math.max(0, cash) * .25;
// Money that is simply gone, such as paying far over the value, asks sooner than a spend you get something for
const materialLoss = (cost, cash) => Number.isFinite(cost) && (cost >= 1e5 || cost >= 25e3 && cost >= Math.max(0, cash) * .1);
// ---------- the books ----------
// s.bk.cur adds up the quarter so far. s.bk.q holds finished quarters, ten years of them.
// Big cash moves say what they are with book(). Whatever is left over is one-off costs and rewards, so the three statements always agree.
const LINES = ['rev', 'staff', 'supplies', 'amen', 'ads', 'mgr', 'building', 'town', 'ben', 'fee', 'inv', 'rent', 'firm', 'hq', 'int', 'tax'], MOVES = ['hotels', 'work', 'biz', 'office', 'prop', 'notes', 'own'], KEEP_Q = 40;
const sheet = s => ({ cash: s.co.you.cash, hotels: port(s), brand: feeValue(s), biz: bizValue(s) + firmValue(s) + raidValue(s) + destValue(s), office: hqValue(s), prop: fundValue(s), debt: s.co.you.debt, notes: owed(s), tre: s.tre ? s.tre.cost : 0 });
// tre is what treasury stock cost. That money is spent, so it is shown but never counted
const equity = b => b.cash + b.hotels + b.brand + b.biz + b.office + b.prop - b.debt - b.notes;
const newBook = s => ({ w: s.week, ...Object.fromEntries([...LINES, ...MOVES, 'taken'].map(k => [k, 0])), start: sheet(s) });
const book = (s, k, x) => { if (s.bk) s.bk.cur[k] += x; };
// work the builders you can own give no discount on. It is in the work line too, and firmGain leaves it out
const bookFar = (s, x) => { book(s, 'work', x); if (s.bk) s.bk.cur.far = (s.bk.cur.far || 0) + x; };
// one hotel's week. The building line takes the cents, so the parts add up to its profit
function tally(s, h, c) { if (!s.bk) return; const b = s.bk.cur; b.rev += h.rev; for (const k of ['staff', 'supplies', 'amen', 'ads', 'mgr', 'town', 'ben']) b[k] += c[k] || 0; b.supplies += c.extras; b.building += h.rev - h.last - (c.staff + c.supplies + c.extras + c.amen + c.ads + c.mgr + c.town + c.ben); }
// a statement from what was added up, and the sheets at each end
function statement(b, end) {
  const costs = b.staff + b.supplies + b.amen + b.ads + b.mgr + b.building + b.town + b.ben, run = b.rev - costs + b.fee + b.inv + b.rent + b.firm - b.hq - b.int - (b.tax || 0), d = k => end[k] - b.start[k];
  const loans = d('debt') - b.taken, invest = b.hotels + b.work + b.biz + b.office + b.prop, fund = loans + b.notes + b.own, once = d('cash') - run - invest - fund, profit = run + once, change = equity(end) - equity(b.start);
  return { ...b, end, costs, run, once, profit, loans, invest, fund, ops: run + once, cash: d('cash'), revalue: change - profit - b.own, change };
}
const nowBook = s => statement(s.bk.cur, sheet(s));
const join = a => a.reduce((x, y) => statement({ ...Object.fromEntries([...LINES, ...MOVES, 'taken'].map(k => [k, x[k] + y[k]])), w: x.w, start: x.start }, y.end));
// newest first: the period under way, then finished ones
function periods(s, year) {
  const all = [...s.bk.q.map(b => statement(b, b.end)), { ...nowBook(s), open: 1 }], yr = b => Math.floor((b.w - 1) / 52), out = [];
  for (const b of all) { const p = out[out.length - 1]; if (year && p && yr(p[0]) === yr(b)) p.push(b); else out.push([b]); }
  return out.map(a => ({ ...join(a), open: a[a.length - 1].open, year: yr(a[0]) + 1, q: Math.floor((a[0].w - 1) % 52 / 13) + 1 })).reverse();
}
function closeBooks(s) { if (!s.bk || (s.week - 1) % 13) return; const r = x => typeof x === 'number' ? Math.round(x) : Object.fromEntries(Object.entries(x).map(([k, v]) => [k, Math.round(v)])), end = sheet(s); s.bk.q.push(r1({ ...s.bk.cur, end }, r)); if (s.bk.q.length > KEEP_Q) s.bk.q.shift(); annualClose(s); s.bk.cur = newBook(s); }
const r1 = (b, r) => Object.fromEntries(Object.entries(b).map(([k, v]) => [k, r(v)]));
// ---------- when the money runs out ----------
const HOLD_AGAIN = 400, SHARK = { fee: .1, rate: .18, due: 52 };
const shortBy = s => Math.max(0, -s.co.you.cash);
const keepOf = (s, h) => { const p = saleOf(s, h); return p - bankCut(s, p); };
const quickSale = s => mine(s).filter(h => keepOf(s, h) >= shortBy(s) + 2e4).sort((a, b) => value(a) - value(b))[0] || mine(s).sort((a, b) => value(b) - value(a))[0];
const operatingNet = s => s.led ? s.led.net + (s.led.tax || 0) : 0;
const rescueDue = s => [...s.notes, ...(s.bond ? s.bond.list : [])].filter(n => n.due <= s.week + 12).reduce((a, n) => a + n.amt, 0) + (s.termLoans || []).reduce((a,l) => a + Math.min(l.amt, termPayment(l) * Math.min(12,l.w)),0);
const sharkLoan = s => { const due = rescueDue(s), burn = Math.max(0, -operatingNet(s)), up = x => Math.ceil(x / 1e4) * 1e4, most = Math.floor(worth(s) * .22 / 1e4) * 1e4, get = Math.max(up(shortBy(s) + 1e4), Math.min(up(shortBy(s) + 12 * burn + due + 5e4), most)); return { get, owe: Math.round(get * (1 + SHARK.fee)), due, uncovered: Math.max(0, shortBy(s) + due - get) }; };
// What waiting costs. usual: your rate without the extra the bank takes for low cash in a recession, which pauses while it waits. rate: what it adds to the loan. after: that extra comes back when the wait ends, if cash is still low
const WAITX = .02, pct2_ = x => (x * 100).toFixed(2) + '%';
const holdPlan = s => { const usual = s.hold && s.holdRate > 0 ? s.holdRate : usualRate(s), rate = usual + WAITX; return { weeks: bankOf(s).hold, usual, rate, week: Math.round(s.co.you.debt * rate / 52 + termList(s).reduce((a, l) => a + l.amt * (l.r + WAITX) / 52, 0)), after: s.econ.k === 3 && s.co.you.cash < thinCash(s) ? thinCash(s) : 0 }; };
const hasShark = s => s.notes.some(n => n.shark);
// every way out, with its price. why is empty when you can take it
function rescues(s) {
  const o = [], h = quickSale(s), l = sharkLoan(s), own = Math.ceil((shortBy(s) + 1e4) / 1e4) * 1e4;
  o.push({ k: 'shark', n: 'Take a rescue loan', x: l.get, owe: l.owe, due: l.due, uncovered: l.uncovered, why: hasShark(s) ? 'You already have one.' : worth(s) < l.owe * 4 ? 'You own too little for them to risk it.' : '' });
  if (s.co.you.debt + termDebt(s) > 1) o.push({ k: 'hold', n: 'Ask the bank for time', why: s.hold ? 'The bank is already waiting.' : !bankOf(s).hold ? `${bankOf(s).n} does not wait for anybody.` : s.held && ltv(s) > .85 ? 'You owe more than 85% of what your hotels are worth.' : s.held && s.week - s.held < HOLD_AGAIN ? `They gave you time in week ${s.held}. Not again so soon.` : '' });
  if (s.me && s.me.cash >= own) o.push({ k: 'own', n: 'Use your own money', x: own, why: '' });
  if (h && mine(s).length > 1) o.push({ k: 'sell', id: h.id, n: `Sell ${h.name}`, x: saleOf(s, h), get: keepOf(s, h), why: '' });
  return o;
}
function rescue(s, k) {
  const o = rescues(s).find(x => x.k === k); if (!o || o.why || !shortBy(s)) return false;
  if (k === 'sell') { sell(s, s.hotels.find(h => h.id === o.id)); return true; }
  if (k === 'own') return putIn(s, o.x);
  if (k === 'shark') { s.co.you.cash += o.x; book(s, 'notes', o.x); s.notes.push({ to: 'Last Harbor Lending', h: 'your rescue loan', amt: o.owe, due: s.week + SHARK.due, r: SHARK.rate, shark: 1 }); say(s, `Last Harbor Lending gave you ${usd(o.x)}. You owe ${usd(o.owe)} in a year.`); return true; }
  const p = holdPlan(s); s.holdRate = p.usual; s.hold = s.week + p.weeks; s.held = s.week; s.late = 0; s.me.pay = 0; bankSour(s); say(s, `The bank will wait ${p.weeks} weeks. It adds your interest to the loan at ${pct2_(p.rate)} a year, which is your usual ${pct2_(p.usual)} plus 2 points, and your salary stops.`); return true;
}
// ---------- the sixth week ----------
// The bank does not take a company that can easily pay. When debt is at most SOLVENT of what the hotels are worth, the line under which it also charges nothing extra, it sells the smallest hotel that clears the overdraft, or the largest ones until it is clear, at the price of any sale in a hurry. Rivals are treated the same way.
// Null when that cannot work, and then it takes the company as before
const SOLVENT = .4;
function bankSale(s) {
  const a = mine(s), need = shortBy(s) + 2e4; if (!shortBy(s) || a.length < 2 || ltv(s) > SOLVENT) return null;
  const one = a.filter(h => keepOf(s, h) >= need).sort((x, y) => value(x) - value(y))[0]; if (one) return [one];
  const out = []; let got = 0; for (const h of [...a].sort((x, y) => value(y) - value(x)).slice(0, a.length - 1)) { out.push(h); got += keepOf(s, h); if (got >= need) return out; }
  return null;
}
function bankSells(s) { const hs = bankSale(s); if (!hs) return false; for (const h of hs) { const p = saleOf(s, h), cut = bankCut(s, p); sell(s, h); const own = `You sold ${h.name} for `; s.feed = s.feed.filter(f => !(f.w === s.week && f.t.startsWith(own))); s.fresh = s.fresh.filter(t => !t.startsWith(own)); say(s, `You were overdrawn for six weeks, so the bank sold ${h.name} for ${usd(p)} to cover it. Buyers pay less in a hurry.${cut ? ` It kept ${usd(cut)} of that for the loan.` : ''}`, 'bad', 3); } bankSour(s); return true; }
const bankThreat = s => { const n = 6 - s.late, hs = bankSale(s), when = n > 0 ? `in ${wks_(n)}` : 'now'; return hs ? `The bank sells ${hs.length === 1 ? hs[0].name : `${hs.length} hotels`} ${when} to cover it, if you do not.` : `The bank takes over ${when}.`; };
// ---------- how it ended ----------
// the facts for the page when the bank or the board takes the company: what it was worth, what was in the account, and the biggest thing that took the money (#790)
function endFacts(s) {
  const l = s.led || {}, n = x => Number.isFinite(x) ? x : 0, wk = x => usd(Math.round(Math.abs(x))), op = n(l.op);
  if (s.over === 'fired') {
    const q = (s.pub.past || []).filter(x => x && x.q < x.want).slice(-3), out = s.board && s.board.out;
    return { figs: [['Your stake was worth', usd(stake(s))], ['You owned', `${Math.round(s.pub.own * 100)}%`], ['Investor trust', `${Math.round(n(s.pub.faith))}%`]], say: [...q.length ? [`Profit missed what investors expected in ${q.length === 1 ? 'the last quarter' : `${q.length} of the last ${(s.pub.past || []).length} quarters`}: ${q.map(x => `${usd(x.q)} against ${usd(x.want)} in week ${x.w}`).join(', ')}.`] : [], ...out ? [`${['', 'One', 'Two', 'Three', 'Four'][out]} of the four directors voted you out.`] : []] };
  }
  const took = [['Loan payments', n(l.int) + n(l.am) + Math.max(0, n(l.note))], ['The head office, your team and your salary', n(l.hq)], ['Everything outside the hotels', Math.max(0, op - n(l.int) - n(l.am) - Math.max(0, n(l.note)) - n(l.hq) - n(l.net))]].sort((a, b) => b[1] - a[1])[0];
  const late = s.late >= 6, net = n(l.net), short = shortBy(s), way = late && mine(s).length > 1 ? mine(s).filter(h => keepOf(s, h) >= short).sort((a, b) => value(a) - value(b))[0] : null;
  return { figs: [['The company was worth', usd(worth(s))], ['Company cash', usd(s.co.you.cash), 'bad'], ['It owed', usd(s.co.you.debt + owed(s))]], say: [!mine(s).length ? 'No hotels were left, and too little cash to start again.' : short ? `The account was ${late ? 'overdrawn six weeks in a row, by' : 'overdrawn by'} ${usd(short)} at the end.${way ? ` Selling ${way.name} would have covered it.` : ''}` : '', late && net >= 0 ? `The company made ${wk(net)} in its last week, which was not enough to fill the account in time.` : op < 0 && -op >= took[1] ? `The hotels themselves lost ${wk(op)} in the last week.` : took[1] >= 1 ? `${took[0]} took ${wk(took[1])} in the last week, and the hotels ${op < 0 ? 'lost' : 'made'} ${wk(op)}.` : ''].filter(Boolean) };
}
const wks_ = n => `${n} week${n === 1 ? '' : 's'}`;
const SAY = { sell: o => `${o.n}. You get ${usd(o.get)}`, shark: o => `Borrow ${usd(o.x)}, owe ${usd(o.owe)} in a year at 18%${o.uncovered ? ` (leaves ${usd(o.uncovered)} of the overdraft and upcoming repayments uncovered)` : ''}`, hold: (o, s) => { const p = holdPlan(s); return `Ask the bank to wait ${p.weeks} weeks. About ${usd(p.week)} a week of interest is added to what you owe, at ${pct2_(p.rate)} a year (your usual ${pct2_(p.usual)} plus 2 points), and your salary stops`; }, own: o => `Put in ${usd(o.x)} of your own` };
EV.push({ t: 'The account is empty', skip: 1, who: 'bank', f: () => null, b: (h, s) => `"You are ${usd(shortBy(s))} overdrawn. I have seen people come back from worse, and I have seen them wait too long. You have ${wks_(6 - s.late)}.${bankSale(s) ? ' After that I sell a hotel for you, and not for a good price.' : ''} What will you do?"`,
  c: (h, s) => [...rescues(s).filter(o => !o.why).map(o => [SAY[o.k](o, s), s => { rescue(s, o.k); }]), ['I will sort it out myself', () => { }]] });
// A company with one hotel that owes more than 85% of what it is worth has almost nobody left to help when the account runs dry: the bank gives time once at most,
// the rescue lender wants a bigger company, and there is no second hotel to sell (#850). The player hears it while the cash still lasts, once every half year while it holds,
// with how long the cash would last at the pace of the last weeks. Not in the first half year, when every Starlite starts this way. Only news: nothing else changes
const DEADWARN = 26;
function deadEnd(s) {
  const hs = mine(s), c = s.co.you, l = sharkLoan(s), own = s.me ? s.me.cash : 0; if (s.week <= DEADWARN || hs.length !== 1 || !(ltv(s) > .85) || !(hasShark(s) || worth(s) < l.owe * 4) || own >= 5e4) return null;
  const net = usualNet(s), weeks = c.cash < 0 ? 0 : net < 0 ? Math.floor(c.cash / -net) : null;
  return weeks === null || weeks > 26 ? null : { weeks, debt: ltv(s), time: !!bankOf(s).hold && !s.hold && !s.held };
}
function deadEndWeek(s) {
  const d = deadEnd(s); if (!d || s.deadWarn && s.week - s.deadWarn < DEADWARN) return; s.deadWarn = s.week; const h = mine(s)[0].name;
  say(s, `${d.time ? 'If the account runs dry, the bank can give you time once. After that nobody will help' : `If the account runs dry${s.held ? ' again' : ''}, nobody will help`}: you owe ${Math.round(d.debt * 100)}% of what ${h} is worth, and the rescue lender wants a bigger company. ${d.weeks ? `At the pace of the last weeks the cash lasts ${wks_(d.weeks)}. ` : ''}Pay down the loan, cut costs or earn more while you can.`, 'bad', 2);
}
function rescueWeek(s) {
  deadEndWeek(s);
  if (s.hold && s.week >= s.hold) { s.hold = 0; s.holdRate = 0; say(s, `The bank has waited long enough. Loan payments start again, at ${pct2_(rateOf(s))} a year.` + (s.co.you.cash < 0 ? ' The account is still overdrawn by ' + usd(-s.co.you.cash) + '.' : ''), 'bad'); }
  else if (s.hold && s.co.you.cash < 0) say(s, `The bank is waiting: ${usd(-s.co.you.cash)} overdrawn. Payments restart in ${wks_(s.hold - s.week)}. If still overdrawn, the six-week takeover countdown resumes.`, 'bad');
  if (!s.late) s.called = 0;
  if (s.late && mine(s).length) {
    if (s.late === 5 && s.called < 2) { s.called = 2; s.ev = { i: EVI('The account is empty'), x: {} }; }
    else if (!s.called && !s.ev) { s.called = 1; s.ev = { i: EVI('The account is empty'), x: {} }; }
  }
}
function moneyStart(s) { if (!s.bk || !s.bk.cur) s.bk = { q: [], cur: newBook(s) }; if (!Number.isInteger(s.deadWarn)) s.deadWarn = 0; if (s.hold === undefined) s.hold = 0; if (!s.hold) s.holdRate = 0; else if (!(Number.isFinite(s.holdRate) && s.holdRate > 0 && s.holdRate < 1)) s.holdRate = usualRate(s); // a wait that began before #834 gets the rate it was promised
  for (const b of [s.bk.cur, ...s.bk.q]) { for (const k of ['rent', 'firm', 'prop', 'town', 'ben', 'tax']) b[k] = b[k] || 0; for (const x of [b.start, b.end]) if (x) { x.prop = x.prop || 0; x.tre = x.tre || 0; } } // books from before the company could invest
}
