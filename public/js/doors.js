// Room to Grow: the people next door. Every lot shares its block with small places other people own: a bakery, a bookshop, a
// parking lot. Buy one out and its land joins your lot, so the lot goes up a size and your hotel can grow past the old limit.
// s.doors.seed decides who lives next door, so looking never rolls the game's dice and a game that never buys plays out as before.
// h.wide = how many you have bought, h.land = what that land is worth, h.dcool = no talks before this week,
// h.shop = { n, c }: a shop that moved into your lobby, and what the lost space costs you a week. Land stays with the hotel when it is sold.
LAND.X = { n: 'extra large', r: 600, t: 3, x: 1.4 };
const STEPS = 'SMLX', DOORC = 4e5, DOORX = [1, 1.5, 2], LANDW = .8, DOORCOOL = 13, SHOPCUT = .35, SHOPW = 200;
const DOORS = ['bakery', 'bookshop', 'parking lot', 'shoe repair shop', 'laundromat', 'diner', 'flower shop', 'hardware store', 'barber shop', 'camera shop', 'tea room', 'record store'];
// low is the least they take, as a part of the asking price. in: would they move their shop into your lobby for less?
const MOODS = [{ d: 'Ready to retire, and tired of the stairs.', low: .72, up: .1 }, { d: 'Happy here, but willing to listen.', low: .84, up: .1, in: 1 }, { d: 'In no hurry to sell anything.', low: .93, up: .06, in: 1 }];
const landAt = h => { const i = STEPS.indexOf(LANDS[h.d][h.slot]); return LAND[STEPS[Math.min(STEPS.length - 1, Math.max(0, i) + (h.wide || 0))]]; };
// who is next door now, or null when the block is all yours
function doorOf(s, h) {
  const at = STEPS.indexOf(LANDS[h.d][h.slot]) + (h.wide || 0); if (at >= STEPS.length - 1) return null;
  const o = { seed: (s.doors.seed ^ Math.imul(h.d * 40 + h.slot * 4 + (h.wide || 0) + 1, 0x9e3779b1)) | 0 }, pick = a => a[rnd(o) * a.length | 0], m = pick(MOODS), kind = pick(DOORS);
  const ask = Math.round(DOORC * priceNow * D[h.d].land * DOORX[at] * (.85 + rnd(o) * .35) * townX(s, cityOf(h), 'build') / 1e3) * 1e3;
  return { name: `${pick(FIRST)} ${pick(LAST)}`, face: rnd(o) * 1e6 | 0, kind, mood: m, ask, low: m.low + rnd(o) * m.up - (econ(s) < .93 ? .05 : 0), to: LAND[STEPS[at + 1]] };
}
// everyone still next door to a lot, in the order you would buy them out. For the street, which draws their shops
function nextDoors(s, d, slot) { const h = s.hotels.find(h => h.d === d && h.slot === slot), at = { d, slot, wide: h && h.wide || 0 }, out = []; for (let p; out.length < 3 && (p = doorOf(s, at)); at.wide++) out.push(p.kind); return out; }
const canShop = (h, p) => !!p.mood.in && p.kind !== 'parking lot' && !h.shop, shopRun = p => Math.round(p.ask * SHOPCUT / SHOPW / 10) * 10;
const doorWait = (s, h) => Math.max(0, (h.dcool || 0) - s.week);
// k: 1 to pay what they ask, a smaller part of it to bid low, or 'shop' to move their shop into your lobby
function buyDoor(s, h, k) {
  const p = h && h.o === 'you' && doorOf(s, h), shop = k === 'shop', pct = shop ? 1 - SHOPCUT : +k; if (!p || doorWait(s, h) || !(pct > 0 && pct <= 1) || shop && !canShop(h, p)) return { ok: 0, msg: '' };
  const c = Math.round(p.ask * pct); if (s.co.you.cash < c) return { ok: 0, msg: `You are ${usd(c - s.co.you.cash)} short in cash.` }; if (!buyOk(s, c)) return { ok: 0, msg: boardNo(s) };
  if (!shop && pct < p.low) { h.dcool = s.week + DOORCOOL; return { ok: 0, msg: `${p.name} turned you down, and will not talk for ${DOORCOOL} weeks.` }; }
  s.co.you.cash -= c; bookFar(s, -c); h.wide = (h.wide || 0) + 1; h.land = (h.land || 0) + Math.round(c * LANDW); h.val += Math.round(c * LANDW); if (shop) h.shop = { n: p.kind, c: shopRun(p) };
  say(s, `You bought the ${p.kind} next to ${h.name}. It now stands on ${/^[aeiou]/.test(p.to.n) ? 'an' : 'a'} ${p.to.n} lot.${shop ? ` The ${p.kind} moved into your lobby.` : ''}`, 'good'); return { ok: 1 };
}
// ---------- older and imported saves ----------
function doorsStart(s) {
  const o = s.doors; s.doors = { seed: o && Number.isInteger(o.seed) ? o.seed : (s.seed ^ 0x2f6e2b1) | 0 };
  for (const h of s.hotels) {
    if (h.wide !== undefined) { const top = STEPS.length - 1 - STEPS.indexOf(LANDS[h.d][h.slot]); h.wide = Number.isInteger(h.wide) ? clamp(h.wide, 0, top) : 0; }
    if (h.land !== undefined) h.land = h.wide && Number.isFinite(h.land) ? clamp(h.land, 0, 2e8) : 0; if (h.dcool !== undefined && !(Number.isInteger(h.dcool) && h.dcool <= s.week + DOORCOOL)) h.dcool = 0;
    if (h.shop) h.shop = h.o === 'you' && DOORS.includes(h.shop.n) && Number.isFinite(h.shop.c) ? { n: h.shop.n, c: clamp(h.shop.c, 0, 2e5) } : null;
  }
}
