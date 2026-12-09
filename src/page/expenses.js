// Ledger tab (called Expenses before 2.14; the code still says "expenses"
// and "arch"): Inbox (imported charges to sort), Archive (everything in
// envelopes) and Trash, under one search bar that looks through all three.
import { bank, dateTs } from "./bank.js";
import { data } from "./data.js";
import { esc } from "./helpers.js";
import { I } from "./icons.js";
import { byMonth, chargeRow, inboxListHTML, trashListHTML } from "./inbox.js";
import { state, title } from "./render.js";
import { expRow, moveRow } from "./rows.js";
import { searchScore } from "./search.js";

const expView = () => state.expView || (bank.inbox.length ? "inbox" : "archive");
export function expensesHTML() {
  const v = expView(), n = bank.inbox.length, q = state.archQuery.trim();
  return title("Ledger") + `<div class="search">${I.search}
        <input id="q" type="search" placeholder="Search" value="${esc(state.archQuery)}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">
        <button class="clear" data-act="qclear" aria-label="Clear search"${q ? "" : " hidden"}>${I.xcircle}</button></div>
      <div class="seg exp-seg" id="expSeg"${q ? " hidden" : ""}>
        <button data-act="expview" data-id="inbox" class="${v === "inbox" ? "on" : ""}" aria-label="Inbox${n ? `, ${n} to sort` : ""}">${I.inbox}${n ? `<span>${n > 99 ? "99+" : n}</span>` : ""}</button>
        <button data-act="expview" data-id="archive" class="${v === "archive" ? "on" : ""}" aria-label="Archive">${I.archive}</button>
        <button data-act="expview" data-id="trash" class="${v === "trash" ? "on" : ""}" aria-label="Trash">${I.trash}</button></div>
      <div id="archList"${q ? ' style="margin-top:14px"' : ""}>${expListHTML()}</div>`;
}
export function expListHTML() {
  if (state.archQuery.trim()) return searchHTML();
  const v = expView();
  return v === "inbox" ? inboxListHTML() : v === "trash" ? trashListHTML() : archiveListHTML();
}
function archiveListHTML() {
  if (!data.expenses.length && !data.moves.length)
    return `<div class="empty">${I.list}<b>No transactions yet</b>Expenses you add to any envelope show up here.</div>`;
  return byMonth([...data.expenses.map(x => ({ k: "x", x })), ...data.moves.map(x => ({ k: "m", x }))],
    i => i.k === "x" ? expRow(i.x, true) : moveRow(i.x), i => i.x.ts);
}

// Search: every word has to match; closer matches and recent ones come first.
function searchHTML() {
  const q = state.archQuery.trim(), now = Date.now();
  const charge = r => ({ title: r.merchant, note: "", env: null, cents: r.cents, ts: dateTs(r.date), plaidId: r.id, pending: r.pending });
  // A search result: k is "x" (expense), "m" (move) or "c" (charge, also in r).
  /** @type {{ k: string, x: any, r?: any, t?: any, where: string }[]} */
  const items = [
    ...data.expenses.map(x => ({ k: "x", x, where: "archive" })),
    ...data.moves.map(x => ({ k: "m", x, where: "archive" })),
    ...bank.inbox.map(r => ({ k: "c", x: charge(r), r, where: "inbox" })),
    ...data.trash.map(t => t.type === "charge" ? { k: "c", x: charge(t.item), r: t.item, t, where: "trash" }
      : { k: t.type === "move" ? "m" : "x", x: t.item, t, where: "trash" }),
  ];
  const hits = [];
  for (const it of items) {
    const score = searchScore(it, q);
    if (score) hits.push({ it, rank: score / (1 + Math.max(0, now - it.x.ts) / (60 * 864e5)) });
  }
  if (!hits.length) return `<div class="empty" style="padding:28px 20px"><b>No matches</b></div>`;
  hits.sort((a, b) => b.rank - a.rank || b.it.x.ts - a.it.x.ts);
  return `<div class="group">${hits.map(({ it }) =>
    it.k === "c" ? chargeRow(it.r, it.where === "trash" ? "trash" : "inbox", it.where)
    : it.k === "m" ? moveRow(it.x, it.where === "trash" ? "trash" : "", it.where === "trash" ? "trash" : undefined)
    : expRow(it.x, true, it.where === "trash" ? "trash" : "", it.where === "trash" ? "trash" : undefined)).join("")}</div>`;
}
