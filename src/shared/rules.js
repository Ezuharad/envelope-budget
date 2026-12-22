// Rules the app and the widget both follow, so they always agree: imported
// by the page (src/page/) and by the widget (src/script/widget.js). Keep it
// free of anything that only exists on one side (the page's document, or
// Scriptable's APIs).

/** @typedef {import("./types").Data} Data */
/** @typedef {import("./types").Envelope} Envelope */
/** @typedef {import("./types").Move} Move */

export const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
export const pad = n => String(n).padStart(2, "0");
// data.budgets key for a month (m counts from 0): "2026-11".
export const keyOf = (y, m) => `${y}-${pad(m + 1)}`;
export const commas = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

// Cents as money: "-$1,234.56", or whole dollars.
/** @param {number} c @param {boolean | undefined} whole @param {string} cur */
export function money(c, whole, cur) {
  const a = Math.abs(c) / 100;
  return (c < 0 ? "-" : "") + cur + commas(whole ? String(Math.round(a)) : a.toFixed(2));
}

// How much of the month has gone by: today counts as used up. Past months
// are fully used; future months haven't started. No month = this month.
/** @param {number} [y] @param {number} [m] month, from 0 */
export function paceFrac(y, m) {
  const n = new Date(), ny = n.getFullYear(), nm = n.getMonth();
  if (y === undefined || (y === ny && m === nm)) return n.getDate() / new Date(ny, nm + 1, 0).getDate();
  return y < ny || (y === ny && m < nm) ? 1 : 0;
}
// A saving envelope keeps what's left (or what it's short) from month to
// month (keep: the month it started); it's made on the Envelopes tab's
// Savings card.
/** @param {Envelope} e */
export const isSaving = e => !!e.keep;
// Envelopes track the even pace unless turned off (pace: false), for things
// paid all at once like rent. Saving envelopes never do.
/** @param {Envelope} e */
export const paced = e => e.pace !== false && !isSaving(e);

// Red once over budget; orange while spending is ahead of an even pace (never
// for an envelope that doesn't track pace).
/** @type {(left: number, budget: number, y?: number, m?: number, tracksPace?: boolean) => "red" | "orange" | "green"} */
export const tone = (left, budget, y, m, tracksPace = true) => left < 0 ? "red"
  : (tracksPace && budget > 0 && (budget - left) / budget > paceFrac(y, m) + 1e-9 ? "orange" : "green");

// The colour for several envelopes together: red once they're over in total;
// orange while the ones that track pace are, together, ahead of it.
/** @param {{ e: Envelope, budget: number, spent: number }[]} rows @param {number} [y] @param {number} [m] */
export function totalTone(rows, y, m) {
  const sumOf = (list, k) => list.reduce((a, r) => a + r[k], 0);
  if (sumOf(rows, "budget") - sumOf(rows, "spent") < 0) return "red";
  const p = rows.filter(r => paced(r.e)), pb = sumOf(p, "budget");
  return tone(pb - sumOf(p, "spent"), pb, y, m) === "green" ? "green" : "orange";
}

// Money moved into minus money moved out of envelope `id` in a month (moves
// only change that month's budgets). skipId leaves one move out.
/** @param {Move[] | undefined} moves @param {string} id @param {number} y @param {number} m @param {string} [skipId] */
export function netMoved(moves, id, y, m, skipId) {
  let n = 0;
  for (const v of moves || []) {
    if (v.id === skipId) continue;
    const d = new Date(v.ts);
    if (d.getFullYear() !== y || d.getMonth() !== m) continue;
    if (v.to === id) n += v.cents;
    if (v.from === id) n -= v.cents;
  }
  return n;
}
// An envelope's budget for a month before moves: that month's snapshot, or
// its current budget if the month has none for it.
/** @param {Data} d @param {Envelope} env @param {number} y @param {number} m @returns {number} */
export function snapshotBudget(d, env, y, m) {
  const snap = (d.budgets || {})[keyOf(y, m)];
  return snap && env.id in snap ? snap[env.id] : env.budget;
}
// A month's budget for an envelope, including money moved in or out.
/** @type {(d: Data, env: Envelope, y: number, m: number) => number} */
export const monthBudget = (d, env, y, m) => snapshotBudget(d, env, y, m) + netMoved(d.moves, env.id, y, m);

