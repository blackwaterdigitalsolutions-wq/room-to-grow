// Room to Grow: a line of credit, and stock options for executives. Rules only, no drawing.
// ---------- line of credit ----------
// s.cl = { lim, used, auto: pay it back from spare cash, at: week the limit was set, k: the economy last week, over: what a cut left you owing above the limit }
// What you use sits in owed(), so it counts in loan to value, in coverage and in what the bank will still lend.
const CL = { min: 5e4, fee: .01, keep: .005, more: .03, spare: 1e5, top: .8, weeks: 13, again: 26 }, slump = s => !!s.econ && s.econ.k === 3;
const creditMax = s => Math.floor(Math.max(0, Math.min(port(s) * .12, (mine(s).reduce((a, h) => a + noi(h), 0) + fees(s) * 52) * .5)) / CL.min) * CL.min;
const creditRate = s => rateOf(s) + CL.more;
const creditWhy = s => s.cl ? 'open' : s.hold ? 'The bank is already giving you time.' : slump(s) && bankOf(s).cut < 1 ? 'The bank opens no new lines in a recession.' : coverage(s) < 1 ? 'Your profit has to cover your loan payments first.' : creditMax(s) < CL.min ? 'Your hotels need to earn more first.' : s.co.you.cash < creditMax(s) * CL.fee ? 'You need cash for the fee.' : '';
function openCredit(s) { if (creditWhy(s)) return false; const lim = creditMax(s); s.co.you.cash -= lim * CL.fee; s.cl = { lim, used: 0, auto: 0, at: s.week, k: s.econ.k, over: 0 }; say(s, `The bank opened a ${usd(lim)} line of credit.`, 'good'); return true; }
// it reaches a little past the point where ordinary loans stop
const creditFree = s => !s.cl || s.hold ? 0 : Math.max(0, Math.floor(Math.min(s.cl.lim - s.cl.used, port(s) * CL.top - s.co.you.debt - owed(s))));
function drawCredit(s, x) { x = Math.round(x); if (!(x > 0) || x > creditFree(s)) return false; s.cl.used += x; s.co.you.cash += x; book(s, 'notes', x); return true; }
function payCredit(s, x) { if (!s.cl) return false; x = Math.round(Math.min(x, s.cl.used)); if (!(x > 0) || x > s.co.you.cash) return false; s.cl.used -= x; s.co.you.cash -= x; book(s, 'notes', -x); return true; }
const canRaise = s => !!s.cl && !s.hold && !slump(s) && s.week - s.cl.at >= CL.again && creditMax(s) >= s.cl.lim * 1.2;
function raiseCredit(s) { if (!canRaise(s)) return false; const lim = creditMax(s), f = (lim - s.cl.lim) * CL.fee; if (s.co.you.cash < f) return false; s.co.you.cash -= f; Object.assign(s.cl, { lim, at: s.week, over: 0 }); say(s, `Your line of credit is now ${usd(lim)}.`, 'good'); return true; }
function closeCredit(s) { if (!s.cl || s.cl.used > 0) return false; s.cl = null; return true; }
const creditCost = s => s.cl ? (s.cl.used * creditRate(s) + s.cl.lim * CL.keep) / 52 : 0;
function creditWeek(s) {
  const l = s.cl, c = s.co.you; if (!l) return;
  if (slump(s) && l.k !== 3 && bankOf(s).cut < 1) { l.lim = Math.max(CL.min, Math.floor(l.lim * bankOf(s).cut / CL.min) * CL.min); l.at = s.week; l.over = Math.max(0, l.used - l.lim); say(s, `The bank cut your line of credit to ${usd(l.lim)}.${l.over ? ` It takes back the ${usd(l.over)} above that, a part each week.` : ''}`, 'bad'); }
  l.k = s.econ.k;
  if (l.used > l.lim && !s.hold) { const x = Math.round(Math.min(l.used - l.lim, Math.max(1e4, l.over / CL.weeks))); l.used -= x; c.cash -= x; book(s, 'notes', -x); }
  if (c.cash < 0) { const x = Math.min(Math.ceil(-c.cash + 1e4), creditFree(s)); if (drawCredit(s, x)) say(s, `Your line of credit covered ${usd(x)}. You have ${usd(creditFree(s))} left on it.`, 'bad'); }
  else if (l.auto && l.used > 0 && c.cash > CL.spare) payCredit(s, c.cash - CL.spare);
}
// ---------- fixed-rate term loans ----------
const TERM_YEARS = [3, 5, 10, 20];
const termList = s => Array.isArray(s.termLoans) ? s.termLoans : [];
// Each term contract is tied to its originating lender. Legacy contracts had no
// lender field; their best available attribution is the saved primary bank.
const bankKey = k => typeof k === 'string' && Object.hasOwn(BANKS,k);
const termBank = (s, l) => bankKey(l.bank) ? l.bank : bankKey(s.bank?.k) ? s.bank.k : 'vale';
const termAt = (s, k) => termList(s).filter(l => termBank(s, l) === k);
const termBankOpen = (s,k) => bankKey(k) && (BANKS[k].open(s) || termAt(s,k).length > 0);
const bankBalance = (s, k) => termAt(s, k).reduce((a, l) => a + l.amt, 0) + (k === s.bank.k ? s.co.you.debt + (s.cl?.used || 0) : 0);
const termDebt = s => termList(s).reduce((a, l) => a + l.amt, 0);
const termPayment = l => l.w <= 1 ? l.amt * (1 + l.r / 52) : Math.min(l.amt * (1 + l.r / 52), l.pay);
const termAnnual = s => termList(s).reduce((a, l) => a + termPayment(l) * 52, 0);
const termInterest = s => termList(s).reduce((a, l) => a + l.amt * (l.r + (s.hold ? .02 : 0)) / 52, 0);
const paymentFor = (x, r, weeks) => r > 0 ? x * (r / 52) / -Math.expm1(-weeks * Math.log1p(r / 52)) : x / weeks;
const debtService = s => s.co.you.debt * (rateOf(s) + .026) + (owed(s) - bondOwed(s) - termDebt(s)) * .09 + bondCost(s) * 52 + termAnnual(s);
function termQuote(s, amount, years, k = s.bank.k) {
  const x = Math.floor(amount), w = years * 52;
  if (!Number.isSafeInteger(x) || x < 1 || !TERM_YEARS.includes(years) || !bankKey(k)) return null;
  const r = Math.max(0, atBank(s, k, () => loanMove(s, x).r1)), pay = paymentFor(x, r, w);
  const income = mine(s).reduce((a, h) => a + noi(h), 0) + fees(s) * 52;
  const service = debtService(s) + s.co.you.debt * (Math.max(0, loanMove(s, x).r1) - rateOf(s)) + pay * 52;
  const why = !termBankOpen(s,k) ? BANKS[k].need : s.hold ? 'The bank is waiting for payments.' : x > atBank(s, k, () => room(s)) ? 'Above this lender limit.' : income < BANKS[k].cover * service ? 'Profit does not cover the scheduled payments.' : (s.termLoans || []).length >= 32 ? 'Pay off a term loan first.' : '';
  return { amt: x, r, pay, w, why, bank: k };
}
// what a new term loan does to everything you owe already. It pushes the rate up on the main loan, and on a credit line in use, so its own payment alone says too little (#787)
function termAdds(s, amount) { const m = loanMove(s, amount), more = m.now - m.was - amount * (m.r1 + (s.hold ? .02 : 0)) / 52; return { r0: m.r0, r1: m.r1, more: s.co.you.debt + (s.cl ? s.cl.used : 0) < 1 ? 0 : Math.max(0, Math.round(more)) }; }
function termMax(s, years, k = s.bank.k) { if (!termBankOpen(s,k)) return 0; let lo=0,hi=Math.min(Number.MAX_SAFE_INTEGER,Math.floor(atBank(s,k,()=>room(s)))); while(lo<hi){const mid=Math.floor((lo+hi+1)/2),p=termQuote(s,mid,years,k);if(p&&!p.why)lo=mid;else hi=mid-1;}return lo; }
const termLeft = (l, extra = 0) => { const a=Math.max(0,l.amt-extra); return a ? Math.max(1,Math.ceil(l.r>0?-Math.log1p(-a*l.r/52/l.pay)/Math.log1p(l.r/52):a/l.pay)) : 0; };
function takeTerm(s, amount, years, k = s.bank.k) {
  const p = termQuote(s, amount, years, k); if (!p || p.why) return false;
  s.termLoans ||= []; s.termLoans.push({ amt: p.amt, r: p.r, pay: p.pay, w: p.w, bank: k }); s.co.you.cash += p.amt; book(s, 'notes', p.amt);
  say(s, `${BANKS[k].n} lent ${usd(p.amt)} for ${years} years, at ${usd(p.pay)} each week.`); return true;
}
// ---------- borrowing part of a price ----------
// For a rental building, something you build (#654), a side business or a company (#702). fin = { part: how much of the price, years, bank }, or nothing to pay in cash.
// It is an ordinary term loan with every one of its limits, backed by the hotels you own and by what they earn. What you buy with it adds nothing to the limit, so this never lends more than the bank does.
// As with a hotel, the lender wants part of the price in cash. most: termMax for this lender and term, when the caller has it already
const FINPART = [0, .25, .5, 1], FINMIN = 1e4; // no lender writes a loan smaller than this for part of a price (#838)
function finPlan(s, price, fin, most) {
  const none = { price, amt: 0, r: 0, pay: 0, cash: price, years: 0, bank: '' }; if (!fin || !(fin.part > 0) || !bankKey(fin.bank) || !TERM_YEARS.includes(fin.years)) return none;
  const amt = Math.floor(Math.min(price * fin.part, price * (1 - BANKS[fin.bank].down), most ?? termMax(s, fin.years, fin.bank))), q = amt < FINMIN ? null : termQuote(s, amt, fin.years, fin.bank);
  return !q || q.why ? none : { price, amt: q.amt, r: q.r, pay: Math.round(q.pay), cash: price - q.amt, years: fin.years, bank: fin.bank };
}
// the loan itself. Only called once nothing else can stop the purchase
const finTake = (s, p) => p.amt < 1 || takeTerm(s, p.amt, p.years, p.bank);
function payTerm(s, i, amount) {
  if (!Number.isFinite(amount) || amount <= 0) return false; const l = termList(s)[i], x = Math.min(l?.amt || 0, Math.floor(amount));
  if (!l || !Number.isFinite(x) || x <= 0 || x > s.co.you.cash) return false;
  l.amt -= x; s.co.you.cash -= x; book(s, 'notes', -x);
  if (l.amt < .000001) s.termLoans.splice(i, 1);
  else l.w = termLeft(l);
  return true;
}
// Scheduled principal is a financing cash movement, not interest or tax expense. On a bank hold the term pauses and its interest is capitalized.
function termWeek(s) {
  let cost = 0;
  for (const l of s.termLoans || []) {
    const interest = l.amt * (l.r + (s.hold ? .02 : 0)) / 52;
    if (s.hold) { l.amt += interest; l.pay = paymentFor(l.amt, l.r, l.w); book(s, 'int', interest); book(s, 'notes', interest); continue; }
    const principal = l.w <= 1 ? l.amt : Math.min(l.amt, Math.max(0, l.pay - interest));
    l.amt -= principal; l.w--; s.notePaid += principal; cost += interest + principal;
    const lender = BANKS[termBank(s,l)].n, last = l.amt * (1 + l.r / 52);
    if (l.amt <= .000001) say(s, `Your ${lender} term loan is paid off.`, 'good');
    else if (l.w === 1 && (last >= 100000 || last >= Math.max(1,s.co.you.cash) * .1)) say(s, `Your final ${lender} term loan payment of ${usd(last)} is due next week.`);
  }
  if (s.termLoans) s.termLoans = s.termLoans.filter(l => l.amt > .000001);
  return cost;
}
function termStart(s) { if (!Array.isArray(s.termLoans)) s.termLoans = []; else s.termLoans = s.termLoans.filter(l => l && Number.isFinite(l.amt) && l.amt > 0 && Number.isFinite(l.r) && l.r >= 0 && Number.isFinite(l.pay) && l.pay > l.amt * l.r / 52 && Number.isInteger(l.w) && l.w > 0).map(l => ({ ...l, bank: termBank(s,l) })); }

