// Room to Grow: how hard the executives put spare money to work (#819), and the list of what is still waiting. Rules only, no drawing.
// hunger: 0 while the company has nothing much to spare, 1 when far more sits idle than the hotels could need. Idle is what is left after the reserve, taxes and debts due (idle in chiefs.js),
// so all of this is 0, and nothing changes, until ten million is spare. HUNGRY.from: where it starts. full: how much more fills it, or that share of the hotels if they are worth more
const HUNGRY = { from: 1e7, full: 3e7, part: .3 };
const hunger = s => !calm_(s) ? 0 : clamp((idle(s) - HUNGRY.from) / Math.max(HUNGRY.full, port(s) * HUNGRY.part), 0, 1);
// what changes with it. Every one of these is the old number at 0
const looksAt = g => 1 + Math.round(g * 5); // hotels looked at in one go
const sitesMost = (s, g = hunger(s)) => Math.max(1, Math.ceil(mine(s).length * (.25 + .25 * g))); // hotels with builders in at once
const tiredMost = (s, g = hunger(s)) => Math.max(1, Math.ceil(mine(s).length * (1 + g / 2) / 3)); // the same, refreshes counted
const GROWBACK = g => .16 - .06 * g, AMENBACK = g => 156 * (1 + g), BUYBACK = (s, g) => Math.max(.075 - .015 * g, rateOf(s) + .01 - .03 * g), LOTBACK = g => 7 + 5 * g, FULLAT = g => .72 - .07 * g, TIRED = g => 15 * g;
// the yearly limit that grows with spare money: a million, as before, and then three tenths of what is idle over ten million
const SCALED = .3, limOf = (s, x) => LIM[x.lim].up ? Math.max(LIM[x.lim].y, Math.floor((idle(s) - HUNGRY.from) * SCALED / 1e4) * 1e4) : LIM[x.lim].y;
// ---------- jobs worth doing ----------
// what the property chief would build at one hotel, the best first. most: the dearest they would look at
function growJobs(s, h, most, g = 0, seen = null) { // seen: see workGain in life.js
  const o = []; if (fits(h, 'upgrade') && workCost(s, h, 'upgrade') <= most) { const p = upgradePlan(s, h); if (p && p.gain > 0) { const bill = workBill(s, h, 'upgrade') + p.cost; o.push({ k: 'upgrade', a: undefined, g: p.gain, y: p.gain * 52 / bill }); } }
  if (h.occ > FULLAT(g)) for (const a of [40, 20]) if (fits(h, 'wing', a) && workCost(s, h, 'wing', a) <= most) { const n = workGain(s, h, 'wing', a, false, seen); if (n > 0) o.push({ k: 'wing', a, g: n, y: n * 52 / workBill(s, h, 'wing', a) }); break; }
  return o.sort((a, b) => b.y - a.y);
}
// and what the product chief would add or improve there, back: the longest it may take to pay for itself, in weeks
const amenJobs = (s, h, back) => Object.keys(AM).filter(k => AM[k].t <= h.t && (h.am.includes(k) ? amUp(h, k) === 1 : h.am.length < T[h.t].am)).map(k => ({ k, j: h.am.includes(k) ? 'better' : 'amen' })).map(o => ({ ...o, c: workCost(s, h, o.j, o.k), g: workGain(s, h, o.j, o.k) })).filter(o => o.g > 0 && o.c / o.g < back).sort((p, q) => p.c / p.g - q.c / q.g);
// ---------- the list ----------
const WHOSE = { refresh: ['coo', 'care'], upgrade: ['cre', 'grow'], wing: ['cre', 'grow'], amen: ['cto', 'amen'], better: ['cto', 'amen'] }, SLOWEST = 12; // years. Slower than this is not worth a line
// the next job at one hotel: tired rooms first, then what pays back soonest. y: what it earns in a year on its bill
function nextJob(s, h) {
  if (h.work || shut(h)) return null; if (h.cond < 55 + TIRED(1)) return { h: h.id, k: 'refresh', a: undefined, c: workCost(s, h, 'refresh'), g: Math.max(0, workGain(s, h, 'refresh')), y: 0 };
  const a = amenJobs(s, h, SLOWEST * 52)[0], b = growJobs(s, h, Infinity, 1)[0], l = [a && { k: a.j, a: a.k, g: a.g, y: a.g * 52 / a.c }, b].filter(o => o && o.y >= 1 / SLOWEST).sort((p, q) => q.y - p.y)[0]; return l ? { h: h.id, c: workCost(s, h, l.k, l.a), ...l } : null;
}
// why a job has not started, or '' when it is only waiting its turn. In the order a player would have to clear them
function jobWait(s, o) {
  const h = hotelBy(s, o.h), [r, j] = WHOSE[o.k], x = s.hq.exec[r], g = hunger(s), q = s.hq.asks[r], busy = mine(s).filter(h => h.work).length;
  if (!x) return 'seat'; if (!x.on[j]) return 'job'; if (!calm_(s)) return 'crisis'; if (q && q.k === 'work' && q.a[0] === o.h) return 'desk'; if (s.hq.nope[moveKey('work', [o.h, o.k, o.a])] > s.week) return 'no';
  if (o.c > (r === 'cre' ? idle(s) * .4 : spare(s))) return 'cash'; if (o.k === 'refresh' ? h.cond >= 55 + TIRED(g) : r === 'cre' ? o.y < GROWBACK(g) || o.k === 'wing' && h.occ <= FULLAT(g) : 52 / o.y >= AMENBACK(g)) return o.k === 'refresh' ? 'fine' : 'slow';
  if (o.c > soloMax(s, x)) return q ? 'queue' : 'line'; if (o.c > execLeft(s, x)) return 'limit'; if (o.k === 'refresh' ? busy >= tiredMost(s, g) : r === 'cre' && siteBusy(s)) return 'crew'; return '';
}
const backlog = s => mine(s).map(h => nextJob(s, h)).filter(Boolean).sort((a, b) => (b.k === 'refresh') - (a.k === 'refresh') || b.y - a.y);
// your own word for the whole list: every job in it, best first, while the money over the reserve lasts and half the hotels stay open for business
function startable(s, list) { let cash = Math.min(spare(s), idle(s)), n = Math.ceil(mine(s).length / 2) - mine(s).filter(h => h.work).length; return calm_(s) ? list.filter(o => { const h = hotelBy(s, o.h); if (!h || h.work || shut(h) || !fits(h, o.k, o.a) || o.c > cash || n < 1) return false; cash -= o.c; n--; return true; }) : []; }
function startAll(s, list) { let n = 0; for (const o of startable(s, list)) if (doWork(s, hotelBy(s, o.h), o.k, o.a)) n++; if (n) say(s, `Work starts at ${n === 1 ? 'one hotel' : n + ' hotels'} from your list.`, 'good'); return n; }
// ---------- growing ----------
const buyable = (s, g = hunger(s)) => s.hotels.filter(h => h.o === 'ind' && !h.cool && !h.work && s.cities.includes(cityOf(h)) && !s.hq.nope['buy,' + h.id] && !cityFull(s, cityOf(h), [h]) && noi(h) / value(h) > BUYBACK(s, g) * .8);
const nextCity = s => [...CITY.keys()].filter(c => c < s.towns && !s.cities.includes(c) && !locked(s, c)).sort((a, b) => officeFee(s, a) - officeFee(s, b))[0];
// what stands between the company and its next hotel, city or rival. Each: who, what for, how many they are weighing, and the reason, in the same words as jobWait
function growWaits(s) {
  const g = hunger(s), base = (r, j) => { const x = s.hq.exec[r]; return !x ? 'seat' : !x.on[j] ? 'job' : !calm_(s) ? 'crisis' : idle(s) <= 0 ? 'cash' : s.hq.asks[r] ? 'desk' : ''; }, c = nextCity(s), n = buyable(s, g).length, need = Math.ceil(s.cities.length * CITYNEED(g));
  const buy = base('cre', 'buy'), city = base('cre', 'build'), riv = base('cio', 'rivals'), left = foes(s).filter(o => !s.co[o].gone && mine(s, o).length).length;
  const last = (r, w, low) => w || (execLeft(s, s.hq.exec[r]) < low ? 'limit' : '');
  return [{ r: 'cre', j: 'buy', n, w: last('cre', buy || (n ? '' : 'none'), 1e6) }, { r: 'cre', j: 'build', c, need, w: c === undefined ? 'done' : city || (mine(s).length < need ? 'few' : officeFee(s, c) > idle(s) * .3 ? 'cash' : '') }, { r: 'cio', j: 'rivals', n: left, w: riv || (left ? '' : 'none') }];
}
const CITYNEED = g => 3 - 1.5 * g; // hotels in each city before the next office
// who is held back by a yearly limit smaller than the spare money allows
const heldBack = s => hunger(s) > 0 ? execs(s).filter(x => ['coo', 'cre', 'cto', 'cio', 'cdo'].includes(x.r) && !LIM[x.lim].up && LIM[x.lim].y < limOf(s, { lim: LIMUP })) : [];
function scaleLims(s) { const a = heldBack(s); a.forEach(x => { x.lim = LIMUP; }); return a.length; }
