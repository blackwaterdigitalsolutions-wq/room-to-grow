// Room to Grow: the deeper systems. Sellers, inspections, brand, calendar, reports, scenarios.
const CEO = { mer: { name: 'Helena Voss', face: 44 }, cro: { name: 'Dex Crowley', face: 320 }, pik: { name: 'Roz Pike', face: 118 }, mar: { name: 'Auberon Marrow', face: 77 }, van: { name: 'Salma Vantry', face: 203 }, ost: { name: 'Bram Ostrander', face: 158 }, dun: { name: 'Yara Dunmorrow', face: 412 }, tal: { name: 'Cyrus Tallgrove', face: 265 }, col: { name: 'Vivian Colvane', face: 188 }, bank: { name: 'Marguerite Vale', face: 109 }, walt: { name: 'Uncle Walt', face: 272 } };
// ---------- sellers ----------
const WHY = {
  retire: { mod: 0, v: { staff: .06, name: .02, cash: .02, carry: .04 }, hi: 'My knees are done with these stairs. I want to know the staff will be all right.', tip: 'Cares about the staff. Open to being paid over time.' },
  cash: { mod: -.02, v: { staff: 0, name: 0, cash: .09, carry: -.12 }, hi: 'I need this closed quickly. Please don\'t bring me a bank and a stack of paper.', tip: 'Wants cash fast. A deal with no loan is worth a lot.' },
  proud: { mod: .05, v: { staff: .03, name: .08, cash: 0, carry: 0 }, hi: 'My father hung that sign himself. I won\'t see it in a dumpster.', tip: 'Cares about the name on the sign.' },
  fund: { mod: 0, v: { staff: 0, name: 0, cash: .03, carry: .02 }, hi: 'I am here to sell the hotel. Send a number.', tip: 'Only cares about the number.' },
  rival: { mod: 0, v: { staff: 0, name: 0, cash: .04, carry: -.12 }, hi: '', tip: 'A competitor. They will sell if the price makes sense.' } };
// what a seller lets you pay later: the part of the price, for how long, and at what rate
const NOTE = { part: .2, weeks: 104, rate: .09, call: 44 }; // call: when a recession starts, a seller can ask for the money within this many weeks. Only notes marked call, so one signed before #746 keeps its date
const TERM = { staff: { n: 'Keep the staff', d: 'No lean staffing for half a year' }, name: { n: 'Keep the name', d: 'You can never rename it' }, cash: { n: 'All cash', d: 'No bank loan in the deal' }, carry: { n: 'Pay 20% later', d: `Due to the seller in 2 years, or ${NOTE.call} weeks after a recession starts if that is sooner. 9% interest, paid weekly` } };
const FLAW = { roof: { fix: 'fixed the roof', n: 'The roof leaks', c: .05 }, wire: { fix: 'fixed the wiring', n: 'The wiring is unsafe', c: .06 }, boiler: { fix: 'replaced the boiler', n: 'The boiler is failing', c: .035 }, base: { fix: 'fixed the foundation', n: 'The foundation is moving', c: .1 }, damp: { fix: 'cleared the mold', n: 'There is mold in the walls', c: .045 } };
function meet(s, h) { const k = ['retire', 'cash', 'proud', 'fund'][rnd(s) * 4 | 0]; h.seller = { why: k, name: FIRST[rnd(s) * FIRST.length | 0] + ' ' + RECRUIT_LAST[rnd(s) * RECRUIT_LAST.length | 0], face: rnd(s) * 1e6 | 0 }; h.want += WHY[k].mod; if (rnd(s) < (h.cond < 60 ? .5 : .28)) { const f = Object.keys(FLAW)[rnd(s) * 5 | 0]; h.flaw = { k: f, known: false }; } }
// what an owner opens with. Two owners of the same kind start with different words, going by where they come in the list of their kind (#794)
const HI = {
  retire: ['My knees are done with these stairs. I want to know the staff will be all right.', 'Forty years of six in the morning. Tell me who looks after my people when I go.', 'My daughter found me a house with no lobby in it. The staff need a good home too.', 'I have carried the last suitcase. Be kind to the ones who stay.', 'The doctor says rest. The night porter says he will miss me. Let us talk.'],
  cash: ['I need this closed quickly. Please don\'t bring me a bank and a stack of paper.', 'There is a man waiting for money, and he is not patient. How soon can you pay?', 'I bought a boat I should not have bought. A clean, fast price, please.', 'My partner wants out by the end of the month. Speed counts for more than a dollar here.', 'I will be honest, I am short. Cash gets a yes sooner than promises do.'],
  proud: ['My father hung that sign himself. I won\'t see it in a dumpster.', 'My name is not on the deed, it is on the towels. I want it to stay there.', 'People got married here because of that name. Think about that before you paint over it.', 'I turned down two buyers who wanted to call it something else. What would you call it?', 'My grandmother chose that name from a song. I would like it to still be sung.'],
  fund: ['I am here to sell the hotel. Send a number.', 'We hold forty of these. This one is on the list to go. What is your price?', 'I have ten minutes and a spreadsheet. Make them count.', 'The committee meets on Friday. Give me something to put in front of them.', 'No stories, please. A figure, and the date it clears.'] };
