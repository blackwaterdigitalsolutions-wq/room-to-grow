// Room to Grow: team leads. The people who run the front desk, the rooms and the kitchen of one hotel. Rules only, no drawing.
// h.crew[post] is a person or null. s.crew holds people looking for work, its own dice, and whether managers look after leads.
// Its own dice (rnd(s.crew)) mean a game that never hires a lead plays out exactly as it would have without this file.
const POST = {
  desk: { n: 'Front desk lead', d: 'A better reputation.', fx: k => { const v = +(k * .6).toFixed(1); return `Reputation ${v.toFixed(1)} point${v === 1 ? '' : 's'} higher`; }, up: 'warm' },
  house: { n: 'Head housekeeper', d: 'Rooms wear out slower and supplies go further.', fx: k => `Rooms wear out ${Math.round(k * 3)}% slower, supplies cost ${Math.round(k * 1.5)}% less`, up: 'handy' },
  chef: { n: 'Head chef', d: 'More food and bar income, and a better reputation.', fx: k => { const v = +(k * .25).toFixed(1); return `Food and bar income up ${Math.round(k * 4)}%, reputation ${v.toFixed(1)} point${v === 1 ? '' : 's'} higher`; }, up: 'social' } };
const KITCHEN = ['bfast', 'dine', 'roof', 'ball'], cooks = h => h.am.some(k => KITCHEN.includes(k)); // a chef needs somewhere to cook
const PAST = {
  desk: ['Ran the desk on a cruise ship.', 'Speaks four languages, one of them loudly.', 'Used to direct school plays.', 'Has never forgotten a face.', 'Drove a night bus for six years.', 'Once found a guest\'s lost parrot.'],
  house: ['Can make a bed in ninety seconds.', 'Kept a hospital spotless for ten years.', 'Raised five kids. Nothing scares them.', 'Folds towels into swans, on request.', 'Was a ship\'s quartermaster.', 'Carries a stain chart at all times.'],
  chef: ['Learned to cook on a fishing boat.', 'Left a famous kitchen over a soup.', 'Makes one perfect pie. Then others.', 'Grew up above a bakery.', 'Fed two hundred on a mountain once.', 'Will not serve a tomato in winter.'] };
