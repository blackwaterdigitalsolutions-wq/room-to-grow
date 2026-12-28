// Room to Grow: the laws of the land, which you may break. Minimum pay, fire safety and recycling. Rules only, no page access.
// The local rules councils vote on are in hall.js and always apply. These three are the same in every city, and following them is your choice.
// Following costs a little every week. Ignoring one saves that, until an inspector calls: a fine that climbs, lower standing in that city, and from the third time on the hotel shuts for a week or two.
// Nobody loses a license, and you can go back to a law whenever you like. The odds and the next fine are always there to read before you choose.
// s.code = { seed, on: week the laws found you, big: 1 while you own enough hotels, next: week of the next letter, l: { law: week it starts }, all: { law: 1 follow, 0 ignore }, c: { city: { law: 0 or 1 } } where a city differs, r: { hotel id: { n: times caught, w: week of the last } }, paid: fines so far }
const CODE = {
  pay: { n: 'Minimum pay', d: 'Nobody in a hotel may earn less than the national minimum.', fx: 'Raises the lowest wages at every hotel.', part: (h, n) => runs(h) * T[h.t].staff * STAFF[h.staff].c * .025 },
  fire: { n: 'Fire safety', d: 'Every hotel needs working alarms, clear exits and a drill each month.', fx: 'Pays for alarm checks and drills.', part: (h, n) => runs(h) * T[h.t].fix * .035 },
  waste: { n: 'Recycling', d: 'Glass, paper and kitchen waste must be sorted and collected.', fx: 'Pays for sorting and pickup after every guest.', part: (h, n) => n * T[h.t].v * .035 } };
