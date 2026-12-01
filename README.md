# Envelope Budget

An envelope budgeting app for [Scriptable](https://scriptable.app) on iPhone, with a home screen widget and optional bank import through Plaid.

- **Envelopes:** a monthly budget per category. Bars start full on the 1st and shrink as you spend (or, in Settings, fill up as you spend); orange means spending is ahead of an even pace, red means over budget. Tap an envelope to log an expense, refund, or move money to another envelope. Hold to rearrange, rename or recolor. New Envelope is under the list.
- **History:** month-by-month totals, a combined burn-down chart, a calendar of daily spending, and a breakdown of the month as areas by envelope and merchant. Tap a day or an area to see its expenses; tap legend entries to hide envelopes.
- **Expenses:** every expense and move, newest first, with fuzzy search (titles, notes, envelopes, dates, amounts). Tap to edit, slide left to delete.
- **Inbox:** charges imported from your card through Plaid, to sort into envelopes, by month. Swipe left to delete one; it waits in the Trash for 30 days, where a swipe restores it.
- **Settings** (gear on every tab): what the bars show; banks and their accounts (a bank's page can turn importing off without disconnecting); Plaid keys; remembered merchants (charges from these go straight to their envelope, or to the Trash); the version.
- **Widget:** small, medium and large Home Screen widgets plus Lock Screen widgets, with days left in the month, a red count of charges waiting in the Inbox, and a warning when a bank needs signing in again. Set the widget's Parameter to an envelope's name to show just that envelope.

## Install on the phone

1. Copy the contents of `src/Envelope Budget.js`.
2. In Scriptable, create a new script, paste, and name it **Envelope Budget**.
3. Tap ▶ to run it.

Data lives in `iCloud Drive/Scriptable/EnvelopeBudget/data.json` (a backup copy is written on each launch). Plaid keys and bank tokens are stored in the iOS Keychain, never in that file.

## Develop

Requires Node 18+.

```sh
npm install
npx playwright install chromium   # one time
npm test                          # about a minute
npm run screenshots               # PNGs of every screen in screenshots/
npm run mock                      # interactive mock at http://localhost:4173
```

If you'd rather use an installed Chrome: `CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm test`.

### Interactive mock

`npm run mock` and open http://localhost:4173 to use the app on your computer: the real `src/Envelope Budget.js` runs in the page with stand-ins for Scriptable, so what you see is what the phone runs.

- **Phone:** the app at iPhone 13 mini size, with its safe areas and Scriptable's Close button. Mouse drags act as touches (swipe rows, hold to jiggle, pull down to sync, scrub the chart). Switch light/dark, or pretend it's another day.
- **Widgets:** small, medium, large and the three Lock Screen widgets, drawn from the script's widget code and updated after every save. Type an envelope name as the Parameter.
- **Fake Plaid:** keys can be anything. Sample data comes with a connected Chase card: earlier charges already sorted, Trader Joe's and Shell remembered, and a few new charges waiting in the Inbox. **Add a connected bank** adds another with a month of charges. To try the sign-in itself, connect from the app's Inbox: a fake Plaid sign-in page opens on the phone. Each bank in the panel can get new charges, refunds and card payments, post pending charges, edit or remove transactions, and fail with sign-in or bank errors. Pull down in the Inbox to sync.
- **Data:** kept in the browser. Load sample data (with the bank), start empty, download data.json, or open a data.json from the phone.

Saving `src/Envelope Budget.js` restarts the app in the page and keeps your data. Nothing in the mock contacts the internet.

The tests run the real script with stand-ins for Scriptable's APIs and drive the app's page in headless Chromium at iPhone 13 mini size (375 × 812). "Today" is fixed to Nov 20, 2026 so results don't change from day to day. Plaid is replaced by a small fake server (`test/fakePlaid.js`).

## Layout

```
src/Envelope Budget.js   the whole app (one file, as Scriptable needs)
test/harness.js          Scriptable stand-ins + Playwright helpers
test/fixtures.js         sample data and the fixed date
test/fakePlaid.js        fake Plaid API
test/*.test.js           app, Plaid and widget tests
scripts/screenshots.js   screenshots of every screen, light and dark
mock/                    interactive mock (server.js, sim.js, fake-plaid.js, …)
```
