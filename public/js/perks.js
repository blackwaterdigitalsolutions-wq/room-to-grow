// Room to Grow: staff benefits. Thirteen things the company can give everyone who works for it, each set as an amount of money. Rules only, no drawing.
// s.ben.amt[key] is the amount, in steps. A benefit that is off is not in there, and with nothing on every number below is exactly 0 or 1, so the game plays as it did before.
// step: what one press adds. max: how many steps there are. per: what the money is counted by, a week or a year for each person, a part of pay, a part of profit, or simply on.
// use: how many of the staff take it up. mood, keep and rep are what the top amount does: points of mood for managers, leads and executives, how many fewer are hired away, and points of reputation, because people who are looked after look after guests.
const BEN = {
  health: { n: 'Health cover', d: 'You pay part of everyone\'s health insurance. Fewer sick days, and fewer tired faces at the desk.', by: 'A week for each person', per: 'week', step: 5, max: 10, use: 1, mood: 6, keep: .22, rep: 1.8, says: ['', 'The basics', 'Good cover', 'The whole family'] },
  leave: { n: 'Paid leave', d: 'Extra days off with pay. Rested people smile and mean it.', by: 'A year for each person', per: 'year', step: 200, max: 10, use: 1, mood: 5, keep: .12, rep: 1.5 },
  meals: { n: 'Free staff meals', d: 'A hot lunch in the staff room, on every shift.', by: 'For everyone', per: 'on', cost: 14, max: 1, use: 1, mood: 3, keep: .05, rep: .7 },
  retire: { n: 'Retirement match', d: 'You add to what people save. Hardly anyone notices it in week one, and nobody forgets it in year three.', by: 'Of pay, for each person who saves', per: 'pay', step: .01, max: 8, use: .5, mood: 2, keep: .3, rep: .6 },
  bonus: { n: 'Frontline bonuses', d: 'For the people guests meet: the desk, housekeeping and the kitchen.', by: 'A year for each person', per: 'year', step: 100, max: 15, use: 1, mood: 5, keep: .1, rep: 1.1 },
  family: { n: 'Parental leave and childcare', d: 'Time at home with a new baby, and help with childcare after that.', by: 'A year for each parent', per: 'year', step: 500, max: 16, use: .1, mood: 3, keep: .2, rep: .5 },
  learn: { n: 'Training days', d: 'Managers and team leads get better at the job faster.', by: 'A week for each person', per: 'week', step: 4, max: 10, use: 1, mood: 2, keep: .08, rep: 1.2, grow: .7 },
  tuition: { n: 'Help with tuition', d: 'You pay part of college for anyone who studies after work.', by: 'A year for each student', per: 'year', step: 500, max: 16, use: .06, mood: 2, keep: .12, rep: .35 },
  share: { n: 'Profit sharing', d: 'Part of each hotel\'s profit goes to the people who made it. A bad week costs you nothing, and cheers nobody up.', by: 'Of each hotel\'s profit', per: 'profit', step: .005, max: 8, use: 1, mood: 5, keep: .18, rep: 1.1 },
  options: { n: 'Stock options', d: 'Everyone gets a small piece of the company. It costs no cash, but your own part shrinks a little.', by: 'For everyone', per: 'on', cost: 0, max: 1, use: 1, mood: 4, keep: .25, rep: .4 },
  stays: { n: 'Free staff stays', d: 'A few nights a year at any hotel you own.', by: 'A year for each person', per: 'year', step: 100, max: 8, use: 1, mood: 3, keep: .08, rep: .6 },
  outing: { n: 'Team outings', d: 'A day at the beach or a ball game, with everybody you work beside.', by: 'A week for each person', per: 'week', step: 2, max: 10, use: 1, mood: 3, keep: .05, rep: .6 },
  give: { n: 'Support for volunteering', d: 'Paid hours to plant trees or serve soup, and the town notices.', by: 'A week for each volunteer', per: 'week', step: 10, max: 10, use: .08, mood: 2, keep: .05, rep: .45 } };
