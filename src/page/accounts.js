// Settings → Accounts (a tab before 2.15): balances of the connected
// accounts (Accounts), and the connected banks themselves (Banks), as
// icon-only sub-tabs. Balances come with every sync (Plaid updates them a
// few times a day); opening it syncs if the last sync is over 5 minutes old.
// "After Cards" is the cash in bank accounts minus what's owed on cards;
// accounts with Count in Totals off (total: false) are listed but left out.
import { cardTone, cardUsed, cardWarnPct, signInNeeded } from "../shared/rules.js";
import { acctName, ago, bank, bankItem, bankState, syncBank } from "./bank.js";
import { bankSheet, banksHTML } from "./banks.js";
import { save } from "./bridge.js";
import { data } from "./data.js";
import { $, esc, fmt } from "./helpers.js";
import { I } from "./icons.js";
import { pendingBanner } from "./inbox.js";
import { render, state } from "./render.js";
import { openSheet } from "./sheets.js";

/** @typedef {import("../shared/types").Account} Account */
/** @typedef {import("../shared/types").BankItem} BankItem */

// An account's kind: cash (bank accounts), card, or other (loans,
// investments: shown, never counted).
/** @param {Account} a @returns {"cash" | "card" | "other"} */
const kindOf = a => a.type === "depository" ? "cash" : a.type === "credit" ? "card" : "other";
// Every account shown (not hidden), with its bank, in your order (hold to
// rearrange; bank.acctOrder), then any new ones in the bank's order.
/** @returns {{ it: BankItem, id: string, a: Account, kind: "cash" | "card" | "other" }[]} */
function allAccounts() {
  const out = [];
  for (const it of bank.items) for (const [id, a] of Object.entries(it.accounts)) if (!a.hidden) out.push({ it, id, a, kind: kindOf(a) });
  const order = bank.acctOrder || [], pos = x => { const k = order.indexOf(acctKey(x.it.item_id, x.id)); return k < 0 ? order.length : k; };
  return out.map((x, i) => ({ x, i })).sort((p, q) => pos(p.x) - pos(q.x) || p.i - q.i).map(p => p.x);
}
// After a drag: the accounts in the order shown (every group), as keys.
export function saveAcctOrder(keys) { bank.acctOrder = keys; save(); }
// A bank account's money: what's available (after pending charges) if the
// bank says, else the balance. A card's: what's owed.
const amountOf = (a, kind) => {
  const b = a.bal; if (!b) return null;
  return kind === "cash" && b.available != null ? b.available : b.current;
};
export const counted = a => a.total !== false;
export const acctKey = (itemId, id) => `${itemId}:${id}`;
const findAcct = key => { const [itemId, id] = key.split(":"); const it = bankItem(itemId); return it && it.accounts[id] ? { it, id, a: it.accounts[id] } : null; };

export const acctView = () => state.acctView || "accounts";
function accountsHTML() {
  const v = acctView();
  return `<div class="seg exp-seg" id="acctSeg">
        <button data-act="acctview" data-id="accounts" class="${v === "accounts" ? "on" : ""}" aria-label="Accounts">${I.card}</button>
        <button data-act="acctview" data-id="banks" class="${v === "banks" ? "on" : ""}" aria-label="Banks">${I.bank}${signInNeeded(data) ? `<i class="alert-dot"></i>` : ""}</button></div>
      ${v === "banks" ? banksBody() : accountsBody()}`;
}

// The Accounts sheet, full height. Its rows use the same data-act taps as
// the tabs (the layer's "acts" class lets initTaps handle them), so holding
// an account jiggles and drags it here too; while jiggling, Done stops it.
// Called while it's open, it only switches to the sub-tab given.
const STALE = 5 * 60 * 1000;
let acctOpen = false;
export function accountsSheet(view) {
  if (view) state.acctView = view;
  if (acctOpen) { render(); return; }
  state.edit = false;
  const { sheet, close, live, onClose } = openSheet(`
      <div class="sheet-head"><span class="head-spin" id="aspin" aria-label="Syncing" ${bankState.syncing ? "" : "hidden"}>${I.spinner}</span>
        <div class="sheet-title">Accounts</div><button class="link bold" id="done">Done</button></div>
      <div id="acctBody">${accountsHTML()}</div>`);
  sheet.classList.add("full");
  sheet.closest(".layer").classList.add("acts");
  acctOpen = true;
  live(() => { $("#acctBody", sheet).innerHTML = accountsHTML(); $("#aspin", sheet).hidden = !bankState.syncing; });
  onClose(() => { acctOpen = false; if (state.edit) { state.edit = false; render(); } });
  $("#done", sheet).onclick = () => { if (state.edit) { state.edit = false; render(); } else close(); };
  const last = Math.max(0, ...bank.items.map(it => it.lastSync || 0));
  if (bankState.configured && bank.items.length && Date.now() - last > STALE) syncBank(false);
}

