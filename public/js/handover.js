// Room to Grow: every company task that nobody had yet, handed to an executive (#469). Rules only, no drawing.
// The owner's rule: you manage the executives, and they manage everything else. duties.js has the everyday work and chiefs.js the last three seats and your desk. This file has the rest.
// What stays with you: goals, who the executives are, what they earn and may spend, going public or private, the board, a fight for the company, an offer for all of it, a rescue when the money runs out, your own pay, and your own life.
// test/handover.test.mjs has the list of every button and every call in the game. A new one fails there until somebody has it.
const MOREDUTY = {
  coo: { grow: ['Side businesses', 'Starts the farm, laundry, app and members club, and makes them bigger when that pays for itself.'], prices: ['Room prices and group deals', 'Moves the price of one kind of room, or for one kind of guest, when that earns more.'], book: ['Company standards', 'One rate policy for every hotel, and brings back the ones that drift.'], storm: ['Storms and emergencies', 'Bad weather, sick guests, stranded passengers, important visitors and complaints.'] },
  cfo: { loans: ['Loans and banks', 'Moves the loan when another bank is cheaper, and keeps a credit line for thin weeks. Answers when the bank calls.'], stock: ['Shares in your company', 'Buys them back when they are cheap. New ones only when debt is high, and never so many that you lose your half.'], trust: ['Property trust', 'Sells a building to the trust when its rent costs less than your loan.'] },
  cmo: { launch: ['New brands', 'Puts your name on the door, then adds brands your hotels already fit.'], poster: ['Landmark posters', 'Puts up the ones that suit the guests your hotels want.'], press: ['Publicity', 'Interviews, films, the Games, convention centers and the booking sites.'], city: ['City hall', 'Votes, mayors, laws, parks and inquiries. Always follows the law.'], fend: ['Answering rivals', 'Matches a price war, treats your regulars or fights a permit, when that costs less than doing nothing.'] },
  chro: { depts: ['Head office teams', 'Grows a team when it earns more than it costs, shrinks one that does not, and opens the academy.'], wages: ['Wages and offers', 'Pay talks with the staff, and rivals who want your executives.'], perks: ['Staff benefits', 'Offers what pays for itself in happier guests, and cuts back what does not.'] } };
