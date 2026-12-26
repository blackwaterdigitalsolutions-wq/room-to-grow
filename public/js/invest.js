// Room to Grow: what the company does with spare money. Shares in other companies, and buildings that pay rent.
// Rules only, no page access. Your own shares and homes are in life.js and world.js, and the two never mix.
// s.fund = { seed, port: { TOWN: { n, cost } }, own: [building], list: [building for sale], id, div: last dividend }
// building: { id, k: kind, d: street, v: base value, w: week it was priced, x: asking price against value, ask: 0 to 2, u: [{ r: rent, until } or null] }
// It draws from its own seed, so investing never changes what else happens in a game.
// y: yearly rent when full, up: yearly upkeep, both against value. b: how hard the economy moves it
const PLOT = {
  shops: { n: 'Row of shops', c: 4e5, y: .105, up: .025, b: 1.5, u: 4, d: 'Busy in good times. Shops close in bad ones.' },
  flats: { n: 'Apartments', c: 9e5, y: .085, up: .022, b: .5, u: 8, d: 'People always need somewhere to live.' },
  depot: { n: 'Warehouse', c: 16e5, y: .1, up: .018, b: 1, u: 1, d: 'One tenant. Full or empty, nothing between.' },
  desks: { n: 'Office block', c: 45e5, y: .1, up: .025, b: 1.4, u: 6, d: 'Long leases, until a slump.' },
  arcade: { n: 'Shopping arcade', c: 14e6, y: .1, up: .027, b: 1.6, u: 12, d: 'Glass roof, forty shoe shops.' } };
