// Room to Grow: signatures you design yourself (#278). Rules only, no drawing.
// Pick a kind, two parts and the materials, name it, then hold tasting rounds until you like the score. The best three are on the menu at every hotel, and each kind does something of its own there (SIGFX).
// s.sig.list: { k: kind, n: name, q: score from 1 to 5, at: week }, and for one that was designed also a and b: its parts, m: materials, pol: how far the recipe got. off: 1 takes it off the menu
// s.sig.w: the one being worked on. { k, a, b, m, n, pol, r: rounds held, left: weeks until this round ends, t: 1 once guests have tried this exact version, by: you or cto, seen: week you last touched it, auto: the lab holds the rounds, of: place in the list it will replace }
// A save from before this has w = { k, left } and no parts. That one ends the old way. Signatures without parts keep their name and score, and cost nothing
// s.sig.die is dice of its own, so a game without signatures plays out as it always did. s.sig.up is what the ones on the menu cost for each guest night, and s.sig.fx what they do
const SIG = { bed: { n: 'The bed', w: ['Cloud', 'Feather', 'Harbor', 'Hush'], e: 'Bed' }, dish: { n: 'A breakfast dish', w: ['Golden', 'Sunday', 'Lighthouse', 'Maple'], e: 'Toast' }, drink: { n: 'A house drink', w: ['Sunset', 'Velvet', 'Copper', 'Alpine'], e: 'Fizz' }, bath: { n: 'A bath ritual', w: ['Salt', 'Cedar', 'Slow', 'Moon'], e: 'Soak' }, hello: { n: 'A welcome', w: ['Warm', 'Lantern', 'Porch', 'First'], e: 'Hello' } };
// like: how much business, leisure and group guests care for it, up to 3. w: its word in the suggested name, "The (b) (a)"
const SIGPART = {
  bed: { a: ['Mattress', { firm: { n: 'Firm', w: 'Steady Bed', like: [3, 1.4, 1.4] }, down: { n: 'Feather top', w: 'Cloud Bed', like: [1, 3, 1.2] }, wide: { n: 'Extra wide', w: 'Harbor Bed', like: [1, 2.3, 3] }, half: { n: 'Half soft, half firm', w: 'Halfway Bed', like: [2.4, 2.3, 1.2] } }],
    b: ['Covers', { crisp: { n: 'Crisp cotton', w: 'Crisp', like: [3, 1.5, 1.6] }, quilt: { n: 'Patchwork quilt', w: 'Patchwork', like: [.6, 3, 2] }, menu: { n: 'A pillow menu', w: 'Pillow', like: [2.5, 2.2, .8] }, warm: { n: 'A warmed blanket', w: 'Fireside', like: [1.2, 2.4, 2.8] } }] },
  dish: { a: ['The dish', { roll: { n: 'Egg roll to go', w: 'Egg Roll', like: [3, 1, 1.4] }, cakes: { n: 'Pancake stack', w: 'Pancakes', like: [.6, 3, 2.4] }, pastry: { n: 'Warm pastry', w: 'Pastry', like: [2.4, 2.3, 1] }, board: { n: 'Board to share', w: 'Breakfast Board', like: [.6, 2, 3] } }],
    b: ['The taste', { maple: { n: 'Maple butter', w: 'Maple', like: [1.4, 3, 2] }, smoke: { n: 'Smoked', w: 'Smokehouse', like: [2.8, 1.4, 2] }, herb: { n: 'Garden herbs', w: 'Garden', like: [2.4, 2.4, .8] }, berry: { n: 'Berries and cream', w: 'Berry', like: [.6, 2.4, 3] } }] },
  drink: { a: ['The drink', { brew: { n: 'Cold coffee', w: 'Cold Brew', like: [3, 1.2, 1] }, fizz: { n: 'Fruit fizz', w: 'Fizz', like: [1.2, 3, 1.8] }, cider: { n: 'Hot cider', w: 'Cider', like: [2, 2.5, 1.6] }, punch: { n: 'Party punch', w: 'Punch', like: [.5, 1.8, 3] } }],
    b: ['The finish', { citrus: { n: 'A citrus twist', w: 'Citrus', like: [2.9, 1.8, 1.4] }, layer: { n: 'Sunset layers', w: 'Sunset', like: [.8, 3, 2.2] }, mint: { n: 'Fresh mint', w: 'Alpine', like: [2.4, 2.4, 1] }, spark: { n: 'A sparkler', w: 'Midnight', like: [.4, 2, 3] } }] },
  bath: { a: ['The water', { steam: { n: 'Quick steam shower', w: 'Steam', like: [3, 1.2, 1.5] }, salt: { n: 'Sea salt soak', w: 'Salt Soak', like: [1, 3, 1.2] }, cedar: { n: 'Cedar soak', w: 'Cedar Soak', like: [2.3, 2.4, 1] }, foam: { n: 'A mountain of foam', w: 'Foam Bath', like: [.5, 2.4, 3] } }],
    b: ['The extra', { towel: { n: 'Heated towels', w: 'Warm', like: [2.8, 2, 1.8] }, candle: { n: 'A candle and a book', w: 'Slow', like: [1, 3, .8] }, cloth: { n: 'An iced face cloth', w: 'Morning', like: [2.6, 1.8, 1.2] }, song: { n: 'Music in the tiles', w: 'Moonlight', like: [.8, 2.2, 3] } }] },
  hello: { a: ['The welcome', { key: { n: 'Key ready at the door', w: 'Key', like: [3, 1.3, 1.4] }, cookie: { n: 'A warm cookie', w: 'Cookie', like: [1.2, 3, 2.4] }, note: { n: 'A handwritten note', w: 'Note', like: [2.4, 2.4, .6] }, toast: { n: 'A lobby toast', w: 'Toast', like: [.5, 1.8, 3] } }],
    b: ['The touch', { name: { n: 'They know your name', w: 'First Name', like: [2.6, 2.5, .8] }, map: { n: 'A hand-drawn map', w: 'Hometown', like: [1, 3, 2] }, bags: { n: 'Bags carried up', w: 'Easy', like: [3, 1.8, 1.6] }, song: { n: 'A little song', w: 'Singing', like: [.3, 1.8, 3] } }] } };
