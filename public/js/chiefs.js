// Room to Grow: the last three executives, and what comes to you for a yes (#454). Rules only, no drawing.
// You run the executives, and they run everything else. Under a line you set they act alone. Over it a decision waits on your desk with their advice, and it never happens without you.
// s.hq.big: that line, in dollars. s.hq.asks = { cre: { k, a, w } }: what each of them waits for, one thing at a time. k: a move below, a: which hotel, city or company, w: the week they asked
// s.hq.nope = { 'buy,12': week, buy: week }: what you turned down, and when they may bring it up again, or bring anything of that kind. s.hq.die3: dice of their own for finding these three, so nobody else's luck changes
const BIGS = [25e4, 1e6, 5e6, 25e6, 1e8, 5e8], BIGDEF = 1e6, ASKFOR = 26, NOFOR = 52, NOKIND = 8;
Object.assign(EXEC, {
  cre: { n: 'Chief real estate officer', s: 'CRE', r: 'est', own: 2, d: 'Buys, builds and sells, and looks after what you rent out.', jobs: {
    buy: ['Buying hotels', 'Finds ones that pay for themselves, has them inspected, and borrows half at most.'],
    build: ['Building hotels', 'New hotels on empty lots, and an office in the next city once you have outgrown the last one.'],
    sell: ['Selling hotels', 'Lets the weakest go, and answers when somebody wants one of yours.'],
    grow: ['Upgrades and wings', 'Where the extra guests would pay the builders back within about six years.'],
    lets: ['Offices and rental buildings', 'Buys and puts up buildings that pay rent, sets the rents, has them repaired, and finds head office its next home.'],
    mark: ['Homes, landmarks and neighbors', 'Homes on the top floors, the old landmarks, and the shops next door.'] } },
  cio: { n: 'Chief investment officer', s: 'CIO', r: 'cap', own: 2, d: 'Puts spare company money to work.', jobs: {
    shares: ['Company shares', 'Keeps up to 8% of the company in shares, and never much of any one business.'],
    debts: ['Bonds of rivals', 'Buys them cheap when they look safe, and takes hotels for them when they are not.'],
    firms: ['Buying companies', 'The ones that are not hotels, when what they earn and save you is worth the price.'],
    rivals: ['Rivals and their owners', 'Says when a rival is worth buying, and answers when their bosses and backers call.'] } },
  cdo: { n: 'Chief destinations officer', s: 'destinations chief', r: 'far', own: 2, d: 'Builds and runs the places people travel to see.', jobs: {
    plan: ['Choosing and building', 'Picks the next one and the plan for each stage, once there is money to finish it.'],
    dest: ['Keeping them open', 'Sends a repair crew after bad luck, so it opens again soon.'],
    close: ['Selling them', 'When one stops earning its keep, or the company needs the money more.'] } } });