function noBanks() {
  if (!bankState.configured) return `<div class="empty">${I.bank}<b>No banks connected</b>Add your Plaid keys first.<br>
        <button class="pill" data-act="plaidkeys">Set Up Plaid</button></div>`;
  if (!bank.items.length) return pendingBanner() + `<div class="empty">${I.bank}<b>No banks connected</b>
        <button class="pill" data-act="bankconnect">Connect a Card</button></div>`;
  return "";
}
function banksBody() { return noBanks() || pendingBanner() + banksHTML(); }

function accountsBody() {
  const none = noBanks(); if (none) return none;
  const list = allAccounts();
  if (!list.length) return pendingBanner() + `<div class="empty">${I.card}<b>No accounts yet</b>${bank.items.some(it => Object.keys(it.accounts).length) ? "All hidden" : "They show up after the next sync."}</div>`;
  const sumOf = kind => list.filter(x => x.kind === kind && counted(x.a)).reduce((t, x) => t + (amountOf(x.a, kind) || 0), 0);
  const cash = sumOf("cash"), owed = sumOf("card"), net = cash - owed, pct = cardWarnPct(data);
  // Every amount gets the width of the longest one, so the bars line up.
  const amtWidth = Math.max(4, ...list.map(x => { const v = amountOf(x.a, x.kind); return v == null ? 1 : fmt(v).length; }));
  const row = ({ it, id, a, kind }) => {
    const v = amountOf(a, kind), out = !counted(a), lim = a.bal && a.bal.limit;
    // Cards are only coloured at the warning level (orange) and the limit
    // (red); below it the bar is grey and the amount plain: green would read
    // as money you have.
    const tone = kind === "card" ? cardTone(a, pct) : "", t = tone === "green" ? "" : tone, used = kind === "card" ? cardUsed(a) : null;
    // Under the name: the bank (shortened with "…" if it doesn't fit), then
    // the limit and "Not in totals", which always show in full.
    const rest = [kind === "card" && lim ? `${fmt(lim, true)} limit` : "", out ? "Not in totals" : ""].filter(Boolean).map(x => " · " + x).join("");
    const meta = `<span class="bn">${esc(it.name)}</span>${rest ? `<span class="rest">${rest}</span>` : ""}`;
    const key = esc(acctKey(it.item_id, id));
    return `<div class="row acct-row${out ? " out" : ""}" data-act="acct" data-id="${key}">
          <button class="del" data-act="accthide" data-id="${key}" aria-label="Hide ${esc(acctName(a))}"><span></span></button>
          <div class="main">
            <div class="name">${esc(acctName(a))}${a.mask ? `<span class="mask"> ••${esc(a.mask)}</span>` : ""}</div>
            ${used != null ? `<div class="meter card-meter"><i class="${t || "grey"}" style="width:${Math.min(100, used * 100)}%"></i></div>` : ""}
            <div class="meta acct-meta">${meta}</div>
          </div>
          <div class="amt ${out ? "" : t}">${v == null ? "—" : fmt(v)}${kind === "card" ? "<small>owed</small>" : ""}</div>
          <div class="grip">${I.grip}</div>
        </div>`;
  };
  const group = (kind, name) => {
    const rows = list.filter(x => x.kind === kind); if (!rows.length) return "";
    return `<div class="section-title">${name}</div><div class="list acct-list" style="--amt:${amtWidth}ch;margin-top:0">${rows.map(row).join("")}</div>`;
  };
  return pendingBanner() + `
      <section class="hero">
        <div class="hero-label">After Cards</div>
        <div class="hero-amt ${net < 0 ? "neg" : ""}">${fmt(net)}</div>
        <div class="hero-lines"><div><span>Cash</span><b>${fmt(cash)}</b></div><div><span>Owed</span><b>${fmt(owed)}</b></div></div>
      </section>
      ${group("cash", "Cash")}${group("card", "Credit Cards")}${group("other", "Other")}`;
}