const sellerHi = (s, h) => { const a = HI[h.seller.why] || [WHY[h.seller.why].hi]; return a[s.hotels.filter(x => x.o === 'ind' && x.seller && x.seller.why === h.seller.why && x.id < h.id).length % a.length]; };
const sellerOf = (s, h) => h.o === 'ind' ? h.seller : { why: 'rival', ...CEO[h.o] };
const flawCost = h => Math.round(Math.max(value(h), h.rooms * 15e3 * priceNow) * FLAW[h.flaw.k].c);
const inspectCost = h => Math.round((6000 + h.rooms * 90) * priceNow);
function inspect(s, h) { if (s.co.you.cash < inspectCost(h) || h.seen) return false; s.co.you.cash -= inspectCost(h); h.seen = true; if (h.flaw) { h.flaw.known = true; h.want -= FLAW[h.flaw.k].c * .85; if (h.ask) h.ask = Math.max(.75, h.ask - FLAW[h.flaw.k].c * .85); const parked = (s.talks || []).find(t => t.id === h.id); if (parked) { parked.need -= FLAW[h.flaw.k].c * .85; parked.ask -= FLAW[h.flaw.k].c * .7; } if (s.talk && s.talk.id === h.id) { s.talk.need -= FLAW[h.flaw.k].c * .85; s.talk.ask -= FLAW[h.flaw.k].c * .7; s.talk.line = 'All right. You found it. I can come down a little.'; } } return true; }
function armFlaw(s, h) { h.seen = false; if (h.flaw) h.flaw.due = s.week + 3 + (rnd(s) * 8 | 0); }
// ---------- negotiation ----------
const needOf = (s, h) => (econ(s) < .93 ? -.05 : econ(s) > 1.06 ? .04 : 0) - (owns(s, 'sail') && h.d < 3 ? .02 : 0) + (h.ask ? Math.min(h.ask, Math.max(h.want, h.ask - .07)) : lowest(s, h));
const openingAsk = (s, h) => Math.ceil(Math.max(h.ask || 0, needOf(s, h) + (h.ask ? .03 : .11)) * 100 - 1e-9) / 100;
// Talks with other owners wait in s.talks while you sit with this one, with their patience and price as you left them (#789). They run out of patience a little every week, like any talks, and leaving bids on the table until they give up counts as walking away
const talking = (s, id) => !!(s.talk && s.talk.id === id || (s.talks || []).some(t => t.id === id));
function talkPark(s, id) { if (s.talk && s.talk.id !== id) s.talks = [...(s.talks || []).filter(t => t.id !== s.talk.id), s.talk]; const was = (s.talks || []).find(t => t.id === id); if (was) s.talks = s.talks.filter(t => t !== was); return was; }
function talksWeek(s) { const left = t => { const h = s.hotels.find(h => h.id === t.id); if (!h || h.o === 'you' || h.o !== (t.o || h.o)) return false; if (--t.pat > 0) return true; if (t.log && t.log.length && !h.cool) h.cool = PEN.youWalk; return false; }; if (s.talk && !left(s.talk)) s.talk = null; if (s.talks) s.talks = s.talks.filter(left); }
function talkOpen(s, h) { if (h.cool || h.work || underYou(s, h) || !s.cities.includes(cityOf(h))) return false; const was = talkPark(s, h.id); if (was && (was.o || h.o) === h.o) { s.talk = was; return true; } if (s.talk && s.talk.id === h.id) return true; const need = needOf(s, h), p = sellerOf(s, h); s.talk = { id: h.id, o: h.o, need, ask: openingAsk(s, h), pat: 4, line: h.ask && h.o !== 'ind' ? 'We have listed the hotel for sale. Let us talk price and terms.' : h.o === 'ind' ? sellerHi(s, h) : { mer: 'I will hear you out. Meridian does not sell in a hurry.', pik: 'New boiler, new beds, new price. Let us not waste a morning.', mar: 'One does not usually sell. One is prepared to listen.' }[h.o] || 'Everything has a price, friend. Impress me.', log: [] }; return true; }
// The inspection already lowered the as-is asking price. A repair-inclusive offer
// adds the actual quoted repair cost to the seller's required price, not a second discount.
const inspectionDeal = h => h.o !== 'you' && h.seen && h.flaw && h.flaw.known ? { cost: flawCost(h), name: FLAW[h.flaw.k].n } : null;
const repairPremium = (h, terms) => terms.repair && inspectionDeal(h) ? inspectionDeal(h).cost / Math.max(1, value(h)) : 0;
const talkWorth = (s, h, terms) => { const v = WHY[sellerOf(s, h).why].v; return Object.keys(terms).reduce((a, k) => a + (terms[k] && Object.hasOwn(v, k) ? v[k] : 0), 0) - repairPremium(h, terms); };
const dealBank = (s, h, price, carry) => loanTerms(s, [h], price, carry, 0, downOf(s, h));
function plan(s, h, pct, terms, fin) { const price = Math.round(value(h) * pct), carry = terms.carry ? Math.round(price * NOTE.part) : 0, loan = terms.cash ? 0 : Math.min(Math.round((price - carry) * fin), dealBank(s, h, price, carry).most); return { price, carry, loan, cash: price - carry - loan }; }
function talkOffer(s, pct, terms, fin) {
  const t = s.talk, h = t && s.hotels.find(x => x.id === t.id); if (!h) return { ok: 0 }; const p = plan(s, h, pct, terms, fin);
  if (p.cash > s.co.you.cash) return { ok: 0, short: 1, msg: `This deal takes ${usd(p.cash)} of company cash, and the company is ${usd(p.cash - s.co.you.cash)} short. ${terms.cash ? 'You offered to pay it all in cash.' : `On these terms at least ${Math.round(dealBank(s, h, p.price, p.carry).least / p.price * 100)}% of the price has to be cash.`}` };
  if (!buyOk(s, p.price)) return { ok: 0, short: 1, msg: boardNo(s) };
  const eff = pct + talkWorth(s, h, terms);
  if (eff >= t.need - .004 || eff >= t.ask - .004) { closeDeal(s, h, p, terms); return { ok: 1 }; }
  const gap = t.need - eff; t.pat -= gap > LOW ? PEN.lowPatience : 1; t.log.push(Math.round(pct * 100));
  if (t.pat <= 0) { h.cool = PEN.theyWalk; s.talk = null; return { ok: 0, end: 1, msg: `They walked away. No talks for ${PEN.theyWalk} weeks.` }; }
  t.ask = Math.max(t.need, t.ask - (t.ask - t.need) * (gap > .2 ? .1 : .5));
  t.line = gap > .2 ? ['Is that a typo?', 'You are wasting my afternoon.', 'I have had better offers from tourists.'][t.pat % 3] : gap > .08 ? ['We are not close yet.', 'You will have to do better than that.', 'I expected more from you.'][t.pat % 3] : ['Now we are talking. A bit more.', 'So close. Meet me there.', 'One more push and we shake hands.'][t.pat % 3];
  return { ok: 0, msg: '' };
}
// what a bad evening at the table costs: weeks without talks, and patience lost to a bid more than LOW under their price
const LOW = .2, PEN = { youWalk: 2, theyWalk: 8, lowPatience: 2, groupNo: 13 };
function talkLeave(s) { const h = s.talk && s.hotels.find(x => x.id === s.talk.id); if (h) h.cool = PEN.youWalk; s.talk = null; return !!h; }
// Where the price slider starts: ten points under what they ask, and never above what the bank says the hotel is worth (#837)
const openingBid = t => Math.round(clamp(t.ask - .1, .75, 1) * 100);
// what saying yes does, for the question before an offer goes out. over: how much of the price the bank does not see in the hotel, which comes straight off your net worth
const bidLook = (s, h, pct, terms, fin) => { const p = plan(s, h, pct, terms, fin), v = value(h), match = Math.round(v * Math.ceil(counterPct(s, h, terms) * 100 - 1e-9) / 100); return { ...p, value: v, left: s.co.you.cash - p.cash, over: Math.max(0, p.price - v), above: Math.max(0, p.price - match) }; };
const counterPct = (s, h, terms, t = s.talk) => Math.max(.5, t.ask - talkWorth(s, h, terms));
// talks with this hotel that are still open, at the table or waiting: the patience left, what they want on the terms you left there, and what happens when it runs out (#839)
function talkView(s, h) {
  const t = [s.talk, ...s.talks || []].find(t => t && t.id === h.id); if (!t) return null; const terms = t.deal && t.deal.terms || {};
  return { pat: t.pat, want: Math.ceil(counterPct(s, h, terms, t) * 100 - 1e-9), termed: Object.values(terms).some(Boolean), bids: [...new Set(t.log)], cool: t.log.length ? PEN.youWalk : 0 };
}
function closeDeal(s, h, p, terms) {
  const c = s.co.you; c.cash -= p.cash; c.debt += p.loan; book(s, 'hotels', -(p.cash + p.loan)); const flag = h.flag, repair = terms.repair && inspectionDeal(h), seller = h.o; give(s, h, 'you', p.price); if (repair) { if (s.co[seller]) s.co[seller].cash -= repair.cost; h.flaw = null; say(s, 'The seller completed the agreed repair before you took the keys.', 'good'); } h.mgr = false; armFlaw(s, h); h.pledge = terms.staff ? s.week + 26 : 0; if (terms.name) h.keep = true; if (terms.staff) { h.rep = Math.min(100, h.rep + 4); if (!h.staff) h.staff = 1; }
  if (p.carry) { const r = s.co[seller]; if (r) r.cash -= p.carry; s.notes.push({ to: r ? CO[seller] : sellerNote(h), h: h.name, amt: p.carry, due: s.week + NOTE.weeks, call: 1, ...r ? { o: seller } : {} }); } s.talk = null; s.deals = (s.deals || 0) + 1; say(s, `You bought ${h.name} for ${usd(p.price)}.${flag ? ' It already flew your flag.' : ''}`, 'good'); checkGoals(s);
}
const sellerNote = h => h.seller ? h.seller.name : 'the seller';
// a rival that sold to you on a note gets its interest and its money like any seller
const noteTo = (s, n, x) => { const r = n.o && s.co[n.o]; if (r && !r.gone) r.cash += x; };
// On the day it falls due the whole note leaves the account, whatever is in it. That is said when you sign, eight weeks before, and when it happens. An overdraft then runs its usual six weeks
// a recession has started: sellers want their money sooner, and the bank watches your cash. Says what each one means for this company
function callNotes(s) {
  const by = s.week + NOTE.call, q = s.notes.filter(n => n.call && n.due > by); q.forEach(n => { n.due = by; });
  if (q.length) say(s, `Sellers want their money sooner because of the recession. ${usd(q.reduce((a, n) => a + n.amt, 0))} is now due in ${NOTE.call} weeks.`, 'bad', 3);
  if (thinRate(s) > 0) say(s, `The bank is charging you more because company cash is low. Keep ${usd(thinCash(s))} or more to stop it.`, 'bad', 3);
}
function notesWeek(s) { let x = 0; s.notePaid = 0; for (const n of s.notes) { const i = n.amt * (n.r || NOTE.rate) / 52; x += i; noteTo(s, n, i); if (s.week === n.due - 8) say(s, `You owe ${n.to} ${usd(n.amt)} for ${n.h} in 8 weeks. It leaves the company account then, even if there is not enough in it.`, 'bad'); if (s.week >= n.due) { x += n.amt; s.notePaid += n.amt; noteTo(s, n, n.amt); n.done = s.noteDue = 1; say(s, `You paid ${n.to} the last ${usd(n.amt)} for ${n.h}.`); } } s.notes = s.notes.filter(n => !n.done); return x + creditCost(s) + bondCost(s) + termWeek(s); }
function payNote(s, i) { const n = s.notes[i]; if (!n || s.co.you.cash < n.amt) return false; s.co.you.cash -= n.amt; book(s, 'notes', -n.amt); noteTo(s, n, n.amt); s.notes.splice(i, 1); return true; }
function lockRate(s) { if (s.lock || s.co.you.debt < 1) return false; s.lock = { rate: s.base + .005, until: s.week + 104 }; return true; }
// ---------- brand and franchise ----------
const flags = s => s.hotels.filter(h => h.flag);
const BRANDROY = .09, royalty = (s, h) => (h.rev || 0) * flagBrand(s, h).roy, fees = s => flags(s).reduce((a, h) => a + royalty(s, h), 0);
const support = s => (flags(s).length * 160 + (s.brand ? 300 : 0)) * priceNow + brandSupport(s);
const feeValue = s => { if (!s.brand) return 0; s.brand.avg = s.brand.avg || 0; return Math.round(Math.max(0, s.brand.avg) * 52 * 3); };
const BRANDFEE = 5e4, canBrand = s => !s.brand && best(s, h => h.rep) >= 70;
function launch(s, n) { if (!canBrand(s) || s.co.you.cash < BRANDFEE * priceNow) return false; s.co.you.cash -= BRANDFEE * priceNow; s.brand = { n, str: BRANDSTART, avg: 0, camp: 0 }; hang(s, 'brand', { n: String(n).slice(0, MUSNAME) }); say(s, `${n} is now a brand.`, 'good'); return true; }
const flagNeed = h => Math.round(12 + h.t * 8 + h.rep * .2 + D[h.d].land * 4 + (h.id * 7 % 9));
const flagFee = h => Math.round(h.rooms * 500 * priceNow);
const flagMax = s => mine(s).length;
function askFlag(s, h) { if (!s.brand || h.o !== 'ind' || h.flag || h.fcool > s.week || !s.cities.includes(cityOf(h))) return { ok: 0, msg: 'They are not taking calls.' }; if (flags(s).length >= flagMax(s)) return { ok: 0, msg: `You can support ${flagMax(s)} franchise hotel${flagMax(s) === 1 ? '' : 's'}, one for each hotel you own. Own more to sign more.` }; const b = bestFlagFor(s, h); if (b) { h.flag = b.k === 'main' ? { since: s.week } : { since: s.week, k: b.k }; s.co.you.cash += flagFee(h); say(s, `${h.name} now flies the ${b.n} flag and paid ${usd(flagFee(h))} to join.`, 'good'); return { ok: 1 }; } h.fcool = s.week + 8; return { ok: 0, msg: `${h.seller.name} would join a brand with a strength of about ${flagNeed(h)}. Yours is ${Math.round(s.brand.str)}. Ask again in 8 weeks.` }; }
const campCost = s => Math.round((15e3 + 5e3 * (mine(s).length + flags(s).length)) * priceNow);
function campaign(s) { if (!s.brand || s.brand.camp || s.co.you.cash < campCost(s)) return false; s.co.you.cash -= campCost(s); s.brand.camp = 8; say(s, `The ${s.brand.n} campaign is running for 8 weeks.`); return true; }
// where brand strength is heading, and it moves BRANDSTEP of the way each week
const BRANDSTART = 22, BRANDSTEP = .035;
function brandAim(s, camp) { const own = mine(s).filter(h => !shut(h)), rep = own.length ? own.reduce((a, h) => a + h.rep, 0) / own.length : 0; return clamp((rep - 40) * .95 + Math.min(30, (own.length + flags(s).length) * 2) + (camp ? 22 : 0) + skill(s, 'mkt') * 2, 0, 100); }
// How long until an owner would fly your flag, with your hotels as they are now (#826). l: the size of brand campaign to assume, or the one that is running. weeks is null when it does not get there in three years.
// With no brand yet it answers for one launched today. fee is paid once when they join, week is what they pay after that
function brandPath(s, l) {
  const b = s.brand || { str: BRANDSTART, camp: 0 }, free = s.hotels.filter(h => h.o === 'ind' && !h.flag && s.cities.includes(cityOf(h))).sort((x, y) => flagNeed(x) - flagNeed(y)), ready = s.brand && free.find(h => !(h.fcool > s.week) && bestFlagFor(s, h)), h = ready || free[0];
  const run = s.promo && s.promo.on.brand, size = l === undefined ? run ? run.l : 0 : l, need = h ? flagNeed(h) : 0, up = REACHOUT.brand; let str = b.str, r = run ? run.r : 0, w = 0;
  if (h && !ready) while (str < need && w < 156) { str += (brandAim(s, b.camp > w) - str) * BRANDSTEP; r += (REACH[size] - r) * (REACH[size] > r ? up.up : up.down); str = clamp(str + BRANDLIFT * r * (1 - str / 100), 0, 100); w++; }
  return { h, need, str: Math.round(b.str), weeks: !h ? null : ready ? 0 : str >= need ? w : null, fee: h ? flagFee(h) : 0, week: h ? Math.round((h.rev || 0) * BRANDROY) : 0, keep: Math.round(300 * priceNow), full: flags(s).length >= flagMax(s) };
}
// the same in words, for the goal card, the launch and the campaign
const brandPay = p => `${p.h.name} would pay ${usd(p.fee)} to join and about ${usd(p.week)} a week after that.`;
const brandSay = p => `The brand then costs about ${usd(p.keep)} a week to run, and earns nothing until an owner joins.${p.h ? ` ${p.h.name} is the easiest to win and wants a brand strength of ${p.need}. ${p.str >= p.need ? 'You would have that from the start.' : `You start at ${p.str}, and with your hotels as they are ${p.weeks === null ? 'it takes more than three years' : `it takes about ${wks_(p.weeks)}`}.`} ${brandPay(p)}` : ''}`;
function brandWeek(s) {
  const b = s.brand; if (!b) return;
  const goal = brandAim(s, b.camp); b.str += (goal - b.str) * .035; if (b.camp) b.camp--; b.avg = (b.avg || 0) + (fees(s) - support(s) - (b.avg || 0)) * .06;
  for (const h of flags(s)) if (h.o === 'ind' && flagBrand(s, h).str < flagNeed(h) - 12) { const n = flagBrand(s, h).n; h.flag = null; h.fcool = s.week + 26; say(s, `${h.name} dropped the ${n} flag. The brand is slipping.`, 'bad'); }
}
// ---------- calendar ----------
const FEST = [['Air Expo', 'Logistics Summit'], ['Medical Convention', 'Film Festival', 'Book Fair'], ['Regatta', 'Seafood Festival', 'Jazz Weekend'], ['Truck Rally', 'Snowmobile Meet'], ['Lantern Festival', 'Chocolate Fair'], ['Downhill Cup', 'Freestyle Week'], ['Rail Centenary', 'Student Games'], ['Banking Forum', 'Tech Congress'], ['State Visit', 'Flower Show', 'Opera Season']];
const festIn = (s, d) => { const f = FEST[d] || CITY[Math.floor(d / 3)].fest[d % 3]; return f[rnd(s) * f.length | 0]; }; // later cities bring their own
const BADN = ['Roadworks', 'Transit strike', 'Water main repairs'];
// a new office comes with something to look forward to
function seedCal(s, i) { for (const w of [3, 9]) { const d = i * 3 + (rnd(s) * 3 | 0); s.cal.push({ w: s.week + w + (rnd(s) * 4 | 0), d, len: 1 + (rnd(s) * 3 | 0), n: festIn(s, d), up: +(1.35 + rnd(s) * .55).toFixed(2) }); } s.cal.sort((a, b) => a.w - b.w); }
// what the events in town do to each street in the week about to be played. s.week is always that week, so work it out again whenever the week moves on
const streetNow = s => { const b = Array(s.towns * 3).fill(1); for (const e of s.cal) if (e.w <= s.week && s.week < e.w + e.len) b[e.d] *= e.up; return b; };
function calendar(s) {
  s.cal = s.cal.filter(e => e.w + e.len > s.week); const far = Math.max(s.week, ...s.cal.map(e => e.w));
  if (s.cal.filter(e => e.w > s.week).length < 5) { const cs = s.cities.length < 3 ? [...s.cities, ...s.cities] : s.cities, d = cs[rnd(s) * cs.length | 0] * 3 + (rnd(s) * 3 | 0), bad = rnd(s) < .24; s.cal.push({ w: Math.max(far + 2 + (rnd(s) * 6 | 0), s.week + 4), d, len: bad ? 3 : 1 + (rnd(s) * 3 | 0), n: bad ? BADN[rnd(s) * 3 | 0] : festIn(s, d), up: bad ? .7 : +(1.35 + rnd(s) * .55).toFixed(2) }); }
  s.boost = streetNow(s); for (const e of s.cal) if (e.w === s.week && s.cities.includes(Math.floor(e.d / 3))) say(s, `${e.n} started ${onSt(e.d)}.`, e.up > 1 ? 'good' : 'bad');
}
// ---------- reviews ----------
const RV = {
  worn: ['The carpet has seen things. So have I, now.', 'Shower ran brown for a minute.', 'My lamp was held together with tape.', 'Nice people. Tired building.'],
  fresh: ['Everything looked brand new.', 'Spotless room and a great bed.', 'Best sleep I have had on the road.'],
  dear: ['Fine room, silly price.', 'I paid how much for this?', 'Lovely, but the bill stung.'],
  cheap: ['Could not believe the price.', 'Great value. I will be back.', 'A bargain for this street.'],
  thin: ['Nobody at the desk for 20 minutes.', 'I made my own bed.', 'One person was running the whole place.'],
  warm: ['They remembered my name.', 'The front desk fixed everything in a minute.', 'Staff here really care.'],
  work: ['Drilling at 8 in the morning.', 'It will be nice when it is finished.'],
  pool: ['The kids lived in the pool.'], spa: ['The spa alone is worth the trip.'], dine: ['Dinner downstairs was better than downtown.'], roof: ['Sunset from the rooftop bar. Wow.'], conf: ['Meeting rooms worked perfectly.'], bfast: ['Great breakfast. I had it twice.'],
  gym: ['A real gym, not a closet with a bike.'], park: ['Easy parking, and the car stayed dry.'], kids: ['The kids club gave us two quiet hours.'], lounge: ['The lounge upstairs is worth the extra.'], ball: ['We danced until one in the ballroom.'], garden: ['Coffee on the terrace, every morning.'], shop: ['Forgot my toothbrush. The gift shop had one, and a snow globe.'],
  desk: ['Ask for @ at the front desk.', '@ upgraded us and would not take a tip.'], chef: ['@ came out to ask how dinner was. It was great.', 'Whatever @ is cooking, order it.'], house: ['@ found my earring. In the drain. Heroic.', 'Corners on the bed you could cut paper with. Thank you, @.'],
  meh: ['It was fine.', 'Did the job for one night.', 'Clean enough, quiet enough.'] };
