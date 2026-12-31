// Room to Grow: the board. Once you are public, four directors meet every 13 weeks and vote. Rules only, no page access.
// You and each director have one vote, and three of five win. Hold half the shares and you decide ordinary motions.
// s.board = { seats: [{ p: person, v: view, t: trust 0 to 100, k: 1 once you know their view, d: week of the last dinner }],
//   ok: { ask: approved until this week }, no: { ask: may ask again from this week }, next: week of the next meeting, n: meetings, log: last result }
const SEAT = [
  { name: 'Harriet Bloom', face: 212, bg: '#a5503c', d: 'Sold a bakery chain and missed the noise.' },
  { name: 'Stanley Poole', face: 77, bg: '#4a5a6a', d: 'Retired judge. Reads every page twice.' },
  { name: 'Renata Voigt', face: 341, bg: '#2f7f86', d: 'Looks after the ferry workers\' pensions.' },
  { name: 'Clement Adeyi', face: 130, bg: '#6b5a8a', d: 'Night porter for nine years, then landlord.' }];
const VIEW = { grow: 'Wants more hotels and dislikes payouts.', safe: 'Worries about debt.', cash: 'Wants payouts and hates new shares.', crew: 'Puts the staff first.' };
// how each view feels about what you ask for, and about what other directors bring
const LEAN = {
  pay: { grow: 0, safe: -.5, cash: -1, crew: -1.5 }, out: { grow: -1, safe: -.5, cash: 2, crew: -1 }, sell: { grow: 1, safe: 0, cash: -2, crew: 0 }, buy: { grow: 2, safe: 0, cash: -.5, crew: 0 },
  ads: { grow: 2, safe: -1, cash: -.5, crew: .5 }, debt: { grow: -1, safe: 2, cash: .5, crew: 0 }, bonus: { grow: 0, safe: -1, cash: -1.5, crew: 2 } };
const BASK = { sell: { n: 'Sell new shares', len: 13 }, buy: { n: 'Make big purchases', len: 52 } };
const BIG = .15, holdsVote = s => !s.pub.on || s.pub.own >= .5, bigDeal = s => mcap(s) * BIG;
const boardOk = (s, k) => k !== 'pay' && k !== 'out' && (holdsVote(s) || (s.board.ok[k] || 0) > s.week), buyOk = (s, price) => price <= bigDeal(s) || boardOk(s, 'buy');
const boardNo = s => `The board has to approve anything over ${usd(bigDeal(s))}. Ask them at the investment house, under Investors.`;
// trust moves a director toward your side, whichever side that is
// pull: how far trust moves them. In a meeting, a director who trusts you leans your way, and one who does not votes their own mind and never against you out of spite, so a no from you can not help a motion pass (#805)
const trustPull = (x, side) => side * Math.max(0, x.t - 50) / 20;
function boardLean(s, x, k, side = 1, pull = side * (x.t - 50) / 20) { let v = LEAN[k][x.v]; if (x.v === 'safe') { const l = ltv(s); if (k === 'sell' && l > .4) v = 1.5; if (k === 'buy') v = l > .5 ? -2 : .5; } return v + pull > 0; }
const boardTally = (s, k, side = 1) => s.board.seats.filter(x => boardLean(s, x, k, side)).length;
const boardLog = (s, yes, t) => { const b = s.board; b.log = `${t} ${yes} for, ${5 - yes} against.`; say(s, b.log); };
function boardAsk(s, k) {
  const b = s.board; if (!BASK[k] || boardOk(s, k) || (b.no[k] || 0) > s.week) return false;
  const yes = boardTally(s, k) + 1, won = yes > 2; if (won) b.ok[k] = s.week + BASK[k].len; else b.no[k] = s.week + 13;
  boardLog(s, yes, won ? `The board said yes. ${BASK[k].n} any time in the next ${BASK[k].len} weeks.` : 'The board said no. You can ask again in 13 weeks.'); return won;
}
const dinnerCost = s => Math.round(clamp(mcap(s) * .0002, 5e3, 25e3) / 1e3) * 1e3;
function dinner(s, i) { const x = s.board.seats[i], c = dinnerCost(s); if (!s.pub.on || !x || x.d > s.week - 13 || s.co.you.cash < c) return false; pay(s, c); x.d = s.week; x.k = 1; x.t = Math.min(100, x.t + 15); say(s, `You took ${SEAT[x.p].name} to dinner. ${VIEW[x.v]}`, 'good'); return true; }
// what a director brings to the meeting: a price, and what it does
const BRING = {
  grow: { k: 'ads', x: s => mcap(s) * .01, t: x => `"People should know our name in towns we have never seen. I want ${usd(x)} for a national campaign."`, y: 'The campaign lifts the reputation of every hotel.', go: (s, x) => { pay(s, x); mine(s).forEach(h => { h.rep = Math.min(100, h.rep + 3); }); } },
  safe: { k: 'debt', x: s => Math.min(s.co.you.debt, s.co.you.cash * .3), t: x => `"I sleep badly when we owe this much. Put ${usd(x)} against the loan."`, y: 'The loan is smaller.', go: (s, x) => { s.co.you.cash -= x; s.co.you.debt -= x; } },
  cash: { k: 'out', x: s => Math.min(divMax(s), mcap(s) * .02), t: x => `"The people I answer to live on this. Pay ${usd(x)} out to shareholders."`, y: '', go: (s, x) => { payDividend(s, x); } },
  crew: { k: 'bonus', x: s => mine(s).reduce((a, h) => a + h.rooms, 0) * 150 * priceNow, t: x => `"The night shift kept us open all winter. Share ${usd(x)} with the staff."`, y: 'Your managers are happier, and guests notice.', go: (s, x) => { pay(s, x); mine(s).forEach(h => { h.rep = Math.min(100, h.rep + 1); if (h.gm) h.gm.mood = Math.min(100, h.gm.mood + 12); }); } } };
