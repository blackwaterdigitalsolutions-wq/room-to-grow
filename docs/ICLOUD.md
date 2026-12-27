# Save to iCloud

The iPhone and iPad app can keep a copy of the player's games in their own
iCloud. The switch is in the game menu, under Saved games. It is off until the
player turns it on, and it only shows in builds made with the `icloud` box
ticked. Every other build works as before.

- `ios/App/App/CloudSave.swift` talks to iCloud (CloudKit, private database).
- `HOST.cloud` in public/js/host.js is the game's side of it.
- The words and the choice between two sets of games are in public/js/ui.js.

A player uses iCloud or a sync code, one at a time.

## Set up once, in the owner's Apple developer account

Needs the Account Holder or an Admin. Do these in order.

1. Go to https://developer.apple.com/account/resources/identifiers/list/cloudContainer
   and press +. Pick iCloud Containers, then Continue. Description: `Inn Charge`.
   Identifier: `iCloud.com.blackwaterdigitalsolutions.inncharge`. Continue, Register.
2. Go to https://developer.apple.com/account/resources/identifiers/list and open
   `com.blackwaterdigitalsolutions.inncharge`. Tick iCloud, and choose the option
   that includes CloudKit support. Press Configure or Edit beside it, tick the
   container from step 1, Continue, then Save and Confirm.
3. Go to https://icloud.developer.apple.com, open CloudKit Database, and pick the
   container. In Development, open Record Types and press +. Name it `SavedGames`.
   Add two fields, spelled exactly like this:
   - `data`, type Asset
   - `rev`, type String

   Save.
4. Still there, press Deploy Schema Changes and confirm. TestFlight and the App
   Store use Production, so nothing saves until this is done.

## Make a build with it

Run the "iOS release (TestFlight)" workflow with the `icloud` box ticked. It
stops before the upload if the finished app does not have the iCloud permission.

## Check on two real devices, same Apple account

1. Device A: turn on Save to iCloud. It says when it last saved.
2. Device B: turn it on. It asks which games to keep. Take the ones in iCloud.
3. Play on B, close it, open A. A asks again, and shows B's week.
4. Airplane mode on: play on. Airplane mode off: it saves by itself.
5. Turn it off and delete the copy on A. B says saving is off, and keeps its games.
