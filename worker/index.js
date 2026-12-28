// Serves the game from /public and records anonymous play stats in D1.
const KINDS = new Set(['start', 'week', 'win', 'time', 'bust', 'fired', 'sold', 'retire', 'leave']);
const LEVELS = new Set(['easy', 'normal', 'hard']), STORIES = new Set(['starlite', 'mess', 'snow', 'story', 'tycoon']);
const int = (v, lo, hi) => Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : null;

export function check(b) {
  if (!b || typeof b !== 'object' || !KINDS.has(b.kind) || typeof b.session !== 'string' || !/^[\w-]{8,40}$/.test(b.session)) return null;
  const e = { session: b.session, kind: b.kind, week: int(b.week, 0, 5000), hotels: int(b.hotels, 0, 225), worth: int(b.worth, -1e10, 1e12), level: LEVELS.has(b.level) ? b.level : null, story: STORIES.has(b.story) ? b.story : null, visit: int(b.visit, 1, 1e5), day: int(b.day, 0, 20000) };
  return e.week === null ? null : e;
}

// Cloudflare Access guards /stats on the live address only. Preview addresses skip it, so check the login token itself:
// signed by our Access team, meant for this page, and not expired. Anything else is refused.
const part = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), read = s => JSON.parse(new TextDecoder().decode(part(s)));
export async function signedIn(token, env, now = Date.now() / 1000) {
  try {
    if (!token || !env.ACCESS_TEAM || !env.ACCESS_AUD) return false;
    const [h, p, sig, more] = token.split('.'); if (!sig || more !== undefined) return false;
    const head = read(h), body = read(p), team = `https://${env.ACCESS_TEAM}`;
    if (head.alg !== 'RS256' || body.iss !== team || ![].concat(body.aud).includes(env.ACCESS_AUD) || !(body.exp > now) || body.nbf > now + 60) return false;
    const res = await fetch(`${team}/cdn-cgi/access/certs`, { cf: { cacheTtl: 300 } }); if (!res.ok) return false;
    const jwk = (await res.json()).keys.find(k => k.kid === head.kid); if (!jwk) return false;
    const alg = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, key = await crypto.subtle.importKey('jwk', { kty: jwk.kty, n: jwk.n, e: jwk.e }, alg, false, ['verify']);
    return await crypto.subtle.verify(alg, key, part(sig), new TextEncoder().encode(`${h}.${p}`));
  } catch { return false; }
}

async function statsPage(env) {
  const q = async sql => (await env.DB.prepare(sql).all()).results;
  const [kinds, weeks, visits, levels] = await Promise.all([
    q('SELECT kind, count(*) AS n FROM events GROUP BY kind ORDER BY n DESC'),
    q('SELECT max_week, count(*) AS sessions FROM (SELECT session, max(week) AS max_week FROM events GROUP BY session) GROUP BY max_week ORDER BY max_week'),
    q('SELECT visit, count(DISTINCT session) AS sessions FROM events GROUP BY visit ORDER BY visit'),
    q("SELECT coalesce(level,'unknown') AS level, kind, count(*) AS n FROM events WHERE kind IN ('win','bust','fired','sold','retire') GROUP BY level, kind ORDER BY level, kind"),
  ]);
  const table = (title, rows, cols) => `<h2>${title}</h2><table>${rows.map(r => '<tr>' + cols.map(c => `<td>${r[c]}</td>`).join('') + '</tr>').join('') || '<tr><td>No data yet</td></tr>'}</table>`;
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Inn Charge stats</title><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:system-ui;margin:2rem;max-width:40rem}table{border-collapse:collapse;margin-bottom:1.5rem}td{border:1px solid #ccc;padding:.25rem .75rem}</style></head><body><h1>Inn Charge stats</h1>`
    + table('Events by kind', kinds, ['kind', 'n'])
    + table('Where players stop (max week reached)', weeks, ['max_week', 'sessions'])
    + table('Visits', visits, ['visit', 'sessions'])
    + table('Results by difficulty', levels, ['level', 'kind', 'n'])
    + '</body></html>';
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}

