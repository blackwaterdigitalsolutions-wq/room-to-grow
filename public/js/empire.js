// Room to Grow: the late game. Past $10M the problems change: strikes, lenders, funds, storms, and what it is all for.
// Rules only, no page access. The rule: a problem costs money or forces a choice, and never stops a big company growing.
// Each call looks for the way you built your company: debt, one city, a public listing, a flag on every corner.
// s.emp = { on: week it began, next: week of the next call, aim, got: { step: 1 }, seen: { call: week }, rate: dearer loans until this week, up: by how much,
//   own: [{ c: city or -1 for all, x: guests, until }], dem: the same for a whole city, pol: 'one' or 'many', due: [{ w: week }], n }
const EMP0 = () => ({ on: 0, next: 0, aim: null, got: {}, seen: {}, rate: 0, own: [], dem: [], pol: null, due: [], n: 0 });
const AIM = {
  big: { n: 'The biggest', d: 'Hotels on every street that matters.', s: [['Own 25 hotels', s => mine(s).length / 25], ['Own a third of the rooms in three cities', s => towns(s).map(c => share(s, c)).sort((a, b) => b - a)[2] * 3], ['Be worth $200M', s => stake(s) / 2e8]] },
  best: { n: 'The best', d: 'Fewer hotels, and nothing owed to anyone.', s: [['Average a reputation of 92 over five hotels or more', s => mine(s).length < 5 ? mine(s).length / 5 * .9 : avgRep(s) / 92], ['Own three grand hotels with a reputation of 95', s => mine(s).filter(h => h.t === 3 && h.rep >= 95).length / 3], ['Owe the bank nothing, with $50M of hotels', s => s.co.you.debt < 1 ? port(s) / 5e7 : Math.min(.9, port(s) / 5e7 * .9)]] },
  name: { n: 'The best known', d: 'Your name over other people\'s doors.', s: [['Have 15 hotels fly your flag', s => flags(s).length / 15], ['Build a brand strength of 80', s => s.brand ? s.brand.str / 80 : 0], ['Reach a fame of 70', s => s.me.fame / 70]] } };
