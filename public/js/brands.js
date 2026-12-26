// Room to Grow: a family of brands (Wave 4, #211). Rules only, no drawing.
// Keeps s.brand as the first brand in the family untouched so old saves keep their exact
// strength, flags, and fees. Extra brands live in s.brands and unlock once s.brand.str >= 45.
const BRAND_UNLOCK = 45;
const BRAND_TIERS = {
  budget: {
    n: 'Value', cost: 40e3, sup: 200, roy: .07,
    d: 'Motels and fair-priced stays. Easy standards, lower fees.',
    fit: h => h.t <= 2 && h.cond >= 45 && h.rate <= fair(h) * 1.05,
    need: 'Motel or hotel, condition 45+, rate near or below fair value.',
  },
  biz: {
    n: 'Business', cost: 65e3, sup: 350, roy: .095,
    d: 'Work travelers and meetings. Steady fees, mid-tier standards.',
    fit: h => h.t >= 2 && h.cond >= 65 && h.rep >= 60 && h.am.some(k => ['conf', 'gym', 'lounge'].includes(k)),
    need: 'Hotel or grand, condition 65+, rep 60+, meeting rooms/gym/lounge.',
  },
  lux: {
    n: 'Luxury', cost: 100e3, sup: 500, roy: .12,
    d: 'Flagship grand hotels. Top fees, strict standards.',
    fit: h => h.t === 3 && h.cond >= 80 && h.rep >= 75 && h.am.some(k => ['spa', 'dine', 'lounge'].includes(k)),
    need: 'Grand hotel, condition 80+, rep 75+, spa/restaurant/lounge.',
  },
};
const cleanBrandName = x => String(x || '').replace(/<[^>]*>/g, '').replace(/[^\x20-\x7e]/g, '').trim().slice(0, 22);

function brandsStart(s) {
  const src = s.brands && typeof s.brands === 'object' ? s.brands : {};
  const list = {};
  for (const k of Object.keys(BRAND_TIERS)) {
    const b = src.list && src.list[k];
    if (b && typeof b === 'object' && cleanBrandName(b.n)) {
      list[k] = {
        n: cleanBrandName(b.n),
        str: Number.isFinite(b.str) ? clamp(b.str, 0, 100) : 25,
        avg: Number.isFinite(b.avg) ? b.avg : 0,
      };
    } else list[k] = null;
  }
  s.brands = { list };
  for (const h of s.hotels || []) {
    if (h.brandK !== undefined && !Object.hasOwn(BRAND_TIERS, h.brandK)) delete h.brandK;
  }
}
const brandsUnlocked = s => !!(s.brand && s.brand.str >= BRAND_UNLOCK);
const activeBrands = s => {
  if (!s.brands || !s.brands.list) return [];
  return Object.keys(BRAND_TIERS).filter(k => !!s.brands.list[k]).map(k => ({ k, ...BRAND_TIERS[k], ...s.brands.list[k] }));
};
function launchBrandTier(s, k, name) {
  if (!Object.hasOwn(BRAND_TIERS, k) || !brandsUnlocked(s)) return false;
  if (!s.brands) brandsStart(s);
  if (s.brands.list[k]) return false;
  const spec = BRAND_TIERS[k], n = cleanBrandName(name) || `${s.brand.n} ${spec.n}`;
  if (s.co.you.cash < spec.cost) return false;
  s.co.you.cash -= spec.cost;
  book(s, 'hq', -spec.cost);
  s.brands.list[k] = { n, str: 28, avg: 0 };
  say(s, `Launched ${n} (${spec.n.toLowerCase()} brand).`, 'good');
  return true;
}
function setHotelBrand(s, h, k) {
  if (!h || h.o !== 'you') return false;
  if (!s.brands) brandsStart(s);
  if (!k || k === 'main') { delete h.brandK; return true; }
  if (!Object.hasOwn(BRAND_TIERS, k) || !s.brands.list[k]) return false;
  h.brandK = k;
  return true;
}
const hotelFitsBrand = (h, k) => Object.hasOwn(BRAND_TIERS, k) && BRAND_TIERS[k].fit(h);
function brandHotels(s, k) {
  return mine(s).filter(h => h.brandK === k);
}
function bestFlagFor(s, h) {
  if (!s.brand) return null;
  let best = { k: 'main', n: s.brand.n, roy: .09, str: s.brand.str };
  for (const b of activeBrands(s)) {
    if (b.fit(h) && b.str >= flagNeed(h) - 4) {
      if (!best || b.str > best.str || (b.str === best.str && b.roy > best.roy)) best = b;
    }
  }
  return best;
}
function brandSupport(s) {
  return activeBrands(s).reduce((a, b) => a + b.sup, 0);
}
function brandsWeek(s) {
  if (!s.brands) brandsStart(s);
  const act = activeBrands(s);
  if (!act.length) return;
  for (const b of act) {
    const hs = brandHotels(s, b.k);
    const fits = hs.filter(h => b.fit(h)).length;
    const miss = hs.length - fits;
    // Hotels that do not fit weaken the brand; fitting hotels strengthen it
    const target = clamp(42 + fits * 8 - miss * 22, 0, 100);
    const row = s.brands.list[b.k];
    row.str = clamp(row.str + (target - row.str) * .05, 0, 100);
    // Small net royalty vs weekly support
    const rev = hs.reduce((a, h) => a + (h.rev || 0) * (b.roy - .09), 0);
    const net = Math.round(rev - b.sup);
    row.avg = (row.avg || 0) + (net - (row.avg || 0)) * .08;
    if (net !== 0) {
      s.co.you.cash += net;
      book(s, 'fee', net);
    }
  }
}
function brandsView(s) {
  if (!s.brands) brandsStart(s);
  const first = s.brand ? { k: 'main', n: s.brand.n, str: Math.round(s.brand.str), flags: flags(s).length, fees: Math.round(fees(s)) } : null;
  const tiers = Object.keys(BRAND_TIERS).map(k => {
    const spec = BRAND_TIERS[k], cur = s.brands.list[k];
    const hs = brandHotels(s, k);
    const fits = hs.filter(h => spec.fit(h)).length;
    return {
      k, label: spec.n, cost: spec.cost, sup: spec.sup, roy: spec.roy, d: spec.d, need: spec.need,
      open: !!cur,
      n: cur ? cur.n : '',
      str: cur ? Math.round(cur.str) : 0,
      avg: cur ? Math.round(cur.avg || 0) : 0,
      hotels: hs.length,
      fits,
      miss: hs.length - fits,
    };
  });
  return {
    unlocked: brandsUnlocked(s),
    needStr: BRAND_UNLOCK,
    first,
    tiers,
    canAssign: mine(s).map(h => ({ id: h.id, name: h.name, t: h.t, brandK: h.brandK || 'main', fits: Object.fromEntries(Object.keys(BRAND_TIERS).map(k => [k, BRAND_TIERS[k].fit(h)])) })),
  };
}
