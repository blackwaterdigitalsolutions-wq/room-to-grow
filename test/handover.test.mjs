import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync, readdirSync } from 'node:fs';
import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs'; import { keysOf } from './tools/keys.mjs';
const copy = s => JSON.parse(JSON.stringify(s));
const base = ready({ seed: 3, week: 160, hotels: 6, cash: 6e7, debt: 2e6, mgrs: true, cond: 80, rep: 70 });
const firm = (...rs) => { const s = copy(base); s.hq.lv = 3; s.hq.floors = Array(8).fill(null); G.newExecs(s); for (const r of rs) { assert.ok(G.hireExec(s, s.hq.pool.findIndex(p => p.r === r))); s.hq.exec[r].lim = 3; for (const j in G.EXEC[r].jobs) s.hq.exec[r].on[j] = 1; } s.fresh = []; return s; };
// ---------- every button in the game ----------
// The owner's rule (#469): you manage the executives, and they manage everything else. Each line names the job that does this for you. A button that is not here fails the test below, so nothing new is left without somebody
const JOBS = {
  'coo.care': 'fixflaw autofix', 'coo.staff': 'gmhire gmput care carehere train bonus raise gmoff gmbye gmmore gmless', 'coo.rates': 'rate mgr allmgr', 'coo.prices': 'kindrate deal', 'coo.level': 'staff levelrun', 'coo.side': 'plant fixapp fstore fsell fbreed fboss', 'coo.grow': 'biz venture site', 'coo.book': 'std stddeal stdback stdall', 'coo.legal': 'lawset laweach',
  'cfo.debt': 'repay clpay termpay', 'cfo.lock': 'lock', 'cfo.notes': 'paynote', 'cfo.cover': 'cover', 'cfo.loans': 'borrow bankgo clopen cldraw clauto clraise clclose', 'cfo.stock': 'issue buyback hgo hvoid hvoidok', 'cfo.trust': 'reitask reitgo', 'cfo.bonds': 'bondsell bondbackamount', 'cfo.dividend': 'setdividend divregularamount',
  'cmo.deals': 'bidyes', 'cmo.brand': 'camp bron broff', 'cmo.event': 'surge allsurge', 'cmo.promo': 'ads promo promok promogo post adset adsend', 'cmo.desk': 'deskyes deskno deskauto', 'cmo.regs': 'regcomp regperk regauto', 'cmo.launch': 'launch brlaunch', 'cmo.poster': 'markad', 'cmo.city': 'hallside lobby favor backm citydeal', 'cmo.fend': 'stop', 'cmo.give': 'gift giftok fundask fundaskamount fundgo',
  'cto.ideas': 'sigset signew sigtaste sigserve sigredo sigdrop sigdropok siglab siggive sigkind', 'cto.amen': 'work', 'cto.look': 'deco', 'cto.extra': 'xset', 'cto.beds': 'redo',
  'chro.posts': 'leadhire leadup leadtrain leadoff leadbye leadrise leadgo leadrun', 'chro.glad': 'leadbonus leadraise', 'chro.heads': 'hire hireok fire fireok', 'chro.school': 'acago acaup', 'chro.depts': 'dept deptoff acastart acashut', 'chro.perks': 'ben',
  'cre.buy': 'talk term bid bidok match leave inspect askflag', 'cre.build': 'build office', 'cre.sell': 'sell sellok', 'cre.lets': 'letgo letraise letfix plotsell plotgone plotask hqask hqbuy hqlease hqleaseok hqmove', 'cre.mark': 'homesgo homessure markgo door',
  'cio.shares': 'rgo', 'cio.securities': 'secbuy secsell secroll', 'cio.startups': 'venturebuy ventureamount', 'cio.debts': 'debtbuy debtbuyamount debtsell debtswap', 'cio.firms': 'firmbuy firmsell firmgone firmset hfirm', 'cio.rivals': 'take hbidgo rrun rbidgo rsell rsellok', 'cdo.plan': 'destgo', 'cdo.dest': 'destfix', 'cdo.close': 'destsell destgone' };
