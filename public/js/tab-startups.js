// Startup prospectus: rules supply all offers, ownership and financial numbers.
TABS.startups = U => {
  let who='me', selected=0;
  const pct=x=>(x*100).toFixed(1)+'%', date=w=>'Year '+Math.ceil(w/52)+', week '+((w-1)%52+1);
  const cash=s=>who==='co'?s.co.you.cash:s.me.cash, holding=c=>c[who];
  const row=(s,c)=>U.item(startupName(c),startupType(c)[1]+'. '+STARTUP_ROUNDS[c.round]+'. '+(s.week<c.open?'Accepting investments':'Round closed')+(holding(c).n?' | You hold '+pct(holding(c).n/c.total):''),U.btn('Prospectus','ventureopen',c.id));
  const detail=(s,c)=>{
    const h=holding(c),t=startupType(c),r=c.rounds.at(-1),offers=startupOffers(s,c,who);
    const asset=c.cash,liab=c.debt,risk=startupRisk(c);
    return U.btn('Back to startups','ventureback','',false,'back')+
      '<h2>'+startupName(c)+'</h2><p>'+t[1]+'. Led by '+t[2]+'. Founded '+date(c.at)+'.</p>'+
      U.sec('money',STARTUP_ROUNDS[c.round],s.week<c.open?'Open for '+U.wks(c.open-s.week):'Not raising money')+
      U.figs([['Worth before this round',U.usd(r.pre)],['They are raising',U.usd(r.raise)],[who==='me'?'You own':'Your company owns',pct(h.n/c.total)]])+
      (offers.length?'<p class="soft">You could lose all of it. Every new round makes more shares, so your part shrinks unless you put in more. You and your company together can own up to half. If it goes public, whatever you two hold over a quarter is sold at the first price.</p>'+U.figs([['Goes under',pct(risk.fail)],['Gets bought',pct(risk.sale)],['Goes public',pct(risk.ipo)],['Pays back on average',risk.multiple.toFixed(2)+'x']])+'<p class="soft">These are guesses. If it goes under you get nothing. If it gets bought you get back what you paid. If it goes public you can still lose money.</p>'+
        U.moneySlider(`startup-${c.id}-${who}`,Math.ceil(startupMax(s,c,who)),x=>{const p=startupPlan(s,c,who,x);return p?U.figs([['Shares',p.n.toLocaleString('en-US')],[who==='me'?'You would own':'It would own',pct(p.post)]])+U.moneyBtn(p.why==='board'?'Board approval needed':'Invest '+U.usd(p.cost),'ventureamount',x,!!p.why,'go full',p.cost,who)+(p.why==='board'?U.btn('Go to the board','toboard'):''):U.empty('Pick an amount.');},{min:Math.ceil(startupRoundPrice(c)),initial:Math.ceil(offers[0].cost),who,label:'Invest'})+
        offers.map(p=>U.item(pct(p.pct)+' stake',p.n.toLocaleString('en-US')+' shares. '+(who==='me'?'You':'It')+' would own '+pct(p.post)+'.',U.moneyBtn(p.why==='allocation'?'None left':U.usd(p.cost)+(p.why==='cash'?' - short':p.why==='board'?' - board approval':''),'venturebuy',p.i,!!p.why,'',p.cost,who))).join('')+
        (offers.some(p=>p.why==='board')?U.btn('Go to the board','toboard'):''):'<p>Their next news is in '+U.wks(Math.max(0,c.next-s.week))+'.</p>')+
      U.sec('people','Business strengths')+STARTUP_STRENGTHS.map((n,i)=>'<div class="lab"><span>'+n+'</span><b>'+c.str[i]+' / 5</b></div>').join('')+
      U.sec('money','Balance sheet')+U.figs([['Cash assets',U.usd(asset)],['Debt',U.usd(liab)],['Book equity',U.usd(asset-liab)]])+
      U.sec('money','Quarterly results')+(c.quarters.length?'<dl class="deal">'+c.quarters.slice(-4).reverse().map(q=>'<dt>'+date(q.w)+'</dt><dd>Revenue '+U.usd(q.rev)+'<br/>Profit '+U.usd(q.profit)+'</dd>').join('')+'</dl>':U.empty('The first quarterly results are due soon.'))+
      U.sec('money','Funding history')+'<dl class="deal">'+[...c.rounds].reverse().map(q=>'<dt>'+STARTUP_ROUNDS[q.r]+'<small> '+date(q.w)+'</small></dt><dd>'+U.usd(q.raise)+' raised</dd>').join('')+'</dl>'+
      U.sec('people','Largest shareholders')+[['Founders',1e6],['Funding syndicate',c.total-1e6-c.me.n-c.co.n],['You',c.me.n],['Your company',c.co.n]].filter(a=>a[1]>0).sort((a,b)=>b[1]-a[1]).map(([n,v])=>'<div class="lab"><span>'+n+'</span><b>'+pct(v/c.total)+'</b></div>').join('');
  };
  return {show:(w,i)=>{ if(['me','co'].includes(w))who=w; selected=startupAt(U.S,i)?i:0; },html:()=>{
    const s=U.S,c=startupAt(s,selected),legacy=s.vc;
    const selector=U.seg('ventureowner',['Your money','Company money'],who,['me','co']);
    if(c)return selector+detail(s,c);
    return selector+U.figs([[who==='me'?'Your own cash':'Company cash',U.usd(cash(s))],['In startups',U.usd(startupValue(s,who))]])+
      U.sec('money','Startup exchange',startupList(s).length+' companies')+
      (startupList(s).map(c=>row(s,c)).join('')||U.empty('New founders arrive every few weeks.'))+
      (who==='me'&&legacy.offers.length?U.sec('money','Previous offers')+legacy.offers.map(o=>U.item(U.esc(o.n||'Startup'),U.esc(o.d||'Existing offer'),U.moneyBtn(U.usd(o.ask),'vcin',o.id,s.me.cash<o.ask,'',o.ask,'me'))).join(''):'')+
      (who==='me'&&legacy.held.length?U.sec('money','Previous investments')+legacy.held.map(h=>'<div class="lab"><span>'+U.esc(h.n||'Startup')+'</span><b>'+U.usd(h.in)+'</b></div>').join(''):'')+
      (startupSymbols(s).length?U.sec('money','Companies that went public')+startupSymbols(s).slice(-5).reverse().map(y=>U.item(startupStock(s,y).n,y+' - '+U.usd(priceOf(s,y)),U.btn('Shares','go','stocks'))).join(''):'');
  },act:{
    ventureowner:v=>{if(['me','co'].includes(v))who=v;},
    ventureopen:v=>{if(startupAt(U.S,+v)){selected=+v;U.$('body').scrollTop=0;}},
    ventureback:()=>{selected=0;U.$('body').scrollTop=0;},
    ventureamount:v=>{if(startupInvestAmount(U.S,selected,who,+v))U.sfx.deal();else U.sfx.down();},
    venturebuy:v=>{if(startupInvest(U.S,selected,who,+v))U.sfx.deal();else U.sfx.down();}
  }};
};
