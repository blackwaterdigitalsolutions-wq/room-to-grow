import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
test('an otherwise strong acquisition with a losing quarter cannot earn the bonus loan', () => {
 const s=ready({hotels:5,week:100,cash:2e7,debt:0}); const h=G.mine(s)[0]; h.hist=Array(52).fill(50000); const price=G.value(h);
 const strong=G.loanTerms(s,[h],price); h.hist.splice(-13,13,...Array(13).fill(-1000)); const weak=G.loanTerms(s,[h],price);
 assert.equal(strong.recentLoss,false); assert.equal(weak.recentLoss,true); assert.equal(weak.more,0); assert.ok(weak.most<=strong.most);
 h.hist=Array(12).fill(-1000); assert.equal(G.loanTerms(s,[h],price).recentLoss,false);
});
