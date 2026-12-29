// Room to Grow: named regulars who come back over the years. Rules only, no drawing.
// s.regs holds { seed, pool, met, next }. Using its own seed via rnd(s.regs) means
// the same game seed always draws the same cast and visits, while bots and players
// who ignore regulars get the exact same game as before.
// Ignoring regulars never hurts a hotel: a disappointed regular only loses loyalty
// and may eventually move to a rival. Winning a regular grants one small lasting perk.
const REG_DRAW = 8, REG_MAX = 5, REG_COMP = 180;
const REG_WANT = {
  quiet: { n: 'A quiet room', d: 'Quiet style or condition 65+', ok: h => h.style === 'quiet' || h.cond >= 65 },
  bfast: { n: 'Breakfast', d: 'A breakfast room', ok: h => h.am.includes('bfast') },
  garden: { n: 'Garden or pool', d: 'A garden terrace or pool', ok: h => h.am.includes('garden') || h.am.includes('pool') },
  gym: { n: 'A gym', d: 'A gym on site', ok: h => h.am.includes('gym') },
  clean: { n: 'Sharp upkeep', d: 'Condition 70 or better', ok: h => h.cond >= 70 },
  pool: { n: 'Pool or spa', d: 'A pool or spa', ok: h => h.am.includes('pool') || h.am.includes('spa') },
  value: { n: 'A fair rate', d: 'Rate near or below fair value', ok: h => h.rate <= fair(h) * 1.02 },
  park: { n: 'Easy parking', d: 'A parking garage or motel lot', ok: h => h.am.includes('park') || h.t === 1 },
  service: { n: 'Attentive staff', d: 'Attentive staffing', ok: h => h.staff >= 2 },
  dine: { n: 'Dinner on site', d: 'A restaurant or rooftop bar', ok: h => h.am.includes('dine') || h.am.includes('roof') },
};
// 12 written characters (plain ASCII, no real people or brands).
// city: favorite city index in CITY. bud: nightly budget (scales up slightly for grand hotels).
// perk: small lasting bonus when loyalty reaches REG_MAX.
const REG_CAST = [
  { id: 'clara', n: 'Clara Bennett', job: 'Harbor pilot', city: 0, bud: 145, want: 'quiet', line: 'Sleeps during the day after late ships come in.', perk: { k: 'pull', v: .02, city: 0, d: '+2% guests in Port Avalon' } },
  { id: 'devon', n: 'Devon Park', job: 'Rail inspector', city: 7, bud: 125, want: 'bfast', line: 'Always on the platform before six, coffee in hand.', perk: { k: 'rep', v: 1, d: '+1 reputation at your hotels' } },
  { id: 'martha', n: 'Martha Kowalski', job: 'Retired botanist', city: 9, bud: 210, want: 'garden', line: 'Brings a folding notebook for the courtyard plants.', perk: { k: 'pull', v: .02, city: 9, d: '+2% guests in Vinehurst' } },
  { id: 'hector', n: 'Hector Ruiz', job: 'Sound engineer', city: 2, bud: 195, want: 'gym', line: 'Finds the nearest weights the moment he drops his bag.', perk: { k: 'pull', v: .015, city: 2, d: '+1.5% guests in Kingsbridge' } },
  { id: 'nadia', n: 'Nadia Samir', job: 'Night nurse', city: 3, bud: 115, want: 'clean', line: 'Notices crisp sheets and spotless hallways first.', perk: { k: 'rep', v: 1, d: '+1 reputation at your hotels' } },
  { id: 'graham', n: 'Graham Bellwood', job: 'Ski coach', city: 1, bud: 175, want: 'pool', line: 'Swears by warm water after a cold day on the ridge.', perk: { k: 'pull', v: .02, city: 1, d: '+2% guests in Pine Summit' } },
  { id: 'tessa', n: 'Tessa Holloway', job: 'Bookshop buyer', city: 11, bud: 160, want: 'value', line: 'Keeps a ledger of every fair room rate in town.', perk: { k: 'cash', v: 250, d: '+$250 a week in referrals' } },
  { id: 'oscar', n: 'Oscar Berg', job: 'Marine surveyor', city: 12, bud: 205, want: 'park', line: 'Drives a station wagon packed with brass gear.', perk: { k: 'pull', v: .02, city: 12, d: '+2% guests in Silver Bay' } },
  { id: 'priya', n: 'Priya Nair', job: 'Wedding florist', city: 10, bud: 185, want: 'service', line: 'Remembers every front-desk clerk who lent her a vase.', perk: { k: 'cash', v: 300, d: '+$300 a week in referrals' } },
  { id: 'benji', n: 'Benji Boateng', job: 'Trail photographer', city: 6, bud: 130, want: 'quiet', line: 'Walks before dawn and needs deep quiet by nine.', perk: { k: 'pull', v: .02, city: 6, d: '+2% guests in Red Mesa' } },
  { id: 'yvonne', n: 'Yvonne Pelletier', job: 'Pastry judge', city: 14, bud: 260, want: 'dine', line: 'Quietly grades the dinner menu on a pocket card.', perk: { k: 'cash', v: 350, d: '+$350 a week in referrals' } },
  { id: 'walt_k', n: 'Arthur Kemp', job: 'Ferry captain', city: 13, bud: 220, want: 'pool', line: 'Takes two weeks ashore every season and tips generously.', perk: { k: 'pull', v: .02, city: 13, d: '+2% guests in Coral Key' } },
];
const regById = id => REG_CAST.find(x => x.id === id) || null;
const regBudget = (c, h) => Math.round(c.bud * (h && h.t === 3 ? 1.25 : 1));
const regCompCost = (c, h) => Math.round(REG_COMP * priceNow * (h ? T[h.t].m : 1) / 10) * 10;

