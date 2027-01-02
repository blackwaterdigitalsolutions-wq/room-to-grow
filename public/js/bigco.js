// Room to Grow: the late game (#431, #432). Rules only, no drawing.
// A company with dozens of hotels used to get the same few calls over and over. Here is what keeps them rare, six calls only a big company gets, and the two moments that get a page of their own.
// Everything rolls its own dice, so a smaller company plays exactly as it did.
const BIGCO = 20, BIGCALL = 13, BIGFROM = 6 * 52, BIGGAP = [30, 45], BIGAGAIN = 156, BILLION = 1e9; // more hotels than this is a big company. Weeks between two calls of one kind. When the late calls start, weeks between them, and before one may come back
const isBig = s => mine(s).length > BIGCO;
const listOf = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const shortList = (a, n = 3) => a.length > n + 1 ? `${a.slice(0, n).join(', ')} and ${a.length - n} more` : listOf(a);
// ---------- trouble in the building ----------
const troubleGap = s => isBig(s) ? BIGCALL : 6;
// in a big company a new fault is one line in the news and a row in Company. Only one that was left alone comes back as a call
const troubleCalls = (s, h) => !isBig(s) || h.flaw.known;
function troubleList(s) {
  if (!isBig(s)) return; const found = mine(s).filter(h => h.flaw && h.flaw.due && s.week >= h.flaw.due && !h.flaw.known && !shut(h) && !cooFix(s, h)); if (!found.length) return;
  for (const h of found) { h.flaw.known = true; h.flaw.due = s.week + 16; }
  say(s, `${found.length === 1 ? 'Your people found a fault' : `Your people found ${found.length} faults`}: ${shortList(found.map(h => `${FLAW[h.flaw.k].n.toLowerCase()} at ${h.name}`))}. Repairs cost ${usd(found.reduce((a, h) => a + flawCost(h), 0))}${found.length > 1 ? ' in all' : ''}. See Company.`, 'bad');
}
// ---------- calls only a big company gets ----------
const oldest = s => mine(s).filter(h => !h.work && !h.keep).sort((a, b) => a.id - b.id)[0], nicest = s => mine(s).filter(h => !shut(h)).sort((a, b) => b.rep - a.rep)[0];
const affords = (s, x) => s.co.you.cash >= x, bedsIn = (s, c) => roomsOf(mine(s).filter(h => cityOf(h) === c && !shut(h)));
const schoolBill = s => mine(s).filter(h => h.gm && h.gm.k < 10).reduce((a, h) => a + trainCost(h.gm), 0), stateBill = h => Math.round(h.rooms * h.rate * 7 / 100) * 100, gamesBill = (s, c) => Math.round(Math.max(3e5, cityVal(s, c) * .02) / 1e4) * 1e4, filmBill = s => Math.round(clamp(port(s) * .002, 1e5, 2e6) / 1e4) * 1e4;
const repUp = (hs, n) => hs.forEach(h => { h.rep += n; });
const only = (ok, ...o) => ok ? [o] : [];
// b and c get the hotel, the game, and x: what the call was about when it came
const BIGEV = [
  { t: 'A head of state is coming', w: s => nicest(s), p: () => ({ name: 'Colonel Ada Brandt', face: 5077, bg: '#4a5a6a' }),
    b: h => `"The president stays at ${h.name} for a week. We need the whole building, a doctor on every floor, and nobody says a word."`,
    c: (h, s) => { const x = stateBill(h); return [...only(affords(s, x), `Host them for free. A week of lost rooms, ${usd(x)}`, s => { pay(s, x); h.rep += 9; repUp(mine(s), 1); say(s, `The president waved from the balcony of ${h.name}. Every front page had it.`, 'good'); }),
      [`Send the full bill, earn ${usd(x * 1.6)}`, s => { if (rnd(s.big) < .7) { pay(s, -x * 1.6); h.rep += 2; say(s, `The president's office paid ${usd(x * 1.6)} for the week at ${h.name}.`, 'good'); } else { pay(s, -x * 1.6); h.rep -= 7; say(s, `The papers printed the president's bill from ${h.name}. It paid ${usd(x * 1.6)}, and people were cross.`, 'bad'); } }], ['Say the hotel is full', () => { }]]; } },
  { t: 'The Games need a new host', w: s => { const c = [...s.cities].sort((a, b) => bedsIn(s, b) - bedsIn(s, a))[0]; return c === undefined || !bedsIn(s, c) ? null : { c, d: mine(s).filter(h => cityOf(h) === c).sort((a, b) => b.rooms - a.rooms)[0].d }; }, p: () => ({ name: 'Baptiste Lund', face: 803, bg: '#2f6f6b' }),
    b: (h, s, x) => `"The host city has pulled out, and we open in seven weeks. ${CITY[x.c].n} could do it, if somebody paid for the athletes' beds. You have ${bedsIn(s, x.c)} rooms there."`,
    c: (h, s, x) => { const q = gamesBill(s, x.c); return [...only(affords(s, q), `Pay for the beds, ${usd(q)}. Three weeks of crowds ${onSt(x.d)}`, s => { pay(s, q); s.cal.push({ w: s.week + 7, d: x.d, len: 3, n: 'The Games', up: 2.1 }); s.cal.sort((a, b) => a.w - b.w); repUp(mine(s).filter(h => cityOf(h) === x.c), 3); say(s, `${CITY[x.c].n} will host the Games in seven weeks, thanks to you.`, 'good'); }), ['Let another city have them', () => { }]]; } },
  { t: 'A school with your name on it', w: s => schoolBill(s) > 0 && mine(s).filter(h => h.gm).length > 9 ? { n: 1 } : null, p: () => ({ name: 'Dean Rosalind Achebe', face: 6120, bg: '#5a3f6a' }),
    b: (h, s) => `"We teach poetry, law and fish farming, but nobody here teaches how to run a hotel. Lend us your name and we open in the fall. Your own managers could sit in the front row."`,
    c: (h, s) => { const q = schoolBill(s), n = mine(s).filter(h => h.gm && h.gm.k < 10).length; return [...only(affords(s, q), `Pay ${usd(q)} and send ${n} managers. Each gets better at the job`, s => { pay(s, q); mine(s).forEach(h => { if (h.gm) h.gm.k = +Math.min(10, h.gm.k + 1).toFixed(1); }); say(s, `${n} of your managers finished the first class at your hotel school.`, 'good'); }),
      ['Lend them your name, but no money', s => { mine(s).forEach(h => { if (h.gm) h.gm.mood = Math.min(100, h.gm.mood + 6); }); say(s, 'Your name is over the door of a hotel school. Your managers are proud of it.', 'good'); }], ['Not this year', () => { }]]; } },
  { t: 'Your oldest hotel is history now', w: s => oldest(s), p: () => ({ name: 'Ines Calloway', face: 61, bg: '#4a5a6a' }),
    b: h => `"${h.name} is on our list of buildings worth protecting. People get married in front of that sign. Say yes and the name stays for good. You could never change it."`,
    c: (h, s) => { const q = Math.round(Math.max(5e4, value(h) * .04) / 1e4) * 1e4, sign = s => { h.keep = true; h.prot = 1; }; return [...only(affords(s, q), `Restore it first, for ${usd(q)}, then sign`, s => { pay(s, q); sign(s); h.cond = 100; h.rep += 12; say(s, `${h.name} is a protected landmark, and it has never looked better.`, 'good'); }), ['Sign it as it is', s => { sign(s); h.rep += 5; say(s, `${h.name} is a protected landmark.`, 'good'); }], ['Keep it off the list', () => { }]]; } },
  { t: 'They want to film your story', w: s => nicest(s), p: () => ({ name: 'Odile Marchetti', face: 4411, bg: '#8a4b2f' }),
    b: (h, s) => `"From one tired motel to ${mine(s).length} hotels. It is a wonderful film, or an awful one. I will not know until I have seen the kitchens."`,
    c: (h, s) => { const q = filmBill(s); return [['Open every door to the cameras', s => { if (rnd(s.big) < .62) { repUp(mine(s), 3); if (s.brand) s.brand.str = Math.min(100, s.brand.str + 8); say(s, 'The film about your company won a prize. People want to stay where it was made.', 'good'); } else { repUp(mine(s), -2); say(s, 'The film about your company spent nine minutes on one dirty kitchen.', 'bad'); } }],
      ...only(affords(s, q), `Pay ${usd(q)} for the last word on every scene`, s => { pay(s, q); repUp(mine(s), 1); if (s.brand) s.brand.str = Math.min(100, s.brand.str + 3); say(s, 'The film about your company came out. It was very polite.'); }), ['No cameras', () => { }]]; } },
  { t: 'Nine hundred passengers are stuck', w: s => { const c = s.cities.filter(c => bedsIn(s, c) > 150); return c.length ? { c: c[rnd(s.big) * c.length | 0] } : null; }, p: () => ({ name: 'Captain Joss Wren', face: 2290, bg: '#23568c' }),
    b: (h, s, x) => `"Snow has shut the airport in ${CITY[x.c].n}. Northgate Airlines has 900 people asleep on their suitcases, and you have the beds. What does one night cost?"`,
    c: (h, s, x) => { const hs = mine(s).filter(h => cityOf(h) === x.c && !shut(h)), n = Math.min(450, roomsOf(hs)), r = hs.reduce((a, h) => a + h.rate * h.rooms, 0) / Math.max(1, roomsOf(hs)), free = Math.round(n * r * .4 / 100) * 100, fair_ = Math.round(n * r * .7 / 100) * 100, all = Math.round(n * r * 2.5 / 100) * 100;
      return [...only(affords(s, free), `Nothing. Send them over, and lose ${usd(free)}`, s => { pay(s, free); repUp(hs, 5); say(s, `You put up 900 stranded passengers in ${CITY[x.c].n} for free. They told everybody.`, 'good'); }), [`Our usual price, earn ${usd(fair_)}`, s => { pay(s, -fair_); repUp(hs, 1); say(s, `Northgate Airlines paid ${usd(fair_)} for a night in ${CITY[x.c].n}.`, 'good'); }], [`Whatever they can pay, earn ${usd(all)}`, s => { pay(s, -all); repUp(hs, -7); say(s, `You charged stranded passengers in ${CITY[x.c].n} three times the usual rate. It made the news.`, 'bad'); }]]; } }];
