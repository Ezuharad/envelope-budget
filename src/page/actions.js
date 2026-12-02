// Jiggle mode and what every tap does (data-act).
import { connectBank, finishPending } from "./bank.js";
import { bankSheet } from "./banks.js";
import { mountBreakdown, mountCalendar, mountHist, pickedNow } from "./charts.js";
import { data } from "./data.js";
import { confirmDelete, envelopeSheet } from "./envelope-sheet.js";
import { expenseSheet } from "./expense-sheet.js";
import { showCard } from "./history.js";
import { $, targetOf } from "./helpers.js";
import { sortSheet } from "./inbox.js";
import { envelopesForMonth } from "./model.js";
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
  add: () => envelopeSheet(null),
  env: id => state.edit ? envelopeSheet(id) : expenseSheet(id),
  del: id => confirmDelete(id),
  prev: () => inPlace(() => { const { y, m } = state.hist; state.hist = m ? { y, m: m - 1 } : { y: y - 1, m: 11 }; state.calDay = state.areaSel = null; state.only = null; render(); }),
  next: () => inPlace(() => { const { y, m } = state.hist; state.hist = m === 11 ? { y: y + 1, m: 0 } : { y, m: m + 1 }; state.calDay = state.areaSel = null; state.only = null; render(); }),
  hcard: id => showCard(Number(id)),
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
  bankfinish: () => finishPending(),
  expview: id => inPlace(() => { state.expView = id; render(); }),
  sort: id => sortSheet(id),
  expedit: id => { const x = data.expenses.find(e => e.id === id); if (x) expenseSheet(x.env, x); },
  qclear: () => { state.archQuery = ""; render(); },
  moveedit: id => { const v = data.moves.find(e => e.id === id); if (v) expenseSheet(v.from, null, v); },
  legend: id => {
    const only = state.only = new Set(pickedNow());   // from here on, the month's own choice
    if (!only.size) only.add(id);
    else if (only.has(id)) only.delete(id);
    else {
      only.add(id);
      // Every envelope picked is the same as none picked.
      const { y, m } = state.hist;
      if (envelopesForMonth(y, m).every(e => only.has(e.id))) only.clear();
    }
    mountHist();
  },
};
// Every tap goes through here (called once at start).
export function initTaps() {
  document.addEventListener("click", e => {
    if (Date.now() < suppressUntil) { e.preventDefault(); e.stopPropagation(); return; }
    if (targetOf(e).closest(".layer")) return;
    const sw = targetOf(e).closest(".swipe");
    if (openSwipe && (!sw || sw !== openSwipe || !targetOf(e).closest(".swipe-del,.swipe-right"))) { closeSwipe(openSwipe); return; }
    const el = targetOf(e).closest("[data-act]");
    if (!el) { if (state.edit) setEdit(false); return; }
    actions[el.dataset.act] && actions[el.dataset.act](el.dataset.id, el);
  }, true);
}
