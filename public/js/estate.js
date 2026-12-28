// Room to Grow: your estate (#215). Build a mansion room by room with personal money. Rules only, no drawing.
// s.estate = null until the land is bought, then { land: week, name: '', rooms: { hall: { lv: 1, w: 0 }, ... }, dark: 1 after a week its upkeep was not paid }.
// Ignoring the estate changes nothing: zero upkeep, zero fame, zero value, zero randomness.
const ESTATE_LAND = 25e5; // at the start. Like the rooms, it follows prices
const ESTATE_FAME_MAX = 24;
const ESTATE_NAME_LEN = 26;
const ESTATE_ORDER = ['hall', 'wing', 'garage', 'gallery', 'deck', 'garden'];
const ESTATE_ROOMS = {
  hall:    { n: 'Main hall',         d: 'The heart of the house, with your portrait and staircase.',         c: [0, 12e5, 32e5], w: [0, 4, 6], up: [1800, 3200, 5200], f: [2, 4, 6] },
  wing:    { n: 'Living wing',       d: 'Warm sitting rooms, hearth, library shelves and guest suites.',   c: [18e5, 35e5, 65e5], w: [4, 5, 7], up: [2200, 4000, 6800], f: [3, 5, 8] },
  garage:  { n: 'Garage',            d: 'Shows the cars you own, with room to grow your collection.',      c: [9e5, 21e5, 42e5], w: [3, 4, 6], up: [1000, 1900, 3200], f: [1, 2.5, 4], cap: [2, 4, 6] },
  gallery: { n: 'Gallery',           d: 'Framed walls and plinths displaying the art you have won.',       c: [14e5, 30e5, 58e5], w: [3, 5, 6], up: [1400, 2600, 4500], f: [2, 4, 6], cap: [4, 8, 12] },
  deck:    { n: 'Boathouse and pad', d: 'A private slip and landing pad for your boats and jet.',          c: [26e5, 52e5, 95e5], w: [5, 6, 8], up: [3000, 5400, 8800], f: [2.5, 4.5, 7], cap: [1, 2, 3] },
  garden:  { n: 'Grounds and garden',d: 'Stone paths, clipped hedges, fountain and evening lamps.',        c: [11e5, 24e5, 48e5], w: [3, 4, 6], up: [1200, 2200, 3800], f: [2, 3.5, 5.5] },
};

const estateOn = s => !!(s && s.estate && s.estate.rooms);
const estateRoom = (s, k) => estateOn(s) && s.estate.rooms[k] || null;
const estateLv = (s, k) => { const r = estateRoom(s, k); return r ? r.lv : 0; };
const estateDoneLv = (s, k) => { const r = estateRoom(s, k); return r ? Math.max(0, r.lv - (r.w > 0 ? 1 : 0)) : 0; };
const estateCost = (k, lv) => ESTATE_ROOMS[k] && lv >= 1 && lv <= 3 ? ESTATE_ROOMS[k].c[lv - 1] : 0;
const estateNextLv = (s, k) => { const r = estateRoom(s, k); return r ? r.lv + 1 : 1; };
const estateCap = (s, k) => { const spec = ESTATE_ROOMS[k], lv = estateDoneLv(s, k); return spec && spec.cap && lv > 0 ? spec.cap[lv - 1] : 0; };

function estateCars(s) {
  if (!s || !s.me || !s.me.things) return [];
  // every car in the game, so a new one never has to be added here. The dearest get the bays first
  return Object.keys(THING).filter(k => THING[k].cat === 'car' && owns(s, k)).sort((a, b) => THING[b].c - THING[a].c);
}

function estateCraft(s) {
  if (!s || !s.me || !s.me.things) return [];
  return ['yacht', 'sail', 'jet'].filter(k => owns(s, k));
}

function estateArt(s) {
  if (!s || !s.me || !Array.isArray(s.me.art)) return [];
  return s.me.art;
}

// everything you own that belongs in a room. A room shows as much of it as its level has space for, see estateShown
const estateOwned = (s, k) => k === 'garage' ? estateCars(s) : k === 'gallery' ? estateArt(s) : k === 'deck' ? estateCraft(s) : [];
const estateShown = (s, k) => estateOwned(s, k).slice(0, estateCap(s, k));

function estateUpkeep(s) {
  if (!estateOn(s)) return 0;
  let sum = 0;
  for (const k of ESTATE_ORDER) {
    const lv = estateDoneLv(s, k);
    if (lv > 0) sum += ESTATE_ROOMS[k].up[lv - 1];
  }
  return sum;
}

function estateWorth(s) {
  if (!estateOn(s)) return 0;
  let spent = ESTATE_LAND * priceNow;
  for (const k of ESTATE_ORDER) {
    const lv = estateDoneLv(s, k);
    for (let i = 1; i <= lv; i++) spent += ESTATE_ROOMS[k].c[i - 1];
  }
  return Math.round(spent * .75);
}

function estateFame(s) {
  if (!estateOn(s) || s.estate.dark) return 0;
  let f = 0;
  for (const k of ESTATE_ORDER) {
    const lv = estateDoneLv(s, k);
    if (lv > 0) f += ESTATE_ROOMS[k].f[lv - 1];
  }
  return Math.min(ESTATE_FAME_MAX, f);
}

// what the next level changes: fame (a house stops at ESTATE_FAME_MAX), weekly upkeep and how many more things fit
function estateGain(s, k) {
  const spec = ESTATE_ROOMS[k], next = estateNextLv(s, k), at = (a, lv) => lv > 0 ? a[lv - 1] : 0;
  if (!estateOn(s) || next > 3) return null;
  const all = ESTATE_ORDER.reduce((n, r) => n + at(ESTATE_ROOMS[r].f, estateDoneLv(s, r)), 0), up = a => at(a, next) - at(a, estateDoneLv(s, k));
  return { fame: Math.min(ESTATE_FAME_MAX, all + up(spec.f)) - Math.min(ESTATE_FAME_MAX, all), up: up(spec.up), cap: spec.cap ? up(spec.cap) : 0 };
}

