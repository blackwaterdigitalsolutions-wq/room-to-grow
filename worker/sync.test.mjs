import test from 'node:test'; import assert from 'node:assert/strict';
import worker from './index.js'; import { fakeDb } from './fake-db.mjs';

const env = () => ({ DB: fakeDb(), ASSETS: { fetch: async () => new Response('game') } });
const call = (e, method, code, body) => worker.fetch(new Request('https://game.example/api/save', {
  method, headers: { 'x-sync-code': code, 'content-type': 'application/json', ...(body ? { 'content-length': String(JSON.stringify(body).length) } : {}) },
  body: body ? JSON.stringify(body) : undefined,
}), e);
const CODE = 'RTG-7K2P-9QX4-M3ND';

test('sync code round trip: push, pull, conflict, delete', async () => {
  const e = env();
  assert.equal((await call(e, 'GET', CODE)).status, 404);
  const put = await call(e, 'PUT', CODE, { base: 0, data: { slots: { 1: { week: 9 } }, slot: 1 } });
  assert.equal(put.status, 200);
  const { updated } = await put.json();
  const got = await (await call(e, 'GET', CODE)).json();
  assert.equal(got.data.slots[1].week, 9);
  assert.equal(got.updated, updated);
  assert.equal((await call(e, 'PUT', CODE, { base: 0, data: { slots: {} } })).status, 409);
  assert.equal((await call(e, 'PUT', CODE, { base: updated, data: { slots: { 1: { week: 10 } }, slot: 1 } })).status, 200);
  assert.equal((await call(e, 'DELETE', CODE)).status, 204);
  assert.equal((await call(e, 'GET', CODE)).status, 404);
});

test('bad codes and bad bodies are refused, code itself is never stored', async () => {
  const e = env();
  assert.equal((await call(e, 'GET', 'nope')).status, 400);
  assert.equal((await call(e, 'PUT', CODE, { base: 'x', data: {} })).status, 400);
  for (const slots of [undefined, 'x', { 4: { week: 1 } }, { 1: 'junk' }, { 1: { pad: 'x' } }, { 1: null, 2: { week: null } }]) assert.equal((await call(e, 'PUT', CODE, { base: 0, data: { slots } })).status, 400, 'only games are kept');
  await call(e, 'PUT', CODE, { base: 0, data: { slots: {} } });
  assert.equal([...e.DB.rows.keys()].some(k => k.includes('7K2P')), false);
});

test('three ten-year games in fifteen cities fit, and a silly size does not', async () => {
  const e = env(), put = n => call(e, 'PUT', CODE, { base: 0, data: { slots: { 1: { week: 9, pad: 'x'.repeat(n) } } } });
  assert.equal((await put(16e5)).status, 413); assert.equal((await put(6e5)).status, 200);
});

test('two devices that save at the same moment: one wins, the other is told', async () => {
  const e = env(), save = (base, week) => call(e, 'PUT', CODE, { base, data: { slots: { 1: { week } } } }), pair = async base => { e.DB.meet = 2; return (await Promise.all([save(base, 10), save(base, 20)])); };
  const first = await pair(0); assert.deepEqual(first.map(r => r.status).sort(), [200, 409]);
  const base = (await first.find(r => r.status === 200).json()).updated, next = await pair(base); assert.deepEqual(next.map(r => r.status).sort(), [200, 409]);
  const [won, lost] = [next.find(r => r.status === 200), next.find(r => r.status === 409)].map(r => r.json()); assert.equal((await won).updated, (await lost).updated); assert.ok((await won).updated > base);
});
