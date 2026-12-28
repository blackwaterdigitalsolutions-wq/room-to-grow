// Room to Grow: full-game unlock screen for the iOS app (#419).
// Drawing and StoreKit dialog orchestration only; never reachable on web because HOST.unlock is null.
TABS.unlock = U => {
  const { $, btn, esc, sfx, toast } = U;
  let busy = false, pendingCity = -1;
  const firstCity = s => { const i = s && Array.isArray(s.cities) && s.cities.length ? s.cities[0] : 0; return CITY[i] ? CITY[i].n : 'your first city'; };
  const isLocked = (s, target) => {
    if (!HOST.unlock || !s) return false;
    if (HOST.unlock.owned() || s.unlock === 1) return false;
    if (Array.isArray(s.cities) && (s.cities.includes(target) || s.cities.length > 1)) return false;
    if (new Set(mine(s).map(cityOf)).size > 1) return false;
    return Array.isArray(s.cities) && s.cities.length >= 1;
  };
  const label = () => {
    const px = HOST.unlock ? HOST.unlock.price() : '';
    return px ? `Unlock full game, ${esc(px)}` : 'Unlock full game';
  };
  const setMsg = t => { const el = $('ulmsg'); if (el) el.textContent = t; };
  const setBusy = on => {
    busy = on;
    const dlg = $('dlg');
    for (const a of ['unlockbuy', 'unlockrestore']) {
      const b = (dlg && dlg.open ? dlg : document).querySelector(`[data-a=${a}]`);
      if (b) b.disabled = on;
    }
  };
  const showPaywall = target => {
    if (!HOST.unlock) return false;
    pendingCity = target;
    const s = U.S, home = esc(firstCity(s)), to = CITY[target] ? esc(CITY[target].n) : 'a second city';
    const px = HOST.unlock.price();
    const dlg = $('dlg');
    dlg.innerHTML = `<div class="in"><h2 id="dlgt" tabindex="-1">Unlock all 15 cities</h2>` +
      `<p id="dlgb">You are opening <b>${to}</b>. Keep playing ${home} free for as long as you like. One purchase unlocks all fifteen cities, full game play, and Family Sharing.</p>` +
      `<p class="soft" id="ulprice">${px ? `One-time purchase: ${esc(px)}.` : 'Loading price from the App Store...'}</p>` +
      `<p class="soft" id="ulmsg" role="status"></p>` +
      `<div class="col">${btn(label(), 'unlockbuy', '', busy, 'go')}${btn('Restore purchases', 'unlockrestore', '', busy)}${btn(`Keep playing ${home}`, 'x')}</div></div>`;
    U.hold();
    if (!dlg.open) dlg.showModal();
    $('dlgt').focus({ preventScroll: true });
    dlg.scrollTop = 0;
    if (!px) {
      HOST.unlock.refresh().then(r => {
        if (!dlg.open || !$('ulprice')) return;
        $('ulprice').textContent = r.price ? `One-time purchase: ${r.price}.` : 'Connect to the App Store to see the price and buy.';
        const b = dlg.querySelector('[data-a=unlockbuy]');
        if (b && r.price) b.textContent = `Unlock full game, ${r.price}`;
        if (r.owned) finishUnlock();
      });
    }
    return true;
  };
  const gate = (s, target) => isLocked(s, target) ? showPaywall(target) : false;
  const menu = () => {
    if (!HOST.unlock) return '';
    if (HOST.unlock.owned()) return `<h3>Full game</h3><p class="soft">All 15 cities are unlocked on this Apple Account.</p>`;
    return `<h3>Full game</h3><p class="soft">Your first city is free. One purchase unlocks all 15 cities and Family Sharing.</p><div class="row">${btn(label(), 'unlockopen', '', false, 'go')}${btn('Restore purchases', 'unlockrestore')}</div><p id="ulmsg" role="status"></p>`;
  };
  const finishUnlock = () => {
    const dlg = $('dlg');
    if (dlg.open) dlg.close();
    U.free();
    sfx.win();
    if (pendingCity >= 0 && CITY[pendingCity] && !U.S.cities.includes(pendingCity)) {
      const target = pendingCity;
      pendingCity = -1;
      U.toast('Full game unlocked. You can open your new office now.');
      U.draw();
      return;
    }
    pendingCity = -1;
    U.toast('Full game unlocked.');
    U.draw();
  };
  return {
    isLocked,
    gate,
    menu,
    act: {
      unlockopen: () => { showPaywall(1); },
      unlockbuy: () => {
        if (!HOST.unlock || busy) return;
        setBusy(true); setMsg('Opening App Store...');
        HOST.unlock.buy().then(r => {
          setBusy(false);
          if (r && r.owned) return finishUnlock();
          if (r && r.state === 'cancelled') return setMsg('Purchase cancelled.');
          if (r && r.state === 'pending') return setMsg('Purchase is waiting for approval.');
          if (r && r.state === 'unavailable') return setMsg('App Store product is not available right now. Try again later.');
          setMsg('Could not verify the purchase. Try again.');
        }).catch(() => { setBusy(false); setMsg('Could not reach the App Store. Check your connection and try again.'); });
      },
      unlockrestore: () => {
        if (!HOST.unlock || busy) return;
        setBusy(true); setMsg('Checking App Store purchases...');
        HOST.unlock.restore().then(r => {
          setBusy(false);
          if (r && r.owned) return finishUnlock();
          if (r && r.error) return setMsg('Could not reach the App Store. If you already bought it offline, try again online.');
          setMsg('No previous purchase found for this Apple Account.');
        }).catch(() => { setBusy(false); setMsg('Could not restore purchases. Try again later.'); });
      },
    },
  };
};
