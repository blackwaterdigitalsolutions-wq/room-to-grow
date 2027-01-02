// Room to Grow: who your executives are. Three bars for each of them, their pay, and the chief human resources officer. Rules only, no drawing.
// Expertise is x.k, the skill they always had. x.lead is leadership from 1 to 10, x.loy is loyalty from 0 to 100. Both sit in the middle for an ordinary person, and the middle changes nothing.
// s.hq.die is dice of its own for the fifth seat, so the other four people looking for work are the same ones as before
const LEADMID = 5, LOYMID = 50, LEADLIFT = .6, LIFTMAX = 8, PAYLOW = .6, PAYHIGH = 3, POACHTOP = 1.6, JOBMOOD = 3; // past three jobs, more work does not cheer anybody up
// what a person is like, read from their face number. It is the same every time, so an executive in an older save gets the same bars on every load
function barsOf(p) { const d = { seed: (p.face | 0) * 7 + 13 }; return { lead: +clamp(2.6 + rnd(d) * 4.6 + (p.k - 5) * .1, 1, 10).toFixed(1), loy: Math.round(40 + rnd(d) * 20) }; }
const jobsOn = x => Object.values(x.on).filter(Boolean).length;
// where their mood is heading: pay against what this skill is worth, how the company is doing, trust, and options
const execAim = (s, x, pay = x.pay) => clamp(50 + (pay / execPay(x.k, s) - 1) * 90 + (s.led && s.led.net > 0 ? 10 : -14) + Math.min(JOBMOOD, jobsOn(x)) * 4 + optMood(s, x), 0, 100);
// ---------- what the bars do ----------
// leadership: managers and team leads at every hotel feel better or worse, a few points for each executive
const leadLift = s => s.hq ? clamp(execs(s).reduce((a, x) => a + (x.lead - LEADMID) * LEADLIFT, 0), -LIFTMAX, LIFTMAX) : 0;
// expertise: the chief human resources officer works like a bigger People team, as the other four help their departments
const hrSize = s => dept(s, 'hr') + boost(s, 'ppl');
const staffCare = s => hrSize(s) * 5 + leadLift(s); // points of mood for everyone who runs a hotel or a post
// loyalty: how unhappy they get before they quit, and how much it takes to keep them when a rival calls
const quitAt = x => 20 - (x.loy - LOYMID) * .12, matchPay = x => 1.35 - (x.loy - LOYMID) * .003;
// loyalty follows time with you, how they feel, and shares or options they are still waiting for
const loyAim = (s, x) => clamp(34 + Math.min(30, (s.week - x.since) / 52 * 8) + (x.mood - 55) * .6 + (waiting(s, x) || x.gift ? 12 : 0), 0, 100);
function execGrow(s, x, on) { x.loy += (loyAim(s, x) - x.loy) * .03; if (on) x.lead = Math.min(10, x.lead + .008); } // people learn to lead by being given something to run
// ---------- pay ----------
// one step is 10% up or down. A cut hurts more than a raise pleases, so going up and down again only loses
const canPay = (s, r, d) => { const x = s.hq.exec[r]; if (!x) return false; const f = execPay(x.k, s); return d > 0 ? x.pay * 1.1 <= f * PAYHIGH : x.pay / 1.1 >= f * PAYLOW; };
function payStep(s, r, d) { if (!canPay(s, r, d)) return false; if (d > 0) return raiseExec(s, r); const x = s.hq.exec[r]; x.pay = Math.round(x.pay / 1.1 / 10) * 10; x.mood = Math.max(0, x.mood - 15); x.loy = Math.max(0, x.loy - 4); return true; }
// ---------- the chief human resources officer ----------
const coachCost = y => y.pay * 2;
RUN.chro = (s, x) => {
  const hs = mine(s).filter(h => !shut(h) && !(h.work && h.work.k === 'build')), own = hs.filter(h => !handled(s, h)); // a manager who looks after the leads keeps doing it
  if (x.on.posts) {
    const gaps = own.flatMap(h => postsOf(h).filter(r => canPost(h, r)).map(r => ({ h, r }))), g = gaps[s.week % Math.max(1, gaps.length)];
    if (g) { const k = clamp(1.5 + x.k * .45 + rnd(s.hq.die), 1, 10), fee = Math.round(leadPay(k) * jobSize(g.h)) * 3; if (may(s, x, fee * 1.2) && leadGain(s, g.h, g.r, k) > leadPay(k) * jobSize(g.h) * 1.1) { const [p] = rename(s, [leadPerson(s, g.r, k)]), c = leadFee(g.h, p); s.co.you.cash -= c; seat(s, g.h, p); spend(s, x, c); note_(s, x, `hired ${p.name} as ${POST[g.r].n.toLowerCase()} at ${g.h.name}`, c); } }
    const t = s.week % 3 === 0 && keepPre(() => own.flatMap(h => Object.keys(POST).filter(r => schoolReady(s, h, r)).map(r => ({ h, r, p: leadOf(h, r) }))).sort((a, b) => a.p.k - b.p.k).find(t => may(s, x, schoolCost(t.p)) && autoSchool(s, t.h, t.r))); // only one lead is tried at a time, so each street is weighed once (#849)
    if (t && s.week % 3 === 0 && may(s, x, schoolCost(t.p))) { const c = schoolCost(t.p); if (schoolLead(s, t.h, t.r, true)) { spend(s, x, c); note_(s, x, `sent ${t.p.name} for training`, c); } }
  }
  if (x.on.glad) { // the unhappiest person who is not already paid well over the odds
    const sad = [...hs.filter(h => h.gm).map(h => ({ p: h.gm, f: fairPay(h.gm.k), go: () => raiseGm(s, h) })), ...own.flatMap(h => Object.keys(POST).filter(r => leadOf(h, r)).map(r => ({ p: leadOf(h, r), f: leadPay(leadOf(h, r).k), go: () => raiseLead(s, h, r) }))), ...execs(s).filter(y => y !== x).map(y => ({ p: y, f: execPay(y.k, s), go: () => raiseExec(s, y.r) }))].filter(o => o.p.mood < 48 && o.p.pay < o.f * 1.3).sort((a, b) => a.p.mood - b.p.mood)[0];
    if (sad) { sad.go(); note_(s, x, `gave ${sad.p.name} a raise`); }
  }
  if (x.on.grow && s.week % 4 === 0) { const y = execs(s).filter(y => y.lead < 9).sort((a, b) => a.lead - b.lead)[0]; if (y && may(s, x, coachCost(y))) { const c = coachCost(y); s.co.you.cash -= c; spend(s, x, c); y.lead = Math.min(10, y.lead + .5 * (1 - y.lead / 12)); note_(s, x, y === x ? 'took a week to learn from other leaders' : `coached ${y.name}`, c); } }
};
// ---------- older and imported saves ----------
function execsStart(s) {
  const q = s.hq, num = (x, lo, hi) => Number.isFinite(x) && x >= lo && x <= hi; q.die = { seed: q.die && Number.isInteger(q.die.seed) ? q.die.seed : s.seed ^ 0x2c1b7d };
  econ(s); // sets today's prices, which pay is measured in
  // Before rtg-165 a matched offer could multiply pay without end. You can take anybody to PAYHIGH times the going rate by hand, so only pay past that is brought down, to the most an offer is matched at now (#572)
  for (const r in q.exec) { const x = q.exec[r], f = x && execPay(x.k, s); if (x && f > 0 && x.pay > f * PAYHIGH * 1.01) { const was = x.pay; x.pay = Math.floor(f * POACHTOP / 10) * 10; say(s, `${x.name}'s pay had run away to ${usd(was)} a week. It is ${usd(x.pay)} now, the most the company matches.`, 'good'); } }
  const fill = (p, hired) => { const b = barsOf(p); if (!num(p.lead, 1, 10)) p.lead = b.lead; if (!num(p.loy, 0, 100)) p.loy = hired ? Math.round(loyAim(s, p)) : b.loy; if (hired) { if (p.trainUntil !== undefined && !num(p.trainUntil, 0, s.week + EXEC_TRAIN.weeks)) p.trainUntil = 0; if (p.trainAgain !== undefined && !num(p.trainAgain, 0, s.week + EXEC_TRAIN.cooldown)) p.trainAgain = 0; } };
  for (const r in q.exec) if (q.exec[r]) fill(q.exec[r], true); if (Array.isArray(q.pool)) q.pool.forEach(p => fill(p, false));
}