const bringCost = (s, v) => Math.floor(BRING[v].x(s) / 1e3) * 1e3, canBring = (s, v) => { const x = bringCost(s, v); return x >= 1e4 && x <= s.co.you.cash * .3 + 1; };
function boardVote(s, i, yours) {
  const b = s.board, x = b.seats[i], m = BRING[x.v], cost = bringCost(s, x.v), side = yours ? 1 : -1, for_ = b.seats.filter(q => q === x || (m.k === 'out' ? cashLean(s, q, 'special', cost, side, trustPull(q, side)) : boardLean(s, q, m.k, side, trustPull(q, side)))), yes = for_.length + (yours ? 1 : 0), own = holdsVote(s) && m.k !== 'out', won = own ? yours : yes > 2;
  x.k = 1; x.t = clamp(x.t + (yours ? 10 : -8), 0, 100);
  if (own && !yours && yes > 2) for_.forEach(q => { if (q !== x) q.t = Math.max(0, q.t - 6); });
  if (won) m.go(s, cost); boardLog(s, yes, own && won !== yes > 2 ? 'Your shares decided it.' : won ? `It passed. ${m.y}`.trim() : 'It failed.');
}
// investors have lost patience. Three votes of five replace you, so directors who trust you can save your job
function boardOut(s) {
  const p = s.pub; if (holdsVote(s)) return say(s, 'The board wants you out, but you still hold most of the votes.', 'bad');
  const out = s.board.seats.filter(x => x.t < 45).length; if (out > 2) { s.board.out = out; s.over = 'fired'; return; }
  p.faith = 20; boardLog(s, out, 'The board voted on replacing you. You keep your job.');
}
const boardQuarter = (s, beat) => { s.board.seats.forEach(x => { x.t = clamp(x.t + (beat ? 4 : -6), 0, 100); }); };
function boardSeat(s) { const v = Object.keys(VIEW); for (let i = v.length - 1; i > 0; i--) { const j = rnd(s) * (i + 1) | 0; [v[i], v[j]] = [v[j], v[i]]; } Object.assign(s.board, { seats: v.map((v, p) => ({ p, v, t: 55, k: 0, d: -99 })), next: s.week + 7 }); }
function boardWeek(s) {
  if (!s.pub.on) return; const b = s.board; b.seats.forEach(x => { x.t += (50 - x.t) * .01; });
  if (s.week < b.next || s.ev || s.over) return; b.next = s.week + 13; voteAgenda(s);
  for (let j = 0; j < 4; j++) { const i = (b.n + j) % 4; if (canBring(s, b.seats[i].v)) { b.n = i + 1; s.ev = { i: EVI('The board meets'), x: { i } }; return; } }
}
function boardStart(s) {
  const b = s.board = { ok: {}, no: {}, next: 0, n: 0, log: '', ...s.board }; if (!Array.isArray(b.seats)) b.seats = [];
  if (b.seats.length && !(b.seats.length === 4 && b.seats.every(x => x && SEAT[x.p] && VIEW[x.v] && x.t >= 0 && x.t <= 100))) b.seats = []; if (s.pub.on && !b.seats.length) boardSeat(s);
}
