import test from 'node:test';
import assert from 'node:assert/strict';
import { game } from './load.mjs';

const {
  newGame, step, migrate, mine, CITY, D, REG_CAST, REG_DRAW, REG_MAX,
  regById, regBudget, regCompCost, regHappy, regsStart, regsWeek,
  compRegular, acceptRegPerk, regPull, regRep, regsView,
} = game;

const runWeeks = (s, n) => {
  for (let i = 0; i < n; i++) {
    s.ev = null;
    step(s);
  }
};

test('cast has 12 unique plain-ASCII characters with valid cities and perks', () => {
  assert.equal(REG_CAST.length, 12);
  const ids = new Set();
  for (const c of REG_CAST) {
    assert.ok(!ids.has(c.id), `duplicate id ${c.id}`);
    ids.add(c.id);
    assert.ok(c.city >= 0 && c.city < CITY.length, `bad city for ${c.id}`);
    assert.ok(c.bud > 0);
    assert.ok(c.perk && ['pull', 'rep', 'cash'].includes(c.perk.k));
    assert.ok(/^[\x20-\x7e]+$/.test(c.n + c.job + c.line + c.perk.d), `non-ASCII in ${c.id}`);
  }
});

test('same seed produces the exact same cast and visits; different seeds vary', () => {
  const a = newGame(4242, 'normal', 'starlite');
  const b = newGame(4242, 'normal', 'starlite');
  const c = newGame(9999, 'normal', 'starlite');
  regsStart(a); regsStart(b); regsStart(c);
  assert.deepEqual(a.regs, b.regs);
  assert.equal(a.regs.pool.length, REG_DRAW);
  assert.notDeepEqual(a.regs.pool, c.regs.pool);

  runWeeks(a, 60);
  runWeeks(b, 60);
  assert.deepEqual(a.regs, b.regs);
});

test('every character in the cast can be won and lost', () => {
  for (const c of REG_CAST) {
    // Winning path
    const sWin = newGame(101, 'normal', 'starlite');
    regsStart(sWin);
    const h = mine(sWin)[0];
    sWin.regs.pool = [];
    sWin.regs.met = [{ id: c.id, l: REG_MAX - 1, st: 'here', at: sWin.week, visits: 4, comp: 0, rival: null, last: '' }];
    // Satisfy their want and budget by granting comp + making sure hotel is open
    h.work = null;
    compRegular(sWin, c.id);
    regsWeek(sWin);
    assert.equal(sWin.regs.met[0].st, 'won', `${c.id} should be won`);
    assert.equal(sWin.regs.met[0].l, REG_MAX);

    // Losing path
    const sLose = newGame(101, 'normal', 'starlite');
    regsStart(sLose);
    const h2 = mine(sLose)[0];
    h2.rate = regBudget(c, h2) + 50;
    sLose.regs.pool = [];
    sLose.regs.met = [{ id: c.id, l: 1, st: 'here', at: sLose.week, visits: 1, comp: 0, rival: null, last: '' }];
    regsWeek(sLose);
    assert.equal(sLose.regs.met[0].st, 'here'); assert.equal(sLose.regs.met[0].retry, 1);
    sLose.week = sLose.regs.met[0].at; regsWeek(sLose);
    assert.equal(sLose.regs.met[0].st, 'lost', `${c.id} should be lost`);
    assert.equal(sLose.regs.met[0].l, 0);
    assert.ok(sLose.regs.met[0].rival, `${c.id} should pick a rival`);
  }
});