for (const r in MOREDUTY) { DUTY[r] = { ...DUTY[r], ...MOREDUTY[r] }; Object.assign(EXEC[r].jobs, MOREDUTY[r]); }
// ---------- more that can land on your desk ----------
const lineCost = s => Math.round(creditMax(s) * CL.fee), bondBy = (s, id) => s.bond.list.find(b => b.id === id), brandCo = s => cleanBrandName(s.founder && s.founder.co) || 'Starlite Inns';
Object.assign(DECIDE, {
  refresh: { j: 'care', n: (s, x, id) => `Refresh ${hotelBy(s, id).name} for ${usd(workCost(s, hotelBy(s, id), 'refresh'))}`, size: (s, x, id) => workCost(s, hotelBy(s, id), 'refresh'), ok: (s, x, id) => { const h = hotelBy(s, id); return !!h && !h.work && !h.redo && h.cond < 70; }, why: (s, x, id) => `Condition is ${Math.round(hotelBy(s, id).cond)} of 100, and guests have started to say so.`, did: (s, x, id) => `started a refresh at ${hotelBy(s, id).name}`, go: (s, x, id) => doWork(s, hotelBy(s, id), 'refresh') },
  fix: { j: 'care', n: (s, x, id) => { const h = hotelBy(s, id); return `Repair ${h.name} for ${usd(flawCost(h))}`; }, size: (s, x, id) => flawCost(hotelBy(s, id)), ok: (s, x, id) => { const h = hotelBy(s, id); return !!h && !!h.flaw && !h.work; }, why: (s, x, id) => `${FLAW[hotelBy(s, id).flaw.k].n}. It gets worse, and dearer, until somebody fixes it.`, did: (s, x, id) => { const h = hotelBy(s, id); return `${FLAW[h.flaw.k].fix} at ${h.name}`; }, go: (s, x, id) => { const h = hotelBy(s, id); pay(s, flawCost(h)); h.flaw = null; return true; } },
  biz: { j: 'grow', n: (s, x, k) => `${lvl(s, k) ? 'Make the' : 'Start a'} ${BIZ[k].n.toLowerCase()}${lvl(s, k) ? ' bigger' : ''} for ${usd(bizCost(s, k))}`, size: (s, x, k) => bizCost(s, k), ok: (s, x, k) => !!BIZ[k] && !(s.biz[k] && s.biz[k].w) && lvl(s, k) < 3, why: (s, x, k) => `${BIZ[k].d} It should bring in about ${usd(growGain(s, k))} a week.`, did: (s, x, k) => `put money into the ${BIZ[k].n.toLowerCase()}`, go: (s, x, k) => startBiz(s, k) },
  bond: { j: 'bonds', n: (s, x, id) => { const b = bondBy(s, id); return `Buy back ${usd(b.amt)} of our bonds for ${usd(redeemCost(s, b, b.amt))}`; }, size: (s, x, id) => { const b = bondBy(s, id); return redeemCost(s, b, b.amt); }, ok: (s, x, id) => { const b = bondBy(s, id); return !!b && ['', 'cash'].includes(backWhy(s, b, b.amt)); },
    why: (s, x, id) => { const b = bondBy(s, id), w = b.due - s.week; return w <= 52 ? `They come due in ${Math.max(1, w)} week${w > 1 ? 's' : ''} anyway, and we have the money now.` : `They cost us ${percent(couponOf(b))} a year. The bank would charge ${percent(rateOf(s))}.`; }, did: (s, x, id) => `bought back ${usd(bondBy(s, id).amt)} of bonds`, go: (s, x, id) => !!buyBond(s, id, 1) },
  ben: { j: 'perks', n: (s, x, k, i) => `Offer everyone ${BEN[k].n.toLowerCase()}, ${BEN[k].steps[i].toLowerCase()}`, size: (s, x, k, i) => Math.max(0, benBill(s, k, i) - benBill(s, k, benAt(s, k))) * 52, cash: () => 0, wk: (s, x, k, i) => benBill(s, k, i) - benBill(s, k, benAt(s, k)), ok: (s, x, k, i) => !!BEN[k] && !!BEN[k].steps[i] && i > benAt(s, k) && dept(s, 'hr') > 0,
    why: (s, x, k, i) => `Rested, looked-after people look after guests. It should bring in about ${usd((BEN[k].rep[i] - BEN[k].rep[benAt(s, k)]) * repWorth(s))} a week once they notice.`, did: (s, x, k) => `gave everyone better ${BEN[k].n.toLowerCase()}`, go: (s, x, k, i) => setBen(s, k, i) },
  site: { j: 'grow', n: (s, x, k, c) => `Open a ${k} near ${CITY[c].n} for ${usd(siteCost(s, k))}`, size: (s, x, k) => siteCost(s, k), ok: (s, x, k, c) => !!SITE.c[k] && !!cfg(s, k) && s.cities.includes(c) && c !== siteHome(s) && !cfg(s, k).at.some(a => a.c === c), why: (s, x, k, c) => `Our hotels there would save about ${usd(siteGain(s, k, c))} a week.`, did: (s, x, k, c) => `opened a ${k} near ${CITY[c].n}`, go: (s, x, k, c) => openSite(s, k, c) },
  note: { j: 'notes', n: (s, x, to, h) => `Pay ${to} the last ${usd(noteBy(s, to, h).amt)} for ${h}`, size: (s, x, to, h) => noteBy(s, to, h).amt, ok: (s, x, to, h) => !!noteBy(s, to, h), why: (s, x, to, h) => `It costs us ${percent(noteBy(s, to, h).r || .09)} a year, and the money is only sitting here.`, did: (s, x, to) => `paid ${to} early`, go: (s, x, to, h) => payNote(s, s.notes.indexOf(noteBy(s, to, h))) },
  bank: { j: 'loans', n: (s, x, k) => `Move the loan to ${BANKS[k].n} for ${usd(bankFee(s))}`, size: (s, x, k) => bankFee(s), ok: (s, x, k) => ['', 'cash'].includes(bankWhy(s, k)), why: (s, x, k) => `They would charge ${percent(bankTerms(s, k).rate)} a year. We pay ${percent(rateOf(s))} now.`, did: (s, x, k) => `moved the loan to ${BANKS[k].n}`, go: (s, x, k) => moveBank(s, k) },
  borrow: { j: 'loans', n: (s, x, d) => `Borrow ${usd(d)} from the bank`, size: (s, x, d) => d, cash: () => 0, in: 1, ok: (s, x, d) => d > 0 && room(s) >= d, why: (s, x, d) => `There is only ${usd(Math.max(0, s.co.you.cash))} in the account. The loan would cost ${usd(d * rateOf(s) / 52)} a week.`, did: (s, x, d) => `borrowed ${usd(d)} to keep the account healthy`, go: (s, x, d) => { s.co.you.cash += d; s.co.you.debt += d; return true; } },
  issue: { j: 'stock', in: 1, n: (s, x, p) => `Sell new shares for ${usd(saleOfShares(s, p / 100).get)}`, size: (s, x, p) => saleOfShares(s, p / 100).get, cash: () => 0, ok: (s, x, p) => !sellWhy(s, p / 100) && s.pub.own * (1 - p / 100) >= .5, why: (s, x, p) => `We owe ${Math.round(ltv(s) * 100)}% of what the hotels are worth. You would own ${percent(s.pub.own * (1 - p / 100))} after it, still more than half.`, did: () => 'sold new shares to bring the debt down', go: (s, x, p) => !!sellShares(s, p / 100) },
  back: { j: 'stock', n: (s, x, p) => `Buy back ${p}% of our shares for ${usd(buyOfShares(s, p / 100).cost)}`, size: (s, x, p) => buyOfShares(s, p / 100).cost, ok: (s, x, p) => ['', 'cash'].includes(backShareWhy(s, p / 100)), why: (s, x, p) => `Investors value us at ${Math.round(s.pub.sent * 100)}% of what we are worth, so our own shares are the cheapest thing on the market. You would own ${percent(buyOfShares(s, p / 100).own)}.`, did: (s, x, p) => `bought back ${p}% of the shares`, go: (s, x, p) => !!buyShares(s, p / 100) },
  trust: { j: 'trust', in: 1, n: (s, x, id) => { const h = hotelBy(s, id); return `Sell the building at ${h.name} to the trust for ${usd(trustPlan(s, h).proceeds)}`; }, size: (s, x, id) => trustPlan(s, hotelBy(s, id)).building, cash: () => 0, ok: (s, x, id) => !trustWhy(s, hotelBy(s, id)), why: (s, x, id) => { const p = trustPlan(s, hotelBy(s, id)); return `${p.bank ? `${usd(p.bank)} of it goes to the bank, and ` : ''}we pay rent of ${usd(p.rent)} a week. That costs less than the loan does.`; }, did: (s, x, id) => `sold the building at ${hotelBy(s, id).name} to the trust`, go: (s, x, id) => trustTransfer(s, id) },
  camp: { j: 'brand', n: s => `Run a campaign for ${s.brand.n}, ${usd(campCost(s))}`, size: s => campCost(s), ok: s => !!s.brand && !s.brand.camp, why: s => `The brand is at ${Math.round(s.brand.str)} of 100. Eight weeks of this brings owners who want our sign.`, did: () => 'ran a brand campaign', go: s => campaign(s) },
  brand: { j: 'launch', n: s => `Launch ${brandCo(s)} as a brand for ${usd(BRANDFEE)}`, size: () => BRANDFEE, ok: s => canBrand(s), why: () => 'People know the name now. Other owners would pay to put it on their hotels.', did: s => `launched ${brandCo(s)} as a brand`, go: s => launch(s, brandCo(s)) },
  tier: { j: 'launch', n: (s, x, k) => `Add a ${BRAND_TIERS[k].n.toLowerCase()} brand for ${usd(BRAND_TIERS[k].cost)}`, size: (s, x, k) => BRAND_TIERS[k].cost, ok: (s, x, k) => brandsUnlocked(s) && !(s.brands && s.brands.list[k]), why: (s, x, k) => `${mine(s).filter(BRAND_TIERS[k].fit).length} of our hotels fit it today. ${BRAND_TIERS[k].d}`, did: (s, x, k) => `added a ${BRAND_TIERS[k].n.toLowerCase()} brand`, go: (s, x, k) => launchBrandTier(s, k) },
  park: { j: 'city', n: (s, x, c) => `Build ${CITY[c].n} a park for ${usd(lawDeal(s, c))}`, size: (s, x, c) => lawDeal(s, c), ok: (s, x, c) => !lawRow(s, c).free && share(s, c) > WATCH, why: (s, x, c) => `We own ${Math.round(share(s, c) * 100)}% of the rooms there. Past half they open an inquiry. With a park there is no limit, ever.`, did: (s, x, c) => `gave ${CITY[c].n} a park`, go: (s, x, c) => cityDeal(s, c) },
  look: { j: 'look', n: (s, x, id) => `Give ${hotelBy(s, id).name} a new look for ${usd(decoCost(s, hotelBy(s, id)))}`, size: (s, x, id) => decoCost(s, hotelBy(s, id)), ok: (s, x, id, k) => { const h = hotelBy(s, id); return !!h && !shut(h) && !!DECO[k] && fresh(s, h) < .15; }, why: () => 'The rooms look like the last decade. The right style lets us ask a little more.', did: (s, x, id) => `gave ${hotelBy(s, id).name} a new look`, go: (s, x, id, k) => setDeco(s, hotelBy(s, id), k) },
  dept: { j: 'depts', n: (s, x, k) => `${dept(s, k) ? 'Grow' : 'Start'} the ${deptName(k)} for ${usd(deptCost(s, k))}`, size: (s, x, k) => deptCost(s, k), ok: (s, x, k) => deptOpen(s, k) && dept(s, k) < 3, why: (s, x, k) => `It should earn about ${usd(deptGain(s, k))} a week more, and cost ${usd(deptRun(s, 1))}.`, did: (s, x, k) => `${dept(s, k) ? 'grew' : 'started'} the ${deptName(k)}`, go: (s, x, k) => growDept(s, k) } });
