// Room to Grow: landmark restorations and hotel legends (#210). Rules only, no drawing.
// Every city has one ruined landmark. Own MARKOWN open hotels there and you may restore it, in three steps you pay for one at a time.
// One crew serves the whole company, so only one landmark is under way at once. When it opens it sells tickets, and your hotels in that city draw more guests.
// Halfway through the second step the crew finds its secret. Keep it quiet, or advertise it: more vacationers and tickets, fewer business guests.
// Nothing here is ever lost, and nothing rolls dice, so a game that leaves landmarks alone plays out exactly as it always did.
// s.marks = { city: { st: steps finished, 0 to 3, w: weeks left on the step under way, x: how grand it is when that is more than 1, ad: 1 while the secret is advertised, in: tickets sold so far } }
const MARKOWN = 2, MARKPULL = .1, MARKCOST = 2, MARKTAKE = .0052, MARKAD = { tix: 1.3, who: [.9, 1.08, 1] }, MARKBIG = { from: 3e7, max: 20 };
const MARKSTEP = [
  { n: 'Make it safe', d: 'Clear the site, prop up the walls and stop the rot.', part: .3, w: 26 },
  { n: 'Rebuild it', d: 'New walls and roofs where the old ones fell.', part: .42, w: 26 },
  { n: 'Open the doors', d: 'Paint, lights and gardens, then the first visitors.', part: .28, w: 26 }];
// one for each city, in the order of CITY. All of it is made up. was: the legend. sec: what the crew finds. t: its short name. ad: the line on the posters
const LEGENDS = [
  { n: 'The Halcyon', kind: 'sea bathing palace', was: 'Half the coast learned to swim here. It shut one night in the middle of a dance, and nobody ever said why.', t: 'The hidden ballroom', sec: 'Under the big pool is a second ballroom, sealed with plaster. The chairs are still out, and the band left its instruments on the stage.', ad: 'Dance under the sea' },
  { n: 'The Stag Lodge', kind: 'mountain hunting lodge', was: 'An old climber named Osric Vane ran it by one rule: anybody caught in the snow slept free. An avalanche took the east wing, and he never rebuilt.', t: 'Osric\'s guest book', sec: 'Behind the great chimney is a dry little room with a bed, a lamp and a guest book. The last page is signed by eleven people the papers had given up for dead.', ad: 'Sleep where the lost were found' },
  { n: 'The Queen\'s Opera', kind: 'opera house', was: 'Built for a singer called Odalie Marr, who sold it out for nine winters. On the tenth she walked off in the second act and was not seen again.', t: 'The singer\'s passage', sec: 'A mirror in her dressing room swings open. Behind it a stair runs down to the river, and halfway along hangs the costume she wore that night.', ad: 'See the door she left by' },
  { n: 'Marlow Observatory', kind: 'college observatory', was: 'Professor Marlow promised the town a new star. The college laughed, cut the money, and let the rain in.', t: 'Marlow\'s star', sec: 'The last glass plate was still in the camera. The professor was right. The star is there, with a note that names it after the night janitor.', ad: 'Meet the janitor\'s star' },
  { n: 'The Old Sea Fort', kind: 'harbor fort', was: 'It guarded the port for two hundred years and never fired a shot. Then the garrison moved out and the gulls moved in.', t: 'The smugglers\' cellar', sec: 'The powder store has a false floor. Under it are forty barrels, a boat, and a ledger that shows the garrison was running the smugglers all along.', ad: 'Tour the crooked fort' },
  { n: 'The Swan House', kind: 'lake boathouse', was: 'Summer families danced here on a floor built over the water. One quiet autumn the owner locked it and rowed away.', t: 'The lady of the lake', sec: 'People always said a woman in white waves from the top window at dusk. The crew found her: a painted figure on a clock spring, still turning after sixty years.', ad: 'She waves at dusk' },
  { n: 'The Mirador', kind: 'desert grand hotel', was: 'Film stars came by night train to be left alone. When the well ran dry, the last guest turned out the lights.', t: 'The star in room nine', sec: 'Room nine was never on the plans. Lola Verrane, who vanished at the top of her fame, lived there for thirty years. Her letters say it was the best part she ever had.', ad: 'Stay a night with Lola' },
  { n: 'Sovereign Depot', kind: 'railway terminus', was: 'Forty trains a day once stopped under its clock. The line moved two streets over, and the clock stopped at ten past four.', t: 'The train that never left', sec: 'Behind a brick wall at the end of platform one stands a whole night train, polished, with the beds made up for a trip nobody took.', ad: 'Board the midnight train' },
  { n: 'Skald Hall', kind: 'storytellers\' hall', was: 'Every winter the north met here to tell stories until the sun came back. When the last teller died, they let the fire go out.', t: 'The unfinished story', sec: 'The roof beams are carved from end to end. It is one long story, a line for every winter, and it stops in the middle of a sentence.', ad: 'Hear how it ends' },
  { n: 'Chateau Verdane', kind: 'wine lord\'s house', was: 'Count Verdane swore his best vintage was stolen. He sued the whole valley, lost, and shut the gates.', t: 'The count\'s cellar', sec: 'There is a third cellar under the second. The missing vintage is in it, all six hundred bottles, along with the count\'s own key.', ad: 'Taste the stolen vintage' },
  { n: 'The Zafira', kind: 'seaside palace', was: 'A sugar heiress built it for one party. The party lasted three years, and then so did the bills.', t: 'The last song', sec: 'A recording was walled up in the music room. It is the house band on the final night, playing a song nobody has heard since.', ad: 'Hear the lost song' },
  { n: 'Carrow Keep', kind: 'castle', was: 'Lords fought over it for six hundred years. The last one lost it in a bet about the weather.', t: 'The gray piper', sec: 'Everyone in town has heard the piper in the north tower. The crew found a pipe in the wall that sings when the wind is in the west. On still nights, it still plays.', ad: 'Listen for the piper' },
  { n: 'The Relay', kind: 'radio station', was: 'It sent the first voice across the bay. The night the station closed, listeners swear it kept talking until morning.', t: 'The night voice', sec: 'The night host was a machine. A cabinet of gears and tape in the basement told stories to the whole city for eleven years, and nobody guessed.', ad: 'Tune in to the machine' },
  { n: 'The Pearl Palace', kind: 'island dance palace', was: 'It opened with the biggest party the islands ever had. A hurricane closed it before breakfast.', t: 'The pearl', sec: 'The pearl over the stage was said to be glass. It was painted white to fool thieves. Under the paint it is real, and as big as a melon.', ad: 'See the melon pearl' },
  { n: 'The Sunburst Palace', kind: 'world\'s fair hall', was: 'Built to show the world of tomorrow. The fair ended, tomorrow came, and nobody remembered to take the palace down.', t: 'The letters to tomorrow', sec: 'Visitors to the fair wrote to the future and dropped the letters down a brass tube. The crew found nine thousand of them, never opened.', ad: 'Read your letter from the past' }];
