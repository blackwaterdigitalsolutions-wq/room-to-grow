// Room to Grow: everything that touches the outside world. Save codes, play stats, offline support.
// The rest of the game only talks to HOST, so a different platform can swap this one file.
const HOST = (() => {
  const API = '/api/event', get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
  const today = Math.floor(Date.now() / 864e5), first = +get('rtg-first') || today, visit = (+get('rtg-visits') || 0) + 1; set('rtg-first', first); set('rtg-visits', visit);
  const session = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2); // lives only as long as the page
  const statsOn = () => get('rtg-stats') !== 'off' && !navigator.globalPrivacyControl;
  let last = null;
  function event(kind, s) {
    if (!statsOn() || !/^https?:$/.test(location.protocol) || !s) return;
    const body = JSON.stringify({ session, kind, week: s.week, hotels: s.hotels.filter(h => h.o === 'you').length, worth: Math.round(stake(s)), level: s.level, story: s.scen, visit, day: today - first });
    if (kind === 'leave' && body === last) return; last = body;
    try { if (kind === 'leave' && navigator.sendBeacon) navigator.sendBeacon(API, new Blob([body], { type: 'application/json' })); else fetch(API, { method: 'POST', body, headers: { 'content-type': 'application/json' }, keepalive: true }).catch(() => { }); } catch (e) { }
  }
  const MARK = [2, 5, 10, 14, 26, 52, 104, 156, 209];
  const week = s => { if (s.over) event(s.over, s); else if (MARK.includes(s.week)) event('week', s); };
  // ---------- save codes ----------
  const LIMIT = 3e6;
  async function pack(s) { const z = new Response(new Blob([JSON.stringify(s)]).stream().pipeThrough(new CompressionStream('gzip'))), b = new Uint8Array(await z.arrayBuffer()); let t = ''; for (let i = 0; i < b.length; i += 8192) t += String.fromCharCode(...b.subarray(i, i + 8192)); return 'RTG1.' + btoa(t); }
  async function unpack(code) {
    const c = code.replace(/\s/g, ''); if (!c.startsWith('RTG1.') || c.length > 4e5) throw new Error('Not a save code');
    const b = Uint8Array.from(atob(c.slice(5)), x => x.charCodeAt(0)), r = new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip')).getReader(), parts = []; let n = 0;
    for (; ;) { const { done, value } = await r.read(); if (done) break; n += value.length; if (n > LIMIT) { r.cancel(); throw new Error('Too big'); } parts.push(value); }
    return JSON.parse(await new Blob(parts).text());
  }
  if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
  return { event, week, pack, unpack, statsOn, setStats: on => set('rtg-stats', on ? 'on' : 'off') };
})();
