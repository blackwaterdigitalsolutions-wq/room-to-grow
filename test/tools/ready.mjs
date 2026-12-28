// Shared test helper: builds a clean, ready company without relying on a bot's dice roll.
// Leave balance tests, long random games, and saved-game bot replays on test/tools/bots.mjs.
import { game as G } from '../load.mjs';

export function ready(opts = {}) {
  const {
    seed = 3,
    rivals = 2,
    level = 'normal',
    scen = 'starlite',
    week = 100,
    hotels = 3,
    away = 0, // how many of those hotels are in the next city, which gets an office
    city = 0,
    cash = 2e7,
    debt = 0,
    mgrs = false,
    cond = 80,
    rep = 60,
    rateFactor = 1,
    doneAll = true,
    openCities = null,
  } = opts;
  const s = G.newGame(seed, level, scen, rivals);
  s.week = week;
  s.over = null;
  s.ev = null;
  s.report = null;
  s.told = 1; // past the four-year bet so it does not end mid-test
  s.hold = 0;
  s.late = 0;
  if (doneAll) s.done = [...G.GO.keys()];
  if (Array.isArray(openCities)) {
    for (const c of openCities) if (!s.cities.includes(c)) s.cities.push(c);
  }
  if (away && !s.cities.includes(city + 1)) s.cities.push(city + 1);
  const need = Math.max(0, hotels - G.mine(s).length);
  if (need > 0) {
    const pool = [
      ...s.hotels.filter(h => h.o === 'ind' && !h.work && G.cityOf(h) === city),
      ...s.hotels.filter(h => h.o === 'ind' && !h.work && G.cityOf(h) !== city && s.cities.includes(G.cityOf(h))),
      ...s.hotels.filter(h => h.o === 'ind' && !h.work && !s.cities.includes(G.cityOf(h))),
    ];
    const next = away ? pool.filter(h => G.cityOf(h) === city + 1).slice(0, away) : [];
    for (const h of [...pool.filter(h => !next.includes(h)).slice(0, need - next.length), ...next]) {
      h.o = 'you';
      h.ask = 0;
      h.flag = null;
      h.work = null;
      h.cool = 0;
    }
  }
  for (const h of G.mine(s)) {
    h.work = null;
    h.cond = cond;
    h.rep = rep;
    h.war = 0;
    if (rateFactor) h.rate = Math.round(G.fair(h) * rateFactor);
    h.occ = Math.min(1, Math.max(0, G.forecast(s, h, h.rate)));
    h.nights = h.occ * G.full(h);
    h.last = Math.round(G.profitAt(s, h, h.rate));
    if (mgrs) {
      const k = 5, pay = G.fairPay(k);
      h.gm = { name: `Alex ${h.id}`, k, pay, mood: 70, t: 'loyal', since: 1, weeks: 12, face: h.id, tr: 0, bon: 0, cut: 0 };
      h.mgr = true;
    }
  }
  s.co.you.cash = cash;
  s.co.you.debt = debt;
  delete s.bk;
  G.moneyStart(s);
  return G.migrate(JSON.parse(JSON.stringify(s)));
}
