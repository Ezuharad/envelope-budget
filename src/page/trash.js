// Moving things into and out of the Trash.
import { MONTHS } from "../shared/rules.js";
import { TRASH_DAYS, acctLabel, addFromBank, bank, bankItem, dateTs, trashEntry } from "./bank.js";
import { save } from "./bridge.js";
import { data } from "./data.js";
import { $, esc, fmt } from "./helpers.js";
import { I } from "./icons.js";
import { active, dot, envById } from "./model.js";
import { render } from "./render.js";
import { openSheet, toast } from "./sheets.js";
import { removeRow } from "./swipe.js";

function collapseRow(kind, id, then) {
  removeRow(document.querySelector(`.swipe[data-kind="${kind}"][data-id="${CSS.escape(id)}"]`), then);
}
// A charge deleted from the Inbox goes to the Trash. Its id stays in
// `ignored` so later syncs don't bring it back.
export function trashCharge(id) {
  const r = bank.inbox.find(x => x.id === id);
  if (!bank.ignored.includes(id)) bank.ignored.push(id);
  bank.inbox = bank.inbox.filter(x => x.id !== id);
  if (r && !trashEntry(id)) data.trash.push({ type: "charge", item: r, trashedAt: Date.now() });
}
// So do deleted expenses and moves (an imported expense's charge stays ignored).
function trashExpense(id) {
  const x = data.expenses.find(e => e.id === id), v = !x && data.moves.find(e => e.id === id);
  if (x) {
    if (x.plaidId && !bank.ignored.includes(x.plaidId)) bank.ignored.push(x.plaidId);
    data.expenses = data.expenses.filter(e => e !== x);
    data.trash.push({ type: "expense", item: x, trashedAt: Date.now() });
  } else if (v) {
    data.moves = data.moves.filter(e => e !== v);
    data.trash.push({ type: "move", item: v, trashedAt: Date.now() });
  }
}
// Take something out of the Trash (it's no longer ignored by syncs).
function untrash(id) {
  const t = trashEntry(id); if (!t) return null;
  data.trash = data.trash.filter(x => x !== t);
  const pid = t.type === "charge" ? id : t.item.plaidId;
  if (pid) bank.ignored = bank.ignored.filter(x => x !== pid);
  return t;
}
// Back where it came from: the Inbox, an envelope, or the moves.
function putBack(t) {
  if (t.type === "charge") bank.inbox.push(t.item);
  else if (t.type === "expense") data.expenses.push(t.item);
  else data.moves.push(t.item);
}
// Swiped away in the Inbox: into the Trash.
export function deleteCharge(id) { trashCharge(id); save(); collapseRow("inbox", id, render); }
export function restoreFromTrash(id) {
  const t = untrash(id); if (!t) return;
  putBack(t); save(); collapseRow("trash", id, render);
}
export function deleteExpense(id) {
  const el = document.querySelector(`.swipe:not([data-kind])[data-id="${CSS.escape(id)}"]`);
  trashExpense(id);
  save();
  removeRow(el, render);
}

// Something in the Trash: delete it for good, or (a charge) put it straight
// into an envelope. Restoring is a swipe.
export function trashSheet(id) {
  const t = trashEntry(id); if (!t) return;
  const gone = new Date((t.trashedAt || Date.now()) + TRASH_DAYS * 864e5);
  const x = t.item, charge = t.type === "charge", move = t.type === "move";
  const envs = active(), when = new Date(charge ? dateTs(x.date) : x.ts);
  const name = charge ? x.merchant : move ? "Move" : x.title || (x.cents < 0 ? "Refund" : "Expense");
  const env = !charge && !move && envById(x.env), acct = charge && acctLabel(bankItem(x.item_id), x.account_id);
  const where = move ? `${esc(envById(x.from).name)} → ${esc(envById(x.to).name)}` : env ? esc(env.name) : acct ? esc(acct) : "";
  const { sheet, close } = openSheet(`
      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>
        <div class="sheet-title">${esc(name)}</div><span></span></div>
      <div class="amount" style="font-size:44px">${x.cents < 0 && !move ? "+" + fmt(-x.cents, false, true) : fmt(Math.abs(x.cents), false, true)}</div>
      <div class="after">${MONTHS[when.getMonth()]} ${when.getDate()}${x.pending ? " · Pending" : ""}${where ? " · " + where : ""}</div>
      ${charge ? `<div class="form-title" style="margin-top:4px">Put it in</div>
      ${envs.length ? `<div class="group pickenv">${envs.map(e => `<button data-env="${e.id}">${dot(e)}<span>${esc(e.name)}</span>${I.disc}</button>`).join("")}</div>`
      : `<div class="empty" style="padding:16px">Create an envelope first.</div>`}` : ""}
      <button class="danger-btn" id="purge" style="margin-top:14px">Delete Permanently</button>
      <div class="note" style="text-align:center">Deleted for good on ${MONTHS[gone.getMonth()].slice(0, 3)} ${gone.getDate()}</div>`);
  $("#cancel", sheet).onclick = close;
  sheet.addEventListener("click", e => {
    const b = e.target.closest("[data-env]"); if (!b) return;
    const env = envById(b.dataset.env);
    addFromBank(untrash(id).item, env.id);
    save(); close(); render(); toast(`${x.merchant} → ${env.name}`);
  });
  $("#purge", sheet).onclick = () => {
    close();
    setTimeout(() => {
      const a = openSheet(`
          <div class="as-group"><div class="as-msg"><b>Delete “${esc(name)}” permanently?</b>This can't be undone.</div>
          <button class="as-btn danger" id="yes">Delete Permanently</button></div>
          <button class="as-btn cancel" id="no">Cancel</button>`, "as");
      $("#no", a.sheet).onclick = a.close;
      $("#yes", a.sheet).onclick = () => { a.close(); data.trash = data.trash.filter(e => e !== t); save(); render(); toast("Deleted"); };
    }, 250);
  };
}