// ---------- the line ----------
// a small company cannot hand out a big limit by accident: the line is your setting, or their whole year, whichever is less
const autoBig = s => Math.max(BIGDEF, Math.floor(Math.max(0, Math.min(s.co.you.cash, worth(s))) * .02 / 10000) * 10000);
const bigLine = s => s.hq.bigAuto ? autoBig(s) : s.hq.big;
const soloMax = (s, x) => Math.min(bigLine(s), limOf(s, x));
function setBig(s, i) { if (i === BIGS.length) { s.hq.bigAuto = true; return true; } if (!BIGS[i]) return false; s.hq.big = BIGS[i]; s.hq.bigAuto = false; return true; }
// cash a careful company could spare today: what is left after the reserve you set or 3% of the hotels, the tax bill on its way, and what falls due within the year
const dueSoon = s => s.notes.reduce((a, n) => a + (n.due - s.week < 52 ? n.amt : 0), 0) + (s.bond ? s.bond.list.reduce((a, b) => a + (b.due - s.week < 52 ? b.amt : 0), 0) : 0);
const idle = (s, part = .03) => s.co.you.cash - Math.max(KEEP[s.hq.keep], port(s) * part) - taxEstimate(s) - dueSoon(s);
// shares, bonds and notes can be sold again the same week, so they need a thinner cushion than a hotel does: 1% of the hotels. FLOOR: the least spare cash worth investing, half a percent of the hotels, never under $100k or over $1M (#724)
const LOOSE = .01, loose = s => idle(s, LOOSE), investFloor = s => Math.round(clamp(port(s) * .005, 1e5, 1e6));
const calm_ = s => !s.hold && !s.late && !hasShark(s) && s.co.you.cash > 0; // nobody goes shopping in a crisis
const hotelBy = (s, id) => s.hotels.find(h => h.id === id && h.o === 'you'), cityFull = (s, c, more, built = 0) => !(s.law[c] && s.law[c].free) && shareWith(s, c, more, built) > LIMIT - .02;
// how close they get to the least a seller would take. A good one gets most of the way there
const dealAt = (s, x, h) => { const low = needOf(s, h), ask = openingAsk(s, h), pct = Math.ceil((ask - Math.max(0, ask - low) * clamp(x.k * .06, 0, .6)) * 1000) / 1000, fin = ltv(s) > .45 ? .2 : idle(s) > value(h) * 3 ? 0 : .5; return { ...plan(s, h, pct, {}, fin), pct }; };
const percent = n => `${+(n * 100).toFixed(1)}%`, years = n => n < 1.5 ? 'about a year' : `about ${Math.round(n)} years`;
// ---------- the moves ----------
// everything an executive can bring you. n: what it is, starting with the act. size: how big the decision is, in dollars. cash: what it takes out of the account, if that is not the same
// ok: is it still possible. why: their advice, in their own words. did: the line in their log. go: do it
const JOBN = { refresh: 'Refresh', upgrade: 'Upgrade', amen: 'Add to', better: 'Improve', wing: 'Build a wing at' };
const DECIDE = {
  // property
  buy: { j: 'buy', n: (s, x, id) => { const h = s.hotels.find(h => h.id === id), p = dealAt(s, x, h); return `Buy ${h.name} in ${CITY[cityOf(h)].n} for ${usd(p.price)}`; }, size: (s, x, id) => dealAt(s, x, s.hotels.find(h => h.id === id)).price, cash: (s, x, id) => dealAt(s, x, s.hotels.find(h => h.id === id)).cash,
    ok: (s, x, id) => { const h = s.hotels.find(h => h.id === id); return !!h && h.o === 'ind' && !h.cool && !h.work && !talking(s, id) && s.cities.includes(cityOf(h)) && !cityFull(s, cityOf(h), [h]) && buyOk(s, dealAt(s, x, h).price); },
    why: (s, x, id) => { const h = s.hotels.find(h => h.id === id), p = dealAt(s, x, h), y = buyerForecast(s, h) || 0; return `It should earn about ${usd(y)} a year, ${percent(y / p.price)} of the price. ${p.loan ? `I would borrow ${usd(p.loan)} of it.` : 'I would pay cash.'}${h.flaw && h.flaw.known ? ` ${FLAW[h.flaw.k].n}, and I took that off the price.` : ''}`; },
    did: (s, x, id) => `bought ${s.hotels.find(h => h.id === id).name}`, go: (s, x, id) => { const h = s.hotels.find(h => h.id === id), t = s.talk; closeDeal(s, h, dealAt(s, x, h), {}); s.talk = t; return true; } },
  build: { j: 'build', n: (s, x, d, slot, t) => `Build a ${T[t].n.toLowerCase()} ${onSt(d)} for ${usd(buildCost(s, t, d, slot))}`, size: (s, x, d, slot, t) => buildCost(s, t, d, slot), ok: (s, x, d, slot, t) => s.cities.includes(Math.floor(d / 3)) && !lotTaken(s, d, slot) && t <= landOf(d, slot).t && !cityFull(s, Math.floor(d / 3), [], 60) && buyOk(s, buildCost(s, t, d, slot)),
    why: (s, x, d, slot, t) => { const f = lotForecast(s, d, slot, t); return f.payback ? `It should add about ${usd(f.net)} a week, so it pays for itself in ${years(f.payback)}.` : 'I liked this lot better when I found it. I would leave it.'; }, did: (s, x, d) => `started a new hotel ${onSt(d)}`, go: (s, x, d, slot, t) => !!build(s, 'you', d, slot, t, freeName(s)) },
  office: { ceo: true, j: 'build', n: (s, x, c) => `Open an office in ${CITY[c].n} for ${usd(officeFee(s, c))}`, size: (s, x, c) => officeFee(s, c), ok: (s, x, c) => !!CITY[c] && c < s.towns && !s.cities.includes(c) && !locked(s, c), why: (s, x, c) => `There is little left worth buying where we are, and ${s.hotels.filter(h => cityOf(h) === c && h.o === 'ind').length} hotels there have no company behind them.`, did: (s, x, c) => `opened an office in ${CITY[c].n}`, go: (s, x, c) => openCity(s, c) },
  sell: { j: 'sell', in: 1, n: (s, x, id) => { const h = hotelBy(s, id); return `Sell ${h.name} for ${usd(saleOf(s, h))}`; }, size: (s, x, id) => saleOf(s, hotelBy(s, id)), cash: () => 0, ok: (s, x, id) => { const h = hotelBy(s, id); return !!h && !h.work && mine(s).length > 3; },
    why: (s, x, id) => { const h = hotelBy(s, id), y = yearProfit(s, h) || 0; return y > 0 ? `It earns ${usd(y)} a year, ${percent(y / value(h))} of what it is worth. That money works harder elsewhere.` : `It loses about ${usd(-y)} a year, and I do not see that changing.`; }, did: (s, x, id) => `sold ${hotelBy(s, id).name}`, go: (s, x, id) => { sell(s, hotelBy(s, id)); return true; } },
  work: { j: '', n: (s, x, id, k, a) => { const h = hotelBy(s, id); return `${k === 'amen' ? `Add ${amA(a)} at ${h.name}` : k === 'better' ? `Improve the ${AM[a].n.toLowerCase()} at ${h.name}` : k === 'wing' ? `Build ${a} more rooms at ${h.name}` : `Turn ${h.name} into a ${T[h.t + 1].n.toLowerCase()}`} for ${usd(workCost(s, h, k, a))}`; }, size: (s, x, id, k, a) => workCost(s, hotelBy(s, id), k, a),
    ok: (s, x, id, k, a) => { const h = hotelBy(s, id); return !!h && !h.work && !shut(h) && fits(h, k, a) && !(k === 'amen' && (h.am.includes(a) || h.am.length >= T[h.t].am)) && !(k === 'better' && amUp(h, a) !== 1); },
    why: (s, x, id, k, a) => { const h = hotelBy(s, id), g = k === 'upgrade' ? upgradePlan(s, h).gain : workGain(s, h, k, a); return g > 0 ? `It should bring in about ${usd(g)} a week more, and pay for itself in ${years(workBill(s, h, k, a) / g / 52)}.` : 'It no longer looks worth it. I would leave it.'; },
    did: (s, x, id, k, a) => { const n = hotelBy(s, id).name; return k === 'upgrade' ? `started an upgrade at ${n}` : k === 'wing' ? `started a wing at ${n}` : k === 'better' ? `is improving the ${AM[a].n.toLowerCase()} at ${n}` : `is adding ${amA(a)} at ${n}`; }, go: (s, x, id, k, a) => doWork(s, hotelBy(s, id), k, a) },
  plot: { j: 'lets', n: (s, x, id) => { const b = s.fund.list.find(b => b.id === id); return `Buy a building to rent out for ${usd(plotPrice(s, b))}: ${plotName(b)}`; }, size: (s, x, id) => plotPrice(s, s.fund.list.find(b => b.id === id)), ok: (s, x, id) => { const b = s.fund.list.find(b => b.id === id); return !!b && buyOk(s, plotPrice(s, b)); },
    why: (s, x, id) => { const b = s.fund.list.find(b => b.id === id); return `The rent leaves about ${usd(plotNet(s, b) * 52)} a year after upkeep, ${percent(plotNet(s, b) * 52 / plotPrice(s, b))} of the price.${twins(s, b).length ? ` We have ${twins(s, b).length} of these in ${CITY[Math.floor(b.d / 3)].n} already, so the rents of ${twins(s, b).length > 1 ? 'all of them' : 'both'} go down a little.` : ''}`; }, did: (s, x, id) => `bought a building: ${plotName(s.fund.list.find(b => b.id === id))}`, go: (s, x, id) => buyPlot(s, id) },
  unplot: { j: 'lets', in: 1, n: (s, x, id) => { const b = s.fund.own.find(b => b.id === id); return `Sell a building for ${usd(plotSale(s, b))}: ${plotName(b)}`; }, size: (s, x, id) => plotSale(s, s.fund.own.find(b => b.id === id)), cash: () => 0, ok: (s, x, id) => s.fund.own.some(b => b.id === id), why: () => 'It costs more to keep than the tenants pay.', did: (s, x, id) => `sold a building: ${plotName(s.fund.own.find(b => b.id === id))}`, go: (s, x, id) => sellPlot(s, id) },
  hq: { j: 'lets', n: (s, x, how) => { const n = hqNext(s); return how === 'keep' ? `Buy the building head office rents for ${usd(buyCost(s).price)}` : `Move head office to ${n.n.toLowerCase()} for ${usd(how === 'rent' ? n.dep : n.price)}`; }, size: (s, x, how) => how === 'keep' ? buyCost(s).price : how === 'rent' ? hqNext(s).dep : hqNext(s).price, cash: (s, x, how) => how === 'keep' ? buyCost(s).cash : how === 'rent' ? hqNext(s).dep : hqNext(s).price,
    ok: (s, x, how) => how === 'keep' ? s.hq.lv > 0 && s.hq.how === 'rent' && !s.hq.w : !!hqNext(s) && !hqNext(s).why, why: (s, x, how) => how === 'keep' ? `That ends a rent of ${usd(s.hq.rent)} a week, and the building is ours.` : `It has ${hqNext(s).seats} seats for executives. We have ${seats(s)}.`, did: (s, x, how) => how === 'keep' ? 'bought the building head office is in' : 'found head office a new home', go: (s, x, how) => how === 'keep' ? buyHq(s) : moveHq(s, how) },
  homes: { j: 'mark', in: 1, n: (s, x, id) => { const h = hotelBy(s, id), p = homesPlan(s, h, 1); return `Sell ${p.homes} homes on top of ${h.name} for ${usd(p.price)}`; }, size: (s, x, id) => homesPlan(s, hotelBy(s, id), 1).price, cash: () => 0, ok: (s, x, id) => { const h = hotelBy(s, id); return !!h && !homesWhy(s, h, 1); }, why: (s, x, id) => { const p = homesPlan(s, hotelBy(s, id), 1); return `We lose ${p.rooms} rooms and about ${usd(p.lost * 52)} a year, and the owners pay us ${usd(p.fee)} a year for service.`; }, did: (s, x, id) => `sold homes on top of ${hotelBy(s, id).name}`, go: (s, x, id) => sellHomes(s, hotelBy(s, id), 1) },
  mark: { j: 'mark', n: (s, x, c) => `Restore ${LEGENDS[c].n}: ${MARKSTEP[markAt(s, c).st].n.toLowerCase()}, for ${usd(markCost(s, c, markAt(s, c).st))}`, size: (s, x, c) => markCost(s, c, markAt(s, c).st), ok: (s, x, c) => ['', 'cash'].includes(markWhy(s, c)), why: (s, x, c) => `Once it opens, about ${Math.round(MARKPULL * 100)}% more guests come to our ${markHotels(s, c)} hotels in ${CITY[c].n}, and visitors buy tickets.`, did: (s, x, c) => `sent builders to ${LEGENDS[c].n}`, go: (s, x, c) => markStart(s, c) },
  door: { j: 'mark', n: (s, x, id) => { const h = hotelBy(s, id), p = doorOf(s, h); return `Buy the ${p.kind} next to ${h.name} for ${usd(p.ask)}`; }, size: (s, x, id) => doorOf(s, hotelBy(s, id)).ask, ok: (s, x, id) => { const h = hotelBy(s, id); return !!h && !!doorOf(s, h) && !doorWait(s, h) && buyOk(s, doorOf(s, h).ask); }, why: (s, x, id) => `${hotelBy(s, id).name} is full most nights and has no land left to grow on.`, did: (s, x, id) => `bought out a neighbor of ${hotelBy(s, id).name}`, go: (s, x, id) => !!buyDoor(s, hotelBy(s, id), 1).ok },
  // investments
  firm: { j: 'firms', n: (s, x, k) => `Buy ${OUTFIT[k].n} for ${usd(firmPrice(s, k))}`, size: (s, x, k) => firmPrice(s, k), ok: (s, x, k) => !firmOf(s, k) && buyOk(s, firmPrice(s, k)), why: (s, x, k) => `It earns about ${usd(firmEarn(s, k) * 52)} a year and saves or brings our hotels about ${usd(Math.max(0, firmHelps(s, k)) * 52)} on top.`, did: (s, x, k) => `bought ${OUTFIT[k].n}`, go: (s, x, k) => buyFirm(s, k) },
  rival: { ceo: true, j: 'rivals', n: (s, x, o) => `Buy out ${CO[o]} for ${usd(takePlan(s, o, takeAt(s, o)).price)}`, size: (s, x, o) => { const p = takePlan(s, o, takeAt(s, o)); return p.total + p.debt; }, cash: (s, x, o) => takePlan(s, o, takeAt(s, o)).cash, ok: (s, x, o) => !s.co[o].gone && !s.co[o].cool && mine(s, o).length > 0 && buyOk(s, takePlan(s, o, takeAt(s, o)).price),
    why: (s, x, o) => { const p = takePlan(s, o, takeAt(s, o)), hs = mine(s, o); return `We get ${hs.length} hotel${hs.length === 1 ? '' : 's'} that earn${hs.length === 1 ? 's' : ''} about ${usd(hs.reduce((a, h) => a + noi(h), 0))} a year, and take on ${usd(p.debt)} of debt. It takes ${usd(p.cash)} of our cash.`; }, did: (s, x, o) => `bought out ${CO[o]}`, go: (s, x, o) => !!takeover(s, o, takeAt(s, o)).ok },
  rest: { ceo: true, j: 'rivals', n: (s, x, y) => `Buy the rest of ${nameOf(y)} for ${usd(restCost(s, y))}`, size: (s, x, y) => restCost(s, y), cash: (s, x, y) => restCash(s, y), ok: (s, x, y) => ['', 'cash'].includes(mergeWhy(s, y)), why: (s, x, y) => `We run it already. With the last ${percent(1 - stakeOf(s, y))} of the shares it is all ours.`, did: (s, x, y) => `bought the rest of ${nameOf(y)}`, go: (s, x, y) => !!buyRest(s, y) },
  debt: { j: 'debts', n: (s, x, o) => `Buy ${usd(debtLot(s, o))} of ${CO[o]}'s debt for ${usd(debtCost(s, o))}`, size: (s, x, o) => debtCost(s, o), ok: (s, x, o) => rivBondOk(s, o) && debtLot(s, o) >= DEBTMIN && buyOk(s, debtCost(s, o)), why: (s, x, o) => `It pays ${percent(RIVB.r / rivOf(s, o).px)} a year at this price, and their hotels stand behind it.`, did: (s, x, o) => `bought some of ${CO[o]}'s debt`, go: (s, x, o) => buyDebt(s, o, debtLot(s, o)) },
  swap: { j: 'debts', n: (s, x, o, id) => { const h = s.hotels.find(h => h.id === id); return `Take ${h.name} for the debt ${CO[o]} cannot pay`; }, size: (s, x, o, id) => value(s.hotels.find(h => h.id === id)), cash: (s, x, o, id) => swapPlan(s, o, s.hotels.find(h => h.id === id)).cash, ok: (s, x, o, id) => { const h = s.hotels.find(h => h.id === id); return !!h && ['', 'cash'].includes(swapWhy(s, o, h)); }, why: (s, x, o, id) => { const p = swapPlan(s, o, s.hotels.find(h => h.id === id)); return `It is worth ${usd(p.v)}, and we would add ${usd(p.cash)} in cash.`; }, did: (s, x, o, id) => `took ${s.hotels.find(h => h.id === id).name} from ${CO[o]} for its debt`, go: (s, x, o, id) => !!swapDebt(s, o, id) },
  // destinations
  dest: { j: 'plan', n: (s, x, k, o) => { const at = destAt(s, k), i = at ? at.st : 0; return `${i ? 'Carry on with' : 'Start'} ${DEST[k].n}: ${DEST[k].stages[i].o[o].n.toLowerCase()}, for ${usd(destCost(k, i, o))}`; }, size: (s, x, k, o) => destCost(k, destAt(s, k) ? destAt(s, k).st : 0, o), ok: (s, x, k, o) => ['', 'cash'].includes(destWhy(s, k, o)), why: (s, x, k, o) => { const at = destAt(s, k), i = at ? at.st : 0, pick = [...(at ? at.pick.slice(0, i) : []), o]; return `${DEST[k].stages[i].o[o].d} Once it is open I expect about ${usd(destYear(s, k, pick))} a year.`; }, did: (s, x, k) => `put the builders to work at ${DEST[k].n}`, go: (s, x, k, o) => destStart_(s, k, o) },
  mend: { j: 'dest', n: (s, x, k) => `Repair ${DEST[k].n} for ${usd(destAt(s, k).fix)}`, size: (s, x, k) => destAt(s, k).fix, ok: (s, x, k) => !!destAt(s, k) && destAt(s, k).fix > 0, why: (s, x, k) => `It earns nothing until this is done, and about ${usd(destYear(s, k, destAt(s, k).pick) / 52)} a week after.`, did: (s, x, k) => `sent a repair crew to ${DEST[k].n}`, go: (s, x, k) => destMend(s, k) },
  undest: { j: 'close', in: 1, n: (s, x, k) => `Sell ${DEST[k].n} for ${usd(destHeld(s, k))}`, size: (s, x, k) => destHeld(s, k), cash: () => 0, ok: (s, x, k) => !!destAt(s, k), why: (s, x, k) => s.co.you.cash < 0 || ltv(s) > .7 ? 'The company needs the money more than it needs this.' : `It earns about ${usd(destYear(s, k, destAt(s, k).pick))} a year, and a buyer will pay well for that.`, did: (s, x, k) => `sold ${DEST[k].n}`, go: (s, x, k) => destSell(s, k) } };