const pastOf = p => PAST[p.r][p.face % PAST[p.r].length];
// p.pay is what someone asks to run a post in a small motel. A bigger or grander hotel is a bigger job, so it pays more there
const leadPay = k => (100 + k * 30) * priceNow, jobSize = h => Math.max(1, h.rooms * T[h.t].m / 31), payAt = (h, p) => Math.round(p.pay * jobSize(h) / 10) * 10;
const postsOf = h => Object.keys(POST).filter(r => r !== 'chef' || cooks(h) || h.crew && h.crew.chef), leadOf = (h, r) => h.crew && h.crew[r] || null, leads = h => Object.keys(POST).map(r => leadOf(h, r)).filter(Boolean);
const LOWMOOD = 36, RISE = 5; // below LOWMOOD people do half the job. At skill RISE, after a quarter here, they can run a hotel
const doing = (h, r) => { const p = leadOf(h, r); return !p || h.o !== 'you' || shut(h) || r === 'chef' && !cooks(h) ? 0 : p.k * (p.mood < LOWMOOD ? .5 : 1); };
const crewRep = h => doing(h, 'desk') * .6 + doing(h, 'chef') * .25, crewWear = h => 1 - doing(h, 'house') * .03, crewSupply = h => 1 - doing(h, 'house') * .015;
const crewFood = h => doing(h, 'chef') * .04 * h.am.reduce((a, k) => a + (KITCHEN.includes(k) ? (AM[k].inc || (k === 'bfast' ? .25 : 0)) * amUp(h, k) : 0), 0) * T[h.t].m; // more for each night sold
const crewPay = h => leads(h).reduce((a, p) => a + payAt(h, p), 0);
// ---------- finding people ----------
function leadPerson(s, r, k, c = s.crew) { k = +clamp(k, 1, 10).toFixed(1); return { r, name: FIRST[rnd(c) * FIRST.length | 0] + ' ' + LAST[rnd(c) * LAST.length | 0], face: rnd(c) * 1e6 | 0, k, pay: Math.round(leadPay(k) * (.9 + rnd(c) * .25) / 10) * 10, mood: 68 }; }
const drawLeads = (s, dice) => ['desk', 'desk', 'house', 'house', 'chef', 'chef'].map(r => leadPerson(s, r, 2 + rnd(dice) * 5, dice));
const newLeads = s => { s.crew.pool = rename(s, drawLeads(s, s.crew)); };
const leadFee = (h, p) => payAt(h, p) * 3, canPost = (h, r) => h.o === 'you' && !!POST[r] && !leadOf(h, r) && postsOf(h).includes(r) && !(h.work && h.work.k === 'build');
const seat = (s, h, p) => { h.crew = { ...h.crew, [p.r]: { ...p, since: s.week, weeks: 0 } }; };
function hireLead(s, h, i) { const p = s.crew.pool[i]; if (!p || !canPost(h, p.r) || s.co.you.cash < leadFee(h, p)) return false; s.co.you.cash -= leadFee(h, p); seat(s, h, p); s.crew.pool.splice(i, 1); say(s, `${p.name} joined ${h.name} as ${POST[p.r].n.toLowerCase()}.`, 'good'); return true; }
// someone who already works there steps up: nothing to pay today, and a lot to learn. Always the same skill, so there is no reason to try again for a better one
const FLOOR = 1.5;
function stepUp(s, h, r) { if (!canPost(h, r)) return false; const [p] = rename(s, [leadPerson(s, r, FLOOR)]); p.pay = Math.round(leadPay(FLOOR) / 10) * 10; p.mood = 80; seat(s, h, p); say(s, `${p.name} stepped up as ${POST[r].n.toLowerCase()} at ${h.name}.`, 'good'); return true; }
// ---------- keeping them ----------
const schoolCost = p => Math.round((1500 + p.k * 700) * priceNow);
const schoolSkill = k => Math.min(10, k + .9 * (1 - k / 12));
const schoolGain = (s, h, r) => { const p = leadOf(h, r); return !p || shut(h) || r === 'chef' && !cooks(h) ? 0 : leadGain(s, h, r, schoolSkill(p.k)) - leadGain(s, h, r, p.k); };
const schoolReady = (s, h, r) => { const p = leadOf(h, r); return !!p && !p.tr && p.k < 7 && s.week >= (p.schoolAt || 0) && !shut(h) && (r !== 'chef' || cooks(h)); };
const autoSchool = (s, h, r) => schoolReady(s, h, r) && schoolGain(s, h, r) * 104 >= schoolCost(leadOf(h, r));
function schoolLead(s, h, r, automatic = false) { const p = leadOf(h, r); if (!p || p.tr || p.k >= 10 || s.co.you.cash < schoolCost(p)) return false; const cost = schoolCost(p); s.co.you.cash -= cost; if (automatic && s.led) s.led.training = (s.led.training || 0) + cost; p.tr = 3; p.schoolAt = s.week + 13; return true; }
function treatLead(s, h, r) { const p = leadOf(h, r); if (!p || p.bon > s.week || s.co.you.cash < leadFee(h, p)) return false; s.co.you.cash -= leadFee(h, p); p.bon = s.week + 8; p.mood = Math.min(100, p.mood + 18); return true; }
function raiseLead(s, h, r) { const p = leadOf(h, r); if (!p) return false; p.pay = Math.round(p.pay * 1.1); p.mood = Math.min(100, p.mood + 10); return true; }
function dropLead(s, h, r) { const p = leadOf(h, r); if (!p) return false; h.crew[r] = null; h.rep = Math.max(0, h.rep - 1); say(s, `${p.name} left ${h.name}.`); return true; }
// the way up: from a post to running a hotel, and from there to a department (promote in life.js)
const canRise = p => !!p && p.k >= RISE && (p.weeks || 0) >= TENURE, openDesks = s => mine(s).filter(h => !h.gm && !(h.work && h.work.k === 'build'));
function riseLead(s, h, r, to) {
  const p = leadOf(h, r); if (!canRise(p) || !to || to.gm || to.o !== 'you') return false; const k = +clamp(p.k * .75, 1, 8).toFixed(1);
  h.crew[r] = null; to.gm = { name: p.name, face: p.face, r: 'ops', k, t: POST[r].up, pay: Math.round(fairPay(k) * .95 / 10) * 10, mood: 82, since: s.week, weeks: 0, rose: POST[r].n }; to.mgr = true; s.crew.rose = (s.crew.rose || 0) + 1; say(s, `${p.name} went from ${POST[r].n.toLowerCase()} to running ${to.name}.`, 'good'); return true;
}
// extra dollars a week from a lead of skill k in this post, before their pay, once guests have noticed
function leadGain(s, h, r, k) {
  const was = h.crew, rep = h.rep, best = c => { h.crew = c; h.rep = clamp(rep + crewRep(h) - now, 0, 100); return yearly(s, () => bestRate(s, h)); }, now = crewRep(h), rest = { ...was, [r]: null };
  if (shut(h)) return 0; const x = best({ ...rest, [r]: { r, k, mood: 60, pay: 0 } }) - best({ ...rest }); h.crew = was; h.rep = rep;
  return Math.round(x + (r === 'house' ? (.08 + .24 * h.occ) * k * .03 * h.rooms * T[h.t].ref / 60 : 0)); // slower wear means a refresh comes later
}
// ---------- each week ----------
const setLeads = (s, on) => { s.crew.run = on ? 1 : 0; };
const handled = (s, h) => !!(s.crew.run && h.gm); // this hotel's manager looks after the leads
function crewWeek(s) {
  const c = s.crew, applicants = monthlyCandidates(s, c, s.week % 6 === 3, 0x62a5c719, dice => drawLeads(s, dice));
  if (applicants) c.pool = rename(s, applicants); const got = []; levelsWeek(s);
  for (const h of mine(s)) {
    if (handled(s, h) && !(h.work && h.work.k === 'build')) managerCares(s, h, got);
    for (const r in POST) {
      const p = leadOf(h, r); if (!p) continue; p.weeks = (p.weeks || 0) + 1; p.k = Math.min(10, p.k + .014 * (1 - p.k / 11));
      if (p.tr && !--p.tr) { p.k = schoolSkill(p.k); p.schoolAt = Math.max(p.schoolAt || 0, s.week + 10); p.mood = Math.min(100, p.mood + 6); say(s, `${p.name} finished training.`, 'good'); }
      const want = clamp(55 + (p.pay / leadPay(p.k) - 1) * 90 + (h.last > 0 ? 8 : -12) + STAFFMOOD[h.staff] + staffCare(s) + (h.gm ? (h.gm.mood - 50) * .1 + (has(h, 'warm') ? 4 : 0) : 0) - (h.work ? 4 : 0) - (r === 'chef' && !cooks(h) ? 30 : 0), 0, 100); p.mood += (want - p.mood) * .07;
      if (p.mood < 18) { h.crew[r] = null; h.rep = Math.max(0, h.rep - 2); say(s, `${p.name} quit as ${POST[r].n.toLowerCase()} at ${h.name}.`, 'bad'); }
      else if (p.k > 5 && p.mood < 64 && !(p.safe > s.week) && rnd(c) < .012 * benKeep(s)) wooed(s, h, r);
    }
  }
  if (got.length) say(s, `${got.length === 1 ? got[0] : `Your managers filled ${got.length} posts. ${got[0]}`}.`, 'good');
  const talk = mine(s).flatMap(h => shut(h) ? [] : Object.keys(CHAT).filter(r => doing(h, r)).map(r => ({ h, r }))); // now and then a lead brings you something
  if (!s.ev && talk.length && s.week >= c.next && rnd(c) < .08) { const { h, r } = talk[rnd(c) * talk.length | 0]; c.next = s.week + 20; s.ev = { i: EVI(CHAT[r]), h: h.id }; }
}
// a manager fills one empty post at a time, and only when the person would earn their pay
function managerCares(s, h, got) {
  const c = s.co.you, fair_ = k => leadPay(k) * jobSize(h), r = (s.week + h.id) % 4 ? null : postsOf(h).find(r => !leadOf(h, r));
  if (r && canPost(h, r) && !shut(h)) { const k = 1.5 + h.gm.k * .4 + rnd(s.crew); if (c.cash - fair_(k) * 4 > SAFE && leadGain(s, h, r, k) > fair_(k) * 1.1) { const [p] = rename(s, [leadPerson(s, r, k)]); c.cash -= leadFee(h, p); seat(s, h, p); got.push(`${h.gm.name.split(' ')[0]} hired ${p.name} as ${POST[r].n.toLowerCase()} at ${h.name}`); } }
  for (const r in POST) { const p = leadOf(h, r); if (!p) continue; if (p.mood < 48 && p.pay < leadPay(p.k) * 1.3) raiseLead(s, h, r); else if (c.cash - schoolCost(p) > SAFE * 3 && (s.week + h.id) % 13 === 0 && autoSchool(s, h, r)) schoolLead(s, h, r, true); }
}
// ---------- staffing levels, left to the managers (#645) ----------
// s.crew.lvl: 1 when they may set them. Off until the player asks, and no dice, so a game that ignores it plays out the same
// Each manager looks once a month and picks what earns the most once guests have noticed, never lean. More staff also needs LVLWK weeks of the extra pay, and of what the company is losing, in the bank above SAFE
const LVLWK = 13, LVLMIN = 100, setLevels = (s, on) => { s.crew.lvl = on ? 1 : 0; }, levelled = (s, h) => !!(s.crew.lvl && h.gm && h.o === 'you');
// what the manager would do here today: to a level, more pay a week, more profit a week, and wait when the cash is not there. null: nothing to change. held: extra pay other managers took on this week
function levelPlan(s, h, held = 0) {
  if (!levelled(s, h) || shut(h) || h.work) return null; const v = staffView(s, h), now = v[h.staff], to = v[1].profit >= v[2].profit ? 1 : 2, gain = v[to].profit - now.profit, pay = v[to].pay - now.pay; if (to === h.staff || gain < LVLMIN) return null;
  const need = SAFE + (pay + held + Math.max(0, -operatingNet(s))) * LVLWK; return { to, pay, gain, need, wait: to > h.staff && (!!s.hold || !!s.late || s.co.you.cash < need) };
}
function levelsWeek(s) {
  if (!s.crew.lvl) return; const did = []; let held = 0;
  for (const h of mine(s)) { if ((s.week + h.id) % 4) continue; const p = levelPlan(s, h, held); if (!p || p.wait) continue; h.staff = p.to; held += Math.max(0, p.pay); did.push(`${h.gm.name.split(' ')[0]} ${p.pay > 0 ? 'hired more staff' : 'cut back the staff'} at ${h.name}, now ${STAFF[p.to].n.toLowerCase()}. Pay is ${usd(Math.abs(p.pay))} a week ${p.pay > 0 ? 'higher' : 'lower'}, and profit should end up about ${usd(Math.round(p.gain / 100) * 100)} a week higher`); }
  if (did.length) say(s, `${did.length === 1 ? did[0] : `Your managers changed the staffing at ${did.length} hotels. ${did[0]}`}.`, 'good');
}
// a rival calls. A manager who looks after the leads matches the offer. Otherwise it is up to you
function wooed(s, h, r) {
  const o = recruiter(s), p = leadOf(h, r); if (!o) return;
  if (handled(s, h)) { p.pay = matched(p); p.mood = Math.min(100, p.mood + 12); p.safe = s.week + 26; say(s, `${CO[o]} wanted ${p.name}. ${h.gm.name} matched the offer.`); return; }
  if (!s.ev) { p.safe = s.week + 26; s.ev = { i: EVI('Someone wants to hire your people'), h: h.id, x: { r, o } }; }
}
const matched = p => Math.round(p.pay * 1.2), counter = (h, p) => payAt(h, { pay: matched(p) });
const gone_ = (s, h, r, o) => { const p = leadOf(h, r); if (!p) return; h.crew[r] = null; say(s, `${CO[o]} hired ${p.name} away from ${h.name}.`, 'bad'); };
// ---------- what they bring you ----------
const CHAT = { desk: 'Two guests, one suite', house: 'An envelope in room 14', chef: 'The chef wants a new menu' };
const lead_ = (h, r) => h && leadOf(h, r) || { r, name: 'Your old ' + POST[r].n.toLowerCase(), face: 1, k: 1, mood: 50, pay: 0 }; // they may be gone from a saved game
const call_ = r => h => ({ name: lead_(h, r).name, face: lead_(h, r).face, bg: '#2f7f86' }), mood_ = (p, x) => { p.mood = clamp(p.mood + x, 0, 100); };
// saves remember events by position. The next new event goes after these four
EV.push(
  { t: 'Someone wants to hire your people', skip: 1, f: () => null, p: (h, s, x) => call_(x.r)(h), b: (h, s, x) => `"${CO[x.o]} offered me ${usd(counter(h, lead_(h, x.r)))} a week. I like it at ${h.name}. I would rather hear it from you before I answer."`,
    c: (h, s, x) => { const p = lead_(h, x.r), q = leadFee(h, p); return [[`Match it, ${usd(counter(h, p))} a week`, s => { p.pay = matched(p); mood_(p, 14); say(s, `${p.name} is staying at ${h.name}.`, 'good'); }],
      ...s.co.you.cash > q ? [[`Pay a ${usd(q)} bonus and hope they stay`, s => { pay(s, q); if (rnd(s.crew) < .55) { mood_(p, 10); say(s, `${p.name} is staying at ${h.name}.`, 'good'); } else gone_(s, h, x.r, x.o); }]] : [], ['Wish them luck and bake a cake', s => { gone_(s, h, x.r, x.o); leads(h).forEach(q => mood_(q, 8)); }]]; } },
  { t: CHAT.desk, skip: 1, f: () => null, p: call_('desk'), b: h => `"Two couples at ${h.name}, one suite. One is on their honeymoon. The other booked it first, and has started to cry."`,
    c: h => { const p = lead_(h, 'desk'); return [[`Pay for a suite across town, ${usd(h.rate * 4)}`, s => { pay(s, h.rate * 4); h.rep += 3; mood_(p, 6); say(s, 'Both couples sent flowers to the front desk.', 'good'); }], ['First come, first served', () => { h.rep -= 2; mood_(p, -6); }],
      [`Let ${p.name.split(' ')[0]} sort it out`, s => { if (rnd(s.crew) < .35 + p.k * .06) { h.rep += 5; p.k = Math.min(10, p.k + .3); mood_(p, 8); say(s, `${p.name} got the two couples to share a table. They are friends now.`, 'good'); } else { h.rep -= 4; say(s, 'Both couples left. So did the suite\'s bathrobes.', 'bad'); } }]]; } },
  { t: CHAT.house, skip: 1, f: () => null, p: call_('house'), b: h => `"Room 14 at ${h.name} checked out Sunday. There was an envelope under the mattress with $4,200 in it, and no name."`,
    c: h => { const p = lead_(h, 'house'); return [['Track down the guest, $300', s => { pay(s, 300); h.rep += 4; mood_(p, 6); say(s, 'It was her rent money. She told everyone she knows.', 'good'); }],
      ['Let the housekeepers share it', s => { leads(h).forEach(q => mood_(q, 10)); if (rnd(s.crew) < .4) { pay(s, 4200); h.rep -= 6; say(s, 'The guest came back for the envelope. You paid it out of your own till.', 'bad'); } }], ['Lock it in the safe and wait', () => { mood_(p, -3); }]]; } },
  { t: CHAT.chef, skip: 1, f: () => null, p: call_('chef'), b: h => `"I want to throw out the whole menu at ${h.name} and start again. New plates too. It will cost ${usd(h.rooms * 70 * priceNow)}. Nobody dreams about meatloaf."`,
    c: h => { const p = lead_(h, 'chef'); return [['Burn the old menus', s => { pay(s, h.rooms * 70 * priceNow); if (rnd(s.crew) < .4 + p.k * .055) { h.rep += 7; p.k = Math.min(10, p.k + .4); mood_(p, 14); say(s, `People cross town to eat at ${h.name}.`, 'good'); } else { h.rep -= 3; mood_(p, -4); say(s, 'The new menu had foam on everything. Guests asked for the meatloaf.', 'bad'); } }], ['Keep the meatloaf', () => { mood_(p, -9); }]]; } });
