// Room to Grow: the company's credit rating, bonds it sells, and bonds of rivals it can buy. Rules only, no drawing.
// s.bond = { g: your grade, 0 for AAA to 6 for CCC and -1 before the first review, at: week of the last review, hist: 0 to 20 for keeping your word, was: what counted against you last week,
//   list: your bonds, id, cool: no new bonds before this week, eq: the part of a private company its old bondholders own, held: { rival: { f: face value, c: what you paid } }, riv: { rival: { px: price, dry: weeks without cash, def: 1 in default } } }
// a bond: { id, amt, r: coupon, at: week sold, due, term: years, cov: 1 with promises, off: weeks a promise was broken, bad: 1 while it costs you, ext: times put off }
// Everything here is worked out from the company itself. Nothing draws luck, and a rival's own money never moves because of it
const GRADES = ['AAA', 'AA', 'A', 'BBB', 'BB', 'B', 'CCC'], GRADE_AT = [90, 79, 67, 54, 42, 30], JUNK = 4, REVIEW = 13, RATED = 27;
const SPREAD = [.012, .016, .023, .033, .05, .072, .11], LOANADJ = [-.004, -.003, -.0015, 0, .001, .002, .003], TERMX = { 3: 0, 5: .004, 10: .01 }, MOODX = [0, -.003, .004, .015];
const BOND = { open: 5e6, min: 5e5, max: 4, wait: 13, keep: 26, cov: .0075, sur: .015, grace: 4, call: .5, tender: .01, ltv: .65, cover: 1.3, most: 2, cap: [.75, .75, .72, .68, .62, .55, 0], warn: [104, 52, 26, 13, 4], ext: .03, extw: 104, take: .9, share: 1.15 };
const bondOwed = s => s.bond ? s.bond.list.reduce((a, b) => a + b.amt, 0) : 0, couponOf = b => b.r + (b.bad ? BOND.sur : 0), bondCost = s => s.bond ? s.bond.list.reduce((a, b) => a + b.amt * couponOf(b), 0) / 52 : 0;
// ---------- the rating ----------
// four things make it, 100 points in all. add and cash try it on with that much more debt and money, and change nothing
function ratingParts(s, add = 0, r = .08) {
  // cash in the account counts against what you owe, so selling a hotel for cash is no worse than paying the loan with it (#833). add is new debt, as if its money were already spent
  const debt = Math.max(0, s.co.you.debt + owed(s) - Math.max(0, s.co.you.cash)) + add, v = port(s) || 1, pay_ = debtService(s) + add * r, made = mine(s).reduce((a, h) => a + noi(h), 0) + fees(s) * 52, w = Math.max(1, worth(s));
  return [{ k: 'lev', n: 'What you owe', max: 40, x: 40 * clamp(1 - (debt / v - .1) / .75, 0, 1), v: debt / v }, { k: 'cov', n: 'Profit against payments', max: 25, x: pay_ < 1 ? 25 : 25 * clamp((made / pay_ - .8) / 3.2, 0, 1), v: pay_ < 1 ? 99 : made / pay_ }, { k: 'size', n: 'Size', max: 15, x: 15 * clamp(Math.log10(w / 1e6) / 1.5, 0, 1), v: w }, { k: 'hist', n: 'Keeping your word', max: 20, x: s.bond.hist, v: s.bond.hist }];
}
const ratingScore = (s, add, r) => ratingParts(s, add, r).reduce((a, p) => a + p.x, 0), gradeFor = x => { const i = GRADE_AT.findIndex(y => x >= y); return i < 0 ? 6 : i; }, gradeNow = s => gradeFor(ratingScore(s));
const holdsBack = s => ratingParts(s).sort((a, b) => b.max - b.x - (a.max - a.x))[0]; // what costs you the most points
const gradeRate = s => s.bond && s.bond.g >= 0 ? LOANADJ[s.bond.g] : 0; // what the rating does to an ordinary loan
function review(s) { const b = s.bond, g = gradeNow(s), was = b.g; b.g = g; b.at = s.week; if (was < 0) say(s, `Your company has its first credit rating: ${GRADES[g]}.`, g < JUNK ? 'good' : ''); else if (g !== was) say(s, `Your credit rating went ${g < was ? 'up' : 'down'} from ${GRADES[was]} to ${GRADES[g]}.`, g < was ? 'good' : 'bad'); }
const mark_ = (s, x) => { s.bond.hist = clamp(s.bond.hist + x, 0, 20); };
// ---------- what a bond costs ----------
const yieldAt = (s, g, term, cov) => s.base + SPREAD[g] + (TERMX[term] || 0) + MOODX[s.econ.k] - (cov ? BOND.cov : 0);
const bondGrade = (s, x) => Math.max(s.bond.g, gradeFor(ratingScore(s, x))); // buyers look at you with the new debt in place, and never see you better than your rating
const quote = (s, x, term, cov) => { const g = bondGrade(s, x); return { g, r: Math.round(yieldAt(s, g, term, cov) * 1e4) / 1e4, fee: Math.round(x * (.015 + .004 * g)), get: x - Math.round(x * (.015 + .004 * g)) }; };
function bondMost(s) {
  const c = s.co.you, r = yieldAt(s, Math.max(0, s.bond.g), 10), made = mine(s).reduce((a, h) => a + noi(h), 0) + fees(s) * 52, pays = debtService(s);
  return Math.max(0, Math.floor(Math.min(port(s) * BOND.cap[Math.max(0, s.bond.g)] - c.debt - owed(s), (made / BOND.most - pays) / r, worth(s)) / 1e5) * 1e5);
}
const bondWhy = s => !s.pub.on ? 'private' : s.bond.g < 0 ? 'unrated' : !s.bond.list.length && worth(s) < BOND.open ? 'small' : s.bond.g > 5 ? 'junk' : s.hold ? 'hold' : s.co.you.cash < 0 ? 'cash' : s.bond.cool > s.week ? 'soon' : s.bond.list.length >= BOND.max ? 'many' : bondMost(s) < BOND.min ? 'full' : '';
const bondVote = (s, x) => holdsVote(s) || x <= bigDeal(s) || boardOk(s, 'bond');
function sellBond(s, x, term, cov) {
  x = Math.round(x); if (bondWhy(s) || !(x >= BOND.min) || x > bondMost(s) || !(term in TERMX) || !bondVote(s, x)) return false; const q = quote(s, x, term, cov), b = s.bond; if (q.g > 5 || cov && !keeps(s, x)) return false;
  if (x > bigDeal(s) && !holdsVote(s)) s.board.ok.bond = 0; b.list.push({ id: b.id++, amt: x, r: q.r, at: s.week, due: s.week + term * 52, term: +term, cov: cov ? 1 : 0, off: 0, bad: 0, ext: 0, missed: 0 }); b.cool = s.week + BOND.wait; s.co.you.cash += q.get; book(s, 'notes', x); review(s); say(s, `You sold ${usd(x)} of bonds at ${(q.r * 100).toFixed(2)}%. The company got ${usd(q.get)} after fees.`, 'good'); return true;
}
// the two promises behind a lower coupon
const keeps = (s, add = 0) => (s.co.you.debt + owed(s) + add) / (port(s) || 1) <= BOND.ltv && coverage(s) >= BOND.cover, broken = s => !!s.bond && s.bond.list.some(b => b.bad);
// ---------- buying them back ----------
// what a dollar of it fetches today: what is left to be paid, at the coupon people would ask for now
function bondPrice(s, b) { const n = Math.max(1, b.due - s.week) / 52, y = yieldAt(s, Math.max(0, s.bond.g), n > 7 ? 10 : n > 4 ? 5 : 3, b.cov), v = Math.pow(1 + y, -n); return clamp(couponOf(b) / y * (1 - v) + v, .5, 1.3); }
// holders let go below par, but only by two cents for each year they have held it. So selling bonds and buying them straight back never pays
const lowest_ = (s, b) => 1 - Math.min(.2, .02 * (s.week - b.at) / 52), callFee = (s, b) => b.r * BOND.call * clamp((b.due - s.week) / (b.term * 52), 0, 1);
const backAt = (s, b) => { const p = bondPrice(s, b), call = 1 + callFee(s, b); return p < 1 ? Math.min(call, Math.max(p, lowest_(s, b)) + BOND.tender) : call; }, redeemCost = (s, b, x = b.amt) => Math.round(Math.min(x, b.amt) * backAt(s, b));
const backWhy = (s, b, x = b.amt) => s.hold ? 'hold' : s.week - b.at < BOND.keep ? 'soon' : s.co.you.cash < redeemCost(s, b, x) ? 'cash' : '';
function buyBondAmount(s,id,amount) {
  const l=s.bond.list,b=l.find(b=>b.id===+id),x=Math.floor(amount); if(!b||!Number.isSafeInteger(x)||x<=0||x>b.amt||backWhy(s,b,x))return false;
  const c=redeemCost(s,b,x);s.co.you.cash-=c;book(s,'notes',-x);b.amt-=x;if(!b.amt)s.bond.list=l.filter(q=>q!==b);s.bond.cool=Math.max(s.bond.cool,s.week+BOND.keep);say(s,`You bought back ${usd(x)} of your bonds for ${usd(c)}.`,'good');return true;
}
function buyBond(s,id,part=1) {const b=s.bond.list.find(b=>b.id===+id);if(!b||!(part>0&&part<=1))return false;return buyBondAmount(s,id,part===1?b.amt:Math.min(b.amt,Math.round(b.amt*part/1e3)*1e3));}
// ---------- the day it falls due ----------
const handSet = (s, x) => { const a = mine(s).filter(h => !h.work).sort((p, q) => value(p) - value(q)), one = a.find(h => value(h) * BOND.take >= x); if (mine(s).length < 2) return null; if (one) return [one]; const o = []; let v = 0; for (const h of a.reverse()) { if (v >= x || o.length >= mine(s).length - 1) break; o.push(h); v += value(h) * BOND.take; } return v >= x ? o : null; };
const shareFor = (s, x) => { const v = s.pub.on ? mcap(s) : worth(s); return v > 0 ? x * BOND.share / (v + x * BOND.share) : 1; };
const drop = (s, b) => { s.bond.list = s.bond.list.filter(q => q !== b); };
function settle(s, id, how) {
  const b = s.bond.list.find(b => b.id === id), c = s.co.you; if (!b) return false;
  if (how === 'pay') { if (c.cash < b.amt) return false; c.cash -= b.amt; book(s, 'notes', -b.amt); drop(s, b); mark_(s, 4); say(s, `You paid back ${usd(b.amt)} of bonds in full.`, 'good'); return true; }
  if (how === 'bank') { const x = Math.ceil(Math.max(0, b.amt - c.cash)) + 1e4; if (loanRoom(s, b) < x) return false; c.debt += x; c.cash += x; return settle(s, id, 'pay'); }
  if (how === 'ext') { b.r = Math.min(.25, b.r + BOND.ext); b.due = s.week + BOND.extw; b.ext++; mark_(s, -6); review(s); say(s, `Your bondholders gave you two more years, at ${(couponOf(b) * 100).toFixed(2)}%.`, 'bad'); return true; }
  if (how === 'hotels') { const hs = handSet(s, b.amt); if (!hs) return false; const v = Math.round(hs.reduce((a, h) => a + value(h) * BOND.take, 0)), over = v - b.amt; for (const h of hs) { h.o = 'ind'; release(h); h.want = 1.1; h.cool = 12; meet(s, h); } s.grew = 1; book(s, 'hotels', v); book(s, 'notes', -b.amt); c.cash += over; drop(s, b); mark_(s, -8); missDrop(s, 'bond collateral handover'); say(s, `Your bondholders took ${hs.map(h => h.name).join(' and ')}, and the debt is gone.${over > 500 ? ` You got ${usd(over)} back.` : ''}`, 'bad'); return true; }
  if (how === 'share') { const f = shareFor(s, b.amt); if (f > .45) return false; if (s.pub.on) { reprice(s, b.amt); reshare(s, 1 / (1 - f)); s.pub.own *= 1 - f; } else s.bond.eq = 1 - (1 - s.bond.eq) * (1 - f); book(s, 'notes', -b.amt); book(s, 'own', b.amt); drop(s, b); mark_(s, -5); review(s); say(s, `Your bondholders swapped the debt for ${(f * 100).toFixed(1)}% of the company.`, 'bad'); return true; }
  return false;
}
// the bank counts the bond as gone when it lends you the money to pay it
const loanRoom = (s, b) => s.hold ? 0 : Math.max(0, line(s) - s.co.you.debt - owed(s) + b.amt);
const TRUST = { name: 'Opal Renwick', face: 288, bg: '#3d4f6b' };
EV.push({ t: 'Your bonds are due', skip: 1, who: TRUST, f: () => null, b: (h, s, x) => { const b = s.bond.list.find(b => b.id === x.id); return b ? `"I speak for your bondholders. ${usd(b.amt)} was due this week, and the company has ${usd(Math.max(0, s.co.you.cash))}. Nobody wants to break it up. But they do want something."` : '"It has been settled already."'; },
  c: (h, s, x) => {
    const b = s.bond.list.find(b => b.id === x.id); if (!b) return [['Good', () => { }]]; const o = [], need = Math.max(0, b.amt - s.co.you.cash) + 1e4, hs = handSet(s, b.amt), f = shareFor(s, b.amt), go = k => s => { settle(s, x.id, k); };
    if (s.co.you.cash >= b.amt) o.push([`Pay the ${usd(b.amt)}`, go('pay')]); else if (loanRoom(s, b) >= need) o.push([`Borrow ${usd(need)} from the bank and pay`, go('bank')]);
    o.push([`Two more years at ${(Math.min(.25, b.r + BOND.ext) * 100).toFixed(2)}%`, go('ext')]); if (hs) o.push([`Hand over ${hs.map(h => h.name).join(' and ')}`, go('hotels')]); if (f <= .45) o.push([`Give up ${(f * 100).toFixed(1)}% of the company`, go('share')]); return o;
  } });
