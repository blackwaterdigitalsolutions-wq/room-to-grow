// Room to Grow: head office, extra departments and executives. Rules only, no drawing.
// ---------- offices ----------
const HQ = [
  { n: 'The back room', c: 0, up: 0, need: 1, seats: 0, spare: 0, d: 'A desk, a kettle and a view of the ice machine.' },
  { n: 'Rooms above a shop', c: 8e4, up: 300, need: 3, seats: 8, spare: 0, d: 'Two rooms, a real door and a sign with your name on it.' },
  { n: 'An office building downtown', c: 5e5, up: 1800, need: 6, seats: 8, spare: 3, yld: .03, d: 'A lobby, meeting rooms and people you have not met yet.' },
  { n: 'A tower on the skyline', c: 3e6, up: 6500, need: 10, seats: 8, spare: 8, yld: .0125, d: 'The tallest thing on the street. You can see it from the ferry.' }];
const MOVE = 6;
// ---------- departments ----------
const DEPT = {
  hr: { n: 'People team', lv: 1, d: 'Managers are happier, and staff cost less.', fx: l => `Staff cost ${l * 2}% less. Managers feel ${l * 5} points better` },
  prod: { n: 'Product lab', lv: 1, d: 'Better signatures, and more from the ones you have.', fx: l => `What signatures do grows by ${l * 15}%, and new ones score higher` },
  eng: { n: 'Engineering', lv: 2, d: 'Rooms wear slower and waste less.', fx: l => `Rooms wear ${l * 8}% slower. Supplies cost ${l * 4}% less` },
  inv: { n: 'Investment desk', lv: 2, d: 'Spare company cash earns interest.', fx: l => `Cash above $100k earns ${(1.5 + l * .8).toFixed(1)}% a year` } };
