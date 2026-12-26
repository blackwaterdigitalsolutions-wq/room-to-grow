// Room to Grow: a street that is all yours (#208). Rules only, no drawing.
// A street is yours while you own every open hotel on it and at least YOURS_MIN of them. A hotel still being built does not count
// either way, so a rival ends it on the day it opens. Nothing is stored about who owns what: only the names you gave, and which streets were yours last week, for the news.
// s.own = { n: { street: name }, on: [streets] }
const YOURS_MIN = 3, YOURS_DEM = .03, YOURS_NAME = 18;

const openOn = (s, d) => s.hotels.filter(h => h.d === d && !(h.work && h.work.k === 'build'));
const isYours = (s, d) => { const hs = openOn(s, d); return hs.length >= YOURS_MIN && hs.every(h => h.o === 'you'); };
const yoursDem = (s, d) => isYours(s, d) ? 1 + YOURS_DEM : 1;
// letters, numbers and a few marks only, so a name can never carry markup
const cleanStreet = t => String(t).replace(/[^A-Za-z0-9 '.-]/g, '').replace(/\s+/g, ' ').trim().slice(0, YOURS_NAME).trim();
const streetName = (s, d) => s.own && Object.hasOwn(s.own.n, d) && s.own.n[d] || D[d].name;
function yoursStart(s) {
  const was = s.own && typeof s.own === 'object' ? s.own : {}, n = {}, top = s.towns * 3;
  if (was.n && typeof was.n === 'object') for (let d = 0; d < top; d++) if (Object.hasOwn(was.n, d) && typeof was.n[d] === 'string') { const t = cleanStreet(was.n[d]); if (t) n[d] = t; }
  s.own = { n, on: Array.isArray(was.on) ? [...new Set(was.on)].filter(d => Number.isInteger(d) && d >= 0 && d < top) : [] };
}
function nameStreet(s, d, t) {
  if (!isYours(s, d)) return false; const x = cleanStreet(t);
  if (!x || x === D[d].name) delete s.own.n[d]; else s.own.n[d] = x; return true; // an empty name brings the old one back
}
function yoursWeek(s) {
  for (let d = 0; d < s.towns * 3; d++) {
    const now = isYours(s, d), was = s.own.on.includes(d); if (now === was) continue;
    if (now) { s.own.on.push(d); say(s, `Every hotel ${onSt(d)} is yours. ${s.own.n[d] ? `The ${s.own.n[d]} arch is back up` : 'Your arch and banners are up'}.`, 'good'); }
    else { s.own.on = s.own.on.filter(x => x !== d); say(s, `${streetName(s, d)} is no longer all yours. The arch has come down.`, 'bad'); }
  }
}
// what the screen shows. left: hotels there you do not own. need: how many more it takes. rival: someone else is building there
function yoursView(s, d) {
  const hs = openOn(s, d), left = hs.filter(h => h.o !== 'you'), have = hs.length - left.length, c = Math.floor(d / 3), law = s.law && s.law[c], after = shareWith(s, c, left);
  return { d, street: D[d].name, on: onSt(d), name: streetName(s, d), yours: isYours(s, d), have, of: Math.max(YOURS_MIN, hs.length), left: left.map(h => h.name), build: Math.max(0, YOURS_MIN - hs.length), pct: Math.round(YOURS_DEM * 100),
    rival: s.hotels.some(h => h.d === d && h.o !== 'you' && h.work && h.work.k === 'build'), share: Math.round(after * 100), over: after > LIMIT && !(law && law.free), city: CITY[c].n };
}