// ---------- stock options ----------
// x.opt = { n: shares, strike, w: week granted, used: shares already bought, g: which size }
// A quarter can be used after a year, then a sixteenth every 13 weeks for three more. They only use them when the price is above the strike.
const GRANT = [{ n: 'Small', p: .0025, cut: .1, mood: 9 }, { n: 'Medium', p: .005, cut: .2, mood: 18 }, { n: 'Large', p: .01, cut: .3, mood: 27 }], OPTW = 208, SH = 1e7;
const shares = s => s.pub.sh || SH, sharePrice = s => Math.max(0, mcap(s)) / shares(s);
const vestedOf = (s, o) => { const a = s.week - o.w; return a < 52 ? 0 : Math.min(1, .25 + Math.floor((a - 52) / 13) * .0625); };
const optWorth = (s, o) => Math.max(0, sharePrice(s) - o.strike) * (o.n - o.used);
const waiting = (s, x) => !!x && !!x.opt && vestedOf(s, x.opt) < 1;
const ownAfter = (s, n) => s.pub.own * shares(s) / (shares(s) + n);
// what the screen shows before you agree
function grantPlan(s, r, g) { const x = s.hq.exec[r], G = GRANT[g]; if (!x || !G) return null; const n = Math.round(shares(s) * G.p); return { n, strike: sharePrice(s), pay: Math.round(x.pay * (1 - G.cut) / 10) * 10, was: x.pay, own: s.pub.own, after: ownAfter(s, n), all: ownAfter(s, n + execs(s).reduce((a, e) => a + (e.opt ? e.opt.n - e.opt.used : 0), 0)), why: !s.pub.on ? 'private' : x.opt ? 'has' : sharePrice(s) <= 0 ? 'price' : '' }; }
function grant(s, r, g) { const p = grantPlan(s, r, g); if (!p || p.why) return false; const x = s.hq.exec[r]; x.pay = p.pay; x.opt = { n: p.n, strike: p.strike, w: s.week, used: 0, g }; x.mood = Math.min(100, x.mood + 8); say(s, `${x.name} took options for part of their pay.`, 'good'); return true; }
// they sit through a bad year for options that still pay, and lose heart over ones that do not
const optMood = (s, x) => !waiting(s, x) ? 0 : GRANT[x.opt.g].mood * clamp(sharePrice(s) / Math.max(1e-9, x.opt.strike), .4, 1.6);
const tied = (s, x) => !!x && (!!x.home || !!x.gift) || waiting(s, x) && sharePrice(s) > x.opt.strike;
function optWeek(s) {
  if (!s.pub.on) return;
  for (const x of execs(s)) {
    const o = x.opt; if (!o) continue; const n = (vestedOf(s, o) >= 1 ? o.n : Math.floor(o.n * vestedOf(s, o))) - o.used;
    if (n > 0 && sharePrice(s) > o.strike * 1.02) { const was = s.pub.own, c = n * o.strike; s.pub.own = ownAfter(s, n); s.pub.sh = shares(s) + n; useKept(s, Math.min(n, keptFree(s))); s.co.you.cash += c; book(s, 'own', c); o.used += n; if (o.used === n || was >= .5 && s.pub.own < .5) say(s, `${x.name} used some options. You now own ${(s.pub.own * 100).toFixed(1)}%.${was >= .5 && s.pub.own < .5 ? ' That is under half, so the board has the last word.' : ''}`, s.pub.own < .5 && was >= .5 ? 'bad' : ''); }
    if (o.used >= o.n || vestedOf(s, o) >= 1 && s.week - o.w > OPTW + 104) x.opt = null; // all used, or two more years without paying off
  }
}
// ---------- treasury stock ----------
// s.tre = { n: shares the company bought back and kept, cost: what it paid for them }. They have no vote and no payout, so shares(s) leaves them out
// x.gift = { n, w: week given, g: which size } is an award an executive gets after a year. Until then the shares stay in s.tre, so an executive who leaves early leaves them behind
const AWARD = [{ n: 'Small', p: .001, mood: 8 }, { n: 'Medium', p: .0025, mood: 14 }, { n: 'Large', p: .005, mood: 20 }], AWARDW = 52, CALM = { by: 200, most: 10 };
const noKept = () => ({ n: 0, cost: 0 }), keptPart = s => s.tre.n / (shares(s) + s.tre.n);
const keptFree = s => Math.max(0, s.tre.n - execs(s).reduce((a, x) => a + (x.gift ? x.gift.n : 0), 0)); // not promised to anybody
const freePart = s => keptFree(s) / (shares(s) + keptFree(s));
// shares leave at the average price the company paid
function useKept(s, n) { const t = s.tre; if (!(n > 0)) return; if (n >= t.n - .5) { s.tre = noKept(); return; } t.cost -= t.cost * n / t.n; t.n -= n; }
const trustFor = f => Math.min(CALM.most, Math.round(f * CALM.by)); // investors like shares that can never come back
const addTrust = (s, f) => { s.pub.faith = Math.min(100, s.pub.faith + trustFor(f)); };
function cancelKept(s) { const n = keptFree(s), f = freePart(s); if (!s.pub.on || !(n > 0)) return false; useKept(s, n); addTrust(s, f); say(s, 'You canceled your treasury stock for good.'); return true; }
function awardPlan(s, r, g) { const x = s.hq.exec[r], G = AWARD[g]; if (!x || !G) return null; const n = Math.round(shares(s) * G.p); return { n, worth: n * sharePrice(s), own: s.pub.own, after: ownAfter(s, n), mood: G.mood, why: !s.pub.on ? 'private' : x.gift ? 'has' : keptFree(s) < n ? 'few' : '' }; }
function award(s, r, g) { const p = awardPlan(s, r, g); if (!p || p.why) return false; const x = s.hq.exec[r]; x.gift = { n: p.n, w: s.week, g: +g }; x.mood = Math.min(100, x.mood + p.mood); say(s, `${x.name} gets shares if they stay a year.`, 'good'); return true; }
function awardWeek(s) {
  for (const x of execs(s)) {
    const a = x.gift; if (!a || s.pub.on && s.week - a.w < AWARDW) continue; x.gift = null; const n = Math.min(a.n, s.tre.n); if (!s.pub.on || !(n > 0)) continue;
    const was = s.pub.own; s.pub.own = ownAfter(s, n); s.pub.sh = shares(s) + n; useKept(s, n); const lost = was >= .5 && s.pub.own < .5;
    say(s, `${x.name} got their shares. You now own ${(s.pub.own * 100).toFixed(1)}%.${lost ? ' That is under half, so the board has the last word.' : ''}`, lost ? 'bad' : '');
  }
}
// new shares sold, or bought back, change how many there are
const reshare = (s, m) => { if (!s.pub.on) return; s.pub.sh = shares(s) * m; const f = s.raid && s.raid.foe; if (f) { f.pct /= m; f.friend /= m; } };
function capitalStart(s) {
  if (s.pub.sh !== undefined && !(Number.isFinite(s.pub.sh) && s.pub.sh > 0 && s.pub.sh <= 1e13)) delete s.pub.sh;
  termStart(s);
  const t = s.tre; if (!s.pub.on || !t || !(t.n > 0 && Number.isFinite(t.n) && t.cost >= 0 && Number.isFinite(t.cost))) s.tre = noKept();
  if (s.hq) for (const r in s.hq.exec) { const x = s.hq.exec[r], a = x && x.gift; if (a && !(AWARD[a.g] && a.n > 0 && Number.isFinite(a.n) && a.w > 0)) x.gift = null; }
  if (s.cl === undefined) s.cl = null; const l = s.cl; if (l && !(l.lim > 0 && l.used >= 0)) s.cl = null;
  if (s.hq) for (const r in s.hq.exec) { const x = s.hq.exec[r], o = x && x.opt; if (o && !(GRANT[o.g] && o.n > 0 && o.used >= 0 && o.strike >= 0 && o.w > 0)) x.opt = null; }
}

