// Exchange debt, distinct from the company's own borrowing and its rival bonds.
const SECURITY = {
  g2: { n:'Government bond', term:104, premium:.003 },
  g10: { n:'Government bond', term:520, premium:.009 },
  g30: { n:'Government bond', term:1560, premium:.015 },
  n2: { n:'Government note', term:2, short:true },
  n4: { n:'Government note', term:4, short:true },
  n13: { n:'Government note', term:13, short:true },
  n26: { n:'Government note', term:26, short:true },
  n52: { n:'Government note', term:52, short:true },
  ca: { n:'Vale National', term:260, grade:'AAA', premium:.016, miss:.0005, fail:.000003, recovery:.75 },
  cb: { n:'Everlight Power', term:260, grade:'AA', premium:.026, miss:.001, fail:.000008, recovery:.70 },
  cc: { n:'Barrow and Sons', term:260, grade:'A', premium:.036, miss:.004, fail:.00004, recovery:.65 },
  cd: { n:'Tern Airways', term:260, grade:'BBB', premium:.046, miss:.008, fail:.00016, recovery:.55 },
  ce: { n:'Tidy Robotics', term:260, grade:'BB', premium:.056, miss:.025, fail:.0007, recovery:.45 },
};
const SECURITY_GROUPS = [['Government bonds',['g2','g10','g30']],['Short government debt',['n2','n4','n13','n26','n52']],['Corporate bonds',['ca','cb','cc','cd','ce']]];
const securityName = k => SECURITY[k].n;
const securityYield = (s,k) => clamp(s.base + (SECURITY[k].premium || 0),.001,.25);
const securityPurse = (s,who) => who === 'co' ? s.co.you : s.me;
const securityLots = (s,who) => ['me','co'].includes(who) && Array.isArray(s.securities?.[who]) ? s.securities[who] : [];
function securitiesStart(s) {
  const d = s.securities || {}, seen = new Set();
  const good = (x,a,b) => Number.isFinite(x) && x >= a && x <= b;
  const read = who => (Array.isArray(d[who]) ? d[who] : []).slice(0,256).filter(h => {
    if (!h || !Object.hasOwn(SECURITY,h.k) || !Number.isSafeInteger(h.id) || h.id < 1 || h.id >= 1e9 || seen.has(h.id) ||
    !Number.isSafeInteger(h.at) || h.at < 1 || h.at > s.week || h.due !== h.at + SECURITY[h.k].term ||
    !good(h.face,100,1e15) || !good(h.coupon,.001,.25)) return false;
    seen.add(h.id); return true;
  }).map(h=>({id:h.id,k:h.k,at:h.at,due:h.due,face:h.face,coupon:h.coupon,
    roll:SECURITY[h.k].short && h.roll === true, paid:Number.isSafeInteger(h.paid) && good(h.paid,h.at,Math.min(s.week,h.due)) ? h.paid : h.at,
    missed:Number.isSafeInteger(h.missed) && good(h.missed,0,SECURITY[h.k].term) ? h.missed : 0}));
  const me=read('me'),co=read('co');
  s.securities={seed:Number.isInteger(d.seed)?d.seed:(s.seed^0x53454331)|0,
    next:Math.max(Number.isSafeInteger(d.next)&&d.next>0&&d.next<1e9?d.next:1,...[...seen].map(id=>id+1),1),me,co};
}
// Weekly cash flows discounted at today's annual stated yield. New issues trade at par.
function securityPrice(s,h) {
  if (SECURITY[h.k].short) return 1;
  const n = Math.max(0,h.due-s.week), y=securityYield(s,h.k)/52, v=(1+y)**(-n);
  return h.coupon/52/y*(1-v)+v;
}
function securityValue(s,who) { return securityLots(s,who).reduce((a,h)=>a+h.face*securityPrice(s,h),0); }
const securityHolding=(s,who,id)=>securityLots(s,who).find(h=>h.id===id);
function securityPlan(s,who,k,amount,roll=false) {
  if (!['me','co'].includes(who)||!Object.hasOwn(SECURITY,k)||!Number.isFinite(amount)||amount<100||amount>1e15) return null;
  const c=SECURITY[k],face=Math.floor(amount),coupon=securityYield(s,k), due=s.week+c.term;
  const committed=securityLots(s,who).filter(h=>h.k===k).reduce((a,h)=>a+h.face,0);
  const a=securityLots(s,who), same=a.some(h=>h.k===k&&h.at===s.week&&h.coupon===coupon&&h.roll===(c.short&&roll===true)&&h.face+face<=1e15);
  const why=!same&&a.length>=256?'limit':face>securityPurse(s,who).cash?'cash':who==='co'&&!buyOk(s,committed+face)?'board':'';
  return {k,face,coupon,due,interest:face*coupon*(c.short?c.term:1)/52,roll:c.short&&roll===true,why};
}
function securityBuy(s,who,k,amount,roll=false) {
  const p=securityPlan(s,who,k,amount,roll);if(!p||p.why)return false;
  const a=securityLots(s,who), same=a.find(h=>h.k===k&&h.at===s.week&&h.coupon===p.coupon&&h.roll===p.roll&&h.face+p.face<=1e15);
  if (!same && a.length>=256) return false;
  securityPurse(s,who).cash-=p.face;if(who==='co')book(s,'prop',-p.face);
  if(same)same.face+=p.face;
  else a.push({id:s.securities.next++,k,at:s.week,due:p.due,face:p.face,coupon:p.coupon,roll:p.roll,paid:s.week,missed:0});
  return true;
}
function securitySaleQuote(s,who,id) {
  const h=securityHolding(s,who,id);if(!h)return null;
  const proceeds=h.face*securityPrice(s,h)*(SECURITY[h.k].short?1:1-FEE);
  const q=who==='me'?personalSaleQuote(s,proceeds,h.face):{net:proceeds,tax:0,gain:proceeds-h.face};
  return {...q,proceeds};
}
function securitySettle(s,who,h,amount) {
  const bag=securityLots(s,who), i=bag.indexOf(h);if(i<0)return false;
  const m=securityPurse(s,who);
  if(who==='me')m.cash+=personalSale(s,amount,h.face);
  else {m.cash+=amount;book(s,'prop',amount);realizedShares(s,amount,h.face);}
  bag.splice(i,1);return true;
}
function securitySell(s,who,id) {
  const h=securityHolding(s,who,id),q=securitySaleQuote(s,who,id);
  return !!q&&securitySettle(s,who,h,q.proceeds);
}
function securityRoll(s,who,id) {
  const h=securityHolding(s,who,id);if(!h||!SECURITY[h.k].short)return false;
  h.roll=!h.roll;return true;
}
function securityInterest(s,who,amount) {
  if(!(amount>0))return;
  if(who==='me')s.me.cash+=personalIncome(s,'interest',amount);
  else {s.co.you.cash+=amount;book(s,'inv',amount);s.led.inv=(s.led.inv||0)+amount;s.led.net+=amount;s.qtr.net+=amount;}
}
// Same grade/issue/week has the same risk for everyone, including after loading.
// Draws are isolated from hotel dice, and no coupon can be collected twice.
function securityRisk(s,h,w) {
  const c=SECURITY[h.k];if(!c.grade)return '';
  const die={seed:(s.securities.seed^Math.imul(Object.keys(SECURITY).indexOf(h.k)+1,0x9e3779b1)^Math.imul(h.at,0x85ebca6b)^Math.imul(w,0xc2b2ae35))|0};
  const risk=s.econ.k===3?4:1,r=rnd(die);
  return r<c.fail*risk?'default':r<(c.fail+c.miss)*risk?'miss':'';
}
function securitiesPay(s,who,w) {
  for(const h of [...securityLots(s,who)]) {
    if(w<=h.paid)continue;
    const c=SECURITY[h.k];h.paid=Math.min(w,h.due);
    if(c.short) {
      if(w<h.due)continue;
      securityInterest(s,who,h.face*h.coupon*c.term/52);
      const m=securityPurse(s,who);
      if(h.roll&&m.cash>=0) { h.at=w;h.due=w+c.term;h.coupon=securityYield(s,h.k);h.paid=w;continue; }
      securitySettle(s,who,h,h.face);continue;
    }
    const risk=securityRisk(s,h,w);
    if(risk==='default') {securitySettle(s,who,h,h.face*c.recovery);say(s,`${c.n} defaulted. ${who==='co'?'The company':'You'} recovered ${usd(h.face*c.recovery)} of the bond principal.`,'bad');continue;}
    if(risk==='miss'){h.missed++;say(s,`${c.n} missed a bond coupon.`,'bad');}
    else securityInterest(s,who,h.face*h.coupon/52);
    if(w>=h.due)securitySettle(s,who,h,h.face);
  }
}
const securitiesCompanyPay=s=>securitiesPay(s,'co',s.week+1);
const securitiesPersonalWeek=s=>securitiesPay(s,'me',s.week);
function securitiesLiquidate(s,who) {
  const m=securityPurse(s,who);
  let sold=false;
  for(const h of [...securityLots(s,who)].sort((a,b)=>a.due-b.due)) if(m.cash<0&&securitySell(s,who,h.id))sold=true;
  if(sold)say(s,who==='co'?'The company sold bonds or notes to cover a cash shortage.':'Your broker sold bonds or notes to cover a cash shortage.','bad');
}
// Keep delegation inside the CIO's ordinary spending limit and cash reserve.
EXEC.cio.jobs.securities=['Government and corporate debt','Invests spare cash in short notes and investment-grade bonds; keeps up to 3% of company worth in this account.'];
DO.cio.securities=(s,x)=>{
  if(s.week%13!==5||!calm_(s))return;
  const c=loose(s),room=worth(s)*.03-securityValue(s,'co');if(c<investFloor(s)||room<1e4)return;
  const amount=Math.floor(Math.min(c*.05,room,soloMax(s,x),execLeft(s,x))/1e4)*1e4;
  const k=s.econ.k===3?'n13':s.week%2?'g2':'ca';
  if(amount>=1e4&&may(s,x,amount)&&securityBuy(s,'co',k,amount)){spend(s,x,amount);note_(s,x,`bought ${securityName(k)} debt`,amount);}
};

OPEN.securities=OPEN.stocks; LOCK.securities=LOCK.stocks;