const SAVE_MAX = 19e5, CODE = /^RTG-[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$/;
async function codeHash(code) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
export async function saveSync(req, env) {
  const code = (req.headers.get('x-sync-code') || '').toUpperCase();
  if (!CODE.test(code)) return new Response('Bad sync code', { status: 400 });
  const hash = await codeHash(code);
  if (req.method === 'GET') {
    const row = await env.DB.prepare('SELECT data, updated FROM saves WHERE code_hash = ?').bind(hash).first();
    return row && row.data !== 'null' ? Response.json({ data: JSON.parse(row.data), updated: row.updated }) : new Response('Not found', { status: 404 });
  }
  if (req.method === 'DELETE') {
    // Erase the games but retire the hashed code. Even a delayed first write must not revive it.
    await env.DB.prepare("INSERT INTO saves (code_hash, data, updated) VALUES (?, 'null', ?) ON CONFLICT(code_hash) DO UPDATE SET data = 'null', updated = MAX(saves.updated + 1, excluded.updated) WHERE saves.data <> 'null'").bind(hash, Date.now()).run();
    return new Response(null, { status: 204 });
  }
  if (req.method !== 'PUT') return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, PUT, DELETE' } });
  // a long game (week 1351) was 574 KB, and three of those fit. The database holds 2 MB in one row, so this cannot go much higher
  if (!(Number(req.headers.get('content-length')) <= SAVE_MAX) || !req.headers.get('content-length')) return new Response('Too large', { status: 413 });
  let b = null; try { b = await req.json(); } catch { /* bad JSON */ }
  if (!b || typeof b !== 'object' || !b.data || typeof b.data !== 'object' || !Number.isSafeInteger(b.base) || b.base < 0) return new Response('Bad request', { status: 400 });
  // only games go in here: up to three slots, each empty or a game with a week
  const slots = b.data.slots, game = s => s === null || s && typeof s === 'object' && Number.isFinite(s.week);
  if (!slots || typeof slots !== 'object' || !Object.keys(slots).every(k => /^[123]$/.test(k) && game(slots[k]))) return new Response('Bad request', { status: 400 });
  // Never read then write: two devices could pass the same check. Base zero only creates
  // a new code; a nonzero base only replaces that exact live revision. Deleted codes stay retired.
  const updated = Math.max(Date.now(), b.base + 1), data = JSON.stringify(b.data);
  const result = b.base === 0
    ? await env.DB.prepare('INSERT INTO saves (code_hash, data, updated) VALUES (?,?,?) ON CONFLICT(code_hash) DO NOTHING').bind(hash, data, updated).run()
    : await env.DB.prepare("UPDATE saves SET data = ?, updated = ? WHERE code_hash = ? AND updated = ? AND data <> 'null'").bind(data, updated, hash, b.base).run();
  if (!result.meta.changes) {
    const row = await env.DB.prepare('SELECT updated FROM saves WHERE code_hash = ?').bind(hash).first();
    return Response.json({ updated: row?.updated ?? 0 }, { status: 409 });
  }
  return Response.json({ updated });
}

// The iOS/Android app bundles the game and calls this worker cross-origin from
// capacitor://localhost (iOS) or https://localhost (Android). Those two origins, and
// only those, get CORS headers; the web game stays same-origin.
const APP_ORIGINS = new Set(['capacitor://localhost', 'https://localhost']);
const cors = origin => APP_ORIGINS.has(origin) ? { 'access-control-allow-origin': origin, 'access-control-allow-methods': 'GET, PUT, DELETE, POST', 'access-control-allow-headers': 'content-type, x-sync-code', vary: 'origin' } : {};
const withCors = (res, origin) => { const h = cors(origin); if (!Object.keys(h).length) return res; const r = new Response(res.body, res); for (const [k, v] of Object.entries(h)) r.headers.set(k, v); return r; };
const originOk = (origin, url) => !origin || origin === url.origin || APP_ORIGINS.has(origin);

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const origin = req.headers.get('origin');
    if ((url.pathname === '/api/save' || url.pathname === '/api/event') && req.method === 'OPTIONS') {
      return APP_ORIGINS.has(origin) ? new Response(null, { status: 204, headers: cors(origin) }) : new Response('Forbidden', { status: 403 });
    }
    if (url.pathname === '/api/save') {
      if (!originOk(origin, url)) return new Response('Forbidden', { status: 403 });
      if (env.EVENT_LIMITER) { const { success } = await env.EVENT_LIMITER.limit({ key: 'save:' + (req.headers.get('cf-connecting-ip') || 'unknown') }); if (!success) return withCors(new Response('Too many requests', { status: 429 }), origin); }
      try { return withCors(await saveSync(req, env), origin); } catch (err) { console.error(JSON.stringify({ msg: 'save sync failed', error: String(err) })); return withCors(new Response('Unavailable', { status: 503 }), origin); }
    }
    if (url.pathname === '/stats') {
      if (!await signedIn(req.headers.get('cf-access-jwt-assertion'), env)) return new Response('Forbidden', { status: 403 });
      return statsPage(env);
    }
    if (url.pathname !== '/api/event') return url.pathname.startsWith('/api/') ? new Response('Not found', { status: 404 }) : env.ASSETS.fetch(req);
    if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });
    if (env.EVENT_LIMITER) { const { success } = await env.EVENT_LIMITER.limit({ key: req.headers.get('cf-connecting-ip') || 'unknown' }); if (!success) return new Response('Too many requests', { status: 429 }); }
    if (!originOk(origin, url)) return new Response('Forbidden', { status: 403 });
    if (!(Number(req.headers.get('content-length')) <= 2048) || !req.headers.get('content-length')) return new Response('Too large', { status: 413 });
    let e = null; try { e = check(await req.json()); } catch { /* bad JSON */ }
    if (!e) return new Response('Bad request', { status: 400 });
    try { await env.DB.prepare('INSERT INTO events (session, kind, week, hotels, worth, level, story, visit, day) VALUES (?,?,?,?,?,?,?,?,?)').bind(e.session, e.kind, e.week, e.hotels, e.worth, e.level, e.story, e.visit, e.day).run(); }
    catch (err) { console.error(JSON.stringify({ msg: 'event not saved', error: String(err) })); return new Response('Unavailable', { status: 503 }); }
    return withCors(new Response(null, { status: 204 }), origin);
  }
};
