import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('old saves hydrate event history; recent events repeat only when no fresh eligible type remains',()=>{
  const s=ready({week:25,hotels:4,cash:1e8,cond:55,rep:75});delete s.evSeen;delete s.evDue;delete s.birthdayCount;
  const t=G.migrate(JSON.parse(JSON.stringify(s)));assert.deepEqual(t.evSeen,{});assert.deepEqual(t.evDue,{});assert.equal(t.birthdayCount,0);
  let seen=0;for(let w=0;w<130;w++){t.ev=null;t.over=null;t.co.you.cash=1e8;const before={...t.evSeen},last=t.lastEv;G.step(t);for(const [i,at] of Object.entries(t.evSeen)){if(before[i]===at)continue;if(before[i]!==undefined&&at-before[i]<40){
      const fresh=G.EV.filter((e,k)=>!e.skip&&k!==Number(i)&&k!==last&&!(before[k]>at-40)&&e.f({...t}));
      assert.equal(fresh.length,0,'recent event replaced an eligible fresh one');
    }seen++;}assert.equal(Object.values(t.evDue).reduce((a,b)=>a+b,0),0);}
  assert.ok(seen>=3,'several random events drawn');
  const restored=G.migrate(JSON.parse(JSON.stringify(t)));assert.deepEqual(restored.evSeen,t.evSeen);assert.deepEqual(restored.evDue,t.evDue);
});
test('birthday card no longer gives the same named guest a fixed age or room',()=>{
  const s=ready({week:40,hotels:2}),h=G.mine(s)[0],i=G.EVI('A regular has a birthday');s.ev={i,h:h.id};s.birthdayCount=1;
  const a=G.evView(s).b;s.week+=41;s.ev.h=G.mine(s)[1].id;s.birthdayCount++;const b=G.evView(s).b;
  assert.notEqual(a.split(',')[0],b.split(',')[0]);
  const saved=G.migrate(JSON.parse(JSON.stringify(s)));assert.equal(G.evView(saved).b,b);
  assert.notEqual(a,b);assert.doesNotMatch(a+b,/Abernathy|eighty|room 9/);
  const choices=G.evView(s).c; assert.match(choices[0][0],/^Throw a birthday party,/);
  assert.equal(choices[1][0],'Leave a card in the room');
  const guest=G.mine(s)[1],cash=s.co.you.cash,rep=guest.rep;
  G.resolve(s,0);assert.equal(s.co.you.cash,cash-guest.rooms*25);assert.equal(guest.rep,Math.min(100,rep+3));
});

test('exhausted event history allows a call; a fresh possible type takes priority',()=>{
  for (const fresh of [false,true]) {
    const s=ready({week:25,hotels:4,cash:1e8,cond:55,rep:75});
    s.ev=null; s.quiet=6;
    s.evSeen=Object.fromEntries(G.EV.map((_,i)=>[i,s.week]));
    const i=G.EVI('The power is out');
    s.lastEv=G.EVI('A school trip');
    if(fresh) delete s.evSeen[i];
    const before={...s.evSeen};
    G.step(s);
    const picked=Object.entries(s.evSeen).filter(([k,w])=>before[k]!==w);
    assert.equal(picked.length,1,'forced quiet-week decision');
    if(fresh) assert.equal(Number(picked[0][0]),i);
  }
});

test('cooldown substitutions repay underrepresented eligible types before overplayed ones',()=>{
  const s=ready({week:25,hotels:4,cash:1e8,cond:55,rep:75});
  s.ev=null; s.quiet=6;
  s.evSeen=Object.fromEntries(G.EV.map((_,i)=>[i,s.week]));
  const owed=G.EVI('The power is out'), other=G.EVI('A travel writer checked in');
  s.lastEv=G.EVI('A school trip');
  delete s.evSeen[owed]; delete s.evSeen[other];
  s.evDue={[owed]:3,[other]:-3};
  G.step(s);
  assert.equal(s.lastEv,owed);
  assert.equal(Object.values(s.evDue).reduce((a,b)=>a+b,0),0);
  assert.ok((s.evDue[owed] || 0)<=3);
  const invalid=G.migrate({...JSON.parse(JSON.stringify(s)),evDue:{[owed]:2,[other]:-2,999:3,foo:4}});
  assert.deepEqual(invalid.evDue,{[owed]:2,[other]:-2});
});

test('a newly drawn birthday advances the guest exactly once and persists through reload',()=>{
  const s=ready({week:25,hotels:4,cash:1e8,cond:55,rep:75});
  const i=G.EVI('A regular has a birthday');s.ev=null;s.quiet=6;
  s.evSeen=Object.fromEntries(G.EV.map((_,k)=>[k,s.week]));delete s.evSeen[i];
  s.lastEv=G.EVI('A school trip');s.birthdayCount=10;G.step(s);
  assert.equal(s.ev.i,i);assert.equal(s.birthdayCount,11);
  const name=G.evView(s).b;assert.equal(G.evView(s).b,name);assert.equal(s.birthdayCount,11);
  const old=JSON.parse(JSON.stringify(s));delete old.birthdayCount;
  assert.equal(G.migrate(old).birthdayCount,1);
});