const noteBy = (s, to, h) => s.notes.find(n => n.to === to && n.h === h);
// ---------- calls ----------
// picked by the words of the answer, because what is offered depends on the cash there is. The first one that is there wins, and otherwise the last answer on the list
const pickBy = (...want) => (h, s) => { const c = evView(s).c; for (const w of want) { const i = c.findIndex(o => o[0].startsWith(w)); if (i >= 0) return i; } return c.length - 1; };
const votePick = (h, s, x) => { const v = hallOf(s, x.c).vote; if (!v) return 0; const g = lawGain(s, x.c, v.k) - lawOnce(s, x.c, v.k) / LAWFOR; return Math.abs(g) * LAWFOR * LOBBY < lobbyCost(s, x.c) ? evView(s).c.length - 1 : pickBy(g > 0 ? 'Support' : 'Fight')(h, s); };
const cityOfCall = (s, x) => CITY[x.c].n, offerPick = up => (h, s) => { const y = yearProfit(s, h) || 0, p = value(h) * up; return mine(s).length > 4 && y / p < .055 ? 'sell' : 'keep'; };
// a call can have a fifth part: how big the decision is, when the money that moves today does not tell the whole story
Object.assign(CALLS, {
  'A storm is coming': ['coo', 'storm', pickBy('Board up', 'Close early'), (h, s, x) => `got ${cityOfCall(s, x)} ready for a storm`],
  'Guests fell ill': ['coo', 'storm', pickBy('Tell everyone', 'Say sorry'), () => 'looked after the guests who fell ill'],
  'Nine hundred passengers are stuck': ['coo', 'storm', pickBy('Our usual price'), (h, s, x) => `found beds for stranded passengers in ${cityOfCall(s, x)}`],
  'A head of state is coming': ['coo', 'storm', (h, s) => stateBill(h) < s.co.you.cash * .01 ? pickBy('Host them for free')(h, s) : evView(s).c.length - 1, h => `answered the president's office about ${h.name}`],
  'A guest has a complaint': ['coo', 'storm', () => 0, h => `gave a tired guest at ${h.name} two free nights`],
  'One company or many?': ['coo', 'book', (h, s) => mine(s).reduce((a, h) => a + h.rep, 0) / mine(s).length > 78 ? 0 : 1, () => 'decided how alike the hotels should be'],
  'Your banker is calling': ['cfo', 'loans', () => 0, () => 'heard the bank out about the loan'],
  'The bank wants some back': ['cfo', 'loans', (h, s) => idle(s) > s.co.you.debt * .16 ? pickBy('Pay back')(h, s) : pickBy('Keep the loan')(h, s), () => 'settled with the bank about the loan'],
  'A shareholder wants more': ['cfo', 'stock', (h, s) => (s.pub.faith < 45 ? pickBy('Pay out', 'Tell him no') : pickBy('Tell him no'))(h, s), () => 'answered Gideon Strand'],
  'Housekeeping wants a raise': ['chro', 'wages', () => 0, () => 'gave housekeeping the raise they asked for'],
  'The staff want a deal': ['chro', 'wages', pickBy('Pay a one-time bonus', 'Raise pay'), () => 'made a deal with the staff'],
  'Someone wants your best executive': ['chro', 'wages', () => 0, (h, s, x) => `kept ${s.hq.exec[x.r] ? s.hq.exec[x.r].name : 'an executive'} when another company called`],
  'A school with your name on it': ['chro', 'wages', (h, s) => schoolBill(s) < idle(s) * .05 ? pickBy('Pay')(h, s) : pickBy('Lend them')(h, s), () => 'put your name on a hotel school'],
  'Magazine cover': ['cmo', 'press', () => 0, h => `set up a magazine cover at ${h.name}`],
  'The booking sites want more': ['cmo', 'press', (h, s) => { const c = evView(s).c; return c.length > 1 && /6%/.test(c[1][0]) ? 0 : c.length - 1; }, () => 'dealt with the booking sites'],
  'A convention center': ['cmo', 'press', pickBy('Split it'), (h, s, x) => `answered ${cityOfCall(s, x)} about a convention center`],
  'The Games need a new host': ['cmo', 'press', (h, s, x) => gamesBill(s, x.c) < idle(s) * .05 ? 0 : evView(s).c.length - 1, (h, s, x) => `answered the Games about ${cityOfCall(s, x)}`],
  'They want to film your story': ['cmo', 'press', pickBy('Pay', 'Open every door'), () => 'looked after the film about your company'],
  'Crowley wants a quiet word': ['cmo', 'city', () => 0, () => 'hung up on Dex Crowley'],
  'City hall wants to know': ['cmo', 'city', votePick, (h, s, x) => `answered city hall in ${cityOfCall(s, x)}`],
  'A new law': ['cmo', 'city', () => 0, (h, s, x) => `made sure we follow the ${CODE[x.k].n.toLowerCase()} law`],
  'The city opens an inquiry': ['cmo', 'city', pickBy('Build a park', 'Build the park', 'Pay'), (h, s, x) => `settled an inquiry in ${x.cs ? listOf(x.cs.map(c => CITY[c].n)) : cityOfCall(s, x)}`],
  'An offer for your hotel': ['cre', 'sell', (h, s) => offerPick(1.12)(h, s) === 'sell' ? 0 : 1, h => `answered a buyer who wanted ${h.name}`],
  'Voss makes an offer': ['cre', 'sell', (h, s) => offerPick(1.18)(h, s) === 'sell' ? 1 : 0, h => `answered Helena Voss about ${h.name}`],
  'Crowley needs a favor': ['cre', 'buy', (h, s) => { const p = plan(s, h, .88, {}, .8); return calm_(s) && p.cash < idle(s) * .5 && noi(h) / p.price > .08 && !cityFull(s, cityOf(h), [h]) ? 0 : 1; }, h => `answered Dex Crowley about ${h.name}`],
  'Three hotels, one signature': ['cre', 'buy', (h, s, x) => { const hs = trioOf(s, x), c = evView(s).c; return c.length > 1 && calm_(s) && trioPlan(s, hs).cash < idle(s) * .6 && hs.reduce((a, h) => a + noi(h), 0) / trioPlan(s, hs).price > .075 ? 0 : c.length - 1; }, () => 'answered the bank about three hotels'],
  'Your oldest hotel is history now': ['cre', 'mark', (h, s) => value(h) * .04 < idle(s) * .05 ? pickBy('Restore it')(h, s) : pickBy('Sign it')(h, s), h => `had ${h.name} put on the list of protected buildings`],
  'A fund backs your rival': ['cio', 'rivals', pickBy('Hire away', 'Let them come'), (h, s, x) => `answered a fund that backs ${CO[x.o]}`],
  'Their boss is calling': ['cio', 'rivals', () => 0, (h, s, x) => `told ${bossOf(x.y).name} we like the company`],
  'You own more than half': ['cio', 'rivals', () => 0, (h, s, x) => `took over the running of ${nameOf(x.y)}`, (s, x) => capOf(s, x.y)],
  'Somebody wants your shares': ['cio', 'rivals', () => 0, (h, s, x) => `sold our ${nameOf(x.y)} shares to a rescuer`, (s, x) => s.me.port[x.y] ? Infinity : 0] });