test('disappointing or losing a regular never hurts hotel stats or cash', () => {
  const s = newGame(777, 'normal', 'starlite');
  regsStart(s);
  const h = mine(s)[0];
  h.rate = 999; // guaranteed over budget for every regular
  const c = REG_CAST[0];
  s.regs.pool = [];
  s.regs.met = [{ id: c.id, l: 1, st: 'here', at: s.week, visits: 1, comp: 0, rival: null, last: '' }];
  const before = { rep: h.rep, cond: h.cond, cash: s.co.you.cash, val: h.val, rate: h.rate };
  regsWeek(s);
  assert.equal(s.regs.met[0].st, 'here'); s.week=s.regs.met[0].at; regsWeek(s);
  assert.equal(s.regs.met[0].st, 'lost');
  assert.equal(h.rep, before.rep);
  assert.equal(h.cond, before.cond);
  assert.equal(s.co.you.cash, before.cash);
  assert.equal(h.val, before.val);
  assert.equal(h.rate, before.rate);
});

test('old saves without regs and corrupted regs hydrate safely', () => {
  const s = newGame(55, 'normal', 'starlite');
  delete s.regs;
  const loaded = migrate(JSON.parse(JSON.stringify(s)));
  assert.ok(loaded.regs && Array.isArray(loaded.regs.pool) && loaded.regs.pool.length === REG_DRAW);

  loaded.regs = { seed: 'bad', pool: ['not-real', 'clara'], met: [{ id: 'ghost' }, { id: 'clara', l: 99, st: 'weird', at: -5 }], next: 'no' };
  regsStart(loaded);
  assert.deepEqual(loaded.regs.pool, ['clara']);
  assert.equal(loaded.regs.met.length, 1);
  assert.equal(loaded.regs.met[0].id, 'clara');
  assert.equal(loaded.regs.met[0].l, REG_MAX);
  assert.equal(loaded.regs.met[0].st, 'here');
});

test('compRegular enforces cash and status rules and grants a one-visit boost', () => {
  const s = newGame(303, 'normal', 'starlite');
  regsStart(s);
  const h = mine(s)[0];
  const c = regById('clara');
  s.regs.pool = [];
  s.regs.met = [{ id: 'clara', l: 1, st: 'here', at: s.week + 2, visits: 1, comp: 0, rival: null, last: '' }];
  const cost = regCompCost(c, h);
  s.co.you.cash = cost - 1;
  assert.equal(compRegular(s, 'clara'), false);
  s.co.you.cash = cost + 500;
  assert.equal(compRegular(s, 'clara'), true);
  assert.equal(s.co.you.cash, 500);
  assert.equal(compRegular(s, 'clara'), false); // cannot comp twice
  assert.equal(s.regs.met[0].comp, 1);
});