const takeAt = (s, o) => boardRange(s, o)[1] / 100, debtLot = (s, o) => Math.floor(Math.min(rivLeft(s, o), Math.max(0, loose(s)) * .06) / 1e4) * 1e4, debtCost = (s, o) => Math.round(debtLot(s, o) * rivOf(s, o).px * (1 + RIVB.fee));
const moveKey = (k, a) => [k, ...a].join(), jobOf = (x, k) => DECIDE[k].j || (x.r === 'cre' ? 'grow' : x.r === 'cto' ? 'amen' : 'care');
const sizeOf = (s, x, k, a) => DECIDE[k].size(s, x, ...a), cashOf = (s, x, k, a) => (DECIDE[k].cash || DECIDE[k].size)(s, x, ...a), okOf = (s, x, k, a) => { try { return !!DECIDE[k].ok(s, x, ...a); } catch (e) { return false; } }; // a save from anywhere can name a hotel that never was
// ---------- your desk ----------
// one thing at a time from each of them. What you turned down stays turned down for a year, and they leave that kind of thing alone for two months
function file(s, x, k, a) { const q = s.hq; if (q.asks[x.r] || q.nope[k] > s.week || q.nope[moveKey(k, a)] > s.week || !okOf(s, x, k, a)) return false; q.asks[x.r] = { k, a, w: s.week }; say(s, `${x.name}, your ${EXEC[x.r].s}, needs a yes from you: ${DECIDE[k].n(s, x, ...a).replace(/^./, c => c.toLowerCase())}.`, 'deal'); return true; }
// they do it, or they bring it to you. A thing under the line that the year cannot pay for any more waits for the next one
function bring(s, x, k, ...a) {
  if (!okOf(s, x, k, a)) return false; const size = sizeOf(s, x, k, a), c = cashOf(s, x, k, a); if (c > spare(s)) return false;
  if (DECIDE[k].ceo || size > soloMax(s, x)) return file(s, x, k, a) && 'asked'; if (c > execLeft(s, x)) return false;
  const t = DECIDE[k].did(s, x, ...a); if (!DECIDE[k].go(s, x, ...a)) return false; if (c > 0) spend(s, x, c); note_(s, x, t, DECIDE[k].in ? 0 : size); if (s.hq.asks[x.r] && !okOf(s, x, s.hq.asks[x.r].k, s.hq.asks[x.r].a)) delete s.hq.asks[x.r]; return true;
}
const askOf = (s, r) => { const x = s.hq.exec[r], q = x && s.hq.asks[r]; return q && okOf(s, x, q.k, q.a) && (DECIDE[q.k].ceo || sizeOf(s, x, q.k, q.a) > soloMax(s, x)) ? { /* under the line it is theirs again, and they get to it by themselves */ r, x, k: q.k, w: q.w, n: DECIDE[q.k].n(s, x, ...q.a), why: DECIDE[q.k].why(s, x, ...q.a), size: sizeOf(s, x, q.k, q.a), cash: cashOf(s, x, q.k, q.a), in: !!DECIDE[q.k].in, wk: DECIDE[q.k].wk ? DECIDE[q.k].wk(s, x, ...q.a) : 0 } : null; };
const asksNow = s => s.hq ? Object.keys(EXEC).map(r => askOf(s, r)).filter(Boolean) : [];
// what you say yes to yourself does not use up their year
function sayYes(s, r) {
  const x = s.hq.exec[r], q = x && s.hq.asks[r]; if (!q || !okOf(s, x, q.k, q.a)) { delete s.hq.asks[r]; return false; } const c = cashOf(s, x, q.k, q.a); if (c > Math.max(0, s.co.you.cash)) return false;
  const t = DECIDE[q.k].did(s, x, ...q.a); if (!DECIDE[q.k].go(s, x, ...q.a)) return false; delete s.hq.asks[r]; x.log.unshift({ w: s.week, t, c: DECIDE[q.k].in ? 0 : Math.round(c) }); if (x.log.length > 6) x.log.pop(); s.hq.did++; return true;
}
function sayNo(s, r) { const q = s.hq.asks[r]; if (!q) return false; s.hq.nope[q.k] = s.week + NOKIND; s.hq.nope[moveKey(q.k, q.a)] = s.week + NOFOR; delete s.hq.asks[r]; return true; }
function asksWeek(s) {
  const q = s.hq; for (const k in q.nope) if (q.nope[k] <= s.week) delete q.nope[k];
  for (const r in q.asks) { const x = q.exec[r], a = q.asks[r]; if (!x || !x.on[jobOf(x, a.k)] || s.week - a.w >= ASKFOR || !okOf(s, x, a.k, a.a) || !DECIDE[a.k].ceo && sizeOf(s, x, a.k, a.a) <= soloMax(s, x)) delete q.asks[r]; }
}
// ---------- property ----------
const siteBusy = s => mine(s).filter(h => h.work && h.work.k !== 'refresh').length >= sitesMost(s); // never most of the company at once
RUN.cre = RUN.cio = RUN.cdo = () => { };
DO.cre = {
  buy(s, x) {
    const g = hunger(s); if (s.week % (g ? 4 : 13) !== 1 || !calm_(s) || !(idle(s) > 0) || s.hq.asks.cre) return; const rate = BUYBACK(s, g), most = 1 + Math.round(g * 3); let n = 0;
    const list = buyable(s, g).map(h => ({ h, p: dealAt(s, x, h) })).filter(o => o.p.cash <= idle(s) * .4).sort((a, b) => noi(b.h) / b.p.price - noi(a.h) / a.p.price).slice(0, 3 * most);
    for (const { h } of list) { if (!h.seen && may(s, x, inspectCost(h))) { const c = inspectCost(h); if (inspect(s, h)) spend(s, x, c); } const p = dealAt(s, x, h), y = buyerForecast(s, h) || 0, fix = h.cond < 60 ? workCost(s, { ...h, o: 'you' }, 'refresh') : 0; if (p.cash <= idle(s) * .4 && y / (p.price + fix) >= rate && !cityFull(s, cityOf(h), [h])) { const did = bring(s, x, 'buy', h.id); if (did === 'asked' || did && ++n >= most) return; } }
  },
  build(s, x) {
    const g = hunger(s); if (s.week % (g ? 4 : 13) !== (g ? 3 : 5) || !calm_(s) || s.hq.asks.cre) return; const hs = mine(s), cash = idle(s), c = s.cities[(g ? s.week >> 2 : s.week / 26 | 0) % s.cities.length];
    const next = nextCity(s); if (next !== undefined && hs.length >= s.cities.length * CITYNEED(g) && officeFee(s, next) <= cash * .3 && bring(s, x, 'office', next)) return;
    if (!g && s.week % 26 !== 5 || siteBusy(s) || cityFull(s, c, [], 60)) return; const lots = [0, 1, 2].flatMap(i => [0, 1, 2, 3, 4].map(slot => ({ d: c * 3 + i, slot }))).filter(o => !lotTaken(s, o.d, o.slot)).map(o => ({ ...o, t: landOf(o.d, o.slot).t })).filter(o => buildCost(s, o.t, o.d, o.slot) <= cash * .4).slice(0, 4);
    const best = lots.map(o => ({ ...o, f: lotForecast(s, o.d, o.slot, o.t) })).filter(o => o.f.payback && o.f.payback < LOTBACK(g)).sort((a, b) => a.f.payback - b.f.payback)[0]; if (best) bring(s, x, 'build', best.d, best.slot, best.t);
  },
  sell(s, x) {
    if (s.week % 13 !== 9 || mine(s).length < 5) return; const tight = s.co.you.cash < 0 || ltv(s) > .7, a = mine(s).filter(h => !h.work && !h.redo && !h.trustLease).map(h => ({ h, y: capRate(s, h) || 0 })).sort((a, b) => a.y - b.y)[0];
    if (a && (tight || a.y < .025 && s.econ.k !== 3 && a.h.cond > 55)) bring(s, x, 'sell', a.h.id);
  },
  grow(s, x) {
    const g = hunger(s); if (!g && s.week % 4 || !calm_(s)) return; const n = Math.min(Math.max(1, mine(s).length), looksAt(g));
    for (let i = 0; i < n; i++) { const h = turnOf(s, g ? s.week * n + i : s.week >> 2); if (!canWork(h) || h.cond < 55 || siteBusy(s)) continue; const b = growJobs(s, h, idle(s) * .4, g)[0]; if (b && b.y >= GROWBACK(g) && bring(s, x, 'work', h.id, b.k, b.a) === 'asked') return; }
  },
  lets(s, x) {
    const f = s.fund, q = s.hq, e = econ(s), good = (used, all) => used < all * .6 || e < .95 ? 0 : used === all && e > 1.03 ? 2 : 1, shabby = f.own.filter(b => b.c < 72).sort((a, b) => a.c - b.c)[0]; if (s.week % 4 !== 2) return;
    for (const b of f.own) { const a = askFor(s, b); if (a !== b.ask && setPlotAsk(s, b.id, a)) note_(s, x, `${a > b.ask ? 'raised' : 'changed'} the rents at ${plotName(b)}`); }
    if (q.how === 'own' && q.floors.length) { const a = good(q.floors.filter(Boolean).length, q.floors.length); if (a !== q.ask && setAsk(s, a)) note_(s, x, 'changed the rent for the empty floors at head office'); }
    if (shabby && s.co.you.cash > 0) bring(s, x, 'fixlet', shabby.id);
    const old = f.own.filter(b => s.week - b.w > 52), poor = old.find(b => plotNet(s, b) < 0 && e > .97); if ((poor || s.co.you.cash < 0) && old.length) { bring(s, x, 'unplot', (poor || old[0]).id); return; }
    if (!calm_(s) || s.hq.asks.cre) return; const cash = idle(s), n = hqNext(s); if (n && !n.why && n.price <= cash * .2) { bring(s, x, 'hq', 'own'); return; } if (q.how === 'rent' && q.lv && !q.w && buyCost(s).cash <= cash * .15) { bring(s, x, 'hq', 'keep'); return; }
    const held = f.own.reduce((a, b) => a + plotVal(s, b), 0), b = f.list.filter(b => plotPrice(s, b) <= cash * .25 && b.x <= 1.04 && b.c >= SHABBY && plotAdds(s, b) * 52 / plotPrice(s, b) >= .045 && !q.nope['plot,' + b.id]).sort((a, b) => plotAdds(s, b) / plotPrice(s, b) - plotAdds(s, a) / plotPrice(s, a))[0]; if (b && cash > port(s) * .08 && held + plotPrice(s, b) <= worth(s) * (cash > port(s) * .3 ? .25 : .1)) bring(s, x, 'plot', b.id); // a hotel earns more, so this is for money no hotel wants. The more of it there is, the more goes here
  },
  mark(s, x) {
    if (s.week % 4 !== 3 || !calm_(s) || s.hq.asks.cre) return; const cash = idle(s), h = turnOf(s, s.week >> 2);
    for (const c of s.cities) if (!markWhy(s, c) && markCost(s, c, markAt(s, c).st) <= cash * .3) { const all = MARKSTEP.reduce((a, m, i) => a + (i < markAt(s, c).st ? 0 : markCost(s, c, i)), 0), y = mine(s).filter(h => cityOf(h) === c).reduce((a, h) => a + (h.rev || 0), 0) * 52 * .05 + markTix(s, c) * 52; if (y > all * .12 && bring(s, x, 'mark', c)) return; }
    if (!h || shut(h)) return; if (!homesWhy(s, h, 1)) { const p = homesPlan(s, h, 1); if (p.price > p.lost * 52 * 18 && bring(s, x, 'homes', h.id)) return; }
    if (h.occ > .88 && h.t > 1 && !fits(h, 'wing', 20) && !h.work) { const p = doorOf(s, h); if (p && !doorWait(s, h) && p.ask <= cash * .1) bring(s, x, 'door', h.id); }
  } };
