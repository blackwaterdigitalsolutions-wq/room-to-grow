// Exchange lending. The quotes and cash flows are calculated in securities.js.
TABS.securities = U => {
  let who='me', key='g2', size=5;
  const id=()=>`security-${who}-${key}`;
  const rate=n=>(n*100).toFixed(2)+'%', term=c=>c.term<104?c.term+' weeks':c.term/52+' years';
  const title=k=>securityName(k)+' - '+term(SECURITY[k])+(SECURITY[k].grade?' ('+SECURITY[k].grade+')':'');
  const amount=s=>Math.floor(Math.max(0,securityPurse(s,who).cash)*size/100);
  const holding=(s,h)=>{
    const c=SECURITY[h.k], q=securitySaleQuote(s,who,h.id);
    return '<article class="cert" id="security-lot-'+h.id+'" tabindex="-1"><div class="lab"><b>'+title(h.k)+'</b><b>'+U.usd(h.face*securityPrice(s,h))+'</b></div>'+
      U.figs([['Principal',U.usd(h.face)],['Fixed rate',rate(h.coupon)],['Matures in',U.wks(Math.max(0,h.due-s.week))],['Cash at sale',U.usd(q.net)]])+
      '<p>'+ (c.short?'At maturity: '+U.usd(h.face*h.coupon*c.term/52)+' interest before tax.':'Weekly coupon: '+U.usd(h.face*h.coupon/52)+' before tax.'+(h.missed?' Missed coupons: '+h.missed+'.':''))+'</p>'+
      '<div class="row">'+(c.short?U.btn(h.roll?'Auto-renew: on':'Auto-renew: off','secroll',h.id):'')+U.btn('Sell for '+U.usd(q.net),'secsell',h.id)+'</div></article>';
  };
  return {show:(w,i)=>{ if(['me','co'].includes(w))who=w; const h=securityLots(U.S,who).find(h=>h.id===i); if(h)key=h.k; },html:()=>{
    const s=U.S,c=SECURITY[key];
    return U.seg('secowner',['Your money','Company money'],who,['me','co'])+
      U.figs([['Available cash',U.usd(securityPurse(s,who).cash)],['Bonds and notes held',U.usd(securityValue(s,who))]])+
      '<h3 id="security-purchase">Buy with '+(who==='me'?'your money':'company money')+'</h3><p><b>'+title(key)+'</b></p><p class="soft">Choose an exact amount or a quick percentage. Select a different bond below.</p>'+U.seg('secsize',['1%','5%','10%','25%','All'],size,[1,5,10,25,100])+
      U.moneySlider(id(),Math.min(1e15,securityPurse(s,who).cash),x=>{const p=securityPlan(s,who,key,x);return p?U.figs([['Purchase at par',U.usd(p.face)],['Annual rate',rate(p.coupon)],[c.short?'Interest at maturity':'Weekly coupon',U.usd(p.interest)],['Term',term(c)]])+U.moneyBtn(p.why==='board'?'Board approval needed':p.why==='limit'?'Holding limit reached':'Buy '+U.usd(p.face),'secbuy',x,!!p.why,'go full',p.face,who)+(p.why==='board'?U.btn('Go to the board','toboard'):''):U.empty('Minimum purchase: $100.');},{min:100,initial:Math.max(100,amount(s))})+
      '<h3>New issues</h3><p class="soft">Rates follow the central bank. Bond prices can fall when rates rise; longer bonds move more. Short notes repay at face value, even if sold early, but earn interest only at maturity. Bonds cost 0.4% to sell. Corporate borrowers may miss payments or default.</p>'+
      SECURITY_GROUPS.map(([label,keys])=>'<h3>'+label+'</h3>'+(keys.every(k=>securityYield(s,k)===securityYield(s,keys[0]))?'<p class="soft">All of these pay the same rate a year. A longer one keeps today\'s rate for longer.</p>':'')+'<div class="papers" role="group" aria-label="'+label+'">'+keys.map(k=>'<button data-a="secsel" data-v="'+k+'" aria-pressed="'+(k===key)+'"><b>'+securityName(k)+'</b><b class="at">'+rate(securityYield(s,k))+'</b><span>'+term(SECURITY[k])+(SECURITY[k].grade?', rated '+SECURITY[k].grade:'')+'</span><span class="at">a year</span></button>').join('')+'</div>').join('')+
      '<h3>Your holdings</h3>'+ (securityLots(s,who).map(h=>holding(s,h)).join('')||U.empty('No bonds or notes held.'));
  },act:{
    secowner:v=>{if(['me','co'].includes(v))who=v;},
    secsel:v=>{if(Object.hasOwn(SECURITY,v)){key=v;requestAnimationFrame(()=>U.$('security-purchase')?.scrollIntoView({block:'start'}));}},
    secsize:v=>{if([1,5,10,25,100].includes(+v)){size=+v;U.moneySet(id(),amount(U.S));}},
    secbuy:v=>{if(securityBuy(U.S,who,key,+v))U.sfx.deal();else U.sfx.down();},
    secsell:v=>{if(securitySell(U.S,who,+v))U.sfx.deal();else U.sfx.down();},
    secroll:v=>{securityRoll(U.S,who,+v);}
  }};
};
