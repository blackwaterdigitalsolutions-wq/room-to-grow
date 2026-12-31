// Room to Grow: the hotel academy. A school at head office where your own people learn the next job up, from housekeeping to the top floor. Rules only, no drawing.
// It sits on top of training (life.js, crew.js) and promotion (riseLead, promote), which work as they always did. People keep doing their job while they study.
// s.aca = { seed, on, list: students, ready: people from the floor who wait for a post, n: how many finished }. A student is { c: course, w: weeks left, of, name, h: hotel, r: post or department }
// p.home is 1 for anyone who came up through the academy: they ask for less, feel at home, and rivals cannot tempt them. p.cert is the job they have finished school for
const ACA = {
  lead: { n: 'Team lead', d: 'Somebody from the floor who is ready for more.', w: 8, c: 3000, get: 'A lead of about two stars, for any post' },
  gm: { n: 'General manager', d: 'A team lead learns to run the whole house.', w: 16, c: 8000, min: 3, get: 'A manager who starts ahead of anyone promoted without it' },
  head: { n: 'Department head', d: 'A manager learns to think about every hotel at once.', w: 20, c: 15e3, min: 4, get: 'A department head of up to five stars' },
  exec: { n: 'Executive', d: 'A department head learns the top job.', w: 26, c: 35e3, min: 2, get: 'An executive for the seat that goes with the department' } };