// FIRSTPAY: what one person at a hotel earns a week before any raise, which turns a payroll into a number of people. BENCURVE: how fast more money stops helping. OPTQ: the part of the company handed to staff each quarter
const BENKEYS = Object.keys(BEN), FIRSTPAY = 640, BENCURVE = 3, OPTQ = .0005;
// what prices have done since the start of the game. priceNow comes with rising prices (#449) and is already inside every payroll. Until then it is 1
const benPrice = s => s.wage * (typeof priceNow === 'undefined' ? 1 : priceNow);
const benAt = (s, k) => k === 'options' && !(s.pub && s.pub.on) ? 0 : s.ben && s.ben.amt[k] || 0, bens = s => s.ben ? BENKEYS.filter(k => benAt(s, k)) : []; // always in this order, so a loaded save adds up to the same cent
const benCan = s => dept(s, 'hr') > 0 || !!(s.hq && s.hq.exec.chro), benOpen = s => benCan(s) || bens(s).length > 0;
// how much of its full effect a benefit has at n steps. The first dollars do the most
const benFx = (k, n) => n >= BEN[k].max ? 1 : n > 0 ? (1 - Math.exp(-BENCURVE * n / BEN[k].max)) / (1 - Math.exp(-BENCURVE)) : 0, benDoes = (k, f, n) => (BEN[k][f] || 0) * benFx(k, n);
// what it is set to, in dollars or as a part of 1. Dollars are kept as they were in week one and follow wages, so they rise when pay does
const benAmount = (s, k, n = benAt(s, k)) => { const b = BEN[k]; return b.per === 'pay' || b.per === 'profit' ? +(b.step * n).toFixed(4) : (b.per === 'on' ? b.cost : b.step) * n * benPrice(s); };
const benCrew = h => runs(h) * T[h.t].staff * STAFF[h.staff].c * (shut(h) ? .35 : 1); // the hotel's own staff, before raises of their own
const benPeople = (s, h) => h.o !== 'you' || h.work && h.work.k === 'build' ? 0 : benCrew(h) * s.wage / benPrice(s) / FIRSTPAY + (h.gm ? 1 : 0) + leads(h).length;
// what one benefit costs at one hotel in a week, at n steps. Profit sharing goes by last week's profit there
function benPart(s, h, k, n = benAt(s, k), made = h.last) {
  const b = BEN[k]; if (!n || !benPeople(s, h)) return 0; const a = benAmount(s, k, n);
  return b.per === 'pay' ? a * b.use * (benCrew(h) * s.wage + (h.gm ? h.gm.pay : 0) + crewPay(h)) : b.per === 'profit' ? a * Math.max(0, made || 0) : a * b.use * benPeople(s, h) / (b.per === 'year' ? 52 : 1);
}
const benCost = (s, h) => h.o === 'you' ? bens(s).reduce((a, k) => a + benPart(s, h, k), 0) : 0, benBill = (s, k, n) => mine(s).reduce((a, h) => a + benPart(s, h, k, n), 0), benSum = s => bens(s).reduce((a, k) => a + benBill(s, k), 0);
const benRep = s => bens(s).reduce((a, k) => a + benDoes(k, 'rep', benAt(s, k)), 0), benKeep = s => bens(s).reduce((a, k) => a * (1 - benDoes(k, 'keep', benAt(s, k))), 1);
// at a hotel that lost money last week there is no profit to share, so that one does not cheer anybody up. With no hotel it is the whole company's week
const benMood = (s, h) => bens(s).reduce((a, k) => a + (BEN[k].per === 'profit' && !((h ? h.last : s.led && s.led.net) > 0) ? 0 : benDoes(k, 'mood', benAt(s, k))), 0), benGrow = s => benDoes('learn', 'grow', benAt(s, 'learn'));
function setBen(s, k, n) { if (!Object.hasOwn(BEN, k) || !Number.isInteger(n) || n < 0 || n > BEN[k].max || !benOpen(s) || n > benAt(s, k) && (!benCan(s) || k === 'options' && !s.pub.on)) return false; if (n) s.ben.amt[k] = n; else delete s.ben.amt[k]; return true; }
// where a manager's mood is heading with benefits counted in. payAim in voice.js is the part that pay and staffing decide
const moodAim = (s, h, pay) => clamp(payAim(s, h, pay) + benMood(s, h), 0, 100);
// extra dollars a week from one more point of reputation at every hotel, once guests have noticed. For the screens
const repWorth = s => keepPre(() => mine(s).reduce((a, h) => { if (shut(h)) return a; const was = h.rep, at = x => { h.rep = clamp(was + x, 0, 100); return yearly(s, () => bestRate(s, h)); }, x = (at(1) - at(-1)) / 2; h.rep = was; return a + x; }, 0)); // only one hotel's reputation moves at a time, so each street is weighed once a quarter (#849)
// stock options: a sliver of new shares each quarter, out of treasury stock first, as in capital.js
const optShares = s => Math.round(shares(s) * OPTQ);
function benOptWeek(s) {
  if (s.week % 13 || !benAt(s, 'options')) return; const n = optShares(s), was = s.pub.own; s.pub.own = ownAfter(s, n); s.pub.sh = shares(s) + n; useKept(s, Math.min(n, keptFree(s)));
  if (was >= .5 && s.pub.own < .5) say(s, `Staff stock options took you to ${(s.pub.own * 100).toFixed(1)}%. That is under half, so the board has the last word.`, 'bad');
}
// each week people drift toward the mood they would have had, plus what the benefits add: the same pace as in life.js, crew.js and hq.js
function benWeek(s) {
  if (!bens(s).length) return; const up = (p, b, r) => { p.mood = clamp(p.mood + b * r, 0, 100); }, g = benGrow(s);
  for (const h of mine(s)) { const b = benMood(s, h); for (const p of [h.gm, ...leads(h)]) if (p) { up(p, b, .07); p.k = Math.min(10, p.k + .014 * g * (1 - p.k / 11)); } }
  for (const x of execs(s)) up(x, benMood(s), .05); benOptWeek(s);
}
// saves from before had three steps for six benefits, in s.ben.on. Each becomes the amount that costs about the same
const BENWAS = { health: [2, 3, 6], retire: [1, 3, 5], leave: [2, 4, 7], learn: [2, 4, 6], share: [1, 1, 2], stays: [2, 4, 6] };
function benStart(s) {
  const was = s.ben && typeof s.ben === 'object' ? s.ben : {}, amt = {};
  for (const k of BENKEYS) { const n = was.amt && Object.hasOwn(was.amt, k) ? was.amt[k] : !was.amt && was.on && BENWAS[k] ? BENWAS[k][was.on[k] - 1] : 0; if (Number.isInteger(n) && n > 0 && n <= BEN[k].max) amt[k] = n; }
  s.ben = { amt };
}
