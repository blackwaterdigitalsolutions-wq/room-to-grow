// Room to Grow: the weekly paper. It only prints what happened in this game, so every story starts from a line in s.feed.
const PAPER = 'The Harbor Herald';
const pressMe = s => s.founder.co || s.founder.n || (mine(s)[0] ? `The owner of ${mine(s)[0].name.replace(/^The /, "the ")}` : 'The hotel company');
const at_ = (s, name) => s.hotels.find(h => h.name === name), where_ = (s, name) => { const h = at_(s, name); return h ? `${h.rooms} rooms ${onSt(h.d)}` : ''; };
const spot_ = (s, name) => { const w = where_(s, name); return w ? w + '.' : ''; };
const cost_ = (s, m) => { const w = where_(s, m[1]); return w ? `${w}, for ${m[2]}.` : `The price was ${m[2]}.`; };
// pattern in the feed, how big the news is, the headline, the line under it, and the hotel in the picture.
// Lines with no pattern are private business. They stay in the news list and never make the paper.
// The line under it is left empty when there is nothing to add to the headline. A last 1 marks a line that reads the same every time but for its numbers, which the paper does not run twice in a month (#742)
const sportOf = n => { const k = Object.keys(CLUBS).find(k => CLUBS[k].s === n); return k && CLUBS[k].sp !== 'base' ? CLUBS[k].sp : 'gulls'; };
const STORY = [
  [/^(.+) plans to take over (.+) in (\d+) weeks at (\d+)% of net worth\./, 98, m => `${m[1]} bids for ${m[2]}`, m => `The offer is ${m[4]}% of net worth. Other buyers have ${m[3]} weeks to bid.`],
  [/^(.+) took over (.+) for (.+)\.$/, 99, m => `${m[1]} takes over ${m[2]}`, m => `The group changed hands for ${m[3]}.`],
  [/^You bought out (.+?)\./, 100, (m, me) => `${me} takes over ${m[1]}`, () => 'The whole group changes hands.'],
  [/^Your company is public\. The listing raised (.+)\.$/, 96, (m, me) => `${me} goes public`, m => `The listing raised ${m[1]}.`],
  [/^(.+) has closed its doors\.$/, 95, m => `${m[1]} closes its doors`, () => 'The group is out of business.'],
  [/^The council in (.+) said yes to (.+?)\. ?/, 79, m => `${m[1]} says yes to ${m[2]}`, (m, me) => `The rule runs for two years. ${me} must follow it too.`],
  [/^The council in (.+) said no to (.+?)\. ?/, 63, m => `${m[1]} says no to ${m[2]}`, () => ''],
  [/^(.+) is the new mayor of (.+?)\./, 90, m => `${m[1]} elected mayor`, m => `${m[2]} wanted a change.`],
  [/^(.+) stays on as mayor of (.+?)\./, 79, m => `${m[1]} stays on as mayor`, m => `${m[2]} voted for two more years.`],
  [/^A recession has started/, 94, () => 'Recession begins', () => 'Travel is falling fast.'],
  [/^It is a boom/, 93, () => 'Boom times are here', () => 'Hotels are filling up everywhere.'],
  [/^The storm hit (.+?)\./, 92, m => `Storm hits ${m[1]}`, (m, me) => `${me} has repairs to make.`],
  [/^Your staff in (.+) are on strike/, 91, m => `Hotel staff strike in ${m[1]}`, (m, me) => `Beds go unmade at ${me}.`],
  [/^The papers found out about the oysters/, 90, (m, me) => `${me} kept quiet about bad oysters`, () => 'Forty guests fell ill. Nobody was told.'],
  [/^The ([A-Z][A-Za-z ]+) finished (\d+) and (\d+)\. They are champions/, 89, m => `${m[1]} win the title`, m => `They finished ${m[2]} and ${m[3]}.`, m => sportOf(m[1])],
  [/^You are overdrawn/, 87, (m, me) => `${me} runs out of cash`, () => 'The bank is watching closely.'],
  [/^Bedbugs at (.+) made the local news/, 86, m => `Bedbugs at ${m[1]}`, () => 'Guests are checking their mattresses.', 1],
  [/^(.+) won hotel of the year in (.+)\.$/, 85, m => `${m[1]} is hotel of the year`, m => `It took this year's ${m[2]} award.`, 1],
  [/^The (.+) opened in (.+)\.$/, 84, m => `${m[1]} opens in ${m[2]}`, (m, me, s) => `A gift from ${m[1].startsWith(firmTag(s) + ' ') ? firmTag(s) : s.founder.n || me}.`, 'gift'],
  [/^(The .+ Foundation) opened with (.+?)\./, 97, m => `${m[1]} opens its doors`, m => `It starts with ${m[2]}, and it never closes.`, 'fund'],
  [/^(The .+ Foundation) gave away (.+?) this year\. That was (.+), for one\.$/, 73, m => `${m[1]} gives away ${m[2]}`, m => `That is ${m[3]}, and more besides.`],
  [/^The boom is over/, 83, () => 'The boom is over', () => 'Bookings are cooling.'],
  [/^(.+) has a new park with your name on it/, 82, m => `${m[1]} gets a new park`, (m, me) => `${me} paid for it.`],
  [/^You did not sell down in time\. (.+) fined you (.+)\.$/, 81, (m, me) => `${m[1]} fines ${me}`, m => `The bill is ${m[2]}.`],
  [/^You paid (.+) a (.+) fine\.$/, 81, (m, me) => `${m[1]} fines ${me}`, m => `The bill is ${m[2]}.`],
  [/^You bought (.+?) for (\$[\d,.]*\d[kM]?)/, 80, (m, me) => `${me} buys ${m[1]}`, (m, me, s) => cost_(s, m), 1],
  [/^Price war: (.+) slashed its rates (.+) for (\d+) weeks/, 78, m => `Price war ${m[2]}`, m => `${m[1]} cuts its rates for ${m[3]} weeks.`, 1],
  [/^The court sided with you/, 77, (m, me) => `${me} wins in court`, () => 'The city will not appeal.'],
  [/^The court sided with the city\. You paid a (.+) fine/, 77, (m, me) => `${me} loses in court`, m => `The fine is ${m[1]}.`],
  [/^You sold (.+?) for (\$[\d,.]*\d[kM]?)/, 76, (m, me) => `${me} sells ${m[1]}`, (m, me, s) => cost_(s, m), 1],
  [/^(.+) is a new rival with (\d+) hotels in (.+)\.$/, 86, m => `${m[1]} comes to town`, m => `The new group opens with ${m[2]} hotels in ${m[3]}.`],
  [/^(.+) is back under new owners with (\d+) hotels in (.+)\.$/, 86, m => `${m[1]} is back`, m => `New owners have ${m[2]} hotels in ${m[3]}.`],
  [/^(.+), the biggest hotel company in the country, plans to buy (\d+) hotels in (\d+) weeks(?:, (\d+) of them in your cities)?\.$/, 90, m => `${m[1]} is coming`, m => `The biggest hotel company in the country wants ${m[2]} hotels within ${m[3]} weeks.${m[4] ? ` ${m[4]} of them are close to yours.` : ''}`],
  [/^(.+) bought (\d+) hotels in one day, in (.+)\.$/, 92, m => `${m[1]} buys ${m[2]} hotels in a day`, m => `The deal covers ${m[3]}.`],
  [new RegExp(`^(${RIV.map(o => CO[o]).join('|')}) bought (.+)\\.$`), 74, m => `${m[1]} buys ${m[2]}`, (m, me, s) => `${where_(s, m[2])}.`, 2],
  [/^(Meridian) now owns (.+)\.$/, 74, m => `${m[1]} buys ${m[2]}`, (m, me, s) => `${where_(s, m[2])}.`, 2],
  [/^(.+) is building (.+?) (downtown|(?:on|in|at|by) .+)\.$/, 72, m => `${m[1]} breaks ground ${m[3]}`, m => `The new hotel will be called ${m[2]}.`, 2],
  [/^The economy has settled down/, 71, () => 'The economy settles down', () => 'Travel is back to normal.'],
  [/^The ([A-Z][A-Za-z ]+) finished (\d+) and (\d+)/, 70, m => `${m[1]} finish ${m[2]} and ${m[3]}`, () => '', m => sportOf(m[1])],
  [/^(.+) is open for business/, 68, m => `${m[1]} opens its doors`, (m, me, s) => `${where_(s, m[1])}.`, 1],
  [/^(.+) is now a (hotel|grand hotel)\./, 67, m => `${m[1]} reopens as a ${m[2]}`, (m, me, s) => `${where_(s, m[1])}.`, 1],
  [/^(.+) is now a brand\.$/, 66, (m, me) => `${me} launches a brand`, m => `Look for ${m[1]} on a sign near you.`],
  [/^(.+) sold (.+) to a private buyer/, 65, m => `${m[1]} sells ${m[2]}`, (m, me, s) => spot_(s, m[2]), 2],
  [/^(.+) closed (.+) to turn it into a (.+)\.$/, 64, m => `${m[1]} closes ${m[2]} for now`, m => `It comes back as a ${m[3]}.`, 2],
  [/^You won (.+) for (\$[\d,.]*\d[kM]?)/, 62, m => `${m[1]} sells for ${m[2]}`, (m, me, s) => `The winning bid came from ${s.founder.n || me}.`],
  [/^Bank rates went (up|down)/, 61, m => `Bank rates go ${m[1]} half a point`, m => m[1] === 'up' ? 'Loans cost more from this week.' : 'Loans cost less from this week.'],
  [/^The Kingsbridge Reserve (raised|cut) its rate to ([\d.]+%) (.+)\.$/, 61, m => `Reserve ${m[1] === 'raised' ? 'raises' : 'cuts'} its rate to ${m[2]}`, m => `${m[1] === 'raised' ? 'Loans cost more' : 'Loans cost less'}. The Reserve acted ${m[3]}.`],
  [/^Prices (rose|fell) ([\d.]+%) last year/, 84, m => `Prices ${m[1]} ${m[2]} last year`, m => m[1] === 'rose' ? 'Running a hotel costs more than it did a year ago.' : 'Room rates and property slipped too.'],
  [/^Prices stood still last year/, 60, () => 'Prices stood still last year', () => 'Nothing costs more than it did.'],
  [/^Prices have started to move/, 84, () => 'Prices are on the move', () => 'After two still years, everything costs a little more or less each week.'],
  [/^Fuel and food are running short/, 79, () => 'Fuel and food run short', () => 'Prices are climbing faster.'],
  [/^Work has started on (.+?), your own (.+)\.$/, 76, m => `Work starts on ${m[1]}`, m => `Construction begins on a new ${m[2]}.`],
  [/^Work has started on (.+?)\. (.+)$/, 76, m => `Work starts on ${m[1]}`, m => m[2]],
  [/^(.+) started (downtown|(?:on|in|at|by) .+)\.$/, 60, (m, me, s, f) => f.k === 'bad' ? `${m[1]} ${m[2]}` : `${m[1]} opens ${m[2]}`, (m, me, s, f) => { const e = s.cal.find(e => e.n === m[1] && onSt(e.d) === m[2] && e.w <= s.week && e.w + e.len > s.week); return e ? `Hotel demand is expected to ${e.up < 1 ? "fall" : "rise"} ${Math.round(Math.abs(e.up - 1) * 100)}%.` : `${m[1]} is under way; local bookings may ${f.k === "bad" ? "fall" : "rise"}.`; }, 'street', 1],
  [/^Quarterly profit was (.+)\. Investors expected (.+)\.$/, 57, (m, me, s, f) => `${me} ${f.k === 'good' ? 'beats' : 'misses'} its target`, m => `Profit was ${m[1]}. Investors expected ${m[2]}.`],
  [/^Word is that (.+) plans to (.+) in about (\d+) weeks/, 55, m => `Rumor: ${m[1]} to ${m[2]}`, (m, me, s) => `Sources put ${m[1]}'s plans around week ${s.week + Number(m[3])}.`, 0, 1],
  [/^(.+) dropped the (.+) flag/, 52, m => `${m[1]} drops the ${m[2]} name`, () => '', 1],
  [/^(.+) now flies the (.+) flag/, 50, m => `${m[1]} joins ${m[2]}`, (m, me, s) => `${where_(s, m[1])}.`, 1],
  [/^(.+) is short of cash and will sell (.+) below value/, 58, m => `${m[1]} needs cash`, m => `${m[2]} is for sale below its value.`, 2],
  [/^The auction house has (.+) up for sale/, 36, m => `${m[1]} goes to auction`, (m, me, s) => s.auc && s.auc.n === m[1] && !s.auc.lead ? `Bidding starts at ${usd(s.auc.price)}.` : ''],
  [/^(.+) on (.+) is for sale\.$/, 35, m => `For sale: ${m[1]}`, (m, me, s) => `${where_(s, m[1])}.`, 1]];
