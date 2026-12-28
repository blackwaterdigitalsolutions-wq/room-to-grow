# StoreKit 2 Sandbox & TestFlight Test Plan (#419)

Product: `com.blackwaterdigitalsolutions.inncharge.unlock` (Non-Consumable, Family Sharing ON)

Do not push a TestFlight build without owner approval. Sign in with a dedicated App Store Connect Sandbox Apple Account on the test device (Settings -> App Store -> Sandbox Account), never a real Apple Account.

## Prerequisites

- iOS device running the Capacitor app build with `FullGameUnlockPlugin` (`ios/App/App/FullGameUnlock.swift`).
- Sandbox Apple Account created in App Store Connect with a valid storefront (e.g. United States).
- Product `com.blackwaterdigitalsolutions.inncharge.unlock` created in App Store Connect (Non-Consumable, Family Sharing enabled, metadata complete).
- For offline checks: ability to toggle Airplane Mode on the device.
- For web check: a browser pointed at the deployed web app.

## Test Scenarios

### 1. Fresh install -- free first city
- **Steps:**
  1. Delete any prior app install (or clear local storage). Install and launch the TestFlight/sandbox build.
  2. Start a new Story or Classic game (`s.unlock === 0`, `s.cities === [0]`).
  3. Play several weeks in Port Avalon (first city): adjust rates, hire staff, refresh, buy a second hotel in Port Avalon.
- **Expected result:** No paywall appears anywhere inside the first city. All first-city screens, events, and menus work normally.
- **Failure if:** Any paywall dialog opens while playing inside the first city, or any first-city hotel/action is blocked.

### 2. Paywall at opening the second city
- **Steps:**
  1. Open the Cities / Map view and tap a second city (e.g. Lake Merrin / Harbor / Pine Summit).
  2. Confirm you want to open a second city office (if you have enough cash, tap Open).
- **Expected result:**
  - The "Unlock all 15 cities" dialog opens BEFORE charging the office fee (`SURE.office` does not charge or confirm first).
  - Price displays from StoreKit `displayPrice` (never a hardcoded `$2.99` fallback).
  - Buttons shown: `Unlock full game, <price>`, `Restore purchases`, and `Keep playing <first city>`.
  - Tapping `Keep playing <first city>` closes the dialog cleanly and returns to the first city with cash unchanged.
- **Failure if:** Cash is deducted before purchase, price is hardcoded or stuck loading while online, there is no way back to city one, or a second-city office opens without entitlement.

### 3. Purchase unlock (happy path)
- **Steps:**
  1. On the paywall dialog, tap `Unlock full game, <price>`.
  2. Complete the Apple StoreKit sandbox payment sheet.
- **Expected result:**
  - Buy and Restore buttons are disabled while the sheet is in flight.
  - On verified success, the dialog closes, `rtg-unlock` is cached as `'on'`, a toast reads "Full game unlocked. You can open your new office now.", and the game UI unlocks cleanly without freezing.
  - Tapping the second city again opens it directly using the normal office-fee confirmation (no paywall).
- **Failure if:** Buttons allow double submission, the dialog stays stuck after purchase, `Full game unlocked` fails to persist, or the second city still shows the paywall.

### 4. Purchase interrupted mid-sheet / cancelled / pending (Ask to Buy)
- **Steps:**
  1. On a fresh locked sandbox account, tap `Unlock full game, <price>`.
  2. **Cancel:** Tap Cancel on the StoreKit sheet.
  3. **Interrupt:** Trigger the sheet, force-quit or background the app before confirming, then relaunch.
  4. **Pending (Ask to Buy):** Enable "Interrupted Purchases" or "Ask to Buy" in sandbox settings and attempt purchase.
- **Expected result:**
  - **Cancel:** Message reads "Purchase cancelled.", buttons re-enable, app remains usable in city one.
  - **Interrupt:** App relaunches cleanly; no stuck dialog or disabled buttons. If Apple completed the transaction, `Transaction.updates` finishes it and emits `unlockChanged` so the app unlocks automatically.
  - **Pending:** Message reads "Purchase is waiting for approval.", buttons re-enable, player can keep playing city one. Once approved, `Transaction.updates` emits `unlockChanged` and unlocks the app.
- **Failure if:** UI remains locked/disabled after cancel, an error crashes the app, or a completed interrupted transaction never unlocks.

### 5. Restore Purchases (including reinstall with prior purchase)
- **Steps:**
  1. On a device where the Sandbox Apple Account already bought the unlock, delete the app completely and reinstall it.
  2. Open Game menu -> Full game -> tap `Restore purchases` (or open the paywall at city two and tap `Restore purchases`).
