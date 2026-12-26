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
  s.mus = { a: a.sort((x, y) => x.w - y.w || (y.k === 'sign') - (x.k === 'sign')), out: was && Number.isInteger(was.out) && was.out > 0 ? was.out : 0 }; musTrim(s.mus);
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
