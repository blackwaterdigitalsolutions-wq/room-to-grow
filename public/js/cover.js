// Room to Grow: insurance. Three kinds of cover, a price for each hotel every week, and what a claim pays. Also the people who sue you. Rules only, no drawing.
// Nothing here changes a storm, a pipe or an illness. A claim is worked out afterward from what the event really cost, so a game without cover plays as it always did. Only the lawsuits are new
// s.cov = { seed: its own dice, on: { kind: 1 to 3 }, from: { kind: week you last bought or raised it }, hist: [{ w, k, t, loss, paid }] newest last, next: week of the next lawsuit, 0 until you own two hotels }
const COVER = {
  storm: { n: 'Storms and damage', d: 'Storms, burst pipes and power cuts' }, ill: { n: 'Illness', d: 'Bedbugs and bad oysters' }, suit: { n: 'Lawsuits', d: 'Settling, or fighting it in court' }, let: { n: 'Rental buildings', d: 'Fires, storms, burst pipes and tenants who sue', let: 1 } };
// the last kind is for the buildings the company rents out. It goes by what they are worth and not by hotel rooms: letPrem() and LETDED are in rentals.js
const coverKinds = s => Object.keys(COVER).filter(k => !COVER[k].let || s.fund && s.fund.own.length || coverOf(s, k));
// what you pay yourself on each claim, for every room you own. [low, middle, high] costs less a week as it goes up
const DEDUCT = [0, 10, 40, 120], COVN = ['None', 'Pay little yourself', 'Pay some yourself', 'Pay a lot yourself'];
// what each kind pays out in a year for every room, on average, for each step: before you are a big company, and after, when the big storms and the oysters begin. Measured over many games: see docs/BALANCE.md
const COVPAY = { storm: [[0, 47, 32, 16], [0, 108, 90, 54]], ill: [[0, 8, 4, 2], [0, 89, 74, 37]], suit: [[0, 42, 27, 6], [0, 19, 9, 2]] };
const COVX = { load: 1.25, claim: .25, years: 104, most: 2, term: 52, keep: 24, first: [26, 34], gap: [50, 50], ask: 2.5, lawyer: .35, win: .55, lose: 1.6 };
// how risky a city is, 1 for an ordinary one. The sea and the snow bring weather, holiday towns bring stomachs, and dear streets bring lawyers
const cityAvg = (c, f) => [0, 1, 2].reduce((a, i) => a + f(D[c * 3 + i]), 0) / 3, looks_ = c => CITY[c].look ?? [0, 1, 2][c];
const RISKY = { storm: c => [1.3, 1.15, .85][looks_(c)], ill: c => .8 + .5 * cityAvg(c, d => d.mix[1]), suit: c => clamp(.6 + .35 * cityAvg(c, d => d.land), .7, 1.6) };
const ROUND2 = x => { const m = 10 ** Math.max(1, Math.floor(Math.log10(Math.max(1, x))) - 1); return Math.round(x / m) * m; };
const coverOf = (s, k) => s.cov && s.cov.on[k] || 0, deductOf = (s, k, l = coverOf(s, k)) => ROUND2(DEDUCT[l] * priceNow * allRooms(s));
const claimsOf = (s, k) => s.cov.hist.filter(x => x.k === k && x.paid > 0 && s.week - x.w < COVX.years).length, claimUp = (s, k) => COVER[k].let ? letUp(claimsOf(s, k), s.fund.own.length) : Math.min(COVX.most, 1 + COVX.claim * claimsOf(s, k));
const coverAt = (s, h, k, l) => l ? h.rooms * COVPAY[k][s.emp && s.emp.on ? 1 : 0][l] * priceNow * COVX.load * RISKY[k](cityOf(h)) * claimUp(s, k) / 52 : 0;
// what one kind costs a week, at any step, and by city
const premium = (s, k, l = coverOf(s, k)) => COVER[k].let ? Math.round(s.fund.own.reduce((a, b) => a + letPrem(s, b, l), 0) * claimUp(s, k)) : Math.round(mine(s).reduce((a, h) => a + coverAt(s, h, k, l), 0)), coverRun = s => s.cov ? Object.keys(s.cov.on).reduce((a, k) => a + premium(s, k), 0) : 0;
const coverWait = (s, k) => coverOf(s, k) ? Math.max(0, (s.cov.from[k] || 0) + COVX.term - s.week) : 0; // cover runs for a year, so nobody drops it the week after a storm
const coverWhy = (s, k, l) => !COVER[k] || !(l >= 0 && l < 4) || l === coverOf(s, k) ? 'no' : !OPEN.cover(s) ? 'shut' : (l === 0 || l > coverOf(s, k)) && coverWait(s, k) ? 'term' : '';
function setCover(s, k, l) { if (coverWhy(s, k, l)) return false; if (l) { s.cov.on[k] = l; s.cov.from[k] = s.week; } else { delete s.cov.on[k]; delete s.cov.from[k]; } return true; }
// ---------- claims ----------
// cash: 1 when the money the event cost you counts, and not only the damage. Boarding up before a storm is your own choice
const HARM = { 'Burst pipe': { k: 'storm', cash: 1, n: 'A burst pipe' }, 'The power is out': { k: 'storm', cash: 1, n: 'A power cut' }, 'A storm is coming': { k: 'storm', cash: 0, n: 'A storm' }, 'Guests found bedbugs': { k: 'ill', cash: 1, n: 'Bedbugs' }, 'Guests fell ill': { k: 'ill', cash: 1, n: 'Bad oysters' }, 'Somebody is suing you': { k: 'suit', cash: 1, n: 'A lawsuit' } };
const wearCost = h => h.rooms * T[h.t].ref / 60, harmMark = s => ({ cash: s.co.you.cash, cond: new Map(mine(s).map(h => [h.id, h.cond])) }); // a point of condition, at what a refresh would charge for it
// what an event cost, once you have chosen, and what your cover pays of it
// suit: how a case you fought ended, from the choice itself. Win and your cover pays the lawyer in full. Lose and the lawyer is yours, on top of the part you agreed to pay
function harmDone(s, t, was, suit) {
  const e = HARM[t]; if (!e || !s.cov) return null; const loss = Math.round((e.cash ? Math.max(0, was.cash - s.co.you.cash) : 0) + mine(s).reduce((a, h) => a + Math.max(0, (was.cond.get(h.id) ?? h.cond) - h.cond) * wearCost(h), 0)); if (loss < 1) return null;
  const l = coverOf(s, e.k), ours = l && suit ? suit.won ? 0 : suit.lawyer + Math.min(loss - suit.lawyer, deductOf(s, e.k)) : l ? deductOf(s, e.k) : loss, own = Math.round(ours), paid = Math.max(0, loss - own); s.cov.hist.push({ w: s.week, k: e.k, t: e.n, loss, paid }); if (s.cov.hist.length > COVX.keep) s.cov.hist.shift();
  if (paid) { s.co.you.cash += paid; say(s, `${e.n} cost ${usd(loss)}. Your cover paid ${usd(paid)}, and ${usd(loss - paid)} was yours.`, 'good'); } else if (l) say(s, `${e.n} cost ${usd(loss)}. ${suit ? 'Your cover paid none of it, because the lawyer is yours when you lose' : `That is less than the ${usd(own)} you agreed to pay yourself`}.`); return { loss, paid };
}
// the most each of these can cost, where the event itself says so. Under the part you pay yourself, the cover does nothing and the card does not bring it up (#794)
const HARMTOP = { 'Burst pipe': h => Math.max(h.rooms * 160 * priceNow, 9 * wearCost(h)), 'The power is out': h => h.rooms * 60 * priceNow, 'Guests found bedbugs': h => h.rooms * 120 * priceNow, 'Somebody is suing you': h => Math.max(suitFor(h), suitLawyer(h) + suitLoss(h)) };
const coverSays = (s, t, h) => { const e = HARM[t], l = e ? coverOf(s, e.k) : 0; return l && !(h && HARMTOP[t] && HARMTOP[t](h) <= deductOf(s, e.k)) ? ` Your cover pays what ${e.cash ? 'it costs you' : 'the damage costs'} over ${usd(deductOf(s, e.k))}.${e.k === 'suit' ? ' If you fight and win, it pays the lawyer in full. If you lose, you pay the lawyer yourself.' : ''}` : ''; };
// ---------- lawsuits ----------
const CASES = [
  { n: 'Marlon Teague', face: 118, bg: '#4a5a6a', t: h => `"I went down on the wet tiles at ${h.name}. My back has not been the same since. My lawyer says hello."` },
  { n: 'Adela Quist', face: 243, bg: '#6b5a8a', t: h => `"My grandmother's violin was in that suitcase. Somebody at ${h.name} gave it to a man in a hat."` },
  { n: 'Horace Plimm', face: 77, bg: '#8a6a2f', t: h => `"I have lived behind ${h.name} for eleven years. So has its kitchen fan. A judge will hear it too."` },
  { n: 'Bettina Rusk', face: 302, bg: '#2f7f86', t: h => `"The shampoo at ${h.name} turned my hair green. There was a wedding. It was mine."` },
  { n: 'Desmond Okoro', face: 351, bg: '#8c4a3f', t: h => `"I cooked breakfast at ${h.name} for two years, and I was let go by text message. I kept the message."` }];
