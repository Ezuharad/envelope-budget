// Plaid: syncing, connecting banks, merging charges.
// The page never talks to Plaid directly: it asks the Scriptable side,
// which holds the keys in the Keychain, and merges what comes back.
import { needsLogin, pad } from "../shared/rules.js";
import { accountsSheet } from "./accounts.js";
import { plaid, save } from "./bridge.js";
import { data, trashMoved } from "./data.js";
import { $, esc, nowYM, uid } from "./helpers.js";
import { envById } from "./model.js";
import { render, state } from "./render.js";
import { closeAllSheets, openSheet, toast } from "./sheets.js";

export const bank = data.bank;
// The Trash keeps things for 30 days.
export const TRASH_DAYS = 30;
{
  const keep = data.trash.filter(t => (t.trashedAt || 0) > Date.now() - TRASH_DAYS * 864e5);
  if (keep.length !== data.trash.length || trashMoved) { data.trash = keep; save(); }
}
export const trashEntry = id => data.trash.find(t => t.item.id === id);
// A trashed charge, or a trashed expense that came from it.
const trashedFrom = plaidId => data.trash.find(t => t.type === "charge" ? t.item.id === plaidId : t.item.plaidId === plaidId);
export const bankState = { configured: false, syncing: false, ready: false, pending: null };
export const merchantKey = s => String(s || "").toLowerCase().replace(/\s+/g, " ").trim();
const monthStart = () => { const { y, m } = nowYM(); return `${y}-${pad(m + 1)}-01`; };
export const dateTs = s => { const [Y, M, D] = s.split("-").map(Number); return new Date(Y, M - 1, D, 12).getTime(); };
export const bankItem = id => bank.items.find(i => i.item_id === id);
// Whether a connection imports charges: any of its accounts does (or, with
// none yet, it wasn't turned off). One that doesn't only fetches balances,
// and its sync position stays where it is.
/** @param {import("../shared/types").BankItem} it */
export const imports = it => { const a = Object.values(it.accounts); return a.length ? a.some(x => !x.noImport) : !it.disabled; };
// Two connections to the same bank: Plaid's id for it when both have one
// (connections before 2.10 get it at their next sync), else the same name.
/** @param {import("../shared/types").BankItem} a @param {import("../shared/types").BankItem} b */
export const sameBank = (a, b) => a.institution_id && b.institution_id ? a.institution_id === b.institution_id : a.name === b.name;
// Connections grouped by bank, in the order they were connected (Plaid
// can't merge two connections, so the app shows them as one bank).
export function bankGroups() {
  /** @type {import("../shared/types").BankItem[][]} */
  const groups = [];
  for (const it of bank.items) { const g = groups.find(g => sameBank(g[0], it)); if (g) g.push(it); else groups.push([it]); }
  return groups;
}
export const bankGroupOf = id => bankGroups().find(g => g.some(it => it.item_id === id)) || [];
export const plaidMsg = e => (e && e.error_message) || "Something went wrong talking to Plaid.";
export const ago = ts => {
  if (!ts) return "never";
  const s = Math.round((Date.now() - ts) / 1000);
  return s < 60 ? "just now" : s < 3600 ? `${Math.round(s / 60)} min ago` : s < 86400 ? `${Math.round(s / 3600)} hr ago` : `${Math.round(s / 86400)} d ago`;
};
// An account's name as shown: your nickname for it, else the bank's name.
/** @param {import("../shared/types").Account} a */
export const acctName = a => a.nick || a.name;
export const acctLabel = (it, id) => { const a = it && it.accounts[id]; return a ? `${acctName(a)}${a.mask ? " ••" + a.mask : ""}` : ""; };

const isCardPayment = (it, t) => {
  const a = it.accounts[t.account_id];
  return a && a.type === "credit" && t.cents < 0 && /^(LOAN_PAYMENTS|TRANSFER_IN)\//.test(t.pfc || "");
};