function reviews(s, h) {
  const p = fair(h) / rt(s, h), a = []; const add = (k, n, w) => a.push({ k, n, w });
  if (h.cond < 50) add('worn', 2, 60 - h.cond); if (h.cond > 82) add('fresh', 5, 14); if (p < .92) add('dear', 2, (1 - p) * 90); if (p > 1.32) add('cheap', 5, 9); if (!h.staff) add('thin', 2, 16); if (h.staff === 2) add('warm', 5, 12); if (h.work) add('work', 2, 13); h.am.forEach(k => add(k, 5, 7)); if (h.o === 'you') for (const p of leads(h)) if (p.k >= 4 && p.mood >= 50 && p.since < s.week) add(p.r, 5, 5 + p.k); add('meh', 3, 5);
  a.sort((x, y) => y.w - x.w); const q = Math.floor(s.week / 3); const p_ = petReview(s, h), out = a.slice(0, 3).map((x, i) => ({ stars: x.n, t: RV[x.k][(q + h.id + i) % RV[x.k].length].replace('@', () => leadOf(h, x.k).name.split(' ')[0]), by: FIRST[(q * 5 + h.id * 3 + i * 7) % FIRST.length] })); return p_ ? [...out, p_] : out;
}
// last week and the next must agree before a rate hint shows, because an event that starts or ends makes last week the wrong guide
function alerts(s, h) {
  const a = []; if (h.work) a.push([0, h.work.k === 'shut' ? 'Shut by the inspector' : `${h.work.w} week${h.work.w === 1 ? '' : 's'} of work left`]); if (h.flaw && h.flaw.known) a.push([2, 'Needs a repair']); if (h.cond < 45 && !h.work) a.push([2, 'Rooms are worn out']); if (!h.work && h.last < 0) a.push([2, 'Losing money']);
  if (!h.mgr && !h.work && (h.occ > .93 || h.occ < .5)) { const next = forecast(s, h, rt(s, h)); if (h.occ > .93 && next > .93) a.push([1, Math.round(profitAt(s, h, askAt(s, h, Math.min(h.rate + 5, Math.round(fair(h) * 1.6)))) / 100) > Math.round(profitAt(s, h, rt(s, h)) / 100) ? 'Full. Try a higher rate' : 'Full most nights']); if (h.occ < .5 && next < .5) a.push([1, 'Half empty. Try a lower rate']); } const e = s.cal.find(e => e.d === h.d && e.up > 1 && e.w > s.week && e.w - s.week < 5); if (e && !h.surge && !h.work) a.push([1, `${e.n} in ${e.w - s.week} week${e.w - s.week === 1 ? '' : 's'}`]); return a.sort((x, y) => y[0] - x[0]);
}
// ---------- more calls and letters ----------
EV.push(
  { t: 'Crowley wants a quiet word', who: 'cro', f: s => rivalHostile(s, 'cro') && s.week > 16 && pick(s, h => s.hotels.some(x => x.o === 'cro' && x.d === h.d)), b: h => `"You keep ${D[h.d].name} high, I keep it high, nobody gets hurt. Just between us." It is also illegal.`,
    c: () => [['Hang up on him', s => { s.rep0 = 1; mine(s).forEach(h => h.rep += 1); }], ['Go along with it', s => { if (rnd(s) < .4) { const f = Math.max(4e4, port(s) * .015); pay(s, f); mine(s).forEach(h => h.rep -= 6); say(s, `Regulators found out about the price fixing. You paid a ${usd(f)} fine.`, 'bad'); } else { pay(s, -port(s) * .008); say(s, `The arrangement paid ${usd(port(s) * .008)}. Nobody noticed this time.`); } }]] },
  { t: 'Crowley needs a favor', who: 'cro', f: s => { if (!rivalHostile(s, 'cro') || s.week < 14) return null; const h = mine(s, 'cro').filter(h => !h.work && s.cities.includes(cityOf(h))).sort((a, b) => value(a) - value(b))[0]; return h && s.co.you.cash > value(h) * .3 && mine(s, 'cro').length > 2 ? h : null; }, b: h => `"I need money by Friday. ${h.name} is yours for ${usd(value(h) * .88)}. The bank says ${usd(value(h))}. No inspections, no questions."`,
    c: (h, s) => { const p = plan(s, h, .88, {}, .8); return [[`Shake on it, ${usd(p.cash)} cash and a ${usd(p.loan)} loan`, s => { if (s.co.you.cash >= p.cash) { if (rnd(s) < .4) h.flaw = { k: Object.keys(FLAW)[rnd(s) * 5 | 0], known: false }; closeDeal(s, h, p, {}); } else say(s, 'You did not have the cash.'); }], ['Too good to be true', () => { }]]; } },
  { t: 'Voss makes an offer', who: 'mer', f: s => rivalHostile(s, 'mer') && mine(s).length > 2 && s.co.mer.cash > 4e5 && pick(s, h => !h.work && h.rep > 60), b: h => `"You have looked after ${h.name}. Meridian will pay ${usd(value(h) * 1.18)}, a good deal more than the bank says. Do take your time."`,
    c: h => [['Keep it', () => { }], [`Sell it to her`, s => { pay(s, -value(h) * 1.18); book(s, 'hotels', Math.round(value(h) * 1.18)); s.co.mer.debt += value(h) * 1.18; h.o = 'mer'; release(h); h.cool = 26; say(s, `Meridian now owns ${h.name}.`, 'rival'); }]] },
  { t: 'Your banker is calling', who: 'bank', skip: 1, f: () => null, b: (h, s) => { const w = bankOf(s).weak, low = coverage(s) < w.back[0], high = ltv(s) >= w.back[1]; return `"${low && high ? `Your hotels earn less than the loans need, and you owe ${Math.round(ltv(s) * 100)}% of what they are worth.` : high ? `You owe ${Math.round(ltv(s) * 100)}% of what your hotels are worth.` : 'Your hotels do not earn enough to carry what you owe.'} I have to add ${pts_(w.sur)} to your rate until that changes. ${high ? `It comes off when you owe less than ${Math.round(w.back[1] * 100)}%` : `It comes off when profit covers the loans ${w.back[0]} times`}${low && high ? ` and profit covers the loans ${w.back[0]} times` : ''}. ${high ? 'Pay some down, or sell something.' : 'Fix what is losing money, or pay some down.'}"`; }, c: () => [['Understood', () => { }]] },
  { t: 'Trouble in the building', skip: 1, f: () => null, b: h => !h || !h.flaw ? 'Your people found it first. It is fixed.' : `${TROUBLE[h.flaw.k][h.flaw.again ? 1 : 0].replace('@', h.name)}${h.flaw.again ? '' : h.flaw.known ? ' You knew this was coming.' : ' An inspection would have caught it.'}`,
    c: h => { if (!h || !h.flaw) return [['Good', () => { }]]; const c = flawCost(h); return [[`Fix it for ${usd(c)}`, s => { pay(s, c); h.flaw = null; }], ['Live with it', s => { h.cond -= 22; h.rep -= 12; h.flaw.due = s.week + 16; h.flaw.known = true; h.flaw.again = 1; }]]; } },
  { t: 'A letter from Uncle Walt', who: 'walt', skip: 1, f: () => null, b: (h, s, x) => x.t, c: () => [['Fold it back up', () => { }]] });
