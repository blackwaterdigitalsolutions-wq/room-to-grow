// Room to Grow: a family of brands (Wave 4, #211). Rules only, no drawing.
// Keeps s.brand as the first brand in the family untouched so old saves keep their exact
// strength, flags, and fees. Extra brands live in s.brands and unlock once s.brand.str >= 45.
// h.brandK is the extra brand one of your hotels carries. A hotel that meets its standards draws more guests, one that does not
// weakens the brand. h.flag.k is the extra brand a franchise picked. Its royalty and strength are then that brand's.
const BRAND_UNLOCK = 45, BRANDDRAW = .0008, BRANDNAME = 30; // extra guests for each point of strength, on top of the first brand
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
const cleanBrandName = x => String(x || '').replace(/<[^>]*>/g, '').replace(/[^\x20-\x7e]/g, '').trim().slice(0, BRANDNAME);

function brandsStart(s) {
  // The family belongs to the company. An old save from a lost company can still carry its tiers.
  const src = s.brand && s.brands && typeof s.brands === 'object' ? s.brands : {};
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
    if (h.brandK !== undefined && !(Object.hasOwn(BRAND_TIERS, h.brandK) && list[h.brandK])) delete h.brandK;
    if (!s.brand && h.flag) h.flag = null;
    if (h.flag && h.flag.k !== undefined && !(Object.hasOwn(BRAND_TIERS, h.flag.k) && list[h.flag.k])) delete h.flag.k;
  }
}
const brandsUnlocked = s => !!(s.brand && s.brand.str >= BRAND_UNLOCK);
const activeBrands = s => {
  if (!s.brand || !s.brands || !s.brands.list) return [];
  return Object.keys(BRAND_TIERS).filter(k => !!s.brands.list[k]).map(k => ({ k, ...BRAND_TIERS[k], ...s.brands.list[k] }));
};
function launchBrandTier(s, k, name) {
  if (!Object.hasOwn(BRAND_TIERS, k) || !brandsUnlocked(s)) return false;
  if (!s.brands) brandsStart(s);
  if (s.brands.list[k]) return false;
  const spec = BRAND_TIERS[k], n = cleanBrandName(name) || `${s.brand.n} ${spec.n}`;
  if (s.co.you.cash < spec.cost) return false;
  s.co.you.cash -= spec.cost;
  book(s, 'hq', spec.cost);
  s.brands.list[k] = { n, str: 28, avg: -spec.sup };
  say(s, `Launched ${n} (${spec.n.toLowerCase()} brand).`, 'good');
  return true;
}
function setHotelBrand(s, h, k) {
  if (!h || h.o !== 'you') return false;
  if (!s.brands) brandsStart(s);
  if (!k || k === 'main') { delete h.brandK; return true; }
  if (!s.brand || !Object.hasOwn(BRAND_TIERS, k) || !s.brands.list[k]) return false;
  h.brandK = k;
  return true;
}
const hotelFitsBrand = (h, k) => Object.hasOwn(BRAND_TIERS, k) && BRAND_TIERS[k].fit(h);
function brandHotels(s, k) {
  return mine(s).filter(h => h.brandK === k);
}
// the brand an owner would fly: the strongest one that is strong enough for them and that their hotel fits, or null
function bestFlagFor(s, h) {
  if (!s.brand) return null;
  const main = { k: 'main', n: s.brand.n, roy: BRANDROY, str: s.brand.str };
  return [main, ...activeBrands(s)].filter(b => b.str >= flagNeed(h) && (b.k === 'main' || b.fit(h))).reduce((a, b) => !a || b.str > a.str ? b : a, null);
}
// the brand a franchise flies now
const flagBrand = (s, h) => { const k = h.flag && h.flag.k, b = k && s.brands && s.brands.list[k]; return b ? { k, n: b.n, roy: BRAND_TIERS[k].roy, str: b.str } : { k: 'main', n: s.brand ? s.brand.n : '', roy: BRANDROY, str: s.brand ? s.brand.str : 0 }; };
// what carrying an extra brand does for the guests of one of your hotels. 0 without one, so a game that skips this plays as before
const brandPull = (s, h) => { const b = s.brand && h.brandK && s.brands && s.brands.list[h.brandK]; return b && BRAND_TIERS[h.brandK].fit(h) ? b.str * BRANDDRAW : 0; };
// change in this hotel's weekly profit from carrying brand k, against carrying only the first brand
function brandGain(s, h, k) {
  const was = h.brandK, at = x => { if (x) h.brandK = x; else delete h.brandK; return yearly(s, () => profitAt(s, h, h.rate)); }, gain = at(k) - at(null);
  if (was) h.brandK = was; else delete h.brandK;
  return Math.round(gain);
}
function brandSupport(s) {
  return activeBrands(s).reduce((a, b) => a + b.sup, 0);
}
// strength and the running average of what each brand brings in. The money itself is in fees() and support(), with the first brand's
function brandsWeek(s) {
  if (!s.brands) brandsStart(s);
  for (const b of activeBrands(s)) {
    const hs = brandHotels(s, b.k), fits = hs.filter(h => b.fit(h)).length, miss = hs.length - fits;
    const target = clamp(42 + fits * 8 - miss * 22, 0, 100), row = s.brands.list[b.k];
    row.str = clamp(row.str + (target - row.str) * .05, 0, 100);
    row.avg += (brandFees(s, b.k) - b.sup - row.avg) * .08;
  }
}
const brandFees = (s, k) => flags(s).filter(h => h.flag.k === k).reduce((a, h) => a + (h.rev || 0) * BRAND_TIERS[k].roy, 0);
function brandsView(s) {
  if (!s.brands) brandsStart(s);
  // Classify by the same flag used by royalty(), not by the whole family's totals.
  // Keep raw fees here; display formatting rounds dollars only at the screen.
  const franch = flags(s), totals = k => {
    const hs = franch.filter(h => flagBrand(s, h).k === k);
    return { flags: hs.length, fees: hs.reduce((a, h) => a + royalty(s, h), 0) };
  };
  const first = s.brand ? { k: 'main', n: s.brand.n, str: Math.round(s.brand.str), ...totals('main') } : null;
  const family = { flags: franch.length, max: flagMax(s), fees: fees(s) };
  const tiers = Object.keys(BRAND_TIERS).map(k => {
    const spec = BRAND_TIERS[k], cur = s.brands.list[k];
    const hs = brandHotels(s, k);
    const fits = hs.filter(h => spec.fit(h)).length;
    return {
      k, label: spec.n, cost: spec.cost, sup: spec.sup, roy: spec.roy, d: spec.d, need: spec.need,
      eligible: mine(s).filter(h => !h.brandK && !shut(h) && spec.fit(h)).length,
      open: !!cur,
      n: cur ? cur.n : '',
      str: cur ? Math.round(cur.str) : 0,
      avg: cur ? Math.round(cur.avg || 0) : 0,
      hotels: hs.length,
      fits,
      miss: hs.length - fits,
      ...totals(k),
      on: cur ? hs.map(h => ({ id: h.id, name: h.name, fits: spec.fit(h), gain: brandGain(s, h, k) })) : [],
      can: cur ? mine(s).filter(h => !h.brandK && !shut(h) && spec.fit(h)).map(h => ({ id: h.id, name: h.name, gain: brandGain(s, h, k) })).sort((a, b) => b.gain - a.gain) : [],
    };
  });
  return {
    unlocked: brandsUnlocked(s),
    needStr: BRAND_UNLOCK,
    first,
    family,
    tiers,
  };
}