// ---------- rivals' bonds ----------
// about a third of what a rival owes is in bonds anyone can buy. The price drifts toward what its books deserve
const RIVB = { part: .3, r: .07, px: [1.04, 1.02, 1, .96, .89, .8, .66], def: .5, fee: .01, sell: .02, dry: 8, ltv: .85, swap: .85 };
const rivGrade = (s, o) => clamp(Math.ceil((ltv(s, o) - .3) * 10) + (s.co[o].cash < 0 ? 1 : 0), 0, 6), rivOf = (s, o) => s.bond.riv[o] || (s.bond.riv[o] = { px: RIVB.px[rivGrade(s, o)], dry: 0, def: 0 });
const heldBond = (s, o) => s.bond && s.bond.held[o] ? s.bond.held[o].f : 0, rivLeft = (s, o) => Math.max(0, Math.floor((s.co[o].debt * RIVB.part - heldBond(s, o)) / 1e4) * 1e4);
const heldBonds = s => !s.bond ? 0 : Object.keys(s.bond.held).reduce((a, o) => a + s.bond.held[o].f * (s.bond.riv[o] ? s.bond.riv[o].px : 0) * (1 - RIVB.sell), 0);
const rivBondOk = (s, o) => foes(s).includes(o) && !s.co[o].gone && !rivOf(s, o).def;
function buyDebt(s, o, f) { if (!rivBondOk(s, o)) return false; f = Math.min(Math.round(f), rivLeft(s, o)); const c = Math.round(f * rivOf(s, o).px * (1 + RIVB.fee)), h = s.bond.held[o]; if (!(f >= 1e4) || s.co.you.cash < c || !buyOk(s, c)) return false; s.co.you.cash -= c; book(s, 'prop', -c); s.bond.held[o] = { f: (h ? h.f : 0) + f, c: (h ? h.c : 0) + c }; say(s, `The company bought ${usd(f)} of ${CO[o]}'s debt for ${usd(c)}.`, 'good'); return true; }
function sellDebt(s, o) { const h = s.bond.held[o]; if (!h || !rivBondOk(s, o)) return false; const x = Math.round(h.f * rivOf(s, o).px * (1 - RIVB.sell)); s.co.you.cash += x; book(s, 'prop', x); delete s.bond.held[o]; say(s, `The company sold its ${CO[o]} debt for ${usd(x)}.`); return true; }
// in default, what they owe you counts at 85 cents toward one of their hotels, and you pay the rest in cash
const swapPlan = (s, o, h) => { const v = value(h), claim = Math.min(v, heldBond(s, o) * RIVB.swap); return { v, claim, cash: Math.round(v - claim), face: claim / RIVB.swap }; };
const swapWhy = (s, o, h) => !s.bond.riv[o] || !s.bond.riv[o].def || !heldBond(s, o) ? 'no' : h.o !== o || h.work ? 'busy' : !s.cities.includes(cityOf(h)) ? 'city' : heldBond(s, o) * RIVB.swap < value(h) * .3 ? 'small' : s.co.you.cash < swapPlan(s, o, h).cash ? 'cash' : !buyOk(s, value(h)) ? 'board' : '';
function swapDebt(s, o, id) {
  const h = s.hotels.find(h => h.id === +id); if (!h || swapWhy(s, o, h)) return false; const p = swapPlan(s, o, h), g = s.bond.held[o], cost = p.cash; s.co.you.cash -= cost; book(s, 'hotels', -p.v); book(s, 'prop', Math.round(p.claim)); g.c *= 1 - p.face / g.f; g.f -= p.face; if (g.f < 1) delete s.bond.held[o];
  const c = s.co[o], cash = c.cash; give(s, h, 'you', 0); c.cash = cash + cost; c.debt = Math.max(0, c.debt - p.face); say(s, `You swapped ${CO[o]}'s debt for ${h.name}.`, 'good'); return true;
}
// ---------- the week ----------
// what rivals pay you on their debt. It lands with the rent, before anything else happens that week
function bondPay(s) { let x = 0; for (const o in s.bond.held) if (!s.co[o].gone && !rivOf(s, o).def) x += s.bond.held[o].f * RIVB.r / 52; x = Math.round(x); if (!x) return; s.co.you.cash += x; book(s, 'inv', x); s.led.inv += x; s.led.net += x; s.qtr.net += x; }
function bondWeek(s) {
  const b = s.bond, c = s.co.you;
  for (const o of foes(s)) {
    const r = s.co[o]; if (r.gone) { const h = b.held[o]; if (h) { const x = Math.round(h.f * (r.gone === 'bought' ? 0 : .4)); if (r.gone === 'bought') { const y = Math.min(h.f, c.debt); c.debt -= y; book(s, 'taken', -y); if (h.f > y) { c.cash += h.f - y; book(s, 'prop', h.f - y); } say(s, `You own ${CO[o]} now, so the ${usd(h.f)} it owed you is settled.`); } else { c.cash += x; book(s, 'prop', x); say(s, `${CO[o]} is gone. Its bonds paid you ${usd(x)}.`, 'bad'); } delete b.held[o]; } delete b.riv[o]; continue; }
    const v = rivOf(s, o), h = b.held[o], l = ltv(s, o); v.dry = r.cash < 0 ? v.dry + 1 : 0; const was = v.def; if (!v.def && v.dry >= RIVB.dry && l >= RIVB.ltv) v.def = 1; else if (v.def && (r.cash >= 0 && l < RIVB.ltv)) v.def = 0; v.px += ((v.def ? RIVB.def : RIVB.px[rivGrade(s, o)]) - v.px) * .15; v.px = +v.px.toFixed(4);
    if (h && v.def !== was) say(s, v.def ? `${CO[o]} cannot pay its bondholders. You can swap what it owes you for a hotel.` : `${CO[o]} is paying its bondholders again.`, v.def ? 'bad' : 'good');
    if (h && h.f > r.debt * .6) { const x = Math.round(h.f - r.debt * .6); h.c *= 1 - x / h.f; h.f -= x; c.cash += x; book(s, 'prop', x); if (h.f < 1) delete b.held[o]; say(s, `${CO[o]} paid back ${usd(x)} of the debt you held.`, 'good'); }
  }
  // keeping your word: a quiet quarter earns a point, trouble costs several
  const w = { hold: s.hold ? 1 : 0, late: c.cash < 0 ? 1 : 0, sur: s.sur ? 1 : 0 }; for (const [k, x] of [['hold', 6], ['late', 3], ['sur', 2]]) if (w[k] && !b.was[k]) mark_(s, -x);
  if (w.hold && !b.was.hold || w.late && !b.was.late) missDrop(s, 'loan payment');
  b.was = w;
  const bad = keeps(s) ? 0 : 1; for (const x of b.list) if (x.cov) { x.off = bad ? x.off + 1 : 0; if (x.off === BOND.grace && !x.bad) { x.bad = 1; mark_(s, -2); missDrop(s, 'bond payment'); say(s, `You broke a promise to your bondholders. The coupon goes up ${(BOND.sur * 100).toFixed(1)} points and dividends stop until it is fixed.`, 'bad'); } else if (!bad && x.bad) { x.bad = 0; say(s, 'You are keeping your promises to your bondholders again. The extra interest stops.', 'good'); } }
  if (s.week >= RATED && (b.g < 0 || s.week - b.at >= REVIEW)) { if (b.g >= 0 && !w.hold && !w.late && !w.sur) mark_(s, 1); review(s); }
  for (const x of [...b.list]) { const left = x.due - s.week; if (BOND.warn.includes(left)) say(s, `${usd(x.amt)} of your bonds fall due in ${wks_(left)}.`, 'bad'); if (left <= 0 && !s.ev && !s.over) { if (c.cash >= x.amt) settle(s, x.id, 'pay'); else { if (!x.missed) { x.missed = 1; mark_(s, -4); missDrop(s, 'bond payment'); } s.ev = { i: EVI('Your bonds are due'), x: { id: x.id } }; } } }
}
function missDrop(s, why) {
  const b = s.bond; if (b.g < 0) return; const was = b.g;
  if (b.g < 6) { b.g++; b.at = s.week; const first = s.feed.find(f => (f.e ?? f.w) === s.ed && f.t.startsWith("Your company has its first credit rating:")); if (first) { const old = first.t; first.t = `Your company has its first credit rating: ${GRADES[b.g]} (after a missed ${why}).`; first.k = "bad"; const i = s.fresh.indexOf(old); if (i >= 0) s.fresh[i] = first.t; return; } say(s, `Missed ${why} lowered your credit rating from ${GRADES[was]} to ${GRADES[b.g]}.`, 'bad'); }
  else say(s, `Missed ${why} kept your credit rating at ${GRADES[b.g]}.`, 'bad');
}
const nextBond = s => s.bond && s.bond.list.length ? [...s.bond.list].sort((a, b) => a.due - b.due)[0] : null;
// the board has a view on borrowing from strangers
Object.assign(BASK, { bond: { n: 'Sell a large bond issue', len: 13 } }); LEAN.bond = { grow: 1.5, safe: -1.5, cash: .5, crew: 0 };
Object.assign(OPEN, { bonds: s => s.mode === 'tycoon' || s.bond.g >= 0 || s.bond.list.length > 0 }); Object.assign(LOCK, { bonds: 'Lenders rate your company after half a year. Until then, there is the bank.' });
const freshBond = () => ({ g: -1, at: 0, hist: 10, was: { hold: 0, late: 0, sur: 0 }, list: [], id: 1, cool: 0, eq: 0, held: {}, riv: {} });
function bondStart(s) {
  const b = s.bond = { ...freshBond(), ...(s.bond && typeof s.bond === 'object' ? s.bond : {}) }, num = (x, lo, hi) => Number.isFinite(x) && x >= lo && x <= hi, flag = x => x ? 1 : 0;
  if (!(Number.isInteger(b.g) && b.g >= -1 && b.g < 7)) b.g = -1; if (!num(b.at, 0, s.week)) b.at = 0; if (!num(b.hist, 0, 20)) b.hist = 10; if (!num(b.eq, 0, .95)) b.eq = 0; if (!num(b.cool, 0, 1e6)) b.cool = 0; if (!Number.isInteger(b.id)) b.id = 1e6;
  const w = b.was || {}; b.was = { hold: flag(w.hold), late: flag(w.late), sur: flag(w.sur) };
  b.list = Array.isArray(b.list) ? b.list.filter(x => x && Number.isInteger(x.id) && num(x.amt, 1, 1e12) && num(x.r, 0, .3) && num(x.at, 0, 1e6) && num(x.due, 0, 1e6) && x.term in TERMX && num(x.off, 0, 1e6)).map(x => ({ id: x.id, amt: x.amt, r: x.r, at: x.at, due: x.due, term: +x.term, cov: flag(x.cov), off: x.off, bad: flag(x.bad), ext: num(x.ext, 0, 99) ? x.ext : 0, missed: flag(x.missed) })) : [];
  const h = {}, v = {}; for (const o of RIV) { const a = b.held && b.held[o], r = b.riv && b.riv[o]; if (a && num(a.f, 1, 1e12) && num(a.c, 0, 1e12)) h[o] = { f: a.f, c: a.c }; if (r && num(r.px, .1, 2) && num(r.dry, 0, 1e6)) v[o] = { px: r.px, dry: r.dry, def: flag(r.def) }; } b.held = h; b.riv = v;
}
