// Room to Grow: four banks. Each one lends on its own terms, and has its own temper when money is short. Rules only, no drawing.
// s.bank = { k: your bank, since: week you came, good: { bank: weeks you borrowed there and kept your word } }. There is one primary revolving facility; fixed-term contracts may come from any open lender.
// Vale Savings is the bank every game had before this file, with the very same numbers. An older save starts there, so its loan, rate and lock do not move
// spread: on top of the base rate. steep: how fast the rate climbs once you owe more than 40% of what your hotels are worth. down: the part of a purchase that must be your own cash. ltv and cover: how far it lends. hold: weeks it waits when you run dry, 0 if it does not. slump: extra rate in a recession. cut: what is left of a credit line when one starts
// weak: when it loses patience (profit covers payments less than cover times, or debt over ltv of your hotels, for w weeks), what it then adds, and what takes that off again
const BANKS = {
  vale: { n: 'Vale Savings', boss: 'Marguerite Vale', face: 109, bg: '#17695c', open: () => true, need: '', spread: 0, steep: .2, down: DOWN, ltv: .7, cover: 1.2, hold: 13, slump: 0, cut: .5, weak: { cover: 1, ltv: .85, w: 8, sur: .01, back: [1.15, .78] }, d: 'Fair in good times and firm in bad ones. The bank you started with.' },
  moss: { n: 'Mossgate Mutual', boss: 'Hattie Mossgate', face: 233, bg: '#4a5d23', open: s => mine(s).length > 1 || s.bank.k === 'moss', need: 'Opens when you own two hotels.', spread: .005, steep: .2, down: .25, ltv: .7, cover: 1.15, hold: 26, slump: -.015, cut: 1, weak: { cover: .8, ltv: .95, w: 26, sur: .005, back: [1, .85] }, d: 'Costs a little more in good times, and stays with you. In a recession it lowers your rate and leaves your credit line alone.' },
  thim: { n: 'Thimblewick Brothers', boss: 'Silas Thimblewick', face: 407, bg: '#3a3f58', open: s => worth(s) >= 2e6 || s.bank.k === 'thim', need: 'Opens when the company is worth $2M.', spread: -.0125, steep: .35, down: .35, ltv: .5, cover: 1.6, hold: 0, slump: 0, cut: .25, weak: { cover: 1.3, ltv: .6, w: 4, sur: .025, back: [1.5, .55] }, d: 'Lends cheaply to people who hardly need it, and charges the most to anyone who owes a lot. It counts every dollar and waits for nobody.' },
  quik: { n: 'Quickmoor Capital', boss: 'Rex Quickmoor', face: 351, bg: '#7a3b1d', open: s => worth(s) >= 3e6 || s.bank.k === 'quik', need: 'Opens when the company is worth $3M.', spread: .012, steep: .1, down: .12, ltv: .8, cover: 1.05, hold: 13, slump: .025, cut: .5, weak: { cover: .95, ltv: .92, w: 8, sur: .015, back: [1.1, .85] }, d: 'Lends the most, asks for the least down, and does not mind when you owe a lot. If you owe little, the others cost less. In a recession it raises your rate.' } };