const CODEKEYS = Object.keys(CODE);
// need: hotels before the laws apply. wait: weeks from the letter to the first day. gap: weeks between letters. odds: chance in a week that one hotel is caught ignoring one law, and up is how much each warning adds to it
// fine: in weeks of what the law costs there. fade: weeks without trouble that take one warning off
const LAWS = { need: 3, wait: 8, gap: 40, odds: .006, up: .5, fine: [50, 100, 200], least: 1000, stand: [6, 12, 18], shut: 3, fade: 104 };
Object.assign(WEEKS, { shut: 1 });
const codeOn = (s, k) => !!s.code && !!s.code.big && s.code.l[k] <= s.week, codeKnown = (s, k) => !!s.code && Object.hasOwn(s.code.l, k);
const obeys = (s, c, k) => { const o = s.code.c[c]; return !!(o && Object.hasOwn(o, k) ? o[k] : s.code.all[k]); };
// what each law costs one hotel in a week with n nights sold, whether or not you follow it
const codePart = (h, k, n = h.nights || 0) => CODE[k].part(h, n);
function codeBill(s, h, n) { const out = {}; if (h.o !== 'you' || shut(h) || !s.code || !s.code.big) return out; const c = cityOf(h); for (const k of CODEKEYS) if (codeOn(s, k) && obeys(s, c, k)) out[k] = codePart(h, k, n); return out; }
const codeCost = (s, h, n) => sum(codeBill(s, h, n));
// ---------- the inspector ----------
const codeHits = (s, h) => s.code && s.code.r[h.id] ? s.code.r[h.id].n : 0;
const codeOdds = (s, h) => LAWS.odds * (1 + LAWS.up * Math.min(codeHits(s, h), LAWS.shut));
const lastOf = (a, n) => a[Math.min(n, a.length - 1)];
const codeFine = (s, h, k) => Math.max(LAWS.least, Math.round(codePart(h, k, Math.max(h.nights || 0, openRooms(h) * 3.5)) * lastOf(LAWS.fine, codeHits(s, h)) / 100) * 100);
const shutFor = n => n < LAWS.shut ? 0 : n === LAWS.shut ? 1 : 2; // weeks shut for being caught the nth time
const nextShut = (s, h) => shutFor(codeHits(s, h) + 1);
function caught(s, h, k) {
  const c = cityOf(h), fine = codeFine(s, h, k), n = codeHits(s, h) + 1, w = shutFor(n), t = hallOf(s, c);
  pay(s, fine); s.code.paid += fine; s.code.r[h.id] = { n, w: s.week }; if (t) t.st = clamp(t.st - lastOf(LAWS.stand, n - 1), 0, 100);
  if (w) h.work = { k: 'shut', w, paid: 0, counted: 1 };
  say(s, `An inspector caught ${h.name} breaking the ${CODE[k].n.toLowerCase()} law. The fine is ${usd(fine)}.${w ? ` The hotel is shut for ${w === 1 ? 'a week' : `${w} weeks`}.` : nextShut(s, h) ? ' Next time the hotel shuts.' : ''}`, 'bad');
}
// ---------- your choice ----------
// the operating officer can keep a law for you while a hotel in that city is one visit from being shut
Object.assign(EXEC.coo.jobs, { legal: ['Staying open', 'Goes back to following a law before an inspector can shut a hotel.'] });
const atRisk = (s, c) => mine(s).filter(h => cityOf(h) === c && nextShut(s, h)), keeper_ = s => { const x = s.hq && s.hq.exec.coo; return x && x.on.legal ? x : null; };
const codeHeld = (s, c) => keeper_(s) && atRisk(s, c)[0] || null;
// c is a city, or null for all of them and any you open later
function setCode(s, c, k, v) {
  const C = s.code; if (!codeKnown(s, k) || ![0, 1].includes(v)) return false;
  if (c === null) { C.all[k] = v; for (const i in C.c) { delete C.c[i][k]; if (!Object.keys(C.c[i]).length) delete C.c[i]; } return true; }
  if (!CITY[c] || !v && codeHeld(s, c)) return false; const o = C.c[c] = { ...C.c[c], [k]: v }; if (o[k] === C.all[k]) delete o[k]; if (!Object.keys(o).length) delete C.c[c]; return true;
}
const codeMixed = (s, k) => new Set(s.cities.map(c => obeys(s, c, k))).size > 1;
// everything a screen shows about one law, for one city or, with c null, for all of them
// save: a week. year: the chance of being caught within a year. visits: how often to expect it in a year. fine: from the least to the most a next visit could cost. close: hotels one visit from being shut
function codeView(s, c, k) {
  const hs = mine(s).filter(h => (c === null || cityOf(h) === c) && !(h.work && h.work.k === 'build')), f = hs.map(h => codeFine(s, h, k)), v = hs.reduce((a, h) => a + codeOdds(s, h), 0) * 52;
  return { k, hotels: hs.length, starts: Math.max(0, s.code.l[k] - s.week), obey: c === null ? s.cities.every(i => obeys(s, i, k)) : obeys(s, c, k), save: Math.round(hs.reduce((a, h) => a + codePart(h, k), 0)), year: 1 - hs.reduce((a, h) => a * (1 - codeOdds(s, h)) ** 52, 1), visits: v, fine: f.length ? [Math.min(...f), Math.max(...f)] : [0, 0], close: hs.filter(h => nextShut(s, h)) };
}
// hotels with a warning, or in a city where a law is being ignored
const codeRecord = (s, c) => mine(s).filter(h => cityOf(h) === c && codeHits(s, h)).sort((a, b) => codeHits(s, b) - codeHits(s, a)).map(h => ({ h, n: codeHits(s, h), next: nextShut(s, h), fades: Math.max(1, s.code.r[h.id].w + LAWS.fade - s.week) }));
// ---------- each week ----------
function codeWeek(s) {
  const C = s.code; C.big = mine(s).length >= LAWS.need ? 1 : 0; if (!C.on) { if (!C.big || !(s.hall.on > 0)) return; C.on = s.week; C.next = s.week + 2; }
  const own = new Set(mine(s).map(h => h.id)); for (const i in C.r) { const r = C.r[i]; if (!own.has(+i)) delete C.r[i]; else if (s.week - r.w >= LAWS.fade) { r.w = s.week; if (!--r.n) delete C.r[i]; } }
  for (const k of CODEKEYS) if (C.l[k] === s.week) say(s, `${CODE[k].n} is the law from today. ${C.all[k] && !codeMixed(s, k) ? 'You follow it.' : 'You are ignoring it.'}`);
  const k = CODEKEYS.find(k => !codeKnown(s, k)); if (k && C.big && s.week >= C.next && !s.ev && !s.over && s.co.you.cash >= 0) { C.l[k] = s.week + LAWS.wait; C.next = s.week + LAWS.gap; s.ev = { i: EVI('A new law'), x: { k } }; }
  if (!C.big) return; const x = keeper_(s);
  if (x) for (const c of s.cities) if (codeHeld(s, c)) for (const k of CODEKEYS) if (codeKnown(s, k) && !obeys(s, c, k)) { setCode(s, c, k, 1); note_(s, x, `went back to following the ${CODE[k].n.toLowerCase()} law in ${CITY[c].n}`); }
  for (const h of mine(s)) for (const k of CODEKEYS) if (!h.work && codeOn(s, k) && !obeys(s, cityOf(h), k) && rnd(C) < codeOdds(s, h)) caught(s, h, k); // nobody inspects a building site
}
const chanceSay = v => v.visits > 1.5 ? `Expect to be caught about ${Math.round(v.visits) === 2 ? 'twice' : `${Math.round(v.visits)} times`} a year` : `The chance of being caught within a year is ${Math.round(v.year * 100)}%`;
const fineSay = v => v.fine[0] === v.fine[1] ? usd(v.fine[0]) : `${usd(v.fine[0])} to ${usd(v.fine[1])}`;
// saves remember events by position. The next new event goes after this one
EV.push({ t: 'A new law', skip: 1, p: () => ({ name: 'Ottoline Reeve', face: 5120, bg: '#4a5a6a' }), f: () => null,
  b: (h, s, x) => { const v = codeView(s, null, x.k); return `"I inspect hotels. ${CODE[x.k].d} That is the law in ${v.starts} weeks. For you it costs about ${usd(v.save)} a week." You could ignore it. ${chanceSay(v)}, with a fine of ${fineSay(v)}. Fines climb each time, and the third time a hotel is caught, it shuts for a week. You can change your mind at city hall any time.`; },
  c: (h, s, x) => [['Follow it', s => { setCode(s, null, x.k, 1); }], ['Ignore it', s => { setCode(s, null, x.k, 0); }]] });