// ---------- goals and badges, added at the end because saves store goals by position ----------
GO.push({ t: 'Fill every post at one hotel', h: 'Open a hotel, then Staff. Hire leads, or let someone who works there step up.', r: 0, go: 'people', p: s => Math.max(0, ...mine(s).map(h => leads(h).length / postsOf(h).length)) });
ORDER.splice(ORDER.indexOf(13), 0, GO.length - 1);
BADGE.push(['ladder', 'Up from the floor', 'Promote a team lead to run a hotel', s => !!(s.crew && s.crew.rose)]);
// ---------- older and imported saves ----------
function crewStart(s) {
  const C = s.crew && typeof s.crew === 'object' ? s.crew : {}, num = (x, lo, hi) => Number.isFinite(x) && x >= lo && x <= hi, wk = x => num(x, 0, 1e6);
  const man = (p, r) => !p || typeof p !== 'object' || !Object.hasOwn(POST, p.r) || r && p.r !== r || typeof p.name !== 'string' || !/^[A-Za-z' .-]{2,40}$/.test(p.name) || !num(p.face, 0, 1e7) || !num(p.k, 0, 10) || !num(p.pay, 0, 1e5) || !num(p.mood, 0, 100) ? null
    : { r: p.r, name: p.name, face: p.face, k: p.k, pay: p.pay, mood: p.mood, ...Object.fromEntries(['since', 'weeks', 'tr', 'bon', 'safe', 'home', 'certw', 'schoolAt'].filter(q => wk(p[q])).map(q => [q, p[q]])), ...p.cert === 'gm' ? { cert: 'gm' } : {}, ...p.up === 'housekeeping' ? { up: p.up } : {} };
  for (const h of s.hotels) if (h.crew) h.crew = h.o === 'you' && typeof h.crew === 'object' ? Object.fromEntries(Object.keys(POST).map(r => [r, man(h.crew[r], r)])) : null;
  s.crew = { seed: Number.isInteger(C.seed) ? C.seed : s.seed ^ 0x3c6ef3, run: C.run ? 1 : 0, lvl: C.lvl ? 1 : 0, next: wk(C.next) ? C.next : s.week + 8, rose: wk(C.rose) ? C.rose : 0, pool: Array.isArray(C.pool) ? C.pool.map(p => man(p)).filter(Boolean).slice(0, 6) : [] };
  if (!Array.isArray(C.pool)) newLeads(s);
}