// ---------- investments ----------
const HOLDMOST = .08, ONEMOST = .035, DEBTMIN = 2e4; // DEBTMIN: the smallest lot of a rival's debt worth the paperwork
const roomiest = s => [...s.cities].sort((a, b) => roomsOf(mine(s).filter(h => cityOf(h) === b)) - roomsOf(mine(s).filter(h => cityOf(h) === a)))[0]; // where the coaches would help most
const firmHelps = (s, k) => firmGain(s, k, k === 'tours' ? roomiest(s) : undefined), firmBrings = (s, k) => firmEarn(s, k) + firmHelps(s, k); // a week
DO.cio = {
  shares(s, x) {
    if (s.week % 4 !== 1) return; const f = s.fund, at = y => { const [lo, hi] = yearRange(s, y); return hi > lo ? (priceOf(s, y) - lo) / (hi - lo) : .5; };
    for (const y of Object.keys(f.port)) if (STOCK[y] && !runs_(s, y) && f.port[y].n * priceOf(s, y) > f.port[y].cost * 1.6 && at(y) > .9) { const v = f.port[y].n * priceOf(s, y), p = v - f.port[y].cost; if (v > soloMax(s, x) || !fundTrade(s, y, -v - 1)) continue; note_(s, x, `sold our shares in ${STOCK[y].n}, ${usd(p)} up`); return; }
    const c = loose(s), have = fundStock(s), most = worth(s) * HOLDMOST; if (!calm_(s) || c < investFloor(s) || have > most) return;
    const y = Object.keys(STOCK).filter(y => !s.raid.own[y] && STOCK[y].v < .045 && STOCK[y].g + STOCK[y].d > .065 && (!marketStock(y) || stakeOf(s, y) < ONEMOST) && (f.port[y] ? f.port[y].n * priceOf(s, y) : 0) < most / 3).sort((a, b) => at(a) - at(b))[0]; if (!y) return;
    const d = Math.floor(Math.min(c * .1, most - have, most / 3, soloMax(s, x), execLeft(s, x), marketStock(y) ? capOf(s, y) * (ONEMOST + .005 - stakeOf(s, y)) : Infinity) / 1e4) * 1e4; if (d >= 1e4 && may(s, x, d) && fundTrade(s, y, d)) { spend(s, x, d); note_(s, x, `bought shares in ${STOCK[y].n}`, d); }
  },
  debts(s, x) {
    if (s.week % 4 !== 3 || !s.bond) return; for (const o of Object.keys(s.bond.held)) { if (s.co[o].gone) continue; const r = rivOf(s, o); if (r.def) { const h = mine(s, o).filter(h => !swapWhy(s, o, h)).sort((a, b) => noi(b) / value(b) - noi(a) / value(a))[0]; if (h && bring(s, x, 'swap', o, h.id)) return; } else if (rivGrade(s, o) > 4 && s.bond.held[o].f * r.px <= soloMax(s, x) && sellDebt(s, o)) { note_(s, x, `sold the ${CO[o]} debt before it got worse`); return; } }
    if (!calm_(s) || loose(s) < investFloor(s) || s.hq.asks.cio) return; const o = foes(s).filter(o => rivBondOk(s, o) && rivGrade(s, o) <= 3 && debtLot(s, o) >= DEBTMIN && rivOf(s, o).px <= 1).sort((a, b) => rivOf(s, a).px - rivOf(s, b).px)[0]; if (o) bring(s, x, 'debt', o);
  },
  // one company at a time: a quarter to look at how one you own is run, a quarter to look at one you do not
  firms(s, x) {
    const g = hunger(s), due = s.week % 13 === 7; if (!due && !(g && s.week % 4 === 3)) return; const c = idle(s), q = s.week / 13 | 0, own = firmsOwned(s), k = own[(q >> 1) % Math.max(1, own.length)];
    if (due && q % 2 && k) {
      const f = firmOf(s, k), is = firmHeld(s, k) ? [] : OUTFIT[k].pol.map((p, i) => i).filter(i => i !== f.pol && !OUTFIT[k].pol[i].risk && (k !== 'tours' || i === roomiest(s))), at = i => firmEarn(s, k, i) + firmGain(s, k, i), b = is.map(i => [i, at(i)]).sort((a, b) => b[1] - a[1])[0];
      if (b && b[1] > at(f.pol) + 200 && setFirm(s, k, 'pol', b[0])) note_(s, x, `changed what ${OUTFIT[k].n} puts first`); const keep = f.size < BIGGEST && c > 0 ? 1 : 0; if (f.keep !== keep) setFirm(s, k, 'keep', keep); return;
    }
    if (!calm_(s) || s.hq.asks.cio) return; const free = Object.keys(OUTFIT).filter(k => !firmOf(s, k) && firmPrice(s, k) <= c * .35), n = free[(due ? q >> 1 : s.week >> 2) % Math.max(1, free.length)]; if (n && firmBrings(s, n) * 52 > firmPrice(s, n) * (.1 - .03 * g)) bring(s, x, 'firm', n);
  },
  rivals(s, x) {
    if (!calm_(s) || s.hq.asks.cio) return; const bid = s.rivalDeals && s.rivalDeals.pending; if (bid && rivalPending(s, bid.target) && file(s, x, 'rival', [bid.target])) return; const g = hunger(s); if (s.week % 13 !== 11 && !(g && s.week % 4 === 2)) return; const c = idle(s);
    for (const y in RSYM) if (runs_(s, y) && !mergeWhy(s, y) && restCash(s, y) < c * .6 && bring(s, x, 'rest', y)) return; if (!(s.house && s.house.on)) return;
    const o = foes(s).filter(o => !s.co[o].gone && !s.co[o].cool && mine(s, o).length).map(o => { const p = takePlan(s, o, takeAt(s, o)); return { o, p, y: mine(s, o).reduce((a, h) => a + noi(h), 0) / Math.max(1, p.total + p.debt) }; }).filter(q => q.p.cash < c * .6 && q.y > .07 - .02 * g).sort((a, b) => b.y - a.y)[0]; if (o) bring(s, x, 'rival', o.o);
  } };
