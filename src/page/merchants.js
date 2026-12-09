// Settings → Merchants, with icon-only sub-tabs: Merchants (a shop front)
// and Subscriptions (two arrows going round; subscriptions.js).
// Remembered merchants: charges from these skip the Inbox and go straight
// into their envelope. Search, tap to edit, swipe left to delete.
import { addFromBank, bank, merchantKey } from "./bank.js";
import { save } from "./bridge.js";
import { $, esc } from "./helpers.js";
import { I } from "./icons.js";
import { active, dot, envById } from "./model.js";
import { render } from "./render.js";
import { tokenScore } from "./search.js";
import { openSheet, toast } from "./sheets.js";
import { addSubSheet, dismissSub, subSheet, subsHTML } from "./subscriptions.js";
import { closeSwipe, openSwipe, removeRow } from "./swipe.js";
import { trashCharge } from "./trash.js";

const ruleName = k => bank.ruleNames[k] || k;
const ruleDest = k => bank.rules[k] === "trash" ? "trash" : envById(bank.rules[k]);
// Envelope order, then Trash, then merchants whose envelope is gone.
const ruleOrder = k => {
  if (bank.rules[k] === "trash") return 1e6;
  const i = active().findIndex(e => e.id === bank.rules[k]);
  return i < 0 ? 2e6 : i;
};
function ruleFields(k) {
  const env = envById(bank.rules[k]);
  const words = [ruleName(k), bank.rules[k] === "trash" ? "trash" : env ? env.name : ""].join(" ").toLowerCase().replace(/[’']/g, "").split(/[^a-z0-9&]+/).filter(Boolean);
  return { words, months: [], day: "", dates: [], amt: "", whole: "" };
}
let rulesChanged = null;
// A merchant's logo (Plaid's), or a tile with its first letter when there's
// none or it doesn't load.
export const logoHTML = (k, name = ruleName(k)) => {
  const letter = esc((name.match(/[A-Za-z0-9]/) || ["?"])[0].toUpperCase()), url = bank.logos[k];
  return `<span class="m-logo" data-letter="${letter}">${url ? `<img src="${esc(url)}" alt="" loading="lazy" onerror="this.remove()">` : ""}</span>`;
};

export function forgetRule(k) {
  delete bank.rules[k]; delete bank.ruleNames[k];
  save();
  const el = document.querySelector(`.swipe[data-kind="rule"][data-id="${CSS.escape(k)}"]`);
  removeRow(el, () => { if (rulesChanged) rulesChanged(); });
}
// The sub-tab shown (kept while the app is open).
let mView = "merchants";
export function merchantsSheet(onChange) {
  let q = "";
  const listHTML = () => {
    const all = Object.keys(bank.rules);
    if (!all.length) return `<div class="empty" style="padding:28px 20px"><b>No remembered merchants</b></div>`;
    const toks = q.toLowerCase().split(/\s+/).filter(Boolean);
    const keys = all.filter(k => !toks.length || toks.every(t => tokenScore(t, ruleFields(k), false)))
      .sort((a, b) => ruleOrder(a) - ruleOrder(b) || ruleName(a).localeCompare(ruleName(b)));
    if (!keys.length) return `<div class="empty" style="padding:28px 20px"><b>No matches</b></div>`;
    // A heading for each envelope (then Trash, then merchants whose envelope is gone).
    const sections = [];
    for (const k of keys) {
      const dest = ruleDest(k), sk = dest === "trash" ? "trash" : dest && !dest.deleted ? dest.id : "none";
      if (!sections.length || sections[sections.length - 1].sk !== sk) sections.push({ sk,
        head: dest === "trash" ? `<i class="trash-ico">${I.trash}</i>Trash` : !dest || sk === "none" ? "No envelope" : dot(dest) + esc(dest.name), keys: [] });
      sections[sections.length - 1].keys.push(k);
    }
    return sections.map((sec, i) => `<div class="section-title" style="display:flex;align-items:center${i ? "" : ";margin-top:4px"}">${sec.head}</div>
        <div class="group">${sec.keys.map(k => `<div class="swipe" data-id="${esc(k)}" data-kind="rule">
          <button class="swipe-del" data-forget="${esc(k)}" aria-label="Delete"><span class="sd">${I.binLid}</span></button>
          <div class="swipe-body" data-rule="${esc(k)}" data-act="">${logoHTML(k)}<div class="main"><div class="name" style="font-weight:400">${esc(ruleName(k))}</div></div>
          <span class="disclosure">${I.disc}</span></div></div>`).join("")}</div>`).join("");
  };
  const { sheet, close, live } = openSheet(`
      <div class="sheet-head"><span></span><div class="sheet-title">Merchants</div><button class="link bold" id="done">Done</button></div>
      <div class="seg exp-seg" id="mSeg" style="margin-top:4px">
        <button data-mview="merchants" aria-label="Merchants">${I.store}</button>
        <button data-mview="subs" aria-label="Subscriptions">${I.repeat}</button></div>
      <div id="mMerchants">
        <div class="search">${I.search}
          <input id="mq" type="search" placeholder="Search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">
          <button class="clear" id="mqclear" aria-label="Clear search" hidden>${I.xcircle}</button></div>
        <div id="ruleList">${listHTML()}</div>
        <button class="add-btn" id="addrule">Add Merchant</button></div>
      <div id="mSubs"><div id="subList">${subsHTML()}</div>
        <button class="add-btn" id="addsub">Add Subscription</button></div>`);
  sheet.classList.add("full");
  const showView = () => {
    sheet.querySelectorAll("[data-mview]").forEach(b => b.classList.toggle("on", b.dataset.mview === mView));
    $("#mMerchants", sheet).hidden = mView !== "merchants";
    $("#mSubs", sheet).hidden = mView !== "subs";
  };
  showView();
  const refresh = () => { $("#ruleList", sheet).innerHTML = listHTML(); if (onChange) onChange(); };
  rulesChanged = refresh;
  live(() => { $("#ruleList", sheet).innerHTML = listHTML(); $("#subList", sheet).innerHTML = subsHTML(); });
  const mq = $("#mq", sheet), clear = $("#mqclear", sheet);
  mq.addEventListener("input", () => { q = mq.value; clear.hidden = !q; $("#ruleList", sheet).innerHTML = listHTML(); });
  mq.addEventListener("keydown", e => { if (e.key === "Enter") mq.blur(); });
  clear.onclick = () => { q = ""; mq.value = ""; clear.hidden = true; $("#ruleList", sheet).innerHTML = listHTML(); };
  $("#done", sheet).onclick = () => { rulesChanged = null; close(); };
  $("#addrule", sheet).onclick = () => ruleSheet(null, refresh);
  $("#addsub", sheet).onclick = () => addSubSheet();
  sheet.addEventListener("click", e => {
    if (openSwipe && sheet.contains(openSwipe) && !e.target.closest(".swipe-del")) { closeSwipe(openSwipe); return; }
    const v = e.target.closest("[data-mview]");
    if (v) { mView = v.dataset.mview; showView(); return; }
    const del = e.target.closest("[data-forget]");
    if (del) { forgetRule(del.dataset.forget); return; }
    const un = e.target.closest("[data-unsub]");
    if (un) { dismissSub(un.dataset.unsub); return; }
    const row = e.target.closest("[data-rule]");
    if (row) { ruleSheet(row.dataset.rule, refresh); return; }
    const sub = e.target.closest("[data-sub]");
    if (sub) subSheet(sub.dataset.sub);
  });
}

// Add or edit one remembered merchant.
function ruleSheet(k, onSaved) {
  const editing = k != null && k in bank.rules;
  let envId = editing ? bank.rules[k] : null;
  const envs = active();
  const { sheet, close } = openSheet(`
      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>
        <div class="sheet-title">${editing ? "Edit Merchant" : "New Merchant"}</div>
        <button class="link bold" id="ok" disabled>${editing ? "Save" : "Add"}</button></div>
      <div class="form"><label><span>Name</span><input id="mn" value="${editing ? esc(ruleName(k)) : ""}" placeholder="Trader Joe's" maxlength="60" autocomplete="off" autocorrect="off" spellcheck="false"></label></div>
      <div class="form-title">Put it in</div>
      ${envs.length ? `<div class="group pickenv">${envs.map(e => `<button data-env="${e.id}" class="${e.id === envId ? "on" : ""}">${dot(e)}<span>${esc(e.name)}</span><i class="tick">${I.tick}</i></button>`).join("")}</div>`
      : `<div class="empty" style="padding:16px">Create an envelope first.</div>`}
      <div class="group pickenv" style="margin-top:10px"><button data-env="trash" class="${envId === "trash" ? "on" : ""}"><i class="trash-ico">${I.trash}</i><span>Trash</span><i class="tick">${I.tick}</i></button></div>`);
  const mn = $("#mn", sheet), ok = $("#ok", sheet);
  const valid = () => mn.value.trim() && (envId === "trash" || (envId && envById(envId) && !envById(envId).deleted));
  const check = () => { ok.disabled = !valid(); };
  check();
  mn.addEventListener("input", check);
  if (!editing) mn.focus();
  $("#cancel", sheet).onclick = close;
  sheet.addEventListener("click", e => {
    const b = e.target.closest("[data-env]"); if (!b) return;
    envId = b.dataset.env;
    sheet.querySelectorAll("[data-env]").forEach(x => x.classList.toggle("on", x === b));
    check();
  });
  ok.onclick = () => {
    if (!valid()) return;
    const name = mn.value.trim(), nk = merchantKey(name), toTrash = envId === "trash";
    if (editing && nk !== k) { delete bank.rules[k]; delete bank.ruleNames[k]; }
    bank.rules[nk] = envId; bank.ruleNames[nk] = name;
    // Charges from this merchant already waiting in the Inbox go now.
    const waiting = bank.inbox.filter(x => merchantKey(x.merchant) === nk);
    waiting.forEach(o => toTrash ? trashCharge(o.id) : addFromBank(o, envId));
    bank.inbox = bank.inbox.filter(x => merchantKey(x.merchant) !== nk);
    save(); close(); render(); if (onSaved) onSaved();
    toast(`${name} → ${toTrash ? "Trash" : envById(envId).name}${waiting.length ? ` (${waiting.length} ${toTrash ? "moved" : "sorted"})` : ""}`);
  };
}