// saves remember events by position, so these come after every other file's. Keep this file below the rest of the rules in index.html
const BIGAT = EV.length;
EV.push(...BIGEV.map(e => ({ t: e.t, skip: 1, f: () => null, p: e.p, b: e.b, c: e.c })));
function bigWeek(s) {
  if (!s.bil && stake(s) >= BILLION) { s.bil = s.week; s.page = { k: 'bil', w: s.week }; }
  const g = s.big; if (s.over || s.week < BIGFROM || mine(s).length < BIGCO) return;
  if (!g.next) g.next = s.week + 4 + (rnd(g) * 20 | 0); if (s.ev || s.week < g.next) return;
  const open = BIGEV.map((e, i) => i).filter(i => !(g.seen[i] > s.week - BIGAGAIN)); // the list is walked from a random place, so a call that cannot come this week never blocks the rest
  for (let q = 0, at = rnd(g) * open.length | 0; q < open.length; q++) { const i = open[(at + q) % open.length], x = BIGEV[i].w(s); if (!x) continue; s.ev = { i: BIGAT + i, h: x.id, x: x.id ? undefined : x }; g.seen[i] = s.week; g.next = s.week + BIGGAP[0] + (rnd(g) * (BIGGAP[1] - BIGGAP[0] + 1) | 0); return; }
  g.next = s.week + 4;
}
// ---------- pages for the big moments: the screen shows s.page once, then clears it ----------
const pageRival = (s, o, hs, loan, debt, price) => { s.page = { k: 'rival', o, n: hs.length, rooms: roomsOf(hs), loan, debt, price, w: s.week }; };
const pageDone = s => { s.page = null; };
function bigStart(s) {
  const week = x => Number.isInteger(x) && x >= 0, b = s.big && typeof s.big === 'object' && !Array.isArray(s.big) ? s.big : {};
  s.big = { seed: Number.isInteger(b.seed) ? b.seed : (s.seed ^ 0x3b1609) | 0, next: week(b.next) ? b.next : 0, seen: Object.fromEntries(Object.entries(b.seen && typeof b.seen === 'object' ? b.seen : {}).filter(([i, w]) => BIGEV[i] && week(w) && w <= s.week)) };
  if (!week(s.lawNext)) s.lawNext = 0;
  if (!week(s.bil)) s.bil = stake(s) >= BILLION ? s.week : 0; // a company that was past a billion already does not hear about it late
  const p = s.page; s.page = p && p.k === 'bil' ? { k: 'bil', w: week(p.w) ? p.w : s.week } : p && p.k === 'rival' && RIV.includes(p.o) && ['n', 'rooms', 'loan', 'debt', 'price'].every(k => Number.isFinite(p[k])) ? p : null;
}
