// Fills in defaults so files from older versions load, and moves old fields
// to where they live now.
// What the Scriptable side put in the page (see script/page.js).
const boot = window.__boot;
export const CUR = boot.cur;   // currency symbol
export const VER = boot.ver;   // version, for Settings
export const BUILD = boot.build;   // build stamp, under the version
/** @type {import("../shared/types").LoadedData} (once the defaults below are filled in) */
export const data = /** @type {any} */ (boot.data);
data.envelopes = data.envelopes || [];
data.expenses = data.expenses || [];
data.budgets = data.budgets || {};
data.moves = data.moves || [];   // money moved between envelopes: { id, from, to, cents, note, ts }
data.bank = data.bank || {};
data.bank.items = data.bank.items || [];
data.bank.inbox = data.bank.inbox || [];
data.bank.ignored = data.bank.ignored || [];
// The Trash: deleted Inbox charges, expenses and moves, kept 30 days.
// { type: "charge" | "expense" | "move", item, trashedAt }
data.trash = data.trash || [];
export const trashMoved = !!data.bank.trash;
if (trashMoved) {   // files from 1.2–1.5 kept deleted charges under bank
  for (const { trashedAt, ...item } of data.bank.trash) data.trash.push({ type: "charge", item, trashedAt });
  delete data.bank.trash;
}
// Before 2.12 importing was turned off for a whole bank (disabled); now
// it's per account (noImport). A connection with no accounts yet keeps
// disabled, for the accounts it gets later.
for (const it of data.bank.items) {
  const accts = Object.values(it.accounts || {});
  if (it.disabled && accts.length) { for (const a of accts) a.noImport = true; delete it.disabled; }
}
data.bank.rules = data.bank.rules || {};
data.bank.ruleNames = data.bank.ruleNames || {};
data.bank.logos = data.bank.logos || {};   // merchantKey → logo URL (from Plaid)
// Subscriptions added by hand and swiped away (see shared/subs.js).
data.bank.subs = data.bank.subs || { added: [], dismissed: [] };
data.bank.subs.added = data.bank.subs.added || [];
data.bank.subs.dismissed = data.bank.subs.dismissed || [];
data.settings = data.settings || {};   // { bars: "left" | "spent" }
