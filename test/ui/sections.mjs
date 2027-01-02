// Opens every section of a long-running game on a phone and a desktop. Fails on page errors, sideways scrolling, bad text or small buttons.
import { chromium } from 'playwright-core'; import { run } from '../tools/bots.mjs'; import { game as G } from '../load.mjs';
const URL_ = process.env.URL || 'http://localhost:8787/', b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [];
let s; for (let i = 1; i < 40; i++) { s = run('full', i * 7919 + 3, 'normal', 'starlite', 150, null, 4).s; if (!s.over && G.mine(s).length > 2) break; }
Object.assign(s, { ev: null, report: null, over: null }); s.me.cash = 34e5; s.co.you.cash = -123456789; for (const k of ['house', 'conv', 'jet', 'team']) s.me.things[k] = { w: 100 }; G.trade(s, 'TOWN', 4e5);
s.me.art = [{ k: 'vase', n: 'Tide Vase', seed: 5, val: 4e4, paid: 5e4, w: 9 }]; s.auc = { k: 'paint', n: 'Three Umbrellas', seed: 4242, val: 21e4, est: 18e4, price: 81000, lead: null, caps: { mer: 15e4, cro: 12e4, gal: 9e4 }, until: s.week + 2, looked: false };
s.vc.offers = [{ id: 9991, n: 'SnoozeNest', d: 'Self-making beds.', ask: 15e4, q: .6, team: 4, idea: 3, until: s.week + 4 }]; const other = s.hotels.find(h => h.o === 'ind' && s.cities.includes(G.cityOf(h)));
s.code = { seed: 5, on: s.week, big: 0, next: s.week + 6, l: { pay: s.week + 4 } }; s.hq.lv = 2; s.hq.w = 0; G.newExecs(s); { const c = s.co.you.cash; s.co.you.cash = 1e8; while (s.hq.pool.length && G.execs(s).length < 3) G.hireExec(s, 0); G.growDept(s, 'hr'); for (let i = 0; i < 6; i++) G.hqWeek(s); s.co.you.cash = c; }
const hid = new Set(), SUBS = { hq: ['hq', 'people', 'money', 'team', 'labs'], bank: ['bank', 'repay', 'credit', 'cover'], public: ['public', 'bonds', 'buyouts'], deals: ['deals', 'lots', 'lets', 'cities', 'firms'], stocks: ['stocks', 'rivals', 'vc'], you: ['you', 'shop', 'rich'], auction: [], club: [], goals: ['goals', 'hall', 'laws', 'gifts'] };
G.setPlan(s, 'mer', { k: 'build', d: 1, i: 2 }); if (!s.co.mar.gone) G.setPlan(s, 'mar', { k: 'woo', h: G.mine(s)[0].id }); for (const h of s.hotels) if (h.d < 3 && h.o === 'ind' && G.share(s, 0) < .52) { h.o = 'you'; h.ask = 0; h.gm = null; } s.law[0] = { warn: 1, calm: 0, till: s.week + 9, n: 1 }; s.fresh = []; s.house.on = 1;
let n = 0; for (const [width, height] of [[360, 740], [1280, 800], [844, 390]]) for (const colorScheme of ['light', 'dark']) {
  const p = await (await b.newContext({ viewport: { width, height }, colorScheme, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(5000); p.on('pageerror', e => errs.push(`${width}: ${e.message}`)); await p.goto(URL_);
  await p.evaluate(x => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); }, JSON.stringify(s)); await p.reload(); await p.click('[data-a=play]');
  const check = async name => {
    n++; const bad = await p.evaluate(() => {
      const out = [], body = document.getElementById('body'), m = document.getElementById('app').innerText.match(/.{0,40}(undefined|NaN|Infinity|\[object).{0,20}/); if (m) out.push('bad text: ' + m[0]);
      if (body.scrollWidth > body.clientWidth + 1) out.push('section scrolls sideways'); if (document.documentElement.scrollWidth > innerWidth) out.push('page scrolls sideways'); if (body.scrollTop) out.push('opened already scrolled'); if (body.innerText.trim().length < 20) out.push('empty section');
      const hud = document.getElementById('hud'); if (hud.scrollWidth > hud.clientWidth) out.push('header does not fit');
      for (const e of document.querySelectorAll('#sheet button,#foot button,#hud button')) { const r = e.getBoundingClientRect(); if (r.width && (r.height < 43.5 || r.width < 43.5)) out.push(`small button ${e.textContent.trim() || e.id} ${Math.round(r.width)}x${Math.round(r.height)}`); if (e.scrollWidth > e.clientWidth + 1) out.push('cut off button ' + e.textContent.trim()); }
      return out;
    }); bad.forEach(x => errs.push(`${width} ${colorScheme} ${name}: ${x}`));
  };
  const nav = async k => { if (await p.locator('#x').isVisible()) await p.click('#x'); await p.click('#goto'); if (k === 'goto') return; if (k !== 'hotel') return p.click(`#body .tile[data-v=${k}]`); if (await p.locator('#body .gorow[data-a=inncity]').count()) return p.click('#body [data-a=tab][data-v=hotel]'); await p.locator('#body .gorow[data-a=sel]').first().click(); await p.click('#body [data-a=list]'); };
  await nav('goto'); await check('go to'); await nav('hotel'); await check('hotel list');
  for (const k in SUBS) { await nav(k); if (!SUBS[k].length) await check(k); for (const g of SUBS[k]) { if (!await p.locator(`#subs [data-v=${g}]`).count()) { hid.add(g); continue; } await p.click(`#subs [data-v=${g}]`); await check(g); if (g === 'hq') for (const f of await p.locator('[data-a=hqin]').evaluateAll(a => a.map(e => e.dataset.v))) { await p.click(`[data-a=hqin][data-v=${f}]`); await check('office ' + f); await p.click('.back'); } } }
  await nav('stocks'); await p.click('#subs [data-v=stocks]'); await p.click('#body [data-a=stk]'); await check('one share');
  await nav('hotel'); await p.click('#body [data-a=sel]'); for (const k of ['run', 'fix', 'crew', 'num']) { await p.click(`#subs [data-v=${k}]`); await check(k); }
  if (await p.locator('#x').isVisible()) await p.click('#x'); await p.evaluate(id => document.querySelector(`#city [data-a=sel][data-v="${id}"]`)?.dispatchEvent(new MouseEvent('click', { bubbles: true })), other.id); await check('another hotel');
  if (await p.locator('#x').isVisible()) await p.click('#x'); await p.click('#menu'); await check('menu'); await p.click('#body [data-v=news]'); await check('news');
  await p.close();
}
await b.close(); if (errs.length) { console.error([...new Set(errs)].join('\n')); process.exit(1); } console.log(`Opened ${n} sections with no problems. Not open yet in this game: ${[...hid].join(", ") || "none"}.`);