if (EXEC.cfo.jobs.bonds) CALLS['Your bonds are due'] = ['cfo', 'bonds', () => 0, () => 'dealt with the bonds that were due'];
// calls that stay yours, and who has something to say about them. The rest of what stays with you needs no advice
const ADVISE = { 'The account is empty': ['cfo', pickBy('Ask the bank', 'Borrow', 'Put in')], 'An offer for everything': ['cfo', () => 0] };
// what the executive whose job it is would do about the call on the screen
function adviceNow(s) {
  const t = s.ev && EV[s.ev.i].t, c = t && (CALLS[t] || ADVISE[t]); if (!c || !s.hq) return null; const x = s.hq.exec[c[0]], h = s.hotels.find(q => q.id === s.ev.h), pick_ = CALLS[t] ? c[2] : c[1];
  if (!x || CALLS[t] && !x.on[c[1]] || s.ev.h != null && !h) return null; try { const i = pick_(h, s, s.ev.x); return evView(s).c[i] ? { x, i } : null; } catch (e) { return null; }
}
// is this somebody's job now? Then it is off your list of things to do
const runsIt = (s, r, j) => { const x = s.hq && s.hq.exec[r]; return !!(x && x.on[j]); };
// ---------- the weekly jobs ----------
const every = (s, n, at = 0) => s.week % n === at, tight_ = s => s.co.you.cash < KEEP[s.hq.keep];
Object.assign(DO.coo, {
  grow(s, x) {
    if (!every(s, 4, 1) || !calm_(s)) return; const c = idle(s), ks = Object.keys(BIZ), k = ks[(s.week >> 2) % ks.length], b = s.biz[k]; if (mine(s).length < 4) return;
    if (!(b && b.w) && lvl(s, k) < 3 && bizCost(s, k) <= c * .2 && growGain(s, k) * DUTYPAY > bizCost(s, k) && bring(s, x, 'biz', k)) return;
    if (SITE.c[k] && cfg(s, k) && siteCost(s, k) <= c * .1) { const at = s.cities.filter(c => c !== siteHome(s) && !b.at.some(a => a.c === c) && mine(s).filter(h => cityOf(h) === c).length > 1).map(c => [c, siteGain(s, k, c)]).sort((a, b) => b[1] - a[1])[0]; if (at && at[1] * DUTYPAY > siteCost(s, k) && bring(s, x, 'site', k, at[0])) return; }
    if (k === 'app' && cfg(s, k)) { const o = s.week & 16 ? 'fee' : 'deal', i = [0, 1, 2].filter(i => i !== b[o]).map(i => [i, optGain(s, k, o, i)]).sort((a, b) => b[1] - a[1])[0]; if (i[1] > 100 && setVenture(s, k, o, i[0])) note_(s, x, 'changed the deal in the booking app'); }
  },
  // one hotel every other week, and one price at it: a kind of room, or what one kind of guest pays. The gap between guests stays under 10 points, or people feel cheated
  prices(s, x) {
    const w = s.week >> 1, h = turnOf(s, w); if (s.week % 2 || !canWork(h) || shut(h)) return; const q = Math.floor(w / Math.max(1, mine(s).length)), ks = Object.keys(h.kinds || {}), i = q % (ks.length + 3), k = ks[i - 3];
    if (i < 3 && stdOn(s, 'deal') !== undefined) return; const step = k ? Math.max(1, Math.round(kindRate(h, k) * .05)) : 1, set = (h, d) => k ? setKindRate(h, k, d * step) : setDeal(h, i, d);
    const best = [1, -1].map(d => [d, roomGain(s, h, h => { set(h, d); if (spreadOf(h) > 10) delete h.deal; }).x]).sort((a, b) => b[1] - a[1])[0]; if (best[1] < 100) return; const had = h.deal && [...h.deal]; if (!set(h, best[0])) return; if (spreadOf(h) > 10) { if (had) h.deal = had; else delete h.deal; return; }
    note_(s, x, `${best[0] > 0 ? 'raised' : 'lowered'} the price ${k ? `of ${BEDS[k].n.toLowerCase()} rooms` : `for ${['business guests', 'people on vacation', 'groups'][i]}`} at ${h.name}`);
  },
  book(s, x) {
    if (!every(s, 13, 3) || !stdOpen(s) || mine(s).length < 4) return; if (stdOn(s, 'rate') === undefined && mine(s).every(h => h.mgr) && setStd(s, 'rate', 'mgr')) { note_(s, x, 'made managed rates the rule everywhere'); return; }
    if (s.std) { const n = stdSet(s).reduce((a, k) => a + stdAll(s, k), 0); if (n) note_(s, x, `brought ${n === 1 ? 'one price' : `${n} prices`} back to the company standard`); }
  } });
