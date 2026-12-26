// Room to Grow: a line of credit, and stock options for executives. Rules only, no drawing.
// ---------- line of credit ----------
// s.cl = { lim, used, auto: pay it back from spare cash, at: week the limit was set, k: the economy last week, over: what a cut left you owing above the limit }
// What you use sits in owed(), so it counts in loan to value, in coverage and in what the bank will still lend.
const CL = { min: 5e4, fee: .01, keep: .005, more: .03, spare: 1e5, top: .8, weeks: 13, again: 26 }, slump = s => !!s.econ && s.econ.k === 3;
const creditMax = s => Math.floor(Math.max(0, Math.min(port(s) * .12, (mine(s).reduce((a, h) => a + noi(h), 0) + fees(s) * 52) * .5)) / CL.min) * CL.min;
const creditRate = s => rateOf(s) + CL.more;
const creditWhy = s => s.cl ? 'open' : s.hold ? 'The bank is already giving you time.' : slump(s) && bankOf(s).cut < 1 ? 'The bank opens no new lines in a recession.' : coverage(s) < 1 ? 'Your profit has to cover your loan payments first.' : creditMax(s) < CL.min ? 'Your hotels need to earn more first.' : s.co.you.cash < creditMax(s) * CL.fee ? 'You need cash for the fee.' : '';
function openCredit(s) { if (creditWhy(s)) return false; const lim = creditMax(s); s.co.you.cash -= lim * CL.fee; s.cl = { lim, used: 0, auto: 0, at: s.week, k: s.econ.k, over: 0 }; say(s, `The bank opened a ${usd(lim)} line of credit.`, 'good'); return true; }
// it reaches a little past the point where ordinary loans stop
const creditFree = s => !s.cl || s.hold ? 0 : Math.max(0, Math.floor(Math.min(s.cl.lim - s.cl.used, port(s) * CL.top - s.co.you.debt - owed(s))));
function drawCredit(s, x) { x = Math.round(x); if (!(x > 0) || x > creditFree(s)) return false; s.cl.used += x; s.co.you.cash += x; book(s, 'notes', x); return true; }
function payCredit(s, x) { if (!s.cl) return false; x = Math.round(Math.min(x, s.cl.used)); if (!(x > 0) || x > s.co.you.cash) return false; s.cl.used -= x; s.co.you.cash -= x; book(s, 'notes', -x); return true; }
const canRaise = s => !!s.cl && !s.hold && !slump(s) && s.week - s.cl.at >= CL.again && creditMax(s) >= s.cl.lim * 1.2;
function raiseCredit(s) { if (!canRaise(s)) return false; const lim = creditMax(s), f = (lim - s.cl.lim) * CL.fee; if (s.co.you.cash < f) return false; s.co.you.cash -= f; Object.assign(s.cl, { lim, at: s.week, over: 0 }); say(s, `Your line of credit is now ${usd(lim)}.`, 'good'); return true; }
function closeCredit(s) { if (!s.cl || s.cl.used > 0) return false; s.cl = null; return true; }
const creditCost = s => s.cl ? (s.cl.used * creditRate(s) + s.cl.lim * CL.keep) / 52 : 0;
function creditWeek(s) {
  const l = s.cl, c = s.co.you; if (!l) return;
  if (slump(s) && l.k !== 3 && bankOf(s).cut < 1) { l.lim = Math.max(CL.min, Math.floor(l.lim * bankOf(s).cut / CL.min) * CL.min); l.at = s.week; l.over = Math.max(0, l.used - l.lim); say(s, `The bank cut your line of credit to ${usd(l.lim)}.${l.over ? ` You have ${CL.weeks} weeks to pay back the ${usd(l.over)} above that.` : ''}`, 'bad'); }
  l.k = s.econ.k;
  if (l.used > l.lim && !s.hold) { const x = Math.round(Math.min(l.used - l.lim, Math.max(1e4, l.over / CL.weeks))); l.used -= x; c.cash -= x; book(s, 'notes', -x); }
  if (c.cash < 0) { const x = Math.min(Math.ceil(-c.cash + 1e4), creditFree(s)); if (drawCredit(s, x)) say(s, `Your line of credit covered ${usd(x)}. You have ${usd(creditFree(s))} left on it.`, 'bad'); }
  else if (l.auto && l.used > 0 && c.cash > CL.spare) payCredit(s, c.cash - CL.spare);
}
// ---------- stock options ----------
// x.opt = { n: shares, strike, w: week granted, used: shares already bought, g: which size }
// A quarter can be used after a year, then a sixteenth every 13 weeks for three more. They only use them when the price is above the strike.
const GRANT = [{ n: 'Small', p: .0025, cut: .1, mood: 9 }, { n: 'Medium', p: .005, cut: .2, mood: 18 }, { n: 'Large', p: .01, cut: .3, mood: 27 }], OPTW = 208, SH = 1e7;
const shares = s => s.pub.sh || SH, sharePrice = s => Math.max(0, mcap(s)) / shares(s);
const vestedOf = (s, o) => { const a = s.week - o.w; return a < 52 ? 0 : Math.min(1, .25 + Math.floor((a - 52) / 13) * .0625); };
const optWorth = (s, o) => Math.max(0, sharePrice(s) - o.strike) * (o.n - o.used);
const waiting = (s, x) => !!x && !!x.opt && vestedOf(s, x.opt) < 1;
const ownAfter = (s, n) => s.pub.own * shares(s) / (shares(s) + n);
// what the screen shows before you agree
function grantPlan(s, r, g) { const x = s.hq.exec[r], G = GRANT[g]; if (!x || !G) return null; const n = Math.round(shares(s) * G.p); return { n, strike: sharePrice(s), pay: Math.round(x.pay * (1 - G.cut) / 10) * 10, was: x.pay, own: s.pub.own, after: ownAfter(s, n), all: ownAfter(s, n + execs(s).reduce((a, e) => a + (e.opt ? e.opt.n - e.opt.used : 0), 0)), why: !s.pub.on ? 'private' : x.opt ? 'has' : sharePrice(s) <= 0 ? 'price' : '' }; }
function grant(s, r, g) { const p = grantPlan(s, r, g); if (!p || p.why) return false; const x = s.hq.exec[r]; x.pay = p.pay; x.opt = { n: p.n, strike: p.strike, w: s.week, used: 0, g }; x.mood = Math.min(100, x.mood + 8); say(s, `${x.name} took options for part of their pay.`, 'good'); return true; }
// they sit through a bad year for options that still pay, and lose heart over ones that do not
const optMood = (s, x) => !waiting(s, x) ? 0 : GRANT[x.opt.g].mood * clamp(sharePrice(s) / Math.max(1e-9, x.opt.strike), .4, 1.6);
const tied = (s, x) => !!x && !!x.home || waiting(s, x) && sharePrice(s) > x.opt.strike;
function optWeek(s) {
  if (!s.pub.on) return;
  for (const x of execs(s)) {
    const o = x.opt; if (!o) continue; const n = Math.floor(o.n * vestedOf(s, o)) - o.used;
    if (n > 0 && sharePrice(s) > o.strike * 1.02) { const was = s.pub.own, c = n * o.strike; s.pub.own = ownAfter(s, n); s.pub.sh = shares(s) + n; s.co.you.cash += c; book(s, 'own', c); o.used += n; if (o.used === n || was >= .5 && s.pub.own < .5) say(s, `${x.name} used some options. You now own ${(s.pub.own * 100).toFixed(1)}%.${was >= .5 && s.pub.own < .5 ? ' That is under half, so the board has the last word.' : ''}`, s.pub.own < .5 && was >= .5 ? 'bad' : ''); }
    if (o.used >= o.n || vestedOf(s, o) >= 1 && s.week - o.w > OPTW + 104) x.opt = null; // all used, or two more years without paying off
  }
}
// new shares sold, or bought back, change how many there are
const reshare = (s, m) => { if (!s.pub.on) return; s.pub.sh = shares(s) * m; const f = s.raid && s.raid.foe; if (f) { f.pct /= m; f.friend /= m; } };
function capitalStart(s) {
  if (s.cl === undefined) s.cl = null; const l = s.cl; if (l && !(l.lim > 0 && l.used >= 0)) s.cl = null;
  if (s.hq) for (const r in s.hq.exec) { const x = s.hq.exec[r], o = x && x.opt; if (o && !(GRANT[o.g] && o.n > 0 && o.used >= 0 && o.strike >= 0 && o.w > 0)) x.opt = null; }
}
