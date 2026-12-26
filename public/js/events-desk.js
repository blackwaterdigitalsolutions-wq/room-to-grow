// Room to Grow: Events desk (weddings, conferences, galas, retreats). Rules only, no drawing.
// Replaces the one-off wedding and conference popup events so there is one system with no duplicates.
// Own RNG seed (s.desk.seed) via rnd(s.desk): deterministic per game seed, and ignoring the desk
// stays a fair way to play. Declining an offer is always safe.
const DESK_AMS = ['conf', 'ball', 'garden'];
const DESK_MAX_OFFERS = 8;
const DESK_KIND = {
  wedding: { n: 'Wedding weekend', days: 2, share: [.55, .85], rateX: [1.35, 1.75], groups: ['The Harbor family', 'Bennett-Park wedding', 'Kowalski wedding', 'Ruiz-Nair wedding', 'The Bellwood wedding', 'Pelletier wedding'] },
  conf: { n: 'Trade conference', days: 3, share: [.45, .75], rateX: [1.25, 1.6], groups: ['Coastal Builders Guild', 'North Valley Rail Group', 'Regional Bakers Union', 'Port Logistics Forum', 'Harbor Health Summit', 'Timber & Craft Assoc.'] },
  gala: { n: 'Charity gala', days: 2, share: [.6, .9], rateX: [1.55, 1.95], groups: ['Civic Library Trust', 'Bayfront Hospital Fund', 'Lighthouse Preservation', 'Youth Sailing Benefit'] },
  retreat: { n: 'Company retreat', days: 2, share: [.35, .6], rateX: [1.3, 1.55], groups: ['Silverline Software', 'Red Mesa Surveying', 'Barrow Engineering', 'Tidewater Design'] },
};