const ACAOPEN = 4e4, ACARUN = 300, HOMEPAY = .88, HOMEMOOD = 8, FLOORK = 3.5; // what home-grown people ask against anyone else, and how much better they feel
const acaCan = s => dept(s, 'hr') > 0, acaPlaces = s => acaCan(s) ? 1 + dept(s, 'hr') : 0, acaRun = s => s.aca && s.aca.on && acaCan(s) ? ACARUN * priceNow : 0;
function openAca(s) { if (!acaCan(s) || s.aca.on || s.co.you.cash < ACAOPEN * priceNow) return false; s.co.you.cash -= ACAOPEN * priceNow; s.aca.on = 1; say(s, 'The academy opened its doors at head office.', 'good'); return true; }
function shutAca(s) { if (!s.aca.on) return false; s.aca.on = 0; s.aca.list = []; return true; }
// ---------- who can go ----------
const roleExec = r => Object.keys(EXEC).find(k => EXEC[k].r === r);
const acaWho = (s, x) => { const h = x.h && s.hotels.find(h => h.id === x.h && h.o === 'you'), p = x.c === 'lead' ? x : x.c === 'gm' ? h && leadOf(h, x.r) : x.c === 'head' ? h && h.gm : s.team[x.r]; return p && p.name === x.name ? p : null; };
// everybody in the company who could start a course today, best first. A course needs some skill and a quarter in the job, as promotion does
function acaFit(s, c) {
  const m = ACA[c].min, away = p => s.aca.list.some(x => x.name === p.name), ok = p => p && p.k >= m && !p.cert && !away(p), hs = mine(s).filter(h => !(h.work && h.work.k === 'build'));
  const a = c === 'gm' ? hs.flatMap(h => Object.keys(POST).filter(r => ok(leadOf(h, r)) && (leadOf(h, r).weeks || 0) >= TENURE).map(r => ({ p: leadOf(h, r), h, r }))) : c === 'head' ? hs.filter(h => ok(h.gm) && (h.gm.weeks || 0) >= TENURE).map(h => ({ p: h.gm, h })) : c === 'exec' ? Object.keys(ROLE).filter(r => ok(s.team[r])).map(r => ({ p: s.team[r], r })) : [];
  return a.sort((x, y) => y.p.k - x.p.k);
}
const acaWhy = (s, c) => !s.aca.on || !acaCan(s) ? 'shut' : s.aca.list.length >= acaPlaces(s) ? 'full' : s.co.you.cash < ACA[c].c ? 'cash' : '';
// start a course. id and r say who: a post at a hotel, a manager at a hotel, or a department. The lead course takes a new face from the floor
function enroll(s, c, id, r) {
  if (!ACA[c] || acaWhy(s, c)) return false; let x;
  if (c === 'lead') { const d = s.aca, [p] = rename(s, [{ name: FIRST[rnd(d) * FIRST.length | 0] + ' ' + LAST[rnd(d) * LAST.length | 0], face: rnd(d) * 1e6 | 0 }]); x = { c, w: ACA[c].w, name: p.name, face: p.face, of: 'housekeeping' }; }
  else { const f = acaFit(s, c).find(f => (f.h ? f.h.id : 0) === (+id || 0) && (f.r || '') === (r || '')); if (!f) return false; x = { c, w: ACA[c].w, name: f.p.name, ...f.h ? { h: f.h.id } : {}, ...f.r ? { r: f.r } : {} }; }
  s.co.you.cash -= ACA[c].c; s.aca.list.push(x); return true;
}
function acaWeek(s) {
  const a = s.aca; homeWeek(s); if (!a.on || !acaCan(s)) return;
  for (const x of [...a.list]) {
    if (!acaWho(s, x)) { a.list.splice(a.list.indexOf(x), 1); say(s, `${x.name} left the company, and the academy.`); continue; }
    if (--x.w > 0) continue; a.list.splice(a.list.indexOf(x), 1); a.n++;
    if (x.c === 'lead') { a.ready.push({ name: x.name, face: x.face, w: s.week }); say(s, `${x.name} finished at the academy and can lead a team.`, 'good'); }
    else { const p = acaWho(s, x); p.cert = x.c; p.certw = s.week; p.home = 1; p.mood = Math.min(100, p.mood + 10); say(s, `${x.name} finished at the academy and is ready to be ${x.c === 'head' ? 'a department head' : x.c === 'gm' ? 'a general manager' : 'an executive'}.`, 'good'); }
  }
}
// home-grown people feel better every week, at the same pace as in life.js, crew.js and hq.js. Rivals leave the leads among them alone. Managers get the Loyal trait
function homeWeek(s) {
  const up = (p, r) => { if (p && p.home) p.mood = Math.min(100, p.mood + HOMEMOOD * r); };
  for (const h of mine(s)) { up(h.gm, .07); for (const p of leads(h)) { up(p, .07); if (p.home) p.safe = Math.max(p.safe || 0, s.week + 2); } } for (const x of execs(s)) up(x, .05);
}
// ---------- the step up ----------
const homePay = x => Math.round(x * HOMEPAY / 10) * 10;
// a person from the floor takes an empty post
function acaLead(s, i, h, r) { const p = s.aca.ready[i]; if (!p || !h || !canPost(h, r)) return false; s.aca.ready.splice(i, 1); seat(s, h, { r, name: p.name, face: p.face, k: FLOORK, pay: homePay(leadPay(FLOORK)), mood: 82, home: 1, up: 'housekeeping' }); say(s, `${p.name} is the new ${POST[r].n.toLowerCase()} at ${h.name}.`, 'good'); return true; }
// what they start with in the next job. Without the academy riseLead gives .75 of the skill, and promote about half
const nextSkill = (p, c) => c === 'gm' ? +clamp(p.k * .9 + .8, 1, 8).toFixed(1) : c === 'head' ? clamp(Math.round(p.k / 2) + 1, 1, 5) : +clamp(p.k * 1.5 + 2, 1, 9.5).toFixed(1);
function acaGm(s, h, r, to) {
  const p = h && leadOf(h, r); if (!p || p.cert !== 'gm' || !to || to.o !== 'you' || to.gm || to.work && to.work.k === 'build') return false; const k = nextSkill(p, 'gm');
  h.crew[r] = null; to.gm = { name: p.name, face: p.face, r: 'ops', k, t: 'loyal', pay: homePay(fairPay(k)), mood: 84, since: s.week, weeks: 0, rose: POST[r].n, home: 1, up: p.up || POST[r].n.toLowerCase() }; to.mgr = true; say(s, `${p.name} now runs ${to.name}, after learning the job at the academy.`, 'good'); return true;
}
function acaHead(s, h, r) {
  const g = h && h.gm; if (!g || g.cert !== 'head' || !ROLE[r]) return false; const k = nextSkill(g, 'head');
  s.team[r] = { r, k, name: g.name, face: g.face, pay: homePay(headPay(k)), rose: h.name, home: 1, up: g.up || 'a hotel' }; h.gm = null; say(s, `${g.name} is the new head of ${ROLE[r].n.toLowerCase()}, home-grown.`, 'good'); return true;
}
const acaSeat = (s, r) => { const e = roleExec(r), old = e && s.hq.exec[e]; return { e, old: old || null, ok: !!e && (!!old || execs(s).length < seats(s)) }; };
function acaExec(s, r) {
  const p = s.team[r], q = acaSeat(s, r); if (!p || p.cert !== 'exec' || !q.ok) return false; const k = nextSkill(p, 'exec'), one = { r: q.e, k, name: p.name, face: p.face, pay: homePay(execPay(k, s)), mood: 85, home: 1, up: p.up || 'the company' }; if (typeof barsOf === 'function') Object.assign(one, barsOf(one), { loy: 80 });
  if (q.old) say(s, `${q.old.name} left the company.`); s.hq.exec[q.e] = { ...one, since: s.week, on: Object.fromEntries(Object.keys(EXEC[q.e].jobs).map(j => [j, 1])), lim: LIMUP, used: { w: s.week, x: 0 }, log: [] }; s.team[r] = null; say(s, `${p.name} went from ${one.up} to ${EXEC[q.e].n.toLowerCase()}.`, 'good'); return true;
}
// who has finished and waits for you to move them up
const acaDone = s => !s.aca ? [] : [...s.aca.ready.map((p, i) => ({ c: 'lead', p, i })), ...mine(s).flatMap(h => [...Object.keys(POST).filter(r => leadOf(h, r) && leadOf(h, r).cert === 'gm').map(r => ({ c: 'gm', p: leadOf(h, r), h, r })), ...h.gm && h.gm.cert === 'head' ? [{ c: 'head', p: h.gm, h }] : []]), ...Object.keys(ROLE).filter(r => s.team[r] && s.team[r].cert === 'exec').map(r => ({ c: 'exec', p: s.team[r], r }))];
// the ones worth a reminder: finished lately, with somewhere to go
const acaCall = s => acaDone(s).filter(g => s.week - (g.c === 'lead' ? g.p.w : g.p.certw || 0) < 6 && (g.c === 'lead' ? mine(s).some(h => Object.keys(POST).some(r => canPost(h, r))) : g.c === 'gm' ? openDesks(s).length : g.c === 'head' || acaSeat(s, g.r).ok));
const homeAll = s => [...mine(s).flatMap(h => [h.gm, ...leads(h)]), ...Object.values(s.team), ...execs(s)].filter(p => p && p.home).length;
// ---------- older and imported saves ----------
function acaStart(s) {
  const a = s.aca || {}, int = (x, lo, hi) => Number.isInteger(x) && x >= lo && x <= hi, str = x => typeof x === 'string' && /^[A-Za-z' .-]{2,40}$/.test(x);
  const tidy_ = (p, c) => { if (!p) return; if (p.cert !== undefined && p.cert !== c) delete p.cert; if (p.home !== undefined) { if (p.home) p.home = 1; else delete p.home; } if (p.up !== undefined && !(typeof p.up === 'string' && /^[a-z ]{2,30}$/.test(p.up))) delete p.up; };
  for (const h of s.hotels || []) tidy_(h.gm, 'head'); for (const r in s.team) tidy_(s.team[r], 'exec'); if (s.hq) for (const r in s.hq.exec) tidy_(s.hq.exec[r], '');
  s.aca = { seed: Number.isInteger(a.seed) ? a.seed : s.seed ^ 0x3d9a17, on: a.on ? 1 : 0, n: int(a.n, 0, 1e6) ? a.n : 0,
    list: (Array.isArray(a.list) ? a.list : []).filter(x => x && Object.hasOwn(ACA, x.c) && int(x.w, 1, 60) && str(x.name) && (x.c !== 'lead' || Number.isFinite(x.face))).slice(0, 6), ready: (Array.isArray(a.ready) ? a.ready : []).filter(p => p && str(p.name) && Number.isFinite(p.face) && Number.isFinite(p.w)).slice(0, 40) };
}
