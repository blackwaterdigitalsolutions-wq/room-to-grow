// Exchange lending. The quotes and cash flows are calculated in securities.js.
TABS.securities = U => {
  let who='me', key='g2';
  const id=()=>`security-${who}-${key}`;
  const rate=n=>(n*100).toFixed(2)+'%', term=c=>c.term<104?c.term+' weeks':c.term/52+' years';
  const title=k=>securityName(k)+' - '+term(SECURITY[k])+(SECURITY[k].grade?' ('+SECURITY[k].grade+')':'');
  const holding=(s,h)=>{
    const c=SECURITY[h.k], q=securitySaleQuote(s,who,h.id);
    return '<article class="cert" id="security-lot-'+h.id+'" tabindex="-1"><div class="lab"><b>'+title(h.k)+'</b><b>'+U.usd(h.face*securityPrice(s,h))+'</b></div>'+
      U.figs([['You get back',U.usd(h.face)],['In',U.wks(Math.max(0,h.due-s.week))],['Pays a year',rate(h.coupon)]])+
      '<p>'+ (c.short?'Pays '+U.usd(h.face*h.coupon*c.term/52)+' in interest at the end, before tax.':'Pays '+U.usd(h.face*h.coupon/52)+' a week before tax.'+(h.missed?' Payments they missed: '+h.missed+'.':''))+'</p>'+
      '<div class="row">'+(c.short?U.btn(h.roll?'Auto-renew: on':'Auto-renew: off','secroll',h.id):'')+U.btn('Sell for '+U.usd(q.net),'secsell',h.id)+'</div></article>';
  };
  return {show:(w,i)=>{ if(['me','co'].includes(w))who=w; const h=securityLots(U.S,who).find(h=>h.id===i); if(h)key=h.k; },html:()=>{
    const s=U.S,c=SECURITY[key],mine=who==='me',held=securityValue(s,who);
    return U.seg('secowner',['Your money','Company money'],who,['me','co'])+
      (held?'<div class="lab"><span>'+(mine?'You hold':'The company holds')+'</span><b>'+U.usd(held)+' in bonds and notes</b></div>':'')+
      '<h3 id="security-purchase">Buy with '+(mine?'your own cash':'company cash')+'</h3><p><b>'+title(key)+'</b></p>'+
      U.moneySlider(id(),Math.min(1e15,securityPurse(s,who).cash),x=>{const p=securityPlan(s,who,key,x);return p?U.figs([[c.short?'Interest at the end':'Pays '+(mine?'you':'the company')+' each week',U.usd(p.interest)],['You get it back in',term(c)]])+U.moneyBtn(p.why==='board'?'Board approval needed':p.why==='limit'?'Holding limit reached':'Buy '+U.usd(p.face),'secbuy',x,!!p.why,'go full',p.face,who)+(p.why==='board'?U.btn('Go to the board','toboard'):''):U.empty('The smallest you can buy is $100.');},{min:100,initial:Math.max(100,Math.floor(Math.max(0,securityPurse(s,who).cash)*.05)),who,label:'Buy'})+
      '<h3>New issues</h3><p class="soft">When rates go up, the bonds you hold are worth less, and the long ones drop the most. Short notes always give your money back, but pay interest only at the end. Selling a bond early costs 0.4%. A company can miss a payment or never pay you back.</p>'+
      SECURITY_GROUPS.map(([label,keys])=>'<h3>'+label+'</h3>'+(keys.every(k=>securityYield(s,k)===securityYield(s,keys[0]))?'<p class="soft">All of these pay the same rate a year. A longer one keeps today\'s rate for longer.</p>':'')+'<div class="papers" role="group" aria-label="'+label+'">'+keys.map(k=>'<button data-a="secsel" data-v="'+k+'" aria-pressed="'+(k===key)+'"><b>'+securityName(k)+'</b><b class="at">'+rate(securityYield(s,k))+'</b><span>'+term(SECURITY[k])+(SECURITY[k].grade?', rated '+SECURITY[k].grade:'')+'</span><span class="at">a year</span></button>').join('')+'</div>').join('')+
      '<h3>Your holdings</h3>'+ (securityLots(s,who).map(h=>holding(s,h)).join('')||U.empty('No bonds or notes held.'));
  },act:{
    secowner:v=>{if(['me','co'].includes(v))who=v;},
    secsel:v=>{if(Object.hasOwn(SECURITY,v)){key=v;requestAnimationFrame(()=>U.$('security-purchase')?.scrollIntoView({block:'start'}));}},
    secbuy:v=>{if(securityBuy(U.S,who,key,+v))U.sfx.deal();else U.sfx.down();},
    secsell:v=>{if(securitySell(U.S,who,+v))U.sfx.deal();else U.sfx.down();},
    secroll:v=>{securityRoll(U.S,who,+v);}
  }};
};