- **Expected result:**
  - StoreKit runs `AppStore.sync()`, finds the non-consumable entitlement in `Transaction.currentEntitlements`, caches `rtg-unlock = 'on'`, closes the paywall if open, and toasts "Full game unlocked.".
  - Game menu now shows "All 15 cities are unlocked on this Apple Account.".
- **Failure if:** Restore reports "No previous purchase found" on a purchasing account, requires paying again, or does not unlock second city.

### 6. Purchase on a second device (same Apple Account)
- **Steps:**
  1. Buy the unlock on Device A with Sandbox Account X.
  2. Install the app on Device B signed into Sandbox Account X.
  3. Launch Device B (wait for `HOST.unlock.refresh()` on load) or tap `Restore purchases`.
- **Expected result:** Device B unlocks automatically via `status()` / `Transaction.currentEntitlements` or via Restore, without charging again.
- **Failure if:** Device B remains locked after refresh and Restore.

### 7. Family Sharing behavior
- **Steps:**
  1. Ensure Family Sharing is ON for `com.blackwaterdigitalsolutions.inncharge.unlock` in App Store Connect.
  2. On a second device signed into a Family Sharing member Apple Account (in Xcode StoreKit configuration, toggle Family Sharing / Transaction owner), launch the app and tap `Restore purchases`.
- **Expected result:** Member account sees the shared entitlement as owned (`Transaction.currentEntitlements` returns the verified family-shared transaction with `revocationDate == nil`) and unlocks all 15 cities.
- **Failure if:** Family Sharing is disabled in App Store Connect or the member account is forced to buy again.

### 8. Offline purchase state
- **Steps:**
  1. With an already-unlocked device, turn on Airplane Mode and force-quit the app.
  2. Relaunch offline and open a second city.
  3. Also test a locked device launching offline and opening the paywall.
- **Expected result:**
  - **Already-unlocked offline:** Local cache (`rtg-unlock === 'on'`) and StoreKit 2 signed `currentEntitlements` keep all 15 cities unlocked; player is NOT locked out for being offline.
  - **Locked offline:** Paywall explains "Connect to the App Store to see the price and buy." and city one stays fully playable.
- **Failure if:** A paying player gets locked out while offline, or an error clears `rtg-unlock` on network failure.

### 9. Refund / revocation handling
- **Steps:**
  1. In Xcode StoreKit testing (or App Store Connect sandbox refund tool), refund/revoke the unlock transaction.
  2. Relaunch the app online (or let `Transaction.updates` deliver the update).
- **Expected result:**
  - `checkEntitlement()` ignores revoked transactions (`tx.revocationDate == nil`), so `status()` / `unlockChanged` sets `rtg-unlock = 'off'`.
  - Any existing saved game that ALREADY owns hotels in 2+ cities (`s.cities.length > 1`) remains playable in its existing cities (never breaks a player's saved game).
  - A fresh single-city save shows the paywall again when trying to open city two.
- **Failure if:** Revoked account stays unlocked on fresh single-city games indefinitely, or a multi-city save becomes unplayable.

### 10. Grandfathered saves (pre-paywall, multi-city, and imported sync-code saves)
- **Steps:**
  1. **Pre-paywall save:** Load a save JSON/code that has no `unlock` key (or an invalid non-`0`/`1` value).
  2. **Multi-city save:** Load a save with `s.unlock === 0` that already has `s.cities.length > 1` or owned hotels in 2+ cities.
  3. **Sync-code import:** Import a pre-paywall or multi-city save via Game menu -> Sync between devices or Save code on a locked iOS device.
- **Expected result:**
  - `hydrate()` sets `s.unlock = 1` for pre-paywall saves (no `unlock` key) so they stay permanently unlocked.
  - `isLocked()` returns `false` for any save already in 2+ cities (`s.cities.length > 1` or 2+ owned hotel cities), keeping round-trips of `s.unlock` exact.
- **Failure if:** An existing pre-paywall save or multi-city save imported by sync code/save code hits the paywall.

### 11. Web version stays fully free
- **Steps:**
  1. Open Inn Charge in Safari/Chrome on the web (not inside the Capacitor iOS wrapper).
  2. Start a new game and open a second city.
  3. Open Game menu and check network requests in DevTools.
- **Expected result:** `HOST.unlock` is `null`. No paywall dialog, no "Full game" purchase section in Game menu, no StoreKit/IAP network calls, all 15 cities freely openable.
- **Failure if:** Any paywall text, Unlock button, Restore button, or IAP request appears on web.

## Known Follow-Up (Filed Separately)

- Executive Head of Development (`public/js/chiefs.js:46`) can call `openCity(s, c)` autonomously without going through the UI paywall gate. Tracked separately so engine/chief rules never touch `HOST`/UI directly.
