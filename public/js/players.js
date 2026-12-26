// Room to Grow: the people who play for your ball club (#280). Rules only, no drawing.
// Six key players, one for each position. Between seasons any of them can be swapped for somebody on the market. Nobody is sold without a
// replacement: a free youngster would fill the gap, and selling those would mint money.
// p = { k: skill 1 to 10, age, pay: a week from the whole club, mood: 0 to 100, name, face }. Money here is for the whole club, and you pay your share of it.
// The old three squad levels still stand in s.me.club.squad. They are what the general manager aims for, and each one is worth what it always was.
// c.die is dice of its own, so a game without a club, and everything else in a game with one, rolls as before.
const POS = ['Pitcher', 'Catcher', 'Shortstop', 'First base', 'Center field', 'Closer'];
const PLMID = 5, PLEDGE = .05, PLAIM = [3.6, 5, 6.8], PLMOOD = 60, PLLEAVE = 30, PLOLD = 37, PLTOP = 2, PLBUY = 1.05, PLSELL = .95, PLMARKET = 3;
const PLLAST = ['Quist', 'Sorrell', 'Vantongen', 'Okonjo', 'Brightwater', 'Tamsin', 'Kovalan', 'Dunmere', 'Adebiyi', 'Halloway', 'Mosswood', 'Petrakis', 'Bellamont', 'Rowntree', 'Zuberi', 'Lindgate', 'Osterby', 'Farrow', 'Calloway', 'Tennick'];
// what a player of this skill earns, and what another club would pay for them. Both are steeper at the top
const plPay = k => Math.round(100 + 39.1 * (k - PLMID) + 4 * (k - PLMID) ** 2) * 1e3;
const plFee = p => Math.round(52 * plPay(p.k) * clamp((PLOLD - p.age) / 10, .1, 1.5) / 1e4) * 1e4;
// how well they play: skill, a little more when happy and less when not
const plForm = p => p.k + clamp((p.mood - PLMOOD) / 40, -1, .5) * .8;
const mean_ = (a, f) => a.reduce((x, p) => x + f(p), 0) / a.length;
const squadEdge = c => c.pl ? Math.round((mean_(c.pl, plForm) - PLMID) * PLEDGE * 1e4) / 1e4 : SQUAD[c.squad].p;
// a week of wages on top of the usual, for the old 3.2% share, like every other cost in SQUAD
const squadCost = c => c.pl ? Math.round((c.pl.reduce((a, p) => a + p.pay, 0) - POS.length * plPay(PLMID)) * OLD) || 0 : SQUAD[c.squad].c;
const plTrade = s => owns(s, 'team') && !inSeason(s);
const plFace = f => (f >> 2) % 5 === 3 ? f + 4 : f; // nobody in the lineup has gray hair yet
function plPerson(c, k, age) {
  const d = c.die, used = [...c.pl || [], ...(c.mk || []).flat()].map(p => p.name); let n = rnd(d) * FIRST.length * PLLAST.length | 0;
  const at = () => `${FIRST[n % FIRST.length]} ${PLLAST[Math.floor(n / FIRST.length) % PLLAST.length]}`; while (used.includes(at())) n++;
  k = +clamp(k, 1, 10).toFixed(1); return { k, age, pay: plPay(k), mood: PLMOOD, name: at(), face: plFace(rnd(d) * 1e6 | 0) };
}
// a youngster from the club's own school takes an empty place
const plYouth = c => plPerson(c, 2.8 + rnd(c.die) * 1.8, 19 + (rnd(c.die) * 3 | 0));
// who other clubs would let go: for each position a youngster, a steady hand and a star
const plMarket = c => { c.mk = POS.map(() => []); for (const l of c.mk) l.push(plPerson(c, 3 + rnd(c.die) * 2, 19 + (rnd(c.die) * 4 | 0)), plPerson(c, 4.5 + rnd(c.die) * 2, 26 + (rnd(c.die) * 6 | 0)), plPerson(c, 6.5 + rnd(c.die) * 2.5, 25 + (rnd(c.die) * 7 | 0))); };
// the first six: together exactly as good, and exactly as dear, as the squad level the club had
function plFirst(s) {
  const c = s.me.club; c.die = { seed: (s.seed ^ 0x51f0a7) >>> 0 }; c.pl = []; c.mk = [];
  const by = [1.2, .6, .1, -.2, -.6, -1.1].map(x => [rnd(c.die), x]).sort((a, b) => a[0] - b[0]);
  for (const [, x] of by) c.pl.push(plPerson(c, PLAIM[c.squad] + x, 22 + (rnd(c.die) * 11 | 0)));
  const want = SQUAD[c.squad].c / OLD + POS.length * plPay(PLMID), f = want / c.pl.reduce((a, p) => a + p.pay, 0); c.pl.forEach(p => { p.pay = Math.round(p.pay * f); });
  if (!inSeason(s)) plMarket(c);
}
// ---------- swapping ----------
function plSwap(s, i, j) { // what it would take to swap your player for one on the market. cost is your share of it, and below zero is money back
  const c = s.me.club, a = c.pl && c.pl[i], b = a && c.mk[i] && c.mk[i][j]; if (!b) return null;
  const cost = Math.round((plFee(b) * PLBUY - plFee(a) * PLSELL) * clubOwn(s)), o = clubOdds(s); c.pl[i] = b; const wins = (clubOdds(s) - o) * GAMES; c.pl[i] = a;
  return { a, b, cost, wins: Math.round(wins * 10) / 10 || 0, pay: Math.round((b.pay - a.pay) * 52 * clubOwn(s)), ok: plTrade(s) && s.me.cash >= cost };
}
function swapPlayer(s, i, j, who = 'you') {
  const v = plSwap(s, i, j), c = s.me.club; if (!v || !v.ok) return false; s.me.cash -= v.cost; c.pl[i] = v.b; c.mk[i].splice(j, 1);
  c.log.unshift({ w: s.week, in: v.b.name, out: v.a.name, by: who === 'gm' ? 1 : 0 }); c.log.length = Math.min(c.log.length, 6); if (who !== 'gm' || v.b.k >= 8) say(s, `The Gulls signed ${v.b.name}. ${v.a.name} moved on.`); return true;
}
const canRaisePl = p => p.pay * 1.1 <= plPay(p.k) * PLTOP;
function raisePlayer(s, i) { const p = owns(s, 'team') && s.me.club.pl && s.me.club.pl[i]; if (!p || !canRaisePl(p)) return false; p.pay = Math.round(p.pay * 1.1); p.mood = Math.min(100, p.mood + 10); return true; }
function setClubGm(s, on) { if (!owns(s, 'team')) return false; s.me.club.gm = on ? 1 : 0; return true; }
// ---------- the general manager ----------
// keeps pay fair, and makes one swap a week between seasons while it brings the team closer to what you asked for. Never spends more than a twentieth of your cash on one
function plGm(s) {
  const c = s.me.club; for (const p of c.pl) p.pay = plPay(p.k); if (!plTrade(s)) return;
  const aim = PLAIM[c.squad], now = mean_(c.pl, p => p.k), off = Math.abs(now - aim); if (off < .15) return; let best = null;
  c.mk.forEach((l, i) => l.forEach((b, j) => { const v = plSwap(s, i, j), d = Math.abs(now + (b.k - c.pl[i].k) / POS.length - aim); if (v.ok && v.cost <= s.me.cash * .05 && off - d > .05) { const x = d + v.cost / clubOwn(s) / 4e7; if (!best || x < best.x) best = { x, i, j }; } }));
  if (best) swapPlayer(s, best.i, best.j, 'gm');
}
// ---------- time ----------
const plGrow = (age, r) => age < 25 ? .25 + r * .45 : age < 30 ? -.1 + r * .3 : age < 34 ? -.5 + r * .4 : -.9 + r * .5; // skill gained in a year at this age
function playersYear(s) { // when a season ends: a year older, some better, some worse, and some gone
  const c = s.me.club;
  c.pl.forEach((p, i) => {
    const gone = p.age + 1 >= PLOLD ? 'old' : p.mood < PLLEAVE ? 'sad' : ''; p.age++; p.k = +clamp(p.k + plGrow(p.age, rnd(c.die)), 1, 10).toFixed(1);
    if (gone) { c.pl[i] = plYouth(c); say(s, gone === 'old' ? `${p.name} has retired from the Gulls. ${c.pl[i].name}, ${c.pl[i].age}, gets the place.` : `${p.name} was unhappy and left the Gulls. ${c.pl[i].name}, ${c.pl[i].age}, gets the place.`, gone === 'old' ? '' : 'bad'); }
  });
  plMarket(c);
}
function playersWeek(s) {
  const c = s.me.club; if (!c.pl) plFirst(s); if (inSeason(s)) c.mk = []; if (c.gm) plGm(s);
  const [w, l] = s.me.rec, run = w + l > 4 ? (w / (w + l) - .53) * 40 : 0; for (const p of c.pl) p.mood += (clamp(PLMOOD + (p.pay / plPay(p.k) - 1) * 80 + run, 0, 100) - p.mood) * .08;
}
// ---------- older and imported saves ----------
function playersFix(s, c) { // c is the club as it was saved
  const m = s.me.club, num = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi, ok = p => p && typeof p === 'object' && num(p.k, 1, 10) && Number.isInteger(p.age) && num(p.age, 16, 60) && num(p.pay, 0, 5e6) && num(p.mood, 0, 100) && Number.isInteger(p.face) && typeof p.name === 'string' && /^[A-Z][a-z]+ [A-Z][a-z]+$/.test(p.name);
  const tidy = p => ({ k: p.k, age: p.age, pay: p.pay, mood: p.mood, name: p.name, face: p.face }); m.gm = c.gm === 0 ? 0 : 1; m.die = null; m.pl = null; m.mk = []; m.log = [];
  if (!owns(s, 'team')) return; const good = c.die && Number.isInteger(c.die.seed) && Array.isArray(c.pl) && c.pl.length === POS.length && c.pl.every(ok); if (!good) return plFirst(s);
  m.die = { seed: c.die.seed }; m.pl = c.pl.map(tidy); if (!inSeason(s)) { if (Array.isArray(c.mk) && c.mk.length === POS.length && c.mk.every(l => Array.isArray(l) && l.length <= PLMARKET && l.every(ok))) m.mk = c.mk.map(l => l.map(tidy)); else plMarket(m); }
  const nm = n => typeof n === 'string' && /^[A-Z][a-z]+ [A-Z][a-z]+$/.test(n); if (Array.isArray(c.log)) m.log = c.log.filter(x => x && Number.isInteger(x.w) && nm(x.in) && nm(x.out)).slice(0, 6).map(x => ({ w: x.w, in: x.in, out: x.out, by: x.by ? 1 : 0 }));
}
// what the screen shows
const playersView = s => { const c = s.me.club; return { gm: !!c.gm, open: plTrade(s), log: c.log, list: (c.pl || []).map((p, i) => ({ ...p, i, pos: POS[i], fair: plPay(p.k), year: Math.round(p.pay * 52 * clubOwn(s)), sad: p.mood < 36, last: p.age + 1 >= PLOLD, raise: canRaisePl(p), offers: (c.mk[i] || []).map((_, j) => ({ j, ...plSwap(s, i, j) })) })) }; };
