// Room to Grow: what investors look at when they price your company (#818). Rules only, no drawing.
// The price is still what the company is worth on the books, times s.pub.sent, between .5 and 1.8. What sent settles at used to be 1.1 for everybody.
// Now each of these adds to it or takes from it, and moves there over a few months, so nothing jumps on the day you change it
// s.pub.f = { factor: what it adds now }, s.pub.tape = the last quarter, a week a line: { w, b: book worth a share, s: sent, f }
const PRICED = {
  // a year's profit at the multiple hotel companies sell for, set against the books: under it the assets are not earning their keep
  earn: { n: 'Profit', lo: -.12, hi: .15, x: s => { const e = yearRuns(s)[0]; return e === null ? 0 : .2 * (e * VALUED.pe / Math.max(1, worth(s)) - VALUED.par); }, d: s => { const e = yearRuns(s)[0]; return e === null ? 'No full quarter to go by yet' : e > 0 ? `${usd(e)} a year, ${(e / Math.max(1, worth(s)) * 100).toFixed(1)}% of net worth` : `A loss of ${usd(-e)} a year`; } },
  grow: { n: 'Growth', lo: -.1, hi: .1, x: s => { const g = profitGrowth(s); return g === null ? 0 : .15 * (g - .4); }, d: s => { const g = profitGrowth(s); return g === null ? 'Needs two years of results' : `Profit ${g < 0 ? 'down' : 'up'} ${Math.abs(g * 100).toFixed(0)}% on the year before`; } },
  debt: { n: 'Debt', lo: -.2, hi: .05, x: s => .5 * (.3 - leverage(s)), d: s => { const l = leverage(s); return l < .005 ? 'The company owes nothing' : `${(l * 100).toFixed(0)}% of what it owns is borrowed`; } },
  div: { n: 'Dividend', lo: 0, hi: .06, x: s => divYield(s) * 1.5, d: s => s.divPolicy.regular && s.divPolicy.last >= 0 ? `Pays ${(divYield(s) * 100).toFixed(1)}% a year` : s.divPolicy.regular ? 'Promised, but none paid yet' : 'No regular dividend' },
  name: { n: 'Reputation', lo: -.08, hi: .08, x: s => (guestRep(s) - 85) / 15 * .08, d: s => `${Math.round(guestRep(s))} out of 100 across your hotels` },
  econ: { n: 'The market', lo: -.2, hi: .05, x: s => (s.mkt.mult - 1) * .5 + [0, .05, -.03, 0][s.econ.k], d: s => ECON[s.econ.k].n + (s.mkt.mult < .97 ? `, all shares ${Math.round((1 - s.mkt.mult) * 100)}% under normal` : '') } };
// par, and the middles above, are what a steady company runs at in its fourth to eighth year, so an ordinary one still settles at 1.1 and only the difference moves it (docs/BALANCE.md)
const VALUED = { base: 1.1, pe: 12, par: 1.6, ease: .06, tape: 14 };
// profit by the year from finished quarters: the last four, and the four before. null when there is not enough to say
function yearRuns(s) { const q = (s.bk ? s.bk.q.slice(-8) : []).map(b => statement(b, b.end).run), last = q.slice(-4), old = q.slice(-8, -4), sum = a => a.reduce((x, y) => x + y, 0); return [last.length ? sum(last) * 4 / last.length : null, old.length === 4 ? sum(old) : null]; }
const profitGrowth = s => { const [a, b] = yearRuns(s); return b === null || !(b > 0) ? null : a / b - 1; };
const leverage = s => { const o = s.co.you.debt + owed(s); return clamp(o / Math.max(1, worth(s) + o), 0, 1); };
const divYield = s => s.divPolicy && s.divPolicy.last >= 0 && s.week - s.divPolicy.last < 27 ? s.divPolicy.regular * 4 / Math.max(1, worth(s)) : 0; // on the books, not the price, so a low price is not its own reward
const guestRep = s => { const hs = mine(s), n = hs.reduce((a, h) => a + h.rooms, 0); return n ? hs.reduce((a, h) => a + h.rep * h.rooms, 0) / n : 50; };
const priceAim = (s, k) => clamp(PRICED[k].x(s), PRICED[k].lo, PRICED[k].hi), priceSum = f => Object.values(f || {}).reduce((a, b) => a + b, 0);
// what is left after the factors: good and bad quarters, news, and your own buying and selling of shares
const priceMood = s => s.pub.sent - VALUED.base - priceSum(s.pub.f);
// one week. die is the week's own swing, dealt where it always was, so ignoring all this changes no other dice
function priceWeek(s, die) {
  const p = s.pub, f = p.f ||= {}; let d = 0; for (const k in PRICED) { const was = f[k] || 0; f[k] = was + (priceAim(s, k) - was) * VALUED.ease; d += f[k] - was; }
  p.sent = clamp(p.sent + d + (die - .5) * .03 - (p.sent + d - VALUED.base - priceSum(f)) * .01, .5, 1.8);
}
const priceNote = s => ({ w: s.week, b: worth(s) / shares(s), s: s.pub.sent, f: { ...s.pub.f } });
function priceTape(s) { if (!s.pub.on) return; const t = s.pub.tape ||= []; t.push(priceNote(s)); while (t.length > VALUED.tape) t.shift(); }
// why the price is not what it was: the books, each factor and the mood, in dollars a share. They add up to the whole move
function priceMoves(s, back = 13) {
  const t = s.pub.tape || [], a = t[Math.max(0, t.length - 1 - back)]; if (!a) return null; const b = priceNote(s), S = (a.s + b.s) / 2, B = (a.b + b.b) / 2, x = Object.fromEntries(Object.keys(PRICED).map(k => [k, B * ((b.f[k] || 0) - (a.f[k] || 0))]));
  return { weeks: b.w - a.w, from: a.b * a.s, to: b.b * b.s, book: (b.b - a.b) * S, ...x, mood: B * (b.s - a.s) - priceSum(x) };
}
const priceSplit = (s, ratio) => { for (const t of s.pub.tape || []) t.b /= ratio; };
// ---------- older and imported saves ----------
function priceStart(s) {
  const p = s.pub; if (!p || !p.on) return; const num = (x, a) => Number.isFinite(x) && Math.abs(x) <= a, read = f => Object.fromEntries(Object.keys(PRICED).filter(k => f && typeof f === 'object' && num(f[k], .5)).map(k => [k, f[k]]));
  p.f = read(p.f); p.tape = (Array.isArray(p.tape) ? p.tape : []).filter(t => t && Number.isInteger(t.w) && t.w <= s.week && num(t.b, 1e12) && num(t.s, 2)).slice(-VALUED.tape).map(t => ({ w: t.w, b: t.b, s: t.s, f: read(t.f) }));
}