const avgRep = s => { const m = mine(s); return m.length ? m.reduce((a, h) => a + h.rep, 0) / m.length : 0; };
const aimSteps = s => { const e = s.emp; return e.aim ? AIM[e.aim].s.map(([t, f], i) => ({ t, p: e.got[e.aim + i] ? 1 : clamp(f(s), 0, 1) })) : []; };
const aimDone = s => !!s.emp.aim && aimSteps(s).every(x => x.p >= 1), aimPart = s => { const a = aimSteps(s); return a.length ? a.reduce((n, x) => n + x.p, 0) / a.length : 0; };
function setAim(s, k) { if (!AIM[k] || !s.emp.on) return false; s.emp.aim = k; return true; }
// ---------- what past calls still do ----------
const lasting = (a, s, c) => a.reduce((x, f) => f.until > s.week && (f.c < 0 || f.c === c) ? x * f.x : x, 1);
const empOwn = (s, h) => s.emp ? lasting(s.emp.own, s, cityOf(h)) : 1, empDem = (s, d) => s.emp ? lasting(s.emp.dem, s, Math.floor(d / 3)) : 1;
const empRate = s => s.emp && s.emp.rate > s.week ? s.emp.up || .005 : 0, empStaff = s => s.emp && s.emp.pol === 'one' ? .96 : 1, empRep = s => s.emp && s.emp.pol === 'many' ? 3 : 0;
const last = (s, k, c, x, w) => { s.emp[k].push({ c, x, until: s.week + w }); };
// ---------- which call comes next ----------
const homeCity = s => towns(s).reduce((a, c) => cityVal(s, c) > cityVal(s, a) ? c : a, 0), leaning = s => cityVal(s, homeCity(s)) / Math.max(1, port(s));
const roomsIn = (s, c) => roomsOf(inCity(s, c).filter(h => h.o === 'you')), allRooms = s => roomsOf(mine(s));
const topExec = s => execs(s).sort((a, b) => b.k - a.k)[0], livingFoes = s => foes(s).filter(o => rivalHostile(s, o) && mine(s, o).length);
const trio = s => s.hotels.filter(h => h.o === 'ind' && !h.work && !h.flag && !h.cool && s.cities.includes(cityOf(h))).sort((a, b) => value(a) - value(b)).slice(0, 3);
const trioPlan = (s, hs) => { const price = Math.round(hs.reduce((a, h) => a + value(h), 0) * .95), loan = Math.min(Math.round(price * .5), room(s, hs)); return { price, loan, cash: price - loan }; };
const exitPrice = s => Math.max(0, Math.round(firm(s) * 1.15)), fundCash = s => Math.round(Math.max(2e6, port(s) * .02));
const bigEventCost = (s, base, fraction) => s.week < 260 ? base : Math.max(base, Math.round(Math.max(0, operatingNet(s)) * fraction / 1000) * 1000);
function shareholderSale(s, target) {
  if (!(target > 0)) return [];
  const hs = mine(s).filter(h => !h.work).sort((a,b) => capRate(s,a) - capRate(s,b)), out = []; let total = 0;
  for (const h of hs.slice(0, Math.max(0, mine(s).length - 3))) { out.push(h); total += saleOf(s, h); if (total >= target) return out; }
  return [];
}
const worst = s => [...mine(s)].filter(h => !h.work).sort((a, b) => capRate(s, a) - capRate(s, b))[0];
// a paid choice is only offered if it leaves enough cash to run on for a while
const spareFor = (s, x) => s.co.you.cash >= x + Math.max(25e4, port(s) * .01);
// a choice with a third part, [title, text, button], is asked twice
// w: how likely this call is now, 0 for never. every: weeks before it can come back
// Walt is the first call when eligible, not part of the weighted draw.
const poachQuote = (s, e) => e && !tied(s, e) && e.pay < execPay(e.k, s) * POACHTOP ? Math.max(e.pay, Math.min(Math.floor(execPay(e.k, s) * POACHTOP / 50) * 50, Math.round(e.pay * matchPay(e) / 50) * 50)) : 0;
const CALL = [
  { t: 'What is it all for?', w: s => s.emp.aim || s.mode === 'tycoon' ? 0 : 1, every: 26, p: () => 'walt', b: () => '"You won the bet. Your cousin is sulking. So tell me, kid, what is it all for? You do not have to be the biggest. You do have to know."',
    c: () => Object.keys(AIM).map(k => [`${AIM[k].n}. ${AIM[k].d}`, s => { setAim(s, k); say(s, `You told Walt you want to be ${AIM[k].n.replace('The', 'the')}. Find it at city hall.`, 'good'); }]) },
  { t: 'The bank wants some back', w: s => s.co.you.debt > 2e6 && !s.hold ? ltv(s) * 8 : 0, every: 52, p: () => 'bank', b: s => `"Head office is nervous about hotels. You owe us ${usd(s.co.you.debt)}. I would like some of it home before the winter."`,
    c: s => { const x = Math.round(s.co.you.debt * .08), up = ltv(s) > .4 ? .015 : .005; return [...spareFor(s, x) ? [[`Pay back ${usd(x)} now`, s => { s.co.you.cash -= x; s.co.you.debt -= x; }]] : [], [`Keep the loan, and pay ${up > .01 ? 'a point and a half' : 'half a point'} more for a year`, s => { s.emp.rate = s.week + 52; s.emp.up = up; }]]; } },
  { t: 'The staff want a deal', w: s => .6 + leaning(s) * 2.5, x: s => ({ c: homeCity(s) }), every: 104, p: () => ({ name: 'Amara Bell', face: 58, bg: '#8c4a3f' }), b: (s, x) => `"I speak for everyone who makes a bed in ${CITY[x.c].n}. You did well this year. We would like to do well too."`,
    c: (s, x) => { const b = Math.round(roomsIn(s, x.c) * 500 * priceNow); return [['Raise pay 1.5% everywhere, for good', s => { s.wage *= 1.015; mine(s).forEach(h => { h.rep += 2; }); }], ...spareFor(s, b) ? [[`Pay a one-time bonus of ${usd(b)}`, s => pay(s, b)]] : [], ['Hold out. Half the time they strike for 6 weeks, and guests there stay away', s => { if (rnd(s) < .5) { last(s, 'own', x.c, .7, 6); say(s, `Your staff in ${CITY[x.c].n} are on strike.`, 'bad'); } else say(s, 'The staff took the old deal. They will remember it.'); }]]; } },
  { t: 'A fund backs your rival', w: s => livingFoes(s).length ? 1.6 : 0, x: s => ({ o: livingFoes(s).sort((a, b) => worth(s, a) - worth(s, b))[0] }), every: 52, p: x => x.o, b: (s, x) => `"You thought we were finished. A pension fund up north disagrees, to the tune of ${usd(fundCash(s))}. See you on your best street."`,
    c: (s, x) => { const f = fundCash(s), a = Math.round(f * .5), b = Math.round(f * .15), rich = (s, m) => { if (!s.co[x.o].gone) s.co[x.o].cash += m; }; return [...spareFor(s, a) ? [[`Offer the fund a better home, ${usd(a)}`, s => { pay(s, a); say(s, `The fund walked away from ${CO[x.o]}.`, 'good'); }]] : [], ...spareFor(s, b) ? [[`Hire away their best people for ${usd(b)}. They get half`, s => { pay(s, b); rich(s, f / 2); mine(s, x.o).forEach(h => { h.rep = Math.max(0, h.rep - 8); }); }]] : [], ['Let them come', s => rich(s, f)]]; } },
  { t: 'A shareholder wants more', w: s => s.pub.on && s.pub.own < .95 ? 2.5 : 0, every: 48, p: () => ({ name: 'Gideon Strand', face: 91, bg: '#3f4a5a' }), b: s => `"I own a piece of this company, and it is sitting on its hands. Pay us, sell something, or explain yourself in public."`,
    c: s => { const x = Math.floor(Math.min(mcap(s) * .03, divMax(s)) / 1e4) * 1e4, hs = s.week < 260 ? [worst(s)].filter(Boolean) : shareholderSale(s, Math.max(1e4, x || Math.round(mcap(s) * .03))); return [...x > 0 ? [[`Propose a special dividend of ${usd(x)}`, s => { if (specialDividend(s, x)) s.pub.faith = Math.min(100, s.pub.faith + 8); }]] : [], ...hs.length && mine(s).length > 3 ? [[`Sell ${hs.length === 1 ? hs[0].name : hs.length + " hotels"} for ${usd(hs.reduce((n,h) => n + saleOf(s,h),0))}`, s => { hs.forEach(h => sell(s, h)); s.pub.faith = Math.min(100, s.pub.faith + 5); }]] : [], ['Tell him no in public. Trust drops 15 and the share price about 6%', s => { s.pub.faith = Math.max(5, s.pub.faith - 15); s.pub.sent = clamp(s.pub.sent - .06, .5, 1.8); }]]; } },
  { t: 'An offer for everything', w: s => exitPrice(s) > 0 ? .8 : 0, every: 130, p: () => ({ name: 'Odette Lacroix', face: 143, bg: '#5a4a7a' }), b: s => exitPrice(s) <= 0 ? "The buyer has withdrawn the offer." : `"I will not insult you with a speech. ${usd(exitPrice(s))} for your share of the company, wired on Friday. You keep the stories."`,
    c: s => exitPrice(s) <= 0 ? [['Not for sale', () => { }]] : [['Not for sale', () => { }], [`Sell it all for ${usd(exitPrice(s))} and end the story here`, s => sellOut(s), ['Sell the company?', `You get ${usd(exitPrice(s))}${compCashOut(s) ? " plus " + usd(personalNet('salary', compCashOut(s))) + " for your outstanding CEO shares after tax" : ""} and the game ends. You cannot undo this.`, 'Sell it all']]] },
  { t: 'A convention center', w: s => 1.4, x: s => ({ c: s.cities[rnd(s) * s.cities.length | 0] }), every: 48, p: () => ({ name: 'Ines Calloway', face: 61, bg: '#4a5a6a' }), b: (s, x) => `"${CITY[x.c].n} could host the big conferences. We have the land. We do not have the money. You see where this is going."`,
    c: (s, x) => { const a = Math.round(Math.max(5e5 * priceNow, cityVal(s, x.c) * .025)), b = Math.round(a * .55); return [...spareFor(s, a) ? [[`Pay for it all, ${usd(a)}. 8% more guests choose you there for 3 years`, s => { pay(s, a); last(s, 'own', x.c, 1.08, 156); last(s, 'dem', x.c, 1.03, 156); }]] : [], ...spareFor(s, b) ? [[`Split it with your rivals, ${usd(b)}. 5% more guests for everyone, for 3 years`, s => { pay(s, b); last(s, 'dem', x.c, 1.05, 156); }]] : [], ['Pass. 3% fewer guests come to the city for a year', s => last(s, 'dem', x.c, .97, 52)]]; } },
  { t: 'A storm is coming', w: s => leaning(s) * 3, x: s => ({ c: homeCity(s) }), every: 52, p: () => ({ name: 'Wen Harker', face: 27, bg: '#3f5f73' }), b: (s, x) => `"I run the weather desk. It turns toward ${CITY[x.c].n} on Thursday, or it does not. I would not want to be you either way."`,
    c: (s, x) => { const hs = mine(s).filter(h => cityOf(h) === x.c), b = bigEventCost(s, Math.round(roomsIn(s, x.c) * 350 * priceNow), .4), hit = (s, d) => { if (rnd(s) < .5) { mine(s).forEach(h => { if (cityOf(h) === x.c) h.cond -= d; }); say(s, `The storm hit ${CITY[x.c].n}. Your hotels there need work.`, 'bad'); } else say(s, `The storm missed ${CITY[x.c].n}.`, 'good'); }; return [...spareFor(s, b) ? [[`Board up and pay crews to stand by, ${usd(b)}`, s => { pay(s, b); hit(s, 3); }]] : [], ['Close early. Little damage, but few guests for 2 weeks', s => { last(s, 'own', x.c, .2, 2); hit(s, 5); }], [`Stay open. A hit would wear down ${hs.length === 1 ? 'your hotel' : `all ${hs.length} hotels`} there`, s => hit(s, 14)]]; } },
  { t: 'The booking sites want more', w: s => 1.4, every: 52, p: () => ({ name: 'Felix Dray', face: 205, bg: '#2f6f5a' }), b: s => `"We send you a lot of guests, and our cut has not moved in years. It is moving now."${firmOf(s, 'site') ? ' He has not heard who owns Roomfinder.' : lvl(s, 'app') > 1 ? ' He has not seen how good your own app is.' : ''}`,
    c: s => { const a = Math.round(allRooms(s) * 300 * priceNow), app = !!firmOf(s, 'site') || lvl(s, 'app') > 1; return [...spareFor(s, a) ? [[`Pay ${usd(a)} for the year`, s => pay(s, a)]] : [], [app ? firmOf(s, 'site') ? 'Walk away. You own Roomfinder' : 'Walk away. Your own app can carry it' : 'Walk away. 6% fewer guests look at your hotels for 26 weeks', s => { if (!app) last(s, 'own', -1, .94, 26); else say(s, `Guests booked with ${firmOf(s, 'site') ? 'Roomfinder' : 'your app'} instead.`, 'good'); }]]; } },
  { t: 'One company or many?', w: s => s.emp.pol || mine(s).length < 6 ? 0 : 4, every: 26, p: () => ({ name: 'Nora Whitcombe', face: 134, bg: '#2f7f86' }), b: s => `"I have ${mine(s).length} hotels doing ${mine(s).length} things. Either we write one book and everyone follows it, or we let each house be itself. I can run either. I cannot run both."`,
    c: () => [['One book. Staff cost 4% less, for good', s => { s.emp.pol = 'one'; }], ['Let each house be itself. Reputation climbs 3 higher, for good', s => { s.emp.pol = 'many'; }], ['Not yet', () => { }]] },
  { t: 'Guests fell ill', w: s => perk(s, 'ill') ? 0 : .8 + flags(s).length * .15, every: 52, p: () => ({ name: 'Salma Reyes', face: 71, bg: '#8a6a2f' }), b: s => `"It was the oysters. Forty guests, ${flags(s).length > 2 ? 'and it was a hotel that only rents our name' : 'two hotels'}. Nobody has called the papers yet."`,
    c: s => { const a = bigEventCost(s, Math.round(allRooms(s) * 200 * priceNow), .3); return [...spareFor(s, a) ? [[`Tell everyone and refund them, ${usd(a)}`, s => { pay(s, a); mine(s).forEach(h => { h.rep -= 1; }); }]] : [], ['Say sorry in private. It may come out later', s => { s.emp.due.push({ w: s.week + 10 }); }], ['Admit it, but refund nobody. Every reputation drops 4', s => mine(s).forEach(h => { h.rep -= 4; })]]; } },
  { t: 'Three hotels, one signature', w: s => trio(s).length === 3 ? 1.6 : 0, x: s => ({ ids: trio(s).map(h => h.id) }), every: 52, p: () => 'bank', b: (s, x) => `"Three owners are behind on their loans: ${trioOf(s, x).map(h => h.name).join(', ')}. I would rather sell them together, today, than one by one."`,
    c: (s, x) => { const hs = trioOf(s, x), p = trioPlan(s, hs), yes = hs.length && spareFor(s, p.cash) && buyOk(s, p.price); return [...yes ? [[`Buy ${hs.length === 1 ? 'it' : 'all ' + hs.length} for ${usd(p.price)}, ${usd(p.cash)} in cash`, s => { s.co.you.cash -= p.cash; s.co.you.debt += p.loan; book(s, 'hotels', -p.price); hs.forEach(h => { give(s, h, 'you', value(h)); }); say(s, `You bought ${hs.map(h => h.name).join(', ')}.`, 'good'); }]] : [], [yes ? 'Pass' : 'Pass. You cannot take this on now', () => { }]]; } },
  { t: 'Someone wants your best executive', w: s => execs(s).some(e => poachQuote(s, e) > e.pay) ? 1.3 : 0, x: s => { const e = execs(s).filter(e => poachQuote(s, e) > e.pay).sort((a, b) => b.k - a.k)[0]; return e ? { r: Object.keys(s.hq.exec).find(r => s.hq.exec[r] === e), face: e.face } : {}; }, every: 48, p: (x, s) => s.hq.exec[x.r] ? { ...s.hq.exec[x.r], bg: '#4a5a6a' } : 'walt', b: (s, x) => s.hq.exec[x.r] ? `"I was not looking. They found me. I would rather stay, if staying makes sense."` : 'The offer has gone away.',
    c: (s, x) => { const e = s.hq.exec[x.r], next = poachQuote(s, e); return e && (x.face == null || x.face === e.face) && next > e.pay ? [[`Match it, ${usd(next)} a week`, s => { const q = s.hq.exec[x.r]; if (q !== e || poachQuote(s, q) !== next) return; q.pay = next; q.mood = Math.min(100, q.mood + 25); }], ['Wish them luck. The jobs come back to you', s => { if (s.hq.exec[x.r] === e) s.hq.exec[x.r] = null; }]] : [['Carry on', () => { }]]; } }];
