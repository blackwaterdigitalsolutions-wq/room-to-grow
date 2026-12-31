// Room to Grow: giving money away (#462). Rules only, no drawing. The first three gifts, and what a gift does for a city, are in world.js.
// You can give, and so can the company. Whoever pays gets the name on it. No money ever comes back: a gift buys reputation, a building with a name on it, and a better place in how your story ends.
// s.give = { co: ['0library']: what the company gave, me and coSum: dollars given by you and by the company, mine: your part of what the company gave, by what you owned that day,
//   rate: 0 to 4 and cause: { learn: 1 }: what you told the marketing chief, pot: what that has added up to, fund: null or the foundation, log: [{ w, k, c, x, by }] newest last }
// s.give.fund = { by: 'me' or 'co', w: week it opened, e: money in it, in: all ever put in, meIn: your part of that, out: all it has given, on: [causes], did: { learn: count }, log: [{ w, k, c, x, n }], seed: its own dice }
const CAUSE = {
  learn: { n: 'Schools', unit: 3e4, did: ['student sent to college', 'students sent to college'], d: 'College for young people who could not pay for it.' },
  health: { n: 'Hospitals', unit: 2500, did: ['patient treated for free', 'patients treated for free'], d: 'Clinics that never ask who is paying.' },
  arts: { n: 'Museums', unit: 40, did: ['free museum visit', 'free museum visits'], d: 'Free days, and buses to bring the schools.' },
  green: { n: 'Parks', unit: 9000, did: ['acre kept wild', 'acres kept wild'], d: 'Rivers, woods and beaches nobody can build on.' },
  beds: { n: 'Beds', unit: 85, did: ['night in a warm bed', 'nights in a warm bed'], d: 'A room for the night, for people who have none.' } }, CAUSEKEYS = Object.keys(CAUSE);
// step: early, middle or late, by size alone. Nothing is locked. as: how it reads after a name
Object.assign(GIFTS.school, { cause: 'learn', step: 0 }); Object.assign(GIFTS.library, { cause: 'learn', step: 0 }); Object.assign(GIFTS.wing, { cause: 'health', step: 0 });
Object.assign(GIFTS, {
  chair: { n: 'University chair', as: 'Chair of Hospitality', c: 25e5, f: 3, rep: .5, cause: 'learn', step: 1, d: 'One professor, paid for as long as there is a university.' },
  park: { n: 'Named park', as: 'Park', c: 15e6, f: 6, rep: .8, cause: 'green', step: 1, d: 'Forty acres, a pond, and ducks that answer to nobody.' },
  museum: { n: 'Museum wing', as: 'Wing', c: 4e7, f: 8, rep: .7, cause: 'arts', step: 1, d: 'Twelve rooms of paintings. Free on Sundays.' },
  hospital: { n: 'Whole hospital', as: 'Hospital', c: 12e7, f: 16, rep: 1.6, cause: 'health', step: 2, d: 'Three hundred beds, and your name over the door.' },
  campus: { n: 'University campus', as: 'Campus', c: 3e8, f: 22, rep: 1.4, cause: 'learn', step: 2, d: 'Four halls, a clock tower, and six thousand students a year.' } });
