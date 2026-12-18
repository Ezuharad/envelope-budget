// The Inbox and Trash lists, pull to sync, and sorting a charge.
// Inbox sub-tab: set-up prompts until a bank is connected, then the charges.
import { MONTHS, bankBroken, keyOf, needsLogin } from "../shared/rules.js";
import { suppressTaps } from "./actions.js";
import { acctLabel, addFromBank, bank, bankItem, bankState, dateTs, imports, merchantKey, syncBank } from "./bank.js";
import { save } from "./bridge.js";
import { data } from "./data.js";
import { $, esc, fmt, targetOf } from "./helpers.js";
import { I } from "./icons.js";
import { active, dot, envById } from "./model.js";
import { render, state, view } from "./render.js";
import { behind, expRow, front, metaLine, moveRow, rightActs } from "./rows.js";
import { openSheet, toast } from "./sheets.js";
import { trashCharge } from "./trash.js";

export function inboxListHTML() {
  if (!bankState.ready) return `<div class="empty">Loading…</div>`;
  if (!bankState.configured) return `<div class="empty">${I.bank}<b>Import from your bank</b>
      Connect your card through Plaid and new charges will show up here to sort into envelopes.<br>
      <button class="pill" data-act="plaidkeys">Set Up Plaid</button></div>`;
  if (!bank.items.length) return pendingBanner() + `<div class="empty">${I.bank}<b>Connect your card</b>
      <button class="pill" data-act="bankconnect">Connect a Card</button></div>`;
  return pendingBanner() + sortListHTML();
}
export const pendingBanner = () => bankState.pending ? `<div class="banner">
      <div><b>Finished signing in?</b>Plaid didn't report back yet.</div>
      <button class="pill small" data-act="bankfinish">Check Again</button></div>` : "";

// Rows under month headings, newest first. tsOf gives a row's time.
export function byMonth(rows, rowHTML, tsOf) {
  const groups = [];
  for (const r of rows.slice().sort((a, b) => tsOf(b) - tsOf(a))) {
    const d = new Date(tsOf(r)), k = keyOf(d.getFullYear(), d.getMonth());
    if (!groups.length || groups[groups.length - 1].k !== k) groups.push({ k, d, rows: [] });
    groups[groups.length - 1].rows.push(r);
  }
  return groups.map((g, i) => `<div class="section-title"${i ? "" : ' style="margin-top:4px"'}>${MONTHS[g.d.getMonth()]} ${g.d.getFullYear()}</div>
      <div class="group">${g.rows.map(rowHTML).join("")}</div>`).join("");
}
// One imported charge (Inbox, Trash, search).
export function chargeRow(r, kind, where) {
  const acts = rightActs(kind, r.cents);
  return `<div class="swipe" data-id="${esc(r.id)}" data-kind="${kind}"${acts ? ` data-right="${acts}"` : ""}>${front(acts, r.id)}${behind(kind, "inboxdel", r.id)}
      <div class="swipe-body${r.pending ? " pend" : ""}" data-act="${kind === "trash" ? "trashitem" : "sort"}" data-id="${esc(r.id)}">
        <div class="main"><div class="name" style="font-weight:400">${esc(r.merchant)}</div>
        <div class="meta">${metaLine({ imported: true, ts: dateTs(r.date), where })}</div></div>
        <div class="amt ${r.cents < 0 ? "green" : ""}">${r.cents < 0 ? "+" + fmt(-r.cents) : fmt(r.cents)}</div>
        <span class="disclosure">${I.disc}</span></div></div>`;
}

// Trash sub-tab: deleted charges, expenses and moves for 30 days. Swipe left
// to restore; tap for more.
const trashTs = t => t.type === "charge" ? dateTs(t.item.date) : t.item.ts;
export function trashListHTML() {
  if (!data.trash.length) return `<div class="empty" style="padding:28px 20px">${I.trash}<b>Trash is empty</b></div>`;
  return byMonth(data.trash, t => t.type === "charge" ? chargeRow(t.item, "trash") : t.type === "move" ? moveRow(t.item, "trash") : expRow(t.item, true, "trash"), trashTs);
}

// Imported charges waiting for an envelope, under a warning if a bank
// that imports can't sync until you do something: sign in again, or (when
// Plaid can't find its accounts, NO_ACCOUNTS) pick its accounts again.
function sortListHTML() {
  const broken = bank.items.filter(it => imports(it) && bankBroken(it));
  const first = broken[0], login = first && needsLogin(first.error.error_code), lost = first && first.error.error_code === "NO_ACCOUNTS";
  const what = login ? "you to sign in again" : lost ? "you to pick its accounts again" : "attention: it couldn't sync";
  const warn = first ? `<div class="banner">
        <div><b>${esc(first.name)}</b>${broken.length > 1 ? ` and ${broken.length - 1} more need` : "Needs"} ${what}.</div>
        ${login ? `<button class="pill small" data-act="bankreconnect" data-id="${first.item_id}">Reconnect</button>`
          : lost ? `<button class="pill small" data-act="bankaddaccts" data-id="${first.item_id}">Add Accounts</button>`
          : `<button class="pill small" data-act="bankopen" data-id="${first.item_id}">Open</button>`}</div>` : "";
  if (!bank.inbox.length) return warn + `<div class="empty" style="padding:28px 20px">${I.check}<b>All caught up</b></div>`;
  return warn + byMonth(bank.inbox, r => chargeRow(r, "inbox"), r => dateTs(r.date));
}

