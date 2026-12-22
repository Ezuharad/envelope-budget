// Jiggle mode and what every tap does (data-act).
import { accountSheet, accountsSheet, confirmHide } from "./accounts.js";
import { connectBank, finishPending } from "./bank.js";
import { bankSheet } from "./banks.js";
import { mountBreakdown, mountCalendar, mountHist, tapChip } from "./charts.js";
import { data } from "./data.js";
import { confirmDelete, envelopeSheet } from "./envelope-sheet.js";
import { expenseSheet } from "./expense-sheet.js";
import { showCard } from "./cards.js";
import { $, targetOf } from "./helpers.js";
import { sortSheet } from "./inbox.js";
import { render, state, view } from "./render.js";
import { plaidKeysSheet, settingsSheet } from "./settings.js";
import { closeSwipe, openSwipe, runRight } from "./swipe.js";
import { deleteCharge, deleteExpense, restoreFromTrash, trashSheet } from "./trash.js";

export function setEdit(on) {
  if (state.edit === on) return;
  state.edit = on;
  document.body.classList.toggle("edit", on);
  const b = $("#editBtn"); if (b) b.style.visibility = on ? "" : "hidden";
}

// Taps are ignored until this time (just after a swipe, drag or pull).
let suppressUntil = 0;
export const suppressTaps = until => { suppressUntil = until; };
// Switching a sub-tab (or month) keeps the page where it is: the page keeps
// at least its current height until you change tabs, so nothing jumps.
function inPlace(fn) {
  const y = scrollY;
  view.style.minHeight = `${y + innerHeight}px`;
  fn();
  scrollTo(0, y);
}
export const actions = {
  tab: id => { state.tab = id; state.edit = false; view.style.minHeight = ""; render(); scrollTo(0, 0); },
  edit: () => setEdit(false),
  add: id => envelopeSheet(null, id === "save"),
  env: id => state.edit ? envelopeSheet(id) : expenseSheet(id),
  del: id => confirmDelete(id),
  prev: () => inPlace(() => { const { y, m } = state.hist; state.hist = m ? { y, m: m - 1 } : { y: y - 1, m: 11 }; state.calDay = state.areaSel = null; state.only = state.extra = null; render(); }),
  next: () => inPlace(() => { const { y, m } = state.hist; state.hist = m === 11 ? { y: y + 1, m: 0 } : { y, m: m + 1 }; state.calDay = state.areaSel = null; state.only = state.extra = null; render(); }),
  hcard: id => showCard("hist", Number(id)),
  ecard: id => showCard("env", Number(id)),
  hview: id => inPlace(() => { state.histView = id; state.calDay = state.areaSel = null; render(); }),
  area: id => { state.areaSel = state.areaSel === id ? null : id; mountBreakdown(); },
  calday: id => {
    const d = Number(id), n = new Date(), { y, m } = state.hist;
    if (y === n.getFullYear() && m === n.getMonth() && d > n.getDate()) return;   // after today: nothing to show
    state.calDay = state.calDay === d ? null : d; mountCalendar();
  },
  expdel: id => deleteExpense(id),
  settings: () => settingsSheet(),
  plaidkeys: () => plaidKeysSheet(),
  bank: id => bankSheet(id),
  inboxdel: id => deleteCharge(id),
  restore: id => restoreFromTrash(id),
  refund: (id, el) => { const row = el.closest(".swipe"); closeSwipe(row); runRight("refund", id); },
  payreq: (id, el) => { const row = el.closest(".swipe"); closeSwipe(row); runRight("pay", id, row.dataset.kind === "inbox"); },
  trashitem: id => trashSheet(id),
  bankconnect: () => connectBank(),
  bankreconnect: id => connectBank(id),
  bankaddaccts: id => connectBank(id, true),
  bankopen: id => { accountsSheet("banks"); setTimeout(() => bankSheet(id), 350); },
  bankfinish: () => finishPending(),
  expview: id => inPlace(() => { state.expView = id; render(); }),
  acctview: id => { state.acctView = id; state.edit = false; render(); },
  acct: id => { if (!state.edit) accountSheet(id); },
  accthide: id => confirmHide(id),
  sort: id => sortSheet(id),
  expedit: id => { const x = data.expenses.find(e => e.id === id); if (x) expenseSheet(x.env, x); },
  qclear: () => { state.archQuery = ""; render(); },
  moveedit: id => { const v = data.moves.find(e => e.id === id); if (v) expenseSheet(v.from, null, v); },
  legend: id => { tapChip(id); mountHist(); },
};
// Every tap goes through here (called once at start).
export function initTaps() {
  document.addEventListener("click", e => {
    if (Date.now() < suppressUntil) { e.preventDefault(); e.stopPropagation(); return; }
    // Sheets handle their own taps, except ones marked "acts" (Accounts),
    // whose header (Done) is still the sheet's own.
    const layer = targetOf(e).closest(".layer");
    if (layer && (!layer.classList.contains("acts") || targetOf(e).closest(".sheet-head"))) return;
    const sw = targetOf(e).closest(".swipe");
    if (openSwipe && (!sw || sw !== openSwipe || !targetOf(e).closest(".swipe-del,.swipe-right"))) { closeSwipe(openSwipe); return; }
    const el = targetOf(e).closest("[data-act]");
    if (!el) { if (state.edit) setEdit(false); return; }
    actions[el.dataset.act] && actions[el.dataset.act](el.dataset.id, el);
  }, true);
}

// Dragging a finger along the tab bar switches tabs as it passes over them
// (called once at start). Switching redraws the bar, so the listeners go on
// the touched element itself: iOS keeps sending it the touch even once it's
// gone from the page.
export function initTabDrag() {
  const bar = $("#tabbar");
  bar.addEventListener("touchstart", e => {
    const t = targetOf(e); if (!t.closest('[data-act="tab"]')) return;
    let moved = false;
    const under = x => [...bar.querySelectorAll('[data-act="tab"]')].find(b => { const r = b.getBoundingClientRect(); return x >= r.left && x < r.right; });
    const move = ev => {
      const b = under(ev.touches[0].clientX);
      if (b && b.dataset.id !== state.tab) { moved = true; actions.tab(b.dataset.id); }
    };
    const end = () => {
      t.removeEventListener("touchmove", move); t.removeEventListener("touchend", end); t.removeEventListener("touchcancel", end);
      if (moved) suppressTaps(Date.now() + 350);   // no tap on lifting the finger
    };
    t.addEventListener("touchmove", move, { passive: true });
    t.addEventListener("touchend", end); t.addEventListener("touchcancel", end);
  }, { passive: true });
}