// What a saving envelope brings into month y/m: for every month from the
// one it started keeping leftovers (env.keep) to the one before y/m, its
// budget (with moves) minus what was spent. Negative when it overspent: the
// coming months pay that back first. 0 for other envelopes.
/** @param {Data} d @param {Envelope} env @param {number} y @param {number} m */
export function carriedIn(d, env, y, m) {
  if (!isSaving(env)) return 0;
  let [Y, M] = String(env.keep).split("-").map(Number); M--;
  if (!(Y >= 0 && M >= 0) || Y > y || (Y === y && M >= m)) return 0;
  const spent = {};
  for (const x of d.expenses || []) {
    if (x.env !== env.id) continue;
    const t = new Date(x.ts), k = keyOf(t.getFullYear(), t.getMonth());
    spent[k] = (spent[k] || 0) + x.cents;
  }
  let n = 0;
  for (; Y < y || (Y === y && M < m); M === 11 ? (Y++, M = 0) : M++) n += monthBudget(d, env, Y, M) - (spent[keyOf(Y, M)] || 0);
  return n;
}
// The money in an envelope for a month: its budget with moves, plus what a
// saving envelope carried in. What's left of it is a saving envelope's balance.
/** @type {(d: Data, env: Envelope, y: number, m: number) => number} */
export const envMoney = (d, env, y, m) => monthBudget(d, env, y, m) + carriedIn(d, env, y, m);

// How full a budget bar is, 0–1. Bars show what's left by default (full on
// the 1st, shrinking); Settings can switch them to what's spent.
/** @param {Data} d */
export const showsSpent = d => (d.settings || {}).bars === "spent";
// Settings → Show Cents (on unless turned off): when off, the tabs and
// widgets show whole dollars; sheets (one item, or something you type in)
// always show cents.
/** @param {Data} d */
export const showsCents = d => (d.settings || {}).cents !== false;
/** @param {number} spent @param {number} budget @param {boolean} spentMode */
export function barFrac(spent, budget, spentMode) {
  const f = spentMode ? (budget > 0 ? spent / budget : spent > 0 ? 1 : 0)
    : budget > 0 ? (budget - spent) / budget : 0;
  return Math.max(0, Math.min(1, f));
}

// Plaid errors that mean a bank needs signing in again (or reconnecting).
/** @param {string} code */
export const needsLogin = code => ["ITEM_LOGIN_REQUIRED", "PENDING_EXPIRATION", "PENDING_DISCONNECT", "NO_TOKEN",
  "OAUTH_INVALID_TOKEN", "OAUTH_CONSENT_EXPIRED", "INVALID_ACCESS_TOKEN"].includes(code);
// Sync errors that get no red dot: ones that pass by themselves (no
// internet, Plaid or the bank busy or down) and wrong Plaid keys (not one
// bank's problem; Settings → Plaid Keys). The bank's row still says so, in red.
const PASSING = ["NETWORK", "PRODUCT_NOT_READY", "RATE_LIMIT", "RATE_LIMIT_EXCEEDED", "INSTITUTION_DOWN", "INSTITUTION_NOT_RESPONDING",
  "INSTITUTION_NOT_AVAILABLE", "INTERNAL_SERVER_ERROR", "PLANNED_MAINTENANCE", "INVALID_API_KEYS"];
/** A connection whose last sync failed in a way that needs you (signing in, or e.g. NO_ACCOUNTS: pick its accounts again). */
export const bankBroken = it => !!it.error && !PASSING.includes(it.error.error_code);
// Any such connection, importing or not (banks with importing off still
// bring their balances): the red dot on the Settings gear, Settings →
// Accounts and its Banks tab, and the widget's alert. (Until 2.16.2 only
// sign-in counted, so a bank that had lost its accounts stopped importing unseen.)
/** @param {Data} d */
export const bankTrouble = d => ((d.bank && d.bank.items) || []).some(bankBroken);

// Accounts (from Plaid). A credit card turns orange once this share of its
// limit is used (Settings; 0 = never) and red at the limit.
export const CARD_WARN_DEFAULT = 30;
/** @param {Data} d */
export const cardWarnPct = d => { const v = (d.settings || {}).cardWarn; return typeof v === "number" ? v : CARD_WARN_DEFAULT; };
// How much of a card's limit is used, 0–1 (null without a limit).
/** @param {import("./types").Account} a */
export const cardUsed = a => {
  const b = a.bal; if (!b || !b.limit || b.limit <= 0 || b.current == null) return null;
  return Math.max(0, b.current) / b.limit;
};
/** @param {import("./types").Account} a @param {number} warnPct @returns {"red" | "orange" | "green"} */
export function cardTone(a, warnPct) {
  const u = cardUsed(a);
  if (u == null) return "green";
  if (u >= 1 - 1e-9) return "red";
  return warnPct > 0 && u * 100 >= warnPct - 1e-9 ? "orange" : "green";
}
// A credit card at or past the warning level (counted in totals, not
// hidden): the widget's card alert.
/** @param {Data} d */
export function cardAlert(d) {
  const pct = cardWarnPct(d), items = (d.bank && d.bank.items) || [];
  return items.some(it => Object.values(it.accounts || {}).some(a => a.type === "credit" && a.total !== false && !a.hidden && cardTone(a, pct) !== "green"));
}