function story(s, f) {
  for (const [re, size, head, sub, pic, rote] of STORY) { const m = f.t.match(re); if (!m) continue; const me = pressMe(s), h = typeof pic === 'number' ? at_(s, m[pic]) : null; return { size, rote: rote ? re : 0, head: head(m, me, s, f), sub: sub(m, me, s, f), id: h ? h.id : 0, pic: typeof pic === 'string' ? pic : typeof pic === 'function' ? pic(m) : '', on: pic === 'street' ? D.findIndex((d, i) => onSt(i) === m[2] || 'on ' + d.name === m[2]) : -1, gift: pic === 'fund' ? 'fund' : pic === 'gift' ? Object.keys(GIFTS).find(k => m[1] === giftName(s, k) || m[1] === `${firmTag(s)} ${giftName(s, k).slice(giftName(s, k).lastIndexOf(GIFTS[k].as || GIFTS[k].n.replace(/ w/, ' W')))}`) || '' : '' }; }
  return null;
}
// a week with no big news still has a town in it
function quietStory(s) {
  const c = cityOf(mine(s)[0] || s.hotels[0]), hs = s.hotels.filter(h => cityOf(h) === c && !shut(h)), top = f => [...hs].sort((a, b) => f(b) - f(a))[0], n = CITY[c].n; if (!hs.length) return { size: 0, head: `Quiet week in ${n}`, sub: '', id: 0, pic: '', on: -1, gift: '' };
  const fest = s.cal.filter(e => e.up > 1 && e.w > s.week && Math.floor(e.d / 3) === c).sort((a, b) => a.w - b.w)[0], pick = [
    () => { const h = top(h => h.rep); return [`Guests like ${h.name} best`, `Its reputation is ${Math.round(h.rep)} out of 100, highest among ${hs.length} open hotels.`, h]; },
    () => { const m = tape(s)[1]; return Math.abs(m.c) < .03 ? null : [`${m.n} shares ${m.c > 0 ? 'jump' : 'fall'} ${Math.round(Math.abs(m.c) * 100)}%`, `Shares now trade at ${usd(m.p)}.`, top(h => h.occ)]; },
    () => { const k = s.hotels.filter(h => cityOf(h) === c && shut(h)); return k.length > 1 ? [`${k.length} hotels in ${n} are shut for building work`, '', k[0]] : null; },
    () => { const h = top(h => rt(s, h)); return [`A night at ${h.name} costs $${Math.round(rt(s, h))}`, '', h]; },
    () => { const h = top(h => h.occ), full = hs.reduce((a, h) => a + h.occ * h.rooms, 0) / hs.reduce((a, h) => a + h.rooms, 0); return [`${n} hotels are ${Math.round(full * 100)}% full`, `${h.name} is the busiest, at ${Math.round(h.occ * 100)}%.`, h]; },
    () => fest ? [`${D[fest.d].name} gets ready for the ${fest.n}`, `It starts in ${fest.w - s.week} week${fest.w - s.week === 1 ? '' : 's'}.`, hs.find(h => h.d === fest.d) || hs[0]] : null,
    () => { const h = top(h => -rt(s, h)); return [`Beds from $${Math.round(rt(s, h))} at ${h.name}`, '', h]; },
    () => { const by = {}; for (const h of hs) if (h.o !== 'ind') by[h.o] = (by[h.o] || 0) + 1; const o = Object.keys(by).sort((a, b) => by[b] - by[a])[0]; return by[o] > 1 ? [`${o === 'you' ? pressMe(s) : CO[o]} runs ${by[o]} of the ${hs.length} hotels in ${n}`, '', top(h => h.o === o ? h.rooms : 0)] : null; }];
  let got = null; for (let i = 0; !got && i < pick.length; i++) got = pick[(s.week + i) % pick.length](); const [head, sub, h] = got;
  return { size: 0, head, sub, id: h.id, pic: '', on: -1, gift: '' };
}
// ---------- the message after Next week ----------
// It has room for three lines, so the ones that matter most go first: the economy, then bad news, then your own money, then the rest, with critics and badges last (#430)
const NEWSLINES = 3, BADGELINE = /^New badge: (.+)\.$/, CRITICLINE = /^Word is that .+, the hotel critic, will stay at /;
const newsRank = f => f.p || { bad: 2, goal: 1 }[f.k] || 0;
const badgeLine = a => { const n = a.length; return n === 1 ? `New badge: ${a[0]}.` : n > 3 ? `New badges: ${a.slice(0, 2).join(', ')} and ${n - 2} more.` : `New badges: ${a.slice(0, -1).join(', ')} and ${a[n - 1]}.`; };
// everything that happened in the week just played, the most important first
const weekNews = s => s.feed.filter(f => (f.e ?? f.w) === s.ed).reverse().map((f, i) => ({ t: f.t, k: f.k, r: BADGELINE.test(f.t) ? -2 : newsRank(f), i })).sort((a, b) => b.r - a.r || a.i - b.i);
// news: the lines to choose from, as say() wrote them. Many badges, or many visits from the critic, are one line
function weekSays_(s, news) {
  const in_ = new Map(s.feed.map(f => [f.t, newsRank(f)])), won = [], seen = [], rows = [];
  news.forEach((t, i) => { const b = BADGELINE.exec(t); if (b) won.push(b[1]); else if (CRITICLINE.test(t)) seen.push(t); else rows.push({ t, i, r: in_.get(t) || 0 }); });
  if (seen.length) rows.push({ t: seen.length === 1 ? seen[0] : `The hotel critic will visit ${seen.length} of your hotels soon.`, i: 1e3, r: -1 }); if (won.length) rows.push({ t: badgeLine(won), i: 1e4, r: -2 });
  rows.sort((a, b) => b.r - a.r || (a.r === 0 ? b.i - a.i : a.i - b.i)); const top = rows.slice(0, NEWSLINES).sort((a, b) => b.r - a.r || a.i - b.i), more = rows.length - top.length;
  return top.map(x => x.t).join(' ') + (more ? ` And ${more} more.` : '');
}
// this week's paper. s.ed is the edition being written: it moves on when a week starts, so a whole week lands in one paper
// A headline that ran in the last quarter is old news, unless it is a big one (#742)
const OLDNEWS = 13, ROTE = 4, BIGNEWS = 76;
function edition(s) {
  const seen = new Set(), past = s.feed.map(f => [s.ed - (f.e ?? f.w), f]).filter(([ago]) => ago > 0 && ago <= OLDNEWS).map(([ago, f]) => [ago, story(s, f)]).filter(x => x[1]), ran = new Set(past.map(x => x[1].head)), said = new Set(past.filter(x => x[0] <= ROTE).map(x => x[1].rote));
  const all = s.feed.filter(f => (f.e ?? f.w) === s.ed).map(f => story(s, f)).filter(x => x && (x.size >= BIGNEWS || !ran.has(x.head)) && !seen.has(x.head) && seen.add(x.head)).sort((a, b) => b.size - a.size);
  for (const x of all) if (x.rote) { if (said.has(x.rote)) x.sub = ''; said.add(x.rote); }
  return { lead: all[0] && all[0].size > 34 ? all.shift() : quietStory(s), more: all.slice(0, 4) };
}
// the fund, the biggest mover, and every rival still trading
function tape(s) {
  const row = y => { const h = s.mkt.q[y].h, p = h[h.length - 1], was = h[h.length - 2]; return { y, n: STOCK[y] ? STOCK[y].n : CO[RSYM[y]], p, c: was ? p / was - 1 : 0 }; };
  const big = Object.keys(STOCK).filter(marketStock).map(row).sort((a, b) => Math.abs(b.c) - Math.abs(a.c))[0];
  return [row('TOWN'), big, ...Object.keys(RSYM).filter(y => live(s, y)).map(row)];
}
