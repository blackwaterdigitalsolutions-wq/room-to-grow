// Room to Grow: everything that touches the outside world. Save codes, play stats, offline support.
// The rest of the game only talks to HOST, so a different platform can swap this one file.
const HOST = (() => {
  // In the iOS/Android app the game files are bundled, so API calls go to the live worker.
  // On the web they stay same-origin. Capacitor serves the app from capacitor://localhost (iOS).
  const APP = location.protocol === 'capacitor:' || (location.hostname === 'localhost' && !!window.Capacitor);
  const BASE = APP ? 'https://room-to-grow.blackwaterdigitalsolutions.workers.dev' : '';
  const API = BASE + '/api/event', get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { } };
  const today = Math.floor(Date.now() / 864e5), first = +get('rtg-first') || today, visit = (+get('rtg-visits') || 0) + 1; set('rtg-first', first); set('rtg-visits', visit);
  const session = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2); // lives only as long as the page
  const statsOn = () => get('rtg-stats') !== 'off' && !navigator.globalPrivacyControl;
  let last = null;
  function event(kind, s) {
    if (!statsOn() || !(APP || /^https?:$/.test(location.protocol)) || !s) return;
    const body = JSON.stringify({ session, kind, week: s.week, hotels: s.hotels.filter(h => h.o === 'you').length, worth: Math.round(stake(s)), level: s.level, story: s.mode === 'classic' ? s.scen : s.mode, visit, day: today - first });
    if (kind === 'leave' && body === last) return; last = body;
    try { if (kind === 'leave' && navigator.sendBeacon) navigator.sendBeacon(API, new Blob([body], { type: 'application/json' })); else fetch(API, { method: 'POST', body, headers: { 'content-type': 'application/json' }, keepalive: true }).catch(() => { }); } catch (e) { }
  }
  const MARK = [2, 5, 10, 14, 26, 52, 104, 156, 209];
  const week = s => { if (s.over) event(s.over, s); else if (MARK.includes(s.week)) event('week', s); };
  // ---------- save codes ----------
  const LIMIT = 3e6;
  async function pack(s) { const z = new Response(new Blob([JSON.stringify(s)]).stream().pipeThrough(new CompressionStream('gzip'))), b = new Uint8Array(await z.arrayBuffer()); let t = ''; for (let i = 0; i < b.length; i += 8192) t += String.fromCharCode(...b.subarray(i, i + 8192)); return 'RTG1.' + btoa(t); }
  async function unpack(code) {
    const c = code.replace(/\s/g, ''); if (!c.startsWith('RTG1.') || c.length > 8e5) throw new Error('Not a save code');
    const b = Uint8Array.from(atob(c.slice(5)), x => x.charCodeAt(0)), r = new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip')).getReader(), parts = []; let n = 0;
    for (; ;) { const { done, value } = await r.read(); if (done) break; n += value.length; if (n > LIMIT) { r.cancel(); throw new Error('Too big'); } parts.push(value); }
    return JSON.parse(await new Blob(parts).text());
  }
  // ---------- sync code: no account, the code is the key ----------
  const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const newCode = () => 'RTG-' + [0, 1, 2].map(() => [...crypto.getRandomValues(new Uint8Array(4))].map(x => ABC[x % ABC.length]).join('')).join('-');
  const syncCode = () => get('rtg-sync-code') || '';
  const setSyncCode = c => { set('rtg-sync-code', c); if (!c) set('rtg-sync-base', '0'); };
  const syncBase = () => +get('rtg-sync-base') || 0;
  async function syncCall(method, code, body) {
    const r = await fetch(BASE + '/api/save', { method, headers: { 'x-sync-code': code, 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    if (r.status === 404) return null;
    if (!r.ok && r.status !== 409) throw Object.assign(new Error('sync ' + r.status), { status: r.status });
    return { status: r.status, ...(await r.json().catch(() => ({}))) };
  }
  async function syncPush(data) {
    const code = syncCode(); if (!code) return null;
    const r = await syncCall('PUT', code, { base: syncBase(), data });
    if (r.status === 409) return r;
    set('rtg-sync-base', r.updated); return r;
  }
  async function syncPull(code) {
    return syncCall('GET', code || syncCode());
  }
  // the player took the synced games. Only now does this device count as up to date
  const took = (updated, code) => { if (code) setSyncCode(code); set('rtg-sync-base', updated); };
  const syncDelete = () => syncCall('DELETE', syncCode());
  // ---------- iCloud: the player's own storage, only in the iPhone and iPad app (ios/App/App/CloudSave.swift) ----------
  // Every save gets a new rev. If iCloud holds one this device does not know, another device saved since, and the player chooses
  const CK = APP && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.CloudSave;
  // revs sent since the last answer. One of them may have arrived even though the answer got lost
  const sent = () => { try { return JSON.parse(get('rtg-cloud-sent')) || []; } catch (e) { return []; } };
  let turn = 0; // goes up when saving is turned off, so a save still on its way does not turn it back on
  const cloud = CK ? {
    on: () => get('rtg-cloud') === 'on',
    at: () => +get('rtg-cloud-at') || 0,
    async load() { const r = await CK.load(); if (r.none) return null; let data = null; try { data = JSON.parse(r.data); } catch (e) { } return { rev: r.rev, at: r.at, data }; },
    // over: the rev the player chose to replace, or 'new' when iCloud is empty
    async push(data, over) {
      const rev = newCode().slice(4), was = turn, mine = get('rtg-cloud-rev') || '', out = over ? [] : sent(); set('rtg-cloud-sent', JSON.stringify([...out, rev].slice(-200)));
      const r = await CK.save({ data: JSON.stringify(data), rev, known: [over || mine, ...out].filter(Boolean), create: !!over || !mine });
      if (was !== turn) return r;
      if (r.clash || r.gone) set('rtg-cloud-sent', JSON.stringify(out)); else cloud.took(rev, r.at);
      return r;
    },
    took(rev, at) { set('rtg-cloud-rev', rev); set('rtg-cloud-sent', '[]'); set('rtg-cloud-at', at); set('rtg-cloud', 'on'); },
    off() { turn++; set('rtg-cloud', 'off'); set('rtg-cloud-rev', ''); set('rtg-cloud-sent', '[]'); },
    remove: () => CK.remove(),
  } : null;
  // ---------- pictures: the device's own share sheet, or a plain download. Nothing is uploaded ----------
  // only the file goes to the sheet, because a title or text beside it makes iPhones drop Save Image
  const canShare = f => { try { return !!navigator.canShare && navigator.canShare({ files: [f] }); } catch (e) { return false; } };
  const sharePic = f => navigator.share({ files: [f] }).then(() => true, e => !!e && (e.name === 'AbortError' || e.name === 'InvalidStateError')); // closing the sheet is not a failure
  // inside the app, and in a game kept on an iPhone's home screen, a download link opens the picture in place of the game
  const canSave = () => !APP && !navigator.standalone;
  const savePic = f => { const a = document.createElement('a'), u = URL.createObjectURL(f); a.href = u; a.download = f.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 6e4); };
  // ask the browser not to clear saved games. Some browsers ask the player, so not on every visit
  let kept = false;
  function keep() { if (kept || APP) return; kept = true; const at = +get('rtg-keep') || 0; if (at && visit - at < 5 || !navigator.storage || !navigator.storage.persist) return; set('rtg-keep', visit); navigator.storage.persisted().then(p => p || navigator.storage.persist()).catch(() => { }); }
  // ---------- full-game unlock: StoreKit 2 non-consumable, iOS app only (ios/App/App/FullGameUnlock.swift) ----------
  // On the web IAP is null, so the web build stays fully free with zero paywall paths and zero extra network calls.
  const IAP = APP && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.FullGameUnlock;
  if (IAP && typeof IAP.addListener === 'function') {
    try { IAP.addListener('unlockChanged', r => { if (r && typeof r.owned === 'boolean') set('rtg-unlock', r.owned ? 'on' : 'off'); }); } catch (e) { }
  }
  const unlock = IAP ? {
    owned: () => get('rtg-unlock') === 'on',
    price: () => get('rtg-unlock-price') || '',
    async refresh() {
      try {
        const r = await IAP.status();
        if (r && typeof r.owned === 'boolean') set('rtg-unlock', r.owned ? 'on' : 'off');
        if (r && typeof r.price === 'string' && r.price) set('rtg-unlock-price', r.price);
        return { owned: unlock.owned(), price: unlock.price() };
      } catch (e) {
        // Stay offline-safe: never clear a cached purchase when StoreKit cannot be reached.
        return { owned: unlock.owned(), price: unlock.price(), offline: true };
      }
    },
    async buy() {
      const r = await IAP.purchase();
      if (r && r.owned) set('rtg-unlock', 'on');
      if (r && typeof r.price === 'string' && r.price) set('rtg-unlock-price', r.price);
      return r || { owned: unlock.owned(), state: 'unknown' };
    },
    async restore() {
      const r = await IAP.restore();
      if (r && r.owned) set('rtg-unlock', 'on');
      else if (r && r.owned === false && !r.error) set('rtg-unlock', 'off');
      return r || { owned: unlock.owned() };
    },
  } : null;
  if (!APP && 'serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
  return { app: APP, canShare, sharePic, canSave, savePic, keep, event, week, pack, unpack, statsOn, newCode, syncCode, setSyncCode, syncPush, syncPull, took, syncDelete, cloud, unlock, setStats: on => set('rtg-stats', on ? 'on' : 'off') };
})();