Object.assign(DO.cfo, {
  loans(s, x) {
    const c = s.co.you, l = s.cl;
    if (l && !l.used && c.cash > Math.max(5e6, port(s) * .25) && every(s, 4) && closeCredit(s)) { note_(s, x, 'closed a credit line we no longer need'); return; } if (l && canRaise(s) && l.used > l.lim * .6) { const f = (creditMax(s) - l.lim) * CL.fee; if (may(s, x, f) && raiseCredit(s)) { spend(s, x, f); note_(s, x, 'had the credit line raised', f); } }
    if (tight_(s) && !s.hold) { const need = Math.ceil((KEEP[s.hq.keep] - c.cash) / 1e4) * 1e4, d = Math.min(need, creditFree(s), s.hq.big); if (d >= 1e4 && l && drawCredit(s, d)) { note_(s, x, `drew ${usd(d)} from the credit line`); return; } const b = Math.floor(Math.min(need, room(s) * .5) / 1e4) * 1e4; if (!l && b >= 5e4 && ltv(s) < .55) { bring(s, x, 'borrow', b); return; } }
    if (!every(s, 13, 6) || !calm_(s)) return; if (!l && mine(s).length > 3 && c.cash < port(s) * .06 && !creditWhy(s)) { const f = lineCost(s); if (may(s, x, f) && openCredit(s)) { spend(s, x, f); note_(s, x, 'opened a line of credit', f); return; } }
    const k = c.debt < 5e5 ? null : Object.keys(BANKS).filter(k => !bankWhy(s, k)).map(k => ({ k, t: bankTerms(s, k) })).filter(o => (rateOf(s) - o.t.rate) * c.debt * 2 > bankFee(s) * 1.5 && o.t.most > (c.debt + owed(s)) * 1.15).sort((a, b) => a.t.rate - b.t.rate)[0]; if (k) bring(s, x, 'bank', k.k);
  },
  stock(s, x) {
    if (!s.pub.on || !every(s, 13, 10)) return; if (keptFree(s) > 0 && s.pub.faith < 55 && cancelKept(s)) { note_(s, x, 'canceled the treasury stock, which investors like'); return; }
    if (ltv(s) > .62 && tight_(s) && !sellWhy(s, .05) && s.pub.own * .95 >= .5) { bring(s, x, 'issue', 5); return; } if (calm_(s) && s.pub.sent < .85 && ltv(s) < .4) { const p = [5, 3, 1].find(p => !backShareWhy(s, p / 100) && buyOfShares(s, p / 100).cost < idle(s) * .15); if (p) bring(s, x, 'back', p); }
  },
  trust(s, x) { if (!every(s, 13, 12) || !trustOpen(s) || ltv(s) < .45) return; const h = mine(s).filter(h => !trustWhy(s, h)).map(h => ({ h, p: trustPlan(s, h) })).filter(o => o.p.cost * 52 / o.p.proceeds < rateOf(s) * .9).sort((a, b) => a.p.cost / a.p.proceeds - b.p.cost / b.p.proceeds)[0]; if (h) bring(s, x, 'trust', h.h.id); } });
