// Team leads: hiring, what they do for a hotel, moods, rivals, managers who look after them, and older saves.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { run } from './tools/bots.mjs'; import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), base = ready({ seed: 7922, week: 120, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 60 });
const firmOf = (cash = 5e6) => { const s = copy(base); Object.assign(s, { ev: null, over: null, report: null, told: 1 }); s.co.you.cash = cash; const h = G.mine(s)[0]; Object.assign(h, { work: null, rep: 60, cond: 80, staff: 1, am: ['dine'], t: 2, plus: [] }); return { s, h }; };
const fill = (s, h, k = 6) => { for (const r of G.postsOf(h)) { G.stepUp(s, h, r); Object.assign(G.leadOf(h, r), { k, mood: 80, pay: G.leadPay(k) }); } };
test('a game that never hires a lead has no leads, no cost and no calls from them', () => {
  const s = run('steady', 11, 'normal', 'starlite', 90).s; for (const h of s.hotels) { assert.equal(G.leads(h).length, 0); assert.equal(G.crewPay(h), 0); assert.equal(G.crewRep(h), 0); assert.equal(G.crewWear(h), 1); assert.equal(G.crewFood(h), 0); assert.equal(G.crewSupply(h), 1); }
});
test('their own dice: the state of the lead pool never changes how the rest of the game plays', () => {
  const a = copy(base), b = copy(base); b.crew.seed = 12345; for (const s of [a, b]) { s.over = null; s.told = 1; for (let i = 0; i < 40; i++) { s.report = null; if (s.ev) G.resolve(s, 0); G.step(s); } }
  assert.notDeepEqual(a.crew.pool, b.crew.pool); assert.equal(a.co.you.cash, b.co.you.cash); assert.equal(a.seed, b.seed);
});
test('hiring takes cash, one person for each post, and a chef only where there is a kitchen', () => {
  const { s, h } = firmOf(), i = s.crew.pool.findIndex(p => p.r === 'desk'), fee = G.leadFee(h, s.crew.pool[i]); assert.ok(G.hireLead(s, h, i)); assert.equal(s.co.you.cash, 5e6 - fee); assert.equal(G.stepUp(s, h, 'desk'), false);
  h.am = ['pool']; assert.deepEqual(G.postsOf(h), ['desk', 'house']); assert.equal(G.stepUp(s, h, 'chef'), false); h.am = ['bfast']; assert.deepEqual(G.postsOf(h), ['desk', 'house', 'chef']); assert.ok(G.stepUp(s, h, 'chef')); assert.ok(G.crewFood(h) > 0 && G.crewRep(h) > 0); h.crew = {}; h.am = ['dine']; assert.ok(G.stepUp(s, h, 'chef')); assert.equal(G.stepUp(s, h, 'nobody'), false);
  s.co.you.cash = 0; assert.equal(G.hireLead(s, h, s.crew.pool.findIndex(p => p.r === 'house')), false); assert.equal(G.stepUp(s, G.mine(s, 'mer')[0] || s.hotels.find(x => x.o !== 'you'), 'desk'), false);
});
test('leads help while they are content, half as much when they are not, and not at all while closed', () => {
  const { s, h } = firmOf(); fill(s, h); const rep = G.crewRep(h), food = G.crewFood(h); assert.ok(rep > 3 && food > 0 && G.crewWear(h) < .9 && G.crewSupply(h) < 1); G.leads(h).forEach(p => { p.mood = 20; }); assert.equal(G.crewRep(h), rep / 2); assert.equal(G.crewFood(h), food / 2); h.work = { k: 'upgrade', w: 3 }; assert.equal(G.crewRep(h), 0);
});
test('a skilled lead is worth more than their pay, a beginner is not yet, and asking changes nothing', () => {
  const { s, h } = firmOf(); for (const r of ['desk', 'house', 'chef']) { const was = JSON.stringify(s); const top = G.leadGain(s, h, r, 7), low = G.leadGain(s, h, r, 1.5); assert.equal(JSON.stringify(s), was); assert.ok(top > low && top > 0); assert.ok(top > G.leadPay(7) * G.jobSize(h) * .9, `${r} ${top}`); }
});
test('a bigger hotel is a bigger job', () => { const { h } = firmOf(), p = { pay: 200 }, a = G.payAt(h, p); h.rooms *= 2; assert.ok(G.payAt(h, p) > a * 1.9); });
test('training, bonuses and raises', () => {
  const { s, h } = firmOf(); fill(s, h, 4); const p = G.leadOf(h, 'desk'); p.mood = 50; assert.ok(G.schoolLead(s, h, 'desk')); assert.equal(G.schoolLead(s, h, 'desk'), false); for (let i = 0; i < 3; i++) { s.week++; G.crewWeek(s); s.ev = null; } assert.ok(p.k > 4.5);
  assert.ok(G.treatLead(s, h, 'desk')); assert.equal(G.treatLead(s, h, 'desk'), false); const pay = p.pay; assert.ok(G.raiseLead(s, h, 'desk')); assert.ok(p.pay > pay); assert.ok(G.dropLead(s, h, 'desk')); assert.equal(G.leadOf(h, 'desk'), null);
});
test('someone badly paid leaves in the end', () => { const { s, h } = firmOf(); fill(s, h, 5); G.leadOf(h, 'house').pay = 20; for (let i = 0; i < 60 && G.leadOf(h, 'house'); i++) { s.week++; G.crewWeek(s); s.ev = null; } assert.equal(G.leadOf(h, 'house'), null); assert.match(s.feed.map(f => f.t).join(' '), /quit as head housekeeper/); });
test('a good lead can go on to run a hotel, after a quarter in the job', () => {
  const { s, h } = firmOf(); h.gm = null; fill(s, h, 7); const n = G.leadOf(h, 'desk').name; assert.equal(G.riseLead(s, h, 'desk', h), false); G.leadOf(h, 'desk').weeks = 13; assert.ok(G.riseLead(s, h, 'desk', h)); assert.equal(h.gm.name, n); assert.equal(h.gm.t, 'warm'); assert.equal(G.leadOf(h, 'desk'), null); G.leadOf(h, 'house').weeks = 13; assert.equal(G.riseLead(s, h, 'house', h), false);
});
test('a rival calls, and every answer works', () => {
  for (const i of [0, 1, 2]) { const { s, h } = firmOf(); h.gm = null; fill(s, h); G.wooed(s, h, 'chef'); assert.ok(s.ev); const p = G.leadOf(h, 'chef'), pay = G.payAt(h, p), v = G.evView(s); assert.equal(v.who.name, p.name); assert.equal(v.c.length, 3); G.resolve(s, i); if (i === 0) assert.ok(G.payAt(h, p) > pay); if (i === 2) assert.equal(G.leadOf(h, 'chef'), null); assert.ok(!bad(s)); }
});
test('every call from a lead reads well and every answer works', () => {
  for (const r in G.CHAT) for (let i = 0; i < 3; i++) for (const mood of [30, 90]) { const { s, h } = firmOf(); fill(s, h); G.leadOf(h, r).mood = mood; s.ev = { i: G.EVI(G.CHAT[r]), h: h.id }; assert.ok(s.ev.i > 0); const v = G.evView(s); assert.doesNotMatch(v.b + v.c.map(c => c[0]).join(' '), /undefined|NaN/); if (!v.c[i]) continue; G.resolve(s, i); assert.ok(!bad(s)); }
});
test('managers can look after the leads, but only when asked, and never with the last of the cash', () => {
  const { s, h } = firmOf(); h.gm = { ...G.gmPerson(s), k: 7, mood: 90 }; const go = s => { for (let i = 0; i < 30; i++) { s.week++; G.crewWeek(s); s.ev = null; } }, off = copy(s); go(off); assert.equal(G.mine(off).reduce((a, h) => a + G.leads(h).length, 0), 0);
  G.setLeads(s, true); assert.ok(G.handled(s, h)); go(s); assert.ok(G.mine(s).reduce((a, h) => a + G.leads(h).length, 0) > 0); const q = firmOf(G.SAFE).s; G.setLeads(q, true); go(q); assert.equal(q.co.you.cash, G.SAFE);
  fill(s, h); G.leadOf(h, 'desk').pay = 200; G.wooed(s, h, 'desk'); assert.equal(s.ev, null); assert.ok(G.leadOf(h, 'desk').pay > 200);
});
test('selling a hotel leaves its leads behind', () => { const { s, h } = firmOf(); fill(s, h); G.sell(s, h); assert.equal(G.leads(h).length, 0); });
test('older and broken saves load', () => {
  const { s, h } = firmOf(); fill(s, h); const same = G.migrate(copy(s)); assert.equal(G.leads(same.hotels.find(x => x.id === h.id)).length, 3); const old = copy(s); delete old.crew; old.hotels.forEach(h => { delete h.crew; }); const m = G.migrate(old); assert.equal(m.crew.pool.length, 6); G.step(m); assert.ok(!bad(m));
  const x = copy(s); x.crew = { seed: 'a', pool: [{ r: 'toString', name: 'A B' }, { r: 'desk', name: '<b>x</b>', face: 1, k: 2, pay: 1, mood: 1 }, null] }; x.hotels.find(q => q.id === h.id).crew = { desk: { r: 'desk', name: 'Mei Tan', face: 2, k: 1e9, pay: 1, mood: 5 }, house: 7, chef: { r: 'desk', name: 'Mei Tan', face: 2, k: 2, pay: 100, mood: 5 } }; const y = G.migrate(x); assert.equal(y.crew.pool.length, 0); assert.equal(G.leads(y.hotels.find(q => q.id === h.id)).length, 0); G.step(y); assert.ok(!bad(y));
});
test('no two people you can meet share a name', () => { const { s } = firmOf(9e7); G.mine(s).forEach(h => fill(s, h)); G.newLeads(s); const n = [...s.crew.pool, ...s.hotels.flatMap(G.leads)].map(p => p.name); assert.equal(new Set(n).size, n.length); });

