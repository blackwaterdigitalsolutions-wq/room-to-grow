// Room to Grow: twelve made-up clubs in twelve cities, in three sports, and the seasons they play (#281). Rules only, no drawing.
// The four clubs of a sport play each other nine times. Most wins takes the title. You can own one club in each sport, a share at a time (see world.js), and its
// players are in players.js. The Gulls keep the key they always had, 'team', with their club in s.me.club. The others are in s.me.clubs under their own key.
// s.lg = { die: dice of its own, t: { club: { r: [won, lost], ti: titles, a: how good its owner wants it, pl: its six players, or null while you own it } } }
// Nothing here touches a game without a club: the leagues play on their own dice and pay nobody.
// Saves store clubs by key, so never rename one. x: money next to baseball. start: the week of the year the season starts
const SPORT = {
  base: { n: 'Baseball', x: 1, start: 13, home: 'ballpark', pos: ['Pitcher', 'Catcher', 'Shortstop', 'First base', 'Center field', 'Closer'] },
  hoop: { n: 'Basketball', x: 1.4, start: 40, home: 'arena', pos: ['Point guard', 'Shooting guard', 'Small forward', 'Power forward', 'Center', 'Off the bench'] },
  foot: { n: 'Soccer', x: .6, start: 28, home: 'stadium', pos: ['Goalkeeper', 'Defender', 'Wing back', 'Midfielder', 'Winger', 'Striker'] } };
// c: the city, by its place in CITY. col: shirt and trim
const CLUBS = {
  team: { sp: 'base', c: 0, n: 'Avalon Gulls', col: ['#1c6d7a', '#c93a26'] }, dock: { sp: 'base', c: 4, n: 'Calder Stevedores', col: ['#2b3f55', '#e8a13a'] }, mesa: { sp: 'base', c: 6, n: 'Mesa Scorpions', col: ['#a8431f', '#f3d9a4'] }, rail: { sp: 'base', c: 7, n: 'Halden Conductors', col: ['#22552f', '#e0b64a'] },
  crown: { sp: 'hoop', c: 2, n: 'Kingsbridge Turrets', col: ['#7a1f2e', '#e6c15a'] }, owls: { sp: 'hoop', c: 3, n: 'Millbrook Night Owls', col: ['#3d3428', '#f0a23c'] }, volts: { sp: 'hoop', c: 12, n: 'Silver Bay Dynamos', col: ['#15607a', '#ffe14d'] }, sol: { sp: 'hoop', c: 14, n: 'Aurelia Sunbursts', col: ['#c9581b', '#ffe9b8'] },
  stag: { sp: 'foot', c: 1, n: 'Summit Stags', col: ['#1f5a3c', '#f4efe0'] }, surf: { sp: 'foot', c: 10, n: 'Brisa Breakers', col: ['#1f7fa8', '#ffd98a'] }, rover: { sp: 'foot', c: 11, n: 'Carrow Pipers', col: ['#4a4f58', '#d8432f'] }, reef: { sp: 'foot', c: 13, n: 'Coral Key Corsairs', col: ['#1d2a36', '#ff8a70'] } };