function codeStart(s) {
  const o = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, C = o(s.code), num = (x, lo, hi) => Number.isInteger(x) && x >= lo && x <= hi, set = x => Object.fromEntries(CODEKEYS.filter(k => Object.hasOwn(o(x), k) && [0, 1].includes(x[k])).map(k => [k, x[k]])), on = num(C.on, 1, s.week) ? C.on : 0;
  s.code = { seed: Number.isInteger(C.seed) ? C.seed : s.seed ^ 0x3b9d27, on, big: C.big === 1 ? 1 : 0, next: num(C.next, 0, s.week + LAWS.gap) ? C.next : s.week + 2, l: Object.fromEntries(CODEKEYS.filter(k => num(o(C.l)[k], 1, s.week + LAWS.wait)).map(k => [k, C.l[k]])), all: { pay: 1, fire: 1, waste: 1, ...set(C.all) }, c: {}, r: {}, paid: num(C.paid, 0, 1e12) ? C.paid : 0 };
  for (const c of towns(s)) { const x = set(o(C.c)[c]); if (Object.keys(x).length) s.code.c[c] = x; }
  for (const h of mine(s)) { const r = o(o(C.r)[h.id]); if (num(r.n, 1, 99) && num(r.w, 0, s.week)) s.code.r[h.id] = { n: r.n, w: r.w }; }
}
Object.assign(OPEN, { laws: s => s.mode === 'tycoon' || CODEKEYS.some(k => codeKnown(s, k)) }); Object.assign(LOCK, { laws: 'Opens when the first new law is announced. Small companies are left alone.' });