// why the investment chief is not buying, in numbers a player can act on (#724). k: 'off' no jobs, 'crisis', 'cash' too little is spare, 'limit' their year is used up, '' looking. short: what is missing. free: what they may invest today
function cioWaits(s) {
  const x = s.hq && s.hq.exec.cio; if (!x) return null; const free = loose(s), keep = Math.max(KEEP[s.hq.keep], port(s) * LOOSE), due = taxEstimate(s) + dueSoon(s), need = investFloor(s), o = { free: Math.max(0, free), keep, due, need, short: 0 };
  return !jobsOn(x) ? { ...o, k: 'off' } : !calm_(s) ? { ...o, k: 'crisis' } : free < need ? { ...o, k: 'cash', short: need - free } : execLeft(s, x) < 1e4 ? { ...o, k: 'limit' } : { ...o, k: '' };
}
// ---------- destinations ----------
DO.cdo = {
  plan(s, x) {
    if (s.week % 4 !== 2 || !s.dest.on || !calm_(s) || s.hq.asks.cdo) return; const c = idle(s), at = destSites(s).find(k => !destAt(s, k).w), k = at || DESTKEYS.filter(k => !destAt(s, k) && ['', 'cash'].includes(destWhy(s, k)) && DEST[k].cost * 1.15 <= c * 1.5 && destFit(s, k) > DESTFIT[0] + DESTFIT[1] * .5).sort((a, b) => destYear(s, b, []) / DEST[b].cost - destYear(s, a, []) / DEST[a].cost)[0]; if (!k) return;
    const v = destView(s, k), o = v.stages[v.st].o.map((o, j) => [o.year - o.cost * .13, j]).sort((a, b) => b[0] - a[0])[0][1]; if (v.stages[v.st].o[o].cost <= c * .6) bring(s, x, 'dest', k, o);
  },
  dest: (s, x) => destFix(s, x),
  close(s, x) { if (s.week % 13 !== 4) return; const tight = s.co.you.cash < 0 || ltv(s) > .7, k = DESTKEYS.find(k => destOpen(s, k) && !destShut(destAt(s, k)) && (tight || destFit(s, k) < DESTFIT[0] + .06)); if (k) bring(s, x, 'undest', k); } };
