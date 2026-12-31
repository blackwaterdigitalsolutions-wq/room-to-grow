// Room to Grow: city hall. Local rules that come to a vote, mayors, and what you can do about either. Rules only, no page access.
// Everyone and everything here is invented. The rule for limits holds: a local rule costs something or helps, and never stops you growing.
// s.hall = { seed, on: week it began, c: [one per city] }
// city: { st: your standing 0 to 100, mayor: { n, face, w: 'open' or 'quiet' }, next: week of the next proposal, elect: week of the next election,
//   vote: { k, until, side: 1 for, -1 against, 0 out, paid: times, asked } or null, race: { a, until, back } or null, laws: [{ k, from, until }], last }
// w: which kind of mayor likes it. dem: guests, rep: reputation, tax: share of room income, fee: a week for each room, once: one payment for each room, amen: amenity costs, build: building costs
const BYLAW = {
  tax: { n: 'A room tax', w: 'quiet', tax: .02, d: 'The city takes 2% of what guests pay for rooms.' },
  limit: { n: 'Building limits', w: 'quiet', dem: 1.03, build: 1.25, d: 'New rooms and building work cost 25% more. Fewer new hotels, so 3% more guests for the ones there.' },
  hush: { n: 'Quiet nights', w: 'quiet', dem: .98, rep: 3, d: 'Music stops at ten. 2% fewer guests, but they sleep better.' },
  bread: { n: 'Local breakfasts', w: 'quiet', dem: 1.01, rep: 2, amen: 1.3, d: 'Hotels buy from city farms. Amenities cost 30% more, and guests notice the jam.' },
  fest: { n: 'A festival fund', w: 'open', dem: 1.05, fee: 14, get d() { return `Every hotel pays ${usd(this.fee)} a room each week. 5% more guests come.`; } },
  tram: { n: 'A tram line', w: 'open', dem: 1.05, dig: .95, d: 'Ten weeks of dug up streets, then 5% more guests.' },
  awning: { n: 'Striped awnings', w: 'open', rep: 3, once: 220, get d() { return `Every hotel puts up the same awning, ${usd(this.once)} a room. The street looks wonderful.`; } },
  permit: { n: 'Quicker permits', w: 'open', build: .88, d: 'Building work costs 12% less.' } };