const GIFTSTEP = ['Early', 'Bigger', 'The largest'], COFAME = .3, GIVERATE = [0, .01, .02, .05, .1];
const ofGive = s => s.give || NOGIVE, NOGIVE = { co: [], me: 0, coSum: 0, mine: 0, rate: 0, cause: {}, pot: 0, fund: null, log: [] };
const coGave = (s, c, k) => ofGive(s).co.includes(c + k), giverOf = (s, c, k) => coGave(s, c, k) ? 'co' : 'me', firmTag = s => s.founder && s.founder.co || 'Starlite Inns';
const givenAway = s => ofGive(s).me + ofGive(s).mine, giftCount = s => (s.me && s.me.gifts ? s.me.gifts.length : 0) + ofGive(s).co.length;
// why the company cannot give this today: '' means go ahead
const giftWhy = (s, c, k, by) => !Object.hasOwn(GIFTS, k) || !s.cities.includes(c) ? 'no' : gave(s, c, k) ? 'have' : by === 'co' && (s.hold || s.late) ? 'hold' : by === 'co' && !buyOk(s, GIFTS[k].c) ? 'board' : (by === 'co' ? s.co.you.cash : s.me.cash) < GIFTS[k].c ? 'cash' : '';
// one way out for the money, whoever pays. pay() keeps it out of the profit, so a gift never makes a tax bill smaller
function gaveMoney(s, by, x) { const g = s.give; if (by === 'co') { const own = own1(s); reprice(s, -x); pay(s, x); g.coSum += x; g.mine += x * own; return x * own; } s.me.cash -= x; g.me += x; return x; }
function giveGift(s, c, k, by = 'me') {
  if (giftWhy(s, c, k, by)) return false; const g = GIFTS[k]; gaveMoney(s, by, g.c); if (by === 'co') { s.give.co.push(c + k); s.me.glow += 1; } else { s.me.gifts.push(c + k); s.me.glow += 4; }
  s.give.log.push({ w: s.week, k, c, x: g.c, by }); if (s.give.log.length > 60) s.give.log.shift(); say(s, `The ${giftName(s, k, c)} opened in ${CITY[c].n}.`, 'good'); return true;
}
// ---------- a foundation ----------
// It never spends what you put in. It invests it, and gives away 5% of it a year, which is what the law asks of a real one. at: money ever put in. n: causes at once. rep: what every hotel of yours gains, f: fame
const FUND = { min: 1e8, pay: .05, earn: .062, gap: 13, steps: [{ at: 1e8, n: 1, rep: .4, f: 10 }, { at: 25e7, n: 2, rep: .8, f: 16 }, { at: 5e8, n: 3, rep: 1.4, f: 22 }, { at: 1e9, n: 5, rep: 2.2, f: 30 }], adds: [1e7, 5e7, 1e8, 25e7, 5e8, 1e9] };
const fundOf = s => ofGive(s).fund, fundStep = x => FUND.steps.filter(q => x >= q.at).length - 1, fundAt = s => fundOf(s) ? FUND.steps[Math.max(0, fundStep(fundOf(s).in))] : null, fundNext = s => fundOf(s) ? FUND.steps[fundStep(fundOf(s).in) + 1] || null : FUND.steps[0];
const fundRep = s => fundOf(s) ? fundAt(s).rep : 0, fundFame = s => { const f = fundOf(s), i = f ? fundStep(f.meIn) : -1; return !f ? 0 : i >= 0 ? FUND.steps[i].f : fundAt(s).f * COFAME; };
const fundName = s => { const f = fundOf(s), by = f ? f.by : 'me'; return `The ${by === 'co' ? firmTag(s) : s.founder && s.founder.n ? s.founder.n.split(' ').pop() : firmTag(s)} Foundation`; };
const fundWhy = (s, x, by) => !(x > 0) || !Number.isFinite(x) || !fundOf(s) && x < FUND.min ? 'no' : by === 'co' && (s.hold || s.late) ? 'hold' : by === 'co' && !buyOk(s, x) ? 'board' : (by === 'co' ? s.co.you.cash : s.me.cash) < x ? 'cash' : '';
function fundPut(s, x, by = 'me', cause = 'beds') {
  if (fundWhy(s, x, by)) return false; const g = s.give, was = g.fund ? fundStep(g.fund.in) : -1, own = gaveMoney(s, by, x);
  if (!g.fund) { g.fund = { by, w: s.week, e: 0, in: 0, meIn: 0, out: 0, on: [Object.hasOwn(CAUSE, cause) ? cause : 'beds'], did: {}, log: [], seed: s.seed ^ 0x6d13c5 }; say(s, `${fundName(s)} opened with ${usd(x)}. It gives away a part of what it earns, for as long as there is a town.`, 'good', 4); }
  g.fund.e += x; g.fund.in += x; g.fund.meIn += own; g.log.push({ w: s.week, k: 'fund', c: 0, x, by }); if (g.log.length > 60) g.log.shift(); s.me.glow += by === 'me' ? 4 : 1;
  const at = fundStep(g.fund.in); if (at > was && was >= 0) say(s, `${fundName(s)} is big enough to look after ${FUND.steps[at].n} causes now.`, 'good'); while (g.fund.on.length < FUND.steps[at].n) g.fund.on.push(CAUSEKEYS.find(k => !g.fund.on.includes(k))); return true;
}
// swapping one cause for another. It always looks after as many as it can
function fundCause(s, k) { const f = fundOf(s), n = f ? fundAt(s).n : 0; if (!f || !Object.hasOwn(CAUSE, k) || f.on.includes(k) || n >= CAUSEKEYS.length) return false; f.on.push(k); while (f.on.length > n) f.on.shift(); return true; }
function fundWeek_(s) {
  yearGift(s);
  const f = fundOf(s); if (!f) return; f.e *= 1 + (FUND.earn + (econ(s) - 1) * .4 + (rnd(f) - .5) * .5) / 52; if ((s.week - f.w) % FUND.gap || s.week === f.w) return;
  const all = f.e * FUND.pay / 52 * FUND.gap; for (const k of f.on) { const x = Math.round(all / f.on.length), n = Math.round(x / (CAUSE[k].unit * priceNow)), c = s.cities[rnd(f) * s.cities.length | 0]; if (x < 1) continue; f.e -= x; f.out += x; f.did[k] = (f.did[k] || 0) + n; f.log.push({ w: s.week, k, c, x, n }); }
  while (f.log.length > 12) f.log.shift();
  if ((s.week - f.w) % 52 === 0) { const y = f.log.filter(g => s.week - g.w < 52), k = f.on[(s.week / 52 | 0) % f.on.length], n = y.filter(g => g.k === k).reduce((a, g) => a + g.n, 0); say(s, `${fundName(s)} gave away ${usd(y.reduce((a, g) => a + g.x, 0))} this year. That was ${n.toLocaleString('en-US')} ${CAUSE[k].did[n === 1 ? 0 : 1]}, for one.`, 'good'); }
}
// ---------- the company's giving, run by the marketing chief ----------
// You pick the causes and how much of the profit. Once a year they give the biggest thing it has added up to, to the city with the most rooms of yours that does not have it
DUTY.cmo = { ...DUTY.cmo, give: ['Giving', 'Gives in the company\'s name, to the causes and with the budget you set at city hall.'] }; EXEC.cmo.jobs.give = DUTY.cmo.give;
const giveRateOf = s => ofGive(s).ratePct ?? GIVERATE[ofGive(s).rate], GIVEAT = 20, giveYear = s => Math.max(0, operatingNet(s)) * giveRateOf(s) * 52, causesOn = s => CAUSEKEYS.filter(k => ofGive(s).cause[k]);
const giftNext = (s, most) => Object.keys(GIFTS).filter(k => ofGive(s).cause[GIFTS[k].cause] && GIFTS[k].c <= most).sort((a, b) => GIFTS[b].c - GIFTS[a].c).flatMap(k => [...s.cities].filter(c => !gave(s, c, k) && mine(s).some(h => cityOf(h) === c)).sort((a, b) => roomsOf(mine(s).filter(h => cityOf(h) === b)) - roomsOf(mine(s).filter(h => cityOf(h) === a))).map(c => [c, k]))[0];
// or a plain amount every year (#784): real money to the causes you picked, straight away and then once a year. It needs no chief, and it puts no name on a building.
// s.give.yearly: dollars a year, 0 when off. yearAt: the week the next one goes out. It takes the place of the part of the profit, so a company never gives both ways
const YEARLY = { min: 1000, max: 1e9, wait: 13 }, yearlyOf = s => ofGive(s).yearly || 0;
const yearlyMost = s => Math.floor(Math.min(YEARLY.max, Math.max(0, s.co.you.cash))), yearlyDoes = (s, x) => { const on = causesOn(s); return on.map(k => { const n = Math.round(x / on.length / (CAUSE[k].unit * priceNow)); return `${n.toLocaleString('en-US')} ${CAUSE[k].did[n === 1 ? 0 : 1]}`; }); };
function setYearly(s, x) { x = Math.round(x); if (!Number.isFinite(x) || x && (x < YEARLY.min || x > YEARLY.max || !causesOn(s).length) || x === yearlyOf(s)) return false; const g = s.give; g.yearly = x; if (x) { g.rate = 0; g.ratePct = null; g.pot = 0; g.yearAt = Math.max(s.week + 1, g.yearAt || 0); } return true; }
function yearGift(s) {
  const g = s.give, x = yearlyOf(s); if (!g || !x || s.week < g.yearAt || !causesOn(s).length) return;
  if (s.hold || s.late || s.co.you.cash < x || !buyOk(s, x)) { g.yearAt = s.week + YEARLY.wait; say(s, `The company could not give its ${usd(x)} this year. ${s.co.you.cash < x ? 'There was not enough company cash.' : !buyOk(s, x) ? 'An amount that size needs the board.' : 'The bank is waiting for payments.'} It tries again in ${YEARLY.wait} weeks.`, 'bad'); return; }
  gaveMoney(s, 'co', x); g.yearAt = s.week + 52; s.me.glow += 1; g.log.push({ w: s.week, k: 'year', c: 0, x, by: 'co' }); if (g.log.length > 60) g.log.shift(); say(s, `The company gave ${usd(x)} to good causes: ${listOf(yearlyDoes(s, x))}.`, 'good');
}
function setGive(s, i) { if (!(GIVERATE[i] >= 0) || s.give.rate === i && s.give.ratePct == null && !yearlyOf(s)) return false; s.give.yearly = 0; s.give.rate = i; s.give.ratePct=null; if (!i) s.give.pot = 0; return true; }
function setGivePct(s,p) {if(!Number.isFinite(p)||p<0||p>10)return false;s.give.yearly=0;s.give.ratePct=p/100;if(!p)s.give.pot=0;return true;}
function setCause(s, k) { if (!Object.hasOwn(CAUSE, k)) return false; if (s.give.cause[k] && yearlyOf(s) && causesOn(s).length === 1) return false; /* the yearly gift needs somewhere to go */ if (s.give.cause[k]) delete s.give.cause[k]; else s.give.cause[k] = 1; return true; }
Object.assign(DECIDE, {
  gift: { j: 'give', n: (s, x, c, k) => `Give ${CITY[c].n} a ${GIFTS[k].n.toLowerCase()} for ${usd(GIFTS[k].c)}`, size: (s, x, c, k) => GIFTS[k].c, ok: (s, x, c, k) => ['', 'cash'].includes(giftWhy(s, c, k, 'co')), why: (s, x, c, k) => `The giving budget has reached ${usd(s.give.pot)}. Our ${CITY[c].n} hotels would gain ${GIFTS[k].rep} in reputation, and the name on it is ours.`, did: (s, x, c, k) => `gave ${CITY[c].n} a ${GIFTS[k].n.toLowerCase()}`, go: (s, x, c, k) => { if (!giveGift(s, c, k, 'co')) return false; s.give.pot = Math.max(0, s.give.pot - GIFTS[k].c); return true; } },
  fund: { j: 'give', n: (s, x, d) => `${fundOf(s) ? 'Put' : 'Open a foundation with'} ${usd(d)}${fundOf(s) ? ` into ${fundName(s).replace(/^The/, 'the')}` : ''}`, size: (s, x, d) => d, ok: (s, x, d) => ['', 'cash'].includes(fundWhy(s, d, 'co')), why: (s, x, d) => `Every city we are in has what we can afford to build. This would give away about ${usd(d * FUND.pay)} a year, for good.`, did: (s, x, d) => `put ${usd(d)} into the foundation`, go: (s, x, d) => { if (!fundPut(s, d, 'co')) return false; s.give.pot = Math.max(0, s.give.pot - d); return true; } } });