const deskOpen = (s, h) => !!h && h.o === 'you' && h.am.some(k => DESK_AMS.includes(k));
function deskNew(seed) {
  return { seed: (seed ^ 0x6a09e667) | 0, nid: 1, offers: [], hist: [] };
}
function deskStart(s) {
  const d = s.desk;
  if (!d || typeof d !== 'object' || !Array.isArray(d.offers) || !Array.isArray(d.hist)) {
    s.desk = deskNew(s.seed | 0);
    return;
  }
  const seed = Number.isInteger(d.seed) ? d.seed : (s.seed ^ 0x6a09e667) | 0;
  const nid = Number.isInteger(d.nid) && d.nid >= 1 ? d.nid : 1;
  const offers = d.offers.filter(o => o && Number.isInteger(o.id) && Object.hasOwn(DESK_KIND, o.k) && Number.isInteger(o.h)).slice(0, DESK_MAX_OFFERS).map(o => ({
    id: o.id,
    h: o.h,
    k: o.k,
    tier: o.tier === 2 ? 2 : 1,
    who: typeof o.who === 'string' ? o.who.slice(0, 60) : DESK_KIND[o.k].n,
    rooms: Math.max(4, Math.round(Number(o.rooms) || 10)),
    days: o.days === 3 ? 3 : 2,
    pay: Math.max(0, Math.round(Number(o.pay) || 0)),
    until: Number.isInteger(o.until) ? o.until : s.week + 2,
  }));
  const hist = d.hist.filter(x => x && typeof x.t === 'string').slice(0, 8).map(x => ({
    w: Number.isInteger(x.w) ? x.w : s.week,
    t: x.t.slice(0, 120),
    net: Number.isFinite(x.net) ? Math.round(x.net) : 0,
  }));
  s.desk = { seed, nid, offers, hist };
  for (const h of s.hotels || []) if (h.evAuto !== undefined) h.evAuto = !!h.evAuto;
}
function deskQuote(s, h, o) {
  if (!h || !o) return { occRooms: 0, spare: 0, pushed: 0, lost: 0, net: 0, repHit: 0 };
  const occRooms = Math.round(clamp(h.occ || 0, 0, 1) * h.rooms);
  const spare = Math.max(0, h.rooms - occRooms);
  const pushed = Math.max(0, o.rooms - spare);
  const lost = Math.round(pushed * o.days * h.rate);
  const net = o.pay - lost;
  const repHit = pushed > 0 ? -Math.min(4, Math.max(1, Math.round(pushed / Math.max(1, h.rooms) * 6))) : 0;
  return { occRooms, spare, pushed, lost, net, repHit };
}
function deskKindsFor(h) {
  const out = [];
  if (h.am.includes('garden') || h.am.includes('ball')) out.push('wedding');
  if (h.am.includes('conf')) { out.push('conf'); out.push('retreat'); }
  if (h.am.includes('ball') && h.rep >= 60) out.push('gala');
  return out;
}
function makeOffer(s, h) {
  const d = s.desk, kinds = deskKindsFor(h);
  if (!kinds.length) return null;
  const k = kinds[(rnd(d) * kinds.length) | 0], spec = DESK_KIND[k];
  const big = (k === 'wedding' && (h.am.includes('ball') || h.rep >= 68))
    || (k === 'conf' && (h.am.includes('ball') || h.rep >= 65))
    || (k === 'gala' && h.rep >= 72)
    || (k === 'retreat' && h.rep >= 68);
  const tier = big ? 2 : 1;
  const sh = spec.share[tier - 1] * (.9 + rnd(d) * .2);
  const rooms = clamp(Math.round(h.rooms * sh), 4, h.rooms);
  const rate = Math.max(h.rate, fair(h) * .9);
  const pay = Math.round(rooms * spec.days * rate * spec.rateX[tier - 1] / 50) * 50;
  const who = spec.groups[(rnd(d) * spec.groups.length) | 0];
  return {
    id: d.nid++,
    h: h.id,
    k,
    tier,
    who,
    rooms,
    days: spec.days,
    pay,
    until: s.week + 2 + ((rnd(d) * 3) | 0),
  };
}
function deskPushHist(s, t, net) {
  s.desk.hist.unshift({ w: s.week, t, net: Math.round(net) });
  if (s.desk.hist.length > 6) s.desk.hist.pop();
}
function acceptEvent(s, id) {
  if (!s.desk) deskStart(s);
  const i = s.desk.offers.findIndex(x => x.id === id);
  if (i < 0) return false;
  const o = s.desk.offers[i], h = s.hotels.find(x => x.id === o.h);
  if (!h || h.o !== 'you' || shut(h)) return false;
  const q = deskQuote(s, h, o);
  s.desk.offers.splice(i, 1);
  s.co.you.cash += q.net; // the pay, less the room sales of the guests you had to move
  book(s, 'fee', q.net);
  if (q.repHit < 0) h.rep = clamp(h.rep + q.repHit, 0, 100);
  const label = DESK_KIND[o.k].n;
  deskPushHist(s, `${o.who} (${label.toLowerCase()}) at ${h.name}`, q.net);
  say(s, `Hosted ${o.who} at ${h.name} for ${usd(o.pay)}.${q.pushed ? ` Moving ${q.pushed} guest${q.pushed === 1 ? '' : 's'} cost ${usd(q.lost)}.` : ''}`, q.net >= 0 ? 'good' : '');
  return true;
}
function declineEvent(s, id) {
  if (!s.desk) deskStart(s);
  const i = s.desk.offers.findIndex(x => x.id === id);
  if (i < 0) return false;
  const o = s.desk.offers[i];
  s.desk.offers.splice(i, 1);
  deskPushHist(s, `Declined ${o.who}`, 0);
  return true;
}
function setDeskAuto(s, h, on) {
  if (!h || h.o !== 'you' || !h.gm) return false;
  h.evAuto = !!on;
  return true;
}
function deskWeek(s) {
  if (!s.desk) deskStart(s);
  const d = s.desk;
  // drop expired offers
  d.offers = d.offers.filter(o => o.until >= s.week && s.hotels.some(h => h.id === o.h && h.o === 'you'));
  // manager auto-handling for hotels with evAuto on
  for (const h of mine(s)) {
    if (!h.gm || !h.evAuto || shut(h)) continue;
    const mineOffers = d.offers.filter(o => o.h === h.id);
    for (const o of mineOffers) {
      const q = deskQuote(s, h, o);
      if (q.net > 0 && q.repHit >= -2) acceptEvent(s, o.id);
      else declineEvent(s, o.id);
    }
  }
  // roll new offers for unlocked hotels
  for (const h of mine(s)) {
    if (d.offers.length >= DESK_MAX_OFFERS) break;
    if (!deskOpen(s, h) || shut(h)) continue;
    const openHere = d.offers.filter(o => o.h === h.id).length;
    if (openHere >= 2) continue;
    if (rnd(d) < .24) {
      const o = makeOffer(s, h);
      if (o) {
        d.offers.push(o);
        say(s, `New event offer at ${h.name}: ${o.who} (${DESK_KIND[o.k].n.toLowerCase()}, ${usd(o.pay)}).`, 'deal');
      }
    }
  }
}
function deskView(s, h) {
  if (!s.desk) deskStart(s);
  const open = deskOpen(s, h);
  const offers = h ? s.desk.offers.filter(o => o.h === h.id).map(o => ({
    ...o,
    kindName: DESK_KIND[o.k].n,
    left: Math.max(0, o.until - s.week),
    quote: deskQuote(s, h, o),
  })) : [];
  return {
    open,
    offers,
    auto: !!(h && h.gm && h.evAuto),
    canAuto: !!(h && h.gm),
    gmName: h && h.gm ? h.gm.name.split(' ')[0] : '',
    shut: !!(h && shut(h)),
    hist: s.desk.hist.slice(0, 4),
    hasConf: !!(h && h.am.includes('conf')),
    hasBall: !!(h && h.am.includes('ball')),
    hasGarden: !!(h && h.am.includes('garden')),
  };
}