// The ⊖ in jiggle mode: hide an account (Plaid can't remove one account
// from a bank). The Show on Accounts switch on its page brings it back.
export function confirmHide(key) {
  const f = findAcct(key); if (!f) return;
  const { sheet, close } = openSheet(`
      <div class="as-group"><div class="as-msg"><b>Hide “${esc(acctName(f.a))}”?</b>It leaves this list and its totals. Its page in Banks can show it again.</div>
      <button class="as-btn danger" id="yes">Hide Account</button></div>
      <button class="as-btn cancel" id="no">Cancel</button>`, "as");
  $("#no", sheet).onclick = close;
  $("#yes", sheet).onclick = () => {
    f.a.hidden = true;
    if (!allAccounts().length) state.edit = false;
    save(); close(); render();
  };
}

// One account: its nickname, balances, Import Charges, Show on Accounts,
// Count in Totals, and its bank (not when opened from the bank's page).
export function accountSheet(key, fromBank) {
  const f = findAcct(key); if (!f) return;
  const { it, a } = f;
  const kind = kindOf(a);
  const b = a.bal || { current: null, available: null, limit: null };
  const used = cardUsed(a), tone = kind === "card" ? cardTone(a, cardWarnPct(data)) : "", t = tone === "green" ? "" : tone;
  const line = (label, v) => v == null ? "" : `<div class="conn"><div class="main">${label}</div><div class="val">${v}</div></div>`;
  const { sheet, close } = openSheet(`
      <div class="sheet-head"><span></span><div class="sheet-title" id="atitle">${esc(acctName(a))}</div><button class="link bold" id="done">Done</button></div>
      <div class="amount ${t}" style="font-size:44px">${amountOf(a, kind) == null ? "—" : fmt(amountOf(a, kind), false, true)}</div>
      <div class="after">${kind === "card" ? "Owed · " : ""}${esc(it.name)}${a.mask ? " ••" + esc(a.mask) : ""}</div>
      <div class="form"><label><span>Nickname</span><input id="nick" value="${esc(a.nick || "")}" placeholder="${esc(a.name)}" maxlength="40" autocomplete="off" enterkeyhint="done"></label></div>
      <div class="group acct-facts">
        ${kind === "card" ? line("Owed", b.current == null ? null : fmt(b.current, false, true)) + line("Available", b.available == null ? null : fmt(b.available, false, true))
          + line("Limit", b.limit == null ? null : fmt(b.limit, false, true)) + line("Used", used == null ? null : `${Math.round(used * 100)}%`)
        : line("Balance", b.current == null ? null : fmt(b.current, false, true)) + line("Available", b.available == null ? null : fmt(b.available, false, true))}
        ${line("Updated", !it.lastSync && a.noImport ? null : esc(it.lastSync ? `Synced ${ago(it.lastSync)}` : "Not synced yet"))}
      </div>
      <label class="toggle roomy" style="margin-top:22px"><span>Import Charges</span><input type="checkbox" id="imp" ${a.noImport ? "" : "checked"}><i></i></label>
      <label class="toggle roomy"><span>Show on Accounts</span><input type="checkbox" id="show" ${a.hidden ? "" : "checked"}><i></i></label>
      ${kind === "other" ? "" : `<label class="toggle roomy"><span>Count in Totals</span><input type="checkbox" id="tot" ${counted(a) ? "checked" : ""}><i></i></label>`}
      ${fromBank ? "" : `<div class="group" style="margin-top:22px"><button class="set-row" id="bank"><span>${esc(it.name)}</span><span class="val">Bank</span>${I.disc}</button></div>`}`);
  $("#done", sheet).onclick = close;
  // Empty = the bank's name again.
  const nick = $("#nick", sheet);
  nick.addEventListener("input", () => {
    const v = nick.value.trim();
    if (v) a.nick = v; else delete a.nick;
    $("#atitle", sheet).textContent = acctName(a);
    save(); render();
  });
  nick.addEventListener("keydown", e => { if (e.key === "Enter") nick.blur(); });
  // Import Charges: from now on (charges from while it was off don't come).
  $("#imp", sheet).onchange = e => {
    if (e.target.checked) { delete a.noImport; delete it.disabled; } else a.noImport = true;
    save(); render(); syncBank(false);
  };
  const tot = $("#tot", sheet);
  if (tot) tot.onchange = () => { if (tot.checked) delete a.total; else a.total = false; save(); render(); };
  $("#show", sheet).onchange = e => { if (e.target.checked) delete a.hidden; else a.hidden = true; save(); render(); };
  if (!fromBank) $("#bank", sheet).onclick = () => bankSheet(it.item_id);
}