const LETTERS = 20, LAWFOR = 104, TALK = 6, DIG = 10, RACE = 8, NOTICED = 4e6, LOBBY = .1, PUSHES = 2, FAVOR = 25, FAVORX = .15, MAYORX = .1, STAND = .14;
const MAYOR = { open: 'Wants visitors, noise and full restaurants.', quiet: 'Wants trees, sleep and shorter queues.' };
const hallOf = (s, c) => s.hall && s.hall.on && s.hall.c[c] || null, townLaws = (s, c) => { const h = hallOf(s, c); return h ? h.laws : []; };
const townX = (s, c, k) => townLaws(s, c).reduce((a, l) => a * (BYLAW[l.k][k] || 1), 1), townSum = (s, c, k) => townLaws(s, c).reduce((a, l) => a + (BYLAW[l.k][k] || 0), 0);
const townDem = (s, c) => townLaws(s, c).reduce((a, l) => a * (BYLAW[l.k].dig && s.week < l.from + DIG ? BYLAW[l.k].dig : BYLAW[l.k].dem || 1), 1);
const townCost = (s, h, n) => { const c = cityOf(h); return townLaws(s, c).length ? n * rt(s, h) * townSum(s, c, 'tax') + h.rooms * townSum(s, c, 'fee') : 0; };
// what a rule would change in an average week for your hotels there, before any one-off cost
function lawGain(s, c, k) {
  const h = hallOf(s, c); if (!h) return 0; const hs = mine(s).filter(x => cityOf(x) === c && !shut(x)), was = h.laws, old = hs.map(x => x.rep), rep = l => l.reduce((a, q) => a + (BYLAW[q.k].rep || 0), 0), at = l => { h.laws = l; const up = rep(l) - rep(was); hs.forEach(x => { x.rep += up; }); const y = yearly(s, () => hs.reduce((a, x) => a + profitAt(s, x, x.rate), 0)); hs.forEach((x, i) => { x.rep = old[i]; }); return y; }, rest = was.filter(l => l.k !== k), x = at([...rest, { k, from: -99, until: 1e9 }]) - at(rest); h.laws = was; return Math.round(x);
}
const lawOnce = (s, c, k) => (BYLAW[k].once || 0) * roomsOf(inCity(s, c).filter(h => h.o === 'you'));
function candidate(s) { const r = s.hall; return { n: FIRST[rnd(r) * FIRST.length | 0] + ' ' + LAST[rnd(r) * LAST.length | 0], face: rnd(r) * 1e6 | 0 }; }
const newMayor = (s, w) => ({ ...candidate(s), w });
// ---------- your standing ----------
// good hotels, gifts and a park build it. Asking favors and backing a loser use it up
const standGoal = (s, c) => { const hs = mine(s).filter(h => cityOf(h) === c); return hs.length ? clamp(5 + hs.reduce((a, h) => a + h.rep, 0) / hs.length * .5 + giftList(s, c).length * 12 + (s.law[c] && s.law[c].free ? 10 : 0) + Math.min(10, hs.length), 0, 100) : 0; };
// ---------- votes ----------
const passOdds = (s, c, v = hallOf(s, c).vote) => { const h = hallOf(s, c); return clamp(.5 + (BYLAW[v.k].w === h.mayor.w ? MAYORX : -MAYORX) + v.side * (STAND * h.st / 100 + v.paid * LOBBY + (v.asked ? FAVORX : 0)), .05, .95); };
const lobbyCost = (s, c) => Math.round(clamp(cityVal(s, c) * .001, 1e4 * priceNow, s.week < 260 ? 15e4 * priceNow : Infinity) / 1e3) * 1e3;
// changing sides wastes what you spent, so take one and mean it
function takeSide(s, c, side) { const h = hallOf(s, c), v = h && h.vote; if (!v || ![1, 0, -1].includes(side) || side === v.side) return false; Object.assign(v, { side, paid: 0, asked: 0 }); return true; }
function lobby(s, c) { const h = hallOf(s, c), v = h && h.vote, x = lobbyCost(s, c); if (!v || !v.side || v.paid >= PUSHES || s.co.you.cash < x) return false; pay(s, x); v.paid++; return true; }
function favor(s, c) { const h = hallOf(s, c), v = h && h.vote; if (!v || !v.side || v.asked || h.st < FAVOR) return false; h.st -= FAVOR; v.asked = 1; return true; }
function passLaw(s, c, k) {
  const h = hallOf(s, c), b = BYLAW[k]; h.laws = [...h.laws.filter(l => l.k !== k), { k, from: s.week, until: s.week + LAWFOR }];
  if (b.once) for (const o of ['you', ...foes(s)]) if (!s.co[o].gone) s.co[o].cash -= b.once * roomsOf(inCity(s, c).filter(x => x.o === o));
}
function propose(s, c) {
  const h = hallOf(s, c), ks = Object.keys(BYLAW).filter(k => k !== h.last && !h.laws.some(l => l.k === k)), a = ks.map(k => ({ k, w: BYLAW[k].w === h.mayor.w ? 2 : 1 })); let r = rnd(s.hall) * a.reduce((n, o) => n + o.w, 0); const k = (a.find(o => (r -= o.w) < 0) || a[0]).k;
  h.last = k; h.vote = { k, until: s.week + TALK, side: 0, paid: 0, asked: 0 }; say(s, `${CITY[c].n} votes on ${lawA(k)} in ${TALK} weeks.`);
  if (!s.ev && !s.over && !(s.hall.sent > s.week - LETTERS) && mine(s).filter(x => cityOf(x) === c).length > 2) s.hall.sent = s.week, s.ev = { i: EVI('City hall wants to know'), x: { c } };
}
const lawA = k => BYLAW[k].n.replace(/^./, x => x.toLowerCase());
// ---------- elections ----------
const backCost = (s, c) => Math.round(clamp(cityVal(s, c) * .003, 3e4 * priceNow, 4e5 * priceNow) / 1e3) * 1e3, winOdds = (s, c, w) => { const h = hallOf(s, c), r = h.race, x = .5 + (h.mayor.w === w ? .05 : -.05) + (r.back ? (r.back === w ? 1 : -1) * (.12 + STAND * h.st / 100) : 0); return clamp(x, .1, .9); };
function backMayor(s, c, w) { const h = hallOf(s, c), x = backCost(s, c); if (!h || !h.race || h.race.back || !MAYOR[w] || s.co.you.cash < x) return false; pay(s, x); h.race.back = w; return true; }
const runners = h => h.mayor.w === 'open' ? { open: h.mayor, quiet: h.race.a } : { open: h.race.a, quiet: h.mayor };
function elect(s, c) {
  const h = hallOf(s, c), who = runners(h), r = h.race, w = rnd(s.hall) < winOdds(s, c, 'open') ? 'open' : 'quiet', stay = h.mayor.w === w; h.mayor = who[w]; if (r.back) h.st = clamp(h.st + (r.back === w ? 20 : -15), 0, 100); h.race = null; h.elect = s.week + LAWFOR;
  say(s, `${h.mayor.n} ${stay ? 'stays on as' : 'is the new'} mayor of ${CITY[c].n}.${r.back ? r.back === w ? ' They remember who helped.' : ' They remember who you backed.' : ''}`, r.back ? r.back === w ? 'good' : 'bad' : '');
}
function hallOpen(s) { s.hall.on = s.week; s.hall.c.forEach((h, c) => { h.st = standGoal(s, c); h.next = s.week + 3 + c % 4 * 7; h.elect = s.week + 40 + c % 5 * 12; }); }
function hallWeek(s) {
  if (s.hall.c.length < s.towns) hallStart(s); const H = s.hall; if (!H.on) { if (stake(s) < NOTICED) return; hallOpen(s); }
  for (const c of s.cities) {
    const h = H.c[c]; h.st += (standGoal(s, c) - h.st) * .04;
    for (const l of h.laws) if (s.week >= l.until) say(s, `The two years are up for ${lawA(l.k)} in ${CITY[c].n}.`); h.laws = h.laws.filter(l => s.week < l.until);
    if (h.vote && s.week >= h.vote.until) { const v = h.vote, yes = rnd(H) < passOdds(s, c), once = yes ? lawOnce(s, c, v.k) : 0; h.vote = null; h.next = s.week + 18 + (rnd(H) * 12 | 0); if (yes) passLaw(s, c, v.k); say(s, `The council in ${CITY[c].n} said ${yes ? 'yes' : 'no'} to ${lawA(v.k)}.${once ? ` It cost you ${usd(once)}.` : ''}`, v.side ? (v.side > 0) === yes ? 'good' : 'bad' : ''); }
    if (h.race && s.week >= h.race.until) elect(s, c); else if (!h.race && s.week >= h.elect - RACE) { h.race = { a: newMayor(s, h.mayor.w === 'open' ? 'quiet' : 'open'), until: s.week + RACE, back: null }; say(s, `${h.race.a.n} is running against ${h.mayor.n} for mayor of ${CITY[c].n}.`); }
    if (!h.vote && s.week >= h.next) propose(s, c);
  }
}
// saves remember events by position. The next new event goes after this one
EV.push({ t: 'City hall wants to know', skip: 1, f: () => null, p: (h, s, x) => { const m = hallOf(s, x.c).mayor; return { name: m.n, face: m.face, bg: '#4a5a6a' }; },
  b: (h, s, x) => { const v = hallOf(s, x.c).vote; if (!v) return 'The vote is over.'; const g = lawGain(s, x.c, v.k), o = lawOnce(s, x.c, v.k); return `"${CITY[x.c].n} votes in ${wks_(Math.max(1, v.until - s.week))} on ${lawA(v.k)}. ${BYLAW[v.k].d} Where do you stand?"${Math.abs(g) > 99 ? ` ${g > 0 ? 'It would earn you' : 'It would cost you'} about ${usd(Math.abs(g))} a week.` : ''}${o ? ` You would${Math.abs(g) > 99 ? ' also' : ''} pay ${usd(o)} once.` : ''}`; },
  c: (h, s, x) => { const v = hallOf(s, x.c).vote; if (!v) return [['Carry on', () => { }]]; const q = lobbyCost(s, x.c), can = s.co.you.cash > q * 2, go = side => s => { takeSide(s, x.c, side); lobby(s, x.c); }; return [...can ? [[`Support it, ${usd(q)}`, go(1)], [`Fight it, ${usd(q)}`, go(-1)]] : [], ['Stay out of it', () => { }]]; } });
