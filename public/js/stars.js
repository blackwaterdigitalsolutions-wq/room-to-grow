// Room to Grow: official hotel stars. About once a year a critic stays at each of your hotels, unannounced, and sets 1 to 5 stars. Rules only, no drawing.
// Reputation is what guests say and moves every week. Official stars are a yearly badge: they stand still until the next visit, and can go down.
// h.plaque = { n: stars, was: stars before this visit or 0, w: week of the visit, f: what the critic found, seen: 1 once you read it }. The report is worked out from f, so every point has a reason
// h.insp = { at: week of the next visit, said: 1 once the rumor is out }. s.crit holds the critic's own dice, so a visit never changes how the rest of a game plays out
const CRITIC = { name: 'Perpetua Flint', face: 190, of: 'the Hotel Register' };
const STARAT = [40, 55, 72, 86], STARPAY = [0, -.03, -.015, 0, .02, .04]; // points for 2, 3, 4 and 5 stars, and what each is worth on top of what guests would pay. Three is an ordinary hotel, so it changes nothing
const FIRSTVISIT = 26, RUMOR = 3, YEARISH = [46, 14]; // nobody comes in the first half year. After that every 46 to 59 weeks
const starPay = h => h.plaque && h.o === 'you' ? 1 + STARPAY[h.plaque.n] : 1, starsOf = x => 1 + STARAT.filter(a => x >= a).length;
// what the critic writes down. Everything is judged against what a place of this kind should have, so a great motel can earn five
const critSees = (s, h) => ({ t: h.t, cond: Math.round(h.cond), flaw: h.flaw && h.flaw.known ? 1 : 0, staff: h.staff, gm: h.gm ? +h.gm.k.toFixed(1) : 0, desk: +doing(h, 'desk').toFixed(1), house: +doing(h, 'house').toFixed(1), am: h.am.length, plus: h.plus && h.plus.length ? 1 : 0, look: +fresh(s, h).toFixed(2), worth: +clamp(fair(h) / starPay(h) / Math.max(1, rt(s, h)), 0, 9).toFixed(3) });
const GMFOR = [0, 4, 6, 8], AMFOR = [0, 1, 3, 5], DESKPTS = [null, [6, 10, 12], [3, 9, 12], [0, 7, 12]], WORTH = [.7, 1.1]; // a manager this good, this many amenities and this staffing suit a motel, a hotel and a grand hotel
const kind_ = t => ['', 'a motel', 'a hotel', 'a grand hotel'][t];
// the whole report: four parts, each a list of { got, of, say }. The points of the lines add up to the score, with nothing hidden
function critReport(f) {
  const q = (x, of) => Math.round(clamp(x, 0, 1) * of), t = f.t, most = AMFOR[t], lead = (k, n) => ({ got: k ? 1 + q(k / 5, 2) : 1, of: 3, say: !k ? `No ${n}, so small things get missed.` : k >= 5 ? `The ${n} knows the job.` : `The ${n} is still learning.` });
  const parts = [
    { k: 'cond', n: 'Condition', go: 'fix', lines: [
      { got: q((f.cond - 35) / 55, 24), of: 24, say: f.cond >= 90 ? 'The rooms are as good as new.' : `The rooms are in condition ${f.cond}. At 90 they get every point.` },
      { got: f.flaw ? 0 : 6, of: 6, say: f.flaw ? 'There is a repair nobody has made.' : 'Nothing is broken.' }] },
    { k: 'serve', n: 'Service', go: 'crew', lines: [
      { got: DESKPTS[t][f.staff], of: 12, say: [`Lean staffing. ${t > 1 ? 'I carried my own bags.' : 'Enough for a motel, just.'}`, `Standard staffing${t > 2 ? ', and a grand hotel needs more' : ''}. Attentive staffing gets every point.`, 'Somebody was always there before I asked.'][f.staff] },
      { got: f.gm ? 2 + q(f.gm / GMFOR[t], 5) : 2, of: 7, say: !f.gm ? 'No general manager to be found.' : f.gm >= GMFOR[t] ? 'The manager runs a tight house.' : `The manager is still growing into ${kind_(t)}. Training helps.` },
      lead(f.desk, 'front desk lead'), lead(f.house, 'head housekeeper')] },
    { k: 'amen', n: 'Amenities', go: 'fix', lines: [
      { got: q(f.am / most, 14), of: 14, say: f.am >= most ? `Plenty to do for ${kind_(t)}.` : `${f.am || 'No'} ${f.am === 1 ? 'amenity' : 'amenities'}. I expect ${most} at ${kind_(t)}.` },
      { got: f.plus ? 3 : 0, of: 3, say: f.plus ? 'One of them is better than it had to be.' : 'None of them has been improved.' },
      { got: q(f.look, 3), of: 3, say: f.look > .8 ? 'The interior was chosen by somebody with eyes.' : f.look > 0 ? 'The interior is starting to date.' : 'Nobody has thought about the interior.' }] },
    { k: 'worth', n: 'Value', go: 'run', lines: [
      { got: q((f.worth - WORTH[0]) / (WORTH[1] - WORTH[0]), 25), of: 25, say: f.worth >= WORTH[1] ? 'Worth more than I paid.' : f.worth >= .98 ? 'A fair price. A little less would feel like a gift.' : `The rate is ${Math.round((1 / Math.max(.1, f.worth) - 1) * 100)}% more than a stay here is worth.` }] }];
  for (const p of parts) { p.got = p.lines.reduce((a, l) => a + l.got, 0); p.of = p.lines.reduce((a, l) => a + l.of, 0); } const sum = parts.reduce((a, p) => a + p.got, 0); return { parts, sum, n: starsOf(sum) };
}
const critNow = (s, h) => critReport(critSees(s, h)); // what a visit today would say
// extra dollars a week from n stars against three, with the rate set well. Tried on the hotel and put back
function starGain(s, h, n) { if (shut(h)) return 0; const was = h.plaque, at = k => { h.plaque = { n: k }; return yearly(s, () => bestRate(s, h)); }, x = at(n) - at(3); if (was) h.plaque = was; else delete h.plaque; return Math.round(x); }
const starWord_ = n => `${n} official star${n === 1 ? '' : 's'}`;
function critVisit(s, h) {
  const f = critSees(s, h), n = critReport(f).n, was = h.plaque ? h.plaque.n : 0; h.plaque = { n, was, w: s.week, f, seen: 0 }; h.insp = { at: s.week + YEARISH[0] + (rnd(s.crit) * YEARISH[1] | 0), said: 0 };
  say(s, was && n < was ? `${h.name} lost ${was - n === 1 ? 'an official star' : `${was - n} official stars`} and is down to ${n}.` : was && n === was ? `${h.name} kept its ${starWord_(n)}.` : `The critic gave ${h.name} ${starWord_(n)}.`, was ? n > was ? 'good' : n < was ? 'bad' : '' : n > 3 ? 'good' : n < 3 ? 'bad' : '', was && n < was ? 0 : -1);
}
function starsWeek(s) {
  let out = 0; for (const h of s.hotels) {
    if (h.o !== 'you') { if (h.plaque) delete h.plaque; if (h.insp) delete h.insp; continue; } // a hotel that changes hands starts over
    if (!h.insp) h.insp = { at: Math.max(FIRSTVISIT, s.week + 14) + (rnd(s.crit) * 26 | 0), said: 0 };
    const i = h.insp; if (h.work && s.week >= i.at - RUMOR) { i.at = s.week + h.work.w + RUMOR + 1; i.said = 0; continue; } // nobody reviews a building site
    if (!i.said && s.week >= i.at - RUMOR) { i.at += rnd(s.crit) * 3 | 0; i.said = 1; say(s, `Word is that ${CRITIC.name}, the hotel critic, will stay at ${h.name} in the next few weeks.`, 'deal', -1); }
    else if (i.said && s.week >= i.at && !out) { critVisit(s, h); out = 1; } // one report a week
  }
}
const seePlaque = h => { if (h.plaque) h.plaque.seen = 1; };
const NEWREPORT = 8, freshReport = (s, h) => !!h.plaque && !h.plaque.seen && s.week - h.plaque.w < NEWREPORT;
STORY.push([/^The critic gave (.+) (\d) official stars?\.$/, 73, m => `${m[2]} official star${m[2] === '1' ? '' : 's'} for ${m[1]}`, (m, me, s) => { const h = s.hotels.find(h => h.name === m[1]), report = h?.plaque?.f && critReport(h.plaque.f); if (!report) return `The hotel now holds ${m[2]} official stars.`; const best = [...report.parts].sort((a,b) => b.got / b.of - a.got / a.of)[0]; return `The report scored ${report.sum} points; ${best.got} of ${best.of} in its strongest category.`; }, 1], [/^(.+) lost (?:an|\d) official stars? and is down to (\d)\.$/, 75, m => `${m[1]} loses a star`, m => +m[2] ? `It holds ${m[2]} now.` : 'It has none left.', 1]);
// ---------- older and imported saves ----------
function starsStart(s) {
  const num = (x, lo, hi) => Number.isFinite(x) && x >= lo && x <= hi; s.crit = { seed: s.crit && Number.isInteger(s.crit.seed) ? s.crit.seed : s.seed ^ 0x5f3a91 };
  for (const h of s.hotels || []) {
    const i = h.insp, p = h.plaque, f = p && p.f; if (i !== undefined) { if (i && num(i.at, 0, s.week + 200)) h.insp = { at: i.at, said: i.said ? 1 : 0 }; else delete h.insp; }
    if (p !== undefined) { if (p && [1, 2, 3, 4, 5].includes(p.n) && num(p.w, 0, s.week) && f && T[f.t] && STAFF[f.staff] && ['cond', 'gm', 'desk', 'house', 'am', 'look', 'worth'].every(k => num(f[k], 0, 100))) h.plaque = { n: p.n, was: [1, 2, 3, 4, 5].includes(p.was) ? p.was : 0, w: p.w, f: { t: f.t, cond: f.cond, flaw: f.flaw ? 1 : 0, staff: f.staff, gm: f.gm, desk: f.desk, house: f.house, am: f.am, plus: f.plus ? 1 : 0, look: f.look, worth: f.worth }, seen: p.seen ? 1 : 0 }; else delete h.plaque; }
  }
}