const TROUBLE = {
  roof: ['The roof is leaking at @. There are eleven buckets in the top hallway.', 'It rained again. The buckets at @ are full and room 12 has a pond.'],
  wire: ['The lights at @ flicker when anyone uses a hair dryer. The wiring is not safe.', 'Half of @ went dark at dinner. The old wiring has given up on that side.'],
  boiler: ['The boiler at @ is failing. The showers are cold by seven.', 'The boiler at @ has quit twice this week. Guests are asking about the hot water.'],
  base: ['The foundation is moving under @. A marble rolls across the lobby by itself.', 'The crack in the lobby at @ is wide enough for a coin now.'],
  damp: ['There is mold in the walls at @. The top floor smells like a wet dog.', 'The mold at @ has reached the breakfast room.'] };
const EVI = t => EV.findIndex(e => e.t === t);
const WALT = [
  [s => s.done.includes(0) && s.week > 3, s => s.scen === 'snow' ? '"They tell me you fixed up an inn in the snow. Sensible people buy boats. Watch the rate, kid. An empty room is a banana. It does not keep."' : '"They tell me the Starlite has new carpet. Your aunt picked the old one. She hated it by Tuesday. Watch the rate, kid. An empty room is a banana. It does not keep."'],
  [s => mine(s).length >= 2, '"Two hotels. That is when it stops being a building and starts being a business. I never got past one. Do not tell anyone I said so."'],
  [s => s.co.you.debt > 6e6, '"I hear you owe the bank more than I earned in my life. Debt is a fine horse. Just know who is riding."'],
  [s => s.scen !== 'snow' && s.cities.includes(1), '"Pine Summit! I honeymooned there. It rained. Save your winter money, because summer up there is one long nap."'],
  [s => stake(s) > storyWorth(s, 10) * .8 && stake(s) < storyWorth(s, 10) && !s.done.includes(10) && s.week < END, '"I bet your cousin you would not win the bet. I would like to lose that bet. Hurry up, I am old."']];
// ---------- the first ten weeks: one small decision at a time, in order ----------
EV.push(
  { t: 'The contractor has a question', skip: 1, p: () => ({ name: 'Gideon Barrow', face: 280, bg: '#8a5a22' }), f: () => null, b: h => `"The beds at ${h.name} are older than my truck. I can work around them, swap them, or save you some money on the carpet instead."`,
    c: h => [[`New beds for ${usd(h.rooms * 220 * priceNow)}`, s => { pay(s, h.rooms * 220 * priceNow); h.rep += 6; say(s, `${h.name} is getting new beds.`, 'good'); }], ['Keep to the plan', () => { }], [`Cheaper carpet, save ${usd(h.rooms * 180 * priceNow)}. It wears out sooner`, s => { pay(s, -h.rooms * 180 * priceNow); h.cheap = 1; say(s, 'The cheaper carpet will wear out sooner.'); }]] },
  { t: 'A guest has a complaint', skip: 1, p: () => ({ name: 'Mei Tan', face: 288, bg: '#2f7f86' }), f: () => null, b: h => `A nurse on night shifts is trying to sleep through the drilling at ${h.name}. She has two more nights booked.`,
    c: h => [['Give her the nights for free', s => { pay(s, h.rate * 2); h.rep += 4; say(s, `A nurse you put up for free told the whole hospital about ${h.name}.`, 'good'); }], ['Offer earplugs and an apology', s => { h.rep -= 2; say(s, 'She was polite about it. Her review was not.'); }]] },
  { t: 'The grand reopening', skip: 1, f: () => null, b: h => `The dust is gone and the sign works. What kind of place is ${h.name} going to be? ${D[h.d].name} gets ${D[h.d].mix.map((m, i) => `${Math.round(m * 100)}% ${SEG[i].toLowerCase()}`).join(', ')}. This choice stays.`,
    c: h => Object.keys(STYLE).map(k => [`${STYLE[k].n}. More ${['business guests', 'leisure guests', 'groups'][STYLE[k].s]}`, s => { h.style = k; h.rep += 2; say(s, `${h.name} reopened: ${STYLE[k].n.toLowerCase()}.`, 'good'); }]) },
  { t: 'A neighbor stops by', skip: 1, p: (h, s, x) => ({ name: x.who, face: x.face, bg: '#7d6234' }), f: () => null, b: (h, s, x) => `${x.who} owns ${x.at} down the road. "You fixed that place up. I drive past and feel old." They look at your new sign for a long time.`,
    c: (h, s, x) => { const n = () => s.hotels.find(q => q.id === x.id2); return [['Buy them a coffee, and they will ask a little less for their hotel', s => { pay(s, 12); const q = n(); if (q && q.o === 'ind') { q.want -= .05; if (q.ask) q.ask -= .04; } say(s, `${x.who} would rather sell to you than to a chain.`, 'deal'); }], ['Ask what they earn', s => { const q = n(); if (q) say(s, `${x.at} makes about ${usd(noi(q))} a year, by their own account.`, 'deal'); }]]; } },
  { t: 'Crowley introduces himself', who: 'cro', skip: 1, f: () => null, b: h => `"Dex Crowley, Crownline. Cute sign. I own the purple ones. ${h.name} would look good in purple, when you get tired."`,
    c: h => [['"I am just getting started." (reputation +3; he cuts rates for 4 weeks if Crownline has an open hotel in this city)', s => { h.rep += 3; const r = mine(s, 'cro').find(x => cityOf(x) === cityOf(h) && !x.work); if (r) { r.war = 4; say(s, `Crowley cut his rates at ${r.name} for 4 weeks. You got under his skin.`, 'bad'); } }], ['Smile and take his card. He will ask a little less if you ever buy Crownline', s => { s.co.cro.want -= .03; say(s, 'He talks too much. Crownline owes the bank more than he lets on.', 'deal'); }]] });
const CHAPTER = [
  [2, 5, 'The contractor has a question', s => mine(s).find(h => h.work && h.work.k === 'refresh')],
  [3, 6, 'A guest has a complaint', s => mine(s).find(h => h.work && h.work.k === 'refresh')],
  [4, 11, 'The grand reopening', s => mine(s).find(h => !h.work && h.cond > 80 && !h.style)],
  [7, 12, 'A neighbor stops by', s => { const h = mine(s)[0], n = h && s.hotels.filter(x => x.o === 'ind' && x.seller && cityOf(x) === cityOf(h)).sort((a, b) => Math.abs(a.d - h.d) - Math.abs(b.d - h.d) || value(a) - value(b))[0]; return n && { r: 1, id2: n.id, who: n.seller.name, face: n.seller.face, at: n.name }; }],
  [9, 14, 'Crowley introduces himself', s => rivalHostile(s, 'cro') && mine(s)[0]]];
