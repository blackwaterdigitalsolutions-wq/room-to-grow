// Room to Grow: the destinations a company can build (#214, #463), what they cost and earn, and what can go wrong. Only facts: how they work is in destinations.js, loaded after every list.
// This file has the ski lodge, the private island and the cruise ship. dest-country.js, dest-travel.js and dest-resorts.js add theirs with Object.assign(DEST, { ... })
// n: its name, kind, d: one line about it. cost: the price of the plainest plan. year: what that plan earns in a normal year, bad luck included, with half the hotels it can use. Both were checked against real ones (#453)
// city: the city it belongs to, or xy: its own spot on the map in atlas.js. h: how tall its picture is, for 1000 wide
// have: how many of your hotels send it guests, need: how many it can use, fit: the same in words. Leave out all three for 3 hotels in its city. mark: 1 if its city's landmark, once restored, sends a few guests too
// tag: a shorter kind for the map, if kind is over 12 letters. best: one line on when it earns most, if it has a season
// season: a curve over the weeks of a year, 0 is January. Only its shape counts. sw: how hard the economy moves it. mult: how many years of income a buyer pays, 10 if left out
// p: the yearly odds of bad luck, at: the week it can strike, bad and badD: what it is, in words, news: what the feed says
//   then either dry: how many weeks it earns less, and loss: how much less. Or weeks: how long repairs take, and bill: what they cost as a share of the price
// was: what stands on its site before you build, for the sign in its city, if it has a name
// stages: three, with two choices each. One choice of each has c: 1 and e: 1, and nothing is cheaper. That is the plainest plan
//   c: what the choice does to the price of its stage, e: to what it earns, r: to the odds of bad luck, off: how much of the season it evens out, sw: how hard the economy moves it
const PORTS = [0, 4, 8, 10, 12, 13]; // Port Avalon, Fort Calder, Frosthaven, Santa Brisa, Silver Bay, Coral Key
const destHotels = s => mine(s).filter(h => !(h.work && h.work.k === 'build'));
const DEST = {
  ski: { n: 'Snowline', kind: 'Ski lodge', city: 1, was: 'Old mountain pasture', cost: 250e6, year: 24e6, h: 800, d: 'A mountain above Pine Summit. Most of the money comes in winter.', fit: '10 hotels of any size', need: 10, bad: 'A winter with little snow', badD: 'It earns about half as much that season.', best: 'Winter brings in most of it.', news: 'There is hardly any snow at Snowline this winter.', p: .3, at: 47, dry: 24, loss: .5, sw: 1,
    season: w => .2 + 2.6 * Math.max(0, Math.cos((w - 3) / 52 * 2 * Math.PI)) ** 1.5, have: s => destHotels(s).length, stages: [
    { n: 'The runs', o: [{ n: 'Gentle runs', d: 'Wide and easy. Families learn here and come back.', c: 1, e: 1 }, { n: 'Steep runs', d: 'Down from the very top. Skiers pay more, and thin snow hurts more often.', c: 1.2, e: 1.08, r: 1.25 }] },
    { n: 'The lodge', o: [{ n: 'One grand lodge', d: 'A fire in the hall and one big sign.', c: 1.25, e: 1.12 }, { n: 'A village of cabins', d: 'Cheaper to build, and people come in summer too.', c: 1, e: 1, off: .3 }] },
    { n: 'The finishing touch', o: [{ n: 'Snow machines', d: 'A poor winter hurts half as often.', c: 1, e: 1, r: .5 }, { n: 'Hot pools', d: 'Something to do without skis, all year.', c: 1.15, e: 1.1, off: .2 }] }] },
  isle: { n: 'Palm Hollow', kind: 'Private island', xy: [130, 1290], cost: 400e6, year: 38e6, h: 640, d: 'White sand and an old volcano. A few rich guests, all year round.', fit: '4 grand hotels', need: 4, bad: 'A storm', badD: 'It shuts until the damage is repaired.', news: 'A storm hit Palm Hollow.', p: .22, at: 34, sw: .5, have: s => destHotels(s).filter(h => h.t > 2).length, weeks: 8, bill: .04, stages: [
    { n: 'The way in', o: [{ n: 'A yacht harbor', d: 'Guests sail in, and some of them stay for weeks.', c: 1, e: 1 }, { n: 'A seaplane dock', d: 'An hour from the city, so short trips pay too.', c: 1.2, e: 1.07 }] },
    { n: 'The rooms', o: [{ n: 'Villas over the water', d: 'The dearest beds you will ever sell. Storms find them more often.', c: 1.3, e: 1.14, r: 1.2 }, { n: 'Beach houses', d: 'Simple, close to the sand and cheaper to build.', c: 1, e: 1 }] },
    { n: 'The finishing touch', o: [{ n: 'A sea wall', d: 'Storms do harm half as often.', c: 1, e: 1, r: .5 }, { n: 'A reef and a spa', d: 'A reason to come, and a reason to stay longer.', c: 1.15, e: 1.08 }] }] },
  ship: { n: 'Morning Tide', kind: 'Cruise ship', city: 13, cost: 750e6, year: 83e6, h: 700, d: 'A hotel that moves. Full in good times, and the first thing people cut in bad ones.', fit: 'hotels in 4 port cities', need: 4, bad: 'Engine trouble', badD: 'It stays in the yard until it is fixed.', news: 'Morning Tide lost an engine at sea.', p: .25, at: 10, sw: 2.2, have: s => new Set(destHotels(s).map(cityOf).filter(c => PORTS.includes(c))).size, weeks: 6, bill: .03, stages: [
    { n: 'The hull', o: [{ n: 'A grand liner', d: 'Big enough to see from the hills. The economy moves it more.', c: 1.2, e: 1.08, sw: 1.25 }, { n: 'A smaller ship', d: 'Easier to fill when times are bad.', c: 1, e: 1, sw: .7 }] },
    { n: 'The cabins', o: [{ n: 'Balcony suites', d: 'Everybody wants a door to the sea.', c: 1.2, e: 1.1 }, { n: 'More cabins', d: 'Small and plenty of them, for less.', c: 1, e: 1 }] },
    { n: 'The finishing touch', o: [{ n: 'Pools and a slide', d: 'The part that goes on the posters.', c: 1.1, e: 1.07 }, { n: 'An engine workshop', d: 'Trouble at sea happens half as often.', c: 1, e: 1, r: .5 }] }] } };