const dept = (s, k) => s.hq && s.hq.dept[k] || 0;
const deptCost = (s, k) => Math.round(3e4 * (dept(s, k) + 1) * priceNow);
const deptRun = (s, l) => l * (150 + 25 * mine(s).length) * priceNow;
const deptOpen = (s, k) => !!DEPT[k] && s.hq.lv >= DEPT[k].lv;
const interest = s => { const l = dept(s, 'inv'), x = s.co.you.cash - 1e5; return l && x > 0 ? Math.round(x * Math.min(.015 + l * .008, s.base - .008) / 52) : 0; };
const deptName = k => k === 'eng' ? 'engineering team' : DEPT[k].n.toLowerCase(); // as it reads inside a sentence
function growDept(s, k) { const c = deptCost(s, k); if (!deptOpen(s, k) || dept(s, k) >= 3 || s.co.you.cash < c) return false; s.co.you.cash -= c; s.hq.dept[k] = dept(s, k) + 1; setPx(s); say(s, `Your ${deptName(k)} ${s.hq.dept[k] > 1 ? 'got bigger' : 'is up and running'}.`, 'good'); return true; }
function cutDept(s, k) { if (!dept(s, k)) return false; if (!--s.hq.dept[k]) delete s.hq.dept[k]; setPx(s); return true; }
// what one more step would earn each week, before what it costs to run. For the screens
function deptGain(s, k) {
  const l = dept(s, k), hs = mine(s).filter(h => !shut(h)), at = n => { s.hq.dept[k] = n; setPx(s); return k === 'inv' ? interest(s) : yearly(s, () => hs.reduce((a, h) => a + profitAt(s, h, h.rate), 0)) + (k === 'eng' ? n * .08 * mine(s).reduce((a, h) => a + h.rooms * T[h.t].ref * .6, 0) / 160 : 0); };
  if (!DEPT[k]) return 0; const x = Math.round(at(l + 1) - at(l)); if (l) s.hq.dept[k] = l; else delete s.hq.dept[k]; setPx(s); return x;
}
// ---------- renting, buying and moving ----------
// q.how is rent or own. The price of an office follows prices and the economy, so an owned one can gain or lose
const RENT = .1, CLOSE = .95, LEND = .7;
const hqPrice = (s, lv) => Math.round(HQ[lv].c * (1 + (econ(s) - 1) * 1.2));
const rentOf = (s, lv) => Math.round(hqPrice(s, lv) * RENT / 52), depositOf = (s, lv) => rentOf(s, lv) * 8;
const hqLoan = (s, lv) => Math.min(Math.round(hqPrice(s, lv) * LEND), room(s));
const hqNext = s => { const lv = s.hq.lv + 1, n = HQ[lv]; if (!n) return null; const own = mine(s).length, price = hqPrice(s, lv), loan = hqLoan(s, lv), dep = depositOf(s, lv), cash = s.co.you.cash, why = s.hq.w ? 'moving' : own < n.need ? 'hotels' : ''; return { ...n, lv, price, loan, rent: rentOf(s, lv), dep, why, can: { rent: !why && cash >= dep, own: !why && cash >= price, loan: !why && loan > 0 && cash >= price - loan } }; };
function moveHq(s, how = 'own') {
  const n = hqNext(s), q = s.hq; if (!n || !n.can[how]) return false; const c = s.co.you;
  book(s, 'office', -(how === 'rent' ? n.dep : n.price)); if (how === 'rent') c.cash -= n.dep; else { const l = how === 'loan' ? n.loan : 0; c.cash -= n.price - l; c.debt += l; }
  q.next = { lv: n.lv, how: how === 'rent' ? 'rent' : 'own', rent: n.rent, dep: how === 'rent' ? n.dep : 0 }; q.w = MOVE; return true;
}
function arrive(s) { // the old place is sold, or its deposit comes back
  const q = s.hq, n = q.next || { lv: Math.min(q.lv + 1, 3), how: 'own', rent: 0, dep: 0 }, was = PAYLV[q.lv]; s.co.you.cash += hqHeld(s); book(s, 'office', hqHeld(s)); Object.assign(q, { lv: n.lv, how: n.how, rent: n.rent, dep: n.dep, since: s.week, next: null, floors: Array(n.how === 'own' ? HQ[n.lv].spare : 0).fill(null) }); hang(s, 'office', { lv: n.lv });
  // a bigger office pays bigger salaries. Nobody goes past the fair rate for it, and nobody loses pay
  let up = 0; for (const x of execs(s)) { const p = Math.round(Math.max(x.pay, Math.min(x.pay * PAYLV[q.lv] / was, execPay(x.k, s))) / 10) * 10; if (p > x.pay) { up += p - x.pay; x.pay = p; } }
  if (up) say(s, `With the bigger office, your executives' pay goes up by ${usd(up)} a week.`);
}
// the building you are in now: buy it from the landlord, or sell it and stay as a tenant
const buyCost = (s, loan) => { const p = hqPrice(s, s.hq.lv), l = loan ? hqLoan(s, s.hq.lv) : 0; return { price: p, loan: l, cash: p - l - s.hq.dep }; };
function buyHq(s, loan) { const q = s.hq; if (!q.lv || q.how !== 'rent' || q.w) return false; const b = buyCost(s, loan); if (s.co.you.cash < b.cash || loan && !b.loan) return false; s.co.you.cash -= b.cash; s.co.you.debt += b.loan; book(s, 'office', -(b.cash + b.loan)); Object.assign(q, { how: 'own', rent: 0, dep: 0, floors: Array(HQ[q.lv].spare).fill(null) }); say(s, 'You own the building now. The new sign goes up this week.', 'good'); return true; }
function leaseBack(s) { const q = s.hq; if (!q.lv || q.how !== 'own' || q.w) return false; const v = hqHeld(s), d = depositOf(s, q.lv); s.co.you.cash += v - d; book(s, 'office', v - d); Object.assign(q, { how: 'rent', rent: rentOf(s, q.lv), dep: d, since: s.week, floors: [] }); say(s, `You sold the building for ${usd(v)} and stayed on as a tenant.`); return true; }
const hqHeld = s => { const q = s.hq; return !q.lv ? 0 : q.how === 'rent' ? q.dep : Math.round(hqPrice(s, q.lv) * CLOSE); };
const hqValue = s => { const q = s.hq; if (!q) return 0; const n = q.w && q.next; return hqHeld(s) + (n ? n.how === 'rent' ? n.dep : Math.round(hqPrice(s, n.lv) * CLOSE) : 0); };
// ---------- spare floors ----------
const ASK = [{ n: 'Low', m: .85, p: .1 }, { n: 'Fair', m: 1, p: .06 }, { n: 'High', m: 1.15, p: .025 }], TEN = ['Barrow and Sons', 'Quillon Systems', 'Pebble Foods', 'Sable Health', 'a law firm', 'a map maker', 'a travel desk', 'a dentist'];
const floorRent = s => Math.round(hqPrice(s, s.hq.lv) * (HQ[s.hq.lv].yld || 0) * ASK[s.hq.ask].m / 52);
const letIncome = s => s.hq && s.hq.how === 'own' ? s.hq.floors.reduce((a, f) => a + (f ? f.r : 0), 0) : 0;
function setAsk(s, i) { if (!ASK[i]) return false; s.hq.ask = i; return true; }
function floorsWeek(s) {
  const q = s.hq, e = econ(s); if (!q.lv) return;
  if (q.how === 'rent') { if (s.week > q.since && (s.week - q.since) % 52 === 0) { const up = Math.round(q.rent * Math.max(1, priceNow / yearAgo(s))); if (up > q.rent) { q.rent = up; say(s, `The landlord put your office rent up to ${usd(q.rent)} a week.`, 'bad'); } } return; }
  for (let i = 0; i < q.floors.length; i++) { const f = q.floors[i]; if (f && (s.week >= f.until || e < .93 && rnd(s) < .012)) { q.floors[i] = null; say(s, `${f.n.replace(/^./, c => c.toUpperCase())} moved out of your building.`); } else if (!f && rnd(s) < ASK[q.ask].p * e) { const used = q.floors.filter(Boolean).map(f => f.n), free = TEN.filter(n => !used.includes(n)), n = free[rnd(s) * free.length | 0]; if (n) { q.floors[i] = { n, r: floorRent(s), until: s.week + 52 + (rnd(s) * 104 | 0) }; say(s, `${n.replace(/^./, c => c.toUpperCase())} rented a floor for ${usd(q.floors[i].r)} a week.`, 'good'); } } }
}
const hqRun = s => s.hq ? HQ[s.hq.lv].up + (s.hq.how === 'rent' ? s.hq.rent : 0) - letIncome(s) + Object.keys(DEPT).reduce((a, k) => a + deptRun(s, dept(s, k)), 0) + Object.values(s.hq.exec).reduce((a, x) => a + (x ? x.pay : 0), 0) + acaRun(s) : 0;
// ---------- executives ----------
// each one runs jobs for you, three here and the rest in duties.js and handover.js. The last three of them are in chiefs.js. You choose which, how much they may spend in a year, and how much cash they must leave
const EXEC = {
  coo: { n: 'Chief operating officer', s: 'COO', r: 'ops', d: 'Runs the hotels day to day.', jobs: { care: ['Repairs and refreshes', 'Even where there is no manager.'], staff: ['Hiring managers', 'Fills empty desks, trains people and keeps them happy.'], rates: ['Room rates', 'Turns on managed rates everywhere.'] } },
  cfo: { n: 'Chief financial officer', s: 'CFO', r: 'fin', d: 'Looks after the debt.', jobs: { debt: ['Paying down loans', 'When the last four weeks and the latest week made money. The credit line comes first, then bank debt over 45% of hotel value. Pauses while a rescue loan is outstanding.'], lock: ['Locking good rates', 'When bank rates are low, or the bank offers you a deal.'], notes: ['Paying sellers early', 'Seller loans cost 9% a year.'], tax: ['Tax planning', 'Cuts the company income tax rate by up to 6 points.'] } },
  cmo: { n: 'Chief marketing officer', s: 'CMO', r: 'mkt', d: 'Fills the rooms.', jobs: { deals: ['Company contracts', 'Accepts offers that pay well enough.'], brand: ['Campaigns and franchises', 'Once you have a brand. Also picks which hotels carry your other brands.'], event: ['Event prices', 'Charges 20% more when the city is busy.'] } },
  cto: { n: 'Chief product officer', s: 'CPO', r: 'dev', d: 'Makes the hotels better.', jobs: { ideas: ['Signatures', 'Designs them, holds the tastings and serves the good ones, until you have three great ones.'], amen: ['Amenities', 'Adds and improves what pays for itself within three years.'], look: ['Interiors', 'Redoes tired ones to suit the guests.'] } },
  chro: { n: 'Chief human resources officer', s: 'CHRO', r: 'ppl', own: 1, d: 'Finds, keeps and trains good people.', jobs: { posts: ['Team leads', 'Fills empty posts when the person would pay for themselves, and sends leads for training.'], glad: ['Keeping people', 'Gives a raise before somebody walks out, and answers when a rival wants your people.'], grow: ['Coaching leaders', 'Works with your executives, so their leadership grows faster.'] } } };
