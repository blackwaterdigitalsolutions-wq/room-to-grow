// Room to Grow: the first weeks, one line at a time in the ticker over the buttons (#864). It teaches what you can do here, never what is best:
// play a week, read what it did, change one thing, and see what that did. Nothing stops the game, any step can be done another way, and Skip ends it for good.
// It shows once on a device, in the first game a new player starts. rtg-guide holds the step, the week that step began, and how the hotel was run then. 'done' once it is over.
TABS.guide = U => {
  const KEY = 'rtg-guide', LASTS = 6, { btn } = U; let g = null, ended = false;
  try { const t = localStorage.getItem(KEY); ended = t === 'done'; g = !ended && t ? JSON.parse(t) : null; } catch (e) { }
  const keep = () => { try { localStorage.setItem(KEY, ended ? 'done' : JSON.stringify(g)); } catch (e) { } }, end = () => { g = null; ended = true; keep(); };
  // anything a player can change about how a hotel runs: the rate, who sets it, the staff, the ads, the building
  const how = () => mine(U.S).map(h => [h.id, h.rate, !!h.mgr, h.staff, h.surge, h.am, h.deco, h.paint, h.promo, h.work && h.work.k]).concat([U.S.team, U.S.promo && U.S.promo.on].map(x => JSON.stringify(x)));
  const mark = () => JSON.stringify(how()), reading = () => { const d = document.getElementById('dlg'), t = document.getElementById('dlgt'); return d.open && !!t && /^Week \d+ report$/.test(t.textContent); };
  const over = () => U.S.week > g.w, go = (t, d) => ({ k: 'go', t, d, ok: over }), read = (t, d) => ({ k: 'read', t, d, b: 'Open it', a: 'weekdetail', ok: reading });
  const STEP = [
    go('Play a week', 'Your hotel opens its doors. Press Next week to see seven days go by.'),
    read('Read what it did', 'Last week, in the bar at the top, is what you made or lost. Press it for the whole report.'),
    { k: 'change', t: 'Change one thing', d: 'The room rate, the staff or what you spend. Any of them, either way.', b: 'Your hotel', a: 'guidehotel', ok: () => mark() !== g.how },
    go('Play another week', 'Your change is in place. Press Next week to see what it does.'),
    read('See what came of it', 'The report shows what the week was expected to make, next to what it made.'),
    { k: 'end', t: 'Play, read, change', d: 'That is every week here. Your goal shows on this line from now on.', b: 'Got it', a: 'guideoff', ok: () => over() },
  ];
  // whoever plays on without it is not held back: a step that has been done is passed, and after a few weeks the whole thing goes
  const sync = () => {
    if (U.challenge || ended) return; if (!g) { if (U.S.week !== 1 || U.S.founder.set !== 1 || !U.fresh()) return; g = { at: 0, w: 1, how: mark() }; keep(); }
    if (U.S.week < g.w || U.S.week > LASTS) return end();
    while (STEP[g.at] && STEP[g.at].ok()) { g = { ...g, at: g.at + 1, w: U.S.week, how: mark() }; keep(); } if (!STEP[g.at]) end();
  };
  return {
    on: () => { sync(); return !!g && !ended && !U.challenge; },
    draw: () => {
      const e = U.$('guide'), x = g && !ended && !U.challenge ? STEP[g.at] : null; document.getElementById('app').dataset.guide = x ? x.k : ''; if (!x) { e.innerHTML = ''; return; }
      const html = `<p><b>${x.t}</b><span>${x.d}</span></p><div>${x.b ? btn(x.b, x.a) : ''}${x.k === 'end' ? '' : btn('Skip', 'guideoff', '', false, 'skip')}</div>`; if (e.dataset.now !== html) { e.innerHTML = html; e.dataset.now = html; }
    },
    act: { guidehotel: () => { const h = mine(U.S)[0]; if (h) U.go_('sel', h.id); }, guideoff: () => end() },
  };
};