// up: points of score. c: cost for each guest night at a standard hotel. The finest only pays where rates are high
const SIGMAT = [{ n: 'Everyday', up: 0, c: 0 }, { n: 'Fine', up: .6, c: .25 }, { n: 'Finest', up: 1.2, c: .7 }];
// What a kind does at every hotel you own, for each point of its score (#562). Each one pays best somewhere else, so where your hotels are decides the menu.
// px: what every room is worth, and spa: the same, times the part of a street's guests who are on leisure (both through h.px, see setPx).
// local: dollars a week that people from the street spend, however full the hotel is, and bar: dollars a guest night at a standard hotel. Both in week 1 prices.
// rep: points of reputation (repAim), which stops at 100
// d: where it pays, for the design page. does: the effect in words, from what sigFx adds up
const SIGFX = {
  bed: { k: 'px', by: .006, d: 'Every room is worth more, so rates can go up. It pays best where they are high already.', does: f => `Rates ${(f.px * 100).toFixed(1)}% higher` },
  dish: { k: 'local', by: 100, d: 'People from the street come in for it, so it pays even when rooms are empty. It pays best with many small hotels.', does: f => `${usd(f.local * priceNow)} a week at each hotel` },
  drink: { k: 'bar', by: .65, d: 'It pays best at busy hotels with low rates. A motel sells it for a little less, and a grand hotel for more.', does: f => `$${(f.bar * priceNow).toFixed(2)} from each guest night` },
  bath: { k: 'spa', by: .012, d: 'It pays best on streets where people come for a vacation.', does: f => `Leisure guests pay ${(f.spa * 100).toFixed(1)}% more` },
  hello: { k: 'rep', by: 1.5, d: 'It pays best at hotels that still have a name to make. Reputation stops at 100.', does: f => `Reputation ${f.rep.toFixed(1)} higher` } };
