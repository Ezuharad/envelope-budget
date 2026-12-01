# Envelope Budget — notes for Claude

A personal envelope budgeting app that runs in **Scriptable** on the owner's iPhone 13 mini. The whole app is one file, `src/Envelope Budget.js`, which the owner copies into Scriptable by hand after each change. See README.md for features and commands.

## Workflow for every change

1. Edit `src/Envelope Budget.js` (commented). `dist/Envelope Budget.js` is the same without comments, made by `npm run build` (runs before `npm test`; `test/dist.test.js` checks it's current and renders identically). Bump `VERSION`.
2. `npm test` must pass. Add or update tests in `test/` for new behaviour.
3. `npm run screenshots` and look at the PNGs for anything visual (both light and dark). The owner may also try changes in the interactive mock (`npm run mock`, see README), which reloads on save.
4. Tell the owner to paste `dist/Envelope Budget.js` into Scriptable. Keep explanations short and plain; they are not a developer.

## How the file is organised

- **Storage:** iCloud `EnvelopeBudget/data.json`, backup on launch, corrupt files kept aside.
- **`CSS`:** iOS-style design with light/dark variables (`--bg`, `--card`, `--label`, `--sec`, `--fill`, `--c-<color>` for envelope colors).
- **`app(DATA, CUR, VER)`:** everything that runs *inside the web view*. It is inlined with `app.toString()`, so it **cannot reference anything outside itself** (no outer constants or helpers). Backslashes inside template strings in the outer code get unescaped once, so double them.
- **`PLAID`:** runs on the Scriptable side. Plaid keys and access tokens live in `Keychain` under `envbudget.plaid.*`, never in data.json. Production only (Sandbox mode was removed once tested).
- **Widget (`buildWidget`, `w*` helpers):** native `ListWidget` code; it duplicates a few rules from the app (pace color, moves in budgets, bars mode, `W_SIGN_IN` = the app's `needsLogin` codes), so keep them in step. Widget sizes come from a per-screen table (`widgetBox`); nothing may use fixed widths. Text that could be too wide for a fixed-width row is sized with `wFit` (estimated widths): don't rely on `minimumScaleFactor` there, because iOS may instead centre the text and cut off both ends. "Left to spend" becomes "Left" when the Inbox badge and warning crowd it.
- **Run section:** widget path, or present the web view and run the message loop.
- **Sheets:** `openSheet` returns `{ sheet, close, live }`; `live(fn)` reruns `fn` after every `render()` while the sheet is open. A closing sheet lets touches through.
- **Mock (`mock/`):** runs the same file in a browser with Scriptable stand-ins (`sim.js`), a scripted fake Plaid (`fake-plaid.js`) and a mouse→touch shim (`page-shim.js`). If the script starts using a new Scriptable API, add a stand-in in `makeEnv` in `mock/sim.js` (and in `test/harness.js`).

### Page ↔ script bridge
The page calls `post()` to queue messages; the script repeatedly runs `evaluateJavaScript("__wait()", true)` and handles `save` (write data.json) and `plaid` (call Plaid, then reply with `__plaidReply`). The loop starts **after an 800 ms delay**; starting it immediately left the screen black on the phone. Don't remove that.

### Data model (data.json)
- `envelopes[]`: `{ id, name, budget (cents), color, deleted? }` (order = display order)
- `expenses[]`: `{ id, env, cents (negative = refund), title, note, ts, plaidId?, plaidCents? }`
- `moves[]`: `{ id, from, to, cents, note, ts }`; they adjust that month's budgets only
- `budgets["YYYY-MM"][envId]`: monthly snapshot so editing a budget doesn't rewrite history
- `expenses[]` may have `pending: true` (from a pending charge; cleared when it posts).
- `bank`: `{ items[], inbox[], ignored[], rules{merchantKey: envId | "trash"}, ruleNames{} }`; an item with `disabled: true` stays connected but isn't synced.
- `trash[]`: `{ type: "charge" | "expense" | "move", item, trashedAt }`, kept 30 days. Trashed charges' ids (and trashed imported expenses' `plaidId`s) stay in `bank.ignored` so syncs never bring them back; restoring removes both. Files from 1.2–1.5 had charges in `bank.trash`; they're moved over on load.
- `settings`: `{ bars?: "spent" }` (absent = bars show what's left)

Old files must keep loading; add new fields with defaults (`data.x = data.x || …`).

## The owner's preferences (from building this together)

- No hint or tip text in the UI ("swipe left to delete", "tap to…" etc.). Warnings before something irreversible are fine.
- Bars show what's **left** by default (full at the start of the month); Settings can switch them to what's spent. Orange = spending ahead of an even pace; red = over budget.
- Settings live behind an iOS-style gear on the large-title line of every tab (right side): Bars show, Banks, Plaid Keys, Remembered Merchants, and "Gudget vX" at the bottom (bump `VERSION` with each change). New Envelope is a button under the envelope list (like Connect Another).
- Jiggle mode by holding an envelope; no Edit button (a Done button appears only while jiggling, on the title line left of the gear).
- No bar above the large titles: the title line (with the gear) is the top of every tab.
- Today in the calendar is an inverted cell, not a colored circle.
- Burn-down scrub readout shows only date and amount left, on one line (it must not change the layout). Its y-axis labels use even, round steps; the top follows the data (plus 4% headroom, no rounding up to an empty step) and the bottom extends below $0 by whole steps when overspent.
- History, top to bottom: Spent card, month selector, chart card (Line / Calendar / Breakdown sub-tabs, chart, readout line, envelope list). No label row above the chart; the readout (scrub date + amount left, a tapped day's or area's total) sits under the chart, above the envelope list, at a fixed height.
- The envelope list is **filter chips** (`state.only`): none picked = all shown; tapping one when all show shows only it; further taps add; tapping a picked one drops it; picking all = none. Same on all three charts; cleared when the month changes. A tapped calendar day or Breakdown area narrows the list to what it contains.
- History sub-tabs: the line chart is called "Line". Breakdown areas are merchants only (no envelope names; colour shows the envelope). Untitled expenses or ones titled like their envelope, and 2+ merchants under 1.5% of the month, go into that envelope's "Misc.". Tap an area for its expenses.
- Sheets must stay below the top ~56 pt + safe area. Swiping down anywhere on a sheet closes it (once it's scrolled to the top).
- Behind a sliding row: red (blue to restore) fills everything the row uncovers, with an icon and no word — a trash can whose lid lifts as you slide and swings open past the full-swipe point, then snaps shut as the row goes; restore uses a "back" arrow that turns and spins. Only visible while sliding. Pressed rows use an opaque highlight.
- Switching a sub-tab (or History's month) keeps the scroll position (`inPlace`); only changing tabs goes back to the top.
- Tabs: Envelopes, History, Expenses (the Inbox count badge is on Expenses). Expenses has sub-tabs Inbox / Archive / Trash shown as icons only (tray with the count, archive box, trash can), all equal width, under one search bar that searches all three (hidden while searching), ranked by match closeness × recency.
- Inbox: pull down to sync (no Sync button); charges under month headings; swipe left to delete into the Trash. In a charge's sheet, "Always do this for …" starts off and applies to an envelope or Move to Trash.
- Trash: holds deleted charges, expenses and moves; swipe to restore; permanent deletion is in the item's sheet; auto-deleted after 30 days.
- Rows: under the title only the envelope (dot and name), status icons (card = imported, pencil = by hand, clock = pending, plus tray/can in search results) and the date. Pending rows are italic.
- Banks (in Settings): the bank is a bold header row, accounts listed under it; tap for the bank's page (import on/off, reconnect, disconnect).
- Merchants list: a heading per envelope (then Trash), sorted by envelope order, then name; rows show just the merchant.
- Month headings in Expenses have no totals. Row separators are inset on both sides.
- Widgets: days left in the month instead of the month name, no "of $X"; red Inbox count; ⚠ when a bank needs sign-in. Widgets can't sync with Plaid themselves, so no notifications.
- Design for 375 pt wide screens first. Check dark mode too.

## Known limits

- Plaid: Plaid's hosted page opens in Scriptable's in-app Safari; if a bank's sign-in can't complete there, the app shows "Check Again".
- iOS decides how often widgets refresh.
- The tests' widget rendering is an approximation of iOS layout; treat its overflow check as a guard, not proof.