const GOODYEAR = .001, GOODMAX = .003, MOVEFEE = .01, MOVELOW = 2500, MOVEWAIT = 26;
const bankOf = s => BANKS[s.bank && s.bank.k] || BANKS.vale, goodAt = (s, k) => s.bank && s.bank.good[k] || 0;
// a year of borrowing and paying on time is worth a tenth of a point, up to three
const loyalOff = (s, k = s.bank ? s.bank.k : 'vale') => Math.min(GOODMAX, Math.floor(goodAt(s, k) / 52) * GOODYEAR), bankRate = s => { const b = bankOf(s); return b.spread + (slump(s) ? b.slump : 0) - loyalOff(s); };
const pts_ = x => ({ .005: 'half a point', .01: 'a point', .015: 'a point and a half', .02: 'two points', .025: 'two and a half points' })[x] || `${+(x * 100).toFixed(1)} points`;
// what borrowing x, or paying back when x is below zero, does to a week of interest. More debt lifts the rate on the whole loan, and on a credit line in use, so the new part alone says too little.
// h is a hotel bought with it, which counts as value from the first week, and carry is what its seller lets you pay later. Tried on and put back, so nothing changes
function loanMove(s, x, h = null, carry = 0) { const c = s.co.you, was = c.debt, notes = s.notes, o = h && h.o, at = () => [rateOf(s), c.debt * (rateOf(s) + (s.hold ? .02 : 0)) / 52 + creditCost(s)], a = at(); c.debt = Math.max(0, was + x); if (h) h.o = 'you'; if (carry) s.notes = [...notes, { amt: carry }]; const b = at(); b[1] += carry * .09 / 52; c.debt = was; if (h) h.o = o; s.notes = notes; return { r0: a[0], r1: b[0], was: Math.round(a[1]), now: Math.round(b[1]) }; }
// ---------- what one purchase can borrow (#700, #701, #703) ----------
// The bank looks at what the hotel itself brings in, not only at what you own already.
// weeks: how much of its trading history counts. A year holds every season once, so a slow month or a festival cannot decide. strong: covering the payments this many times over what the bank wants earns a bigger loan. more: how much bigger, as a part of the price. floor: a hotel that earns too little still gets this part of the usual loan, because your other hotels stand behind it
// note: the part of a seller's note, and of its interest, the bank counts against its own loan. The seller is paid after the bank, so it is not all of it. cash: what you always have to put in yourself
const UNDER = { weeks: 52, strong: 1.5, more: .1, floor: .7, note: .5, cash: .1 };
// an average week after staff and upkeep, before any loan. Weeks without a record count as usual for a hotel of its kind
const cashAvg = h => { const a = (h.hist || []).filter(Number.isFinite).slice(-UNDER.weeks), usual = h.val * T[h.t].cap * .8 / 52; return (a.reduce((x, y) => x + y, 0) + (UNDER.weeks - a.length) * usual) / UNDER.weeks - trustRent(h); };
// First purchase only: a proven, refreshed unit can back an independent with
// its own earnings as well as the target's. No extra credit line or seller note.
// The loan still needs cash down, 80% combined collateral and stressed coverage.
function firstUnitLimit(s, hs, price, carry, taken, down) {
  if (!firstDeal(s) || hs.length !== 1 || hs[0].o !== 'ind' || hs[0].flag || carry || taken || owed(s) || s.hold || s.sur || s.econ.k >= 2 || s.week > 52 || !(usualNet(s) > 0)) return 0;
  const h = mine(s)[0], recent = h.hist.slice(-4), target = hs[0], debt = s.co.you.debt;
  if (h.work || h.cond < 85 || h.rep < 65 || !h.am.length || recent.length < 4 || !recent.every(x => x > 0)) return 0;
  const earnings = (recent.reduce((a, x) => a + x, 0) / 4 - trustRent(h) + Math.max(0, cashAvg(target)) * .75) * 52;
  let lo = 0, hi = Math.max(0, Math.min(price * (1 - down), .8 * (value(h) + value(target)) - debt));
  for (let i = 0; i < 18; i++) {
    const n = (lo + hi) / 2, rate = loanMove(s, n, target).r1 + .026;
    if ((debt + n) * rate * bankOf(s).cover <= earnings) lo = n; else hi = n;
  }
  const most = Math.floor(lo), pay = x => (debt + x) * (loanMove(s, x, target).r1 + .026) / 52;
  return { most, week: earnings / 52, pay, times: x => pay(x) < 1 ? null : earnings / 52 / pay(x) };
}
// hs: what you buy. carry: what the seller lets you pay later. taken: debt that comes with a group. by: what set the limit
function loanTerms(s, hs, price, carry = 0, taken = 0, down = bankOf(s).down) {
  const b = bankOf(s), r = rateOf(s) + .026, week = hs.reduce((a, h) => a + cashAvg(h), 0), half = carry * UNDER.note, others = taken * r + half * NOTE.rate, pays = x => (week * 52 / x - others) / r;
  const recentLoss = hs.length > 0 && hs.every(h => (h.hist || []).slice(-13).length === 13 && h.hist.slice(-13).every(Number.isFinite)) && hs.reduce((sum, h) => sum + h.hist.slice(-13).reduce((a, x) => a + x, 0) - 13 * trustRent(h), 0) < 0;
  const usual = Math.max(0, price * (1 - down) - half), more = recentLoss ? 0 : clamp(pays(b.cover * UNDER.strong) - usual, 0, price * UNDER.more), bears = Math.max(pays(b.cover), usual * UNDER.floor), own = price * (1 - UNDER.cash) - carry, back = room(s, hs, taken + half, more);
  const share = Math.max(0, Math.min(usual + more, own)), standard = Math.max(0, Math.round(Math.min(share, bears, back))), expansion = firstUnitLimit(s, hs, price, carry, taken, down), most = Math.max(standard, expansion ? expansion.most : 0);
  return { most, firstUnit: most > standard ? expansion : null, week, recentLoss, more: Math.max(0, Math.round(Math.min(usual + more, own, bears, back) - usual)), least: Math.round(price - carry - most), cover: b.cover, by: most > standard ? 'firstunit' : s.hold ? 'hold' : back < Math.min(share, bears) ? 'back' : bears < share ? 'hotel' : own < usual + more ? 'cash' : more > 0 ? 'strong' : 'share', pay: x => (x * r + others) / 52, times: x => { const p = (x * r + others) / 52; return p < 1 ? null : week / p; } };
}
// ---------- comparing and moving ----------
// what your company looks like to another bank. Tried on and put back, so nothing changes
function atBank(s, k, f) { const was = { bank: s.bank, sur: s.sur, lock: s.lock }; if (k !== s.bank.k) { s.bank = { ...s.bank, k }; s.sur = 0; s.lock = null; } const x = f(); Object.assign(s, was); return x; }
const bankTerms = (s, k) => atBank(s, k, () => ({ rate: rateOf(s), most: line(s), more: room(s), takes: line(s) >= s.co.you.debt + owed(s) }));
const bankFee = s => s.co.you.debt < 1 ? 0 : Math.max(MOVELOW, Math.round(s.co.you.debt * MOVEFEE / 100) * 100);
const bankWhy = (s, k) => !BANKS[k] ? 'gone' : k === s.bank.k ? 'here' : !BANKS[k].open(s) ? 'shut' : s.hold ? 'hold' : s.cl && s.cl.used > 0 ? 'line' : s.co.you.debt >= 1 && s.bank.since && s.week - s.bank.since < MOVEWAIT ? 'soon' : !bankTerms(s, k).takes ? 'much' : s.co.you.cash < bankFee(s) ? 'cash' : '';
// the whole loan goes, on the new bank's terms. A rate lock, an extra charge and an unused credit line belong to the old bank and stay behind
function moveBank(s, k) {
  if (bankWhy(s, k)) return false; const f = bankFee(s), had = s.co.you.debt >= 1; s.co.you.cash -= f; s.lock = null; s.sur = 0; s.weak = 0; s.cl = null;
  s.bank.k = k; s.bank.since = s.week; say(s, had ? `${BANKS[k].n} took over your loan of ${usd(s.co.you.debt)}.` : `${BANKS[k].n} is your bank now.`, 'good'); return true;
}
// a good week: you owe something, you are not overdrawn, and the bank has nothing to complain about. Losing its patience, or asking it to wait, costs half your history there
function bankWeek(s) { const b = s.bank; if (!s.sur && !s.hold && !s.late && s.co.you.cash >= 0) for (const k of Object.keys(BANKS)) if ((k === b.k ? s.co.you.debt : 0) + termAt(s,k).reduce((a,l)=>a+l.amt,0) >= 1) b.good[k] = goodAt(s,k) + 1; }
const bankSour = s => { const b = s.bank; if (b) b.good[b.k] = Math.floor(goodAt(s, b.k) / 2); };
// the person who calls you
const bankerOf = s => { const b = bankOf(s); return { name: b.boss, face: b.face, bg: b.bg }; };
// ---------- older and imported saves ----------
function bankStart(s) { const b = s.bank && typeof s.bank === 'object' ? s.bank : {}, g = {}; for (const k in BANKS) if (b.good && Number.isInteger(b.good[k]) && b.good[k] > 0) g[k] = Math.min(b.good[k], 1e5); s.bank = { k: Object.hasOwn(BANKS, b.k) ? b.k : 'vale', since: Number.isInteger(b.since) && b.since >= 0 && b.since <= s.week ? b.since : 0, good: g }; }