const trioOf = (s, x) => (x.ids || []).map(i => s.hotels.find(h => h.id === i)).filter(h => h && h.o === 'ind');
// saves remember events by position. money.js adds one after these, so new events go after that one, not in CALL
EV.push(...CALL.map(k => ({ t: k.t, skip: 1, f: () => null, p: (h, s, x) => k.p(x, s), b: (h, s, x) => k.b(s, x), c: (h, s, x) => k.c(s, x) })));
const DRAWN = EV.map((e, i) => i).filter(i => !EV[i].skip); // events that can turn up on their own
// you sell the whole company, and the story ends
function sellOut(s) {
  const p = exitPrice(s); if (!(p > 0)) return false; compLeave(s, compCashOut(s)); s.me.cash += p; for (const h of mine(s)) { h.o = 'ind'; release(h); h.want = 1.2; meet(s, h); }
  s.hotels.forEach(h => { h.flag = null; }); s.co.you.cash = s.co.you.debt = 0; s.pub = { on: false, own: 1, sent: 1 }; s.tre = noKept(); s.brand = null; s.brands = null; brandsStart(s); s.biz = {}; s.notes = []; s.termLoans = []; s.cl = null; s.bond = null; bondStart(s); [...s.fund.own, ...s.fund.list].forEach(b => backToTown(s, b)); s.securities.co = []; startupCompanyExit(s); s.fund = s.firms = null; fundStart(s); lotsStart(s); firmsStart(s); s.dest = { ...s.dest, p: {} }; s.marks = {}; s.raid.own = {}; s.raid.foe = null; s.hold = 0; Object.assign(s.hq, { lv: 0, w: 0, how: 'own', rent: 0, dep: 0, next: null, floors: [] }); s.sold = p; s.over = 'sold'; say(s, `You sold the company for ${usd(p)}.`, 'good');
}
function empireWeek(s) {
  const e = s.emp; if (!e.on) { if (!(stake(s) >= GOAL || s.done.includes(10))) return; e.on = s.week; e.next = s.week + 2; }
  if (e.aim) AIM[e.aim].s.forEach(([t, f], i) => { if (!e.got[e.aim + i] && f(s) >= 1) { e.got[e.aim + i] = 1; say(s, `Your promise to Walt: ${t.charAt(0).toLowerCase() + t.slice(1)}. Done.`, 'good'); } });
  for (const k of ['own', 'dem']) e[k] = e[k].filter(f => f.until > s.week);
  for (const d of e.due) if (s.week >= d.w) { d.done = 1; if (rnd(s) < .5) { mine(s).forEach(h => { h.rep = Math.max(0, h.rep - 7); }); say(s, 'The papers found out about the oysters, and that you kept quiet.', 'bad'); } } e.due = e.due.filter(d => !d.done);
  empireCall(s);
}
// Reserve the event slot for Walt before the other weekly event producers run.
function empireCall(s, priorityOnly = false) {
  const e = s.emp;
  if (!e.on || s.ev || s.over || s.week < e.next || !mine(s).length) return;
  const eligible = (k, i) => s.week - (e.seen[i] ?? -999) >= k.every ? k.w(s) : 0;
  if (priorityOnly && !eligible(CALL[0], 0)) return;
  const a = CALL.map((k, i) => ({ k, i, w: eligible(k, i) })).filter(o => o.w > 0);
  e.next = s.week + 3 + (rnd(s) * 3 | 0); if (!a.length) return;
  // Keep the selection roll for seeded replays, but never let it outrank Walt.
  let r = rnd(s) * a.reduce((n, o) => n + o.w, 0);
  const o = a.find(o => o.i === 0) || a.find(o => (r -= o.w) < 0) || a[a.length - 1];
  e.seen[o.i] = s.week; e.n++; s.ev = { i: EVI(o.k.t), x: o.k.x ? o.k.x(s) : {} };
}
function empireStart(s) { const e = s.emp = { ...EMP0(), ...s.emp }; for (const k of ['own', 'dem', 'due']) if (!Array.isArray(e[k])) e[k] = []; for (const k of ['own', 'dem']) e[k] = e[k].filter(f => f && f.x > 0 && f.x < 2 && Number.isFinite(f.until)); if (!Object.hasOwn(AIM, String(e.aim))) e.aim = null; if (!(e.up > 0 && e.up < .1)) e.up = .005; for (const k of ['got', 'seen']) if (!e[k] || typeof e[k] !== 'object') e[k] = {}; }
// ---------- goals and badges, added at the end because saves store goals by position ----------
GO.push(
  { t: 'Be worth $100M', h: 'Your stake, not the company\'s total.', r: 0, go: 'rivals', p: s => stake(s) / 1e8 },
  { t: 'Keep your promise to Walt', h: 'He will ask what it is all for once you win the bet.', r: 0, go: 'goals', p: s => s.emp ? aimPart(s) : 0 },
  { t: 'Be worth $250M', h: 'Your stake, not the company\'s total.', r: 0, go: 'rivals', p: s => stake(s) / 2.5e8 },
  { t: 'Be worth $500M', h: 'Half a billion, and it started with one tired motel.', r: 0, go: 'rivals', p: s => stake(s) / 5e8 });
ORDER.push(GO.length - 4, GO.length - 3, GO.length - 2, GO.length - 1);
ORDER.push(...ORDER.splice(ORDER.indexOf(19), 1)); // the rich list starts at a billion, so it is the last goal of all
BADGE.push(['promise', 'A promise kept', 'Finish what you told Walt you would do', s => aimDone(s)], ['exit', 'Wired on Friday', 'Sell the whole company', s => s.over === 'sold']);
