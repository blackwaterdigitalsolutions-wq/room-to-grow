// Runs the browser tests. "npm run test:ui" runs them all. "npm run test:ui -- 1" runs one share of ten, so GitHub can use several machines at once.
// Any new .mjs file in this folder is picked up by itself.
import { spawnSync } from 'node:child_process'; import { readdirSync } from 'node:fs'; import { fileURLToPath } from 'node:url'; import { redrawn } from '../tools/redrawn.mjs';
const dir = fileURLToPath(new URL('./', import.meta.url)), share = process.argv[2] || 'all';
// How long each slow test takes on GitHub, in seconds (the middle of seven runs, Dec 26, 2026). The rest take about 4. When one share falls behind, copy new times from the "ok inside 112s" lines of its log
const SECONDS = { usable: 50, 'street wide': 158, 'street phone1': 151, 'street phone2': 134, inside: 112, building: 30, still: 103, looks: 72, fuzz: 47, sections: 29, postcard: 25, testflight: 45, title: 20, loss: 20, layout: 20, 'taps millbrook': 60, millbrook: 60, rentlots: 75, 'site-weeks': 60, taps: 35, rest: 13, raid: 8, focus: 8, look: 8, modes: 8, promo: 7, aca: 6, press: 6, rooms: 6, std: 6, yours: 6, extras: 6, homes: 6 }, cost = t => SECONDS[t.join(' ').trim()] || SECONDS[t[0]] || 4;
const files = readdirSync(dir).filter(f => f.endsWith('.mjs') && f !== 'run.mjs').map(f => [f.slice(0, -4), '']), parts = files.flatMap(t => t[0] === 'street' ? [['street', 'phone1'], ['street', 'phone2'], ['street', 'wide']] : t[0] === 'taps' ? redrawn.filter(c => c[1]).map(c => ['taps', c[0]]) : [t]);
// longest first, each to the share with the least to do, so all ten finish at about the same time. Inside a share the quick ones run first, to find a break sooner
const ten = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(() => ({ sum: 0, tests: [] })); for (const t of parts.sort((a, b) => cost(b) - cost(a) || a.join().localeCompare(b.join()))) { const s = ten.reduce((a, b) => b.sum < a.sum ? b : a); s.tests.unshift(t); s.sum += cost(t); }
const SHARES = { all: files.flatMap(t => t[0] === 'taps' ? parts.filter(p => p[0] === 'taps') : [t]), ...Object.fromEntries(ten.map((s, i) => [i + 1, s.tests])) };
if (!SHARES[share]) { console.error(`No share called ${share}. Pick one of: ${Object.keys(SHARES).join(', ')}`); process.exit(1); }
// STOP_EARLY ends the share at its first failure. GitHub sets it on pull requests
const bad = []; for (const [f, part] of SHARES[share]) { const t = Date.now(), r = spawnSync(process.execPath, [dir + f + '.mjs'], { stdio: 'inherit', env: { ...process.env, PART: part } }); console.log(`${r.status === 0 ? 'ok' : 'FAILED'} ${f}${part && ' ' + part} ${Math.round((Date.now() - t) / 1000)}s`); if (r.status !== 0) { bad.push(f); if (process.env.STOP_EARLY) break; } }
if (bad.length) { console.error('Failed: ' + bad.join(', ')); process.exit(1); }
