// Room to Grow: what happens to a rental building, and who owns it (#459, #466). Rules only, no drawing. The buildings, their tenants and the company's own list are in invest.js.
// Every rule about one building is the same whether the company owns it or you do. What differs is who pays: the company pays company tax and uses its own cash. You pay 30% tax on what the rent leaves, and the bank lends you up to 60%.
// s.me.lets = { seed: its own dice, own: [building], cov: 0 to 3, from: week you bought or raised the cover, man: 1 with a property manager, hist: [{ w, t, loss, paid }], bad: week the bank last took one, wait: week the board will hear another deal between you and the company }
// a building of yours can have loan: { amt: still owed, r: rate, pay: a week, late: dollars not paid, n: weeks not paid }
const RUNDOWN = .3, SHABBY = 40, WEARY = 2.5; // how much of its value a ruin has lost, where tenants stop signing, and points of condition lost in a year
const FIXPT = .0033; // what one point of condition costs to put back, against its value in perfect order. A little more than it adds, so nobody gets rich repairing and selling
const GLUT = .93; // each extra building of the same kind in the same city takes this much off the rents of all of them
// ---------- the city can have too many ----------
const letsOf = s => s.me && s.me.lets || NOLETS, NOLETS = { own: [], cov: 0, from: 0, man: 0, hist: [], bad: 0, wait: 0 };
const allLets = s => [...s.fund ? s.fund.own : [], ...letsOf(s).own], letBy = (s, id) => allLets(s).find(b => b.id === id), isMyLet = (s, b) => letsOf(s).own.includes(b);
const twins = (s, b) => allLets(s).filter(o => o !== b && o.id !== b.id && o.k === b.k && Math.floor(o.d / 3) === Math.floor(b.d / 3)), glutOf = (s, b) => Math.pow(GLUT, twins(s, b).length);
// what one more building really adds to your rents: what it earns, less what its twins lose. A building in both hands counts once, the city does not care who owns it
const twinLoss = (s, b) => twins(s, b).reduce((a, o) => a + plotRent(s, o), 0) * (1 - GLUT), plotAdds = (s, b) => Math.round(plotNet(s, b) - twinLoss(s, b));
// ---------- things that go wrong ----------
// y: how often for one building, a year. pts: points of condition lost, at least and at most. pay: a bill instead, against its value. out: tenants who have to leave. Storms and lawyers depend on the city, as they do for hotels
const LETHARM = [
  { k: 'fire', n: 'Fire at a rental', t: 'A fire', y: 1 / 60, pts: [25, 35], out: .5, r: () => 1 },
  { k: 'gale', n: 'Storm at a rental', t: 'A storm', y: 1 / 25, pts: [6, 14], r: c => RISKY.storm(c) },
  { k: 'burst', n: 'Burst pipe at a rental', t: 'A burst pipe', y: 1 / 14, pts: [3, 7], r: () => 1 },
  { k: 'sued', n: 'A tenant who sued', y: 1 / 30, pay: [.008, .022], r: c => RISKY.suit(c) } ];
