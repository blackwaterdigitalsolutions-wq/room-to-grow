// Room to Grow: what you do with your own money. Fixing up and renting out homes, running the ball club, and gifts with your name on them.
// ---------- homes ----------
// Work is priced against what the home cost. ADDS of it goes into the home's value, and each step lifts rent and fame.
const RENO = [{ n: 'New kitchen and greenery', c: .15, w: 6 }, { n: 'Glass garden room', c: .25, w: 10 }], ADDS = .85, YIELD = .06, LIFT = .25, LEAVE = 4;
const isHome = k => !!THING[k] && THING[k].cat === 'home', homesOf = s => Object.keys(THING).filter(k => isHome(k) && owns(s, k));
const renoOf = (s, k) => { const x = s.me.things[k]; return x && isHome(k) && !x.work && !x.let ? RENO[x.up || 0] || null : null; };
const renoCost = (s, k) => { const r = renoOf(s, k); return r ? Math.round(THING[k].c * r.c / 100) * 100 : 0; };
const rentAt = (s, k, up) => Math.round(THING[k].c * YIELD / 52 * (1 + LIFT * up) * econ(s) / 10) * 10, homeRent = (s, k) => rentAt(s, k, s.me.things[k].up || 0);
const thingFame = (s, k) => { const x = s.me.things[k], t = THING[k]; return t.f * (1 + LIFT * (x.up || 0)) * (x.let ? .5 : 1); };
function renovate(s, k) { const c = renoCost(s, k), x = s.me.things[k]; if (!c || s.me.cash < c) return false; s.me.cash -= c; x.add = (x.add || 0) + Math.round(c * ADDS); x.work = RENO[x.up || 0].w; return true; }
function letHome(s, k) { const x = s.me.things[k]; if (!x || !isHome(k) || x.work || x.let) return false; x.let = 1; return true; }
// tenants need notice, so moving back in costs you four weeks of rent
function moveBack(s, k) { const x = s.me.things[k]; if (!x || !x.let) return false; const c = homeRent(s, k) * LEAVE; if (s.me.cash < c) return false; s.me.cash -= c; x.let = 0; return true; }
function homesWeek(s) {
  for (const k of homesOf(s)) { const x = s.me.things[k]; if (x.let) s.me.cash += personalIncome(s, 'rent', homeRent(s, k)); if (x.work && !--x.work) { x.up = (x.up || 0) + 1; say(s, `The work on your ${THING[k].n.replace(/^(.)(?!ingsbridge)/, c => c.toLowerCase())} is finished.`, 'good'); } }
}
// ---------- the Avalon Gulls ----------
// p: added chance to win each game, fans: where the crowd settles, c: weekly cost on top of the usual
const COACH = [{ n: 'Steady', p: 0, fans: 0, d: 'No surprises.' }, { n: 'Teacher', p: -.02, fans: 0, d: 'A little worse now. Better each season, for three seasons.' }, { n: 'Showman', p: -.02, fans: 14, d: 'Loses a bit more, but the crowd loves it.' }];
const SQUAD = [{ n: 'Rookies', p: -.07, c: -9e3, d: 'Cheap and hopeful.' }, { n: 'Regulars', p: 0, c: 0, d: 'A fair team at a fair price.' }, { n: 'Stars', p: .09, c: 16e3, d: 'They win, and they know it.' }];
const TICKET = [{ n: 'Cheap', m: .82, fans: 16 }, { n: 'Fair', m: 1, fans: 0 }, { n: 'Dear', m: 1.2, fans: -18 }];
const PARK = [3e6, 6e6], PARKW = 12, SEATS = .15, GAMES = 27, PRIZE = 4e5, freshClub = () => ({ coach: 0, squad: 1, tix: 1, fans: 50, young: 0, park: 0, work: 0, titles: 0, last: null, gm: 1, die: null, pl: null, mk: [], log: [] });
// every function takes the club's key last. Without one it means the Gulls
const NOCLUB = freshClub(), clubAt = (s, k = 'team') => k === 'team' ? s.me.club : s.me.clubs && s.me.clubs[k] || NOCLUB;
// A real club costs about a billion, so you buy in one share at a time. The first share puts you in charge. You get your part of
// every dollar the club makes, loses, wins or builds with. The numbers here are for a share of OLD, which is what buying the club meant before
const CLUB = 1e9, CLUBG = .04, SHARE = .05, OLD = .032, clubOwn = (s, k = 'team') => owns(s, k) ? s.me.things[k].own || OLD : 0, clubPart = (s, k = 'team') => (clubOwn(s, k) || SHARE) / OLD * clubX(k);
const clubWorth = (s, k = 'team') => { const c = clubAt(s, k); return (CLUB * Math.pow(1 + CLUBG, s.week / 52) + PARK.slice(0, c.park + (c.work ? 1 : 0)).reduce((a, b) => a + b, 0) / OLD * ADDS) * clubX(k); };
const shareNext = (s, k = 'team') => Math.min(SHARE, 1 - clubOwn(s, k)), clubPrice = (s, k = 'team') => Math.round(clubWorth(s, k) * shareNext(s, k) / 1e4) * 1e4;
// one club in each sport
const clubFree = (s, k) => { const my = myClub(s, CLUBS[k].sp); return !my || my === k; };
function buyClub(s, k = 'team') {
  if (!isClub(k) || !clubFree(s, k)) return false; const p = clubPrice(s, k), had = clubOwn(s, k); if (shareNext(s, k) < 1e-6 || s.me.cash < p) return false; const own = +Math.min(1, had + SHARE).toFixed(4); s.me.cash -= p;
  if (had) s.me.things[k].own = own; else { clubTake(s, k); s.me.things[k] = { w: s.week, own }; } say(s, had ? `You own ${sharePc(s, k)} of the ${CLUBS[k].n} now.` : `You bought ${sharePc(s, k)} of the ${CLUBS[k].n}, and you run the club.`, 'good'); return true;
}
const clubInfl = s => s.infl?.p || 1;
const sharePc = (s, k = 'team') => `${+(clubOwn(s, k) * 100).toFixed(1)}%`, clubPrize = (s, k = 'team') => Math.round(PRIZE * clubPart(s, k) * clubInfl(s));
const inSeason = (s, k = 'team') => seasonAt(s, CLUBS[k].sp) < GAMES;
const clubOdds = (s, k = 'team') => { const c = clubAt(s, k); return clamp(.53 + COACH[c.coach].p + squadEdge(c) + c.young * .03, .2, .8); }; // against an ordinary club. clubP() knows the real ones
const clubDraw = (s, k = 'team') => .02 + .04 * clubAt(s, k).fans / 100; // extra guests in its own city
const clubGate = (s, win, k = 'team') => { const c = clubAt(s, k); return (win ? 9e4 : 25e3) * TICKET[c.tix].m * (.6 + .8 * c.fans / 100) * (1 + SEATS * c.park) * clubPart(s, k) * clubInfl(s); };
const crowd = (s, k = 'team') => { const c = clubAt(s, k); return clamp(50 + (clubOdds(s, k) - .53) * 130 + COACH[c.coach].fans + TICKET[c.tix].fans, 5, 100); };
// what a year should bring in at today's settings, once the crowd has settled
const clubYear = (s, k = 'team') => { const c = clubAt(s, k), f = c.fans, p = clubP(s, k); c.fans = crowd(s, k); const x = GAMES * (p * clubGate(s, true, k) + (1 - p) * clubGate(s, false, k)) - ((52 - GAMES) * 3e4 + 52 * squadCost(c)) * clubPart(s, k) * clubInfl(s); c.fans = f; return Math.round(x); };
// each choice for the club, with what it does from here: games won, how full the stands get, and your money in a year. Nothing is changed
const clubView = (s, o, k = 'team') => { const c = clubAt(s, k), was = c[o], pl = c.pl; if (o === 'squad') c.pl = null; const out = ({ coach: COACH, squad: SQUAD, tix: TICKET })[o].map((x, i) => { c[o] = i; const r = { wins: Math.round(clubP(s, k) * GAMES), fans: Math.round(crowd(s, k)), year: clubYear(s, k) }; c[o] = was; return r; }); c.pl = pl; return out; };
// the coach and the players are signed before the season. Ticket prices can change any week
function setClub(s, o, i, k = 'team') { const l = { coach: COACH, squad: SQUAD, tix: TICKET }[o]; if (!l || !l[i] || !isClub(k) || !owns(s, k) || o !== 'tix' && inSeason(s, k)) return false; const c = clubAt(s, k); if (o === 'coach' && i !== c.coach) c.young = 0; c[o] = i; return true; }
const parkCost = (s, k = 'team') => { const c = clubAt(s, k); return c.work ? 0 : Math.round((PARK[c.park] || 0) * clubPart(s, k)); };
function growPark(s, k = 'team') { if (!isClub(k)) return false; const x = parkCost(s, k); if (!x || !owns(s, k) || s.me.cash < x) return false; s.me.cash -= x; clubAt(s, k).work = PARKW; return true; }
// a week at a club of yours, in three parts. leagues.js plays the games in between
function clubReady(s, k) { const c = clubAt(s, k); if (c.work && !--c.work) { c.park++; say(s, `The new stand at the ${CLUBS[k].s}' ${SPORT[CLUBS[k].sp].home} is open.`, 'good'); } playersWeek(s, k); }
function clubMoney(s, k, won) { const m = s.me, c = clubAt(s, k); m.cash -= squadCost(c) * clubPart(s, k) * clubInfl(s); m.cash += won === null ? -3e4 * clubPart(s, k) * clubInfl(s) : clubGate(s, won, k); c.fans += (crowd(s, k) - c.fans) * .06; }
function clubEnd(s, k, champ) {
  const m = s.me, c = clubAt(s, k), [w, l] = s.lg.t[k].r; if (w + l) {
    const title = champ === k, good = w > l + 2, hero = [...c.pl].sort((a, b) => b.k - a.k)[0], why = good && hero.k >= 7 ? ` ${hero.name} carried them.` : squadEdge(c) < -.04 && !good ? ' The team needed help.' : c.young > 1 && good ? ' The young players grew up.' : c.coach === 2 && !good ? ' At least it was fun to watch.' : '';
    say(s, `The ${CLUBS[k].s} finished ${w} and ${l}.${title ? ` They are champions, and your part of the prize is ${usd(clubPrize(s, k))}.` : ` The title went to the ${CLUBS[champ].s}.`}${why}${good && !title ? ' The whole city is in a good mood.' : ''}`, title || good ? 'good' : ''); if (title) { c.titles++; m.cash += clubPrize(s, k); } m.glow += title ? 18 : good ? 12 : 0;
    if (c.coach === 1) c.young = Math.min(3, c.young + 1); c.last = [w, l]; if (k === 'team') m.rec = [0, 0]; playersYear(s, k);
  }
}
// ---------- gifts ----------
// one of each per city, paid by you or by the company. f: fame that never fades, rep: how much better every hotel you own there does with guests. The bigger ones, and the foundation, are in giving.js
const GIFTS = { school: { n: 'Scholarship', c: 3e5, f: 2, rep: 1, d: 'Sends ten students to college every year.' }, library: { n: 'Library', c: 15e5, f: 5, rep: 1.5, d: 'Warm, free and open late.' }, wing: { n: 'Hospital wing', c: 6e6, f: 11, rep: 2.5, d: 'Forty beds, all with a window.' } };
const gave = (s, c, k) => s.me.gifts.includes(c + k) || coGave(s, c, k), giftList = (s, c) => Object.keys(GIFTS).filter(k => gave(s, c, k));
const giftRep = (s, c) => s.me && s.me.gifts && giftCount(s) ? giftList(s, c).reduce((a, k) => a + GIFTS[k].rep, 0) + fundRep(s) : fundRep(s), giftFame = s => towns(s).reduce((a, c) => a + giftList(s, c).reduce((x, k) => x + GIFTS[k].f * (coGave(s, c, k) ? COFAME : 1), 0), 0) + fundFame(s);
// whoever paid has the name on it. With no city, it is the name it would have if you paid
const giftName = (s, k, c) => `${c !== undefined && coGave(s, c, k) ? firmTag(s) : s.founder.n ? s.founder.n.split(' ').pop() : s.founder.co || 'Innkeeper'} ${GIFTS[k].as || GIFTS[k].n.replace(/ w/, ' W')}`;
const give2 = (s, c, k) => giveGift(s, c, k, 'me');
// ---------- older saves, and saves that were tampered with ----------
function worldStart(s) {
  const m = s.me, int = (v, hi, d = 0) => Number.isInteger(v) && v >= 0 && v <= hi ? v : d, c = m.club && typeof m.club === 'object' ? m.club : {};
  const read = c => ({ ...freshClub(), coach: int(c.coach, 2), squad: int(c.squad, 2, 1), tix: int(c.tix, 2, 1), fans: Number.isFinite(c.fans) ? clamp(c.fans, 0, 100) : 50, young: int(c.young, 3), park: int(c.park, PARK.length), work: int(c.work, PARKW), titles: int(c.titles, 999), last: Array.isArray(c.last) && c.last.length === 2 && c.last.every(Number.isInteger) ? c.last : null });
  const cs = m.clubs && typeof m.clubs === 'object' && !Array.isArray(m.clubs) ? m.clubs : {}, got = {}; m.club = read(c); m.clubs = {};
  for (const k in CLUBS) if (owns(s, k)) { if (got[CLUBS[k].sp]) { delete m.things[k]; continue; } got[CLUBS[k].sp] = 1; if (k !== 'team') m.clubs[k] = read(Object.hasOwn(cs, k) && cs[k] && typeof cs[k] === 'object' ? cs[k] : {}); }
  m.gifts = [...new Set(Array.isArray(m.gifts) ? m.gifts : [])].filter(g => { const m = typeof g === 'string' && /^(\d{1,2})([a-z]+)$/.exec(g); return !!m && !!CITY[+m[1]] && String(+m[1]) === m[1] && Object.hasOwn(GIFTS, m[2]); });
  for (const k in m.things) { const x = m.things[k]; if (x.p !== undefined && !(x.p >= .1 && x.p <= 1e3)) delete x.p; if (x.up !== undefined) x.up = int(x.up, RENO.length); if (x.work !== undefined) x.work = int(x.work, 10); if (x.let !== undefined) x.let = x.let ? 1 : 0; if (x.add !== undefined) x.add = Number.isFinite(x.add) ? clamp(x.add, 0, THING[k].c) : 0; if (isClub(k)) { x.own = Number.isFinite(x.own) && x.own > 0 ? Math.min(1, x.own) : OLD; delete x.add; } }
  playersFix(s, c, 'team'); for (const k in m.clubs) playersFix(s, Object.hasOwn(cs, k) && cs[k] || {}, k); lgFix(s);
}