for (const k in CLUBS) CLUBS[k].s = CLUBS[k].n.split(' ').pop();
CLUBS.owls.s = 'Night Owls';
const LEAGUE = Object.fromEntries(Object.keys(SPORT).map(sp => [sp, Object.keys(CLUBS).filter(k => CLUBS[k].sp === sp)])), CLUBIN = Object.fromEntries(Object.keys(CLUBS).map(k => [CLUBS[k].c, k]));
for (const k in CLUBS) if (k !== 'team') { const C = CLUBS[k], S_ = SPORT[C.sp]; THING[k] = { n: 'The ' + C.n, c: Math.round(5e7 * S_.x), up: 0, f: 14, cat: 'team', g: .04, d: `${CITY[C.c].n}'s ${S_.n.toLowerCase()} club.` }; }
const LGAIM = [-1, -.3, .3, 1], LGROUND = [[[0, 1], [2, 3]], [[0, 2], [1, 3]], [[0, 3], [1, 2]]];
const isClub = k => typeof k === 'string' && Object.hasOwn(CLUBS, k), clubX = k => SPORT[CLUBS[k].sp].x, posOf = k => SPORT[CLUBS[k].sp].pos;
const seasonAt = (s, sp) => ((s.week - SPORT[sp].start) % 52 + 52) % 52; // 0 to 26 while they play. The season is summed up at 27
const myClub = (s, sp) => LEAGUE[sp].find(k => owns(s, k)), myClubs = s => Object.keys(SPORT).map(sp => myClub(s, sp)).filter(Boolean);
const rivalsOf = k => LEAGUE[CLUBS[k].sp].filter(r => r !== k);
const lineOf = (s, k) => owns(s, k) ? clubAt(s, k).pl || [] : s.lg.t[k].pl;
// how much better than an ordinary club: about 0. Yours counts the coach too
const clubEdge = (s, k) => owns(s, k) ? clubOdds(s, k) - .5 : squadEdge({ pl: s.lg.t[k].pl });
const beats = (s, a, b) => clamp(.5 + clubEdge(s, a) - clubEdge(s, b), .1, .9);
const clubP = (s, k) => s.lg ? rivalsOf(k).reduce((a, r) => a + clamp(clubOdds(s, k) - clubEdge(s, r), .1, .9), 0) / 3 : clubOdds(s, k); // chance to win a game, over a whole season
const standing = (s, sp) => LEAGUE[sp].map(k => ({ k, w: s.lg.t[k].r[0], l: s.lg.t[k].r[1] })).sort((a, b) => b.w - a.w || clubEdge(s, b.k) - clubEdge(s, a.k));
// how much more your hotels in a city draw because of your club there
const sportPull = (s, c) => { const k = CLUBIN[c]; return k && owns(s, k) ? clubDraw(s, k) : 0; };
const lgNames = s => [...s.lg ? Object.values(s.lg.t).flatMap(x => x.pl || []) : [], ...[s.me.club, ...Object.values(s.me.clubs || {})].flatMap(c => [...c.pl || [], ...(c.mk || []).flat()])].map(p => p.name);
// ---------- a new set of leagues ----------
function lgFirst(s) {
  const d = { seed: (s.seed ^ 0x6b1d35) >>> 0 }; s.lg = { die: d, t: {} };
  for (const sp in SPORT) {
    const aims = LGAIM.map(x => [rnd(d), x]).sort((a, b) => a[0] - b[0]).map(x => PLMID + x[1]);
    LEAGUE[sp].forEach((k, i) => { const t = s.lg.t[k] = { r: [0, 0], ti: 0, a: aims[i], pl: [] }; for (const x of PLSPREAD.map(x => [rnd(d), x]).sort((a, b) => a[0] - b[0])) t.pl.push(plPerson(d, lgNames(s), t.a + x[1], 21 + (rnd(d) * 12 | 0))); if (owns(s, k)) { t.pl = null; t.ti = clubAt(s, k).titles; } });
    // the games already played this season. The Gulls keep the record they had
    const n = Math.min(GAMES, seasonAt(s, sp) + 1), m = s.me.rec, had = sp === 'base' && owns(s, 'team') && m[0] + m[1] > 0; for (let i = 0; i < n; i++) for (const [a, b] of LGROUND[i % 3]) { const A = LEAGUE[sp][a], B = LEAGUE[sp][b], win = rnd(d) < (had && A === 'team' ? m[0] / (m[0] + m[1]) : beats(s, A, B)); s.lg.t[A].r[win ? 0 : 1]++; s.lg.t[B].r[win ? 1 : 0]++; }
    if (had) { const r = s.lg.t.team.r, out = Math.max(0, n - m[0] - m[1]), w = Math.round(r[0] / n * out); s.lg.t.team.r = [w + m[0], out - w + m[1]]; } // games from before they had one are filled in
  }
}
// ---------- a week ----------
function clubWeek(s) {
  if (!s.lg) lgFirst(s);
  for (const sp in SPORT) {
    const i = seasonAt(s, sp), my = myClub(s, sp), T = s.lg.t; let won = null; if (!i) for (const k of LEAGUE[sp]) T[k].r = [0, 0];
    if (my) clubReady(s, my);
    if (i < GAMES) for (const [a, b] of LGROUND[i % 3]) {
      let A = LEAGUE[sp][a], B = LEAGUE[sp][b]; if (B === my) [A, B] = [B, A]; const win = rnd(A === 'team' && my === A ? s : s.lg.die) < beats(s, A, B); T[A].r[win ? 0 : 1]++; T[B].r[win ? 1 : 0]++; if (A === my) won = win;
    }
    if (my) { clubMoney(s, my, won); if (my === 'team') s.me.rec = [...T.team.r]; }
    if (i === GAMES) lgEnd(s, sp);
  }
}
function lgEnd(s, sp) {
  const list = standing(s, sp), top = list[0].k, my = myClub(s, sp); if (list[0].w) s.lg.t[top].ti++;
  if (my) clubEnd(s, my, top);
  for (const k of LEAGUE[sp]) if (k !== my) { // every other club gets a year older too, and its owner puts right what went wrong
    const t = s.lg.t[k], d = s.lg.die; t.pl = t.pl.map(p => { const q = { ...p, age: p.age + 1 }; q.k = +clamp(p.k + plGrow(q.age, rnd(d)), 1, 10).toFixed(1); q.pay = plPay(q.k); return q.age >= PLOLD ? plYouth(d, lgNames(s)) : q; });
    for (let n = 0; n < 4; n++) { const m = mean_(t.pl, p => p.k), by = [...t.pl].sort((a, b) => a.k - b.k); if (m < t.a - .1) { const i = t.pl.indexOf(by[0]); t.pl[i] = plPerson(d, lgNames(s), clamp(by[0].k + (t.a - m) * 6, 3, 8.5), 24 + (rnd(d) * 5 | 0)); } else if (m > t.a + .3) { const i = t.pl.indexOf(by[5]); t.pl[i] = plYouth(d, lgNames(s)); } }
  }
}
// ---------- buying and selling ----------
// you take the club as it is. When you sell, the players stay behind
function clubTake(s, k) { const c = k === 'team' ? s.me.club = freshClub() : s.me.clubs[k] = freshClub(), t = s.lg.t[k]; c.die = { seed: rnd(s.lg.die) * 4294967296 | 0 }; c.pl = t.pl.map(p => ({ ...p, pay: plPay(p.k), mood: PLMOOD })); t.pl = null; c.titles = t.ti; const m = mean_(c.pl, p => p.k); c.squad = m < 4.3 ? 0 : m < 5.9 ? 1 : 2; if (k === 'team') s.me.rec = [...t.r]; if (!inSeason(s, k)) plMarket(s, k); }
function clubLeave(s, k) { const c = clubAt(s, k), t = s.lg.t[k]; t.pl = c.pl; t.ti = c.titles; if (k === 'team') { s.me.rec = [0, 0]; s.me.club = freshClub(); } else delete s.me.clubs[k]; }
// ---------- older and imported saves ----------
function lgFix(s) {
  const g = s.lg, count = v => Number.isInteger(v) && v >= 0 && v <= 999, fine = g && typeof g === 'object' && g.die && Number.isInteger(g.die.seed) && g.t && Object.keys(CLUBS).every(k => { const t = Object.hasOwn(g.t, k) && g.t[k]; return t && Array.isArray(t.r) && t.r.length === 2 && t.r.every(count) && count(t.ti) && Number.isFinite(t.a) && t.a >= 3 && t.a <= 7 && (owns(s, k) || Array.isArray(t.pl) && t.pl.length === 6 && t.pl.every(plOk)); });
  if (!fine) return lgFirst(s); s.lg = { die: { seed: g.die.seed }, t: Object.fromEntries(Object.keys(CLUBS).map(k => { const t = g.t[k]; return [k, { r: [...t.r], ti: t.ti, a: t.a, pl: owns(s, k) ? null : t.pl.map(plTidy) }]; })) };
}
// what the screen shows for a sport
function leagueView(s, sp) {
  const i = seasonAt(s, sp), my = myClub(s, sp), next = i < 26 ? i + 1 : i === 51 ? 0 : -1, foe = k => { const ks = LEAGUE[sp], j = ks.indexOf(k), g = LGROUND[next % 3].find(g => g.includes(j)); return ks[g[0] === j ? g[1] : g[0]]; };
  return { sp, my, on: i < GAMES, left: i < GAMES ? 26 - i : 0, wait: (52 - i) % 52, next: my && next >= 0 ? foe(my) : '', rows: standing(s, sp).map((r, n) => ({ ...r, n: n + 1, club: CLUBS[r.k], city: CITY[CLUBS[r.k].c].n, mine: r.k === my, skill: Math.round(mean_(lineOf(s, r.k), p => p.k) * 10) / 10, ti: r.k === my ? clubAt(s, r.k).titles : s.lg.t[r.k].ti })) };
}
Object.assign(OPEN, { hoop: OPEN.club, foot: OPEN.club }); Object.assign(LOCK, { hoop: LOCK.club, foot: LOCK.club });