const LETDED = [0, .002, .01, .03], LETLOAD = 1.25, LETHIST = 24; // what you pay yourself on each claim, against the building's value
const letDed = (s, b, l) => ROUND2(plotFine(s, b) * LETDED[l]), harmPart = h => (h.pay || h.pts.map(x => x * FIXPT));
// what a policy pays out on average in a year, against the building's value, plus the insurer's part. Worked out from the odds above, so the price is always fair
const letOver = (lo, hi, d) => hi <= d ? 0 : lo >= d ? (lo + hi) / 2 - d : (hi - d) * (hi - d) / 2 / (hi - lo);
const letRate = (c, l) => l ? LETHARM.reduce((a, h) => { const [lo, sp] = harmPart(h); return a + h.y * h.r(c) * letOver(lo, lo + sp, LETDED[l]); }, 0) * LETLOAD : 0;
const letPrem = (s, b, l) => plotFine(s, b) * letRate(Math.floor(b.d / 3), l) / 52, letUp = (claims, n) => Math.min(COVX.most, 1 + COVX.claim * claims / Math.max(1, n / 3)); // a landlord with thirty buildings has more claims, and is not a worse risk for it
const fixCost_ = (s, b) => Math.round((100 - b.c) * plotFine(s, b) * FIXPT);
// a week in the life of one building: a little wear, and now and then bad luck. who: 'co' or 'me'
function harmWeek(s, b, die, who) {
  if (b.work) return null; // the builders carry their own insurance
  b.c = Math.max(0, b.c - WEARY / 52); let r = rnd(die); const c = Math.floor(b.d / 3), h = LETHARM.find(h => (r -= h.y * h.r(c) / 52) < 0); if (!h) return null;
  const [lo, sp] = h.pay || h.pts, x = lo + rnd(die) * sp, full = plotFine(s, b), cost = h.pts ? Math.min(b.c, x) * full * FIXPT : x * full, loss = ROUND2(cost); if (loss < 1) return null;
  if (h.pts) b.c = Math.max(0, b.c - x); if (h.out) b.u = b.u.map(t => t && rnd(die) < h.out ? null : t);
  const co = who === 'co', l = co ? coverOf(s, 'let') : letsOf(s).cov, own = l ? Math.min(loss, letDed(s, b, l)) : loss, paid = loss - own, cash = paid - (h.pay ? loss : 0), p = co ? s.co.you : s.me; p.cash += cash;
  const hist = co ? s.cov.hist : letsOf(s).hist; hist.push(co ? { w: s.week, k: 'let', t: h.n, loss, paid } : { w: s.week, t: h.n, loss, paid }); if (hist.length > (co ? COVX.keep : LETHIST)) hist.shift();
  const at = `${co ? 'the company\'s' : 'your own'} ${PLOT[b.k].n.toLowerCase()} ${onSt(b.d)}`; say(s, `${h.pay ? `A tenant of ${at} sued, and it cost ${usd(loss)}` : `${h.t} did ${usd(loss)} of damage to ${at}`}.${l ? paid ? ` The cover paid ${usd(paid)}.` : ' That is less than the part you agreed to pay.' : ' It had no cover.'}`, 'bad'); return { h, loss, paid };
}
// repairs are done by a crew over a weekend or two. The owner pays
const fixWhy = (s, b) => !b || b.c > 99 ? 'fine' : (isMyLet(s, b) ? s.me.cash : s.co.you.cash) < fixCost_(s, b) ? 'cash' : '';
function fixPlot(s, id) { const b = letBy(s, id); if (fixWhy(s, b)) return false; const c = fixCost_(s, b); if (isMyLet(s, b)) s.me.cash -= c; else { s.co.you.cash -= c; book(s, 'work', -c); } b.c = 100; return true; }
// ---------- a building of your own ----------
const HOMELOAN = { most: .6, up: 0, weeks: 1560, fee: .01, miss: 8, bar: 104 }, MANCUT = .08, LENDS = [0, .3, .6];
const homeRate = s => clamp(s.base + HOMELOAN.up, .04, .14), loanPay = (amt, r) => amt * (r / 52) / (1 - Math.pow(1 + r / 52, -HOMELOAN.weeks));
const lateLets = s => letsOf(s).own.filter(b => b.loan && b.loan.n > 0), barred = s => letsOf(s).bad ? Math.max(0, letsOf(s).bad + HOMELOAN.bar - s.week) : 0;
const loanOwed = b => b.loan ? b.loan.amt + b.loan.late : 0, letsWorth = s => letsOf(s).own.reduce((a, b) => a + plotVal(s, b) * CUT - loanOwed(b), 0), letsDebt = s => letsOf(s).own.reduce((a, b) => a + loanOwed(b), 0);
// what you need today to buy it with this much borrowed, and what the loan takes each week
function myPlan(s, b, part, price = plotPrice(s, b)) { const amt = Math.round(price * part), r = homeRate(s), fee = Math.round(amt * HOMELOAN.fee); return { price, amt, r, fee, cash: price - amt + fee, pay: amt ? Math.round(loanPay(amt, r)) : 0 }; }
const myWhy = (s, b, part, price) => !b || !LENDS.includes(part) ? 'no' : part && barred(s) ? 'barred' : s.me.cash < myPlan(s, b, part, price).cash ? 'cash' : '';
function takeMine(s, b, part, price) { const p = myPlan(s, b, part, price); s.me.cash -= p.cash; b.paid = p.price; if (p.amt) b.loan = { amt: p.amt, r: p.r, pay: p.pay, late: 0, n: 0 }; else delete b.loan; s.me.lets.own.push(b); }
function buyMine(s, id, part = 0) { const f = s.fund, b = f.list.find(b => b.id === id); if (myWhy(s, b, part)) return false; f.list.splice(f.list.indexOf(b), 1); takeMine(s, b, part); fullUp(s); say(s, `You bought a building for yourself: ${plotName(b)}.`, 'good'); return true; }
// one building in a normal week, line by line: what comes in, and where it goes. Rent is taxed like salary, on what is left after the costs of running the building and the interest on its loan
function myWeek(s, b) {
  const L = letsOf(s), rent = plotRent(s, b), up = plotUp(s, b), man = L.man ? Math.round(rent * MANCUT) : 0, prem = Math.round(letPrem(s, b, L.cov) * letUp(L.hist.filter(x => x.paid > 0 && s.week - x.w < COVX.years).length, L.own.length)), int = b.loan ? Math.round(b.loan.amt * b.loan.r / 52) : 0;
  const net = rent - up - man - prem, tax = net - int > 0 ? Math.round((net - int) * PERSONAL_RATES.rent) : 0, pay = b.loan ? Math.min(b.loan.pay, Math.round(b.loan.amt + int)) : 0; return { rent, up, man, prem, int, net, tax, pay, left: net - tax - pay };
}
const mySale = (s, b) => { const p = Math.round(plotVal(s, b) * CUT), q = personalSaleQuote(s, p, b.paid), owe = Math.round(loanOwed(b)); return { price: p, tax: Math.round(q.tax), owe, get: Math.round(q.net) - owe }; };
const sellMineWhy = (s, b) => !b || !isMyLet(s, b) ? 'no' : mySale(s, b).get + s.me.cash < 0 ? 'owe' : '';
const dropMine = (s, b) => { const L = s.me.lets; L.own.splice(L.own.indexOf(b), 1); delete b.loan; };
function sellMine(s, id) { const b = letBy(s, id); if (sellMineWhy(s, b)) return false; const q = mySale(s, b), owe = Math.round(loanOwed(b)); s.me.cash += personalSale(s, q.price, b.paid) - owe; dropMine(s, b); backToTown(s, b); say(s, `You sold a building of your own for ${usd(q.price)}: ${plotName(b)}.`); return true; }
function payLoan(s, id) { const b = letBy(s, id); if (!b || !b.loan || s.me.cash < loanOwed(b)) return false; s.me.cash -= loanOwed(b); delete b.loan; return true; }
function setMyCover(s, l) { const L = s.me.lets; if (!Number.isInteger(l) || l < 0 || l > 3 || l === L.cov || (l === 0 || l > L.cov) && myCoverWait(s)) return false; L.cov = l; L.from = s.week; return true; }
const myCoverWait = s => { const L = letsOf(s); return L.cov ? Math.max(0, L.from + COVX.term - s.week) : 0; }, setMan = (s, on) => { const L = s.me.lets, v = on ? 1 : 0; if (L.man === v) return false; L.man = v; return true; };
// the right rent for how full it is, as the property chief sees it. The manager you hire for your own goes by the same rule
const askFor = (s, b) => { const e = econ(s), used = plotFull(b), all = b.u.length; return used < all * .6 || e < .95 ? 0 : used === all && e > 1.03 ? 2 : 1; };
// ---------- between you and the company ----------
// Nobody sets the price. The company pays you what any buyer would, and you pay it the full value, so it is never worse off for dealing with you. Once it is listed, the board votes on every one of these
const movePrice = (s, b) => isMyLet(s, b) ? Math.round(plotVal(s, b) * CUT) : plotVal(s, b), moveWait = s => Math.max(0, (letsOf(s).wait || 0) - s.week);
function moveWhy(s, b, part = 0) {
  if (!b || !allLets(s).includes(b)) return 'no'; if (s.hold || s.over) return 'hold'; if (s.pub.on && moveWait(s)) return 'wait'; const p = movePrice(s, b);
  if (!isMyLet(s, b)) return myWhy(s, b, part, p); if (s.co.you.cash < p) return 'cocash'; const q = personalSaleQuote(s, p, b.paid); return q.net - loanOwed(b) + s.me.cash < 0 ? 'owe' : '';
}
// a director asks what is in it for the other shareholders. The price is fair, so it comes down to whether they trust you, and whether the company can spare the money
const moveLean = (s, x, p, buys) => .5 + (x.t - 50) / 20 + (buys ? ({ grow: .5, safe: -.5, cash: -1.5, crew: 0 })[x.v] + (p <= s.co.you.cash * .25 ? 1 : -1.5) - (ltv(s) > .5 ? 1.5 : 0) : ({ grow: -.5, safe: .5, cash: 1.5, crew: 0 })[x.v]) > 0;
function moveLet(s, id, part = 0) {
  const b = letBy(s, id); if (moveWhy(s, b, part)) return false; const mine_ = isMyLet(s, b), p = movePrice(s, b);
  if (s.pub.on && s.board.seats.length) { const yes = 1 + s.board.seats.filter(x => moveLean(s, x, p, mine_)).length, won = yes >= 3; boardLog(s, yes, won ? `The board agreed to the deal between you and the company: ${plotName(b)}.` : 'The board refused a deal between you and the company. You can ask again in 13 weeks.'); if (!won) { s.me.lets.wait = s.week + 13; return false; } }
  if (mine_) { const owe = loanOwed(b); s.co.you.cash -= p; book(s, 'prop', -p); s.me.cash += personalSale(s, p, b.paid) - owe; dropMine(s, b); b.paid = p; s.fund.own.push(b); say(s, `You sold a building to the company for ${usd(p)}: ${plotName(b)}.`); }
  else { s.fund.own.splice(s.fund.own.indexOf(b), 1); s.co.you.cash += p; book(s, 'prop', p); takeMine(s, b, part, p); say(s, `You bought a building from the company for ${usd(p)}: ${plotName(b)}.`); }
  return true;
}
// ---------- your week as a landlord ----------
// Rent comes in first, then the bills, then the bank. If your cash cannot pay the bank, your broker sells shares, as for any bill of yours. Your home and your art are never sold for a mortgage: after eight weeks without a payment the bank takes that one building, and the debt goes with it
function letsWeek(s) {
  const L = s.me && s.me.lets; if (!L || !L.own.length) return; const m = s.me, gone = [];
  const did = L.own.map(b => { const x = myWeek(s, b); if (x.net - x.int > 0) personalIncome(s, 'rent', x.net - x.int); m.cash += x.net - x.tax; return [b, x]; });
  for (const [b, x] of did) {
    const l = b.loan; if (!l) continue; const due = x.pay + l.late; if (m.cash < due) for (const y of Object.keys(m.port)) if (m.cash < due) trade(s, y, (m.cash - due) * 1.02 - 1e3);
    if (m.cash >= due) { m.cash -= due; l.amt = Math.max(0, l.amt + x.int - x.pay); l.late = l.n = 0; if (l.amt < 1) { delete b.loan; say(s, `You paid off the loan on a building of yours: ${plotName(b)}.`, 'good'); } }
    else { l.late += x.pay; l.amt = Math.max(0, l.amt + x.int - x.pay); l.n++; if (l.n >= HOMELOAN.miss) gone.push(b); else if (l.n === 1) say(s, `You could not pay the bank for your own building, ${plotName(b)}. After ${HOMELOAN.miss} weeks it takes the building.`, 'bad', 3); }
  }
  for (const b of gone) { dropMine(s, b); backToTown(s, b); L.bad = s.week; say(s, `The bank took a building of yours: ${plotName(b)}. You owe nothing more on it, and the company was never part of it.`, 'bad', 4); }
  for (const b of [...L.own]) { if (tenantsWeek(s, b, L)) say(s, `A building of your own is empty: ${plotName(b)}.`, 'bad'); harmWeek(s, b, L, 'me'); }
  if (L.man && s.week % 4 === 0) for (const b of L.own) { b.ask = askFor(s, b); if (b.c < 72 && fixCost_(s, b) + (b.loan ? b.loan.pay * 8 : 0) <= m.cash) fixPlot(s, b.id); }
}
// short of cash for anything else, your buildings go after your shares and your art, and before your home
function letsShort(s) { const L = s.me.lets; let n = 0; while (L && s.me.cash < 0) { const b = L.own.filter(b => mySale(s, b).get > 0).sort((a, b) => mySale(s, a).get - mySale(s, b).get)[0]; if (!b) break; sellMine(s, b.id); n++; } return n; }
// ---------- the property chief, and the finance chief ----------
Object.assign(DECIDE, { fixlet: { j: 'lets', n: (s, x, id) => { const b = letBy(s, id); return `Repair a building for ${usd(fixCost_(s, b))}: ${plotName(b)}`; }, size: (s, x, id) => fixCost_(s, letBy(s, id)), ok: (s, x, id) => { const b = letBy(s, id); return !!b && !isMyLet(s, b) && b.c < 90; }, why: (s, x, id) => { const b = letBy(s, id); return b.c < SHABBY ? 'Nobody will sign a lease there as it stands.' : `Its condition is ${Math.round(b.c)} of 100. Good order brings the rents back up, and puts most of the money back into its value.`; }, did: (s, x, id) => `repaired a building: ${plotName(letBy(s, id))}`, go: (s, x, id) => fixPlot(s, id) } });
// ---------- older and imported saves ----------
function letsStart(s) {
  const m = s.me; if (!m) return; const o = m.lets && typeof m.lets === 'object' && !Array.isArray(m.lets) ? m.lets : {}, num = (x, lo, hi) => Number.isFinite(x) && x >= lo && x <= hi, wk = x => num(x, 0, 1e6) ? x : 0;
  const ids = new Set([...s.fund.own, ...s.fund.list].map(b => b.id)), own = plotsRead(s, o.own); for (const b of own) { while (ids.has(b.id)) { b.id = s.fund.id++; } ids.add(b.id); if (b.paid === undefined) b.paid = Math.round(b.v); const l = b.loan; if (l && num(l.amt, 0, 1e12) && num(l.r, 0, .3) && num(l.pay, 0, 1e11)) b.loan = { amt: l.amt, r: l.r, pay: l.pay, late: num(l.late, 0, 1e12) ? l.late : 0, n: Number.isInteger(l.n) && l.n > 0 ? Math.min(l.n, HOMELOAN.miss - 1) : 0 }; else delete b.loan; }
  for (const b of s.fund.own) delete b.loan;
  m.lets = { seed: Number.isInteger(o.seed) ? o.seed : s.seed ^ 0x2be71f, own, cov: [1, 2, 3].includes(o.cov) ? o.cov : 0, from: wk(o.from), man: o.man ? 1 : 0, hist: (Array.isArray(o.hist) ? o.hist : []).filter(x => x && num(x.w, 0, 1e6) && num(x.loss, 0, 1e12) && num(x.paid, 0, 1e12) && LETHARM.some(h => h.n === x.t)).map(x => ({ w: x.w, t: x.t, loss: x.loss, paid: x.paid })).slice(-LETHIST), bad: wk(o.bad), wait: Math.min(wk(o.wait), s.week + 13) };
}
// ---------- answers for the screens ----------
Object.assign(OPEN, { lets: OPEN.deals }); Object.assign(LOCK, { lets: LOCK.deals });
// a normal week for the company, after its own tax. A building it does not have yet is insured the way the others are
function coWeek(s, b) { const rent = plotRent(s, b), up = plotUp(s, b), l = coverOf(s, 'let'), prem = l ? Math.round(letPrem(s, b, l) * claimUp(s, 'let')) : 0, net = rent - up - prem, tax = net > 0 ? Math.round(net * taxRate(s)) : 0; return { rent, up, man: 0, prem, int: 0, net, tax, pay: 0, left: net - tax }; }
const letWeek = (s, b) => isMyLet(s, b) ? myWeek(s, b) : coWeek(s, b);
// every way to pay for one that is for sale: who owns it, what it takes today, and what it leaves in a normal week as it is let now
const letWays = (s, b) => [{ who: 'co', part: 0, cash: plotPrice(s, b), have: s.co.you.cash, left: coWeek(s, b).left, why: !buyOk(s, plotPrice(s, b)) ? 'board' : '' }, ...LENDS.map(part => { const p = myPlan(s, b, part), loan = p.amt ? { amt: p.amt, r: p.r, pay: p.pay, late: 0, n: 0 } : undefined; return { who: 'me', part, cash: p.cash, have: s.me.cash, amt: p.amt, r: p.r, pay: p.pay, left: myWeek(s, { ...b, loan }).left, why: part && barred(s) ? 'barred' : '' }; })];
// everything the page for a building on sale has to say, before you buy it: the price, the loan, what is paid today, and one normal week with the loan in it.
// i: its place in letWays. plan: the company's loan from finPlan. The interest comes off before tax, as it does in the real week. lost: what your other buildings like it would lose in rent
function buyQuote(s, b, i, plan) {
  const me = i > 0, price = plotPrice(s, b), p = me ? myPlan(s, b, LENDS[i - 1]) : { fee: 0, years: 0, ...(plan || { price, amt: 0, r: 0, pay: 0, cash: price }) }, week = me ? myWeek(s, { ...b, loan: p.amt ? { amt: p.amt, r: p.r, pay: p.pay, late: 0, n: 0 } : undefined }) : coWeek(s, b);
  if (!me && p.amt) { week.int = Math.round(p.amt * p.r / 52); week.pay = p.pay; week.tax = week.net > week.int ? Math.round((week.net - week.int) * taxRate(s)) : 0; week.left = week.net - week.tax - week.pay; }
  return { me, price, amt: p.amt, r: p.r, fee: p.fee, pay: p.pay, cash: p.cash, years: me ? HOMELOAN.weeks / 52 : p.years, have: me ? s.me.cash : s.co.you.cash, week, lost: Math.round(twinLoss(s, b)), fix: fixCost_(s, b) };
}
const buyLet = (s, id, i, fin) => i === 0 ? buyPlot(s, id, fin) : buyMine(s, id, LENDS[i - 1]);
const letTotals = s => ({ co: s.fund.own.reduce((a, b) => a + coWeek(s, b).left, 0), me: letsOf(s).own.reduce((a, b) => a + myWeek(s, b).left, 0) }), myCoverCost = (s, l) => Math.round(letsOf(s).own.reduce((a, b) => a + letPrem(s, b, l), 0) * letUp(letsOf(s).hist.filter(x => x.paid > 0 && s.week - x.w < COVX.years).length, Math.max(1, letsOf(s).own.length)));
// what needs somebody: a loan that is late, or a building nobody will sign for. Not if there is a manager or a property chief to see to it
const letsNeed = s => [...lateLets(s).map(b => ({ b, k: 'late', left: HOMELOAN.miss - b.loan.n })), ...allLets(s).filter(b => b.c < SHABBY && !(isMyLet(s, b) ? letsOf(s).man : runsIt(s, 'cre', 'lets'))).map(b => ({ b, k: 'worn' }))];
