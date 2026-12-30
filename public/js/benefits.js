// Room to Grow: the chief human resources officer sets the staff benefits (#452). Rules only, no drawing. Loaded after handover.js.
// They work out what each benefit is worth, spend where a dollar does the most, and change one benefit at a time. A year of benefits stays inside half of what they may spend, so the rest is left for people and training.
// A raise that costs more in a year than they may decide alone waits on your desk, like everything else they do (chiefs.js).
const BENLIM = .5, BENBAND = 60, MOODPAY = 90; // BENBAND: dollars a week a change must be worth. MOODPAY: points of mood that double pay would buy, from payAim in voice.js
const benChief = s => { const x = s.hq && s.hq.exec.chro; return x && x.on.perks ? x : null; };
const benYear = s => benSum(s) * 52, benHeld = (s, x) => x && x === benChief(s) ? Math.round(benYear(s)) : 0; // held against their limit, see execLeft in hq.js
const benCap = x => LIM[x.lim].y * BENLIM;
// reputation takes months to arrive, so it counts a little less than its full worth
// what a point of reputation, a point of mood and one person kept are worth in a week. Mood and keeping people count as the pay it would take to get the same
function benWorth(s) { const pay = mine(s).reduce((a, h) => a + (h.gm ? h.gm.pay : 0) + crewPay(h), 0) + execs(s).reduce((a, x) => a + x.pay, 0); return { rep: repWorth(s) * .85, mood: pay / MOODPAY / 2, keep: pay * .05, grow: pay * .03 }; }
const benMade = h => { const l = (h.hist || []).slice(-26); return l.length ? Math.max(0, l.reduce((a, x) => a + x, 0) / l.length) : h.last; }; // half a year of profit, so one good week does not move the plan
const benPlanBill = (s, k, n) => k === 'options' ? n * shares(s) * OPTQ * 4 / 52 * sharePrice(s) * s.pub.own : mine(s).reduce((a, h) => a + benPart(s, h, k, n, benMade(h)), 0);
const benGain = (s, k, n, w) => benDoes(k, 'rep', n) * w.rep + benDoes(k, 'mood', n) * w.mood + benDoes(k, 'keep', n) * w.keep + benDoes(k, 'grow', n) * w.grow - benPlanBill(s, k, n);
// the amounts they would choose with this much to spend in a week: one step at a time, always the one that brings in the most for its cost
function benPlan(s, most, w = benWorth(s)) {
  const at = Object.fromEntries(BENKEYS.map(k => [k, 0])); let sum = 0;
  const next = k => { const n = at[k]; if (n >= BEN[k].max || k === 'options' && !(s.pub.on && (s.pub.own < .5 || s.pub.own > .52))) return null; const c = benPlanBill(s, k, n + 1) - benPlanBill(s, k, n), g = benGain(s, k, n + 1, w) - benGain(s, k, n, w); return { k, c, g, r: g / Math.max(1, c) }; };
  let open = BENKEYS.map(next).filter(o => o && o.g > 0);
  while (open.length) { const o = open.reduce((a, b) => b.r > a.r ? b : a), cash = o.k === 'options' ? 0 : o.c; if (sum + cash > most) { open = open.filter(q => q !== o); continue; } sum += cash; at[o.k]++; const q = next(o.k); open = open.filter(p => p !== o); if (q && q.g > 0) open.push(q); }
  return at;
}
DUTY.chro.perks = ['Staff benefits', 'Sets all of them, one at a time, inside half of what they may spend in a year.']; EXEC.chro.jobs.perks = DUTY.chro.perks;
const benMore = (s, k, n) => benBill(s, k, n) - benBill(s, k, benAt(s, k)); // extra dollars a week
DECIDE.ben = { j: 'perks', n: (s, x, k, n) => `Set ${BEN[k].n.toLowerCase()} to ${benSays(s, k, n)}, ${usd(benMore(s, k, n) * 52)} more a year`, size: (s, x, k, n) => Math.max(0, benMore(s, k, n)) * 52, cash: () => 0, wk: (s, x, k, n) => benMore(s, k, n),
  ok: (s, x, k, n) => Object.hasOwn(BEN, k) && Number.isInteger(n) && n > benAt(s, k) && n <= BEN[k].max && benCan(s) && (k !== 'options' || s.pub.on),
  why: (s, x, k, n) => { const w = benWorth(s); return `Happier guests, better moods and fewer people leaving should be worth about ${usd(benGain(s, k, n, w) - benGain(s, k, benAt(s, k), w) + benPlanBill(s, k, n) - benPlanBill(s, k, benAt(s, k)))} a week once it has settled in.`; }, did: (s, x, k, n) => `set ${BEN[k].n.toLowerCase()} to ${benSays(s, k, n)}`, go: (s, x, k, n) => setBen(s, k, n) };
DO.chro.perks = (s, x) => {
  if (s.week % 2) return; const most = Math.min(benCap(x), Math.max(0, LIM[x.lim].y - execSpent(s, x))) / 52, bill = benSum(s), w = benWorth(s), at = benPlan(s, most, w), over = bill > most, poor = !calm_(s) || spare(s) < 0 || s.opsHistory.reduce((a, n) => a + n, 0) < 0;
  const list = BENKEYS.map(k => { const n = benAt(s, k), c = at[k]; return { k, c, up: c - n, cost: benMore(s, k, c), g: benGain(s, k, c, w) - benGain(s, k, n, w) }; }).filter(o => o.up && (o.up > 0 ? !poor && bill + Math.max(0, o.cost) <= most && o.g > BENBAND : over ? o.cost < 0 : o.g > BENBAND)).sort((a, b) => over ? a.cost - b.cost : b.g - a.g);
  // one change at a time. While a big one waits for you, or after a no, they get on with the next
  for (const o of list) { if (o.up > 0) { if (bring(s, x, 'ben', o.k, o.c)) return; } else if (setBen(s, o.k, o.c)) { note_(s, x, o.c ? `cut ${BEN[o.k].n.toLowerCase()} to ${benSays(s, o.k)}` : `stopped ${BEN[o.k].n.toLowerCase()}`); return; } }
};
// the amount in words, for the screens and their log
const benShort = (s, k, n = benAt(s, k)) => { const b = BEN[k], a = benAmount(s, k, n); return b.per === 'on' ? n ? 'On' : 'Off' : b.per === 'pay' || b.per === 'profit' ? `${+(a * 100).toFixed(2)}%` : `$${Math.round(a).toLocaleString('en-US')}`; };
const benSays = (s, k, n = benAt(s, k)) => { const b = BEN[k]; return b.per === 'on' ? benShort(s, k, n).toLowerCase() : `${benShort(s, k, n)} ${b.per === 'pay' ? 'of pay' : b.per === 'profit' ? 'of profit' : `a ${b.per} each`}`; };