const CUT = .95, FRESHEN = 13, newFund = s => ({ seed: s.seed ^ 0x51ab3c, port: {}, own: [], list: [], id: 1, div: 0 });
const plotName = b => `${PLOT[b.k].n}, ${D[b.d].name}`, plotVal = (s, b) => Math.round(b.v * Math.pow(1.03, (s.week - b.w) / 52) * (1 + (econ(s) - 1) * PLOT[b.k].b));
const plotPrice = (s, b) => Math.round(plotVal(s, b) * b.x), plotFull = b => b.u.filter(Boolean).length;
const unitRent = (s, b, ask = b.ask) => Math.round(plotVal(s, b) * PLOT[b.k].y * ASK[ask].m / PLOT[b.k].u / 52), plotUp = (s, b) => Math.round(plotVal(s, b) * PLOT[b.k].up / 52);
const plotNet = (s, b) => b.u.reduce((a, t) => a + (t ? t.r : 0), 0) - plotUp(s, b), rentNet = s => s.fund ? s.fund.own.reduce((a, b) => a + plotNet(s, b), 0) : 0;
const fundStock = s => Object.keys(s.fund.port).reduce((a, y) => a + s.fund.port[y].n * priceOf(s, y), 0);
const fundValue = s => s.fund ? Math.round(fundStock(s) + s.fund.own.reduce((a, b) => a + plotVal(s, b) * CUT, 0) + heldBonds(s)) : 0; // and the bonds of rivals it holds, see bonds.js
const lease = (s, b) => ({ r: unitRent(s, b), until: s.week + 52 + (rnd(s.fund) * 104 | 0) });
function newPlots(s) {
  const f = s.fund, big = port(s) > 25e6 ? 5 : port(s) > 6e6 ? 4 : 3, ks = Object.keys(PLOT).slice(0, big); if (big > 4) ks.shift(); f.list = [];
  for (let i = 0; i < 3; i++) { const k = ks.splice(rnd(f) * ks.length | 0, 1)[0], c = s.cities[rnd(f) * s.cities.length | 0], b = { id: f.id++, k, d: c * 3 + (rnd(f) * 3 | 0), v: Math.round(PLOT[k].c * (.8 + rnd(f) * .5) * Math.pow(1.03, s.week / 52) / 1e4) * 1e4, w: s.week, x: +(.96 + rnd(f) * .14).toFixed(3), ask: 1, u: [] }; for (let j = 0; j < PLOT[k].u; j++) b.u.push(rnd(f) < .72 ? lease(s, b) : null); f.list.push(b); }
}
// ---------- buildings ----------
// a full or half empty building says what it earns today. The board has a say in big ones, as with hotels
function buyPlot(s, id) { const f = s.fund, i = f.list.findIndex(b => b.id === id), b = f.list[i]; if (!b) return false; const p = plotPrice(s, b); if (s.co.you.cash < p || !buyOk(s, p)) return false; s.co.you.cash -= p; book(s, 'prop', -p); f.list.splice(i, 1); f.own.push(b); b.paid = p; say(s, `The company paid ${usd(p)} for a building: ${plotName(b)}.`, 'good'); return true; }
const plotSale = (s, b) => Math.round(plotVal(s, b) * CUT);
function sellPlot(s, id) { const f = s.fund, i = f.own.findIndex(b => b.id === id); if (i < 0) return false; const p = plotSale(s, f.own[i]), b = f.own.splice(i, 1)[0]; s.co.you.cash += p; book(s, 'prop', p); say(s, `The company sold a building for ${usd(p)}: ${plotName(b)}.`); return true; }
function setPlotAsk(s, id, i) { const b = s.fund.own.find(b => b.id === id); if (!b || !ASK[i]) return false; b.ask = i; return true; }
// ---------- shares ----------
// shares in a rival count toward running it, together with your own. See raid.js
function fundTrade(s, y, x) { // x is dollars, negative sells
  const p = priceOf(s, y), c = s.co.you, h = s.fund.port[y]; if (!STOCK[y] && !(RSYM[y] && live(s, y) && (x < 0 || coMay(s, y))) || !(p > 0) || !Number.isFinite(x) || !x) return false;
  if (x > 0) { x = Math.min(x, c.cash); if (x < 100 || !coAsk(s, y, x)) return false; const q = order(s, y, x); if (!q) return false; c.cash -= q.pay; book(s, 'prop', -q.pay); s.fund.port[y] = { n: (h ? h.n : 0) + q.n, cost: (h ? h.cost : 0) + q.pay }; return true; }
  if (!h) return false; const n = Math.min(h.n, -x / p), left = h.n - n; c.cash += n * p * (1 - FEE); book(s, 'prop', n * p * (1 - FEE)); if (left * p < 1) delete s.fund.port[y]; else s.fund.port[y] = { n: left, cost: h.cost * left / h.n }; return true;
}
// ---------- the week ----------
// rent and dividends reach company cash and the books before anything else happens that week
function fundPay(s) {
  const f = s.fund, rent = rentNet(s); let div = 0; if ((s.week + 1) % 13 === 0) for (const y in f.port) div += f.port[y].n * priceOf(s, y) * divOf(s, y) / 4; div = Math.round(div); f.div = div || f.div;
  s.co.you.cash += rent + div; book(s, 'rent', rent + div); Object.assign(s.led, { rent, div, net: s.led.net + rent + div }); s.qtr.net += rent + div;
}
function fundWeek(s) {
  const f = s.fund, e = econ(s), gone = [];
  for (const b of f.own) { const p = PLOT[b.k]; b.u.forEach((t, i) => { if (t && (s.week >= t.until || e < .95 && rnd(f) < .01 * p.b)) { b.u[i] = null; if (!plotFull(b)) gone.push(b); } else if (!t && rnd(f) < ASK[b.ask].p * (1 + (e - 1) * p.b)) { b.u[i] = lease(s, b); } }); }
  if (gone.length) say(s, `A building of yours is empty: ${plotName(gone[0])}.`, 'bad');
  if (!f.list.length || s.week % FRESHEN === 0) newPlots(s);
  if (s.co.you.cash < 0 && Object.keys(f.port).length) { for (const y of Object.keys(f.port)) if (s.co.you.cash < 0) fundTrade(s, y, s.co.you.cash * 1.01 - 1e3); say(s, 'The company was short on cash, so it sold some shares.', 'bad'); }
}
function fundStart(s) {
  const f = s.fund = { ...newFund(s), ...s.fund }, num = (x, lo, hi) => Number.isFinite(x) && x >= lo && x <= hi; if (!Number.isInteger(f.seed)) f.seed = 1; if (!Number.isInteger(f.id)) f.id = 1e6; if (!num(f.div, 0, 1e12)) f.div = 0;
  const ok = b => b && Object.hasOwn(PLOT, b.k) && Number.isInteger(b.id) && D[b.d] && num(b.v, 1, 1e9) && num(b.w, 0, s.week) && num(b.x, .5, 2) && !!ASK[b.ask] && Array.isArray(b.u) && b.u.length === PLOT[b.k].u && b.u.every(t => t === null || t && num(t.r, 0, 1e6) && num(t.until, 0, 1e6));
  for (const k of ['own', 'list']) f[k] = Array.isArray(f[k]) ? f[k].filter(ok) : []; f.port = f.port && typeof f.port === 'object' ? { ...f.port } : {};
  for (const y in f.port) if (!Object.hasOwn(STOCK, y) && !Object.hasOwn(RSYM, y) || !f.port[y] || !num(f.port[y].n, 0, 1e12) || !num(f.port[y].cost, 0, 1e13)) delete f.port[y];
}