const SIGNONE = { px: 0, spa: 0, local: 0, bar: 0, rep: 0 }, sigKind = k => sigHas(SIGFX, k) ? SIGFX[k] : SIGFX.bed; // an unknown kind from an old save counts as a bed
const SIGNAME = 26, SIGKEEP = 20, SIGFIT = 2, SIGTEAM = 1.2, SIGIDLE = 8, SIGFLOOR = 1e5;
const SIGROUND = { first: .6, cost: .2, w1: 4, w: 2, pol0: .4, lo: .4, luck: .25, swap: .8 }; // three rounds cost and take what a whole test did before: sigCost and 8 weeks
const sigCost = s => (4e4 + 12e3 * mine(s).length) * priceNow, sigFee = (s, first) => Math.round(sigCost(s) * (first ? SIGROUND.first : SIGROUND.cost));
const bestThree = l => l.filter(x => !x.off).sort((a, b) => b.q - a.q).slice(0, 3), topSigs = s => bestThree(s.sig.list);
const sigHas = (o, k) => typeof k === 'string' && Object.hasOwn(o, k), sigOk = d => !!d && sigHas(SIG, d.k) && sigHas(SIGPART[d.k].a[1], d.a) && sigHas(SIGPART[d.k].b[1], d.b) && Number.isInteger(d.m) && d.m >= 0 && d.m < SIGMAT.length;
const sigPart = (d, x) => SIGPART[d.k][x][1][d[x]], sigNamed = d => `The ${sigPart(d, 'b').w} ${sigPart(d, 'a').w}`, sigTidy = d => tidy(d.n, SIGNAME) || sigNamed(d);
// a second one with the same two parts gets a word of its own in front, so no two on the list share a name (#806). Working on one again keeps its name
const SIGFRONT = ['House', 'Little', 'Late', 'Grand', 'Old', 'Quiet', 'Other', 'New'], sigAuto = d => !!d.n && (d.n === sigNamed(d) || SIGFRONT.some(w => d.n === `The ${w} ${sigNamed(d).slice(4)}`) || d.n.startsWith(sigNamed(d) + ' No. '));
function sigFree(s, d) { const n = sigNamed(d), used = s.sig.list.filter((x, i) => !(s.sig.w && s.sig.w.of === i)).map(x => x.n); if (!used.includes(n)) return n; const w = SIGFRONT.map(w => `The ${w} ${n.slice(4)}`).find(x => x.length <= SIGNAME && !used.includes(x)); if (w) return w; let i = 2; while (used.includes(`${n} No. ${i}`)) i++; return `${n} No. ${i}`; }
// ---------- what makes one good ----------
// who sleeps at your hotels: business, leisure and groups, by the rooms you have on each street
function sigMix(s) { const hs = mine(s), r = hs.reduce((a, h) => a + h.rooms, 0); return r ? [0, 1, 2].map(i => hs.reduce((a, h) => a + D[h.d].mix[i] * h.rooms, 0) / r) : [1 / 3, 1 / 3, 1 / 3]; }
const sigLikes = (mix, p) => mix.reduce((a, m, i) => a + m * p.like[i], 0);
// 0 to 1: this part against the one your guests would like best
function sigSuits(s, k, x, o) { const mix = sigMix(s), l = SIGPART[k][x][1], top = Math.max(...Object.values(l).map(p => sigLikes(mix, p))); return clamp((sigLikes(mix, l[o]) / top - .45) / .55, 0, 1); }
const sigFit = (s, d) => (sigSuits(s, d.k, 'a', d.a) + sigSuits(s, d.k, 'b', d.b)) / 2;
const sigTeam = s => Math.min(SIGTEAM, skill(s, 'ops') * .1 + mine(s).reduce((a, h) => Math.max(a, h.gm ? h.gm.k : 0), 0) * .05 + dept(s, 'prod') * .15);
const sigTop = (s, d) => 1 + SIGFIT * sigFit(s, d) + SIGMAT[d.m].up + sigTeam(s); // the score a finished recipe would reach
const sigScore = (s, d, pol = d.pol) => +clamp(1 + (sigTop(s, d) - 1) * pol, 1, 5).toFixed(1);
const sigPolish = (pol, x) => pol + (1 - pol) * (SIGROUND.lo + SIGROUND.luck * x);
const sigNext = (s, d) => +(sigScore(s, d, sigPolish(d.pol, .5)) - sigScore(s, d)).toFixed(1); // what one more round usually adds
// what each kind of guest says: how much they liked it from 0 to 1, their share of your guests, and the parts they liked most and least
function sigSays(s, d) { const mix = sigMix(s), a = sigPart(d, 'a'), b = sigPart(d, 'b'); return mix.map((m, i) => { const up = a.like[i] >= b.like[i]; return { i, part: m, like: (a.like[i] + b.like[i]) / 6, best: up ? a : b, worst: up ? b : a }; }); }
// ---------- what it earns ----------
const sigCostOf = l => l.reduce((a, x) => a + (x.m ? SIGMAT[x.m].c : 0), 0), sigNight = (s, h) => s.sig && s.sig.up ? s.sig.up * priceNow * T[h.t].m : 0;
// everything a menu does, added up. s.sig.fx keeps it for the menu you have: setPx works it out again when the menu, a score or the product lab changes
function sigFx(s, l) { const f = { ...SIGNONE }, lab = 1 + dept(s, 'prod') * .15; for (const x of l) { const e = sigKind(x.k); f[e.k] += x.q * e.by * lab; } return f; }
const sigDoes = (s, x) => sigKind(x.k).does(sigFx(s, [x]));
const sigPx = (f, d) => f.px + f.spa * D[d].mix[1], sigNow = s => s.sig && s.sig.fx || SIGNONE;
const sigBar = (s, h) => sigNow(s).bar * priceNow * T[h.t].m, sigLocal = (s, h) => h.o === 'you' && !shut(h) ? sigNow(s).local * priceNow : 0, sigRep = s => sigNow(s).rep;
// dollars a week from last week's guests, going from one menu to another. up: from rates, guests at the table and the bar, and a better name once word is out, cost: for materials
// A better reputation counts for what it adds to a room's worth in fair(). The extra guests are left out: a full hotel has no room for them
function sigMoney(s, from, to) {
  const a = sigFx(s, from), b = sigFx(s, to), c = sigCostOf(to) - sigCostOf(from), now = s.sig.fx, aim = (h, f) => { s.sig.fx = f; const x = repAim(s, h); s.sig.fx = now; return x; }; let up = 0, cost = 0;
  for (const h of mine(s)) if (!shut(h)) {
    const n = h.nights || 0, take = n * rt(s, h), m = priceNow * T[h.t].m, rep = a.rep === b.rep ? 0 : aim(h, b) - aim(h, a);
    up += take * (sigPx(b, h.d) - sigPx(a, h.d)) / (1 + amSum(h, m => m.p) + (h.px || 0)) + n * (b.bar - a.bar) * m + (b.local - a.local) * priceNow + take * rep * .33 / (55 + .22 * h.cond + .33 * h.rep); cost += n * c * m;
  }
  return { up, cost, net: up - cost };
}
const sigWith = (s, x, of) => bestThree(of === undefined ? [...s.sig.list, x] : s.sig.list.map((y, i) => i === of ? x : y));
// a design at this score, against the menu as it is now
const sigWorth = (s, d, q) => sigMoney(s, topSigs(s), sigWith(s, { k: d.k, q, m: d.m }, d.of));
// what each kind would bring in a week at your hotels, at the same score and with the materials you have already: next to the best two you serve, like sigMats
const SIGTRY = 3, sigKinds = s => Object.keys(SIG).map(k => { const a = topSigs(s).slice(0, 2), x = { k, q: SIGTRY, m: 0 }; return { k, does: sigDoes(s, x), up: Math.round(sigMoney(s, a, [...a, x]).up) }; });
// each choice of materials at your hotels: what it costs a week, and what the higher score brings in on a finished recipe
const sigMats = (s, k = 'bed') => SIGMAT.map((x, m) => { const a = topSigs(s).slice(0, 2), r = sigMoney(s, [...a, { k, q: 3, m: 0 }], [...a, { k, q: 3 + x.up, m }]); return { m, n: x.n, night: x.c * priceNow, score: x.up, cost: Math.round(r.cost), up: Math.round(r.up) }; });
// ---------- what the player does ----------
const sigBusy = s => !!s.sig.w, sigReady = s => { const w = s.sig.w; return !!w && !!w.a && !w.left; };
const sigTouch = (s, w) => { w.by = 'you'; w.seen = s.week; };
function sigPay(s, c) { s.co.you.cash -= c; book(s, 'biz', -c); }
function startSig(s, d, by = 'you') {
  const c = sigFee(s, 1); if (sigBusy(s) || !sigOk(d) || s.co.you.cash < c) return false; sigPay(s, c);
  s.sig.w = { k: d.k, a: d.a, b: d.b, m: d.m, n: !tidy(d.n, SIGNAME) || sigAuto(d) ? sigFree(s, d) : sigTidy(d), pol: SIGROUND.pol0, r: 0, left: SIGROUND.w1, t: 0, by, seen: s.week }; return true;
}
function tasteSig(s, by = 'you') { const w = s.sig.w, c = sigFee(s); if (!sigReady(s) || s.co.you.cash < c) return false; sigPay(s, c); if (by === 'you') sigTouch(s, w); w.left = SIGROUND.w; return true; }
// swap a part or the materials between rounds. A new part sets the recipe back a little, and guests have to try it before it goes on the menu
function swapSig(s, x, v) {
  const w = s.sig.w; if (!sigReady(s) || !['a', 'b', 'm'].includes(x) || w[x] === v || !sigOk({ ...w, [x]: v })) return false;
  const own = !sigAuto(w); w[x] = v; w.t = 0; if (x !== 'm') { w.pol = Math.max(SIGROUND.pol0, w.pol * SIGROUND.swap); if (!own) w.n = sigFree(s, w); } sigTouch(s, w); return true;
}
function nameSig(s, n) { const w = s.sig.w; if (!w || !w.a) return false; w.n = sigTidy({ ...w, n }); sigTouch(s, w); return true; }
function serveSig(s) {
  const w = s.sig.w, g = s.sig; if (!sigReady(s) || !w.t) return false; const x = { k: w.k, n: w.n, q: sigScore(s, w), at: s.week, a: w.a, b: w.b, m: w.m, pol: +w.pol.toFixed(3) };
  if (w.of === undefined) g.list.push(x); else g.list[w.of] = x; g.w = null;
  while (g.list.length > SIGKEEP) { const on = topSigs(s), low = g.list.filter(y => !on.includes(y) && y !== x).sort((a, b) => a.q - b.q)[0]; g.list.splice(g.list.indexOf(low), 1); }
  setPx(s); say(s, `${x.n} is ${topSigs(s).includes(x) ? 'on the menu at every hotel' : 'finished, but three others score higher'}, with ${x.q} out of 5.`, 'good'); return true;
}
function dropSig(s) { if (!s.sig.w || !s.sig.w.a) return false; s.sig.w = null; return true; }
// back to the kitchen with one you already serve. It stays on the menu until the new version replaces it
function reworkSig(s, i) { const x = s.sig.list[i]; if (sigBusy(s) || !x || !sigOk(x)) return false; s.sig.w = { k: x.k, a: x.a, b: x.b, m: x.m, n: x.n, pol: x.pol || .7, r: 1, left: 0, t: 1, by: 'you', seen: s.week, of: i }; return true; }
function menuSig(s, i) { const x = s.sig.list[i]; if (!x) return false; if (x.off) delete x.off; else x.off = 1; setPx(s); return true; }
// ---------- when others do it ----------
const sigChef = s => { const x = s.hq && s.hq.exec.cto; return x && x.on.ideas ? x : null; }, sigLed = s => !!s.sig.w && s.sig.w.by === 'cto' && !!sigChef(s);
function labSig(s, on) { const w = s.sig.w; if (!w || !w.a || !dept(s, 'prod')) return false; if (on) w.auto = 1; else delete w.auto; sigTouch(s, w); return true; }
function giveSig(s) { const w = s.sig.w; if (!w || !w.a || !sigChef(s) || w.by === 'cto') return false; w.by = 'cto'; return true; }
const sigDone = (s, w) => w.t && sigNext(s, w) < .2; // another round would hardly show
// the best parts for your guests. A chief with little expertise sometimes takes the second best
function sigPlan(s, k, sure = 1) {
  const take = x => { const l = Object.keys(SIGPART[k][x][1]).sort((p, q) => sigSuits(s, k, x, q) - sigSuits(s, k, x, p)); return l[sure < 1 && rnd(s.sig.die) > sure ? 1 : 0]; }, d = { k, a: take('a'), b: take('b'), m: 0 };
  // two parts that are on the list already give way to the best pair that is not, unless every other pair suits your guests a good deal less
  const have = (a, b) => s.sig.list.some(x => x.k === k && x.a === a && x.b === b), fit = (a, b) => sigSuits(s, k, 'a', a) + sigSuits(s, k, 'b', b);
  if (have(d.a, d.b)) { const p = Object.keys(SIGPART[k].a[1]).flatMap(a => Object.keys(SIGPART[k].b[1]).map(b => [a, b])).filter(([a, b]) => !have(a, b)).sort((p, q) => fit(...q) - fit(...p))[0]; if (p && fit(...p) >= fit(d.a, d.b) * .8) [d.a, d.b] = p; }
  d.m = [0, 1, 2].map(m => ({ m, x: sigWorth(s, { ...d, m }, sigScore(s, { ...d, m }, .9)).net })).sort((p, q) => q.x - p.x)[0].m; return { ...d, n: sigFree(s, d) };
}
// the kind that would bring in the most at your hotels, beside the best two on the menu and never a second of either
function sigIdea(s) { const on = topSigs(s).slice(0, 2).map(x => x.k); return sigKinds(s).filter(x => !on.includes(x.k)).sort((a, b) => b.up - a.up)[0].k; }
// one step a visit: design, taste, or put it on the menu. Yours is left alone unless you have not touched it for SIGIDLE weeks
function sigChief(s, x) {
  const w = s.sig.w; if (w && (!w.a || w.left)) return;
  if (w) {
    if (w.by !== 'cto') { if (s.week - w.seen < SIGIDLE) return; w.by = 'cto'; note_(s, x, `picked up ${w.n} where you left it`); }
    if (sigDone(s, w)) { const n = w.n; if (serveSig(s)) note_(s, x, `put ${n} on the menu`); return; }
    const c = sigFee(s); if (may(s, x, c) && tasteSig(s, 'cto')) { spend(s, x, c); note_(s, x, `held another tasting of ${w.n}`, c); } return;
  }
  const top = topSigs(s), c = sigFee(s, 1); if (top.length > 2 && top[2].q >= 4 || !may(s, x, c)) return; const k = sigIdea(s);
  if (top.length > 2) { const d = sigPlan(s, k), q = sigScore(s, d, .9); if (q < top[2].q + .2 || sigWorth(s, d, q).net <= 0) return; } // nothing to gain with the team there is
  const d = sigPlan(s, k, .5 + x.k * .05); if (startSig(s, d, 'cto')) { spend(s, x, c); note_(s, x, `is testing ${d.n}`, c); }
}
// ---------- each week, and older saves ----------
function sigWeek(s) {
  const g = s.sig, w = g.w; if (!w) return;
  if (!w.a) { if (--w.left) return; const k = w.k, gm = mine(s).reduce((a, h) => Math.max(a, h.gm ? h.gm.k : 0), 0), q = clamp(Math.round(1 + rnd(s) * 2.4 + skill(s, 'ops') * .3 + gm * .14 + dept(s, 'prod') * .35), 1, 5), n = `The ${SIG[k].w[rnd(s) * SIG[k].w.length | 0]} ${SIG[k].e}`; g.list.push({ k, n, q, at: s.week }); if (g.list.length > SIGKEEP) g.list.splice(g.list.indexOf([...g.list].sort((a, b) => a.q - b.q)[0]), 1); g.w = null; say(s, `Guests tried ${n} and gave it ${q} out of 5.`, q > 3 ? 'good' : q < 2 ? 'bad' : ''); return; }
  let now = false; if (w.left && !--w.left) { w.pol = sigPolish(w.pol, rnd(g.die)); w.r++; w.t = 1; now = true; if (!sigLed(s)) { const q = sigScore(s, w); say(s, `Guests tried ${w.n} and gave it ${q} out of 5.`, q >= 3.5 ? 'good' : q < 2 ? 'bad' : ''); w.seen = s.week; } }
  if (w.left || !w.auto || !dept(s, 'prod') || sigLed(s)) return;
  if (sigDone(s, w)) { if (now) say(s, `Your product lab says ${w.n} is ready for the menu.`, 'good'); } else if (w.t && s.co.you.cash - sigFee(s) >= SIGFLOOR) { const seen = w.seen; tasteSig(s, 'lab'); w.seen = seen; }
}
function sigsStart(s) {
  const g = s.sig = s.sig && typeof s.sig === 'object' ? s.sig : { list: [], w: null }; g.die = { seed: g.die && Number.isInteger(g.die.seed) ? g.die.seed : s.seed ^ 0x5e91a7 };
  const parts = x => { if (sigOk(x)) return true; for (const k of ['a', 'b', 'm', 'pol']) delete x[k]; return false; }, num = (x, lo, hi) => Number.isFinite(x) && x >= lo && x <= hi;
  g.list = (Array.isArray(g.list) ? g.list : []).filter(x => x && typeof x === 'object' && num(x.q, 1, 5)); for (const x of g.list) { const own = tidy(x.n, SIGNAME); x.n = own || (parts(x) ? sigNamed(x) : 'The House Special'); if (parts(x) && !num(x.pol, 0, 1)) x.pol = .7; if (x.off) x.off = 1; else delete x.off; }
  let w = g.w && typeof g.w === 'object' && sigHas(SIG, g.w.k) && Number.isInteger(g.w.left) && num(g.w.left, 0, 8) ? g.w : null;
  if (w && w.a === undefined) w = w.left ? { k: w.k, left: w.left } : null;
  else if (w && !sigOk(w)) w = null;
  else if (w) { w.n = sigTidy(w); if (!num(w.pol, 0, 1)) w.pol = SIGROUND.pol0; if (!num(w.r, 0, 1e4)) w.r = 0; w.t = w.t && w.r ? 1 : 0; if (w.by !== 'cto') w.by = 'you'; if (!Number.isInteger(w.seen)) w.seen = s.week; if (w.auto) w.auto = 1; else delete w.auto; if (w.of !== undefined && !(Number.isInteger(w.of) && g.list[w.of])) delete w.of; }
  const old = !g.fx || typeof g.fx !== 'object'; g.w = w; g.up = sigCostOf(topSigs(s)); g.fx = sigFx(s, topSigs(s)); if (old && g.list.length) setPx(s); // before #562 every kind raised rates, so what each hotel can charge is worked out again
}