// Fixed-rate term origination stays with the owner: they choose the long-term commitment; the CFO handles extra repayments.
// Executive training and share splits are owner decisions.
// yours on purpose: who the executives are and what they may do, the board, going public or private, a fight for the company, a rescue, your pay, your own things and your own family
// a company you hold a majority of runs itself once you tell it to (groupauto), and a job you order there by hand is your word as its owner (#810)
// a listed company you run is yours to steer: what it keeps, pays out, takes in, and whether it stays listed (#817)
// starting the waiting work at once, and letting limits grow with spare cash, is your word over theirs (#819)
const YOURS = 'rrest rrestok rbrand asksee workgo workall workallok limscale subkeep subout subpaygo subputgo subputok sublist sublistok giveyear giveyearok groupauto groupwork askyes askno bigline exvacant exhire exhireok extrain hsplit hsplitok exjob exall exlim exkeep exoff exoffok expay exaward exawardok opt optok rescue rescueok ipo hpriv hprivok rfoe agenda callboard dinner pay ceoraise ceoaccept div divamount putin aim aimok sound music fx vcin buything unbuy unbuyok reno let moveback giverate givepct givecause fundcause fundfor letpay letcov letman letmove letmoved lookat bidup artsell club park plgm plraise plswap estbuy estname estbuild heir passon heirgo heirface heirkeep heirhotel retire askretire ev evok next auto new termborrow';
// looks and names, which change no number: paint, signs, pets, a street with your name, your own face
const LOOKS = 'look paint paintyes founder fd fdok petkind petcoat petch petback petok petno streetname sigmenu';
// opens a page, picks what a page shows, or belongs to the app and not the company
const SCREEN = 'workmore goback sitein gmany debtrival givehow groupstk dlgx tklater ventureowner ventureopen ventureback marketsector bento goal go x sure dist city tab close sub map mapoff maplayer destmap inside inoff list sel lot allgoals allgms gmfind visit loan termyears votes lawsin markin destin moreneeds hotelsort hotelcity hotelcritics losslist wornlist criticlist portgo holdback hudsummary weekdetail eventdetail showmap pin gmopen bizshow tipoff why annualopen annualback books bookgo bookyear stk purse hallcity lotcity toboard hopen exshow exgo hqin hqgo deskgo divgo headsgo moneymost menugo rok mode town level scen funds keep reset reloadgood saves badwipe badyes menu savecode loadcode loadyes syncon syncjoin syncnow syncpull syncyes cloud cloudyes cloudpick cloudoff cloudwipe cloudtake cloudkeep syncoff syncoffyes slot three wipe wipeyes newin into stats play title weeklyopen weeklyplay weeklytitle weeklyrestart weeklyreset weeklyleave weeklycopy acaopen acapick bankask bondamt bondterm bondcov debtopen carto clubpick destsee destopt xsetup homespick homesask hside hkeep hpick lawcity pageok annualyear musyear why1 plopen postcard promopick redofrom sigshow sigopen starrep stdshow stdmore letsee letopen letopt letlend givecity givesee givewho givefund fundadd letlot letwho secowner secsel unlockopen unlockbuy unlockrestore fdbk evpeek termbank theme textsize finpart finbank finyears staffto';
const src = f => readFileSync(new URL('../public/js/' + f, import.meta.url), 'utf8');
const acts = () => { const ui = src('ui.js'), a = Object.fromEntries(keysOf(ui, ui.indexOf('const A = {')).map(k => [k, 'ui.js'])); for (const f of readdirSync(new URL('../public/js/', import.meta.url)).filter(f => /^tab-/.test(f))) { const t = src(f), i = t.search(/\bact:\s*\{/); if (i >= 0) for (const k of keysOf(t, i)) a[k] = f; } return a; };
test('every button in the game belongs to an executive, or is yours on purpose', () => {
  const all = acts(), has = {}; assert.ok(Object.keys(all).length > 330, `${Object.keys(all).length} buttons found`);
  for (const [j, l] of [...Object.entries(JOBS), ['yours', YOURS], ['looks', LOOKS], ['screen', SCREEN]]) for (const a of l.split(' ')) { assert.ok(!has[a], `${a} is listed twice: ${has[a]} and ${j}`); has[a] = j; }
  const lost = Object.keys(all).filter(a => !has[a]), gone = Object.keys(has).filter(a => !all[a]); assert.deepEqual(lost.map(a => `${a} in ${all[a]}`), [], 'nobody does these. Give each one to an executive, or add it to YOURS with a reason'); assert.deepEqual(gone, [], 'these buttons no longer exist');
});
test('every job on the list is a real job that does something every week or answers a call', () => {
  const older = ['hq.js', 'execs.js', 'laws.js', 'tax.js', 'destinations.js'].map(src).join(''); // the first jobs are written into the weekly round itself
  for (const j in JOBS) { const [r, k] = j.split('.'); assert.ok(G.EXEC[r] && G.EXEC[r].jobs[k], j); assert.ok(typeof (G.DO[r] && G.DO[r][k]) === 'function' || new RegExp(`\\.on\\.${k}\\b`).test(older), `${j} has no work behind it`); }
  for (const r in G.EXEC) for (const k in G.EXEC[r].jobs) assert.ok(JOBS[`${r}.${k}`] || Object.values(G.CALLS).some(c => c[0] === r && c[1] === k) || ['cfo.tax', 'chro.grow', 'coo.dest', 'cre.grow' /* the same button as amenities */].includes(`${r}.${k}`), `${r}.${k} is on the page, but the list says it does nothing`);
});
// ---------- every call that can stop the week ----------
// your own family, your own standing, the fight for the company, and the first weeks before anybody works for you
const KEPT = ['A letter from Uncle Walt', 'The contractor has a question', 'The grand reopening', 'A neighbor stops by', 'Crowley introduces himself', 'The winter gala', 'The board meets', 'What is it all for?', 'An offer for everything', 'The account is empty', 'Somebody is buying your shares', 'The vote on your company'];
const RETIRED = ['A big wedding', 'Conference needs a home']; // older saves only. The event offers took their place
test('every call belongs to an executive, or is yours on purpose', () => {
  for (const e of G.EV) { const c = G.CALLS[e.t], n = [!!c, KEPT.includes(e.t), RETIRED.includes(e.t), e.t === 'Trouble in the building'].filter(Boolean).length; assert.equal(n, 1, `"${e.t}" has ${n ? 'more than one' : 'no'} place`); if (c) assert.ok(G.EXEC[c[0]].jobs[c[1]], e.t); }
  for (const t of RETIRED) assert.ok(!G.EV.find(e => e.t === t).f(copy(base)), t); // it can no longer come up by itself
});
test('trouble in a building is fixed by the operating officer before it reaches you', () => {
  const s = firm('coo'), h = G.mine(s)[0]; h.flaw = { k: Object.keys(G.FLAW)[0], due: s.week, known: 1 }; assert.ok(G.cooFix(s, h)); assert.equal(h.flaw, null);
});
test('the property chief answers when a rival has a hotel to sell in a hurry, and a big yes still waits for you', () => {
  const s = firm('cre'), h = s.hotels.find(h => h.o === 'cro') || s.hotels.find(h => h.o !== 'you'); h.o = 'cro'; h.work = null; s.ev = { i: G.EV.findIndex(e => e.t === 'Crowley needs a favor'), h: h.id }; const t = copy(s); s.hq.big = 5e8; assert.ok(G.execTakes(s), 'their own hotel, not one of ours'); assert.equal(s.ev, null);
  t.hq.big = 25e4; const pick = G.CALLS['Crowley needs a favor'][2](t.hotels.find(q => q.id === h.id), t), cash = t.co.you.cash; if (pick === 0) { assert.equal(G.execTakes(t), false); assert.equal(t.co.you.cash, cash); assert.equal(G.adviceNow(t).i, 0); } else assert.ok(G.execTakes(t));
});
test('a call over the line comes to you with advice, and nothing happens until you answer', () => {
  const s = firm('coo'), h = G.mine(s)[0]; h.rooms = 240; s.hq.big = 25e4; s.ev = { i: G.EV.findIndex(e => e.t === 'Burst pipe'), h: h.id }; s.hq.exec.coo.lim = 0; s.hq.exec.coo.used = { w: s.week, x: 25e4 }; const cash = s.co.you.cash; assert.equal(G.execTakes(s), false); assert.ok(s.ev); assert.equal(s.co.you.cash, cash);
  const a = G.adviceNow(s); assert.equal(a.x.r, 'coo'); assert.ok(G.evView(s).c[a.i]); s.hq.exec.coo.on.calls = 0; assert.equal(G.adviceNow(s), null);
});
test('the finance officer says what they would do when the account is empty, and leaves it to you', () => {
  const s = firm('cfo'); s.co.you.cash = -5e4; s.ev = { i: G.EV.findIndex(e => e.t === 'The account is empty') }; assert.equal(G.execTakes(s), false); const a = G.adviceNow(s); assert.ok(a && a.x.r === 'cfo'); assert.ok(G.evView(s).c[a.i]);
});
// ---------- the new jobs ----------
const work = (s, r, j, n, w = 1) => { const x = s.hq.exec[r]; for (let i = 0; i < n; i++) { s.week += w; x.used.w = s.week; x.used.x = 0; s.hq.asks = {}; G.DO[r][j](s, x); } return x; };
test('operations starts a side business once it pays for itself, and marketing puts your name on the door', () => {
  const s = firm('coo', 'cmo'); s.hq.big = 5e8; work(s, 'coo', 'grow', 60); assert.ok(Object.keys(s.biz).some(k => s.biz[k]), 'one is open'); const t = firm('cmo'); t.hq.big = 5e8; if (G.canBrand(t)) { work(t, 'cmo', 'launch', 8); assert.ok(t.brand); }
});
test('people grows a team that earns more than it costs, and offers a benefit once there is one to offer it', () => {
  const s = firm('chro'); s.hq.big = 5e8; work(s, 'chro', 'depts', 60); assert.ok(Object.values(s.hq.dept).some(l => l > 0)); s.hq.dept.hr = 1; work(s, 'chro', 'perks', 8, 2); assert.ok(G.bens(s).length > 0);
});
test('marketing takes a side at city hall and follows every law it knows of', () => { const s = firm('cmo'); s.hall.on = 1; const x = work(s, 'cmo', 'city', 30); assert.ok(x); for (const k of G.CODEKEYS) if (G.codeKnown(s, k)) assert.ok(s.cities.every(c => G.obeys(s, c, k))); });
test('a list of things that need you leaves out what somebody already looks after', () => { const s = firm('coo'); assert.equal(G.runsIt(s, 'coo', 'care'), true); assert.equal(G.runsIt(s, 'cre', 'mark'), false); s.hq.exec.coo.on.care = 0; assert.equal(G.runsIt(s, 'coo', 'care'), false); });

test('CFO preserves an undrawn safety-net credit line even with ample cash (#549)', () => {
  const s = firm('cfo'); s.week = 400; s.co.you.cash = 1e8; s.co.you.debt = 0;
  s.cl = { lim: 2e6, used: 0, auto: 0, at: 1, k: s.econ.k, over: 0 };
  const before = s.co.you.cash;
  G.DO.cfo.loans(s, s.hq.exec.cfo);
  assert.equal(s.cl.lim, 2e6);
  assert.equal(s.co.you.cash, before);
});
