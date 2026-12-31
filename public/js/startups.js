// Private fundraising and public listings, scoped to one saved game.
const STARTUP_ROUNDS = ['Seed','Series A','Series B','Series C','Series D','Series E'];
const STARTUP_PRICE = [.5,1,2.2,3.7,5.3,6.5];
const STARTUP_STRENGTHS = ['Management','Product','Market size','Competitiveness','Financial health'];
const STARTUP_TYPES = [
  ['Ternleaf Tools','Booking software for independent inns','Mira Fenwick','Technology'],
  ['Bristle Bay','Reusable room supplies','Ivo Bristle','Hotels and travel'],
  ['Mossbeam Labs','Water-quality testing for pools','Ada Moss','Biotech'],
  ['Kitewheel Works','Electric luggage carts','Harlan Kite','Auto'],
  ['Candlewick Ledger','Accounting for small businesses','Nell Wicker','Finance'],
  ['Reedlight Power','Rooftop solar controls','Orin Reed','Energy'],
  ['Hearthlink Systems','Energy-saving room controls','Pia Hearth','Technology'],
  ['Clover Parcel','Luggage delivery between hotels','Gus Clover','Hotels and travel'],
  ['Thimble Health','Portable air-quality sensors','Tessa Thimble','Biotech'],
  ['Larkspur Motors','Small electric shuttle buses','Nico Lark','Auto'],
  ['Slatebridge Capital','Payment tools for local shops','Vera Slate','Finance'],
  ['Harbor Ember','Battery storage for small buildings','Dorian Ember','Energy']
];
const STARTUP_FAIL=[.30,.17,.10,.07,.04,.02], STARTUP_SALE=[0,.03,.04,.04,.04,.05];
const STARTUP_SURVIVE=[1,.70,.50,.36,.25,.17];
// Later companies in the same line of work get a name and a founder of their own (#806). Each row belongs to one line of work, in the order above
const STARTUP_MORE=[
  ['Keyrack','Foldmap','Latchkey Cloud','Deskbell'],['Tidewrap','Loomleaf','Sudsworth','Barley Bay'],['Clearpenny','Ripplecheck','Bluebottle Labs','Dewpoint'],['Trundle','Pushcart Electric','Bellhop Motion','Gentle Haul'],
  ['Pencil and Oak','Tallybird','Daybook','Copperline Books'],['Sunbrook','Parasol Power','Noonday','Brightslate'],['Emberwise','Quiet Thermostat','Draftless','Warmwell'],['Tagalong','Parcel Finch','Bagsmith','Doorstep Relay'],
  ['Puffin Air','Breezeway','Lungwort','Fresh Attic'],['Hopabout','Bramble Shuttle','Milkfloat Motors','Roundabout'],['Tillwright','Pocketstone','Corner Till','Fairpenny'],['Lampwick','Nightjar Storage','Kilnhouse','Stillwater Cells']];
