# Envelope Budget — notes for Claude

A personal envelope budgeting app that runs in **Scriptable** on the owner's iPhone 13 mini. The whole app is one file, `src/Envelope Budget.js`, which the owner copies into Scriptable by hand after each change. See README.md for features and commands.

## Workflow for every change

1. Edit `src/Envelope Budget.js`.
2. `npm test` must pass. Add or update tests in `test/` for new behaviour.
3. `npm run screenshots` and look at the PNGs for anything visual (both light and dark).
4. Tell the owner to paste the new file into Scriptable. Keep explanations short and plain; they are not a developer.

## How the file is organised

- **Storage:** iCloud `EnvelopeBudget/data.json`, backup on launch, corrupt files kept aside.
- **`CSS`:** iOS-style design with light/dark variables (`--bg`, `--card`, `--label`, `--sec`, `--fill`, `--c-<color>` for envelope colors).
- **`app(DATA, CUR)`:** everything that runs *inside the web view*. It is inlined with `app.toString()`, so it **cannot reference anything outside itself** (no outer constants or helpers). Backslashes inside template strings in the outer code get unescaped once, so double them.
- **`PLAID`:** runs on the Scriptable side. Plaid keys and access tokens live in `Keychain` under `envbudget.plaid.*`, never in data.json.
- **Widget (`buildWidget`, `w*` helpers):** native `ListWidget` code; it duplicates a few rules from the app (pace color, moves in budgets), so keep them in step. Widget sizes come from a per-screen table (`widgetBox`); nothing may use fixed widths.
- **Run section:** widget path, or present the web view and run the message loop.

### Page ↔ script bridge
The page calls `post()` to queue messages; the script repeatedly runs `evaluateJavaScript("__wait()", true)` and handles `save` (write data.json) and `plaid` (call Plaid, then reply with `__plaidReply`). The loop starts **after an 800 ms delay**; starting it immediately left the screen black on the phone. Don't remove that.

### Data model (data.json)
- `envelopes[]`: `{ id, name, budget (cents), color, deleted? }` (order = display order)
- `expenses[]`: `{ id, env, cents (negative = refund), title, note, ts, plaidId?, plaidCents? }`
- `moves[]`: `{ id, from, to, cents, note, ts }`; they adjust that month's budgets only
- `budgets["YYYY-MM"][envId]`: monthly snapshot so editing a budget doesn't rewrite history
- `bank`: `{ items[], inbox[], ignored[], rules{merchantKey: envId}, ruleNames{} }`

Old files must keep loading; add new fields with defaults (`data.x = data.x || …`).

## The owner's preferences (from building this together)

- No hint or tip text in the UI ("swipe left to delete", "tap to…" etc.). Warnings before something irreversible are fine.
- Bars show what's **left** (full at the start of the month). Orange = spending ahead of an even pace; red = over budget.
- Jiggle mode by holding an envelope; no Edit button (a Done button appears only while jiggling).
- Today in the calendar is an inverted cell, not a colored circle.
- Burn-down scrub readout shows only date and amount left, on one line (it must not change the layout).
- Sheets must stay below the top ~56 pt + safe area, where Scriptable puts its own buttons.
- Delete buttons behind rows only appear while sliding; pressed rows use an opaque highlight.
- Inbox: pull down to sync (no Sync button); To Sort / Banks sub-tabs only once a bank is connected; gear icon opens Plaid keys and remembered merchants.
- Design for 375 pt wide screens first. Check dark mode too.

## Known limits

- Plaid: Plaid's hosted page opens in Scriptable's in-app Safari; if a bank's sign-in can't complete there, the app shows "Check Again".
- iOS decides how often widgets refresh.
- The tests' widget rendering is an approximation of iOS layout; treat its overflow check as a guard, not proof.
