// Accounts tab → Banks, and a bank's own page.
// Banks: every connection with its accounts under it. Tap the bank for its
// page (where it can be disconnected), an account for the account's page.
import { MONTHS, needsLogin } from "../shared/rules.js";
import { acctName, ago, bank, bankItem, connectBank, syncBank } from "./bank.js";
import { plaid, save } from "./bridge.js";
import { $, esc } from "./helpers.js";
import { I } from "./icons.js";
import { render } from "./render.js";
import { openSheet, toast } from "./sheets.js";

const acctType = t => ({ credit: "Credit card", depository: "Bank account", loan: "Loan", investment: "Investment" })[t] || "Account";
function bankStatus(it) {
  if (it.error && needsLogin(it.error.error_code)) return { text: "Needs you to sign in again", bad: true };
  if (it.disabled) return { text: `Not importing${it.lastSync ? ` · Synced ${ago(it.lastSync)}` : ""}`, bad: false };
  if (it.error) return { text: needsLogin(it.error.error_code) ? "Needs you to sign in again" : it.error.error_message || "Sync failed", bad: true };
  return { text: `Synced ${ago(it.lastSync)}`, bad: false };
}
export function banksHTML() {
  return bank.items.map(it => {
    const st = bankStatus(it);
    return `<div class="group bank-card${it.disabled ? " paused" : ""}">
        <button class="conn" data-act="bank" data-id="${it.item_id}"><span class="bank-ico">${I.bank}</span>
          <div class="main"><div class="name">${esc(it.name)}</div><div class="meta ${st.bad ? "neg" : ""}">${esc(st.text)}</div></div>
          <span class="disclosure">${I.disc}</span></button>
        ${Object.entries(it.accounts).map(([id, a]) => `<button class="acct${a.hidden ? " hidden-acct" : ""}" data-act="acct" data-id="${esc(it.item_id + ":" + id)}">
          <span class="acct-ico">${I.card}</span><div class="main"><div class="acct-name">${esc(acctName(a))}</div><div class="meta">${acctType(a.type)}${a.mask ? " ••" + esc(a.mask) : ""}${a.hidden ? " · Hidden" : ""}</div></div>
          <span class="disclosure">${I.disc}</span></button>`).join("")}
      </div>`;
  }).join("") + `<button class="add-btn" data-act="bankconnect">Connect Another</button>`;
}

// One bank: its accounts (each with a switch to show or hide it on the
// Accounts sub-tab), Add Accounts (Plaid's account picker, for a new card at
// the same login), importing on/off, reconnect and disconnect.
export function bankSheet(id) {
  const it = bankItem(id); if (!it) return;
  const st = bankStatus(it), bad = it.error && needsLogin(it.error.error_code);
  const [, sm, sd] = (it.since || "").split("-").map(Number);
  const waiting = acc => bank.inbox.filter(x => x.item_id === id && x.account_id === acc).length;
  const { sheet, close } = openSheet(`
      <div class="sheet-head"><span></span><div class="sheet-title">${esc(it.name)}</div><button class="link bold" id="done">Done</button></div>
      <div class="group"><div class="conn"><span class="bank-ico">${I.bank}</span><div class="main">
        <div class="name">${esc(it.name)}</div><div class="meta ${st.bad ? "neg" : ""}">${esc(st.text)}</div>
        ${sm ? `<div class="meta">Charges from ${MONTHS[sm - 1].slice(0, 3)} ${sd} on</div>` : ""}</div></div></div>
      <div class="form-title">Show on Accounts Tab</div>
      <div class="group">${Object.entries(it.accounts).map(([acc, a]) => `<label class="conn acct-show"><div class="main">
        <div class="acct-name">${esc(acctName(a))}</div>
        <div class="meta">${acctType(a.type)}${a.mask ? " ••" + esc(a.mask) : ""}${waiting(acc) ? ` · ${waiting(acc)} to sort` : ""}<span class="hid">${a.hidden ? " · Hidden" : ""}</span></div></div>
        <input type="checkbox" data-show="${esc(acc)}" aria-label="Show ${esc(acctName(a))}" ${a.hidden ? "" : "checked"}><i></i></label>`).join("")
      || `<div class="conn"><div class="meta">None yet</div></div>`}</div>
      <button class="add-btn" id="addacc" style="margin-top:12px">Add Accounts</button>
      <label class="toggle" style="margin-top:22px"><span>Import New Charges</span><input type="checkbox" id="on" ${it.disabled ? "" : "checked"}><i></i></label>
      ${bad ? `<button class="add-btn" id="reconnect">Reconnect</button>` : ""}
      <button class="danger-btn" id="unlink" style="margin-top:14px">Disconnect</button>`);
  $("#done", sheet).onclick = close;
  sheet.addEventListener("change", e => {
    const k = e.target.dataset && e.target.dataset.show, a = k && it.accounts[k]; if (!a) return;
    if (e.target.checked) delete a.hidden; else a.hidden = true;
    e.target.closest(".acct-show").querySelector(".hid").textContent = a.hidden ? " · Hidden" : "";
    save(); render();
  });
  $("#on", sheet).onchange = e => {
    if (e.target.checked) delete it.disabled; else it.disabled = true;
    save(); render();
    syncBank(false);
  };
  if (bad) $("#reconnect", sheet).onclick = () => { close(); connectBank(id); };
  $("#addacc", sheet).onclick = () => { close(); connectBank(id, true); };
  $("#unlink", sheet).onclick = () => { close(); setTimeout(() => confirmUnlink(id), 250); };
}

function confirmUnlink(id) {
  const it = bankItem(id); if (!it) return;
  const { sheet, close } = openSheet(`
      <div class="as-group"><div class="as-msg"><b>Disconnect ${esc(it.name)}?</b>Charges already sorted stay in your envelopes. Plaid's free plan won't give this connection slot back.</div>
      <button class="as-btn danger" id="yes">Disconnect</button></div>
      <button class="as-btn cancel" id="no">Cancel</button>`, "as");
  $("#no", sheet).onclick = close;
  $("#yes", sheet).onclick = async () => {
    close();
    try { await plaid("remove", { itemId: id }); } catch (e) {}
    bank.items = bank.items.filter(i => i.item_id !== id);
    bank.inbox = bank.inbox.filter(x => x.item_id !== id);
    save(); render(); toast("Disconnected");
  };
}