// repairs. The operating officer still covers them while the destinations seat is empty
const destFix = (s, x) => { for (const k of DESTKEYS) { const q = destAt(s, k), c = q && q.fix; if (c && may(s, x, c, 'mend', k) && destMend(s, k)) { spend(s, x, c); note_(s, x, `sent a repair crew to ${DEST[k].n}`, c); } } };
// ---------- older and imported saves ----------
function chiefsStart(s) {
  const q = s.hq, obj = o => o && typeof o === 'object' && !Array.isArray(o) ? o : {}, arg = v => typeof v === 'string' && /^[A-Za-z' .-]{1,40}$/.test(v) || Number.isSafeInteger(v);
  if (!BIGS.includes(q.big)) q.big = BIGDEF; q.bigAuto = q.bigAuto === true; q.die3 = { seed: Number.isInteger(obj(q.die3).seed) ? q.die3.seed : s.seed ^ 0x51c9e3 };
  q.nope = Object.fromEntries(Object.entries(obj(q.nope)).filter(([k, w]) => Object.hasOwn(DECIDE, k.split(',')[0]) && Number.isInteger(w) && w > s.week && w <= s.week + NOFOR));
  q.asks = Object.fromEntries(Object.entries(obj(q.asks)).filter(([r, a]) => Object.hasOwn(EXEC, r) && q.exec[r] && a && Object.hasOwn(DECIDE, String(a.k)) && Array.isArray(a.a) && a.a.every(v => v === null || arg(v)) && Number.isInteger(a.w) && a.w <= s.week).map(([r, a]) => [r, { k: a.k, a: a.a.map(v => v === null ? undefined : v), w: a.w }]));
}
// ---------- who is worth having yet (#860) ----------
// What a role would take off your hands today, in one line, or '' while you have no such problem. The office brings a role up when it has a line here. Nobody is hired, paid or kept away by it
const WANT = {
  coo: s => { const hs = mine(s), worn = hs.filter(h => !h.work && h.cond < 50).length, bare = hs.filter(h => !h.gm).length; return worn > 1 ? `${worn} hotels are wearing out.` : bare > 1 ? `${bare} hotels have no manager.` : ''; },
  cfo: s => ltv(s) > .45 ? `You owe ${Math.round(ltv(s) * 100)}% of what your hotels are worth.` : s.notes.length ? `You still owe sellers ${usd(s.notes.reduce((a, n) => a + n.amt, 0))}.` : '',
  cmo: s => { const hs = mine(s).filter(h => !shut(h)), rooms = roomsOf(hs), bare = rooms ? 1 - hs.reduce((a, h) => a + h.occ * h.rooms, 0) / rooms : 0, n = s.bids.filter(b => bidOk(s, b)).length; return n > 1 ? `${n} companies wait for an answer about rooms.` : bare > .35 ? `${Math.round(bare * 100)}% of your rooms stood empty last week.` : ''; },
  cto: s => { const n = mine(s).filter(h => T[h.t].am - h.am.length > 1).length; return n > 1 ? `${n} hotels have space for more amenities.` : ''; },
  chro: s => { const hs = mine(s), low = hs.reduce((a, h) => a + leads(h).filter(p => p.mood < 45).length + (h.gm && h.gm.mood < 45 ? 1 : 0), 0), bare = hs.reduce((a, h) => a + Object.keys(POST).filter(r => !leadOf(h, r)).length, 0); return low ? `${low} of your people ${low > 1 ? 'are' : 'is'} unhappy.` : bare > 5 ? `${bare} team posts are empty.` : ''; },
  cre: s => mine(s).length > 5 && idle(s) > 2e6 ? `${usd(idle(s))} is free to buy or build with.` : '',
  cio: s => mine(s).length > 9 && loose(s) > investFloor(s) * 4 ? `${usd(loose(s))} earns nothing in the account.` : '',
  cdo: s => { const n = DESTKEYS.filter(k => destAt(s, k)).length; return n ? `You have ${n} destination${n > 1 ? 's' : ''} to plan and repair.` : ''; } };
const execWant = (s, r) => WANT[r] ? WANT[r](s) : '';