// saves store a limit by its position here, so new ones go at the end. LIMSHOW is the order on the screen
const LIM = [{ n: '$250k', y: 25e4 }, { n: '$1M', y: 1e6 }, { n: '$5M', y: 5e6 }, { n: 'No limit', y: Infinity }, { n: '$25M', y: 25e6 }, { n: '$100M', y: 1e8 }, { n: '$500M', y: 5e8 }], LIMSHOW = [0, 1, 2, 4, 5, 6, 3], KEEP = [1e5, 5e5, 2e6];
// what a good executive asks: less while the company still works above a shop, the full rate in the tower (#349)
const PAYLV = [.45, .45, .75, 1], execPay = (k, s) => (1200 + k * 340) * priceNow * PAYLV[s.hq.lv], seats = s => s.hq.lv ? Object.keys(EXEC).length : 0, execs = s => Object.values(s.hq.exec).filter(Boolean);
function execPerson(s, r, d = s) { const k = +clamp(1.5 + rnd(d) * 5 + s.hq.lv * .8 + (s.brand ? s.brand.str / 70 : 0), 1, 10).toFixed(1); const p = { r, k, name: FIRST[rnd(d) * FIRST.length | 0] + ' ' + LAST[rnd(d) * LAST.length | 0], face: rnd(d) * 1e6 | 0, pay: Math.round(execPay(k, s) * (.9 + rnd(d) * .25) / 10) * 10, mood: 68 }; return { ...p, ...barsOf(p) }; }
const newExecs = s => { s.hq.pool = rename(s, Object.keys(EXEC).map(r => execPerson(s, r, EXEC[r].own ? s.hq[EXEC[r].own > 1 ? 'die3' : 'die'] : s)), true); }; // own: whose dice find them, so the people who were here first stay the same
const hireFee = p => p.pay * 8;
function execCheck(s, i, mix = 0) { const p = s.hq.pool[i]; if (!p) return { ok: false, why: 'gone' }; const old = s.hq.exec[p.r] || null, full = !old && execs(s).length >= seats(s), cost = hireFee(p); return { ok: !full && s.co.you.cash >= cost, why: full ? 'seats' : s.co.you.cash < cost ? 'cash' : '', cost, replaces: old }; }
function hireExec(s, i, mix = 0) { const c = execCheck(s, i), p = s.hq.pool[i], offer = p && hireMix(s, p, mix); if (!c.ok || !offer) return false; s.co.you.cash -= c.cost; s.hq.exec[p.r] = { ...p, pay: offer.pay, ...(offer.opt ? { opt: offer.opt } : {}), since: s.week, on: Object.fromEntries(Object.keys(EXEC[p.r].jobs).map(j => [j, 1])), lim: 1, used: { w: s.week, x: 0 }, log: [] }; s.hq.pool.splice(i, 1); say(s, `${p.name} is your new ${EXEC[p.r].n.toLowerCase()}.`, 'good'); return true; }
function fireExec(s, r) { const x = s.hq.exec[r]; if (!x) return false; s.hq.exec[r] = null; say(s, `${x.name} left the company.`); return true; }
function raiseExec(s, r) { const x = s.hq.exec[r]; if (!x) return false; x.pay = Math.round(x.pay * 1.1 / 10) * 10; x.mood = Math.min(100, x.mood + 10); return true; }
function setJob(s, r, j) { const x = s.hq.exec[r]; if (!x || !EXEC[r].jobs[j]) return false; x.on[j] = x.on[j] ? 0 : 1; return true; }
function setLim(s, r, i) { const x = s.hq.exec[r]; if (!x || !LIM[i]) return false; x.lim = i; return true; }
function setKeep(s, i) { if (!KEEP[i]) return false; s.hq.keep = i; return true; }
const execSpent = (s, x) => s.week - x.used.w < 52 ? x.used.x : 0;
const execLeft = (s, x) => Math.max(0, LIM[x.lim].y - execSpent(s, x) - benHeld(s, x));
const spare = s => s.co.you.cash - KEEP[s.hq.keep];
const profitableWeeks = s => s.opsHistory.length === 4 && s.opsHistory.reduce((a, n) => a + n, 0) > 0 && s.opsHistory.at(-1) > 0;
const canPayExtraDebt = s => !s.hold && !hasShark(s) && profitableWeeks(s);
// may they pay for this alone? Inside what is left of the year, leaving the cash you said, and under the line where a decision is yours. k and a name one in DECIDE, see chiefs.js: when it is only too big for them, it goes on your desk
const may = (s, x, c, k, ...a) => { if (c <= execLeft(s, x) && c <= spare(s) && c <= bigLine(s)) return true; if (k && c <= spare(s) && c > soloMax(s, x)) file(s, x, k, a); return false; };
const spend = (s, x, c) => { if (s.week - x.used.w >= 52) x.used = { w: s.week, x: 0 }; x.used.x += c; };
const boost = (s, r) => { if (!s.hq) return 0; const x = s.hq.exec[Object.keys(EXEC).find(k => EXEC[k].r === r)]; return x ? x.k * .1 : 0; };
// a hidden problem goes to the COO before it reaches you
function cooFix(s, h) { const x = s.hq && s.hq.exec.coo, c = flawCost(h); if (!x || !x.on.care || !may(s, x, c)) return false; s.co.you.cash -= c; spend(s, x, c); note_(s, x, `${FLAW[h.flaw.k].fix} at ${h.name}`, c); h.flaw = null; return true; }
function note_(s, x, t, c) { x.log.unshift({ w: s.week, t, c: Math.round(c || 0) }); if (x.log.length > 6) x.log.pop(); s.hq.did = (s.hq.did || 0) + 1; s.hq.now.push(`${x.name.split(' ')[0]} ${t}${c > 0 ? `, ${usd(c)}` : ''}`); s.hq.sum += Math.round(c || 0); }
const RUN = {
  coo(s, x) {
    const hs = mine(s); let busy = hs.filter(h => h.work).length;
    if (x.on.rates) { const off = hs.filter(h => !h.mgr); if (off.length) { off.forEach(h => { h.mgr = true; }); note_(s, x, `took over room rates at ${off.length === 1 ? off[0].name : off.length + ' hotels'}`); } }
    if (x.on.care) for (const h of [...hs].sort((a, b) => a.cond - b.cond)) { const j = careJob(s, h); if (!j || j.k === 'refresh' && busy >= Math.max(1, Math.ceil(hs.length / 3)) || !may(s, x, j.c, j.k, h.id)) continue; if (j.k === 'fix') { s.co.you.cash -= j.c; note_(s, x, `${FLAW[h.flaw.k].fix} at ${h.name}`, j.c); h.flaw = null; } else { if (!doWork(s, h, 'refresh')) continue; busy++; note_(s, x, `started a refresh at ${h.name}`, j.c); } spend(s, x, j.c); }
    if (x.on.staff) {
      const h = hs.find(h => !h.gm && !shut(h)); if (h) { const fit = s.gms.map((p, i) => ({ p, i })).filter(({ p }) => p.k >= 3 && p.pay < h.rooms * 24 * priceNow && may(s, x, p.pay * 3)).sort((a, b) => b.p.k / b.p.pay - a.p.k / a.p.pay)[0]; if (fit) { const c = fit.p.pay * 3, n = fit.p.name; if (hireGm(s, h, fit.i)) { spend(s, x, c); note_(s, x, `hired ${n} for ${h.name}`, c); } } }
      const sad = hs.find(h => h.gm && h.gm.mood < 42); if (sad) { raiseGm(s, sad); note_(s, x, `gave ${sad.gm.name} a raise`); }
      else { const t = hs.find(h => h.gm && !h.gm.tr && h.gm.k < 7 && may(s, x, trainCost(h.gm))); if (t) { const c = trainCost(t.gm); if (trainGm(s, t)) { spend(s, x, c); note_(s, x, `sent ${t.gm.name} for training`, c); } } }
    }
  },
  cfo(s, x) {
    const c = s.co.you;
    if (x.on.notes && !s.hold) { const i = s.notes.findIndex(n => (!hasShark(s) || n.shark && profitableWeeks(s)) && n.amt <= spare(s) * .5); if (i >= 0) { const n = s.notes[i]; if (n.amt > soloMax(s, x)) file(s, x, 'note', [n.to, n.h]); else { payNote(s, i); note_(s, x, `paid ${n.to} early`, n.amt); } } }
    if (x.on.debt && canPayExtraDebt(s) && !c.debt && termDebt(s) > 0 && ltv(s) > .45 && s.week % 4 === 0) { const i=s.termLoans.reduce((best,l,j)=>l.r>s.termLoans[best].r?j:best,0), p=Math.floor(Math.min(s.termLoans[i].amt,spare(s)*.4,bigLine(s))); if(p>0 && payTerm(s,i,p))note_(s,x,'paid extra on a term loan',p); }
    if (x.on.debt && canPayExtraDebt(s) && ltv(s) > .45 && s.week % 4 === 0) { const p = Math.floor(Math.min(c.debt, spare(s) * .4, c.debt - port(s) * .44, bigLine(s)) / 1e4) * 1e4; if (p >= 5e4) { c.cash -= p; c.debt -= p; note_(s, x, 'paid down the loan', p); } }
    if (x.on.lock && !s.lock && c.debt > 5e5 && s.base <= .055 - (10 - x.k) * .0012 && lockRate(s)) note_(s, x, 'locked your loan rate for two years');
  },
  cmo(s, x) {
    if (x.on.event) mine(s).forEach(h => { if (!h.surge) h.surge = 20; });
    if (x.on.deals) for (const b of [...s.bids]) { const h = s.hotels.find(h => h.id === b.h); if (h && (b.rate > fair(h) * (.6 + x.k * .012) || h.occ < .68) && takeBid(s, b.id)) note_(s, x, `signed ${b.n} at ${h.name}`); }
    if (x.on.brand && s.brand) {
      const c = campCost(s); if (!s.brand.camp && s.brand.str < 68 && may(s, x, c, 'camp') && campaign(s)) { spend(s, x, c); note_(s, x, 'ran a brand campaign', c); }
      if (flags(s).length < flagMax(s)) { const h = s.hotels.find(h => h.o === 'ind' && !h.flag && !(h.fcool > s.week) && s.cities.includes(cityOf(h)) && bestFlagFor(s, h)); if (h && askFlag(s, h).ok) note_(s, x, `signed ${h.name} as a franchise`); }
    }
  },
  cto(s, x) {
    const hs = mine(s); if (!hs.length) return;
    if (x.on.ideas) sigChief(s, x);
    const h = hs[s.week % hs.length]; if (h.work || shut(h)) return; // one hotel gets a proper look each week
    if (x.on.amen && h.cond > 55) { // a new amenity while there is space, or a better version of one that is there
      const a = Object.keys(AM).filter(k => AM[k].t <= h.t && (h.am.includes(k) ? amUp(h, k) === 1 : h.am.length < T[h.t].am)).map(k => ({ k, j: h.am.includes(k) ? 'better' : 'amen' })).map(o => ({ ...o, c: workCost(s, h, o.j, o.k), g: workGain(s, h, o.j, o.k) })).filter(o => o.g > 0 && o.c / o.g < 156).sort((p, q) => p.c / p.g - q.c / q.g);
      const o = a[a.length > 1 && rnd(s) > .55 + x.k * .05 ? 1 : 0]; if (o && may(s, x, o.c, 'work', h.id, o.j, o.k) && doWork(s, h, o.j, o.k)) { spend(s, x, o.c); note_(s, x, `is ${o.j === 'better' ? `improving the ${AM[o.k].n.toLowerCase()}` : `adding ${amA(o.k)}`} at ${h.name}`, o.c); return; }
    }
    if (x.on.look && fresh(s, h) < .15) { const m = D[h.d].mix, g = m.indexOf(Math.max(...m)), k = Object.keys(DECO).find(k => DECO[k].s === g), c = decoCost(s, h); if (may(s, x, c, 'look', h.id, k) && setDeco(s, h, k)) { spend(s, x, c); note_(s, x, `gave ${h.name} a new look`, c); } }
  } };
