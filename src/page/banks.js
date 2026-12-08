// Accounts tab → Banks, and a bank's own page.
// Banks: every bank with its accounts under it. Tap the bank for its
// page (where it can be disconnected), an account for the account's page.
import { MONTHS, needsLogin } from "../shared/rules.js";
import { acctName, ago, bank, bankGroupOf, bankGroups, bankItem, connectBank } from "./bank.js";
import { plaid, save } from "./bridge.js";
import { $, esc } from "./helpers.js";
import { I } from "./icons.js";
import { render } from "./render.js";
import { openSheet, toast } from "./sheets.js";

const acctType = t => ({ credit: "Credit card", depository: "Bank account", loan: "Loan", investment: "Investment" })[t] || "Account";
// After an account's type and number: icons for Import Charges off and hidden
// (spans: on the bank's page an <i> in the row would be styled as its switch).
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

export function banksHTML() {
  return bankGroups().map(g => {
    const st = groupStatus(g), head = g[0];
    return `<div class="group bank-card">
        <button class="conn" data-act="bank" data-id="${head.item_id}"><span class="bank-ico">${I.bank}</span>
          <div class="main"><div class="name">${esc(head.name)}</div><div class="meta ${st.bad ? "neg" : ""}">${esc(st.text)}</div></div>
          <span class="disclosure">${I.disc}</span></button>
        ${groupAccounts(g).map(({ it, id, a }) => `<button class="acct${a.hidden ? " hidden-acct" : ""}" data-act="acct" data-id="${esc(it.item_id + ":" + id)}">
          <span class="acct-ico">${I.card}</span><div class="main"><div class="acct-name">${esc(acctName(a))}</div><div class="meta">${acctType(a.type)}${a.mask ? " ••" + esc(a.mask) : ""}${flags(a)}</div></div>
          <span class="disclosure">${I.disc}</span></button>`).join("")}
      </div>`;
  }).join("") + `<button class="add-btn" data-act="bankconnect">Connect Another</button>`;
}

// One bank (all its connections): its accounts (each with a switch to show
// or hide it on the Accounts sub-tab; importing is on each account's own
// page), Add Accounts (Plaid's account picker, for a new card at the same
// login), reconnect and disconnect.
export function bankSheet(id) {
  const g = bankGroupOf(id); if (!g.length) return;
  const head = g[0], st = groupStatus(g);
  const broken = g.find(it => it.error && needsLogin(it.error.error_code));
  const since = g.map(it => it.since).filter(Boolean).sort()[0] || "";
  const [, sm, sd] = since.split("-").map(Number);
  const waiting = (it, acc) => bank.inbox.filter(x => x.item_id === it.item_id && x.account_id === acc).length;
  const key = (it, acc) => esc(it.item_id + ":" + acc);
  const { sheet, close } = openSheet(`
      <div class="sheet-head"><span></span><div class="sheet-title">${esc(head.name)}</div><button class="link bold" id="done">Done</button></div>
      <div class="group"><div class="conn"><span class="bank-ico">${I.bank}</span><div class="main">
        <div class="name">${esc(head.name)}</div><div class="meta ${st.bad ? "neg" : ""}">${esc(st.text)}</div>
        ${sm ? `<div class="meta">Charges from ${MONTHS[sm - 1].slice(0, 3)} ${sd} on</div>` : ""}</div></div></div>
      <div class="form-title">Show on Accounts Tab</div>
      <div class="group">${groupAccounts(g).map(({ it, id: acc, a }) => `<label class="conn acct-show"><div class="main">
        <div class="acct-name">${esc(acctName(a))}</div>
        <div class="meta">${acctType(a.type)}${a.mask ? " ••" + esc(a.mask) : ""}${waiting(it, acc) ? ` · ${waiting(it, acc)} to sort` : ""}<span class="flags">${flags(a)}</span></div></div>
        <input type="checkbox" data-show="${key(it, acc)}" aria-label="Show ${esc(acctName(a))}" ${a.hidden ? "" : "checked"}><i></i></label>`).join("")
      || `<div class="conn"><div class="meta">None yet</div></div>`}</div>
      <button class="add-btn" id="addacc" style="margin-top:12px">Add Accounts</button>
      ${broken ? `<button class="add-btn" id="reconnect">Reconnect</button>` : ""}
      <button class="danger-btn" id="unlink" style="margin-top:14px">Disconnect</button>`);
  $("#done", sheet).onclick = close;
  sheet.addEventListener("change", e => {
    const k = e.target.dataset && e.target.dataset.show; if (!k) return;
    const [itemId, acc] = k.split(":"), it = bankItem(itemId), a = it && it.accounts[acc]; if (!a) return;
    if (e.target.checked) delete a.hidden; else a.hidden = true;
    e.target.closest(".acct-show").querySelector(".flags").innerHTML = flags(a);
    save(); render();
  });
  if (broken) $("#reconnect", sheet).onclick = () => { close(); connectBank(broken.item_id); };
  // A new card comes in through the first (oldest) connection's account picker.
  $("#addacc", sheet).onclick = () => { close(); connectBank(head.item_id, true); };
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