// Fold one item's sync result into the app's data. Returns counts.
function mergeSync(it, res) {
  const n = { inbox: 0, auto: 0, trashed: 0, removed: 0, skipped: 0 };
  if (res.complete) replaceAccounts(it, res.accounts);
  updateAccounts(it, res.accounts);
  if (res.balancesOnly) { it.error = null; return n; }
  const upsert = (t, modified) => {
    if (t.logo && /^https:\/\//.test(t.logo)) bank.logos[merchantKey(t.merchant)] = t.logo;
    if (t.date < it.since) { n.skipped++; return; }
    if (isCardPayment(it, t)) { n.skipped++; return; }
    // A posted transaction replacing its pending version.
    if (t.pending_id) {
      const ex = data.expenses.find(x => x.plaidId === t.pending_id);
      if (ex) {
        if (ex.cents === ex.plaidCents) ex.cents = t.cents;
        ex.plaidId = t.id; ex.plaidCents = t.cents;
        if (t.pending) ex.pending = true; else delete ex.pending;
        return;
      }
      const k = bank.inbox.findIndex(x => x.id === t.pending_id);
      if (k >= 0) bank.inbox.splice(k, 1);
      if (bank.ignored.includes(t.pending_id)) {
        bank.ignored.push(t.id);
        const tr = trashedFrom(t.pending_id);
        if (tr && tr.type === "charge") Object.assign(tr.item, { id: t.id, cents: t.cents, date: t.date, pending: t.pending });
        else if (tr) { tr.item.plaidId = t.id; delete tr.item.pending; }
        return;
      }
    }
    if (bank.ignored.includes(t.id)) {
      const tr = trashedFrom(t.id);
      if (tr && tr.type === "charge") Object.assign(tr.item, { merchant: t.merchant, cents: t.cents, date: t.date, pending: t.pending });
      return;
    }
    const ex = data.expenses.find(x => x.plaidId === t.id);
    if (ex) {
      if (modified && ex.cents === ex.plaidCents) ex.cents = t.cents;
      ex.plaidCents = t.cents;
      if (t.pending) ex.pending = true; else delete ex.pending;
      return;
    }
    const row = { id: t.id, item_id: it.item_id, account_id: t.account_id, merchant: t.merchant, cents: t.cents, date: t.date, pending: t.pending };
    const k = bank.inbox.findIndex(x => x.id === t.id);
    if (k >= 0) { bank.inbox[k] = row; return; }
    // A new charge on an account with Import Charges off.
    const acct = it.accounts[t.account_id];
    if (acct && acct.noImport) { n.skipped++; return; }
    const ruled = bank.rules[merchantKey(t.merchant)], env = ruled && envById(ruled);
    if (ruled === "trash") { bank.ignored.push(t.id); data.trash.push({ type: "charge", item: row, trashedAt: Date.now() }); n.trashed++; }
    else if (env && !env.deleted) { addFromBank(row, env.id); n.auto++; }
    else { bank.inbox.push(row); n.inbox++; }
  };
  (res.added || []).forEach(t => upsert(t, false));
  (res.modified || []).forEach(t => upsert(t, true));
  for (const id of res.removed || []) {
    const k = bank.inbox.findIndex(x => x.id === id);
    if (k >= 0) bank.inbox.splice(k, 1);
    data.trash = data.trash.filter(x => x !== trashedFrom(id));
    const before = data.expenses.length;
    data.expenses = data.expenses.filter(x => x.plaidId !== id);
    n.removed += before - data.expenses.length;
  }
  if (res.next_cursor) it.cursor = res.next_cursor;
  it.lastSync = Date.now(); it.error = null;
  return n;
}

// An account that's back under a new id. Banks sometimes give accounts new
// ids (a new card number, a change at the bank); Plaid then can't find the
// old ones (NO_ACCOUNTS), and picking them again (Add Accounts) brings them
// back under the new ids. Without this they showed twice, the new copy with
// default settings (so importing came back on where you'd turned it off).
// An account Plaid no longer lists, with a twin it does list (same type and
// last four digits, or the same name when there are no digits), hands its
// place over: nickname, Count in Totals, hidden, Import Charges, its spot in
// your order, and its charges in the Inbox and Trash. Only with a complete
// list (`/accounts/get`), so an account is never taken for gone by mistake.
// Charges the bank sends again under the new id aren't matched up: they come
// in like any new charge.
/** @param {import("../shared/types").BankItem} it @param {import("../shared/types").SyncResult["accounts"]} list */
function replaceAccounts(it, list) {
  if (!list || !list.length) return;
  const listed = new Set(list.map(a => a.account_id));
  const same = (x, y) => x.type === y.type && (x.mask && y.mask ? x.mask === y.mask : !x.mask && !y.mask && x.name === y.name);
  const gone = Object.keys(it.accounts).filter(id => !listed.has(id));
  for (const oldId of gone) {
    const old = it.accounts[oldId], twins = list.filter(a => same(a, old));
    // Exactly one twin, and no other gone account that's its twin too: else we can't tell which is which.
    if (twins.length !== 1 || gone.some(id => id !== oldId && it.accounts[id] && same(it.accounts[id], twins[0]))) continue;
    const newId = twins[0].account_id, cur = it.accounts[newId] || /** @type {Partial<import("../shared/types").Account>} */ ({});
    // (Its name, digits, type and balance come from the list right after, in updateAccounts.)
    const kept = /** @type {import("../shared/types").Account} */ ({ ...old, ...cur });
    for (const k of /** @type {const} */ (["nick", "total", "hidden", "noImport"])) { if (k in old) /** @type {any} */ (kept)[k] = old[k]; else delete kept[k]; }
    it.accounts[newId] = kept;
    delete it.accounts[oldId];
    for (const r of bank.inbox) if (r.item_id === it.item_id && r.account_id === oldId) r.account_id = newId;
    for (const t of data.trash) if (t.type === "charge" && t.item.item_id === it.item_id && t.item.account_id === oldId) t.item.account_id = newId;
    if (bank.acctOrder) {
      const ok = `${it.item_id}:${oldId}`, nk = `${it.item_id}:${newId}`;   // acctKey in accounts.js
      bank.acctOrder = bank.acctOrder.filter(k => k !== nk).map(k => k === ok ? nk : k);
    }
  }
}

// Accounts' names and balances from a sync, keeping what the app adds
// (Count in Totals, nickname, hidden, Import Charges).
/** @param {import("../shared/types").BankItem} it @param {import("../shared/types").SyncResult["accounts"]} [list] */
function updateAccounts(it, list) {
  // A new account at a connection that imports nothing comes in off too.
  const off = it.disabled || (Object.keys(it.accounts).length > 0 && !imports(it));
  for (const a of list || []) {
    const old = it.accounts[a.account_id] || /** @type {Partial<import("../shared/types").Account>} */ ({});
    it.accounts[a.account_id] = { name: a.name, mask: a.mask, type: a.type,
      ...(a.bal ? { bal: a.bal } : old.bal ? { bal: old.bal } : {}), ...(old.total === false ? { total: false } : {}), ...(old.nick ? { nick: old.nick } : {}), ...(old.hidden ? { hidden: true } : {}),
      ...(old.noImport || (!it.accounts[a.account_id] && off) ? { noImport: true } : {}) };
  }
}

export function addFromBank(row, envId) {
  data.expenses.push({ id: uid(), env: envId, cents: row.cents, title: row.merchant, note: "", ts: dateTs(row.date), plaidId: row.id, plaidCents: row.cents,
    ...(row.pending ? { pending: true } : {}) });
}

export async function syncBank(manual) {
  if (!bankState.configured || bankState.syncing) return;
  // Banks with importing off still get their balances.
  const items = bank.items.filter(i => !i.error || !needsLogin(i.error.error_code) || manual);
  if (!items.length) { if (manual) toast("Nothing to sync"); return; }
  bankState.syncing = true; render();
  try {
    const results = await plaid("sync", { items: items.map(i => ({ item_id: i.item_id, ...(!imports(i) ? { balancesOnly: true } : { cursor: i.cursor }),
      ...(i.institution_id ? {} : { needInstitution: true }) })) });
    const total = { inbox: 0, auto: 0, trashed: 0, removed: 0 };
    let notReady = false;
    const failed = [];
    for (const r of results) {
      const it = bankItem(r.item_id); if (!it) continue;
      if (r.institution_id) it.institution_id = r.institution_id;
      if (r.error) { it.error = r.error; if (!failed.includes(it.name)) failed.push(it.name); continue; }
      const c = mergeSync(it, r);
      total.inbox += c.inbox; total.auto += c.auto; total.trashed += c.trashed; total.removed += c.removed;
      if (!r.balancesOnly && !r.next_cursor && !(r.added || []).length) notReady = true;
    }
    save();
    const parts = [];
    if (total.inbox) parts.push(`${total.inbox} new to sort`);
    if (total.auto) parts.push(`${total.auto} sorted automatically`);
    if (total.trashed) parts.push(`${total.trashed} sent to Trash`);
    if (total.removed) parts.push(`${total.removed} cancelled charge${total.removed > 1 ? "s" : ""} removed`);
    // A bank that failed is never "Up to date" (until 2.16.2 it was).
    if (failed.length && manual) parts.push(`${failed.length > 1 ? `${failed.length} banks` : failed[0]} couldn't sync`);
    if (parts.length) toast(parts.join(" · "));
    else if (manual) toast(notReady ? "Plaid is still fetching — try again in a minute" : "Up to date");
  } catch (e) { if (manual) toast(plaidMsg(e)); }
  finally { bankState.syncing = false; render(); }
}

// Connect a new bank; with itemId, sign in to that one again; with
// addAccounts too, pick its accounts again (to add one it didn't share).
export async function connectBank(itemId, addAccounts) {
  toast(itemId ? "Opening sign-in…" : "Opening Plaid…");
  try {
    const r = await plaid("connect", { itemId, addAccounts: !!addAccounts });
    afterConnect(r, itemId, !!addAccounts);
  } catch (e) { toast(plaidMsg(e)); }
}
function afterConnect(r, itemId, addAccounts) {
  if (r.pending) { bankState.pending = { ...r, addAccounts }; render(); return; }
  bankState.pending = null;
  if (r.cancelled) { toast("Connection cancelled"); render(); return; }
  if (r.updated) {
    const it = bankItem(itemId); if (it) it.error = null;
    // New accounts arrive with the sync (from /accounts/get).
    save(); toast(addAccounts ? "Accounts updated" : "Reconnected"); syncBank(); return;
  }
  if (r.item_id) {
    const dup = !bankItem(r.item_id) && alreadyConnected(r);
    if (dup) {
      // The same accounts twice would mean every charge and balance twice:
      // undo the new connection and keep the one there is.
      plaid("remove", { itemId: r.item_id }).catch(() => {});
      accountsSheet("banks");
      alreadyConnectedSheet(dup);
      return;
    }
    if (!bankItem(r.item_id)) {
      /** @type {Record<string, import("../shared/types").Account>} */
      const accounts = {};
      for (const a of r.accounts || []) accounts[a.account_id] = { name: a.name, mask: a.mask, type: a.type };   // balances come with the first sync
      bank.items.push({ item_id: r.item_id, name: r.name, ...(r.institution_id ? { institution_id: r.institution_id } : {}),
        since: monthStart(), cursor: "", accounts, lastSync: 0, error: null });
    }
    save();
    // Another connection to a bank that's already here (other accounts):
    // it joins that bank, with its Import setting; no question.
    const it = bankItem(r.item_id), other = it && bank.items.find(x => x !== it && sameBank(x, it));
    if (other) {
      if (!imports(other)) setImport(it, false);
      save(); toast(`Added to ${other.name}`);
      accountsSheet("accounts");
      setTimeout(() => syncBank(true), 1500);
      return;
    }
    askImport(r.item_id);   // names the bank, so no "Connected" toast (it would cover the buttons)
  }
}
// Import Charges for every account of a connection (and its later ones).
/** @param {import("../shared/types").BankItem} it @param {boolean} on */
export function setImport(it, on) {
  for (const a of Object.values(it.accounts)) { if (on) delete a.noImport; else a.noImport = true; }
  if (on || Object.keys(it.accounts).length) delete it.disabled; else it.disabled = true;
}
// A new connection to a bank that's already connected (same bank, and any
// of the same accounts: same last four digits and type, or the same name if
// there are no digits): the existing bank, or null. A second login at the
// same bank, with other accounts, is fine.
function alreadyConnected(r) {
  const same = (x, y) => x.type === y.type && (x.mask && y.mask ? x.mask === y.mask : x.name === y.name);
  return bank.items.find(it =>
    (it.institution_id && r.institution_id ? it.institution_id === r.institution_id : it.name === r.name)
    && (r.accounts || []).some(a => Object.values(it.accounts).some(b => same(a, b)))) || null;
}
// Connecting a bank that's already connected: offer to add accounts to the
// existing connection instead (Plaid always sends every account of a login,
// so a new card at the same bank has to come in this way).
function alreadyConnectedSheet(it) {
  const { sheet, close } = openSheet(`
      <div class="as-group"><div class="as-msg"><b>${esc(it.name)} is already connected</b>Connecting it again would bring in every charge twice.</div>
      <button class="as-btn" id="add">Add Accounts to ${esc(it.name)}</button></div>
      <button class="as-btn cancel" id="no">Cancel</button>`, "as");
  $("#no", sheet).onclick = close;
  $("#add", sheet).onclick = () => { close(); connectBank(it.item_id, true); };
}
// A newly connected bank: import its charges into the Inbox (sheets close
// to show it), or only show its balances (importing off, as on its page;
// Settings → Accounts shows them)? One has to be picked.
function askImport(itemId) {
  const it = bankItem(itemId); if (!it) return;
  const { sheet, close, guard } = openSheet(`
      <div class="as-group"><div class="as-msg"><b>Import charges from ${esc(it.name)}?</b>New charges go to your Inbox to sort into envelopes.</div>
      <button class="as-btn" id="imp">Import Charges</button>
      <button class="as-btn" id="bal">Only Show Balances</button></div>`, "as");
  guard(() => false);
  const go = importing => {
    setImport(it, importing);
    save(); close();
    if (importing) { closeAllSheets(); state.tab = "arch"; state.expView = "inbox"; state.edit = false; scrollTo(0, 0); render(); }
    else accountsSheet("accounts");
    setTimeout(() => syncBank(true), 1500);
  };
  $("#imp", sheet).onclick = () => go(true);
  $("#bal", sheet).onclick = () => go(false);
}
export async function finishPending() {
  const p = bankState.pending; if (!p) return;
  try { afterConnect(await plaid("finish", { linkToken: p.linkToken, itemId: p.itemId }), p.itemId, !!p.addAccounts); }
  catch (e) { toast(plaidMsg(e)); }
}

export async function initBank() {
  try {
    const s = await plaid("status", {});
    bankState.configured = s.configured;
    // Items whose token isn't on this phone (e.g. data synced from another device).
    for (const it of bank.items) if (!s.items.includes(it.item_id)) it.error = { error_code: "NO_TOKEN", error_message: "Reconnect on this phone." };
  } catch (e) {}
  bankState.ready = true;
  render();
  syncBank(false);
}
