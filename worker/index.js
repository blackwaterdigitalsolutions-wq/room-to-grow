// Serves the game from /public and records anonymous play stats in D1.
const KINDS = new Set(['start', 'week', 'win', 'time', 'bust', 'fired', 'retire', 'leave']);
const LEVELS = new Set(['easy', 'normal', 'hard']), STORIES = new Set(['starlite', 'mess', 'snow']);
const int = (v, lo, hi) => Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : null;

export function check(b) {
  if (!b || typeof b !== 'object' || !KINDS.has(b.kind) || typeof b.session !== 'string' || !/^[\w-]{8,40}$/.test(b.session)) return null;
  const e = { session: b.session, kind: b.kind, week: int(b.week, 0, 5000), hotels: int(b.hotels, 0, 60), worth: int(b.worth, -1e10, 1e12), level: LEVELS.has(b.level) ? b.level : null, story: STORIES.has(b.story) ? b.story : null, visit: int(b.visit, 1, 1e5), day: int(b.day, 0, 20000) };
  return e.week === null ? null : e;
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname !== '/api/event') return url.pathname.startsWith('/api/') ? new Response('Not found', { status: 404 }) : env.ASSETS.fetch(req);
    if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });
    if (env.EVENT_LIMITER) { const { success } = await env.EVENT_LIMITER.limit({ key: req.headers.get('cf-connecting-ip') || 'unknown' }); if (!success) return new Response('Too many requests', { status: 429 }); }
    const origin = req.headers.get('origin'); if (origin && origin !== url.origin) return new Response('Forbidden', { status: 403 });
    if (!(Number(req.headers.get('content-length')) <= 2048) || !req.headers.get('content-length')) return new Response('Too large', { status: 413 });
    let e = null; try { e = check(await req.json()); } catch { /* bad JSON */ }
    if (!e) return new Response('Bad request', { status: 400 });
    try { await env.DB.prepare('INSERT INTO events (session, kind, week, hotels, worth, level, story, visit, day) VALUES (?,?,?,?,?,?,?,?,?)').bind(e.session, e.kind, e.week, e.hotels, e.worth, e.level, e.story, e.visit, e.day).run(); }
    catch (err) { console.error(JSON.stringify({ msg: 'event not saved', error: String(err) })); return new Response('Unavailable', { status: 503 }); }
    return new Response(null, { status: 204 });
  }
};