// Splits change the unit, not the capital structure. In particular do not
// call reshare(): that dilutes rival holders when actual shares are issued.
const SPLITS = [2, 3, 10, .2, .1];
function splitPlan(s, ratio) {
  const count = shares(s), after = count * ratio, price = sharePrice(s);
  const votes = 1 + (s.board?.seats || []).filter(x => x.t >= 50).length;
  const why = !s.pub.on ? 'private' : !SPLITS.includes(ratio) || !Number.isFinite(after) || after < 1e4 || after > 1e12 ? 'size' : !holdsVote(s) && votes < 3 ? 'board' : '';
  return { count, after, price, priceAfter: price / ratio, votes, why };
}
function splitCompany(s, ratio) {
  const q = splitPlan(s, ratio); if (q.why) return false;
  s.pub.sh = q.after; priceSplit(s, ratio);
  if (s.tre) s.tre.n *= ratio;
  for (const x of execs(s)) {
    if (x.opt) { x.opt.n *= ratio; x.opt.used *= ratio; x.opt.strike /= ratio; }
    if (x.gift) x.gift.n *= ratio;
  }
  if (s.comp) {
    s.comp.grant.n *= ratio; s.comp.grant.earned *= ratio;
    s.comp.priceGoal /= ratio; if (s.comp.last) s.comp.last.price /= ratio;
  }
  // No cash, cap, ownership, trust or sentiment change; simply a new unit.
  if (!holdsVote(s)) boardLog(s, q.votes, 'Stock split approved.');
  say(s, 'Shares split. Ownership and company value are unchanged.', 'good'); return true;
}
const ownershipText = x => x < .5 && x >= .4995 ? "49.9%" : +(x * 100).toFixed(1) + "%";
const shareNumber = n => n.toLocaleString('en-US', { maximumFractionDigits: 0 });
const shareMoney = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