DO.cmo.give = (s, x) => {
  const g = s.give; if (!g || !giveRateOf(s) || !causesOn(s).length) return; g.pot += Math.max(0, operatingNet(s)) * giveRateOf(s); if (s.week % 52 !== GIVEAT || !calm_(s) || s.hq.asks.cmo) return;
  const n = giftNext(s, Math.min(g.pot, Math.max(0, idle(s)))); if (n) { bring(s, x, 'gift', ...n); return; } const d = Math.floor(Math.min(g.pot, Math.max(0, idle(s))) / 1e6) * 1e6; if (d >= (fundOf(s) ? 1e6 : FUND.min)) bring(s, x, 'fund', d);
};
// ---------- how it ends ----------
// What you gave counts twice in the hall of fame, and it is part of the last page
const GIVER = [[1e9, 'One of the great givers'], [3e8, 'A great benefactor'], [5e7, 'A patron of the city'], [5e6, 'A friend of the city'], [1, 'A good neighbor']], GIVES = 2;
const giverRank = s => { const x = givenAway(s), g = GIVER.find(g => x >= g[0]); return g ? g[1] : ''; }, giverNext = s => { const x = givenAway(s); return [...GIVER].reverse().find(g => x < g[0]) || null; }, hallScore = x => x.worth + GIVES * (x.given || 0);
function giverLegacy(s) {
  const x = Math.round(givenAway(s)), n = giftCount(s), f = fundOf(s); if (!x) return { given: 0, gifts: 0 };
  return { given: x, gifts: n, giver: giverRank(s), gave: `${giverRank(s)}. ${n ? `${n} ${n === 1 ? 'place carries' : 'places carry'} your name` : 'You asked for no buildings'}${f ? `, and ${fundName(s).replace(/^The/, 'the')} ${f.out ? `has given away ${usd(f.out)}` : 'has just opened'}` : ''}.` };
}
const giverTitle = s => fundOf(s) && fundOf(s).meIn >= 1e9 || givenAway(s) >= 1e9 ? ['The Great Giver', 'They will forget the hotels first. Your name will still be on the doors you paid for.'] : null;
BADGE.push(['gave', 'Name on the wall', 'Give a city something that lasts', s => giftCount(s) > 0], ['fund', 'For as long as there is a town', 'Open a foundation', s => !!fundOf(s)]);
// ---------- older and imported saves ----------
function giveStart(s) {
  if (!s.me) return; const o = s.give && typeof s.give === 'object' && !Array.isArray(s.give) ? s.give : {}, num = (x, hi) => Number.isFinite(x) && x >= 0 && x <= hi, amt = x => num(x, 1e13) ? x : 0, wk = x => num(x, 1e6);
  const co = [...new Set(Array.isArray(o.co) ? o.co : [])].filter(g => { const m = typeof g === 'string' && /^(\d{1,2})([a-z]+)$/.exec(g); return !!m && !!CITY[+m[1]] && String(+m[1]) === m[1] && Object.hasOwn(GIFTS, m[2]) && !s.me.gifts.includes(g); }), sum = a => a.reduce((t, g) => t + GIFTS[g.replace(/^\d+/, '')].c, 0), f = o.fund;
  let fund = null; if (f && typeof f === 'object' && num(f.in, 1e13) && f.in >= FUND.min && num(f.e, 1e14) && wk(f.w)) {
    const on = [...new Set(Array.isArray(f.on) ? f.on : [])].filter(k => Object.hasOwn(CAUSE, k)), did = {}; for (const k of CAUSEKEYS) if (f.did && num(f.did[k], 1e12)) did[k] = Math.round(f.did[k]); const n = FUND.steps[fundStep(f.in)].n; while (on.length < n) on.push(CAUSEKEYS.find(k => !on.includes(k)));
    fund = { by: f.by === 'co' ? 'co' : 'me', w: Math.min(s.week, Math.round(f.w)), e: f.e, in: f.in, meIn: Math.min(f.in, amt(f.meIn)), out: amt(f.out), on: on.slice(0, n), did, log: (Array.isArray(f.log) ? f.log : []).filter(g => g && wk(g.w) && Object.hasOwn(CAUSE, g.k) && !!CITY[g.c] && num(g.x, 1e12) && num(g.n, 1e12)).map(g => ({ w: g.w, k: g.k, c: g.c, x: g.x, n: g.n })).slice(-12), seed: Number.isInteger(f.seed) ? f.seed : s.seed ^ 0x6d13c5 };
  }
  const cause = {}; for (const k of CAUSEKEYS) if (o.cause && o.cause[k]) cause[k] = 1; const causeAny = Object.keys(cause).length > 0;
  s.give = { co, me: num(o.me, 1e13) ? o.me : sum(s.me.gifts), coSum: num(o.coSum, 1e13) ? o.coSum : sum(co), mine: num(o.mine, 1e13) ? o.mine : 0, rate: Number.isInteger(o.rate) && GIVERATE[o.rate] >= 0 ? o.rate : 0, ratePct: Number.isFinite(o.ratePct)&&o.ratePct>=0&&o.ratePct<=.1?o.ratePct:null, cause, pot: amt(o.pot), yearly: Number.isInteger(o.yearly) && o.yearly >= YEARLY.min && o.yearly <= YEARLY.max && causeAny ? o.yearly : 0, yearAt: Number.isInteger(o.yearAt) && o.yearAt >= 0 && o.yearAt <= s.week + 52 ? o.yearAt : 0, fund,
    log: (Array.isArray(o.log) ? o.log : []).filter(g => g && wk(g.w) && (g.k === 'fund' || g.k === 'year' || Object.hasOwn(GIFTS, g.k)) && !!CITY[g.c] && num(g.x, 1e13)).map(g => ({ w: g.w, k: g.k, c: g.c, x: g.x, by: g.by === 'co' ? 'co' : 'me' })).slice(-60) };
}
// ---------- answers for the screens ----------
const GIFTORDER = ['school', 'library', 'wing', 'chair', 'park', 'museum', 'hospital', 'campus'], ONTHEMAP = ['school', 'library', 'wing'], mapGifts = (s, c) => giftList(s, c).filter(k => ONTHEMAP.includes(k)); // the streets have room for three. The rest wait for each city to be drawn again (#448)
function giftView(s, c) { return GIFTORDER.map(k => { const made = gave(s, c, k), paid = made && [...s.give.log].reverse().find(g => g.k === k && g.c === c); return { k, ...GIFTS[k], c: paid ? paid.x : GIFTS[k].c, has: made, by: made ? giverOf(s, c, k) : '', name: giftName(s, k, c) }; }); }
function fundView(s) { const f = fundOf(s); return f ? { ...f, name: fundName(s), at: fundAt(s), next: fundNext(s), year: Math.round(f.e * FUND.pay), causes: CAUSEKEYS.map(k => ({ k, ...CAUSE[k], on: f.on.includes(k), count: f.did[k] || 0 })) } : null; }
