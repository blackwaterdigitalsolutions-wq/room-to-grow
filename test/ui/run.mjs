// Runs the browser tests. "npm run test:ui" runs them all. "npm run test:ui -- screens1" runs one share, so GitHub can use several machines at once.
// Any new .mjs file in this folder is picked up by itself.
import { spawnSync } from 'node:child_process'; import { readdirSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
const dir = fileURLToPath(new URL('./', import.meta.url)), share = process.argv[2] || 'all';
const SECONDS = { inside: 100, building: 30, fuzz: 42, looks: 40, still: 40, sections: 24, layout: 13, focus: 9 }; // the slow ones, so the two screen shares take about as long
const screens = [[], []], sum = [0, 0], rest = readdirSync(dir).filter(f => f.endsWith('.mjs') && !['run.mjs', 'street.mjs'].includes(f)).map(f => f.slice(0, -4)).sort((a, b) => (SECONDS[b] || 4) - (SECONDS[a] || 4) || a.localeCompare(b));
for (const f of rest) { const i = sum[0] <= sum[1] ? 0 : 1; screens[i].push([f, '']); sum[i] += SECONDS[f] || 4; }
const SHARES = { all: [...screens[0], ...screens[1], ['street', '']], screens1: screens[0], screens2: screens[1], cities1: [['street', 'phone1']], cities2: [['street', 'phone2']], cities3: [['street', 'wide']] };
if (!SHARES[share]) { console.error(`No share called ${share}. Pick one of: ${Object.keys(SHARES).join(', ')}`); process.exit(1); }
const bad = []; for (const [f, part] of SHARES[share]) { const t = Date.now(), r = spawnSync(process.execPath, [dir + f + '.mjs'], { stdio: 'inherit', env: { ...process.env, PART: part } }); console.log(`${r.status === 0 ? 'ok' : 'FAILED'} ${f}${part && ' ' + part} ${Math.round((Date.now() - t) / 1000)}s`); if (r.status !== 0) bad.push(f); }
if (bad.length) { console.error('Failed: ' + bad.join(', ')); process.exit(1); }
