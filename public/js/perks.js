// Room to Grow: staff benefits. Six things the company can give everyone who works for it, each in steps. Rules only, no drawing.
// s.ben.on[key] is the step, 1 to 3. A benefit that is off is not in there, and with nothing on every number below is exactly 0 or 1, so the game plays as it did before
// pay: part of a hotel's payroll it costs (staff, manager and team leads). mood: points for managers, leads and executives. keep: how many fewer are hired away. rep: points of reputation, because people who are looked after look after guests
const BEN = {
  health: { n: 'Health cover', d: 'Fewer sick days, and fewer tired faces at the desk.', steps: ['None', 'Basic', 'Good', 'Family'], pay: [0, .012, .027, .045], mood: [0, 3, 6, 8], keep: [0, .1, .18, .25], rep: [0, .7, 1.1, 1.5] },
  retire: { n: 'Retirement match', d: 'You add to what people save. Hardly anyone notices it in week one, and nobody forgets it in year three.', steps: ['None', '1%', '2%', '4%'], pay: [0, .006, .013, .025], mood: [0, 1, 2, 3], keep: [0, .15, .28, .4], rep: [0, .2, .35, .5] },
  leave: { n: 'Paid leave', d: 'Rested people smile and mean it.', steps: ['None', '1 week', '2 weeks', '4 weeks'], pay: [0, .012, .025, .045], mood: [0, 3, 5, 7], keep: [0, .05, .1, .14], rep: [0, .6, 1, 1.4] },
  learn: { n: 'Training days', d: 'Days a year to learn. Managers and team leads get better at the job faster.', steps: ['None', '2 days', '5 days', '10 days'], pay: [0, .01, .022, .04], mood: [0, 1, 2, 3], keep: [0, .03, .06, .1], rep: [0, .5, .9, 1.3], grow: [0, .2, .4, .7] },
  share: { n: 'Profit sharing', d: 'Part of each hotel\'s profit goes to the people who made it. A bad week costs you nothing, and cheers nobody up.', steps: ['None', '0.25%', '0.5%', '1%'], cut: [0, .0025, .005, .01], mood: [0, 2, 4, 7], keep: [0, .1, .18, .25], rep: [0, .3, .6, 1] },
  stays: { n: 'Free staff stays', d: 'A few nights a year at any hotel you own, for the price of the laundry.', steps: ['None', '2 nights', '5 nights', '10 nights'], bed: [0, .01, .02, .035], mood: [0, 2, 3, 4], keep: [0, .05, .08, .1], rep: [0, .3, .5, .7] } };
const benAt = (s, k) => s.ben && s.ben.on[k] || 0, bens = s => s.ben ? Object.keys(BEN).filter(k => s.ben.on[k]) : [] /* always in this order, so a loaded save adds up to the same cent */, benOpen = s => dept(s, 'hr') > 0 || bens(s).length > 0;
// what one benefit costs at one hotel in a week, at a step. Profit sharing goes by last week's profit there
function benPart(s, h, k, i = benAt(s, k)) { const b = BEN[k]; if (!i || h.o !== 'you' || h.work && h.work.k === 'build') return 0; return b.pay ? b.pay[i] * (runs(h) * T[h.t].staff * STAFF[h.staff].c * (shut(h) ? .35 : 1) * s.wage + (h.gm ? h.gm.pay : 0) + crewPay(h)) : b.cut ? b.cut[i] * Math.max(0, h.last || 0) : b.bed[i] * cap(h) * T[h.t].v; }
const benCost = (s, h) => h.o === 'you' ? bens(s).reduce((a, k) => a + benPart(s, h, k), 0) : 0, benBill = (s, k, i) => mine(s).reduce((a, h) => a + benPart(s, h, k, i), 0);
const benRep = s => bens(s).reduce((a, k) => a + BEN[k].rep[benAt(s, k)], 0), benKeep = s => bens(s).reduce((a, k) => a * (1 - BEN[k].keep[benAt(s, k)]), 1);
// at a hotel that lost money last week there is no profit to share, so that one does not cheer anybody up. With no hotel it is the whole company's week
const benMood = (s, h) => bens(s).reduce((a, k) => a + (BEN[k].cut && !((h ? h.last : s.led && s.led.net) > 0) ? 0 : BEN[k].mood[benAt(s, k)]), 0), benGrow = s => benAt(s, 'learn') ? BEN.learn.grow[benAt(s, 'learn')] : 0;
function setBen(s, k, i) { if (!BEN[k] || !BEN[k].steps[i] || !benOpen(s) || i > benAt(s, k) && !dept(s, 'hr')) return false; if (i) s.ben.on[k] = i; else delete s.ben.on[k]; return true; }
// where a manager's mood is heading with benefits counted in. payAim in voice.js is the part that pay and staffing decide
const moodAim = (s, h, pay) => clamp(payAim(s, h, pay) + benMood(s, h), 0, 100);
// extra dollars a week from one more point of reputation at every hotel, once guests have noticed. For the screens
const repWorth = s => mine(s).reduce((a, h) => { if (shut(h)) return a; const was = h.rep, at = x => { h.rep = clamp(was + x, 0, 100); return yearly(s, () => bestRate(s, h)); }, x = (at(1) - at(-1)) / 2; h.rep = was; return a + x; }, 0);
// each week people drift toward the mood they would have had, plus what the benefits add: the same pace as in life.js, crew.js and hq.js
function benWeek(s) {
  if (!bens(s).length) return; const up = (p, b, r) => { p.mood = clamp(p.mood + b * r, 0, 100); }, g = benGrow(s);
  for (const h of mine(s)) { const b = benMood(s, h); for (const p of [h.gm, ...leads(h)]) if (p) { up(p, b, .07); p.k = Math.min(10, p.k + .014 * g * (1 - p.k / 11)); } }
  for (const x of execs(s)) up(x, benMood(s), .05);
}
function benStart(s) { const on = s.ben && s.ben.on, b = {}; if (on) for (const k in BEN) if ([1, 2, 3].includes(on[k])) b[k] = on[k]; s.ben = { on: b }; }