function opening(s) {
  while (s.ch < CHAPTER.length) { const [from, to, t, f] = CHAPTER[s.ch]; if (s.week < from) return; const x = s.week <= to && f(s); if (!x) { if (s.week < to) return; s.ch++; continue; } s.ch++; s.ev = { i: EVI(t), h: x.r ? undefined : x.id, x: x.r ? x : undefined }; return; }
}
// ---------- each week ----------
const GRACE = 26; // you took over a loan you did not choose, so the bank waits half a year before it judges
function deeper(s) {
  brandWeek(s); bidsWeek(s); if (s.lock && s.week >= s.lock.until) { s.lock = null; say(s, 'Your rate lock ended. Your loans float again.'); }
  const cover = coverage(s), bw = bankOf(s).weak; if (s.week > GRACE && s.co.you.debt + termDebt(s) > 3e5 && (cover < bw.cover || ltv(s) > bw.ltv)) { s.weak = (s.weak || 0) + 1; if (s.weak === bw.w && !s.sur) {
    // Walt's first call has priority. Retry the bank warning next weak week.
    if (s.ev && s.ev.i === EVI(CALL[0].t)) s.weak--;
    else { s.sur = bw.sur; bankSour(s); s.ev = { i: EVI('Your banker is calling') }; }
  } } else { s.weak = 0; if (s.sur && cover > bw.back[0] && ltv(s) < bw.back[1]) { s.sur = 0; say(s, 'The bank took the extra charge off your rate.', 'good'); } }
  troubleList(s); const f = s.week - (s.trouble || -99) >= troubleGap(s) && mine(s).find(h => h.flaw && h.flaw.due && s.week >= h.flaw.due && !shut(h) && troubleCalls(s, h)); if (f && !s.ev && !cooFix(s, f)) { s.ev = { i: EVI('Trouble in the building'), h: f.id }; s.trouble = s.week; }
  if (!s.ev) opening(s); partWeek(s);
  if (!s.ev && s.mode !== 'tycoon') { const i = WALT.findIndex((w, i) => !s.walt.includes(i) && w[0](s)); if (i >= 0 && rnd(s) < .3) { s.walt.push(i); s.ev = { i: EVI('A letter from Uncle Walt'), x: { t: typeof WALT[i][1] === 'function' ? WALT[i][1](s) : WALT[i][1] } }; } }
  talksWeek(s);
  if (s.week % 52 === 1 && s.week > 2) for (const i of s.cities) { const a = s.hotels.filter(h => cityOf(h) === i && !shut(h)).sort((x, y) => y.rep - x.rep)[0]; if (!a) continue; const you = a.o === 'you'; if (you) { a.rep = Math.min(100, a.rep + 5); if (s.brand) s.brand.str = Math.min(100, s.brand.str + 6); s.awards = (s.awards || 0) + 1; hangHotel(s, 'award', a, { m: 1 }); } say(s, `${a.name} won hotel of the year in ${CITY[i].n}.`, you ? 'good' : 'rival'); }
  if ((s.week - 1) % 13 === 0) {
    const q = s.qtr, now = stake(s), was = q.nw || now, b = mine(s).filter(h => !h.work && h.hist.length).sort((x, y) => noi(y) / value(y) - noi(x) / value(x)), g = was > 0 ? now / was - 1 : 0;
    s.report = { w: s.week - 1, net: q.net, rev: q.rev, now, was, grade: g > .2 ? 'A' : g > .08 ? 'B' : g > 0 ? 'C' : g > -.1 ? 'D' : 'F', best: b[0] && b[0].id, worst: b.length > 1 ? b[b.length - 1].id : null, riv: RIV.map((o, k) => s.week <= RIVSETTLE || s.co[o].gone || !Number.isFinite((q.riv || [])[k]) ? null : worth(s, o) - q.riv[k]), cover }; s.qtr = { net: 0, rev: 0, nw: now, riv: RIV.map(o => worth(s, o)) };
  }
}
// The starting hotels are appraised on the season before you arrive, and it takes half a year for those values to settle. Until then a rival's change says nothing about the rival (#344, #401)
const RIVSETTLE = 27;
const coverage = s => { const d = debtService(s); return d < 1 ? 99 : (mine(s).reduce((a, h) => a + noi(h), 0) + fees(s) * 52) / d; };
// ---------- starting points ----------
const SCEN = {
  starlite: { n: 'The Starlite', d: 'One worn motel, one loan. The classic start.' },
  mess: { n: 'The mess', d: 'Three tired hotels, and you owe more than they are worth. Fix them or sell one.' },
  snow: { n: 'First snow', d: 'A small inn in Pine Summit. Winter is everything.' } };
