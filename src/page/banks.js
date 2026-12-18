// Settings → Accounts → Banks, and a bank's own page.
// Banks: every bank with its accounts under it. Tap the bank for its
// page (where it can be disconnected), an account for the account's page.
import { MONTHS, needsLogin } from "../shared/rules.js";
import { accountSheet } from "./accounts.js";
import { acctName, ago, bank, bankGroupOf, bankGroups, connectBank } from "./bank.js";
import { plaid, save } from "./bridge.js";
import { $, esc } from "./helpers.js";
import { I } from "./icons.js";
import { render } from "./render.js";
import { openSheet, toast } from "./sheets.js";

const acctType = t => ({ credit: "Credit card", depository: "Bank account", loan: "Loan", investment: "Investment" })[t] || "Account";
// After an account's type and number: icons for Import Charges off and hidden
// (spans, like the rest of the row's text).
const flag = (svg, label) => `<span class="mi" role="img" aria-label="${label}">${svg}</span>`;
/** @param {import("../shared/types").Account} a */
const flags = a => (a.noImport ? flag(I.noImport, "Not importing") : "") + (a.hidden ? flag(I.eyeOff, "Hidden") : "");
function bankStatus(it) {
  if (it.error && needsLogin(it.error.error_code)) return { text: "Needs you to sign in again", bad: true };
  if (it.error) return { text: needsLogin(it.error.error_code) ? "Needs you to sign in again" : it.error.error_message || "Sync failed", bad: true };
  return { text: `Synced ${ago(it.lastSync)}`, bad: false };
}
// Connections to the same bank show as one bank (bankGroups): its accounts
// from all of them, one status (the worst), one Import switch, one
// Disconnect. Each connection still syncs on its own.
function groupStatus(g) {
  const sts = g.map(bankStatus);
  return sts.find(x => x.bad) || sts[0];
}
/** @param {import("../shared/types").BankItem[]} g */
const groupAccounts = g => g.flatMap(it => Object.entries(it.accounts).map(([id, a]) => ({ it, id, a })));

// An account under its bank, the full width of the card: its type and
// number, then (on the bank's page) how many of its charges wait in the Inbox.
const acctRow = (it, id, a, extra = "") => `<button class="acct${a.hidden ? " hidden-acct" : ""}" data-act="acct" data-id="${esc(it.item_id + ":" + id)}">
          <span class="acct-ico">${I.card}</span><div class="main"><div class="acct-name">${esc(acctName(a))}</div><div class="meta">${acctType(a.type)}${a.mask ? " ••" + esc(a.mask) : ""}${extra}${flags(a)}</div></div>
          <span class="disclosure">${I.disc}</span></button>`;
export function banksHTML() {
  return bankGroups().map(g => {
    const st = groupStatus(g), head = g[0];
    return `<div class="group bank-card">
        <button class="conn" data-act="bank" data-id="${head.item_id}"><span class="bank-ico">${I.bank}</span>
          <div class="main"><div class="name">${esc(head.name)}</div><div class="meta ${st.bad ? "neg" : ""}">${esc(st.text)}</div></div>
          <span class="disclosure">${I.disc}</span></button>
        ${groupAccounts(g).map(({ it, id, a }) => acctRow(it, id, a)).join("")}
      </div>`;
  }).join("") + `<button class="add-btn" data-act="bankconnect">Connect Another</button>`;
}

// One bank (all its connections): its accounts (tap one for its page, where
// it's shown or hidden and imports or not), Add Accounts (Plaid's account
// picker, for a new card at the same login), reconnect and disconnect.
export function bankSheet(id) {
  const g = bankGroupOf(id); if (!g.length) return;
  const head = g[0], st = groupStatus(g);
  const broken = g.find(it => it.error && needsLogin(it.error.error_code));
  // Add Accounts goes to the connection that lost its accounts, if one has.
  const lost = g.find(it => it.error && it.error.error_code === "NO_ACCOUNTS");
  const since = g.map(it => it.since).filter(Boolean).sort()[0] || "";
  const [, sm, sd] = since.split("-").map(Number);
  const waiting = (it, acc) => bank.inbox.filter(x => x.item_id === it.item_id && x.account_id === acc).length;
  const acctsHTML = () => groupAccounts(bankGroupOf(id)).map(({ it, id: acc, a }) => acctRow(it, acc, a, waiting(it, acc) ? ` · ${waiting(it, acc)} to sort` : "")).join("")
    || `<div class="conn"><div class="meta">None yet</div></div>`;
  const { sheet, close, live } = openSheet(`
      <div class="sheet-head"><span></span><div class="sheet-title">${esc(head.name)}</div><button class="link bold" id="done">Done</button></div>
      <div class="group"><div class="conn"><span class="bank-ico">${I.bank}</span><div class="main">
        <div class="name">${esc(head.name)}</div><div class="meta ${st.bad ? "neg" : ""}">${esc(st.text)}</div>
        ${sm ? `<div class="meta">Charges from ${MONTHS[sm - 1].slice(0, 3)} ${sd} on</div>` : ""}</div></div></div>
      <div class="form-title">Accounts</div>
      <div class="group" id="bankAccts">${acctsHTML()}</div>
      <button class="add-btn" id="addacc" style="margin-top:12px">Add Accounts</button>
      ${broken ? `<button class="add-btn" id="reconnect">Reconnect</button>` : ""}
      <button class="danger-btn" id="unlink" style="margin-top:14px">Disconnect</button>`);
  $("#done", sheet).onclick = close;
  // Its accounts change from their own pages (nickname, hidden, importing).
  live(() => { $("#bankAccts", sheet).innerHTML = acctsHTML(); });
  sheet.addEventListener("click", e => {
    const row = e.target.closest('[data-act="acct"]'); if (row) accountSheet(row.dataset.id, true);
  });
  if (broken) $("#reconnect", sheet).onclick = () => { close(); connectBank(broken.item_id); };
  // A new card comes in through the first (oldest) connection's account picker.
  $("#addacc", sheet).onclick = () => { close(); connectBank((lost || head).item_id, true); };
  $("#unlink", sheet).onclick = () => { close(); setTimeout(() => confirmUnlink(id), 250); };
}

// Disconnect a bank: every connection to it.
function confirmUnlink(id) {
  const g = bankGroupOf(id); if (!g.length) return;
  const { sheet, close } = openSheet(`
      <div class="as-group"><div class="as-msg"><b>Disconnect ${esc(g[0].name)}?</b>Charges already sorted stay in your envelopes. Plaid's free plan won't give this connection slot back.</div>
      <button class="as-btn danger" id="yes">Disconnect</button></div>
      <button class="as-btn cancel" id="no">Cancel</button>`, "as");
  $("#no", sheet).onclick = close;
  $("#yes", sheet).onclick = async () => {
    close();
    const ids = g.map(it => it.item_id);
    for (const itemId of ids) { try { await plaid("remove", { itemId }); } catch (e) {} }
    bank.items = bank.items.filter(i => !ids.includes(i.item_id));
    bank.inbox = bank.inbox.filter(x => !ids.includes(x.item_id));
    save(); render(); toast("Disconnected");
  };
}
