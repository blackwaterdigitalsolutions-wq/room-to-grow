// Room to Grow: the company museum (#199), a hallway in your building that fills up on its own. Rules only, no drawing.
// Just for looks: it costs nothing, changes no number, never rolls the game's dice and never writes in the news.
// s.mus = { a: pieces, oldest first, out: how many went into storage }. A piece is only a few letters and numbers, and the words are made when it is shown:
// { k: kind, w: week, n: name, c: city, h: hotel id, t: its class then, x: price, o: rival, lv: office, m: how many, q: how the story went, by: 1 when only "by then" is known }
const MUSMAX = 48, MUSNAME = 40;
// one: only the first is kept. key: one for each of these. A kind with neither can fill up, so it gives way first when the hallway is full
const MUS = { sign: { one: 1 }, buy: {}, built: { one: 1 }, award: {}, cover: {}, ipo: { one: 1 }, brand: { one: 1 }, office: { key: 'lv', of: [1, 2, 3] }, rival: { key: 'o', of: RIV }, mark: { key: 'c', of: CITY.map((_, i) => i) } };
const musYear = w => Math.floor((w - 1) / 52) + 1;
// The first and the last of a kind always stay. Of the rest, the one with the closest neighbors goes, so a long game keeps something from every stretch of it
function musTrim(m) {
  while (m.a.length > MUSMAX) {
    let at = -1, gap = Infinity; m.a.forEach((p, i) => { if (MUS[p.k].one || MUS[p.k].key) return; const same = m.a.filter(x => x.k === p.k); if (p === same[0] || p === same[same.length - 1]) return; const g = m.a[Math.min(i + 1, m.a.length - 1)].w - m.a[i - 1].w; if (g < gap) { gap = g; at = i; } });
    if (at < 0) break; m.a.splice(at, 1); m.out++;
  }
}
function hang(s, k, p = {}) {
  const m = s.mus, K = MUS[k]; if (!m) return; const same = m.a.filter(x => x.k === k), last = same[same.length - 1];
  if (K.one && last || K.key && same.some(x => x[K.key] === p[K.key])) return;
  if (k === 'buy' && last && !(p.x >= last.x * 2)) return; // the first one, then only a deal twice as big as the biggest so far
  if (k === 'award' && last && last.w === s.week && !last.by) { last.m++; return; } // one cup for each year, however many cities you won
  m.a.push({ k, w: s.week, ...p }); musTrim(m);
}
const hangHotel = (s, k, h, p) => hang(s, k, { n: h.name.slice(0, MUSNAME), c: cityOf(h), h: h.id, t: h.t, ...p });
// ---------- a game from before the museum: what it can still tell. The news remembers its last forty lines, and the rest is only known to have happened by now ----------
function musOld(s, out) {
  const at = n => s.hotels.find(h => h.name === n), add = (k, w, p) => out.push({ k, w, ...p }), hotel = (h, n) => ({ n: String(n).slice(0, MUSNAME), ...h ? { c: cityOf(h), h: h.id, t: h.t } : {} }), by = (k, p = {}) => add(k, s.week, { ...p, by: 1 });
  let top = 0, cups = 0; const won = new Map();
  for (const f of [...s.feed].reverse()) {
    if (!f || typeof f.t !== 'string' || !Number.isInteger(f.w) || f.w < 1) continue; let m;
    if (m = f.t.match(/^You bought (.+) for \$([\d.,]+)([kMB]?)\./)) { const x = Math.round(m[2].replace(/,/g, '') * { '': 1, k: 1e3, M: 1e6, B: 1e9 }[m[3]]), h = at(m[1]); if (h && x >= top * 2) { top = x; add('buy', f.w, { ...hotel(h, m[1]), x }); } }
    else if (f.k === 'good' && (m = f.t.match(/^(.+) won hotel of the year in (.+)\.$/))) { cups++; if (won.has(f.w)) won.get(f.w).m++; else { const c = CITY.findIndex(x => x.n === m[2]), p = { k: 'award', w: f.w, ...hotel(at(m[1]), m[1]), ...c >= 0 ? { c } : {}, m: 1 }; won.set(f.w, p); out.push(p); } }
    else if (/^The cover story called you/.test(f.t)) add('cover', f.w, { q: 1 }); else if (/^The story was mostly about your parking/.test(f.t)) add('cover', f.w, { q: 0 });
  }
  if ((s.awards || 0) > cups) by('award', { m: s.awards - cups }); if (s.pub && s.pub.on) if (s.pub.since) add('ipo', s.pub.since); else by('ipo');
  if (s.brand) by('brand', { n: String(s.brand.n).slice(0, MUSNAME) }); if (s.hq && s.hq.lv) by('office', { lv: s.hq.lv }); for (const o of RIV) if (s.co[o].gone === 'bought') by('rival', { o }); for (const c in s.marks) if (s.marks[c].st > 2) by('mark', { c: +c });
}
function musFirst(s) { // the motel it all started with
  const h = s.scen === 'snow' ? s.hotels.find(h => h.name === 'Snowdrop') : s.scen === 'town' ? null : s.hotels.find(h => h.id === 1), f = h || (s.week < 2 || s.scen === 'town') && mine(s)[0] || null;
  return { k: 'sign', w: 1, n: f ? f.name.slice(0, MUSNAME) : s.scen === 'snow' ? 'Snowdrop' : s.scen === 'town' ? 'Your first motel' : 'Starlite', ...f ? { c: cityOf(f), h: f.id, t: 1 } : {} };
}
const musOk = (s, p) => {
  if (!p || typeof p !== 'object' || typeof p.k !== 'string' || !Object.hasOwn(MUS, p.k) || !Number.isInteger(p.w) || p.w < 1 || p.w > s.week) return null; const K = MUS[p.k], o = { k: p.k, w: p.w }, whole = v => Number.isInteger(v) && v >= 0;
  if (K.key && !K.of.includes(p[K.key])) return null; if (K.key) o[K.key] = p[K.key]; if (typeof p.n === 'string') o.n = p.n.replace(/[<>"]/g, '').slice(0, MUSNAME); else if (['sign', 'buy', 'built', 'brand'].includes(p.k)) return null;
  if (whole(p.c) && p.c < CITY.length) o.c = p.c; if (whole(p.h)) o.h = p.h; if (T[p.t]) o.t = p.t; if (Number.isFinite(p.x) && p.x >= 0) o.x = p.x; else if (p.k === 'buy') return null; if (whole(p.m) && p.m > 0) o.m = p.m; else if (p.k === 'award') o.m = 1; if (p.k === 'cover') o.q = p.q ? 1 : 0; if (p.by) o.by = 1; return o;
};
function museumStart(s) {
  const was = s.mus && typeof s.mus === 'object' && Array.isArray(s.mus.a) ? s.mus : null, seen = new Set(); let a;
  if (was) a = was.a.slice(0, MUSMAX * 4).map(p => musOk(s, p)).filter(Boolean); else { a = []; if (s.week > 1) musOld(s, a); }
  if (!a.some(p => p.k === 'sign')) a.unshift(musFirst(s));
  a = a.filter(p => { const K = MUS[p.k], id = K.one ? p.k : K.key ? p.k + p[K.key] : ''; if (!id) return true; if (seen.has(id)) return false; seen.add(id); return true; });
  s.mus = { a: a.sort((x, y) => x.w - y.w || (y.k === 'sign') - (x.k === 'sign')), out: was && Number.isInteger(was.out) && was.out > 0 ? was.out : 0 }; musTrim(s.mus); annualStart(s);
}
// what the plate under a piece says: what it is, a line about it, and when
function musSay(s, p) {
  const town = p.c === undefined ? '' : CITY[p.c].n, at = [p.n, town].filter(Boolean).join(', '), many = p.m > 1 ? `${p.m} cities` : at, i = p.k === 'buy' ? s.mus.a.filter(x => x.k === 'buy').indexOf(p) : 0;
  const [t, d] = { sign: () => ['Your first motel sign', at], buy: () => [`Bought ${p.n}`, i ? `Your biggest deal yet, ${usd(p.x)}` : `The first one you bought, ${usd(p.x)}`], built: () => [`Built ${p.n}`, `Your first from the ground up${town ? `, ${town}` : ''}`],
    award: () => ['Hotel of the year', p.by ? `Won ${p.m === 1 ? 'once' : `${p.m} times`}` : many], cover: () => ['Magazine cover', p.q ? 'They liked you' : 'Mostly about your parking'], ipo: () => ['Your company went public', p.x ? `The listing raised ${usd(p.x)}` : ''],
    brand: () => [`${p.n} became a brand`, ''], office: () => [HQ[p.lv].n, ['', 'Your first real office', 'Moving up', 'Your own tower'][p.lv]], rival: () => [`Bought out ${CO[p.o]}`, 'The sign from their front door'], mark: () => [`${LEGENDS[p.c].n} opened again`, `${town}, restored by you`] }[p.k]();
  return { t, d, when: p.by ? `By year ${musYear(p.w)}` : `Year ${musYear(p.w)}, week ${(p.w - 1) % 52 + 1}` };
}
// what is in the picture of the hallway: the last six for the wall, and up to three cups
const musRoom = s => { const a = s.mus.a, k = a.filter(p => p.k !== 'sign' && p.k !== 'award'), r = k.filter(p => p.k === 'rival').pop(); return { k: 'hall', sign: a[0].n, has: k.slice(-6).map(p => p.k), cups: Math.min(3, a.filter(p => p.k === 'award').length), foe: r ? r.o : '' }; };

// Annual magazines are separate from the forty-eight objects in the hall: every
// completed edition stays, even after the quarter books have rolled off.
const annualName = n => typeof n === 'string' ? n.replace(/[<>"\x00-\x1f]/g, '').slice(0, MUSNAME) : '';
const annualFields = ['rev', 'profit', 'cash', 'worth', 'debt', 'change'];
function annualHotel(h, weeks = false) {
  if (!h || !Number.isInteger(h.h) || h.h < 0 || !Number.isFinite(h.p) || !Number.isInteger(h.c) || !CITY[h.c] || !Number.isInteger(h.t) || !T[h.t]) return null;
  if (weeks && (!Number.isInteger(h.weeks) || h.weeks < 1 || h.weeks > 52)) return null;
  if (!weeks && (!Number.isInteger(h.w) || h.w < 1 || h.p >= 0)) return null;
  return { h: h.h, n: annualName(h.n), c: h.c, t: h.t, p: h.p, ...weeks ? { weeks: h.weeks } : { w: h.w } };
}
function annualEdition(s, y, current) {
  const start = (y - 1) * 52 + 1, q = [0, 13, 26, 39].map(d => s.bk.q.find(b => b && b.w === start + d));
  if (q.some(b => !b || !b.start || !b.end)) return null;
  const b = join(q.map(b => statement(b, b.end))), numbers = { rev: b.rev, profit: b.profit, cash: b.end.cash, worth: equity(b.end), debt: b.end.debt + b.end.notes, change: b.change };
  if (!annualFields.every(k => Number.isFinite(numbers[k]))) return null;
  const full = current && current.from === start && current.last === start + 51;
  const best = full ? [...current.hotels].sort((a, b) => b.p - a.p || a.h - b.h)[0] || null : null;
  return { y, n: current ? annualName(s.founder.co) : '', ...numbers, full: !!full, best, loss: full ? current.loss : null };
}
function annualStart(s) {
  const old = s.annual || {}, done = Math.floor((s.week - 1) / 52), issues = new Map();
  for (const p of Array.isArray(old.issues) ? old.issues : []) {
    if (!p || !Number.isInteger(p.y) || p.y < 1 || p.y > done || issues.has(p.y) || !annualFields.every(k => Number.isFinite(p[k]))) continue;
    const loss = p.full && annualHotel(p.loss);
    issues.set(p.y, { y: p.y, n: annualName(p.n), ...Object.fromEntries(annualFields.map(k => [k, p[k]])), full: p.full === true, best: p.full === true && annualHotel(p.best, true) || null, loss: loss && musYear(loss.w) === p.y ? loss : null });
  }
  for (const y of new Set(s.bk.q.filter(b => b && Number.isInteger(b.w)).map(b => musYear(b.w)))) if (y >= 1 && y <= done && !issues.has(y)) { const p = annualEdition(s, y, null); if (p) issues.set(y, p); }
  let current = null; const c = old.current, y = musYear(s.week);
  if (c && Number.isInteger(c.from) && Number.isInteger(c.last) && c.from <= c.last && musYear(c.from) === y && c.last === s.week - 1 && Array.isArray(c.hotels)) {
    const hotels = [...new Map(c.hotels.map(h => annualHotel(h, true)).filter(Boolean).map(h => [h.h, h])).values()], loss = annualHotel(c.loss);
    current = { from: c.from, last: c.last, hotels, loss: loss && loss.w >= c.from && loss.w <= c.last ? loss : null };
  }
  s.annual = { issues: [...issues.values()].sort((a, b) => a.y - b.y), current };
}
function annualWeek(s, hs) {
  if (!s.annual) return;
  let c = s.annual.current;
  if (c && c.last === s.week) return;
  if (!c || c.last !== s.week - 1 || musYear(c.from) !== musYear(s.week)) c = s.annual.current = { from: s.week, last: s.week - 1, hotels: [], loss: null };
  for (const h of hs) {
    if (!Number.isFinite(h.last)) continue;
    const p = { h: h.id, n: annualName(h.name), c: cityOf(h), t: h.t, p: h.last }, at = c.hotels.findIndex(x => x.h === h.id), was = c.hotels[at];
    const total = { ...p, p: p.p + (was ? was.p : 0), weeks: was ? was.weeks + 1 : 1 };
    if (was) c.hotels[at] = total; else c.hotels.push(total);
    if (p.p < 0 && (!c.loss || p.p < c.loss.p)) c.loss = { ...p, w: s.week };
  }
  c.last = s.week;
}
function annualClose(s) {
  if (!s.annual || s.week <= 1 || (s.week - 1) % 52) return;
  const y = (s.week - 1) / 52, p = annualEdition(s, y, s.annual.current);
  if (p && !s.annual.issues.some(x => x.y === y)) s.annual.issues.push(p);
  s.annual.current = null;
}