const START = { starlite: 'one tired motel', mess: 'three tired hotels and a pile of debt', snow: 'one small inn in the snow' };
// The person looking for work who would leave the most after pay, for the goal that asks for a department head (#826). The answer holds for the week, because the goal card asks for it on every draw
const headMemo = new WeakMap();
function bestHead(s) {
  const key = [s.week, mine(s).length, s.co.you.debt > 0, s.pool.map(p => p.name + p.pay)].join(), was = headMemo.get(s); if (was && was.key === key) return was.v;
  const v = s.pool.filter(p => !s.team[p.r]).map(p => ({ p, net: Math.round(roleSaves(s, p.r, p.k) - p.pay) })).sort((a, b) => b.net - a.net)[0] || null; headMemo.set(s, { key, v }); return v;
}
// Goal hints are written for The Starlite. These are the ones that differ by story.
function goalHint(s, i) {
  const h = mine(s)[0], busy = (i === 0 || i === 2 || GO[i].step && GO[i].at === 'amens') && mine(s).find(x => x.work && x.work.k === (i ? 'amen' : 'refresh'));
  if (busy) return `Work is under way at ${busy.name}, with ${busy.work.w} week${busy.work.w === 1 ? '' : 's'} left. Keep going.`;
  if (i === 0 && h) return s.scen === 'mess' ? `You owe ${usd(s.co.you.debt)}. Selling one hotel and paying down the loan buys you time. Then refresh the others one by one, and keep cash back. Start with ${h.name}.` : `Tired rooms are why guests stay away. Open ${h.name}, then Improve. Condition is ${Math.round(h.cond)}, goal 85, and slips a little each week.`;
  if (i === 4 && s.pool) {
    const b = bestHead(s); if (!b) return 'Nobody is looking for work right now. New people come every month.'; const who = `${b.p.name}, for ${ROLE[b.p.r].n.toLowerCase()},`;
    return b.net > 0 ? `${who} should bring in about ${usd(b.net)} a week more than their pay. Hiring costs ${usd(b.p.pay * 4)} upfront.` : `Hiring now would lose money. ${who} comes closest, and costs about ${usd(-b.net)} a week more than they bring in. You can wait for more hotels, or for new people next month.`;
  }
  if (i === 8) { const p = brandPath(s); return `It costs ${usd(BRANDFEE * priceNow)}, then about ${usd(p.keep)} a week, and earns nothing until an owner joins. ${canBrand(s) ? p.h ? p.weeks === null ? 'With your hotels as they are, that is more than three years away.' : `The first would join in about ${wks_(Math.max(1, p.weeks))}.` : '' : `It needs one hotel with a reputation of 70. Your best is ${Math.round(best(s, h => h.rep))}.`} You can wait.`; }
  if (i === 29 && s.brand) {
    const p = brandPath(s), run = s.promo && s.promo.on.brand && s.promo.on.brand.l, l = [1, 2, 3].find(l => brandPath(s, l).weeks !== null); if (p.full) return 'You can support one franchise for each hotel you own, and all of yours are in use.';
    if (!p.h) return 'No independent owner is left in your cities. Open another city to find more.';
    if (p.weeks === 0) return `${p.h.name} would join now. They pay ${usd(p.fee)}, then about ${usd(p.week)} a week. Open Brand and ask.`;
    return `No owner would join yet. ${p.h.name} is closest: it wants a brand strength of ${p.need}, and yours is ${p.str}. ${p.weeks !== null ? `${run ? 'With your campaign that' : 'That'} takes about ${wks_(p.weeks)}.` : l ? `A ${LEVEL_N[l].toLowerCase()} campaign gets there in about ${wks_(brandPath(s, l).weeks)}, and loses money every week until then.` : 'No campaign gets there in three years. Better and more hotels do.'} You can wait.`;
  }
  if (i === 6 && s.scen === 'snow') return 'A fifth of the way to $10M.';
  if (GO[i].step && GO[i].at === 'ads') { const a = adPick(s); return a ? `${PROMO[a.k].n} at ${a.h.name} should bring in about ${usd(a.net)} a week more than it costs. Open the hotel, go to Run, then Marketing. No cash reward.` : 'No campaign would pay for itself yet. Wait until more rooms stand empty.'; }
  if (GO[i].step && GO[i].at === 'stars') return starHint(s);
  if (i === 3 || GO[i].step && GO[i].go === 'deals') return saveHint(s);
  if (i === 7) { const f = farPick(s); if (f) return `${farDeal(s, f.h) ? `On your first hotel out of town, you can put down as little as ${Math.round(FIRST_DOWN * 100)}% in cash if profit and property value cover the loan.` : `The bank wants at least ${Math.round(bankOf(s).down * 100)}% in cash until the slowdown is over.`} The pick that takes the least cash, favoring hotels that earn well, is ${f.h.name} in ${CITY[cityOf(f.h)].n}, about ${usd(Math.ceil(f.cash / 1e4) * 1e4)}.`; }
  if (i === 11) {
    if (s.pub.on) return 'Your company is public.';
    if (canList(s)) return 'You qualify. Open the Investment house and choose Go public.';
    const short = []; if (worth(s) < 8e6) short.push(`another ${usd(Math.ceil(8e6 - worth(s)))} in company net worth`); if (mine(s).length < 4) { const n = 4 - mine(s).length; short.push(`${n} more hotel${n === 1 ? '' : 's'}`); }
    return 'You still need ' + short.join(' and ') + ' to go public.';
  }
  if (i === 20 && s.hq && !s.hq.lv) { const n = hqNext(s); if (s.hq.w) return `The movers are in. It opens in ${s.hq.w} week${s.hq.w === 1 ? '' : 's'}.`; if (n && !n.why) return `You own enough hotels for one now. Rent it for ${usd(n.dep)} down, or buy it for ${usd(n.price)}. Look at your office.`; }
  return GO[i].h;
}
// What a goal counts, in words, and how full its bar is. A goal with one step has no bar, because it is done or it is not (#736)
function goalMeasure(s, i) {
  const g = GO[i], x = clamp(g.p(s), 0, 1), bar = t => ({ t, x }), step = t => ({ t, x: null }), n = mine(s).length, left = w => `${w} week${w === 1 ? '' : 's'} left`;
  const count = (a, b, what) => bar(`${Math.floor(a)} of ${b} ${what}`), rich = (to, a = stake(s)) => bar(`Net worth ${usd(a)} of ${usd(to)}`), am = best(s, h => h.am.length);
  if (i === 0) return bar(`Condition ${Math.round(best(s, h => h.cond))} of 85`);
  if (i === 1) return bar(`Reputation ${Math.round(best(s, h => h.rep))} of 65`);
  if (i === 2) return step(am ? 'Added' : 'None yet');
  if (i === 3) return count(n, 2, 'hotels');
  if (i === 5) { const net = s.led ? s.led.net : 0; return !s.led ? step('No week played yet') : net < 0 ? step(`Lost ${usd(-net)} last week`) : bar(`${usd(net)} of ${usd(15e3)} last week`); }
  if (i === 6) return rich(2e6);
  if (i === 7) return count(new Set(mine(s).map(cityOf)).size, 2, 'cities');
  if (i === 9 || i === 10) return rich(storyWorth(s, i));
  if (i === 11) return canList(s) ? step('Ready to list') : worth(s) / 8e6 < n / 4 ? rich(8e6, Math.max(0, worth(s))) : count(n, 4, 'hotels');
  if (i === 13) return rich(50e6);
  if (i === 16) return s.me && s.me.cash >= THING.loft.c ? step('You can pay for one now') : bar(`Your own cash ${usd(s.me ? s.me.cash : 0)} of ${usd(THING.loft.c)}`);
  if (i === 18) return bar(`Largest stake ${(x * 10).toFixed(1)}% of 10%`);
  if (i === 19) return s.me ? rich(richFloor(s).x) : step('Not on it yet');
  if (i === 20) return s.hq && s.hq.w ? step(`Moving in, ${left(s.hq.w)}`) : n < 3 ? count(n, 3, 'hotels') : step('Ready to move');
  if (i === 22) return s.hq && s.hq.w ? step(`Moving, ${left(s.hq.w)}`) : bar(`Office size ${s.hq ? s.hq.lv : 0} of 3`);
  if (i === 23 || i === 25 || i === 26) return rich({ 23: 1e8, 25: 25e7, 26: 5e8 }[i]);
  if (i === 24) { const a = aimSteps(s); return a.length ? { t: `${a.filter(q => q.p >= 1).length} of ${a.length} steps done`, x } : step('No promise made yet'); }
  if (i === 28) { const h = [...mine(s)].sort((a, b) => leads(b).length / postsOf(b).length - leads(a).length / postsOf(a).length)[0]; return h ? count(leads(h).length, postsOf(h).length, 'posts filled') : step('No hotel yet'); }
  if (g.step && g.at === 'amens') return count(am, 2, 'amenities');
  if (g.step && g.go === 'deals') return bar(`Company cash ${usd(Math.max(0, s.co.you.cash))} of ${usd(15e4)}`);
  if (g.step && g.at === 'ads') return step('None running');
  if (g.step && g.at === 'stars') { const c = best(s, h => critNow(s, h).sum), to = STARAT[2]; return bestStars(s) ? step('Earned') : c >= to ? step('Good enough. Waiting for the critic') : bar(`Critic's score ${Math.floor(c)} of ${to}`); }
  return step('Not yet');
}
// real starting cash and loan for a story and level, for the new game screen
function startOf(scen = 'starlite', level = 'normal', mode, at, funds) { const m = mood, p = priceNow, s = newGame(1, level, scen, 4, mode, at, funds), h = mine(s)[0]; mood = m; priceNow = p; return { cash: s.co.you.cash, debt: Math.round(s.co.you.debt), hotels: mine(s).length, name: h.name, rooms: h.rooms, street: D[h.d].name }; }
function setup(s, scen, more) {
  s.scen = scen; const y = s.hotels[0], c = s.co.you;
  for (const h of s.hotels) if (h.o === 'ind') { const q = more && h.id >= more.from ? more.dice : s; h.rooms = Math.round(h.rooms * (.88 + rnd(q) * .28) / 2) * 2; h.cond = clamp(h.cond + (rnd(q) - .5) * 22, 30, 88); meet(q, h); }
  if (scen === 'mess') { for (const n of ['Cedar Court', 'Corner Rooms']) { const h = s.hotels.find(x => x.name === n); h.o = 'you'; h.mgr = false; h.ask = 0; h.cond = 40; h.rep = 44; h.flaw = null; h.rooms = Math.round(h.rooms * .6 / 2) * 2; h.rate = Math.round(fair(h) * .8); h.val *= .5; } c.debt = Math.round(port(s) * 1.25); say(s, 'You took over three tired hotels, and you owe more than they are worth.'); }
  else if (scen === 'snow') { const t = s.hotels.find(h => h.name === 'Snowdrop'), a = { ...t }; s.hotels = s.hotels.filter(h => h !== y); Object.assign(t, { o: 'you', mgr: false, cond: 46, rep: 50, rooms: 40, flaw: null, ask: 0 }); c.cash += 2e5; t.val = Math.max(a.val, 7e5); t.rate = Math.round(fair(t) * .85); c.debt = Math.round(t.val * .55); s.cities = [1]; const e = s.hotels.find(h => h.name === 'Trailhead'); e.ask = 1.03; e.listed = 6; say(s, 'You bought the Snowdrop on a whim. The snow is already falling.'); }
  else say(s, 'You inherited the Starlite, a tired motel with a bank loan.');
  calendar(s); s.qtr = { net: 0, rev: 0, nw: stake(s), riv: RIV.map(o => worth(s, o)) };
}
// A save can come from anybody. The gate in ui.js refuses one without a real week, cities or hotels. Everything here is only worth its default, so what makes no sense goes back to that
// and the game plays on. A save this game wrote itself comes out exactly as it went in
// The player's money (#852). No real game gets near MONEYTOP, so a number past it was typed into a save or came from a broken one. Each is set to nothing, and the news says so.
// Anything under it is left exactly as it was. A number that cannot be read at all is not guessed at: ui.js refuses that game and keeps it safe
const MONEYTOP = 1e15, PAYTOP = 1e8, MENDED = 'This save had an amount too large to be real. ';
function mendMoney(s) {
  econ(s); const c = s.co.you, wild = x => Number.isFinite(x) && Math.abs(x) > MONEYTOP, note = t => { if (Array.isArray(s.feed)) { if (!Array.isArray(s.fresh)) s.fresh = []; say(s, MENDED + t, 'bad', 3); } };
  if (wild(c.cash)) { c.cash = 0; note('Company cash was set to $0.'); }
  if (wild(c.debt) || c.debt < -1e4) { c.debt = 0; note('The bank loan was set to $0.'); }
  if (s.me && typeof s.me === 'object' && wild(s.me.cash)) { s.me.cash = 0; note('Your own cash was set to $0.'); }
  for (const [k, n] of [['termLoans', 'A bank loan'], ['notes', 'A pay-later note']]) if (Array.isArray(s[k]) && s[k].some(l => l && wild(l.amt))) { s[k] = s[k].filter(l => !(l && wild(l.amt))); note(`${n} was removed.`); }
  if (s.cl && (wild(s.cl.lim) || wild(s.cl.used))) { s.cl = null; note('The credit line was closed.'); }
  let pay = 0; for (const p of [...Object.values(s.team && typeof s.team === 'object' ? s.team : {}), ...s.hotels.map(h => h.gm), ...Array.isArray(s.gms) ? s.gms : []]) if (p && p.pay > PAYTOP) { p.pay = headPay(Number.isFinite(p.k) ? clamp(p.k, 0, 10) : 1); pay = 1; }
  let odd = 0; for (const h of s.hotels) { if (Number.isFinite(h.rate) && Math.abs(h.rate) > 1e7) { h.rate = Math.round(fair(h)); odd = odd || h.o === 'you'; } if (Number.isFinite(h.val) && Math.abs(h.val) > MONEYTOP) { h.val = 1; h.val = Math.round(target(h, s)); odd = odd || h.o === 'you'; } }
  if (odd) note('A hotel was given its normal price again.');
  if (pay) note('A salary was set back to the going rate.');
}
function mendSave(s) {
  const obj = x => !!x && typeof x === 'object' && !Array.isArray(x), ok = (x, lo = -1e13, hi = 1e13) => typeof x === 'number' && x >= lo && x <= hi, int = (x, n) => Number.isInteger(x) && x >= 0 && x < n;
  const fix = (o, k, d, lo, hi) => { if (o[k] !== undefined && !ok(o[k], lo, hi)) o[k] = d; }, need = (o, k, d) => { if (!ok(o[k])) o[k] = d; }, list = (o, k, f) => { if (o[k] !== undefined && !(Array.isArray(o[k]) && o[k].every(f))) o[k] = Array.isArray(o[k]) ? o[k].filter(f) : []; };
  for (const [k, d, lo, hi] of [['base', .06, .005, .5], ['wage', 1, .1, 1e4], ['late', 0, 0, 1e4], ['ch', 99, 0, 1e3]]) fix(s, k, d, lo, hi); if (s.ch !== undefined && !Number.isInteger(s.ch)) s.ch = 99;
  for (const [k, d] of [['boost', 1], ['bw', 0], ['pull', 1]]) if (s[k] !== undefined) { if (!Array.isArray(s[k])) s[k] = Array(CITY.length * 3).fill(d); else s[k].forEach((x, i, a) => { if (!ok(x, 0, 1e4)) a[i] = d; }); }
  // the offer you were putting together (#733). Saves from before it have none, and one that makes no sense is dropped so the table opens as new
  const tidy = t => { if (!obj(t) || t.deal === undefined) return; const d = t.deal; if (obj(d) && Number.isInteger(d.pct) && ok(d.pct, 70, 1e3) && ok(d.fin, 0, 1) && obj(d.terms)) t.deal = { pct: d.pct, fin: d.fin, terms: Object.fromEntries([...Object.keys(TERM), 'repair'].filter(k => d.terms[k] === true).map(k => [k, true])) }; else delete t.deal; }; tidy(s.talk);
  // talks waiting with other owners (#789). Saves from before have none
  const talk = t => obj(t) && s.hotels.some(h => h.id === t.id) && ok(t.need, 0, 100) && ok(t.ask, 0, 100) && ok(t.pat, 0, 4) && typeof t.line === 'string' && Array.isArray(t.log) && t.log.every(x => ok(x)); if (s.talks !== undefined) { s.talks = Array.isArray(s.talks) ? s.talks.filter(talk).slice(-20) : []; s.talks.forEach(tidy); }
  if (s.nw === undefined) s.nw = []; list(s, 'nw', a => Array.isArray(a) && a.every(x => ok(x))); list(s, 'walt', Number.isInteger); list(s, 'bids', obj); list(s, 'notes', obj); list(s, 'cal', obj); list(s, 'pool', p => obj(p) && ok(p.k) && ok(p.pay));
  const top = Math.max(0, ...s.hotels.map(h => h.id)); if (!(Number.isSafeInteger(s.nid) && s.nid > top)) s.nid = top + 1;
  if (s.econ !== undefined && !(obj(s.econ) && int(s.econ.k, ECON.length) && ok(s.econ.v, .2, 5))) delete s.econ; else if (s.econ) fix(s.econ, 'left', 40, -1e4, 1e4);
  if (s.qtr !== undefined) { if (!obj(s.qtr) || !ok(s.qtr.net) || !ok(s.qtr.rev)) delete s.qtr; else { fix(s.qtr, 'nw', 0); if (s.qtr.riv !== undefined && !(Array.isArray(s.qtr.riv) && s.qtr.riv.every(x => ok(x)))) delete s.qtr.riv; } }
  if (s.ev && !(obj(s.ev) && int(s.ev.i, EV.length))) s.ev = null;
  if (!obj(s.pub) || s.pub.on && !(s.pub.on === true && ok(s.pub.own, 0, 1) && ['sent', 'faith', 'q', 'want', 'since'].every(k => ok(s.pub[k])))) s.pub = { on: false, own: 1, sent: 1 };
  for (const o of RIV) if (s.co[o] !== undefined) { if (!obj(s.co[o])) s.co[o] = noRival(); need(s.co[o], 'cash', 0); need(s.co[o], 'debt', 0); fix(s.co[o], 'cool', 0); fix(s.co[o], 'want', 1.2, .5, 5); }
  mendMoney(s);
  // Missing mandatory multipliers and damaged people/contract records must not feed NaN into the books.
  if (!ok(s.wage, .1, 1e4)) s.wage = 1;
  if (s.hold !== undefined && !ok(s.hold, 0, 1e6)) s.hold = 0;
  if (s.awards !== undefined && !ok(s.awards, 0)) s.awards = 0;
  if (s.brand) {
    if (!obj(s.brand)) s.brand = null;
    else { if (!ok(s.brand.str, 0, 100)) s.brand.str = 22; if (!ok(s.brand.avg)) s.brand.avg = 0; if (!ok(s.brand.camp, 0)) s.brand.camp = 0; }
  }
  if (!obj(s.team)) s.team = {};
  for (const r of Object.keys(ROLE)) {
    const x = s.team[r];
    if (!obj(x)) { if (x !== null) s.team[r] = null; continue; }
    if (!ok(x.k, 0, 10)) x.k = 1;
    if (!ok(x.pay, 0)) x.pay = headPay(x.k);
  }
  if (obj(s.hq)) {
    if (!obj(s.hq.exec)) s.hq.exec = {};
    for (const r of Object.keys(EXEC)) {
      const x = s.hq.exec[r];
      if (!obj(x)) { if (x !== undefined && x !== null) s.hq.exec[r] = null; continue; }
      if (!ok(x.k, 0, 10)) x.k = 1;
      if (!ok(x.pay, 0)) x.pay = execPay(x.k, s);
    }
  }
  if (obj(s.me)) { need(s.me, 'glow', 0); need(s.me, 'fame', 0); if (!int(s.me.pay, PAYS.length)) s.me.pay = 0; }
  // the books, the market and the people looking for work start over when a part of them is broken
  const sums = b => obj(b) && ok(b.w) && obj(b.start) && [...LINES, ...MOVES, 'taken', 'far'].every(k => b[k] === undefined || ok(b[k])) && [b.start, b.end].every(x => x === undefined || obj(x) && Object.values(x).every(y => ok(y))); if (s.bk !== undefined && !(obj(s.bk) && sums(s.bk.cur) && Array.isArray(s.bk.q) && s.bk.q.every(sums))) delete s.bk;
  if (s.mkt !== undefined && !(obj(s.mkt) && obj(s.mkt.q) && Object.entries(s.mkt.q).every(([y, q]) => (stockOf(s,y) || RSYM[y]) && obj(q) && ok(q.p) && ok(q.f) && Array.isArray(q.h) && q.h.length && q.h.every(x => ok(x))) && OLD_MARKET.every(y => s.mkt.q[y]))) delete s.mkt;
  if (s.gms !== undefined && !(Array.isArray(s.gms) && s.gms.every(p => obj(p) && typeof p.name === 'string' && ok(p.k) && ok(p.pay)))) delete s.gms; if (s.care !== undefined && !int(s.care, CARE.length)) s.care = 0;
  if (obj(s.emp)) { fix(s.emp, 'n', 0); fix(s.emp, 'on', 0); fix(s.emp, 'next', 0); fix(s.emp, 'rate', 0); if (Array.isArray(s.emp.due)) s.emp.due = s.emp.due.filter(x => obj(x) && ok(x.w)); } if (obj(s.hq)) { fix(s.hq, 'w', 0); list(s.hq, 'pool', p => obj(p) && typeof p.name === 'string' && Object.hasOwn(EXEC, String(p.r)) && ok(p.k) && ok(p.pay)); if (Array.isArray(s.hq.floors)) s.hq.floors = s.hq.floors.map(f => obj(f) && typeof f.n === 'string' && ok(f.r) && ok(f.until) ? f : null); }
  if (s.vc !== undefined && !(obj(s.vc) && Array.isArray(s.vc.offers) && Array.isArray(s.vc.held))) delete s.vc; else if (s.vc) { s.vc.offers = s.vc.offers.filter(o => obj(o) && ok(o.id) && ok(o.ask, 0) && ok(o.q) && ok(o.until)); s.vc.held = s.vc.held.filter(o => obj(o) && ok(o.in) && ok(o.q) && ok(o.due)); }
  for (const h of s.hotels) {
    fix(h, 'more', 0, 0, Math.max(0, h.rooms - 1)); fix(h, 'px', 0);
    if (h.con && !(obj(h.con) && ok(h.con.rooms, 1, h.rooms) && ok(h.con.rate, 0) && ok(h.con.until) && ok(h.con.rep))) h.con = null;
    fix(h, 'cool', 0, 0, 1e4); fix(h, 'war', 0, 0, 1e4); fix(h, 'rep', 50, -1e3, 1e3); fix(h, 'cond', 50, -1e3, 1e3); list(h, 'hist', x => ok(x)); if (!int(h.staff, STAFF.length)) h.staff = 1;
    if (h.gm && !(obj(h.gm) && typeof h.gm.name === 'string' && ok(h.gm.k) && ok(h.gm.pay) && ok(h.gm.mood))) h.gm = null; if (h.past !== undefined && !(obj(h.past) && Array.isArray(h.past.r) && Array.isArray(h.past.p) && h.past.p.every(x => ok(x)) && h.past.r.every(x => x === null || ok(x)))) delete h.past;
  }
}
function hydrate(s) { if (!Array.isArray(s.hotels) || !s.co || !s.co.you) return s; termStart(s); pricesStart(s); startupStart(s); mendSave(s); securitiesStart(s);
  for (const h of s.hotels) if (h.o !== 'you' || !RIV.includes(h.acquiredBrand)) delete h.acquiredBrand;
  if (!Number.isSafeInteger(s.birthdayCount) || s.birthdayCount < 0) s.birthdayCount = s.ev && s.ev.i === EVI('A regular has a birthday') ? 1 : 0;
  // Event indices are permanent; old saves begin with no outstanding draws.
  s.evDue = Object.fromEntries(Object.entries(s.evDue && typeof s.evDue === 'object' ? s.evDue : {}).filter(([i, n]) => String(+i) === i && DRAWN.includes(+i) && Number.isSafeInteger(n) && n !== 0 && Math.abs(n) <= s.week));
  s.evSeen = Object.fromEntries(Object.entries(s.evSeen && typeof s.evSeen === 'object' ? s.evSeen : {}).filter(([i, w]) => Number.isInteger(+i) && +i >= 0 && +i < EV.length && Number.isInteger(w) && w >= 0 && w <= s.week));
  if (s.unlock === undefined || s.unlock !== 0 && s.unlock !== 1) s.unlock = 1;
  if (!(Number.isInteger(s.towns) && s.towns >= BASE && s.towns <= CITY.length)) s.towns = BASE; for (const k of ['boost', 'pull']) if (s[k]) while (s[k].length < s.towns * 3) s[k].push(1); for (const o of RIV) { if (!s.co[o]) s.co[o] = noRival(); const r = s.co[o]; if (!Number.isInteger(r.overdrawn) || r.overdrawn < 0 || r.overdrawn >= 6) r.overdrawn = 0; } s.opsHistory = Array.isArray(s.opsHistory) ? s.opsHistory.filter(Number.isFinite).slice(-4) : []; lifeStart(s); for (const h of s.hotels) if (h.look !== undefined && !stylesIn(cityOf(h)).includes(h.look)) delete h.look; if (s.ch === undefined) s.ch = 99; s.econ = s.econ || { k: 0, left: 40, v: 1 }; if (!Number.isInteger(s.econ.n) || s.econ.n < 0) s.econ.n = s.week > 150 ? 2 : s.econ.k === 3 ? 1 : 0; /* recessions so far. The first one is softer */ s.bids = s.bids || []; s.notes = s.notes || []; s.cal = s.cal || []; s.boost = streetNow(s); weekCompareStart(s); s.qtr = s.qtr || { net: 0, rev: 0, nw: stake({ ...s, notes: s.notes || [] }) }; s.walt = s.walt || []; s.scen = s.scen || 'starlite'; if (!Object.hasOwn(MODE, String(s.mode))) s.mode = 'classic'; if (!(Number.isInteger(s.heard) && s.heard >= 0 && s.heard <= PARTS.length)) s.heard = 0; if (!s.x3) { if (!s.hotels.some(h => h.seller)) s.hotels.forEach(h => { if (h.o === 'ind') meet(s, h); }); if (s.done.some(i => i >= 8) || s.done.length) s.done = s.done.map(i => i >= 8 ? i + 1 : i); if (s.ev) s.ev = null; s.x3 = 1; } capitalStart(s); if (s.towns < CITY.length) { const n = CITY.length - s.towns; allCities(s); hallStart(s); say(s, `${n} more cities are open for business. Find them at the property office, under Cities.`, 'good'); } moneyStart(s); s.funds = s.mode === 'tycoon' ? fundsOf(s.funds) : 'usual'; deskStart(s); regsStart(s); moodStart(s); hoodStart(s); yoursStart(s); residStart(s); petsStart(s); brandsStart(s); marksStart(s); destsStart(s); museumStart(s); codeStart(s); estateStart(s); famStart(s); taxStart(s); bigStart(s); dividendStart(s); priceStart(s); personalTaxStart(s); compensationStart(s); rivalDealsStart(s); entrantsStart(s, true); for (const y of startupSymbols(s)) startupCapListed(s,y); return s; }