const suitFor = h => Math.max(4e3, ROUND2(h.rooms * h.rate * COVX.ask)), suitLawyer = h => ROUND2(suitFor(h) * COVX.lawyer), suitLoss = h => ROUND2(suitFor(h) * COVX.lose);
EV.push({ t: 'Somebody is suing you', skip: 1, f: () => null, p: (h, s, x) => { const c = CASES[x.c] || CASES[0]; return { name: c.n, face: c.face, bg: c.bg }; }, b: (h, s, x) => h ? (CASES[x.c] || CASES[0]).t(h) : 'The case was dropped.',
  c: (h, s, x) => h ? [[`Settle for ${usd(suitFor(h))}`, s => pay(s, suitFor(h))], [`Fight it. The lawyer costs ${usd(suitLawyer(h))}, and losing costs ${usd(suitLoss(h))} more`, s => { const lawyer = suitLawyer(h), won = rnd(s.cov) < COVX.win; pay(s, lawyer); if (won) say(s, `The judge sided with ${h.name}.`, 'good'); else { pay(s, suitLoss(h)); say(s, `The judge sided with ${(CASES[x.c] || CASES[0]).n}.`, 'bad'); } return { won, lawyer }; }]] : [['Good', () => { }]] });
function coverWeek(s) {
  const v = s.cov, hs = mine(s); if (hs.length < 2) return; if (!v.next) { v.next = s.week + COVX.first[0] + (rnd(v) * COVX.first[1] | 0); return; }
  if (s.week < v.next || s.ev || s.over) return; const a = hs.filter(h => !shut(h)); if (!a.length) return; s.ev = { i: EVI('Somebody is suing you'), h: a[rnd(v) * a.length | 0].id, x: { c: rnd(v) * CASES.length | 0 } }; v.next = s.week + COVX.gap[0] + (rnd(v) * COVX.gap[1] | 0);
}
Object.assign(OPEN, { cover: s => s.mode === 'tycoon' || mine(s).length > 1 || !!s.fund && s.fund.own.length > 0 || !!s.cov && Object.keys(s.cov.on).length > 0 }); Object.assign(LOCK, { cover: 'Opens with your second hotel, or your first rental building. One hotel is a risk you can see from the desk.' });
// ---------- older and imported saves ----------
function coverStart(s) {
  const o = s.cov && typeof s.cov === 'object' ? s.cov : {}, num = (x, lo, hi) => Number.isFinite(x) && x >= lo && x <= hi, on = {}, from = {}; for (const k in COVER) if (o.on && [1, 2, 3].includes(o.on[k])) { on[k] = o.on[k]; from[k] = o.from && num(o.from[k], 0, 1e6) ? o.from[k] : 0; }
  s.cov = { seed: Number.isInteger(o.seed) ? o.seed : s.seed ^ 0x35c1d7, on, from, hist: Array.isArray(o.hist) ? o.hist.filter(x => x && Object.hasOwn(COVER, x.k) && num(x.w, 0, 1e6) && num(x.loss, 0, 1e12) && num(x.paid, 0, 1e12)).map(x => ({ w: x.w, k: x.k, t: ([...Object.values(HARM), ...LETHARM].find(e => e.n === x.t) || { n: COVER[x.k].n }).n, loss: x.loss, paid: x.paid })).slice(-COVX.keep) : [], next: num(o.next, 0, 1e6) ? o.next : 0 };
}
