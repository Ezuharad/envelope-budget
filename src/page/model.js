// Envelopes, colours, monthly budget snapshots, moves.
import { envMoney, isSaving, keyOf, monthBudget } from "../shared/rules.js";
import { save } from "./bridge.js";
import { data } from "./data.js";
import { isCur, nowYM, sum } from "./helpers.js";

/** @type {import("../shared/types").Color[]} */
export const COLORS = ["blue", "green", "orange", "purple", "pink", "teal", "yellow", "indigo", "brown", "mint", "red", "gray"];
export const col = e => `var(--c-${COLORS.includes(e.color) ? e.color : "gray"})`;
export const dot = e => `<span class="dot" style="background:${col(e)}"></span>`;
// Everyday envelopes first, then saving ones (so pickers list savings last).
export const active = () => { const a = data.envelopes.filter(e => !e.deleted); return [...a.filter(e => !isSaving(e)), ...a.filter(isSaving)]; };
export const nextColor = () => {
  const used = new Set(active().map(e => e.color));
  return COLORS.slice(0, 10).find(c => !used.has(c)) || COLORS[active().length % 10];
};
// Envelopes from before colors existed get one each.
let colored = false;
data.envelopes.forEach((e, i) => { if (!COLORS.includes(e.color)) { e.color = COLORS[i % 10]; colored = true; } });
if (colored) save();
export const envById = id => data.envelopes.find(e => e.id === id);

// Freeze each month's budgets so later edits don't rewrite history.
export function ensureSnapshot() {
  const { y, m } = nowYM();
  const k = keyOf(y, m);
  const snap = data.budgets[k] || (data.budgets[k] = {});
  let changed = false;
  for (const e of active()) if (!(e.id in snap)) { snap[e.id] = e.budget; changed = true; }
  if (changed) save();
}
export function setCurrentBudget(id, cents) {
  const { y, m } = nowYM();
  (data.budgets[keyOf(y, m)] || (data.budgets[keyOf(y, m)] = {}))[id] = cents;
}
// The money in an envelope for a month: its budget, any money moved in or
// out, and what a saving envelope carried in (the rules are in shared/rules.js).
export const budgetFor = (env, y, m) => envMoney(data, env, y, m);
// Everyday envelopes, and saving ones (the Envelopes tab's Savings card).
export const everyday = () => active().filter(e => !isSaving(e));
export const savings = () => active().filter(isSaving);
export function expensesFor(id, y, m) {
  return data.expenses.filter(x => {
    const d = new Date(x.ts);
    return x.env === id && d.getFullYear() === y && d.getMonth() === m;
  });
}
export function envelopesForMonth(y, m) {
  const snap = data.budgets[keyOf(y, m)] || {};
  return data.envelopes.filter(e => (e.id in snap) || expensesFor(e.id, y, m).length || (isCur(y, m) && !e.deleted));
}

// Lifetime savings (History's Saved card): for every finished month up to
// and including y/m, the budget that was left at the end (a month that went
// over counts against it). The month in progress isn't finished, so it
// isn't counted. Returns { cents, months, first } (first: earliest month
// counted, or null).
export function savedThrough(y, m) {
  const n = nowYM();
  let end = { y, m };
  if (y > n.y || (y === n.y && m >= n.m)) end = n.m ? { y: n.y, m: n.m - 1 } : { y: n.y - 1, m: 11 };
  // The earliest month with anything in it: an expense, a move or a budget snapshot.
  /** @type {{ y: number, m: number } | null} */
  let start = null;
  const seen = (Y, M) => { if (!start || Y < start.y || (Y === start.y && M < start.m)) start = { y: Y, m: M }; };
  for (const x of [...data.expenses, ...data.moves]) { const d = new Date(x.ts); seen(d.getFullYear(), d.getMonth()); }
  for (const k of Object.keys(data.budgets)) { const [Y, Mo] = k.split("-").map(Number); seen(Y, Mo - 1); }
  let cents = 0, months = 0;
  /** @type {{ y: number, m: number } | null} */
  let first = null;
  for (let Y = start ? start.y : 0, Mo = start ? start.m : 0; start && (Y < end.y || (Y === end.y && Mo <= end.m));) {
    const envs = envelopesForMonth(Y, Mo);
    if (envs.length) {
      // Each month on its own: what a saving envelope carried in was already counted.
      cents += envs.reduce((a, e) => a + monthBudget(data, e, Y, Mo) - sum(expensesFor(e.id, Y, Mo)), 0);
      months++;
      if (!first) first = { y: Y, m: Mo };
    }
    if (Mo === 11) { Y++; Mo = 0; } else Mo++;
  }
  return { cents, months, first };
}