// ---------- badges, kept across games ----------
const BADGE = [
  ['first', 'Open sign', 'Refresh your first hotel', s => s.done.includes(0) || s.mode === 'tycoon' && best(s, h => h.cond) >= 85], ['deal', 'Firm handshake', 'Close three deals at the table', s => (s.deals || 0) >= 3], ['full', 'No vacancy', 'Fill a hotel completely', s => mine(s).some(h => h.occ > .995 && !h.work && !h.redo && h.nights >= full(h) * .995 && full(h) > 0)], ['award', 'Hotel of the year', 'Win a city award', s => s.awards > 0],
  ['flag', 'Flying colors', 'Have five hotels fly your flag', s => flags(s).length >= 5], ['nodebt', 'Free and clear', 'Be worth $5M with no bank debt', s => s.co.you.debt + termDebt(s) < 1 && stake(s) >= 5e6], ['three', 'Three cities', 'Own hotels in three cities', s => new Set(mine(s).map(cityOf)).size >= 3], ['ten', 'Lost bet', 'Be worth $10M by the end of year 4', s => stake(s) >= GOAL && (s.done.includes(10) || s.mode === 'tycoon') && s.week <= END + 1],
  ['ipo', 'Ring the bell', 'Go public', s => s.pub.on], ['buyout', 'Whole table', 'Buy out a rival group', s => RIV.some(o => boughtOut(s, o))], ['mess', 'Cleaned up', 'Reach $5M from The mess', s => s.scen === 'mess' && stake(s) >= 5e6], ['snow', 'Snowed in', 'Reach $5M from First snow', s => s.scen === 'snow' && stake(s) >= 5e6]];

