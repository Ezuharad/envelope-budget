// Settings → Merchants → Subscriptions (the second sub-tab): charges that
// repeat (findSubs in shared/subs.js), with what they come to each month.
// A row: logo, name, envelope, the next charge (or when it was last seen,
// faded, once it seems to have stopped), the amount and how often under it. Swipe left:
// not a subscription. Tap: its charges and how often. Add Subscription:
// pick a charge from the Ledger, then how often.
import { MONTHS } from "../shared/rules.js";
import { findSubs, samePrice } from "../shared/subs.js";
import { bank, merchantKey } from "./bank.js";
import { save } from "./bridge.js";
import { data } from "./data.js";
import { $, esc, fmt, uid } from "./helpers.js";
import { I } from "./icons.js";
import { logoHTML } from "./merchants.js";
import { dot, envById } from "./model.js";
import { render } from "./render.js";
import { searchScore } from "./search.js";
import { openSheet, toast } from "./sheets.js";
import { removeRow } from "./swipe.js";

/** @typedef {import("../shared/types").Every} Every */
const EVERY = { week: "Weekly", month: "Monthly", year: "Yearly" };
const day = ts => { const d = new Date(ts); return `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`; };
const subs = () => findSubs(data.expenses, bank.subs, merchantKey, Date.now());
const envPart = id => { const e = id && envById(id); return e && !e.deleted ? `${dot(e)}${esc(e.name)} · ` : ""; };
const when = s => s.stopped ? (s.last ? `Not seen since ${day(s.last)}` : "No charges") : `Next ${day(s.next)}`;

export function subsHTML() {
  const list = subs();
  if (!list.length) return `<div class="empty" style="padding:28px 20px">${I.repeat}<b>No subscriptions yet</b></div>`;
  const on = list.filter(s => !s.stopped), total = on.reduce((t, s) => t + s.monthly, 0);
  return `<section class="hero"><div class="hero-label">Each month</div><div class="hero-amt">${fmt(total)}</div>
        <div class="hero-sub" style="margin:0">${on.length} subscription${on.length === 1 ? "" : "s"}</div></section>
      <div class="group" style="margin-top:14px">${list.map(s => `<div class="swipe" data-id="${esc(s.id)}" data-kind="sub">
        <button class="swipe-del" data-unsub="${esc(s.id)}" aria-label="Not a subscription"><span class="sd">${I.binLid}</span></button>
        <div class="swipe-body sub-row${s.stopped ? " stopped" : ""}" data-sub="${esc(s.id)}" data-act="">${logoHTML(s.key, s.name)}
          <div class="main"><div class="name" style="font-weight:400">${esc(s.name)}</div>
          <div class="meta">${s.stopped ? "" : envPart(s.env)}${when(s)}</div></div>
          <div class="amt">${fmt(s.cents)}<small>${EVERY[s.every].toLowerCase()}</small></div></div></div>`).join("")}</div>`;
}

// Swiped left: not a subscription (an added one is taken off too, and the
// app won't find it again).
export function dismissSub(id) {
  const s = subs().find(x => x.id === id); if (!s) return;
  bank.subs.added = bank.subs.added.filter(a => a.id !== id);
  bank.subs.dismissed.push({ key: s.key, cents: s.cents });
  save();
  removeRow(document.querySelector(`.swipe[data-kind="sub"][data-id="${CSS.escape(id)}"]`), render);
}
// Add one by hand (or set how often a found one is): it replaces any added
// or swiped-away entry for this merchant at about this price. Saved, not
// drawn: the caller calls render().
/** @param {string} key @param {string} name @param {number} cents @param {Every} every */
function addSub(key, name, cents, every) {
  const same = e => e.key === key && samePrice(e.cents, cents);
  bank.subs.dismissed = bank.subs.dismissed.filter(e => !same(e));
  bank.subs.added = bank.subs.added.filter(e => !same(e));
  const id = uid();
  bank.subs.added.push({ id, key, name, cents, every });
  save();
  return id;
}