// Coaching is optional and paid up front; the executive keeps working.
const EXEC_TRAIN = { weeks: 4, gain: .6, cooldown: 13 };
function execTraining(s, r) {
  const x = s.hq.exec[r]; if (!x) return null;
  const cost = Math.round(x.pay * 4), left = Math.max(0, (x.trainUntil || 0) - s.week), wait = Math.max(0, (x.trainAgain || 0) - s.week);
  return { cost, left, wait, gain: Math.min(EXEC_TRAIN.gain, 10 - x.k), why: left ? 'busy' : x.k >= 10 ? 'max' : wait ? 'wait' : s.co.you.cash < cost ? 'cash' : !buyOk(s, cost) ? 'board' : '' };
}
function trainExec(s, r) {
  const p = execTraining(s, r); if (!p || p.why) return false;
  const x = s.hq.exec[r]; pay(s, p.cost); book(s, 'hq', p.cost); x.trainUntil = s.week + EXEC_TRAIN.weeks; x.trainAgain = s.week + EXEC_TRAIN.cooldown; return true;
}
function execTrainingWeek(s, x) {
  if (!x.trainUntil || s.week + 1 < x.trainUntil) return;
  x.k = Math.min(10, x.k + EXEC_TRAIN.gain); x.trainUntil = 0; say(s, x.name + ' finished executive training.', 'good');
}
// The cash-only contract is unchanged. An optional option package exchanges
// part of weekly salary for an exercise right, using the existing vesting rules.
function hireMix(s, p, mix = 0) {
  if (!Number.isInteger(mix) || mix < 0 || mix > GRANT.length) return null;
  if (!mix) return { pay: p.pay, opt: null, own: own1(s) };
  const g = GRANT[mix - 1], n = Math.round(shares(s) * g.p), strike = s.pub.on ? sharePrice(s) : Math.max(0, worth(s)) / shares(s);
  if (!(strike > 0)) return null;
  return { pay: Math.round(p.pay * (1 - g.cut) / 10) * 10, opt: { n, strike, w: s.week, used: 0, g: mix - 1 }, own: own1(s) * shares(s) / (shares(s) + n) };
}