// ---------- the economy ----------
let mood = 1; // how generous valuations are right now
const ECON = [
  { n: 'Steady', v: 1, len: [38, 62], d: 'Travel is normal. Nothing to fear, nothing to chase.' },
  { n: 'Boom', v: 1.08, len: [24, 38], d: 'Everyone is traveling and sellers are greedy. A good time to sell, or to pay down debt.' },
  { n: 'Cooling', v: .95, len: [10, 18], d: 'Bookings are softening. Hold more cash than feels comfortable.' },
  { n: 'Recession', v: .75, len: [18, 30], d: 'Rooms sit empty and owners get nervous. Prices lag behind the economy and often keep falling for weeks after a recession ends, so leave cash room when you buy.' }];
// the calm weeks before the first boom, 44 to 72. Its own die, so the rest of a seed's game is dealt as before
const calmStart = seed => 44 + (rnd({ seed: seed ^ 0x3c5e91 }) * 29 | 0);
const econ = s => { const v = s.econ ? s.econ.v : 1; mood = v < 1 ? 1 + (v - 1) * 1.15 : 1 + (v - 1) * .7; priceNow = s.infl ? s.infl.p : 1; return v; };
function economy(s) {
  const e = s.econ, P = ECON[e.k]; e.v += ((e.k === 3 ? LEVEL[s.level].slump + (e.n > 1 ? 0 : LEVEL[s.level].first) : P.v) - e.v) * .12; e.left--; econ(s);
  if (e.left === 7) { const nx = (e.k + 1) % 4, right = rnd(s) < .8, say2 = { 1: 'Airlines are adding flights. Some expect a travel boom.', 2: 'Business bookings are slipping. Some expect the boom to end.', 3: 'Factories are cutting hours. Some expect a recession.', 0: 'Hiring is picking up. Some think the worst is over.' }; if (right) say(s, say2[nx], nx === 2 || nx === 3 ? 'bad' : 'good', 3); }
  if (e.left <= 0) { e.k = (e.k + 1) % 4; if (e.k === 3) e.n++; const L = ECON[e.k].len; e.left = L[0] + (rnd(s) * (L[1] - L[0]) | 0); say(s, { 0: 'The economy has settled down.', 1: 'It is a boom. Hotels are filling up everywhere.', 2: 'The boom is over. Bookings are cooling.', 3: 'A recession has started. Travel is falling fast.' }[e.k], e.k > 1 ? 'bad' : 'good', 3); if (e.k === 3) callNotes(s); }
}
// ---------- corporate contracts ----------
const FIRM = [['Northgate Airlines', 'crew rooms'], ['Halden Rail', 'track crews'], ['Bright Dental', 'training weeks'], ['State University', 'visiting staff'], ['Marlin Pictures', 'a film crew'], ['Oakline Insurance', 'claims teams'], ['City Opera', 'touring singers'], ['Tern Shipping', 'dock engineers'], ['Everlight Power', 'line crews'], ['Summit Tours', 'coach groups']];
function bidsWeek(s) {
  s.bids = s.bids.filter(b => b.until > s.week && s.hotels.some(h => h.id === b.h && h.o === 'you' && !h.con && !shut(h)));
  for (const h of mine(s)) { const c = h.con; if (!c) continue; if (h.rep < c.rep - 10 || h.cond < 38) { h.con = null; h.rep = Math.max(0, h.rep - 5); say(s, `${c.n} pulled out of ${h.name}. Standards slipped.`, 'bad'); } else if (s.week >= c.until) { h.con = null; h.rep = Math.min(100, h.rep + 2); say(s, `The ${c.n} contract at ${h.name} ended on good terms.`); } }
  if (s.week > 7 && s.bids.length < 3 && rnd(s) < .11) {
    const a = mine(s).filter(h => !h.con && !h.work && h.rep > 45 && !s.bids.some(b => b.h === h.id)); if (!a.length) return; const h = a[rnd(s) * a.length | 0], f = FIRM[rnd(s) * FIRM.length | 0], m = D[h.d].mix, sh = .15 + rnd(s) * .27;
    const wants = Object.keys(AM).filter(k => AM[k].t <= h.t && !h.am.includes(k)), need = wants.length && rnd(s) < .3 ? wants[rnd(s) * wants.length | 0] : null;
    s.bids.push({ id: s.nid++, h: h.id, n: f[0], w: f[1], rooms: Math.max(4, Math.round(h.rooms * sh)), rate: Math.round(fair(h) * (.57 + rnd(s) * .2 + (m[0] > .4 ? .03 : 0) + (need ? .1 : 0))), len: [13, 26, 39][rnd(s) * 3 | 0], rep: Math.round(clamp(h.rep - 6 + rnd(s) * 6, 40, 85)), need, until: s.week + 5 }); say(s, `${f[0]} wants rooms at ${h.name}.`, 'deal');
  }
}
const bidOk = (s, b) => { const h = s.hotels.find(x => x.id === b.h); return h && h.o === 'you' && !h.con && (!b.need || h.am.includes(b.need)) && h.rep >= b.rep; };
function takeBid(s, id) { const b = s.bids.find(x => x.id === id); if (!b || !bidOk(s, b)) return false; const h = s.hotels.find(x => x.id === b.h); h.con = { n: b.n, w: b.w, rooms: b.rooms, rate: b.rate, until: s.week + b.len, rep: b.rep }; s.bids = s.bids.filter(x => x !== b); s.cons = (s.cons || 0) + 1; say(s, `${b.n} booked ${b.rooms} rooms at ${h.name} for ${b.len} weeks.`, 'good'); return true; }
// ---------- paint ----------
const PAINT = 3000;
function paint(s, h, i) { if (h.paint === i || s.co.you.cash < PAINT * priceNow) return false; s.co.you.cash -= PAINT * priceNow; h.paint = i; h.rep = Math.min(100, h.rep + 1); return true; }
// ---------- the building's style ----------
// Just for looks: it is free and no rule reads h.look. Without one, a hotel wears what its city gave it. The keys match STYLE in models/street.js
const STYLES = { starter: 'Classic', old: 'Old money', modern: 'Modern', city: 'Big city', resort: 'Resort', alpine: 'Alpine', adobe: 'Adobe', nordic: 'Nordic', villa: 'Villa', timber: 'Timber', island: 'Island' }, LOCALS = { 6: 'adobe', 8: 'nordic', 9: 'villa', 11: 'timber', 13: 'island' }; // five cities have one of their own
const stylesIn = c => [...LOCALS[c] ? [LOCALS[c]] : [], 'starter', 'old', 'modern', 'city', 'resort', 'alpine'];
function restyle(s, h, k) { if (h.o !== 'you' || h.look === k || !stylesIn(cityOf(h)).includes(k)) return false; h.look = k; return true; }
// ---------- the end of the story ----------
function legacy(s) {
  const w = stake(s), f = flags(s).length, n = mine(s).length, out = RIV.filter(o => boughtOut(s, o)).length, y = Math.max(1, Math.round(s.week / 52));
  const t = giverTitle(s) || (s.sold ? ['The Clean Exit', 'You sold it all, kept the stories, and slept until nine.'] : aimDone(s) ? { big: ['The Biggest in the Business', 'Every skyline here has your name on it somewhere.'], best: ['The Gold Standard', 'Nobody ever asked how many hotels you had. They asked if there was a room.'], name: ['The Household Name', 'People say your name when they mean hotel.'] }[s.emp.aim] : out && out === foes(s).length ? ['The Last Name in Town', 'There used to be other hotel groups. Now there is one phone number.'] : w >= 5e7 ? ['The Hotelier', 'They teach your deals in business school, mostly the lucky ones.'] : f >= 8 && f > n ? ['The Flag Planter', 'You own very little and your name is on everything.'] : s.pub.on && s.pub.own < .5 ? ['The Chair', 'You own less than half and still pick the carpet.'] : s.co.you.debt < 1 && w > 3e6 ? ['Free and Clear', 'Nobody holds paper on you. Banks send you fruit baskets.'] : ltv(s) > .6 ? ['The Tightrope Walker', 'You borrowed your way up and never once looked down.'] : n >= 8 ? ['The Collector', 'You never met a building you did not want to fix.'] : w >= storyWorth(s, 10) ? ['The Long Bet', 'Your cousin paid up. Walt framed the check.'] : best(s, h => h.rep) > 88 ? ['The Innkeeper', 'Not the richest in town, but guests ask for you by name.'] : ['The Motel Keeper', 'You kept the lights on. Most people don\'t.']);
  return { ...giverLegacy(s), title: t[0], line: t[1], worth: w, week: s.week, years: y, hotels: n, flags: f, deals: s.deals || 0, awards: s.awards || 0, scen: s.scen, mode: s.mode, level: s.level, funds: s.funds };
}
BADGE.push(['con', 'Repeat business', 'Sign five corporate contracts', s => s.cons >= 5], ['storm', 'Weathered it', 'End a recession worth more than you started it', s => { if (s.econ.k === 3 && !s.rec) s.rec = stake(s); if (s.econ.k === 0 && s.rec) { const r = stake(s) > s.rec; s.rec = 0; return r; } return false; }], ['low', 'Bought the dip', 'Buy a hotel during a recession', s => s.econ.k === 3 && (s.deals || 0) > (s.d0 === undefined ? (s.d0 = s.deals || 0) : s.d0) || (s.econ.k !== 3 && (s.d0 = undefined, false))]);
// ---------- what is open yet: the first weeks stay simple ----------
const OPEN = { hotel: () => true, news: () => true, menu: () => true, money: s => s.scen === 'mess' || s.done.length > 0 || s.week > 5, deals: s => s.scen === 'mess' || s.done.length > 0 || s.week > 5, team: s => !!s.brand || best(s, h => h.rep) >= 62 || s.week > 11, rivals: s => s.week > 9 || mine(s).length > 1, hall: s => s.hall.on > 0, you: s => s.done.length > 0 || s.week > 5 };
const LOCK = { money: 'Refresh your hotel first. The bank can wait.', deals: 'Refresh your hotel first, then go shopping.', team: 'Opens when a hotel reaches a reputation of 62.', rivals: 'Opens in week 10. For now, look after your own place.', hall: 'Opens when you are worth $4M. For now, the mayor has not heard of you.', you: 'Refresh your hotel first. Then think about yourself.' };
// The bank and the property office open with the sections they grew out of. City hall and the Go to list are always there
Object.assign(OPEN, { goto: () => true, goals: () => true, bank: OPEN.money, repay: OPEN.money, public: OPEN.money, credit: OPEN.money, lots: OPEN.deals, cities: OPEN.deals, club: OPEN.you, gifts: OPEN.you, mark: OPEN.deals, dest: s => s.dest.on > 0 });
Object.assign(LOCK, { bank: LOCK.money, repay: LOCK.money, public: LOCK.money, credit: LOCK.money, lots: LOCK.deals, cities: LOCK.deals, club: 'Refresh your hotel first. The season can wait.', gifts: LOCK.you, mark: 'Refresh your hotel first. The ruins have waited this long.', dest: 'Opens when you are worth $10M. Then you can build a place people travel to see.' });