Object.assign(DO.cmo, {
  launch(s, x) { if (!every(s, 4, 2) || !(spare(s) > BRANDFEE * 4)) return; if (canBrand(s)) { bring(s, x, 'brand'); return; } const k = brandsUnlocked(s) && Object.keys(BRAND_TIERS).find(k => !s.brands.list[k] && mine(s).filter(BRAND_TIERS[k].fit).length > 2); if (k) bring(s, x, 'tier', k); },
  poster(s, x) { if (!every(s, 13, 8)) return; for (const c of s.cities) if (markFound(s, c)) { const m = [0, 1, 2].reduce((a, i) => { const n = roomsOf(mine(s).filter(h => h.d === c * 3 + i)), d = D[c * 3 + i].mix; return a + n * (d[1] * (MARKAD.who[1] - 1) + d[0] * (MARKAD.who[0] - 1)); }, 0), on = m > 0 ? 1 : 0; if (markAt(s, c).ad !== on && markAd(s, c, on)) note_(s, x, `${on ? 'put up' : 'took down'} the posters for ${LEGENDS[c].n}`); } },
  city(s, x) {
    if (!s.hall.on) return; for (const c of s.cities) {
      const h = hallOf(s, c), v = h && h.vote; if (!h) continue;
      if (v && !v.side) { const g = lawGain(s, c, v.k) - lawOnce(s, c, v.k) / LAWFOR; if (Math.abs(g) > 100 && takeSide(s, c, g > 0 ? 1 : -1)) { const q = lobbyCost(s, c), pays = Math.abs(g) * LAWFOR * LOBBY; if (pays > q * 1.5 && may(s, x, q) && lobby(s, c)) spend(s, x, q); if (pays > 5e4 && h.st >= FAVOR * 2) favor(s, c); note_(s, x, `${g > 0 ? 'backed' : 'fought'} ${lawA(v.k)} in ${CITY[c].n}`); } }
      if (h.race && !h.race.back && h.race.until - s.week < 3) { const w = Object.keys(MAYOR).map(w => [w, Object.keys(BYLAW).filter(k => BYLAW[k].w === w).reduce((a, k) => a + lawGain(s, c, k) - lawOnce(s, c, k) / LAWFOR, 0)]).sort((a, b) => b[1] - a[1]), q = backCost(s, c); if ((w[0][1] - w[1][1]) * LAWFOR * .1 > q && may(s, x, q) && backMayor(s, c, w[0][0])) { spend(s, x, q); note_(s, x, `backed ${runners(h)[w[0][0]].n} for mayor of ${CITY[c].n}`, q); } }
      if (every(s, 4) && share(s, c) > WATCH + .04 && !lawRow(s, c).free && lawDeal(s, c) < idle(s) * .1 && bring(s, x, 'park', c)) return;
    }
    if (every(s, 13)) for (const k of CODEKEYS) if (codeKnown(s, k) && !s.cities.every(c => obeys(s, c, k)) && setCode(s, null, k, 1)) note_(s, x, `went back to following the ${CODE[k].n.toLowerCase()} law everywhere`);
  },
  fend(s, x) { for (const o of foes(s)) { const p = s.co[o].plan, c = p ? stopCost(s, o) : 0; if (!c || !may(s, x, c)) continue; const d = p.k === 'build' ? p.d : planH(s, p).d, week = mine(s).filter(h => h.d === d).reduce((a, h) => a + Math.max(0, h.last), 0); if (c > week * (p.k === 'war' ? 1.2 : p.k === 'woo' ? 1.5 : 4)) continue; const t = planText(s, o); stopPlan(s, o); spend(s, x, c); note_(s, x, `stood up to ${CO[o]}, who wanted to ${t}`, c); } } });
