// Simple players used to check the economy. They know sellers' lowest prices, so they beat most people.
import { game as G } from '../load.mjs';
const care = s => G.mine(s).forEach(h => { h.mgr = true; if (h.cond < 50 && !h.work && s.co.you.cash > G.workCost(s, h, 'refresh') + 3e4) G.doWork(s, h, 'refresh'); });
const buy = (s, share, keep, skipFlags) => {
  const c = s.co.you; for (let i = 0; i < 3; i++) if (G.stake(s) > G.CITY[i].open && c.cash > G.CITY[i].fee * 2) G.openCity(s, i);
  const list = s.hotels.filter(h => h.o !== 'you' && !(skipFlags && h.flag) && !h.cool && !h.work && s.cities.includes(G.cityOf(h))).map(h => ({ h, n: G.lowest(s, h) })).filter(x => x.n < 1.2 && G.noi(x.h) / G.value(x.h) > .055).sort((a, b) => a.n - b.n);
  for (const { h, n } of list) { const p = G.value(h) * (n + .01), loan = Math.min(p * share, G.room(s, [h])); if (p - loan < c.cash - keep) { G.offer(s, h, n + .01, share); break; } }
};
const amenities = s => G.mine(s).forEach(h => { if (h.work || h.cond < 55) return; const m = G.D[h.d].mix, a = Object.keys(G.AM).filter(k => G.AM[k].t <= h.t && !h.am.includes(k)).map(k => [k, G.AM[k].s.reduce((q, x, i) => q + x * m[i], 0) + G.AM[k].p]).sort((a, b) => b[1] - a[1])[0]; if (a && a[1] > .12 && s.co.you.cash > G.workCost(s, h, 'amen', a[0]) + 5e4) G.doWork(s, h, 'amen', a[0]); });
const team = s => { if (G.mine(s).length < 3) return; const i = s.pool.findIndex(p => !s.team[p.r] && p.k > 2); if (i >= 0) G.hire(s, i); };
const brand = s => { if (s.brand && G.flags(s).length >= G.flagMax(s)) return; if (G.canBrand(s) && s.co.you.cash > 75e3) G.launch(s, 'Test'); if (!s.brand) return; if (!s.brand.camp && s.brand.str < 62 && s.co.you.cash > G.campCost(s) + 1e5) G.campaign(s); for (const h of s.hotels) if (h.o === 'ind' && !h.flag && s.brand.str >= G.flagNeed(h)) G.askFlag(s, h); };
const extras = s => { G.mine(s).forEach(h => { h.surge = 20; }); s.bids.slice().forEach(b => { const h = s.hotels.find(x => x.id === b.h); if (b.rate > G.fair(h) * .68 || h.occ < .72) G.takeBid(s, b.id); }); };
export const bots = {
  idle: () => { }, tidy: care,
  steady: s => { care(s); amenities(s); extras(s); buy(s, .5, 15e4, true); team(s); brand(s); },
  reckless: s => { care(s); buy(s, 1, 5e4); },
  everything: s => { care(s); amenities(s); buy(s, 1, 9e4); team(s); brand(s); extras(s); if (G.canList(s)) G.goPublic(s, .25); for (const o of G.RIV) if (!s.co[o].gone && !s.co[o].cool) { const q = G.groupNeed(s, o) + .01, g = G.group(s, o); if (g.eq * q - G.room(s, g.hs, s.co[o].debt) < s.co.you.cash - 2e5) G.takeover(s, o, q); } } };
export function run(bot, seed, level = 'normal', story = 'starlite', weeks = 260, watch) {
  const s = G.newGame(seed, level, story); let win = 0, nw4 = null;
  for (let w = 0; w < weeks; w++) { bots[bot](s); G.step(s); s.report = null; if (s.ev) G.resolve(s, Math.min(G.evView(s).c.length - 1, G.rnd(s) < .6 ? 0 : 1)); if (watch) watch(s); if (w === 206) nw4 = G.stake(s); if (s.over === 'win') win = s.week; if (s.over === 'win' || s.over === 'time') s.over = null; if (s.over) break; }
  return { s, win, bust: s.over === 'bust', worth: nw4 ?? G.stake(s) };
}
