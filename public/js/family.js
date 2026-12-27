// Room to Grow: passing the company on (#216). You retire, name an heir, and the heir starts a new game with one keepsake. Rules only, no drawing.
// s.fam = null in a first game, else { gen: 2 and up, a: the owners before you, oldest first, k: what was handed down, x: the trait, if that was it }
// One owner is { n: name, co: company, p: portrait, logo, c: color, y: years, w: worth, h: hotels }. s.heir is who a company was passed to: a mark on the save slot, no rule reads it
const FAMAT = 5e7, FAMMAX = 6, HANDED = ['name', 'hotel', 'trait', 'boss'];
// what each one is worth on the first day. Keep them small: a new game should still be hard. Numbers are in docs/BALANCE.md
// most: how much the repairs may add to the first motel's value. In a dear city that is less than the full 72
const GIFT = { rep: 14, cond: 72, most: 1e5, skill: 5, paid: 52 };
// k and by: the running cost it trims and by how much, for good. See perk in raid.js, which already knows the same three
const HABIT = {
  money: { n: 'Careful with money', d: 'You kept your debts low. Their loans always cost half a point less.', k: 'rate', by: .005 },
  people: { n: 'Good with people', d: 'Guests loved your hotels. Their staff always cost 3% less.', k: 'staff', by: .03 },
  build: { n: 'A builder\'s eye', d: 'You bought and built. Their building work always costs 5% less.', k: 'build', by: .05 } };
const famX = (s, k) => { const h = s.fam && s.fam.k === 'trait' && HABIT[s.fam.x]; return h && h.k === k ? h.by : 0; };
// the story is over, or the company is very large. One that failed has nothing to pass on
const famOpen = s => s.over !== 'bust' && s.over !== 'fired' && s.over !== 'challenge' && (s.mode === 'story' && partOf(s) >= PARTS.length || stake(s) >= FAMAT);
const habitOf = s => { const hs = mine(s); return ltv(s) < .3 ? 'money' : hs.length && hs.reduce((a, h) => a + h.rep, 0) / hs.length >= 72 ? 'people' : 'build'; };
const famHotels = s => mine(s).filter(h => !(h.work && h.work.k === 'build')).sort((a, b) => b.t - a.t || b.rep - a.rep || a.id - b.id);
const famBoss = s => mine(s).map(h => h.gm).filter(Boolean).sort((a, b) => b.k - a.k)[0] || null;
// what this company can hand down. Someone who sold every hotel still has a name and a habit
const famKeeps = s => HANDED.filter(k => k === 'hotel' ? famHotels(s).length : k === 'boss' ? famBoss(s) : true);
const famEntry = s => { const f = s.founder; return { n: f.n, co: f.co, p: f.p, logo: f.logo, c: f.c, y: musYear(s.week), w: Math.round(stake(s)), h: mine(s).length }; };
const famTrim = a => a.length > FAMMAX ? [a[0], ...a.slice(1 - FAMMAX)] : a; // the one who began it all always stays
// what the heir carries into the new game. Nothing in the old one changes
function passOn(s, { n, p, k, h }) {
  if (!famOpen(s)) return null; if (!famKeeps(s).includes(k)) k = 'name';
  const f = s.founder, from = famHotels(s).find(x => x.id === +h) || famHotels(s)[0], g = famBoss(s);
  return { k, founder: founderOf({ n, p, set: k === 'name' ? 1 : 0, ...k === 'name' ? { co: f.co, logo: f.logo, c: f.c } : {} }), fam: { gen: (s.fam ? s.fam.gen : 1) + 1, a: famTrim([...s.fam ? s.fam.a : [], famEntry(s)]), k, ...k === 'trait' ? { x: habitOf(s) } : {} },
    ...k === 'hotel' ? { hotel: from.name } : {}, ...k === 'boss' ? { boss: { name: g.name, face: g.face, k: g.k, t: g.t } } : {} };
}
function famName(s, h, to) { // the new world has its own hotels, and one of them may already have this name
  const was = h.name, twin = s.hotels.find(x => x !== h && x.name === to), the = n => 'the ' + n.replace(/^The /, ''); if (twin) twin.name = was; h.name = to;
  for (const f of s.feed) f.t = f.t.replace(`the ${was}`, () => the(to)).replace(was, () => to); s.fresh = s.fresh.map(t => t.replace(`the ${was}`, () => the(to)).replace(was, () => to));
  const sign = s.mus.a.find(p => p.k === 'sign'); if (sign) sign.n = to.slice(0, MUSNAME);
}
// a game that has just begun, with the keepsake added. Uses none of the game's luck, so the rest of the seed stays as it was
function heirStart(s, gift) {
  if (!gift || s.week !== 1) return s; const h = mine(s)[0], was = fair(h), val = target(h), c = s.co.you; s.fam = gift.fam; famStart(s); s.founder = founderOf(gift.founder);
  if (gift.k === 'name') h.rep = Math.min(100, h.rep + GIFT.rep);
  if (gift.k === 'hotel') { famName(s, h, gift.hotel); const own = h.cond; h.cond = Math.max(own, GIFT.cond); while (h.cond > own && target(h) - val > GIFT.most) h.cond--; }
  if (gift.k === 'boss') { // a little rusty in a small motel, and paid for the first year
    const b = gift.boss, k = Math.min(GIFT.skill, b.k), pay = Math.round(fairPay(k) / 10) * 10; h.gm = { name: b.name, face: b.face, r: 'ops', k, t: b.t, pay, mood: 80, since: 1, weeks: 0 }; h.mgr = true; c.cash += pay * GIFT.paid;
    for (const l of [s.gms, s.pool, s.crew.pool, s.hq.pool]) if (l.some(p => p.name === b.name)) rename(s, l);
  }
  h.rate = Math.round(h.rate * fair(h) / was); h.val += target(h) - val;
  h.occ = forecast(s, h, h.rate); h.nights = h.occ * full(h); h.rev = h.nights * (h.rate + extra(h)); h.last = Math.round(profitAt(s, h, h.rate)); h.hist = Array(8).fill(h.last);
  const from = s.fam.a[s.fam.a.length - 1]; say(s, `${from.n || 'The last owner'} handed you the keys.`); s.qtr.nw = stake(s); s.nw = []; track(s); return s;
}
function famStart(s) {
  const f = s.fam, whole = (v, lo = 0) => Number.isInteger(v) && v >= lo; if (s.heir !== undefined) { s.heir = tidy(s.heir, NAMELEN) || 'an heir'; }
  if (!f || typeof f !== 'object' || !Array.isArray(f.a)) { s.fam = null; return; }
  const a = famTrim(f.a.filter(o => o && typeof o === 'object' && whole(o.y, 1) && Number.isFinite(o.w) && whole(o.h)).map(o => { const { set, ...who } = founderOf(o); return { ...who, y: o.y, w: o.w, h: o.h }; })), k = HANDED.includes(f.k) ? f.k : 'name';
  s.fam = a.length ? { gen: whole(f.gen, 2) ? f.gen : a.length + 1, a, k, ...k === 'trait' ? { x: has_(HABIT, f.x) ? f.x : 'money' } : {} } : null;
}