// what a city's streets take in a normal week. The bill and the tickets both follow it
const markSize = c => [0, 1, 2].reduce((a, i) => a + D[c * 3 + i].dem * D[c * 3 + i].ref, 0);
const markAt = (s, c) => s.marks && Object.hasOwn(s.marks, c) ? s.marks[c] : { st: 0, w: 0, ad: 0, in: 0 };
const markOpen = (s, c) => markAt(s, c).st > 2;
const markFound = (s, c) => { const m = markAt(s, c); return m.st > 1 || m.st === 1 && m.w > 0 && m.w <= MARKSTEP[1].w / 2; };
// a bigger company restores on a grander scale: past $30M in the money of year 1, the bill grows with what it is worth, and so do the crowds and the tickets.
// The scale is set when the first step starts and then stays, so nobody is surprised halfway (#349)
const markScale = s => Math.round(clamp(worth(s) / (MARKBIG.from * priceNow), 1, MARKBIG.max) * 10) / 10;
const markX = (s, c) => { const m = markAt(s, c); return m.st || m.w ? m.x || 1 : markScale(s); };
const markCost = (s, c, i) => Math.round(markSize(c) * MARKCOST * MARKSTEP[i].part * markX(s, c) / 5e3) * 5e3;
const markHotels = (s, c) => mine(s).filter(h => cityOf(h) === c && !(h.work && h.work.k === 'build')).length;
const markBusy = s => Object.keys(s.marks).find(c => s.marks[c].w > 0); // the city the crew is in, if any
const markTix = (s, c, ad = markAt(s, c).ad) => Math.round(markSize(c) * MARKTAKE * markX(s, c) * econ(s) * [0, 1, 2].reduce((a, i) => a + season(c * 3 + i, s.week), 0) / 3 * (ad ? MARKAD.tix : 1));
// how many of each kind of guest look at one of your hotels, with a restored landmark in town. Untouched without one
function markSegs(s, h, a) { if (h.o !== 'you' || !markOpen(s, cityOf(h))) return a; const ad = markAt(s, cityOf(h)).ad; return a.map((x, i) => x * (1 + MARKPULL) * (ad ? MARKAD.who[i] : 1)); }
// why the next step cannot start. Empty when it can. The two hotels only count for the first step, so nobody is left with half a landmark
function markWhy(s, c, fin = null) {
  const m = markAt(s, c), at = markBusy(s); if (m.st > 2) return 'open'; if (m.w) return 'busy';
  return !m.st && markHotels(s, c) < MARKOWN ? 'own' : at !== undefined ? 'crew' : s.co.you.cash < finPlan(s, markCost(s, c, m.st), fin).cash ? 'cash' : '';
}
function markStart(s, c, fin = null) {
  if (!Number.isInteger(c) || c < 0 || c >= s.towns || markWhy(s, c, fin)) return false; const k = markX(s, c), x = markCost(s, c, markAt(s, c).st), q = finPlan(s, x, fin); if (q.amt && (!buyOk(s, x) || !finTake(s, q))) return false; const m = s.marks[c] = { ...markAt(s, c), ...k > 1 ? { x: k } : {} };
  s.co.you.cash -= x; bookFar(s, -x); m.w = MARKSTEP[m.st].w; say(s, m.st ? `The crew is back at ${LEGENDS[c].n}.` : `Work has started on ${LEGENDS[c].n}. ${CITY[c].n} has waited a long time for this.`, 'good'); return true;
}
function markAd(s, c, on) { if (!markFound(s, c)) return false; s.marks[c].ad = on ? 1 : 0; return true; }
function marksWeek(s) {
  let got = 0;
  for (const k of Object.keys(s.marks)) {
    const c = +k, m = s.marks[c], L = LEGENDS[c]; if (m.st > 2) { const x = markTix(s, c); m.in += x; got += x; continue; } if (!m.w) continue;
    const knew = markFound(s, c); m.w--; if (!knew && markFound(s, c)) say(s, `The crew found something at ${L.n}: ${L.t.replace(/^The /, 'the ')}.`, 'good');
    if (!m.w) { m.st++; if (m.st > 2) hang(s, 'mark', { c }); say(s, m.st > 2 ? `${L.n} is open again. The line went around the block.` : `${L.n}: "${MARKSTEP[m.st - 1].n}" is done.`, 'good'); }
  }
  if (got) { s.co.you.cash += got; book(s, 'firm', got); s.qtr.net += got; } s.led.marks = got; s.led.net += got;
}
// old saves have none of this. Anything that does not add up is dropped
function marksStart(s) {
  const was = s.marks && typeof s.marks === 'object' && !Array.isArray(s.marks) ? s.marks : {}, out = {}; let crew = 0;
  for (let c = 0; c < Math.min(s.towns, LEGENDS.length); c++) {
    const m = Object.hasOwn(was, c) && was[c]; if (!m || typeof m !== 'object') continue; const st = Number.isInteger(m.st) && m.st >= 0 && m.st <= 3 ? m.st : 0; let w = st < 3 && Number.isInteger(m.w) && m.w > 0 && m.w <= MARKSTEP[st].w ? m.w : 0;
    if (w && crew) w = 0; crew = crew || w; if (st || w) { out[c] = { st, w, ad: 0, in: Number.isFinite(m.in) && m.in > 0 ? Math.round(m.in) : 0, ...Number.isFinite(m.x) && m.x > 1 ? { x: Math.min(MARKBIG.max, m.x) } : {} }; if (m.ad && markFound({ marks: out }, c)) out[c].ad = 1; }
  }
  s.marks = out;
}
// where a landmark can be looked at: you own enough there, or work has begun
const markShown = (s, c) => Object.hasOwn(s.marks, c) || markHotels(s, c) >= MARKOWN;
// what the screen shows
function markView(s, c) {
  const L = LEGENDS[c], m = markAt(s, c), why = markWhy(s, c), at = markBusy(s), found = markFound(s, c);
  return { c, city: CITY[c].n, n: L.n, kind: L.kind, was: L.was, st: m.st, w: m.w, ad: m.ad, open: m.st > 2, why, have: markHotels(s, c), need: MARKOWN, at: at === undefined || +at === c ? '' : LEGENDS[at].n, atCity: at === undefined ? '' : CITY[at].n,
    steps: MARKSTEP.map((p, i) => ({ n: p.n, d: p.d, cost: markCost(s, c, i), w: p.w, done: i < m.st, on: i === m.st && m.w > 0, next: i === m.st && !m.w })), x: markX(s, c), total: MARKSTEP.reduce((a, p, i) => a + markCost(s, c, i), 0),
    secret: found ? { t: L.t, d: L.sec, ad: L.ad } : null, pull: Math.round(MARKPULL * 100), tix: markTix(s, c, 0), tixAd: markTix(s, c, 1), took: m.in, biz: Math.round((1 - MARKAD.who[0]) * 100), fun: Math.round((MARKAD.who[1] - 1) * 100) };
}