const STARTUP_LEAD=['Amos Thackeray','Bettina Crowe','Cyrus Vandell','Delphine Marsh','Ephraim Stone','Francesca Dune','Gareth Plume','Honor Whitlock','Isidore Penn','Juno Castellan','Kester Boyle','Lavinia Strand','Magnus Teal','Nerissa Holt','Osric Fairley','Paloma Reyes','Quentin Marsh','Rosalind Kerr','Silas Amberley','Thea Lindgren'];
const startupTurn=c=>Math.floor((c.id-1)/STARTUP_TYPES.length);
const startupName=c=>{const k=(c.id-1)%STARTUP_TYPES.length,t=startupTurn(c),more=STARTUP_MORE[k];return t===0?STARTUP_TYPES[k][0]:t<=more.length?more[t-1]:more[(t-1)%more.length]+' '+['Group','Partners','Holdings','Company','Works','Studio'][Math.floor((t-1)/more.length-1)%6]+(t>more.length*7?' '+t:'');};
const startupType=c=>{const t=STARTUP_TYPES[(c.id-1)%STARTUP_TYPES.length];return startupTurn(c)?[t[0],t[1],STARTUP_LEAD[(c.id*7)%STARTUP_LEAD.length],t[3]]:t;};
const startupTicker=id=>'V-'+id.toString(36).toUpperCase();
const startupList=s=>s.startups?.active||[];
const startupAt=(s,id)=>startupList(s).find(c=>c.id===id);
const startupPublic=(s,y)=>s?.startups?.listed && Object.hasOwn(s.startups.listed,y)?s.startups.listed[y]:null;
const startupSymbols=s=>Object.keys(s?.startups?.listed||{});
const startupHolding=(c,who)=>c[who];
const startupPurse=(s,who)=>who==='co'?s.co.you:s.me;
const startupQuality=c=>c.str.reduce((a,b)=>a+b,0)/c.str.length;
function startupStock(s,y) {
  const c=startupPublic(s,y); if(!c)return null;
  const t=startupType(c);
  return {n:startupName(c),d0:t[1],sec:t[3],p:c.p,sh:c.total,pe:c.pe,g:.072,v:.05,b:1.4,d:0};
}
function startupOdds(c) {
  const i=c.round, shift=(startupQuality(c)-3)*.035;
  const fail=clamp(STARTUP_FAIL[i]/STARTUP_SURVIVE[i]-shift,.01,.95);
  const sale=clamp(STARTUP_SALE[i]/STARTUP_SURVIVE[i],0,1-fail);
  return {fail,sale,ipo:i===5?1-fail-sale:0};
}
function startupOutcome(c,die) {
  const o=startupOdds(c),r=rnd(die);
  return r<o.fail?'fail':r<o.fail+o.sale?'sale':c.round===5?'ipo':'next';
}
// Most successful listings are modest or down-round exits. A rare breakout approaches $100/share.
function startupIpoPrice(die) {
  const r=rnd(die),t=rnd(die);
  return +(r<.80?3+5*t:r<.97?8+8*t:r<.995?16+19*t:35+65*t).toFixed(3);
}
function startupRound(s,c) {
  const n=Math.floor(c.total*.25), p=STARTUP_PRICE[c.round],pre=c.total*p;
  c.total+=n;c.pool=n;c.cash+=n*p;c.open=s.week+8;c.next=s.week+39;
  c.rounds.push({r:c.round,w:s.week,pre,raise:n*p});
}
function startupNew(s) {
  const v=s.startups, id=v.next++;
  const c={id,at:s.week,round:0,total:1e6,pool:0,cash:25000,debt:0,str:Array.from({length:5},()=>1+(rnd(v)*5|0)),rounds:[],quarters:[],me:{n:0,cost:0},co:{n:0,cost:0},open:0,next:0};
  startupRound(s,c);v.active.push(c);return c;
}
// A saved round keeps its original quote; only future rounds use new prices.
function startupRoundPrice(c) {
  const r=c.rounds?.at(-1), p=r&&(r.pre+r.raise)/c.total;
  return Number.isFinite(p)&&p>=.5&&p<=20?p:STARTUP_PRICE[c.round];
}
function startupRisk(c) {
  let fail=0,sale=0,ipo=0,left=1;
  for(let i=c.round;i<STARTUP_ROUNDS.length;i++){
    const o=startupOdds({...c,round:i});
    fail+=left*o.fail;sale+=left*o.sale;ipo+=left*o.ipo;
    left*=1-o.fail-o.sale-o.ipo;
  }
  const mean=.8*5.5+.17*12+.025*25.5+.005*67.5;
  return {fail,sale,ipo,multiple:sale+ipo*mean/startupRoundPrice(c)};
}
function startupPlan(s,c,who,budget) {
  if(!c||s.week>=c.open||!['me','co'].includes(who)||!Number.isFinite(budget)||budget<=0)return null;
  const price=startupRoundPrice(c), h=startupHolding(c,who), n=Math.floor(budget/price), cost=n*price;
  const why=n<1||n>c.pool||c.me.n+c.co.n+n>c.total*.50?'allocation':cost>startupPurse(s,who).cash?'cash':who==='co'&&!buyOk(s,h.cost+cost)?'board':'';
  return {n,cost,pct:n/c.total,post:(h.n+n)/c.total,why};
}
const startupMax = (s,c,who) => Math.max(0,Math.floor(Math.min(c.pool,c.total*.5-c.me.n-c.co.n,startupPurse(s,who).cash/startupRoundPrice(c))) * startupRoundPrice(c));
function startupOffers(s,c,who) {
  if(!c||s.week>=c.open||!['me','co'].includes(who))return [];
  const price=startupRoundPrice(c);
  return [.01,.025,.05].map((pct,i)=>{const n=Math.floor(c.total*pct),p=startupPlan(s,c,who,n*price+price/1000);return {...p,i,pct};});
}
function startupExecute(s,c,who,p) {
  if(!p||p.why)return false; const h=startupHolding(c,who);startupPurse(s,who).cash-=p.cost;
  if(who==='co')book(s,'prop',-p.cost);h.n+=p.n;h.cost+=p.cost;c.pool-=p.n;return true;
}
function startupInvest(s,id,who,i) {
  if(!Number.isInteger(i)||i<0||i>2)return false;const c=startupAt(s,id);return startupExecute(s,c,who,startupOffers(s,c,who)[i]);
}
function startupInvestAmount(s,id,who,budget) {const c=startupAt(s,id);return startupExecute(s,c,who,startupPlan(s,c,who,budget));}
function startupValue(s,who) {
  return startupList(s).reduce((a,c)=>a+c[who].n*startupRoundPrice(c),0);
}
function startupCompanyExit(s) {
  for(const c of startupList(s))c.co={n:0,cost:0};
}
function startupQuarter(s,c) {
  const v=s.startups, q=startupQuality(c), last=c.quarters.at(-1), growth=.7+q*.13+rnd(v)*.22;
  const rev=Math.round((last?.rev||30000)*growth*(1+c.round*.12));
  const profit=Math.round(rev*(-.7+.12*c.round+.09*q+(rnd(v)-.5)*.4));
  c.cash+=profit;if(c.cash<0){c.debt-=c.cash;c.cash=0;}
  c.quarters.push({w:s.week,rev,profit});if(c.quarters.length>24)c.quarters.shift();
}
// Listed startup shares cannot exceed a quarter across the two purses.
// Excess shares are sold at the listing quote, with proportional cost basis.
function startupCapListed(s,y) {
  const c=startupPublic(s,y), me=s.me.port[y], co=s.fund.port[y];
  const total=(me?.n||0)+(co?.n||0), cap=Math.floor(c.total*.25);
  if(total<=cap || !(priceOf(s,y)>0))return;
  const keepMe=Math.max(cap-(co?.n||0),Math.min(me?.n||0,Math.floor(cap*(me?.n||0)/total)));
  for(const [who,h,keep] of [['me',me,keepMe],['co',co,cap-keepMe]]) {
    if(!h||h.n<=keep)continue;
    const sold=h.n-keep, basis=h.cost*sold/h.n, proceeds=sold*priceOf(s,y), port=who==='me'?s.me.port:s.fund.port;
    if(who==='me')s.me.cash+=personalSale(s,proceeds,basis);
    else {s.co.you.cash+=proceeds;book(s,'prop',proceeds);realizedShares(s,proceeds,basis);}
    if(keep)port[y]={n:keep,cost:h.cost-basis};else delete port[y];
  }
  say(s,`${startupName(c)}: shares above the 25% listed ownership limit were sold at the market price.`,'good');
}
function startupFinish(s,c,outcome,price) {
  const v=s.startups; if(!v.active.includes(c)||!['fail','sale','ipo'].includes(outcome))return false;
  const y=startupTicker(c.id), p=price??(outcome==='ipo'?startupIpoPrice(v):0);
  if(outcome==='ipo') {
    const last=c.quarters.at(-1), profit=(last?.profit||0)*4;
    v.listed[y]={id:c.id,total:c.total,p,pe:profit>0?clamp(p*c.total/profit,1,1000):0,founders:1e6/c.total};
    s.mkt.q[y]={p,f:p,h:[p]};
  }
  for(const who of ['me','co']){
    const h=c[who];if(!h.n)continue;
    if(outcome==='ipo'){
      const port=who==='co'?s.fund.port:s.me.port;
      port[y]={n:h.n,cost:h.cost}; // no tax until the shares are actually sold
    }else{
      // A break-even acquisition returns each investor's contributed capital
      // through a modeled cost preference; failure writes off the entire basis.
      const proceeds=outcome==='sale'?h.cost:0;
      if(who==='me')s.me.cash+=personalSale(s,proceeds,h.cost);
      else {s.co.you.cash+=proceeds;book(s,'prop',proceeds);realizedShares(s,proceeds,h.cost);}
    }
  }
  if(outcome==='ipo')startupCapListed(s,y);
  if(c.me.n||c.co.n||outcome==='ipo')say(s,outcome==='ipo'?`${startupName(c)} listed on the exchange as ${y}.`:outcome==='sale'?`${startupName(c)} was acquired; invested capital was returned.`:`${startupName(c)} failed. Its investors lost their capital.`,outcome==='fail'?'bad':'good');
  v.active=v.active.filter(x=>x!==c);return true;
}
function startupWeek(s) {
  if(s.week<=25)return;
  const v=s.startups;
  for(const c of [...v.active]){
    if(s.week%13===0)startupQuarter(s,c);
    if(s.week<c.next)continue;
    const outcome=startupOutcome(c,v);
    if(outcome==='next'){c.round++;startupRound(s,c);}
    else startupFinish(s,c,outcome);
  }
  if(v.active.length<6&&startupSymbols(s).length<256&&s.week%4===2)startupNew(s);
}
function startupMarketWeek(s) {
  const v=s.startups; if(!v)return;
  const die={seed:v.marketSeed};
  for(const y of startupSymbols(s)){
    const c=startupStock(s,y),q=s.mkt.q[y];
    q.f=Math.max(.5,+(q.f*Math.exp((c.g-c.v*c.v*5)/52+bell(die)*c.v*.45+bell(die)*c.v*.25)).toFixed(3));
    q.p=Math.max(.5,+(q.f*s.mkt.mult).toFixed(3));q.h.push(q.p);if(q.h.length>105)q.h.shift();
  }
  v.marketSeed=die.seed;
}
// No imported text reaches the page: names and descriptions are derived from validated IDs.
function startupStart(s) {
  const old=s.startups&&typeof s.startups==='object'?s.startups:{};
  const num=(x,a,b)=>Number.isFinite(x)&&x>=a&&x<=b, integer=(x,a,b)=>Number.isSafeInteger(x)&&num(x,a,b);
  const id=x=>integer(x,1,1e9), seen=new Set(), listed={};
  for(const [y,c] of Object.entries(old.listed||{}).slice(0,512)){
    if(!c||!id(c.id)||y!==startupTicker(c.id)||!integer(c.total,1e6,1e8)||!num(c.p,.01,100)||!num(c.pe,0,1000)||!num(c.founders,0,1)||seen.has(c.id))continue;
    seen.add(c.id);listed[y]={id:c.id,total:c.total,p:c.p,pe:c.pe,founders:c.founders};
  }
  const holding=(h,c)=>h&&integer(h.n,0,c.total)&&num(h.cost,0,1e10)?{n:h.n,cost:h.cost}:{n:0,cost:0};
  const active=[];
  for(const c of (Array.isArray(old.active)?old.active:[]).slice(0,6)){
    if(!c||!id(c.id)||seen.has(c.id)||!integer(c.at,1,s.week)||!integer(c.round,0,5)||!integer(c.total,1e6,1e8)||!integer(c.pool,0,c.total)||!num(c.cash,0,1e12)||!num(c.debt,0,1e12)||!integer(c.open,c.at,s.week+8)||!integer(c.next,c.open,s.week+39)||!Array.isArray(c.str)||c.str.length!==5||!c.str.every(x=>integer(x,1,5))||!Array.isArray(c.rounds)||c.rounds.length!==c.round+1||!c.rounds.every((x,i)=>x&&x.r===i&&integer(x.w,c.at,s.week)&&num(x.pre,0,1e12)&&num(x.raise,0,1e12)))continue;
    const me=holding(c.me,c),co=holding(c.co,c);if(me.n+co.n>c.total-1e6)continue;
    const quarters=(Array.isArray(c.quarters)?c.quarters:[]).filter(x=>x&&integer(x.w,c.at,s.week)&&num(x.rev,0,1e12)&&num(x.profit,-1e12,1e12)).slice(-24).map(x=>({w:x.w,rev:x.rev,profit:x.profit}));
    seen.add(c.id);active.push({id:c.id,at:c.at,round:c.round,total:c.total,pool:c.pool,cash:c.cash,debt:c.debt,str:[...c.str],rounds:c.rounds.map(x=>({r:x.r,w:x.w,pre:x.pre,raise:x.raise})),quarters,me,co,open:c.open,next:c.next});
  }
  s.startups={seed:Number.isInteger(old.seed)?old.seed:(s.seed^0x56434e31)|0,marketSeed:Number.isInteger(old.marketSeed)?old.marketSeed:(s.seed^0x56434d31)|0,next:Math.max(id(old.next)?old.next:1,...[...seen].map(x=>x+1),1),active,listed};
}
EXEC.cio.jobs.startups=['Startup funding','Invests spare company money in strong startups, keeping venture capital below 1% of company worth.'];
DO.cio.startups=(s,x)=>{
  if(!calm_(s)||s.week%4!==2)return;
  const cash=idle(s),room=worth(s)*.01-startupValue(s,'co');
  if(cash<investFloor(s)||room<1e4)return; // this money cannot be taken back, so it keeps the thicker cushion
  const choices=startupList(s).filter(c=>!c.co.n&&startupQuality(c)>=3.4&&startupRisk(c).multiple>=1).sort((a,b)=>startupQuality(b)-startupQuality(a));
  for(const c of choices){
    const p=startupOffers(s,c,'co').find(p=>!p.why&&p.cost<=Math.min(cash*.02,room,soloMax(s,x),execLeft(s,x)));
    if(p&&may(s,x,p.cost)&&startupInvest(s,c.id,'co',p.i)){spend(s,x,p.cost);note_(s,x,`backed ${startupName(c)}`,p.cost);return;}
  }
};
