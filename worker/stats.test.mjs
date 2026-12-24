import test from 'node:test'; import assert from 'node:assert/strict';
import worker, { signedIn } from './index.js';

const TEAM = 'team.example.com', env = { ACCESS_TEAM: TEAM, ACCESS_AUD: 'stats-page', DB: { prepare: () => ({ all: async () => ({ results: [] }) }) } };
const alg = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) };
const ours = await crypto.subtle.generateKey(alg, true, ['sign', 'verify']), other = await crypto.subtle.generateKey(alg, true, ['sign', 'verify']);
const jwk = { ...await crypto.subtle.exportKey('jwk', ours.publicKey), kid: 'k1' }, b64 = x => Buffer.from(x).toString('base64url'), soon = Date.now() / 1000 + 600;
async function token(body = {}, { key = ours, head = {} } = {}) { const t = [{ alg: 'RS256', kid: 'k1', ...head }, { iss: `https://${TEAM}`, aud: ['stats-page'], exp: soon, ...body }].map(x => b64(JSON.stringify(x))).join('.'); return `${t}.${b64(await crypto.subtle.sign(alg, key.privateKey, new TextEncoder().encode(t)))}`; }
globalThis.fetch = async u => { assert.equal(u, `https://${TEAM}/cdn-cgi/access/certs`); return Response.json({ keys: [jwk] }); };

test('a real Access login opens the stats page', async () => {
  assert.equal(await signedIn(await token(), env), true);
  const r = await worker.fetch(new Request('https://game.example/stats', { headers: { 'cf-access-jwt-assertion': await token() } }), env); assert.equal(r.status, 200); assert.match(await r.text(), /Room to Grow stats/);
});
test('made-up, stolen, expired or unsigned logins are refused', async () => {
  const [h, , sig] = (await token()).split('.');
  for (const [why, t] of Object.entries({ missing: null, junk: 'test', 'wrong key': await token({}, { key: other }), expired: await token({ exp: soon - 9999 }), 'no expiry': await token({ exp: undefined }), 'another page': await token({ aud: ['crm'] }), 'another team': await token({ iss: 'https://evil.example.com' }), 'alg none': await token({}, { head: { alg: 'none' } }), 'unknown key': await token({}, { head: { kid: 'k2' } }), 'edited body': `${h}.${b64(JSON.stringify({ iss: `https://${TEAM}`, aud: ['stats-page'], exp: soon + 1 }))}.${sig}` })) assert.equal(await signedIn(t, env), false, why);
  const r = await worker.fetch(new Request('https://game.example/stats', { headers: { 'cf-access-jwt-assertion': 'test' } }), env); assert.equal(r.status, 403);
});
test('with no login configured, as on previews, the page stays shut', async () => { assert.equal(await signedIn(await token(), { DB: env.DB }), false); });