function regsNew(seed) {
  const o = { seed: (seed ^ 0x4b1d5e3) | 0 };
  const deck = REG_CAST.map(x => x.id);
  for (let i = deck.length - 1; i > 0; i--) { const j = (rnd(o) * (i + 1)) | 0; [deck[i], deck[j]] = [deck[j], deck[i]]; }
  return { seed: o.seed, pool: deck.slice(0, REG_DRAW), met: [], auto: 0, next: 4 + ((rnd(o) * 4) | 0) };
}
function regsStart(s) {
  const okId = id => !!regById(id), r = s.regs;
  if (!r || typeof r !== 'object' || !Array.isArray(r.pool) || !Array.isArray(r.met)) { s.regs = regsNew(s.seed | 0); return; }
  const seed = Number.isInteger(r.seed) ? r.seed : (s.seed ^ 0x4b1d5e3) | 0;
  const pool = r.pool.filter(okId);
  const met = r.met.filter(m => m && okId(m.id)).map(m => ({
    id: m.id,
    l: Number.isInteger(m.l) ? clamp(m.l, 0, REG_MAX) : 1,
    st: m.st === 'won' || m.st === 'lost' ? m.st : 'here',
    at: Number.isInteger(m.at) && m.at >= 0 ? m.at : s.week + 5,
    visits: Number.isInteger(m.visits) && m.visits >= 0 ? m.visits : 1,
    comp: m.comp ? 1 : 0,
    used: m.used ? 1 : 0,
    perkOn: m.perkOn ? 1 : 0,
    retry: m.retry ? 1 : 0,
    rival: m.st === 'lost' && CO[m.rival] ? m.rival : null,
    last: typeof m.last === 'string' ? m.last.slice(0, 120) : '',
  }));
  const next = Number.isInteger(r.next) && r.next >= 0 ? r.next : s.week + 8;
  s.regs = { seed, pool, met, auto: r.auto === 1 ? 1 : 0, next }; // same key order as regsNew, so a loaded game matches one that never stopped
}
// checks whether hotel h satisfies regular c right now
function regHappy(h, c) {
  if (!h || h.o !== 'you') return { ok: false, why: 'no open hotel' };
  if (shut(h)) return { ok: false, why: 'closed for work' };
  const bud = regBudget(c, h), want = REG_WANT[c.want];
  if (h.rate > bud) return { ok: false, why: `over budget ($${Math.round(h.rate)} > $${bud})` };
  if (!want.ok(h)) return { ok: false, why: `missing ${want.n.toLowerCase()}` };
  return { ok: true, why: `${want.n} and within budget` };
}
function regPickHotel(s, c) {
  const hs = mine(s).filter(h => !shut(h));
  if (!hs.length) return null;
  const fav = hs.filter(h => cityOf(h) === c.city);
  const pool = fav.length ? fav : hs;
  // prefer a hotel that already meets their want and budget, then highest reputation
  return [...pool].sort((a, b) => (regHappy(b, c).ok ? 1 : 0) - (regHappy(a, c).ok ? 1 : 0) || b.rep - a.rep || b.cond - a.cond || a.id - b.id)[0];
}
function regLostTo(s) {
  const list = foes(s).filter(o => rivalHostile(s, o));
  return list.length ? list[(rnd(s.regs) * list.length) | 0] : null;
}
function regsWeek(s) {
  if (!s.regs) regsStart(s);
  const r = s.regs, hs = mine(s);
  if (!hs.length) return;
  autoRegPerks(s);
  // weekly referral perk from won regulars whose perk is active
  const tip = r.met.reduce((a, m) => {
    if (m.st !== 'won' || !m.perkOn) return a;
    const c = regById(m.id);
    return a + (c && c.perk.k === 'cash' ? c.perk.v : 0);
  }, 0);
  if (tip > 0) { s.co.you.cash += tip; book(s, 'fee', tip); }
  // replenish pool with remaining cast members, or invite back a regular lost at least a year ago
  if (!r.pool.length && s.week >= r.next) {
    const seen = new Set(r.met.map(m => m.id));
    const unseen = REG_CAST.filter(c => !seen.has(c.id));
    if (unseen.length) {
      const open = unseen.filter(c => s.cities.includes(c.city));
      const pickFrom = open.length ? open : unseen;
      const deck = pickFrom.map(c => c.id);
      for (let i = deck.length - 1; i > 0; i--) { const j = (rnd(r) * (i + 1)) | 0; [deck[i], deck[j]] = [deck[j], deck[i]]; }
      r.pool.push(...deck);
    } else {
      const back = r.met.filter(m => m.st === 'lost' && s.week - m.at >= 52);
      if (back.length) {
        const m = back[(rnd(r) * back.length) | 0], c = regById(m.id);
        if (c) {
          m.st = 'here'; m.l = 1; m.rival = null; m.retry = 0; m.at = s.week + 4 + ((rnd(r) * 4) | 0);
          m.last = 'Returned to give your hotels another try.';
          say(s, `${c.n} (${c.job.toLowerCase()}) is back and plans to stay with you again.`);
        }
      }
      r.next = s.week + 16 + ((rnd(r) * 8) | 0);
    }
  }
  // meet a new regular when scheduled
  if (r.pool.length && s.week >= r.next) {
    const id = r.pool.shift(), c = regById(id), h = regPickHotel(s, c);
    if (c && h) {
      const m = { id, l: 1, st: 'here', at: s.week + 4 + ((rnd(r) * 4) | 0), visits: 1, comp: 0, used: 0, perkOn: 0, retry: 0, rival: null, last: `Checked into ${h.name}. Wants ${REG_WANT[c.want].n.toLowerCase()}.` };
      r.met.push(m);
      say(s, `${c.n} (${c.job.toLowerCase()}) stayed at ${h.name} and plans to come back.`);
    }
    r.next = s.week + 10 + ((rnd(r) * 5) | 0);
  }
  // returning visits
  for (const m of r.met) {
    if (m.st !== 'here' || s.week < m.at) continue;
    const c = regById(m.id); if (!c) continue;
    const h = regPickHotel(s, c); if (!h) continue; // every hotel is closed for work, so the visit and any upgrade wait for a door to open
    const res = regHappy(h, c), bonus = m.comp ? 1 : 0;
    m.comp = 0; m.visits++;
    m.at = s.week + 4 + ((rnd(r) * 4) | 0);
    if (res.ok || bonus) {
      const gain = (res.ok ? 1 : 0) + bonus;
      m.l = Math.min(REG_MAX, m.l + gain);
      m.last = res.ok
        ? `Loved ${h.name}: ${res.why}.`
        : `Appreciated the upgraded stay at ${h.name}.`;
      if (m.l >= REG_MAX) {
        m.st = 'won';
        if (m.used) m.perkOn = 1;
        say(s, `${c.n} is now a loyal regular. Perk${m.perkOn ? '' : ' ready'}: ${regPerkText(s, c)}.`, 'good');
      }
    } else {
      m.l = Math.max(0, m.l - 1);
      m.last = `Disappointed at ${h.name}: ${res.why}.`;
      if (m.l <= 0 && !m.retry) {
        m.retry = 1;
        m.last = `Disappointed at ${h.name}: ${res.why}. Giving you one more visit.`;
        say(s, `${c.n} will give you another chance.`);
      } else if (m.l <= 0) {
        m.st = 'lost'; m.rival = regLostTo(s);
        say(s, m.rival ? `${c.n} moved their stays to ${CO[m.rival]}.` : `${c.n} is staying somewhere else now.`);
      }
    }
  }
  autoRegPerks(s);
}
function compRegular(s, id) {
  if (!s.regs) regsStart(s);
  const m = s.regs.met.find(x => x.id === id && x.st === 'here');
  if (!m || m.comp) return false;
  const c = regById(id), h = regPickHotel(s, c), cost = regCompCost(c, h);
  if (!h) return false;
  if (s.co.you.cash < cost) return false;
  s.co.you.cash -= cost; bookFar(s, -cost); m.comp = 1; m.used = 1;
  say(s, `Left an upgrade note for ${c.n}'s next visit.`);
  return true;
}
function acceptRegPerk(s, id, auto = false) {
  if (!s.regs) regsStart(s);
  const m = s.regs.met.find(x => x.id === id && x.st === 'won');
  if (!m || m.perkOn) return false;
  const c = regById(id);
  m.perkOn = 1; m.used = 1;
  say(s, `${auto ? 'Auto-accepted' : 'Accepted'} ${c.n}'s perk: ${regPerkText(s, c)}.`, 'good');
  return true;
}
// Free loyalty rewards only. Never buy a stay upgrade on the player's behalf.
function autoRegPerks(s) {
  if (!s.regs.auto || s.co.you.cash < 0) return;
  for (const m of s.regs.met) if (m.st === 'won' && !m.perkOn) acceptRegPerk(s, m.id, true);
}
function toggleRegAuto(s) {
  if (!s.regs) regsStart(s);
  s.regs.auto = s.regs.auto ? 0 : 1;
  autoRegPerks(s);
}
// ---------- small lasting perks from won regulars ----------
function regPull(s, h) {
  if (!s || !s.regs || !h || h.o !== 'you') return 1;
  let b = 0;
  for (const m of s.regs.met) {
    if (m.st !== 'won' || !m.perkOn) continue;
    const c = regById(m.id);
    if (c && c.perk.k === 'pull' && (c.perk.city === undefined || cityOf(h) === c.perk.city)) b += c.perk.v;
  }
  return 1 + b;
}
function regRep(s, h) {
  if (!s || !s.regs || !h || h.o !== 'you') return 0;
  let b = 0;
  for (const m of s.regs.met) {
    if (m.st !== 'won' || !m.perkOn) continue;
    const c = regById(m.id);
    if (c && c.perk.k === 'rep') b += c.perk.v;
  }
  return b;
}
const regPerkText = (s, c) => c.perk.d + (c.perk.city !== undefined && !s.cities.includes(c.perk.city) ? ' (once that city opens)' : '');
function regsView(s, h) {
  if (!s.regs) regsStart(s);
  const r = s.regs, hereCity = h ? cityOf(h) : -1;
  const list = r.met.map(m => {
    const c = regById(m.id), want = REG_WANT[c.want], targetH = regPickHotel(s, c) || h; // the hotel they will really choose, not the one on screen
    const check = regHappy(targetH, c);
    return {
      id: c.id, n: c.n, job: c.job, line: c.line, city: c.city, cityName: CITY[c.city].n,
      bud: regBudget(c, targetH), want: want.n, wantDesc: want.d,
      perk: regPerkText(s, c), perkOn: !!m.perkOn, l: m.l, max: REG_MAX, st: m.st,
      at: m.at, wait: Math.max(0, m.at - s.week), visits: m.visits, comp: m.comp, retry: !!m.retry,
      rival: m.rival ? CO[m.rival] : '', last: m.last,
      here: c.city === hereCity, ok: check.ok, why: check.why,
      to: targetH ? targetH.name : '', cost: regCompCost(c, targetH),
    };
  });
  return {
    list,
    won: list.filter(x => x.st === 'won').length,
    lost: list.filter(x => x.st === 'lost').length,
    active: list.filter(x => x.st === 'here').length,
    left: r.pool.length,
    nextIn: r.pool.length ? Math.max(0, r.next - s.week) : null,
  };
}