test('won regulars grant their small lasting perks once accepted or comped; ignored ones do not change the game', () => {
  const s = newGame(808, 'normal', 'starlite');
  regsStart(s);
  const h = mine(s)[0]; // Port Avalon (city 0)
  assert.equal(regPull(s, h), 1);
  assert.equal(regRep(s, h), 0);

  s.regs.pool = [];
  s.regs.met = [
    { id: 'clara', l: 4, st: 'here', at: 100, visits: 4, comp: 0, used: 0, perkOn: 0, rival: null, last: '' },
    { id: 'devon', l: 5, st: 'won', at: 100, visits: 5, comp: 0, used: 0, perkOn: 0, rival: null, last: '' },
    { id: 'tessa', l: 5, st: 'won', at: 100, visits: 5, comp: 0, used: 0, perkOn: 0, rival: null, last: '' },
  ];
  // Won but never interacted with: zero impact on pull, rep, or cash
  assert.equal(regPull(s, h), 1);
  assert.equal(regRep(s, h), 0);
  const cashBefore = s.co.you.cash;
  regsWeek(s);
  assert.equal(s.co.you.cash, cashBefore);

  // Accepting perks turns them on
  assert.equal(acceptRegPerk(s, 'devon'), true);
  assert.equal(acceptRegPerk(s, 'devon'), false); // already active
  assert.equal(acceptRegPerk(s, 'tessa'), true);
  assert.equal(regRep(s, h), 1);
  regsWeek(s);
  assert.equal(s.co.you.cash, cashBefore + 250);

  // Comping before winning auto-activates the perk on winning
  assert.equal(compRegular(s, 'clara'), true);
  s.regs.met[0].at = s.week;
  regsWeek(s);
  assert.equal(s.regs.met[0].st, 'won');
  assert.equal(s.regs.met[0].perkOn, 1);
  assert.equal(regPull(s, h), 1.02);
  const v = regsView(s, h);
  assert.equal(v.won, 3);
  assert.equal(v.active, 0);
});
test('a visit waits while your only hotel is closed, and keeps the upgrade you left', () => {
  const s = newGame(5), h = mine(s)[0]; s.regs.met = [{ id: s.regs.pool[0], l: 1, st: 'here', at: s.week, visits: 1, comp: 1, used: 1, perkOn: 0, rival: null, last: '' }]; s.regs.next = 999;
  h.work = { k: 'upgrade', w: 5, paid: 0, counted: 1 }; regsWeek(s); assert.deepEqual([s.regs.met[0].l, s.regs.met[0].comp, s.regs.met[0].st], [1, 1, 'here']); assert.equal(compRegular(s, s.regs.met[0].id), false);
  h.work = null; regsWeek(s); assert.ok(s.regs.met[0].l > 1); assert.equal(s.regs.met[0].comp, 0);
});
test('regulars replenish beyond the first draw and lost regulars can return after a year (#554)', () => {
  const s = newGame(304, 'normal', 'starlite'); regsStart(s);
  const first8 = [...s.regs.pool];
  s.regs.met = first8.map((id, i) => ({ id, l: 0, st: i < 4 ? 'won' : 'lost', at: 10, visits: 3, comp: 0, used: 0, perkOn: 0, retry: 1, rival: null, last: '' }));
  s.regs.pool = []; s.week = 120; s.regs.next = 120;
  regsWeek(s);
  assert.equal(s.regs.met.length, 9, 'remaining cast should be drawn after initial pool empties');
  const seen = new Set(s.regs.met.map(m => m.id));
  assert.ok([...s.regs.pool].every(id => !seen.has(id)));
  // After all 12 are met, a regular lost 52+ weeks ago comes back
  const rest = [...s.regs.pool];
  s.regs.met.forEach(m => { if (m.st === 'here') m.st = 'won'; });
  s.regs.met.push(...rest.map(id => ({ id, l: 5, st: 'won', at: 120, visits: 5, comp: 0, used: 0, perkOn: 0, retry: 0, rival: null, last: '' })));
  s.regs.pool = []; s.week = 200; s.regs.next = 200;
  regsWeek(s);
  assert.equal(s.regs.met.filter(m => m.st === 'here').length, 1, 'one lost regular should return');
  assert.equal(s.regs.met.filter(m => m.st === 'lost').length, 3);
});

test('auto-accept is opt-in, cash-safe, persisted and reports each free perk once', () => {
  const s = newGame(101, 'normal', 'starlite');
  const c = REG_CAST.find(c => c.perk.k === 'rep');
  s.regs.met = [{ id: c.id, st: 'won', l: REG_MAX, at: 100, visits: 5, perkOn: 0 }];
  s.regs.pool = []; delete s.regs.auto; regsStart(s);
  assert.equal(s.regs.auto, 0);
  game.autoRegPerks(s); assert.equal(s.regs.met[0].perkOn, 0);
  s.co.you.cash = -1; game.toggleRegAuto(s);
  assert.equal(s.regs.met[0].perkOn, 0);
  regsStart(s); assert.equal(s.regs.auto, 1);
  s.co.you.cash = 0; game.autoRegPerks(s);
  assert.equal(s.co.you.cash, 0);
  assert.equal(s.regs.met[0].perkOn, 1);
  game.autoRegPerks(s);
  assert.equal(s.feed.filter(x => x.t.includes('Auto-accepted')).length, 1);
  game.toggleRegAuto(s); assert.equal(s.regs.auto, 0);
});