// Pull down at the top of the Ledger to sync (called once at start).
// Settings → Accounts syncs when it opens instead.
export function initPullToRefresh() {
  const ind = document.createElement("div");
  ind.id = "ptr"; ind.innerHTML = I.spinner;
  document.body.appendChild(ind);
  let p = null;
  const can = () => state.tab === "arch" && bankState.configured && bank.items.length && !bankState.syncing;
  const show = (d, spin) => {
    ind.style.transform = `translate(-50%, ${Math.min(d, 90) * 0.6 - 40}px) rotate(${spin ? 0 : d * 3}deg)`;
    ind.style.opacity = String(Math.min(1, d / 70));
    ind.classList.toggle("spin", !!spin);
  };
  const hide = () => { ind.style.transition = "transform .25s, opacity .25s"; show(0); view.style.transition = "transform .25s"; view.style.transform = ""; };
  window.__ptrDone = hide;
  document.addEventListener("touchstart", e => {
    if (!can() || scrollY > 0 || targetOf(e).closest(".layer:not(.closing)")) return;
    p = { x: e.touches[0].clientX, y: e.touches[0].clientY, d: 0, dir: null };
    ind.style.transition = "none"; view.style.transition = "none";
  }, { passive: true });
  document.addEventListener("touchmove", e => {
    if (!p) return;
    const d = e.touches[0].clientY - p.y, dx = e.touches[0].clientX - p.x;
    if (!p.dir && (Math.abs(dx) > 8 || Math.abs(d) > 8)) p.dir = Math.abs(dx) > Math.abs(d) ? "h" : "v";
    if (p.dir === "h") { p = null; hide(); return; }
    if (d <= 0) { p.d = 0; show(0); view.style.transform = ""; return; }
    p.d = d;
    if (e.cancelable) e.preventDefault();
    view.style.transform = `translateY(${Math.min(d, 120) * 0.45}px)`;
    show(d);
  }, { passive: false });
  const end = () => {
    if (!p) return;
    const go = p.d > 70; p = null;
    if (!go) { hide(); return; }
    suppressTaps(Date.now() + 350);
    ind.style.transition = "transform .2s"; show(90, true);
    view.style.transition = "transform .2s"; view.style.transform = "translateY(40px)";
    syncBank(true).finally(hide);
  };
  document.addEventListener("touchend", end);
  document.addEventListener("touchcancel", end);
}


// Put an imported charge in an envelope or the Trash; the switch makes
// that the rule for the merchant (and applies it to its other waiting charges).
export function sortSheet(id) {
  const r = bank.inbox.find(x => x.id === id); if (!r) return;
  const envs = active();
  const key = merchantKey(r.merchant);
  let remember = false;
  const [Y, M, D] = r.date.split("-").map(Number);
  const { sheet, close } = openSheet(`
      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>
        <div class="sheet-title">${esc(r.merchant)}</div><span></span></div>
      <div class="amount" style="font-size:44px">${r.cents < 0 ? "+" + fmt(-r.cents, false, true) : fmt(r.cents, false, true)}</div>
      <div class="after">${MONTHS[M - 1]} ${D}${r.pending ? " · Pending" : ""}${acctLabel(bankItem(r.item_id), r.account_id) ? " · " + esc(acctLabel(bankItem(r.item_id), r.account_id)) : ""}</div>
      <div class="form-title" style="margin-top:4px">Put it in</div>
      ${envs.length ? `<div class="group pickenv">${envs.map(e => `<button data-env="${e.id}">${dot(e)}<span>${esc(e.name)}</span>${I.disc}</button>`).join("")}</div>`
      : `<div class="empty" style="padding:16px">Create an envelope first.</div>`}
      <label class="toggle"><span>Always do this for “${esc(r.merchant)}”</span><input type="checkbox" id="remember"><i></i></label>
      <button class="danger-btn" id="totrash" style="margin-top:14px">Move to Trash</button>`);
  $("#cancel", sheet).onclick = close;
  $("#remember", sheet).onchange = e => { remember = targetOf(e).checked; };
  sheet.addEventListener("click", e => {
    const b = targetOf(e).closest("[data-env]"); if (!b) return;
    const env = envById(b.dataset.env);
    addFromBank(r, env.id);
    bank.inbox = bank.inbox.filter(x => x.id !== id);
    let extra = 0;
    if (remember) {
      bank.rules[key] = env.id; bank.ruleNames[key] = r.merchant;
      // Sort any other waiting charges from the same merchant too.
      for (const o of bank.inbox.filter(x => merchantKey(x.merchant) === key)) { addFromBank(o, env.id); extra++; }
      bank.inbox = bank.inbox.filter(x => merchantKey(x.merchant) !== key);
    }
    save(); close(); render();
    toast(`${r.merchant} → ${env.name}${extra ? ` (+${extra} more)` : ""}`);
  });
  $("#totrash", sheet).onclick = () => {
    trashCharge(id);
    let extra = 0;
    if (remember) {
      bank.rules[key] = "trash"; bank.ruleNames[key] = r.merchant;
      for (const o of bank.inbox.filter(x => merchantKey(x.merchant) === key)) { trashCharge(o.id); extra++; }
    }
    save(); close(); render();
    toast(`Moved to Trash${extra ? ` (+${extra} more)` : ""}`);
  };
}
