import test from 'node:test'; import assert from 'node:assert/strict';
import worker from './index.js';

import { sqliteDb } from '../test/tools/sync-db.mjs';

const env = () => ({ DB: sqliteDb(), ASSETS: { fetch: async () => new Response('game') } });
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
  assert.equal(e.DB.db.prepare('SELECT code_hash FROM saves').all().some(r => r.code_hash.includes('7K2P')), false);
});

test('three games of 1,351 weeks fit, and more than one database row holds does not', async () => {
  const e = env(), put = n => call(e, 'PUT', CODE, { base: 0, data: { slots: { 1: { week: 9, pad: 'x'.repeat(n) } } } });
  assert.equal((await put(2e6)).status, 413); assert.equal((await put(3 * 574e3)).status, 200);
});

const push = (e, base, week) => call(e, 'PUT', CODE, { base, data: { slots: { 1: { week }, 2: null, 3: null }, slot: 1 } });
const pull = async e => (await call(e, 'GET', CODE)).json();
function meet(e) {
  let release, waiting = 0;
  const gate = new Promise(resolve => { release = resolve; });
  e.DB.beforeRun = async () => { if (++waiting === 2) { e.DB.beforeRun = null; release(); } await gate; };
}

test('two simultaneous first writes: exactly one creates the code', async () => {
  const e = env(); meet(e);
  const results = await Promise.all([push(e, 0, 12), push(e, 0, 27)]);
  assert.deepEqual(results.map(r => r.status).sort(), [200, 409]);
  const winner = results[0].ok ? 12 : 27, got = await pull(e);
  assert.equal(got.data.slots[1].week, winner);
  for (const r of results) assert.equal((await r.json()).updated, got.updated);
});

test('two simultaneous updates: one succeeds, the loser must pull before retrying', async t => {
  t.mock.method(Date, 'now', () => 1000);
  const e = env(), initial = await (await push(e, 0, 9)).json();
  meet(e);
  const results = await Promise.all([push(e, initial.updated, 12), push(e, initial.updated, 27)]);
  assert.deepEqual(results.map(r => r.status).sort(), [200, 409]);
  const got = await pull(e);
  assert.equal(got.data.slots[1].week, results[0].ok ? 12 : 27);
  assert.equal(got.updated, initial.updated + 1, 'new revision even at the same millisecond');
  for (const r of results) assert.equal((await r.json()).updated, got.updated);
  assert.equal((await push(e, initial.updated, 40)).status, 409);
  const fresh = await push(e, got.updated, 41);
  assert.equal(fresh.status, 200);
  assert.equal((await fresh.json()).updated, got.updated + 1);
  assert.equal((await pull(e)).data.slots[1].week, 41);
});

test('deleting a code erases the data and prevents stale or first writes from reviving it', async () => {
  const e = env(), { updated } = await (await push(e, 0, 9)).json();
  assert.equal((await call(e, 'DELETE', CODE)).status, 204);
  assert.equal((await call(e, 'GET', CODE)).status, 404);
  const retired = e.DB.db.prepare('SELECT data, updated FROM saves').get();
  assert.equal(retired.data, 'null');
  for (const base of [0, updated, retired.updated]) assert.equal((await push(e, base, 99)).status, 409);
  assert.equal((await call(e, 'DELETE', CODE)).status, 204, 'delete is idempotent');
  assert.equal((await call(e, 'GET', CODE)).status, 404);
  const absent = env();
  assert.equal((await push(absent, updated, 99)).status, 409, 'old client after a legacy physical delete');
  assert.equal((await call(absent, 'DELETE', CODE)).status, 204);
  assert.equal((await push(absent, 0, 99)).status, 409, 'delete before a delayed first write');
});
