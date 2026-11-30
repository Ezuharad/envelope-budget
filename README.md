# Envelope Budget

An envelope budgeting app for [Scriptable](https://scriptable.app) on iPhone, with a home screen widget and optional bank import through Plaid.

- **Envelopes:** a monthly budget per category. Bars start full on the 1st and shrink as you spend; orange means spending is ahead of an even pace, red means over budget. Tap an envelope to log an expense, refund, or move money to another envelope. Hold to rearrange, rename or recolor.
- **History:** month-by-month totals, a combined burn-down chart, and a calendar of daily spending. Tap a day to see its expenses; tap legend entries to hide envelopes.
- **Expenses:** every expense and move, newest first, with fuzzy search (titles, notes, envelopes, dates, amounts). Tap to edit, slide left to delete.
- **Inbox:** charges imported from your card through Plaid, to sort into envelopes. Remembers merchants.
- **Widget:** small, medium and large Home Screen widgets plus Lock Screen widgets. Set the widget's Parameter to an envelope's name to show just that envelope.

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
npm test                          # 27 tests, about a minute
npm run screenshots               # PNGs of every screen in screenshots/
```

If you'd rather use an installed Chrome: `CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm test`.

The tests run the real script with stand-ins for Scriptable's APIs and drive the app's page in headless Chromium at iPhone 13 mini size (375 × 812). "Today" is fixed to Nov 20, 2026 so results don't change from day to day. Plaid is replaced by a small fake server (`test/fakePlaid.js`).

## Layout

```
src/Envelope Budget.js   the whole app (one file, as Scriptable needs)
test/harness.js          Scriptable stand-ins + Playwright helpers
test/fixtures.js         sample data and the fixed date
test/fakePlaid.js        fake Plaid API
test/*.test.js           app, Plaid and widget tests
scripts/screenshots.js   screenshots of every screen, light and dark
```
