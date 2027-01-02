// Passing the company on: retire, name an heir, hand something down, and find the old company still there. Needs Chrome and a running "npm run dev".
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { game as G } from '../load.mjs';
import { ready } from '../tools/ready.mjs';

const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [];
const s = ready({ seed: 12, hotels: 14, week: 640, cash: 41e6, rep: 78 });
s.founder = G.founderOf({ n: 'Alma Reyes', co: 'Harbor Star', p: 4, logo: 'star', c: 'teal', set: 1 });
s.deals = 23; s.awards = 9;
for (const h of G.mine(s).slice(0, 4)) { h.gm = null; G.hireGm(s, h, 0); }
Object.assign(s, { ev: null, report: null, fresh: [], heard: 5 });
const small = ready({ seed: 4, hotels: 2, week: 200, cash: 1e5 });
Object.assign(small, { ev: null, report: null, fresh: [] });

const open = async (opt, saves) => {
  const p = await (await b.newContext({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce', ...opt })).newPage();
  p.setDefaultTimeout(15000);
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(l => { if (localStorage.getItem('roomtogrow1')) return; l.forEach((x, i) => { if (x) localStorage.setItem('roomtogrow' + (i + 1), x); }); }, saves.map(x => x && JSON.stringify(x)));
  await p.goto(process.env.URL || 'http://localhost:8787/');
  await p.click('[data-a=play]');
  return p;
};
const slot = (p, n) => p.evaluate(k => JSON.parse(localStorage.getItem('roomtogrow' + k)), n);
const shot = async (p, n) => { if (process.env.SHOT) await p.screenshot({ path: `${process.env.SHOT}family-${n}.png` }); };
const ends = async p => { await p.click('#menu'); await p.click('#body [data-a=askretire]'); await p.click('dialog [data-a=retire]'); };
const fits = async (p, at) => {
  const wide = await p.evaluate(() => { const d = document.querySelector('dialog[open]') || document.querySelector('#body'); return [d.scrollWidth - d.clientWidth, ...[...d.querySelectorAll('.keeps button, .which, .famwall li')].map(e => Math.round(e.getBoundingClientRect().right - d.getBoundingClientRect().right))]; });
  assert.ok(wide.every(x => x <= 1), `${at}: ${wide}`);
  assert.doesNotMatch(await p.locator('body').innerText(), /undefined|NaN|\[object/, at);
};

// the whole way through, by touch and by keyboard
{
  const p = await open({}, [s]);
  await ends(p);
  await p.click('dialog [data-a=heir]');
  assert.match(await p.inputValue('#hname'), /^\S+ Reyes$/, 'a first name, with your last name');
  assert.equal(await p.evaluate(() => document.activeElement.id), 'dlgt', 'the phone keyboard stays down');
  await p.fill('#hname', 'Theo <b>Reyes');
  await p.click('[data-a=heirface][data-v="1"]');
  assert.equal(await p.evaluate(() => document.activeElement.dataset.v), '1', 'the portrait you picked keeps the keyboard');
  assert.equal(await p.locator('#hscene b').count(), 0, 'typed markup never becomes markup');
  await p.fill('#hname', 'Theo Reyes');
  assert.match(await p.locator('#hscene').innerText().catch(() => '') || await p.locator('#hscene svg').textContent(), /Theo Reyes/);
  assert.equal(await p.locator('[data-a=heirkeep]').count(), 4);
  await p.click('[data-a=heirkeep][data-v=hotel]');
  await fits(p, 'picking a hotel');
  const second = G.famHotels(s)[1];
  await p.selectOption('#heirhotel', String(second.id));
  await shot(p, 'hotel');
  assert.ok((await p.locator('[data-a=heirkeep][data-v=hotel]').innerText()).includes(second.name));
  // back out, twice, and nothing has moved
  await p.click('dialog [data-a=retire]');
  await p.click('dialog [data-a=heir]');
  await p.click('dialog [data-a=heirgo]');
  await p.click('dialog [data-a=heir]');
  await p.click('[data-a=heirkeep][data-v=hotel]');
  await p.selectOption('#heirhotel', String(second.id));
  await p.click('dialog [data-a=heirgo]');
  assert.match(await p.locator('dialog[open]').innerText(), /Theo takes over[\s\S]*Harbor Star stays in slot 1[\s\S]*slot 2/);
  await p.click('dialog [data-a=mode][data-v=story]');
  await p.click('dialog [data-a=reset][data-v=normal]');
  await p.locator('#fco').waitFor(); // without the family name, they put up a sign of their own
  await p.click('[data-a=fdok]');
  const heir = await slot(p, 2), old = await slot(p, 1);
  assert.equal(heir.week, 1);
  assert.equal(heir.hotels.find(h => h.o === 'you').name, second.name);
  assert.equal(heir.fam.a[0].n, 'Alma Reyes');
  assert.equal(old.week, 640);
  assert.equal(old.heir, 'Theo Reyes');
  assert.ok(!old.retired, 'the old company can still be played');
  assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('roomtogrow-hall')).length), 1, 'the guest book is signed once');
  // a new game after that never lands on the old company, and it opens where it was
  await p.click('#menu');
  assert.match(await p.locator('#body').innerText(), /Passed on to Theo Reyes/);
  await p.click('#body [data-a=slot][data-v="1"]');
  assert.match(await p.locator('#stats').innerText(), /Week 640/);
  await p.click('#next');
  await p.waitForFunction(() => JSON.parse(localStorage.getItem('roomtogrow1')).week === 641);
  assert.equal((await slot(p, 2)).week, 1);
  await p.close();
}

// with every slot full you choose what goes, and the old company is not on the list
{
  const p = await open({}, [s, small, small]);
  await ends(p);
  await p.click('dialog [data-a=heir]');
  await p.click('dialog [data-a=heirgo]');
  await p.click('dialog [data-a=mode][data-v=story]');
  await p.click('dialog [data-a=reset][data-v=normal]');
  await p.locator('dialog h2').filter({ hasText: 'Which game goes' }).waitFor();
  assert.deepEqual(await p.locator('dialog [data-a=into]').evaluateAll(l => l.map(e => e.dataset.v)), ['2', '3']);
  await p.click('dialog [data-a=into][data-v="3"]');
  assert.equal(await p.locator('dialog[open]').count(), 0, 'the family name is on the sign already');
  assert.deepEqual([(await slot(p, 1)).week, (await slot(p, 2)).week, (await slot(p, 3)).week], [640, 200, 1]);
  assert.equal((await slot(p, 3)).founder.co, 'Harbor Star');
  await p.close();
}

// leaving the retirement card keeps the heir option in Saved games, and a new game never lands on the finished company (#391)
const sign = async p => { await p.click('dialog [data-a=fdok]'); }; // a new game asks for its sign before how you want to play (#863)
const start = async p => { await p.click('dialog [data-a=mode][data-v=story]'); await p.click('dialog [data-a=reset][data-v=normal]'); };
{
  const p = await open({}, [s]), pass = '#body [data-a=passon][data-v="1"]';
  await ends(p);
  assert.match(await p.locator('dialog[open]').innerText(), /pass it on later, from Saved games/);
  await p.click('dialog [data-a=title]');
  await p.reload();
  await p.click('#title [data-v=saves]');
  assert.match(await p.locator('#body').innerText(), /Finished at week 640/);
  await fits(p, 'a finished company in Saved games');
  // changing your mind, by button and by Escape, leaves everything as it was
  await p.click(pass);
  await p.click('dialog [data-a=x]');
  await p.click(pass);
  await p.keyboard.press('Escape');
  await p.locator(pass).waitFor();
  assert.deepEqual([(await slot(p, 1)).retired, (await slot(p, 1)).heir, await slot(p, 2)], [1, undefined, null]);
  await p.click('#x');
  await p.click('#title [data-a=new]');
  await sign(p);
  assert.match(await p.locator('dialog[open]').innerText(), /finished company stays in slot 1\. This one goes in slot 2/);
  await start(p);
  assert.deepEqual([(await slot(p, 1)).week, (await slot(p, 1)).retired, (await slot(p, 2)).week, await slot(p, 3)], [640, 1, 1, null]);
  // from inside the new game: not yet brings you back to it, and handing over goes in the last empty slot
  await p.click('#menu');
  await fits(p, 'Saved games while playing on');
  await p.click(pass);
  await p.click('dialog [data-a=x]');
  assert.match(await p.locator('#body .slot').nth(1).innerText(), /Slot 2, playing now/);
  await p.click(pass);
  await p.click('dialog [data-a=heirgo]');
  assert.match(await p.locator('dialog[open]').innerText(), /Harbor Star stays in slot 1[\s\S]*slot 3/);
  await start(p);
  const old = await slot(p, 1);
  assert.deepEqual([old.week, !!old.heir, old.retired, (await slot(p, 2)).week, (await slot(p, 3)).week], [640, true, undefined, 1, 1]);
  assert.equal((await slot(p, 3)).fam.a[0].n, 'Alma Reyes');
  await p.close();
}
// Cancel passing on a retired company in another slot (#415).
// The initial title draw saves a provisional new game; remove that save to
// reproduce an empty origin (e.g. it was deleted in another tab).
for (const empty of [true, false]) for (const escape of [false, true]) {
  const context = await b.newContext({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce', colorScheme: escape ? 'dark' : 'light' });
  const p = await context.newPage();
  p.setDefaultTimeout(15000);
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(({ origin, retired }) => {
    if (localStorage.getItem('roomtogrow2')) return;
   
    localStorage.setItem('roomtogrow-slot', '1');
    if (origin) localStorage.setItem('roomtogrow1', origin);
    localStorage.setItem('roomtogrow2', retired);
  }, { origin: empty ? null : JSON.stringify(small), retired: JSON.stringify({ ...s, retired: 1 }) });
  await p.goto(process.env.URL || 'http://localhost:8787/');
  if (!empty) await p.click('#title [data-a=play]');
  await p.click(empty ? '#title [data-v=saves]' : '#menu');
  if (empty) await p.evaluate(() => localStorage.removeItem('roomtogrow1'));
  const pass = '#body [data-a=passon][data-v="2"]', before = await slot(p, 2);
  await p.click(pass);
  await p.locator('dialog[open] #dlgt').filter({ hasText: 'Who gets the keys?' }).waitFor();
  if (escape) await p.keyboard.press('Escape'); else await p.click('dialog [data-a=x]');
  await p.locator('dialog[open]').waitFor({ state: 'hidden' });
  if (empty) {
    assert.equal(await p.locator('#app.open').count(), 0, 'empty origin returns to the title, not the retired menu');
    await p.locator('#title [data-v=saves]').waitFor({ state: 'visible' });
    assert.equal(await slot(p, 1), null, 'no game was created in the empty origin');
    await p.click('#title [data-v=saves]');
  } else {
    assert.equal(await p.locator('#app.open:not(.intro)').count(), 1);
    assert.match(await p.locator('#body .slot').first().innerText(), /Slot 1, playing now/);
    assert.equal((await slot(p, 1)).week, small.week);
  }
  await p.locator(pass).waitFor({ state: 'visible' });
  const after = await slot(p, 2);
  assert.deepEqual([after.week, after.retired, after.heir, after.co.you.cash], [before.week, 1, before.heir, before.co.you.cash]);
  assert.equal(await slot(p, 3), null);
  await context.close();
}

// with every slot full it asks, and says which one is finished
{
  const p = await open({}, [small, { ...s, retired: 1 }, small]);
  await p.click('#menu');
  await p.click('#body [data-a=new]');
  await sign(p);
  assert.match(await p.locator('dialog[open]').innerText(), /All three slots are full/);
  await start(p);
  assert.match(await p.locator('dialog[open]').innerText(), /Which game goes[\s\S]*Slot 2, finished at week 640/);
  await p.click('dialog [data-a=x]');
  assert.deepEqual([(await slot(p, 1)).week, (await slot(p, 2)).week, (await slot(p, 3)).week], [200, 640, 200]);
  // a save code says which company it would replace
  await p.evaluate(() => { navigator.clipboard.writeText = async () => { throw new Error('no clipboard'); }; }); // so the code always lands in the box, whatever the browser allows
  await p.click('#body [data-a=savecode]');
  await p.waitForFunction(() => document.querySelector('#code').value.length > 99);
  await p.click('#body [data-a=loadcode]');
  assert.match(await p.locator('dialog[open]').innerText(), /replaces the finished company in slot 2/);
  await p.click('dialog [data-a=x]');
  await p.close();
}

// a small company has no heir. It keeps its slot all the same
{
  const p = await open({}, [small]);
  await ends(p);
  assert.equal(await p.locator('dialog [data-a=heir]').count(), 0);
  assert.doesNotMatch(await p.locator('dialog[open]').innerText(), /Saved games/);
  await p.click('dialog [data-a=title]');
  await p.click('#title [data-a=new]');
  await sign(p);
  await start(p);
  assert.deepEqual([(await slot(p, 1)).week, (await slot(p, 2)).week], [200, 1]);
  await p.click('#menu');
  assert.equal(await p.locator('#body [data-a=passon]').count(), 0);
  // and nobody can go back into it from another slot (#413)
  assert.match(await p.locator('#body .slot').first().innerText(), /Finished at week 200/);
  assert.equal(await p.locator('#body [data-a=slot]').count(), 0);
  assert.equal(await p.locator('#body [data-a=wipe][data-v="1"]').count(), 1);
  await fits(p, 'a small finished company in another slot');
  await shot(p, 'finished');
  await p.close();
}
// the same goes for a company that was sold or lost. One still running keeps its button
{
  const p = await open({}, [small, { ...small, over: 'sold', sold: 5e6 }, { ...small, over: 'fired' }]);
  await p.click('#menu');
  assert.equal(await p.locator('#body [data-a=slot]').count(), 0);
  await p.click('#body [data-a=wipe][data-v="3"]');
  await p.click('dialog [data-a=wipeyes]');
  await p.click('#body [data-a=newin][data-v="3"]');
  await sign(p);
  await start(p);
  await p.click('#menu');
  assert.deepEqual(await p.locator('#body [data-a=slot]').evaluateAll(l => l.map(e => e.dataset.v)), ['1']);
  await p.close();
}
// losing the company is still the end of it after going back to the title
{
  const broke = ready({ seed: 4, hotels: 2, week: 200, cash: -5e6 });
  Object.assign(broke, { ev: null, report: null, fresh: [], late: 5 });
  const p = await open({}, [broke]);
  await p.click('#next');
  await p.click('dialog [data-a=title]');
  assert.doesNotMatch(await p.locator('#title').innerText(), /Continue/); assert.match(await p.locator('#title').innerText(), /You lost it in week 201[\s\S]*See how it ended/); // #790
  assert.equal((await slot(p, 1)).over, 'bust');
  await p.click('#title [data-v=saves]');
  assert.match(await p.locator('#body .slot').first().innerText(), /Finished at week/);
  assert.equal(await p.locator('#body .slot').first().locator('[data-a=play]').count(), 0);
  await p.close();
}
// a company the bank took has nothing to keep, so trying again uses its slot and says so
{
  const p = await (await b.newContext({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce' })).newPage();
  p.setDefaultTimeout(15000);
  p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(x => { if (!localStorage.getItem('roomtogrow1')) localStorage.setItem('roomtogrow1', x); }, JSON.stringify({ ...small, over: 'bust' }));
  await p.goto(process.env.URL || 'http://localhost:8787/');
  await p.click('#title [data-a=new]');
  await sign(p);
  assert.match(await p.locator('dialog[open]').innerText(), /takes the place of the company you lost, in slot 1/);
  await start(p);
  assert.deepEqual([(await slot(p, 1)).week, await slot(p, 2)], [1, null]);
  await p.close();
}

// what it looks like, and the family wall
const later = ready({ seed: 6, hotels: 6, week: 300, cash: 9e6 });
later.founder = G.founderOf({ n: 'Theo Reyes', co: 'Harbor Star', p: 1, logo: 'star', c: 'teal', set: 1 });
later.fam = { gen: 9, k: 'name', a: [['Alma Reyes', 'Harbor Star', 4, 'teal', 13, 793e5], ['Maximiliana Featherstone', 'The Extraordinary Inn', 2, 'copper', 21, 3e8], ['', 'Bluebird', 6, 'moss', 1, 51e6], ['Ruben Reyes', '', 3, 'navy', 40, 12e8], ['Mei Reyes', 'Harbor Star', 0, 'red', 9, 6e7], ['Felix Reyes', 'Harbor Star', 7, 'plum', 15, 9e7]].map(([n, co, p, c, y, w]) => ({ n, co, p, logo: 'star', c, y, w, h: 9 })) };
Object.assign(later.hq, { lv: 3, w: 0, how: 'own', next: null, since: 201, dept: { hr: 2 }, floors: [] });
Object.assign(later, { ev: null, report: null, fresh: [] });
const look = async (n, width, height, colorScheme) => {
  const opt = { viewport: { width, height }, colorScheme, deviceScaleFactor: process.env.SHOT ? 2 : 1 };
  const p = await open(opt, [s]);
  await ends(p);
  await shot(p, `${n}-1`);
  await p.click('dialog [data-a=heir]');
  await fits(p, n);
  await shot(p, `${n}-2`);
  await p.locator('[data-a=heirgo]').scrollIntoViewIfNeeded();
  await shot(p, `${n}-3`);
  await p.close();
  const q = await open(opt, [later]);
  await q.click('#goto');
  await q.click('#body .tile[data-k=office]');
  await q.click('#subs [data-v=hq]');
  await q.click('[data-a=hqin][data-v=mus]');
  assert.equal(await q.locator('.famwall li').count(), 7);
  assert.match(await q.locator('#body').innerText(), /2 portraits are in storage/);
  await fits(q, `${n} wall`);
  // A redraw can replace the portraits between Playwright's lookup and scroll.
  // Resolve and scroll the live wall in the same browser task instead.
  await q.waitForFunction(() => {
    const wall = document.querySelector('.famwall');
    if (!wall || !wall.isConnected) return false;
    wall.scrollIntoView({ block: 'start', behavior: 'instant' });
    const box = wall.getBoundingClientRect();
    return box.top < innerHeight && box.bottom > 0;
  });
  await shot(q, `${n}-wall`);
  await q.close();
};
await look('narrow', 360, 740, 'light');
await look('sideways', 740, 360, 'dark');
if (process.env.SHOT) for (const c of ['light', 'dark']) { await look(`phone-${c}`, 390, 844, c); await look(`ipad-${c}`, 820, 1180, c); }

// an owner who gave no name is only the founder in the first generation
{
  const t = structuredClone(later), was = s.founder; t.founder = G.founderOf({ n: '', co: '', p: 2, set: 1 });
  t.fam = { gen: 3, k: 'name', a: [{ ...was, n: '', co: '', y: 9, w: 4e7, h: 5 }, { ...was, n: '', co: '', y: 6, w: 6e7, h: 7 }] };
  const p = await open({}, [t]); await p.click('#goto'); await p.click('#body .tile[data-k=office]'); await p.click('#subs [data-v=hq]'); await p.click('#body [data-a=hqin][data-v=mus]');
  assert.deepEqual(await p.locator('.famwall b').allInnerTexts(), ['The founder', 'An heir', 'You']); await p.close();
}

await b.close();
assert.deepEqual(errs, []);
console.log('The keys change hands, and the old company is still there.');