test('automatic courses require a two-year payback and respect a saved quarterly cooldown (#561)', () => {
  const {s,h}=firmOf(); fill(s,h,4);
  assert.ok(G.schoolReady(s,h,'desk')); assert.ok(G.schoolLead(s,h,'desk'));
  const at=s.week+13;
  for(let i=0;i<3;i++){s.week++;G.crewWeek(s);}
  const saved=G.migrate(copy(s)), hotel=G.mine(saved).find(x=>x.id===h.id);
  assert.equal(G.leadOf(hotel,'desk').schoolAt,at);
  assert.equal(G.schoolReady(saved,hotel,'desk'),false);
  saved.week=at;assert.ok(G.schoolReady(saved,hotel,'desk'));
  hotel.am=[];assert.equal(G.autoSchool(saved,hotel,'chef'),false);
  hotel.work={k:'upgrade',w:3};assert.equal(G.autoSchool(saved,hotel,'desk'),false);
});

test('manager training has its own reconciling weekly cash row (#561)', () => {
  const {s,h}=firmOf(); fill(s,h,4);
  h.gm={...G.gmPerson(s),k:7,mood:90}; G.setLeads(s,true);
  for(const p of G.leads(h)) p.schoolAt=s.week+100;
  const p=G.leadOf(h,'house'); p.schoolAt=0;
  h.rooms=500; h.t=3; h.last=100000;
  while((s.week+1+h.id)%13) s.week++;
  assert.ok(G.autoSchool(s,h,'house'));
  G.step(s); const f=s.led.cashFlow;
  assert.ok(f.training<0); assert.equal(f.training,-s.led.training);
  assert.equal(f.end,f.start+Math.round(s.led.net)+f.notes+f.executives+f.training+f.fines+f.credit+f.rewards+f.other);
});
