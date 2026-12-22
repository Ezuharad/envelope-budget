# Envelope Budget

An envelope budgeting app for [Scriptable](https://scriptable.app) on iPhone, with a home screen widget and optional bank import through Plaid.

- **Envelopes:** a monthly budget per category. Bars start full on the 1st and shrink as you spend (or, in Settings, fill up as you spend); orange means spending is ahead of an even pace (turn off Track Pace for things paid all at once, like rent), red means over budget. Tap an envelope to log an expense, refund, or move money to another envelope. Hold to rearrange, rename or recolor. New Envelope is under the list.
- **Savings:** swipe the Left to spend card sideways for the Savings card and its own list. A saving envelope (made with New Saving Envelope under that list) keeps what's left from month to month: each month's amount goes in, spending comes out, and an overspend is paid back by the coming months. Give one an optional target and its bar fills up toward it. Savings aren't counted in Left to spend, History's Spent card or the widget's totals. Deleting one lets its money go, but History keeps it.
- **History:** month-by-month totals (swipe the Spent card for Saved: everything left over at the end of finished months), a Line chart of what's left, a calendar of daily spending, and a breakdown of the month's merchants as areas (coloured by envelope). Tap a day or an area to see its expenses. The envelope list under the chart filters it: tap one to show only it, tap more to add them. Envelopes that don't track pace (like rent) are listed apart and start hidden; tap one to add it.
- **Ledger:** three sub-tabs. **Inbox**: charges imported from your card through Plaid, to sort into envelopes or the Trash (pull down to sync). **Archive**: every expense and move, newest first, with icons for imported and added by hand (pending ones are in italics). Swipe right on an expense for a refund, or very far right for a Venmo / Cash App / PayPal payment request to share. **Trash**: anything deleted, kept 30 days; swipe to restore. Search looks through all three, closer and newer matches first.
- **Settings** (gear on every tab; a red dot when a bank needs you: to sign in again, or to pick its accounts again):
  - **Accounts** (a tab before 2.15; it syncs when opened if the last sync is over 5 minutes old): what's left after your cards (cash minus what you owe), each bank account's balance and each card's amount owed with a bar of its limit (orange from a level set in Settings, red at the limit). Tap an account to rename it, hide it (Show on Accounts), leave it out of the totals or stop importing its charges. **Banks** (second sub-tab): connected banks with their accounts under them (several connections to one bank show as one), add accounts, reconnect, disconnect.
  - **Merchants:** remembered merchants (charges from these go straight to their envelope, or to the Trash), and **Subscriptions** (second sub-tab): charges that repeat (from your card: the same merchant at about the same price, weekly, monthly or yearly), what they come to each month, and when each is next due. Swipe one away if it isn't a subscription, or add one from the Ledger.
  - Whether envelopes and widgets show money left or spent; Show Cents (off: whole dollars everywhere but sheets); when cards turn orange; whether calendar dots compare across the month or within a day; Plaid keys; which app payment requests use; the version.
- **Widget:** small, medium and large Home Screen widgets plus Lock Screen widgets, with days left in the month, a red count of charges waiting in the Inbox, and a warning when a bank needs signing in again. Set the widget's Parameter to an envelope's name to show just that envelope (a saving envelope shows its balance).

## Install on the phone

1. On the iPhone, download [the installer](https://github.com/Ezuharad/envelope-budget/releases/latest/download/Install.Envelope.Budget.js) (from Gudget 2.14.0's release on) and save it in **iCloud Drive → Scriptable** (or copy its text into a new script in Scriptable).
2. Run it in Scriptable. It downloads the newest release, checks it's signed with the owner's keys, and saves it as the script **Envelope Budget** (if there's one already, it asks first and keeps the old copy as `EnvelopeBudget/script-backup.js`). Then the installer can be deleted.
3. Open **Envelope Budget**.

The app itself is `dist/Envelope Budget.js` (the whole app in one file, built from `src/`); the installer is `dist/Install Envelope Budget.js`, built from `src/installer/`.

**Updating:** Settings → About → Software Update checks GitHub's latest release, and installs it over the script when you tap it (the old copy is kept as `EnvelopeBudget/script-backup.js`). From 2.13.0 on, an update is only installed if it's signed with the owner's keys (see Releasing); otherwise Software Update says "Not signed". Close the app and open it again to use the new version. Versions before 2.2.0 don't have this: paste the new file over the script once.

Data lives in `iCloud Drive/Scriptable/EnvelopeBudget/data.json` (a backup copy is written on each launch). Plaid keys and bank tokens are stored in the iOS Keychain, never in that file.

## Develop

Requires Node 18+.

```sh
npm install
npx playwright install chromium   # one time
npm run build                     # dist/Envelope Budget.js from src/ (npm test does this first)
npm run typecheck                 # type check src/ (npm test does this too)
npm test                          # about a minute
npm run screenshots               # PNGs of every screen in screenshots/
npm run mock                      # interactive mock at http://localhost:4173
```

Settings → About shows the Gudget version (`src/script/config.js`, changed by hand for changes you can see) with the build stamp, which the build makes: `2.2.0 (57 · 3f9a2c1)` means build 57 (commits that changed the code) and a fingerprint of the exact file, so you can tell which copy is on the phone. The same stamp is the file's second line, `// Gudget 2.2.0 · build 57 · 3f9a2c1`.

### Releasing

The repo lives on a private Forgejo server and is mirrored to [GitHub](https://github.com/Ezuharad/envelope-budget). To release: bump `VERSION`, `npm test`, `npm run sign`, commit (with the built `dist/` and its `.sig`), and tag `vX.Y.Z`. When the tag reaches GitHub, `.github/workflows/release.yml` checks the file is built from that commit, matches the tag and is signed, and makes the GitHub release that Software Update downloads.

**Signing:** every release is signed twice, with Ed25519 and with SLH-DSA (a hash-based signature that stays safe against quantum computers), and the app installs an update only if both signatures check out against the public keys in `release-key.pub.json`. The private keys are made once with `npm run keygen` and stay on the owner's computer (`~/.config/gudget/release-keys.json`, or the path in `GUDGET_SIGNING_KEY`); keep a backup. `npm run sign -- --check` checks a signature. The tests and the mock use separate, public test keys (`test/keys/`) that the released app doesn't accept.

If you'd rather use an installed Chrome: `CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm test`.

### Interactive mock

`npm run mock` and open http://localhost:4173 to use the app on your computer: the real app from `src/` runs in the page with stand-ins for Scriptable, so what you see is what the phone runs. The mock is shared with the other Scriptable apps and needs the [`scriptable-mock`](../scriptable-mock) folder next to this project; `mock/` here holds only Envelope Budget's parts (the fake Plaid and sample data).

- **Phone:** the app at iPhone 13 mini size, with its safe areas and Scriptable's Close button. Mouse drags act as touches (swipe rows, hold to jiggle, pull down to sync, scrub the chart). Switch light/dark, or pretend it's another day.
- **Widgets:** small, medium, large and the three Lock Screen widgets, drawn from the script's widget code and updated after every save. Type an envelope name as the Parameter.
- **Fake Plaid:** keys can be anything. Sample data comes with a connected Chase card: earlier charges already sorted, Trader Joe's and Shell remembered, and a few new charges waiting in the Inbox. **Add a connected bank** adds another with a month of charges. To try the sign-in itself, connect from the app's Inbox: a fake Plaid sign-in page opens on the phone. Each bank in the panel can get new charges, refunds and card payments, post pending charges, edit or remove transactions, and fail with sign-in or bank errors. Pull down in the Inbox to sync.
- **Data:** kept in the browser. Load sample data (with the bank), start empty, download data.json, or open a data.json from the phone. The Keychain panel shows the Plaid keys and bank tokens the app stores. **No internet** makes every request fail. Software Update finds a pretend newer release, signed with the test keys; **Unsigned updates** leaves its signature out, to see an update being blocked.

Saving any file in `src/` restarts the app in the page and keeps your data. Errors name the file and line in `src/`. Nothing in the mock contacts the internet.

The tests run the real script with stand-ins for Scriptable's APIs and drive the app's page in headless Chromium at iPhone 13 mini size (375 × 812). "Today" is fixed to Nov 20, 2026 so results don't change from day to day. Plaid is replaced by a small fake server (`test/fakePlaid.js`).

## Layout

```
src/script/              the Scriptable side (ES modules)
  main.js                starts the widget or the app
  config.js              currency and version
  storage.js             data.json in iCloud
  page.js                the web page (styles, data, the page's code)
  plaid.js               talking to Plaid
  widget.js              Home Screen and Lock Screen widgets
src/page/                the app inside the web view: main.js loads the rest
  styles.css             its styles
src/shared/              used by both sides
  rules.js               money, colours, budgets: rules the app and widget share
  verify.js              checks a release's signatures (Software Update)
  types.d.ts             the shape of data.json (for the type checker)
scripts/build.js         bundles src/ with esbuild into dist/Envelope Budget.js
scripts/sign.js          release signing: npm run keygen, npm run sign
release-key.pub.json     the public keys releases are checked against
scripts/strip-comments.js   takes comments out of dist/
dist/Envelope Budget.js  the one file Scriptable needs (and its .sig)
dist/Install Envelope Budget.js   the installer
src/installer/           the installer's source
test/harness.js          Scriptable stand-ins + Playwright helpers
test/fixtures.js         sample data and the fixed date
test/fakePlaid.js        fake Plaid API
test/*.test.js           app, Plaid, widget, build, signing, installer and mock tests
scripts/screenshots.js   screenshots of every screen, light and dark
mock/                    Envelope Budget's plugin for ../scriptable-mock (plugin.js, fake-plaid.js, …)
```
