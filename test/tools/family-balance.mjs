// node test/tools/family-balance.mjs [games]   What each keepsake (#216) does for a simulated player, against no keepsake. The seeds are the same in every row.
import { game as G } from '../load.mjs';
import { ready } from './ready.mjs';
import { bots } from './bots.mjs';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { cpus } from 'node:os';

const N = +process.argv[2] || 60, YEARS = 5, KINDS = ['none', 'name', 'hotel', 'boss', 'money', 'people', 'build'];
const PLAYERS = [['person', 'normal'], ['person', 'hard'], ['steady', 'normal']];

const old = ready({ seed: 12, hotels: 8, week: 640, cash: 6e7, rep: 78 });
G.hireGm(old, G.mine(old)[0], 0);
G.famBoss(old).k = 9;
const gift = k => {
  const g = G.passOn(old, { n: 'Heir', p: 1, k: G.HABIT[k] ? 'trait' : k });
  if (G.HABIT[k]) g.fam.x = k;
  return g;
};

// answers events the way run() in bots.mjs does
const answer = s => {
  const v = G.evView(s), first = G.rnd(s) < .6 || v.t === 'An offer for everything';
  G.resolve(s, Math.min(v.c.length - 1, first ? 0 : 1));
};

function play({ bot, level, seed, k }) {
  const s = G.newGame(seed, level, 'starlite', 2, 'story');
  if (k !== 'none') G.heirStart(s, gift(k));
  let win = 0, four = 0;
  for (let w = 0; w < YEARS * 52; w++) {
    bots[bot](s);
    G.step(s);
    s.report = null;
    if (s.ev) answer(s);
    if (w === 207) four = G.stake(s);
    if (s.over === 'win') win = s.week;
    if (s.over === 'win' || s.over === 'time') s.over = null;
    if (s.over) break;
  }
  return { win, bust: s.over === 'bust', four };
}

if (!isMainThread) parentPort.postMessage(workerData.map(j => ({ ...j, ...play(j) })));
else {
  const jobs = [];
  for (const [bot, level] of PLAYERS) for (const k of KINDS) for (let i = 0; i < N; i++) jobs.push({ bot, level, k, seed: 100 + i * 7 });
  const n = Math.max(1, cpus().length - 1);
  const part = i => new Promise((yes, no) => {
    const w = new Worker(new URL(import.meta.url), { workerData: jobs.filter((_, j) => j % n === i) });
    w.on('message', yes);
    w.on('error', no);
  });
  const out = (await Promise.all(Array.from({ length: n }, (_, i) => part(i)))).flat();
  const med = a => a.sort((x, y) => x - y)[a.length >> 1] || 0;
  for (const [bot, level] of PLAYERS) {
    console.log(`\n${bot}, ${level}, story`);
    for (const k of KINDS) {
      const r = out.filter(o => o.k === k && o.bot === bot && o.level === level);
      const pc = f => `${Math.round(r.filter(f).length / r.length * 100)}%`;
      console.log(k.padEnd(7), 'win', pc(o => o.win).padStart(4), ' week', med(r.filter(o => o.win).map(o => o.win)), ' bust', pc(o => o.bust).padStart(4), ` worth $${(med(r.map(o => o.four)) / 1e6).toFixed(1)}M`);
    }
  }
}
