import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('listing hint identifies what is missing and tells eligible players to go public',()=>{
  const low=ready({week:100,hotels:1,cash:0,debt:1e6});
  assert.match(G.goalHint(low,11),/net worth/);assert.match(G.goalHint(low,11),/3 more hotels/);
  const rich=ready({week:100,hotels:1,cash:2e7});
  assert.doesNotMatch(G.goalHint(rich,11),/net worth/);assert.match(G.goalHint(rich,11),/3 more hotels/);
  const eligible=ready({week:100,hotels:4,cash:2e7});assert.equal(G.canList(eligible),true);assert.match(G.goalHint(eligible,11),/Go public/);
  eligible.pub.on=true;assert.match(G.goalHint(eligible,11),/company is public/);
  assert.equal(G.GO[11].t,'Take the company public');
});