Object.assign(DO.chro, {
  depts(s, x) {
    if (!every(s, 4, 1)) return; const ks = Object.keys(DEPT).filter(k => deptOpen(s, k)), k = ks[(s.week >> 2) % Math.max(1, ks.length)], run = deptRun(s, 1); if (!k) return;
    if (dept(s, k) < 3 && deptCost(s, k) <= spare(s) * .3 && deptGain(s, k) > run * 1.3) { bring(s, x, 'dept', k); return; }
    if (dept(s, k) > 0 && k !== 'hr') { const l = s.hq.dept[k]; if (l > 1) s.hq.dept[k]--; else delete s.hq.dept[k]; const g = deptGain(s, k); s.hq.dept[k] = l; setPx(s); if (g < run * .6 && s.econ.k !== 3 && cutDept(s, k)) { note_(s, x, `made the ${deptName(k)} smaller`); return; } }
    if (acaCan(s) && !s.aca.on && mine(s).length > 7 && may(s, x, ACAOPEN) && openAca(s)) { spend(s, x, ACAOPEN); note_(s, x, 'opened the academy', ACAOPEN); }
  } });
// one benefit a quarter: whichever step of it leaves the most, counting what a better reputation brings in
DO.chro.perks = (s, x) => {
  if (!every(s, 13, 2) || !benOpen(s) || mine(s).length < 3) return; const ks = Object.keys(BEN), k = ks[(s.week / 13 | 0) % ks.length], w = repWorth(s), at = benAt(s, k), net = i => BEN[k].rep[i] * w - benBill(s, k, i);
  const i = [0, 1, 2, 3].sort((a, b) => net(b) - net(a))[0]; if (i === at || net(i) - net(at) < 100) return; if (i > at) { if (calm_(s)) bring(s, x, 'ben', k, i); } else if (setBen(s, k, i)) note_(s, x, `cut back ${BEN[k].n.toLowerCase()}, which cost more than it brought in`);
};
// jobs that only answer calls. The work is in CALLS above
for (const [r, j] of [['coo', 'storm'], ['cmo', 'press'], ['chro', 'wages']]) DO[r][j] = () => { };