function estateBuyWhy(s) {
  if (!s || !s.me) return 'notready';
  if (estateOn(s)) return 'owned';
  if (s.me.cash < ESTATE_LAND * priceNow) return 'cash';
  return '';
}

function buyEstate(s, name = '') {
  if (estateBuyWhy(s)) return false;
  s.me.cash -= ESTATE_LAND * priceNow;
  s.estate = {
    land: s.week,
    name: tidy(name, ESTATE_NAME_LEN),
    rooms: { hall: { lv: 1, w: 0 } },
  };
  say(s, 'You bought the hillside land for your estate. The main hall is ready.', 'good');
  return true;
}

function setEstateName(s, name) {
  if (!estateOn(s)) return false;
  s.estate.name = tidy(name, ESTATE_NAME_LEN);
  return true;
}

function estateBuildWhy(s, k) {
  if (!estateOn(s)) return 'noland';
  if (!has_(ESTATE_ROOMS, k)) return 'badroom';
  const r = estateRoom(s, k);
  if (r && r.w > 0) return 'busy';
  const next = estateNextLv(s, k);
  if (next > 3) return 'max';
  const cost = estateCost(k, next);
  if (s.me.cash < cost) return 'cash';
  return '';
}

function buildEstateRoom(s, k) {
  if (estateBuildWhy(s, k)) return false;
  const next = estateNextLv(s, k), spec = ESTATE_ROOMS[k], cost = spec.c[next - 1], w = spec.w[next - 1];
  s.me.cash -= cost;
  s.estate.rooms[k] = { lv: next, w };
  say(s, next === 1 ? `Builders broke ground on the ${spec.n.toLowerCase()} at your estate.` : `Builders started expanding the ${spec.n.toLowerCase()} to level ${next}.`, 'good');
  return true;
}

// short: the owner had nothing left to sell and still could not pay. An unpaid house brings no fame, or keeping one would be free for anybody who is broke
function estatePaid(s, short) {
  if (!estateOn(s) || !!s.estate.dark === short) return;
  if (short) { s.estate.dark = 1; say(s, 'You could not pay for your estate this week. The lights are off.', 'bad'); }
  else { delete s.estate.dark; say(s, 'The lights are on again at your estate.', 'good'); }
}

function estateWeek(s) {
  if (!estateOn(s)) return;
  for (const k of ESTATE_ORDER) {
    const r = s.estate.rooms[k];
    if (r && r.w > 0) {
      r.w--;
      if (r.w === 0) {
        const spec = ESTATE_ROOMS[k];
        say(s, r.lv === 1 ? `The ${spec.n.toLowerCase()} at your estate is finished.` : `Your ${spec.n.toLowerCase()} is now level ${r.lv}.`, 'good');
      }
    }
  }
}

function estateView(s) {
  if (!estateOn(s)) {
    return {
      on: false,
      land: ESTATE_LAND * priceNow,
      canBuy: !estateBuyWhy(s),
      name: '',
      fame: 0,
      upkeep: 0,
      worth: 0,
      rooms: [],
    };
  }
  const rooms = ESTATE_ORDER.map(k => {
    const spec = ESTATE_ROOMS[k], r = estateRoom(s, k), lv = r ? r.lv : 0, doneLv = estateDoneLv(s, k);
    const next = lv < 3 ? lv + 1 : 0, why = estateBuildWhy(s, k);
    const cap = spec.cap && doneLv > 0 ? spec.cap[doneLv - 1] : 0;
    const items = estateShown(s, k);
    return {
      k,
      n: spec.n,
      d: spec.d,
      lv,
      doneLv,
      w: r ? r.w : 0,
      up: doneLv > 0 ? spec.up[doneLv - 1] : 0,
      fame: doneLv > 0 ? spec.f[doneLv - 1] : 0,
      cap,
      items,
      owned: estateOwned(s, k).length,
      gain: estateGain(s, k),
      next,
      cost: next ? spec.c[next - 1] : 0,
      weeks: next ? spec.w[next - 1] : 0,
      why,
    };
  });
  return {
    on: true,
    land: ESTATE_LAND * priceNow,
    canBuy: false,
    name: s.estate.name || `${youName(s)} Estate`,
    dark: !!s.estate.dark,
    fame: estateFame(s),
    upkeep: estateUpkeep(s),
    worth: estateWorth(s),
    rooms,
  };
}

function estateStart(s) {
  if (!s || s.estate === undefined || s.estate === null) { s.estate = null; return; }
  const e = s.estate;
  if (typeof e !== 'object' || !e.rooms || typeof e.rooms !== 'object') { s.estate = null; return; }
  const rooms = {};
  for (const k of ESTATE_ORDER) {
    const r = e.rooms[k];
    if (!r || typeof r !== 'object') continue;
    const lv = Number.isInteger(r.lv) && r.lv >= 1 && r.lv <= 3 ? r.lv : 1;
    const w = Number.isInteger(r.w) && r.w > 0 ? Math.min(r.w, ESTATE_ROOMS[k].w[lv - 1] || 8) : 0;
    rooms[k] = { lv, w };
  }
  if (!rooms.hall) rooms.hall = { lv: 1, w: 0 };
  s.estate = {
    land: Number.isInteger(e.land) && e.land >= 0 ? Math.min(e.land, s.week) : s.week,
    name: tidy(e.name, ESTATE_NAME_LEN),
    rooms,
    ...e.dark ? { dark: 1 } : {},
  };
}
