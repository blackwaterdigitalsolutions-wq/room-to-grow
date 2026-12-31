// Room to Grow: the investment house. Selling shares and buying them back in any amount, and when the place opens. Rules only, no drawing.
// s.house = { on: week it opened, or 0 }. Buyouts are engine.js (rivals) and firms.js (companies), and the board is board.js. This file adds no way around any of them
// fee: what the house keeps. drop and lift: how far the price moves against you for each part of the company that changes hands. sag: what new shares do to the mood of investors
// most: the largest part in one go. pace: weeks to wait for each part, never under 13. A tenth sold or a twentieth bought is the 13 weeks it always was
const HOUSE = { sell: { fee: .04, drop: .3, sag: .45, most: .3, pace: 130 }, buy: { fee: .02, lift: .4, most: .2, pace: 260 }, kept: { fee: .02, drop: .3, sag: .225, most: .3, pace: 130 }, step: .01, wait: 13 };
const ipoGet = (s, f) => Math.round(worth(s) * listPrice(s) * f / (1 - f) * .94);
// The initial listing has always had SH outstanding after the float.
const ipoShares = (s, f) => { const count = SH * (1 - f), issued = SH * f; return { count, issued, after: SH, founder: count * own1(s), price: Math.round(worth(s) * listPrice(s) * f / (1 - f)) / issued, openPrice: (worth(s) + Math.round(worth(s) * listPrice(s) * f / (1 - f)) * .94) * listStart(s) / SH }; };
const saleWeeks = (k, f) => Math.max(HOUSE.wait, Math.round(HOUSE[k].pace * f));
// f is the part of the company the shares will be. k is 'sell' for new shares or 'kept' for treasury stock, which costs less to sell because investors have seen it before
function saleOfShares(s, f, k = 'sell') { const H = HOUSE[k], gross = Math.round(mcap(s) * f / (1 - f) * (1 - H.drop * f)), fee = Math.round(gross * H.fee); return { f, gross, fee, get: gross - fee, count: shares(s), after: shares(s) / (1 - f), issued: shares(s) * f / (1 - f), own: s.pub.own * (1 - f), wait: saleWeeks(k, f) }; }
// f is the part of the company bought. The last line of the price keeps a purchase from lifting every other share when the mood is already as low as it goes
function buyOfShares(s, f) { const H = HOUSE.buy, m = mcap(s), price = Math.round(Math.max(m * f * (1 + H.lift * f), worth(s) - m * (1 - f) / .5)), fee = Math.round(price * H.fee); return { f, price, fee, cost: price + fee, count: shares(s), after: shares(s) * (1 - f), retired: shares(s) * f, own: Math.min(1, s.pub.own / (1 - f)), wait: saleWeeks('buy', f) }; }
const sellMost = s => HOUSE.sell.most, keptMost = s => Math.min(HOUSE.kept.most, freePart(s)), backMost = s => Math.min(HOUSE.buy.most, 1 - s.pub.own);
const partOk = (f, most) => Number.isFinite(f) && f > 0 && f <= most + 1e-9;
const sellWhy = (s, f) => !s.pub.on ? 'private' : s.pub.cool ? 'soon' : !partOk(f, sellMost(s)) ? 'size' : !boardOk(s, 'sell') ? 'board' : '';
const keptWhy = (s, f) => !s.pub.on ? 'private' : !(keptFree(s) > 0) ? 'none' : s.pub.cool ? 'soon' : !partOk(f, keptMost(s)) ? 'size' : !boardOk(s, 'sell') ? 'board' : '';
const backShareWhy = (s, f) => !s.pub.on ? 'private' : s.pub.own >= 1 ? 'all' : s.pub.cool ? 'soon' : !partOk(f, backMost(s)) ? 'size' : s.co.you.cash < buyOfShares(s, f).cost ? 'cash' : !buyOk(s, buyOfShares(s, f).cost) ? 'board' : '';
// a dollar in or out moves the price by a dollar (reprice, in life.js), so moving money in circles only ever loses the fee and the price it moves
function sellShares(s, f, k = 'sell') {
  if ((k === 'kept' ? keptWhy : sellWhy)(s, f)) return false; const p = saleOfShares(s, f, k); if (k === 'kept') useKept(s, Math.min(keptFree(s), shares(s) * f / (1 - f))); s.board.ok.sell = 0; reprice(s, p.get); s.co.you.cash += p.get; book(s, 'own', p.get); s.pub.own = p.own; reshare(s, 1 / (1 - f)); s.pub.sent = clamp(s.pub.sent - HOUSE[k].sag * f, .5, 1.8); s.pub.cool = p.wait; say(s, `You sold ${k === 'kept' ? 'treasury stock' : 'new shares'} and raised ${usd(p.get)}.`); return true;
}
// keep holds them as treasury stock. Otherwise they are gone for good, and investors like that
function buyShares(s, f, keep = false) {
  if (backShareWhy(s, f)) return false; const p = buyOfShares(s, f); reprice(s, -p.cost); s.co.you.cash -= p.cost; book(s, 'own', -p.cost); if (keep) { s.tre.n += shares(s) * f; s.tre.cost += p.cost; } else addTrust(s, f); reshare(s, 1 - f); s.pub.own = p.own > .9999 ? 1 : p.own; s.pub.cool = p.wait; say(s, `You bought back shares for ${usd(p.cost)}${keep ? ' and kept them' : ' and canceled them'}.`); return true;
}
// the two old sizes, for anything that still asks for them
const issue = s => sellShares(s, .1), buyback = s => buyShares(s, Math.min(.05, 1 - s.pub.own));
// ---------- going private ----------
// Own every share and the company can leave the market. Executives are paid for the options and awards they still hold, treasury stock is gone, and the board with it
// Your stake then counts at net worth, so it has to wait while investors price the company under that. Otherwise one tap would make you richer
const executiveCashOut = s => Math.round(execs(s).reduce((a, x) => a + (x.opt ? optWorth(s, x.opt) : 0) + (x.gift ? x.gift.n * sharePrice(s) : 0), 0));
const cashOut = s => executiveCashOut(s) + compCashOut(s);
const privateWhy = s => !s.pub.on ? 'private' : s.pub.own < 1 ? 'part' : s.ev ? 'busy' : s.pub.sent < 1 ? 'low' : s.co.you.cash < cashOut(s) ? 'cash' : '';
const privatePlan = s => ({ now: firm(s), after: worth(s) - cashOut(s), owed: cashOut(s), ceo: compCashOut(s), exec: executiveCashOut(s), run: Math.round(PUBRUN * priceNow * (1 - perk(s, 'office'))) });
function goPrivate(s) {
  if (privateWhy(s)) return false; const x = cashOut(s), ceo = compCashOut(s); if (x) { pay(s, x); book(s, 'hq', x); } compLeave(s, ceo); for (const e of execs(s)) { e.opt = null; e.gift = null; }
  s.pub = { on: false, own: 1, sent: 1, left: s.week }; s.tre = noKept(); s.bond.eq = 0; Object.assign(s.board, { seats: [], ok: {}, no: {}, next: 0, log: '' }); say(s, 'You took the company private. Every share is yours.', 'good'); return true;
}
// ---------- everything you could buy whole, in one list ----------
// a rival's price is what you offer, and only its board knows what it would take, so the list starts from a usual offer. Your own shares in a rival come off the price
const OFFER0 = 1.15;
// what people in town think the board of a rival would settle for, in steps of 5%. The top of the range is always enough
function boardRange(s, o) { const lo = Math.floor(groupNeed(s, o) * 20 + 1e-9); return [lo * 5, lo * 5 + 5]; }
function buyouts(s) {
  const r = foes(s).filter(o => !s.co[o].gone).map(o => { const p = takePlan(s, o, OFFER0); return { k: 'riv', id: o, run: runs_(s, symOf(o)), n: CO[o], hotels: mine(s, o).length, full: Math.round(group(s, o).eq * OFFER0) + p.overdraft, have: heldPct(s, o), pay: runs_(s, symOf(o)) ? restCost(s, symOf(o)) : p.total, overdraft: p.overdraft, cool: s.co[o].cool || 0 }; });
  const f = Object.keys(OUTFIT).filter(k => !firmOf(s, k)).map(k => ({ k: 'firm', id: k, n: OUTFIT[k].n, full: firmPrice(s, k), have: 0, pay: firmPrice(s, k), cool: 0 })); return [...r, ...f].sort((a, b) => a.pay - b.pay);
}
// ---------- when it opens ----------
const houseReady = s => s.pub.on || canList(s) || s.bond.g >= 0 && (worth(s) >= BOND.open || s.bond.list.length > 0);
function houseWeek(s) { if (s.house.on || !houseReady(s)) return; s.house.on = s.week; if (!s.pub.on) say(s, 'The investment house will see you now. It handles share sales and buyouts.', 'good'); }
function houseStart(s) { const h = s.house && typeof s.house === 'object' ? s.house : {}; s.house = { on: Number.isInteger(h.on) && h.on > 0 ? Math.min(h.on, s.week) : s.pub && s.pub.on ? s.week : 0 }; }
Object.assign(OPEN, { public: s => s.mode === 'tycoon' || s.house.on > 0, buyouts: s => s.mode === 'tycoon' || s.house.on > 0, reit: s => OPEN.public(s) });
// the words follow houseReady above, so change them together
const HOUSELOCK = `The investment house opens once lenders have rated your company and it is worth ${usd(BOND.open)}, or without waiting for a rating if you own four hotels and are worth $8M.`;
Object.assign(LOCK, { public: HOUSELOCK, buyouts: HOUSELOCK, reit: HOUSELOCK });