// One subscription: its amount, how often (changeable), and its charges.
export function subSheet(id) {
  const { sheet, close, live } = openSheet(`
      <div class="sheet-head"><span></span><div class="sheet-title" id="stitle"></div><button class="link bold" id="done">Done</button></div>
      <div id="subBody"></div>`);
  const draw = () => {
    const s = subs().find(x => x.id === id); if (!s) { close(); return; }
    $("#stitle", sheet).textContent = s.name;
    $("#subBody", sheet).innerHTML = `
      <div class="amount" style="font-size:44px">${fmt(s.cents, false, true)}</div>
      <div class="after">${when(s)}</div>
      <div class="form-title">How often</div>
      <div class="seg" style="margin:0">${["week", "month", "year"].map(k => `<button data-every="${k}" class="${s.every === k ? "on" : ""}">${EVERY[k]}</button>`).join("")}</div>
      <div class="form-title">Charges</div>
      <div class="group">${s.charges.map(x => { const d = new Date(x.ts); return `<div class="conn sub-charge"><div class="main">
        <div class="name">${day(x.ts)}, ${d.getFullYear()}</div><div class="meta">${envPart(x.env).replace(/ · $/, "")}</div></div>
        <div class="amt">${fmt(x.cents, false, true)}</div></div>`; }).join("") || `<div class="conn"><div class="meta">None</div></div>`}</div>`;
  };
  draw();
  live(draw);
  $("#done", sheet).onclick = close;
  sheet.addEventListener("click", e => {
    const b = e.target.closest("[data-every]"); if (!b) return;
    const s = subs().find(x => x.id === id); if (!s || s.every === b.dataset.every) return;
    const every = /** @type {Every} */ (b.dataset.every);
    const mine = bank.subs.added.find(a => a.id === id);
    if (mine) { mine.every = every; save(); render(); }
    else id = addSub(s.key, s.name, s.cents, every);   // a found one becomes one of yours
    render();
  });
}

// Add Subscription: pick a charge from the Ledger (newest first, searchable),
// then how often it's charged.
export function addSubSheet() {
  let q = "";
  const listHTML = () => {
    const xs = data.expenses.filter(x => x.cents > 0 && (x.title || "").trim() && (!q.trim() || searchScore({ k: "e", x, where: "" }, q) > 0))
      .sort((a, b) => b.ts - a.ts).slice(0, 100);
    if (!xs.length) return `<div class="empty" style="padding:28px 20px"><b>${q.trim() ? "No matches" : "No expenses yet"}</b></div>`;
    return `<div class="group">${xs.map(x => `<button class="pick-row" data-pick="${esc(x.id)}"><div class="main">
        <div class="name">${esc(x.title)}</div><div class="meta">${envPart(x.env)}${day(x.ts)}</div></div>
        <div class="amt">${fmt(x.cents, false, true)}</div></button>`).join("")}</div>`;
  };
  const { sheet, close } = openSheet(`
      <div class="sheet-head"><button class="link" id="cancel">Cancel</button><div class="sheet-title">Add Subscription</div><span></span></div>
      <div class="search">${I.search}
        <input id="sq" type="search" placeholder="Search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">
        <button class="clear" id="sqclear" aria-label="Clear search" hidden>${I.xcircle}</button></div>
      <div id="pickList">${listHTML()}</div>`);
  sheet.classList.add("full");
  const sq = $("#sq", sheet), clear = $("#sqclear", sheet);
  const redraw = () => { clear.hidden = !q; $("#pickList", sheet).innerHTML = listHTML(); };
  sq.addEventListener("input", () => { q = sq.value; redraw(); });
  sq.addEventListener("keydown", e => { if (e.key === "Enter") sq.blur(); });
  clear.onclick = () => { q = ""; sq.value = ""; redraw(); };
  $("#cancel", sheet).onclick = close;
  sheet.addEventListener("click", e => {
    const b = e.target.closest("[data-pick]"); if (!b) return;
    const x = data.expenses.find(y => y.id === b.dataset.pick); if (!x) return;
    const { sheet: as, close: asClose } = openSheet(`
        <div class="as-group"><div class="as-msg"><b>${esc(x.title)} · ${fmt(x.cents, false, true)}</b>How often is it charged?</div>
        ${["month", "year", "week"].map(k => `<button class="as-btn" data-often="${k}">${EVERY[k]}</button>`).join("")}</div>
        <button class="as-btn cancel" id="no">Cancel</button>`, "as");
    $("#no", as).onclick = asClose;
    as.addEventListener("click", ev => {
      const o = ev.target.closest("[data-often]"); if (!o) return;
      addSub(merchantKey(x.title), x.title.trim(), x.cents, /** @type {Every} */ (o.dataset.often));
      asClose(); close(); render(); toast(`${x.title.trim()} added`);
    });
  });
}
