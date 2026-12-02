# Envelope Budget — notes for Claude

A personal envelope budgeting app that runs in **Scriptable** on the owner's iPhone 13 mini. Scriptable needs one file: `dist/Envelope Budget.js`, built from the files in `src/`, which the owner copies into Scriptable by hand after each change. See README.md for features, commands and the file layout.

## Workflow for every change

1. Edit the files in `src/` (commented ES modules). `dist/Envelope Budget.js` is them bundled without comments, made by `npm run build` (runs before `npm test`, with `npm run typecheck`; `test/dist.test.js` checks it's current and renders identically). `VERSION` (in `src/script/config.js`) is the **Gudget version**, MAJOR.MINOR.PATCH, changed by hand **only for changes the owner can see or use**: patch for fixes, minor for new features, major for big redesigns or data changes old versions can't read. Internal changes (refactors, tests, tooling) leave it alone. The **build stamp** under it in Settings (`Build 57 · 3f9a2c1`: commits that changed `src/`, `scripts/` or `package-lock.json`, +1 while uncommitted; and a hash of dist/ without the stamp) is made by the build, never by hand.
2. `npm test` must pass, type check included. Add or update tests in `test/` for new behaviour.
3. `npm run screenshots` and look at the PNGs for anything visual (both light and dark). The owner may also try changes in the interactive mock (`npm run mock`, see README), which reloads on save.
4. To get it onto the phone: release it (below), then the owner uses Settings → About → Software Update (from 2.2.0 on; before that, paste `dist/Envelope Budget.js` into Scriptable). Keep explanations short and plain; they are not a developer.

### Releasing
Only release committed builds. Bump `VERSION`, `npm test`, commit (`dist/` included), push to the `forgejo` remote, then create the release on Forgejo (tag `vX.Y.Z` on `main`, notes in plain words, `dist/Envelope Budget.js` attached as `Envelope.Budget.js`). Forgejo push-mirrors to the public GitHub repo `Ezuharad/envelope-budget`; trigger the mirror's sync after making the tag. On GitHub, `.github/workflows/release.yml` checks `dist/` is built from that commit and its stamp line matches the tag, then creates the GitHub release that Software Update downloads (`releases/latest/download/Envelope.Budget.js`). The repo is **public**: no bank names, account details or other personal data in code, tests, docs or commit messages (fake data uses made-up banks).

## How the source is organised

ES modules in `src/`, bundled by esbuild (`scripts/build.js`) into two parts: the **page** (`src/page/main.js` and its imports: the app inside the web view, an IIFE) and the **Scriptable side** (`src/script/main.js` and its imports), which gets the page's code as the text `__PAGE_JS__` and `src/page/styles.css` as a text import. For dist/ both are run through `scripts/strip-comments.js`; the tests and the mock use `bundle()` (comments kept, source maps for error positions). Target Safari 15.

- **`src/page/` never imports `src/script/`, and the other way round** (except `styles.css`); a test checks. Only `src/shared/` is used by both.
- **`shared/rules.js`:** rules the app and widget must agree on (money format, pace colour `tone`, `monthBudget` with snapshots and moves, `barFrac`, `needsLogin`, `MONTHS`). Put any other rule both sides need here instead of copying it. No DOM, no Scriptable APIs.
- **Types:** plain JavaScript checked by `tsc` (`checkJs`, not strict) with JSDoc. `shared/types.d.ts` is the data model (data.json, the page's boot data, Plaid sync results); keep it in step with the data model below. `page/globals.d.ts` and `script/globals.d.ts` declare what each side has (`window.__boot`, `completion`, `__PAGE_JS__`, CSS imports); each side has its own `tsconfig.json` (page: DOM; script: `@types/scriptable-ios`). `$()` and `targetOf(e)` return `any` on purpose, and `AnyItem` is the loose "charge, expense or move" type used where the code tells them apart itself.
- **Load order (page):** `page/main.js` imports modules in order, then calls the `init*` functions that add event listeners (in this order), then `render()` and `initBank()`. Module bodies should only define things; the exceptions (data defaults in `data.js`, colours in `model.js`, old Trash cleanup in `bank.js`, `state`/`view` in `render.js`) only use modules with no imports back into the app.
- **Storage (`script/storage.js`):** iCloud `EnvelopeBudget/data.json`, backup on launch, corrupt files kept aside.
- **CSS (`page/styles.css`):** iOS-style design with light/dark variables (`--bg`, `--card`, `--label`, `--sec`, `--fill`, `--c-<color>` for envelope colors).
- **The page (`page/*.js`):** everything that runs *inside the web view*. `script/page.js` builds the HTML: the data, currency and version go in as `window.__boot` (read in `page/data.js`), then the page's code.
- **`PLAID` (`script/plaid.js`):** runs on the Scriptable side. Plaid keys and access tokens live in `Keychain` under `envbudget.plaid.*`, never in data.json. Production only (Sandbox mode was removed once tested).
- **Widget (`script/widget.js`: `buildWidget`, `w*` helpers):** native `ListWidget` code; pace colour, budgets with moves, bars mode and sign-in codes come from `shared/rules.js`. Widget sizes come from a per-screen table (`widgetBox`); nothing may use fixed widths. Inside a fixed-size stack, use fixed-length spacers (`addSpacer(n)`), not stretchy ones: on iOS a stretchy spacer has a minimum width, which made full bars stop short. Text that could be too wide for a fixed-width row is sized with `wFit` (estimated widths): don't rely on `minimumScaleFactor` there, because iOS may instead centre the text and cut off both ends. "Left to spend" becomes "Left" when the Inbox badge and warning crowd it.
- **Run (`script/main.js`):** widget path, or present the web view and run the message loop.
- **Software Update (`script/update.js` + `page/update.js`):** Settings → About shows the version and build; opening Settings checks GitHub once per run. The download must have a stamp line (`// Gudget X.Y.Z · build N · hash`, the file's second line, made by the build and kept by `strip-comments.js`) with a higher build number than this one. Installing copies the current script to `EnvelopeBudget/script-backup.js`, then overwrites `<Script.name()>.js` in the same documents folder as data.json; the owner reopens the app to use it. Never change the stamp line's format without keeping old versions able to read it.
- **Sheets:** `openSheet` returns `{ sheet, close, live }`; `live(fn)` reruns `fn` after every `render()` while the sheet is open. A closing sheet lets touches through.
- **Mock (`mock/`):** runs the same bundle in a browser (errors are mapped to `src/` files through the source maps) with Scriptable stand-ins (`sim.js`), a scripted fake Plaid (`fake-plaid.js`) and a mouse→touch shim (`page-shim.js`). If the script starts using a new Scriptable API, add a stand-in in `makeEnv` in `mock/sim.js` (and in `test/harness.js`).

### Page ↔ script bridge
The page calls `post()` to queue messages; the script repeatedly runs `evaluateJavaScript("__wait()", true)` and handles `save` (write data.json), `plaid` and `update` (requests the page waits for via `ask()`; the answer goes back with `__reply`), `share` (`ShareSheet.present`) and `copy` (`Pasteboard.copy`). The loop starts **only once the page is on screen**: at least 800 ms, then until the page sets `window.__painted` (two animation frames after the first render; frames only run once it's visible), up to ~15 s. Starting it immediately left the screen black on the phone, and a fixed 800 ms sometimes wasn't enough when opened from the widget. Don't remove that.

### Data model (data.json)
- `envelopes[]`: `{ id, name, budget (cents), color, deleted?, pace? }` (order = display order; `pace: false` = doesn't track pace, absent = does)
- `expenses[]`: `{ id, env, cents (negative = refund), title, note, ts, plaidId?, plaidCents? }`
- `moves[]`: `{ id, from, to, cents, note, ts }`; they adjust that month's budgets only
- `budgets["YYYY-MM"][envId]`: monthly snapshot so editing a budget doesn't rewrite history
- `expenses[]` may have `pending: true` (from a pending charge; cleared when it posts).
- `bank`: `{ items[], inbox[], ignored[], rules{merchantKey: envId | "trash"}, ruleNames{}, logos{merchantKey: https URL} }` (logos come from Plaid's `logo_url` on synced transactions); an item with `disabled: true` stays connected but isn't synced.
- `trash[]`: `{ type: "charge" | "expense" | "move", item, trashedAt }`, kept 30 days. Trashed charges' ids (and trashed imported expenses' `plaidId`s) stay in `bank.ignored` so syncs never bring them back; restoring removes both. Files from 1.2–1.5 had charges in `bank.trash`; they're moved over on load.
- `settings`: `{ bars?: "spent", pay?: { use: "venmo" | "cashapp" | "paypal" | null, names: { venmo?, cashapp?, paypal? } } }` (`bars` absent = bars and amounts show what's left)

Old files must keep loading; add new fields with defaults (`data.x = data.x || …`).

## The owner's preferences (from building this together)

- No hint or tip text in the UI ("swipe left to delete", "tap to…" etc.). Warnings before something irreversible are fine.
- Envelopes and widgets show what's **left** by default (bars full at the start of the month); Settings ("Envelopes and widgets show") switches bars **and amounts** (envelope rows, the hero card, every widget size) to what's spent. Orange = spending ahead of an even pace; red = over budget. An envelope with Track Pace off (edit sheet switch, for things paid at once like rent) is never orange; totals (hero cards, widget header) are orange only when the envelopes that track pace are ahead together (`totalTone`), and the Line chart's even-pace line counts the others as due on day 1.
- Settings live behind an iOS-style gear on the large-title line of every tab (right side): Bars show, Banks, Plaid Keys, Remembered Merchants, Request With, then an About group: Version ("2.2.0 (57 · 3f9a2c1)") and Software Update (status on the right: Up to date / X.Y.Z available in blue). New Envelope is a button under the envelope list (like Connect Another).
- Jiggle mode by holding an envelope; no Edit button (a Done button appears only while jiggling, on the title line left of the gear). Envelopes are deleted only with the ⊖ badge in jiggle mode (the edit sheet has no Delete button).
- No bar above the large titles: the title line (with the gear) is the top of every tab.
- Today in the calendar is an inverted cell, not a colored circle.
- Burn-down scrub readout shows only date and amount left, on one line (it must not change the layout). While scrubbing, the days after the finger are dimmed. Its y-axis labels use even, round steps; the top follows the data (plus 4% headroom, no rounding up to an empty step) and the bottom extends below $0 by whole steps when overspent.
- History, top to bottom: month selector, Spent card, Line / Calendar / Breakdown sub-tabs (on their own and icons only, like Expenses' sub-tabs: a line chart going down, calendar page, split rectangle). The History tab's own icon is a bar chart (general analysis), not a line chart., chart card (chart, readout line, envelope list). No label row above the chart; the readout (scrub date + amount left, a tapped day's or area's total) sits under the chart, above the envelope list, at a fixed height.
- The envelope list is **filter chips** (`state.only`): none picked = all shown; tapping one when all show shows only it; further taps add; tapping a picked one drops it; picking all = none. Same on all three charts. Until a chip is tapped in a month (`state.only` null), envelopes with Track Pace off start unpicked (`pickedNow()`); changing month goes back to that default. A tapped calendar day or Breakdown area narrows the list to what it contains.
- History sub-tabs: the line chart is called "Line". Breakdown areas are merchants only (no envelope names; colour shows the envelope). Untitled expenses or ones titled like their envelope, and 2+ merchants under 1.5% of the month, go into that envelope's "Misc.". Tap an area for its expenses.
- Sheets must stay below the top ~56 pt + safe area. Swiping down anywhere on a sheet closes it (once it's scrolled to the top).
- Swipe right (expenses: refund + payment request; Inbox charges: payment request only; never refunds, moves or the Trash): green with a turning "money back" arrow; a short swipe uncovers the refund button, letting go past ~38% opens the refund sheet (filled in, still to approve); past ~66% the background turns the payment app's colour with its mark (a letter, not the official logo), which keeps growing with the slide up to 1.5× and letting go opens the request sheet (All / Half / A Third, amount, note, Share Request / Copy Link). Links: Venmo `venmo.com/<user>?txn=pay&amount=&note=`, Cash App `cash.app/$tag/<amount>` (amount-in-link undocumented), PayPal `paypal.me/<name>/<amount>`. Zelle has no such links.
- Settings → Request With: one row per app like iOS Settings (badge, name, username typed in on the right, ✓ for the one in use), then a plain "Off" row. Tapping a row (not its text field) selects it, but only if it has a username (otherwise the row shakes, its field gets focus and a toast asks for one); clearing the username of the app in use turns requests Off when the field loses focus.
- Filter chips are tiles (grey fill, 42 pt tall) with a check circle in the envelope's colour; filtered-out ones are an outlined tile with an empty ring.
- While a sheet is open the page behind is frozen (`body.locked`), so scrolling can't drag the sheet.
- Behind a sliding row: red (blue to restore) fills everything the row uncovers, with an icon and no word — a trash can whose lid lifts as you slide and swings open past the full-swipe point, then snaps shut as the row goes; restore uses a "back" arrow that turns and spins. Only visible while sliding. Pressed rows use an opaque highlight.
- Switching a sub-tab (or History's month) keeps the scroll position (`inPlace`); only changing tabs goes back to the top.
- Tabs: Envelopes, History, Expenses (the Inbox count badge is on Expenses). Expenses has sub-tabs Inbox / Archive / Trash shown as icons only (tray with the count, archive box, trash can), all equal width, under one search bar that searches all three (hidden while searching), ranked by match closeness × recency.
- Inbox: pull down to sync (no Sync button); charges under month headings; swipe left to delete into the Trash. In a charge's sheet, "Always do this for …" starts off and applies to an envelope or Move to Trash.
- The edit-expense sheet has no Delete button: rows are deleted by swiping left (like refunds and requests, which are swipes too).
- Trash: holds deleted charges, expenses and moves; swipe to restore (no Restore button); the item's sheet has Delete Permanently (and, for charges, Put it in); auto-deleted after 30 days.
- Rows: under the title only the envelope (dot and name), status icons (card = imported, pencil = by hand, clock = pending, plus tray/can in search results) and the date. Pending rows are italic.
- Banks (in Settings): the bank is a bold header row, accounts listed under it; tap for the bank's page (import on/off, reconnect, disconnect).
- Merchants list: a heading per envelope (then Trash), sorted by envelope order, then name; rows show the merchant's logo (a grey tile with its first letter when there's none or it doesn't load) and name. A merchant is deleted only by swiping left (its sheet has no Delete button).
- Month headings in Expenses have no totals. Row separators are inset on both sides.
- Widgets: days left in the month instead of the month name, no "of $X"; red Inbox count; ⚠ when a bank needs sign-in. Widgets can't sync with Plaid themselves, so no notifications.
- Design for 375 pt wide screens first. Check dark mode too.

## Known limits

- Plaid: Plaid's hosted page opens in Scriptable's in-app Safari; if a bank's sign-in can't complete there, the app shows "Check Again".
- iOS decides how often widgets refresh.
- The tests' widget rendering is an approximation of iOS layout; treat its overflow check as a guard, not proof.
