// Room to Grow: the people who play for a club (#280, #281). Rules only, no drawing.
// Six key players, one for each position. Between seasons any of them can be swapped for somebody on the market. Nobody is sold without a
// replacement: a free youngster would fill the gap, and selling those would mint money.
// p = { k: skill 1 to 10, age, pay: a week from the whole club, mood: 0 to 100, name, face }. Money here is for the whole club, and you pay your share of it.
// The old three squad levels still stand in s.me.club.squad. They are what the general manager aims for, and each one is worth what it always was.
// c.die is dice of its own, so a game without a club, and everything else in a game with one, rolls as before.
const PLMID = 5, PLEDGE = .05, PLAIM = [3.6, 5, 6.8], PLMOOD = 60, PLLEAVE = 30, PLOLD = 37, PLTOP = 2, PLBUY = 1.05, PLSELL = .95, PLMARKET = 3, PLSPREAD = [1.2, .6, .1, -.2, -.6, -1.1];
const PLLAST = ['Quist', 'Sorrell', 'Vantongen', 'Okonjo', 'Brightwater', 'Tamsin', 'Kovalan', 'Dunmere', 'Adebiyi', 'Halloway', 'Mosswood', 'Petrakis', 'Bellamont', 'Rowntree', 'Zuberi', 'Lindgate', 'Osterby', 'Farrow', 'Calloway', 'Tennick'];
// what a player of this skill earns, and what another club would pay for them. Both are steeper at the top
const plPay = k => Math.round(100 + 39.1 * (k - PLMID) + 4 * (k - PLMID) ** 2) * 1e3;
const plFee = p => Math.round(52 * plPay(p.k) * clamp((PLOLD - p.age) / 10, .1, 1.5) / 1e4) * 1e4;
// how well they play: skill, a little more when happy and less when not
const plForm = p => p.k + clamp((p.mood - PLMOOD) / 40, -1, .5) * .8;
const mean_ = (a, f) => a.reduce((x, p) => x + f(p), 0) / a.length;
const squadEdge = c => c.pl ? Math.round((mean_(c.pl, plForm) - PLMID) * PLEDGE * 1e4) / 1e4 : SQUAD[c.squad].p;
// a week of wages on top of the usual, for the old 3.2% share, like every other cost in SQUAD
const squadCost = c => c.pl ? Math.round((c.pl.reduce((a, p) => a + p.pay, 0) - 6 * plPay(PLMID)) * OLD) || 0 : SQUAD[c.squad].c;
const plTrade = (s, k) => owns(s, k) && !inSeason(s, k);
const plFace = f => (f >> 2) % 5 === 3 ? f + 4 : f; // nobody in the lineup has gray hair yet
function plPerson(d, used, k, age) { // d: dice, used: names that are taken
  let n = rnd(d) * FIRST.length * PLLAST.length | 0; const at = () => `${FIRST[n % FIRST.length]} ${PLLAST[Math.floor(n / FIRST.length) % PLLAST.length]}`; while (used.includes(at())) n++;
  k = +clamp(k, 1, 10).toFixed(1); return { k, age, pay: plPay(k), mood: PLMOOD, name: at(), face: plFace(rnd(d) * 1e6 | 0) };
}
// a youngster from the club's own school takes an empty place
const plYouth = (d, used) => plPerson(d, used, 2.8 + rnd(d) * 1.8, 19 + (rnd(d) * 3 | 0));
// who is free to sign, on top of the players the other three clubs have: for each position a youngster and a star
function plMarket(s, k) { const c = clubAt(s, k), d = c.die; c.mk = [0, 1, 2, 3, 4, 5].map(() => []); for (const l of c.mk) { l.push(plPerson(d, lgNames(s), 3 + rnd(d) * 2, 19 + (rnd(d) * 4 | 0))); l.push(plPerson(d, lgNames(s), 6.5 + rnd(d) * 2.5, 25 + (rnd(d) * 7 | 0))); } }
// a club from before it had players: together exactly as good, and exactly as dear, as the squad level it had
function plFirst(s, k) {
  const c = clubAt(s, k), d = c.die = { seed: (s.seed ^ 0x51f0a7) >>> 0 }; c.pl = []; c.mk = [];
  for (const [, x] of PLSPREAD.map(x => [rnd(d), x]).sort((a, b) => a[0] - b[0])) c.pl.push(plPerson(d, lgNames(s), PLAIM[c.squad] + x, 22 + (rnd(d) * 11 | 0)));
  const want = SQUAD[c.squad].c / OLD + 6 * plPay(PLMID), f = want / c.pl.reduce((a, p) => a + p.pay, 0); c.pl.forEach(p => { p.pay = Math.round(p.pay * f); });
  if (!inSeason(s, k)) plMarket(s, k);
}
// ---------- swapping ----------
// j is a place on the market, or the key of the club that has the player. That club takes yours in return
const plOffers = (s, i, k) => plTrade(s, k) ? [...(clubAt(s, k).mk[i] || []).map((_, j) => j), ...rivalsOf(k)] : [];
function plSwap(s, i, j, k = 'team') { // what it would take. cost is your share of it, and below zero is money back
  const c = clubAt(s, k), from = isClub(j) && rivalsOf(k).includes(j) ? s.lg.t[j] : null, a = c.pl && c.pl[i], b = a && (from ? from.pl[i] : c.mk[i] && c.mk[i][j]); if (!b) return null;
  const x = clubOwn(s, k) * clubX(k), cost = Math.round((plFee(b) * PLBUY - plFee(a) * PLSELL) * x), o = clubP(s, k), get = { ...b, pay: plPay(b.k), mood: PLMOOD }; c.pl[i] = get; if (from) from.pl[i] = a; const wins = (clubP(s, k) - o) * GAMES; c.pl[i] = a; if (from) from.pl[i] = b;
  return { a, b: get, from: from ? j : '', cost, wins: Math.round(wins * 10) / 10 || 0, pay: Math.round((get.pay - a.pay) * 52 * x * clubInfl(s)), ok: plTrade(s, k) && s.me.cash >= cost };
}
function swapPlayer(s, i, j, who = 'you', k = 'team') {
  const v = isClub(k) && plSwap(s, i, j, k), c = v && clubAt(s, k); if (!v || !v.ok) return false; s.me.cash -= v.cost; c.pl[i] = v.b; if (v.from) s.lg.t[j].pl[i] = { ...v.a, pay: plPay(v.a.k), mood: PLMOOD }; else c.mk[i].splice(j, 1);
  c.log.unshift({ w: s.week, in: v.b.name, out: v.a.name, by: who === 'gm' ? 1 : 0 }); c.log.length = Math.min(c.log.length, 6); if (who !== 'gm' || v.b.k >= 8) say(s, `The ${CLUBS[k].s} signed ${v.b.name}. ${v.a.name} ${v.from ? `went to the ${CLUBS[j].s}` : 'moved on'}.`); return true;
}
const canRaisePl = p => p.pay * 1.1 <= plPay(p.k) * PLTOP;
function raisePlayer(s, i, k = 'team') { const p = isClub(k) && owns(s, k) && clubAt(s, k).pl && clubAt(s, k).pl[i]; if (!p || !canRaisePl(p)) return false; p.pay = Math.round(p.pay * 1.1); p.mood = Math.min(100, p.mood + 10); return true; }
function setClubGm(s, on, k = 'team') { if (!isClub(k) || !owns(s, k)) return false; clubAt(s, k).gm = on ? 1 : 0; return true; }
// ---------- the general manager ----------
// keeps pay fair, and makes one swap a week between seasons while it brings the team closer to what you asked for. Never spends more than a twentieth of your cash on one
function plGm(s, k) {
  const c = clubAt(s, k); for (const p of c.pl) p.pay = plPay(p.k); if (!plTrade(s, k)) return;
  const aim = PLAIM[c.squad], now = mean_(c.pl, p => p.k), off = Math.abs(now - aim); if (off < .15) return; let best = null;
  const x = clubOwn(s, k) * clubX(k) * 4e7; c.pl.forEach((p, i) => plOffers(s, i, k).forEach(j => { const v = plSwap(s, i, j, k), d = Math.abs(now + (v.b.k - p.k) / 6 - aim); if (v.ok && v.cost <= s.me.cash * .05 && off - d > .05) { const y = d + v.cost / x; if (!best || y < best.y) best = { y, i, j }; } }));
  if (best) swapPlayer(s, best.i, best.j, 'gm', k);
}
// ---------- time ----------
const plGrow = (age, r) => age < 25 ? .25 + r * .45 : age < 30 ? -.1 + r * .3 : age < 34 ? -.5 + r * .4 : -.9 + r * .5; // skill gained in a year at this age
function playersYear(s, k = 'team') { // when a season ends: a year older, some better, some worse, and some gone
  const c = clubAt(s, k), n = CLUBS[k].s;
  c.pl.forEach((p, i) => {
    const gone = p.age + 1 >= PLOLD ? 'old' : p.mood < PLLEAVE ? 'sad' : ''; p.age++; p.k = +clamp(p.k + plGrow(p.age, rnd(c.die)), 1, 10).toFixed(1);
    if (gone) { c.pl[i] = plYouth(c.die, lgNames(s)); say(s, gone === 'old' ? `${p.name} has retired from the ${n}. ${c.pl[i].name}, ${c.pl[i].age}, gets the place.` : `${p.name} was unhappy and left the ${n}. ${c.pl[i].name}, ${c.pl[i].age}, gets the place.`, gone === 'old' ? '' : 'bad'); }
  });
  plMarket(s, k);
}
function playersWeek(s, k = 'team') {
  const c = clubAt(s, k); if (!c.pl) plFirst(s, k); if (inSeason(s, k)) c.mk = []; if (c.gm) plGm(s, k);
  const [w, l] = inSeason(s, k) ? s.lg.t[k].r : [0, 0], run = w + l > 4 ? (w / (w + l) - .53) * 40 : 0; for (const p of c.pl) p.mood += (clamp(PLMOOD + (p.pay / plPay(p.k) - 1) * 80 + run, 0, 100) - p.mood) * .08;
}
// ---------- older and imported saves ----------
const plNum = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi, plName = n => typeof n === 'string' && /^[A-Z][a-z]+ [A-Z][a-z]+$/.test(n);
const plOk = p => !!p && typeof p === 'object' && plNum(p.k, 1, 10) && Number.isInteger(p.age) && plNum(p.age, 16, 60) && plNum(p.pay, 0, 5e6) && plNum(p.mood, 0, 100) && Number.isInteger(p.face) && plName(p.name);
const plTidy = p => ({ k: p.k, age: p.age, pay: p.pay, mood: p.mood, name: p.name, face: p.face });
function playersFix(s, c, k) { // c is the club as it was saved
  const m = clubAt(s, k); if (m === NOCLUB) return; m.gm = c.gm === 0 ? 0 : 1; if (!owns(s, k)) return;
  if (!(c.die && Number.isInteger(c.die.seed) && Array.isArray(c.pl) && c.pl.length === 6 && c.pl.every(plOk))) return plFirst(s, k);
  m.die = { seed: c.die.seed }; m.pl = c.pl.map(plTidy); if (!inSeason(s, k)) { if (Array.isArray(c.mk) && c.mk.length === 6 && c.mk.every(l => Array.isArray(l) && l.length <= PLMARKET && l.every(plOk))) m.mk = c.mk.map(l => l.map(plTidy)); else plMarket(s, k); }
  if (Array.isArray(c.log)) m.log = c.log.filter(x => x && Number.isInteger(x.w) && plName(x.in) && plName(x.out)).slice(0, 6).map(x => ({ w: x.w, in: x.in, out: x.out, by: x.by ? 1 : 0 }));
}
// what the screen shows
const playersView = (s, k = 'team') => { const c = clubAt(s, k), at = seasonAt(s, CLUBS[k].sp), open = plTrade(s, k); return { k, gm: !!c.gm, open, wait: open ? 52 - at : GAMES - at, log: c.log, list: (c.pl || []).map((p, i) => ({ ...p, i, pos: posOf(k)[i], fair: plPay(p.k), year: Math.round(p.pay * 52 * clubOwn(s, k) * clubX(k) * clubInfl(s)), sad: p.mood < 36, last: p.age + 1 >= PLOLD, raise: canRaisePl(p), offers: plOffers(s, i, k).map(j => ({ j, ...plSwap(s, i, j, k) })).sort((a, b) => a.b.k - b.b.k) })) }; };