function hallStart(s) {
  const H = s.hall && typeof s.hall === 'object' ? s.hall : {}, num = (x, lo, hi) => Number.isFinite(x) && x >= lo && x <= hi, wk = x => num(x, 0, 1e6), man = m => !!m && typeof m === 'object' && typeof m.n === 'string' && /^[A-Za-z' .-]{2,40}$/.test(m.n) && num(m.face, 0, 1e7) && Object.hasOwn(MAYOR, m.w);
  s.hall = { seed: Number.isInteger(H.seed) ? H.seed : s.seed ^ 0x77c1e5, on: wk(H.on) ? H.on : 0, sent: num(H.sent, 0, s.week) ? H.sent : -99, c: [] };
  for (const c of towns(s)) {
    const h = Array.isArray(H.c) && H.c[c] && typeof H.c[c] === 'object' ? H.c[c] : {}, law = l => !!l && typeof l === 'object' && Object.hasOwn(BYLAW, l.k), v = h.vote, r = h.race;
    s.hall.c.push({ st: num(h.st, 0, 100) ? h.st : 30, mayor: man(h.mayor) ? h.mayor : newMayor(s, c === 1 ? 'quiet' : 'open'), next: wk(h.next) ? h.next : s.week + 5 + c % 4 * 7, elect: wk(h.elect) ? h.elect : s.week + 40 + c % 5 * 12, last: h.last && Object.hasOwn(BYLAW, h.last) ? h.last : null,
      vote: law(v) && wk(v.until) && [1, 0, -1].includes(v.side) ? { k: v.k, until: v.until, side: v.side, paid: num(v.paid, 0, PUSHES) ? v.paid : 0, asked: v.asked ? 1 : 0 } : null, race: r && man(r.a) && wk(r.until) ? { a: r.a, until: r.until, back: Object.hasOwn(MAYOR, r.back) ? r.back : null } : null, laws: Array.isArray(h.laws) ? h.laws.filter(l => law(l) && wk(l.from) && wk(l.until)) : [] });
  }
}
