// node test/tools/delegate.mjs <player> <seeds> [years]   What handing the company over does to it, against playing it by hand (#469). The same twelve hotel company for everybody. Numbers in docs/BALANCE.md.
// all: eight executives with every job, and you say yes to whatever lands on the desk. no: the same, and you turn everything down. away: the same, and you never look. five: the five older seats only
// OFF=cio,cre.grow in front switches those jobs off, to see what each one is worth
// self: you do every one of those jobs yourself, never miss a week, make the best deal there is and pay nobody. That is as careful as a player can be
// hand: a careful player with nobody hired, who shops in every city, borrows half at most, and builds what pays. Any other name is a player from bots.mjs with nobody hired. Everybody gives the same sound answers to the calls that reach them
import { game as G } from '../load.mjs'; import { ready } from './ready.mjs'; import { bots } from './bots.mjs';
const hand = s => { bots.roam(s); bots.full(s); bots.builder(s); };
const FIVE = ['coo', 'cfo', 'cmo', 'cto', 'chro'];
export function start(seed) { const s = ready({ seed, week: 209, hotels: 12, away: 5, cash: 1.2e7, debt: 1.5e7, mgrs: true, cond: 78, rep: 66 }); s.hq.lv = 3; s.hq.floors = Array(8).fill(null); G.newExecs(s); return s; }
export function staff(s, rs = Object.keys(G.EXEC), lim = 3) { for (const r of rs) { G.hireExec(s, s.hq.pool.findIndex(p => p.r === r)); const x = s.hq.exec[r]; x.lim = lim; for (const j in G.EXEC[r].jobs) x.on[j] = (process.env.OFF || '').split(',').some(o => o === r || o === r + '.' + j) ? 0 : 1; } return s; }
// a seat that empties is filled again as soon as somebody turns up
export const refill = (s, rs = Object.keys(G.EXEC)) => { for (const r of rs) if (!s.hq.exec[r]) { const i = s.hq.pool.findIndex(p => p.r === r); if (i >= 0 && G.hireExec(s, i)) { s.hq.exec[r].lim = 3; for (const j in G.EXEC[r].jobs) s.hq.exec[r].on[j] = 1; } } };
const sound = s => { const t = G.EV[s.ev.i].t, k = G.CALLS[t], h = s.hotels.find(q => q.id === s.ev.h), n = G.evView(s).c.length; if (k) return Math.min(n - 1, k[2](h, s, s.ev.x)); const i = [...Array(n).keys()].find(i => G.callCost(s, i) === 0); return i || 0; };
export function play(who, seed, weeks = 1040, watch, s = start(seed)) {
  const rs = who === 'five' ? FIVE : Object.keys(G.EXEC), team = ['all', 'no', 'away', 'five', 'self'].includes(who); if (team) staff(s, rs); const at = [];
  for (let w = 0; w < weeks; w++) {
    if (who === 'self') for (const x of G.execs(s)) { x.k = 10; x.pay = 0; x.mood = 80; }
    if (team) { refill(s, rs); if (who !== 'away') for (const a of G.asksNow(s)) who === 'no' ? G.sayNo(s, a.r) : G.sayYes(s, a.r); } else (who === 'hand' ? hand : bots[who])(s);
    G.step(s); s.report = null; s.page = null; if (s.ev) { if (watch) watch(s); G.resolve(s, sound(s)); } else if (watch) watch(s); if (s.over === 'win' || s.over === 'time') s.over = null; if (s.over) break; if ((w + 1) % 260 === 0) at.push(Math.round(G.worth(s) / 1e6));
  }
  return { s, at, over: s.over };
}
if (process.argv[1] && process.argv[1].endsWith('delegate.mjs')) { const [, , who, seeds = '3', years = 20] = process.argv; for (const seed of seeds.split(',')) { const t = Date.now(), r = play(who, +seed, years * 52); console.log(`${who} seed ${seed}: $M after each 5 years ${r.at.join(', ')}${r.over ? `, ended: ${r.over} in week ${r.s.week}` : ''}. ${G.mine(r.s).length} hotels, cash $${Math.round(r.s.co.you.cash / 1e6)}M, owes ${Math.round(G.ltv(r.s) * 100)}%. ${Math.round((Date.now() - t) / 1e3)}s`); } }