function hqWeek(s) {
  const q = s.hq; if (q.w && !--q.w) { arrive(s); newExecs(s); say(s, `You moved into ${HQ[q.lv].n.toLowerCase()}.`, 'good'); }
  asksWeek(s); if (!q.lv) return; dutiesWeek(s); floorsWeek(s); if (s.week % 13 === 0) newExecs(s);
  for (const r in EXEC) {
    const x = q.exec[r]; if (!x) continue; const on = jobsOn(x); x.k = Math.min(10, x.k + .008); execTrainingWeek(s, x);
    x.mood += (execAim(s, x) - x.mood) * .05; execGrow(s, x, on);
    if (x.mood < quitAt(x)) { say(s, `${x.name}, your ${EXEC[r].s}, quit.`, 'bad'); q.exec[r] = null; continue; }
    if (s.co.you.cash > 0 && rnd(s) < .4 + x.k * .06) { RUN[r](s, x); duties(s, r, x); }
  }
  if (q.now.length) say(s, `${q.now.length > 3 ? `Your executives handled ${q.now.length} things${q.sum ? `, ${usd(q.sum)} in all` : ''}. ${q.now.slice(0, 2).join('. ')}` : q.now.join('. ')}.`, 'good', q.sum ? 1 : 0); q.now = []; q.sum = 0;
}
function hqStart(s) {
  const q = s.hq = { lv: 0, w: 0, paid: 0, keep: 0, did: 0, now: [], sum: 0, pool: [], how: 'own', rent: 0, dep: 0, since: 0, ask: 1, floors: null, next: null, ...s.hq }; q.dept = { ...q.dept }; q.exec = { ...q.exec };
  if (!HQ[q.lv]) q.lv = 0; if (!Number.isFinite(q.sum)) q.sum = 0; if (q.how !== 'rent') q.how = 'own'; if (!ASK[q.ask]) q.ask = 1; if (!Array.isArray(q.floors)) q.floors = Array(q.how === 'own' ? HQ[q.lv].spare : 0).fill(null); if (q.next && !HQ[q.next.lv]) q.next = null; if (!KEEP[q.keep]) q.keep = 0; for (const k in q.dept) if (!DEPT[k] || !(q.dept[k] >= 0 && q.dept[k] <= 3)) delete q.dept[k]; for (const r in q.exec) if (!EXEC[r]) delete q.exec[r]; chiefsStart(s);
}
// ---------- goals and badges, added at the end because saves store goals by position ----------
GO.push(
  { t: 'Open a head office', h: 'You need three hotels. Look at your office, under People.', r: 2e4, go: 'hq', p: s => s.hq && s.hq.lv ? 1 : Math.min(.99, mine(s).length / 3) },
  { t: 'Hire an executive', h: 'Hand them the jobs you are tired of. You can take any job back.', r: 0, go: 'hq', p: s => s.hq && execs(s).length ? 1 : 0 },
  { t: 'Move into your own tower', h: 'It takes ten hotels. Buy it for about $3M, or rent it for far less.', r: 0, go: 'hq', p: s => s.hq ? s.hq.lv / 3 : 0 });
ORDER.splice(ORDER.indexOf(8) + 1, 0, GO.length - 3); ORDER.splice(ORDER.indexOf(9) + 1, 0, GO.length - 2); ORDER.splice(ORDER.indexOf(13), 0, GO.length - 1);
BADGE.push(['tower', 'Name in lights', 'Move into your own tower', s => s.hq.lv >= 3], ['chair', 'Feet on the desk', 'Have four executives at once', s => execs(s).length >= 4]);
Object.assign(OPEN, { hq: s => mine(s).length > 2 || s.hq.lv > 0 || s.hq.w > 0 });
Object.assign(LOCK, { hq: 'Opens when you own three hotels.' });
