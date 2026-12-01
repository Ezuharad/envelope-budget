# Envelope Budget — notes for Claude

A personal envelope budgeting app that runs in **Scriptable** on the owner's iPhone 13 mini. The whole app is one file, `src/Envelope Budget.js`, which the owner copies into Scriptable by hand after each change. See README.md for features and commands.

## Workflow for every change

1. Edit `src/Envelope Budget.js`.
2. `npm test` must pass. Add or update tests in `test/` for new behaviour.
3. `npm run screenshots` and look at the PNGs for anything visual (both light and dark). The owner may also try changes in the interactive mock (`npm run mock`, see README), which reloads on save.
4. Tell the owner to paste the new file into Scriptable. Keep explanations short and plain; they are not a developer.

## How the file is organised

- **Storage:** iCloud `EnvelopeBudget/data.json`, backup on launch, corrupt files kept aside.
- **`CSS`:** iOS-style design with light/dark variables (`--bg`, `--card`, `--label`, `--sec`, `--fill`, `--c-<color>` for envelope colors).
- **`app(DATA, CUR, VER)`:** everything that runs *inside the web view*. It is inlined with `app.toString()`, so it **cannot reference anything outside itself** (no outer constants or helpers). Backslashes inside template strings in the outer code get unescaped once, so double them.
- **`PLAID`:** runs on the Scriptable side. Plaid keys and access tokens live in `Keychain` under `envbudget.plaid.*`, never in data.json. Production only (Sandbox mode was removed once tested).
- **Widget (`buildWidget`, `w*` helpers):** native `ListWidget` code; it duplicates a few rules from the app (pace color, moves in budgets, bars mode, `W_SIGN_IN` = the app's `needsLogin` codes), so keep them in step. Widget sizes come from a per-screen table (`widgetBox`); nothing may use fixed widths.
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
- `bank`: `{ items[], inbox[], ignored[], trash[], rules{merchantKey: envId | "trash"}, ruleNames{} }`; an item with `disabled: true` stays connected but isn't synced. `trash` holds deleted Inbox rows plus `trashedAt` for 30 days; their ids stay in `ignored` so syncs never bring them back (restoring removes both).
- `settings`: `{ bars?: "spent" }` (absent = bars show what's left)

Old files must keep loading; add new fields with defaults (`data.x = data.x || …`).

## The owner's preferences (from building this together)

- No hint or tip text in the UI ("swipe left to delete", "tap to…" etc.). Warnings before something irreversible are fine.
- Bars show what's **left** by default (full at the start of the month); Settings can switch them to what's spent. Orange = spending ahead of an even pace; red = over budget.
- Settings live behind an iOS-style gear on the large-title line of every tab (right side): Bars show, Banks, Plaid Keys, Remembered Merchants, and "Gudget vX" at the bottom (bump `VERSION` with each change). New Envelope is a button under the envelope list (like Connect Another).
- Jiggle mode by holding an envelope; no Edit button (a Done button appears only while jiggling).
- Today in the calendar is an inverted cell, not a colored circle.
- Burn-down scrub readout shows only date and amount left, on one line (it must not change the layout). Its y-axis uses even, round steps and extends below $0 by whole steps when overspent.
- History has Burn-down / Calendar / Breakdown. Breakdown areas are merchants only (no envelope names; colour shows the envelope). Untitled expenses or ones titled like their envelope, and 2+ merchants under 1.5% of the month, go into that envelope's "Misc.". Tap an area for its expenses.
- Sheets must stay below the top ~56 pt + safe area, where Scriptable puts its own buttons.
- Behind a sliding row: red (blue to restore) fills everything the row uncovers, with an icon and no word — a trash can whose lid lifts as you slide and swings open past the full-swipe point, then snaps shut as the row goes; restore uses a "back" arrow that turns and spins. Only visible while sliding. Pressed rows use an opaque highlight.
- Inbox: pull down to sync (no Sync button); charges under month headings; swipe left to delete a charge into the Trash. Sub-tabs To Sort / Trash (a trash-can icon, same width as To Sort) only once a bank is connected. Trash: swipe to restore; permanent deletion is in the item's sheet; auto-deleted after 30 days.
- Banks (in Settings): the bank is a bold header row, accounts listed under it; tap for the bank's page (import on/off, reconnect, disconnect).
- Merchants list: sorted by envelope order, then Trash, then name.
- Month headings in Expenses have no totals. Row separators are inset on both sides.
- Widgets: days left in the month instead of the month name, no "of $X"; red Inbox count; ⚠ when a bank needs sign-in. Widgets can't sync with Plaid themselves, so no notifications.
- Design for 375 pt wide screens first. Check dark mode too.

## Known limits

- Plaid: Plaid's hosted page opens in Scriptable's in-app Safari; if a bank's sign-in can't complete there, the app shows "Check Again".
- iOS decides how often widgets refresh.
- The tests' widget rendering is an approximation of iOS layout; treat its overflow check as a guard, not proof.
