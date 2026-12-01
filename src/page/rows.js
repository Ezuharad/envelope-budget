// Expense and move rows, with what's behind them when swiped.
// Under a row's title: the envelope (colour and name), small icons for how
// it got here (card = imported, pencil = added by hand, clock = pending; in
// search results also a tray or can for the Inbox or Trash), then the date.
import { MONTHS } from "../shared/rules.js";
import { esc, fmt } from "./helpers.js";
import { I } from "./icons.js";
import { dot, envById } from "./model.js";
import { payCfg, payMark } from "./payments.js";

const ico = (svg, label) => `<i class="mi" role="img" aria-label="${label}">${svg}</i>`;
/**
 * @param {{ env?: import("../shared/types").Envelope | false | null, imported?: boolean, pending?: boolean, ts: number, where?: string }} row
 */
export function metaLine({ env, imported, pending, ts, where }) {
  const d = new Date(ts);
  return (env ? `${dot(env)}${esc(env.name)} · ` : "") +
    (where === "inbox" ? ico(I.inbox, "In Inbox") : where === "trash" ? ico(I.trash, "In Trash") : "") +
    (imported === undefined ? "" : imported ? ico(I.card, "Imported") : ico(I.pencil, "Added by hand")) +
    (pending ? ico(I.clock, "Pending") : "") +
    `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`;
}
// Behind a row's left edge (swipe right): a refund (expenses) and, very far,
// a payment request with the app picked in Settings (expenses and Inbox
// charges). Not for refunds, moves or anything in the Trash.
export function rightActs(kind, cents) {
  if (kind === "trash" || !(cents > 0)) return "";
  const pay = !!payCfg();
  return kind === "inbox" ? (pay ? "pay" : "") : pay ? "refund pay" : "refund";
}
export function front(acts, id) {
  if (!acts) return "";
  const pc = payCfg(), first = acts.split(" ")[0];
  return `<button class="swipe-right" data-act="${first === "refund" ? "refund" : "payreq"}" data-id="${esc(id)}" aria-label="${first === "refund" ? "Refund" : "Request with " + pc.svc.name}">
      <span class="sr"><i class="sr-refund">${I.refund}</i>${pc ? `<i class="sr-pay">${payMark(pc.key)}</i>` : ""}</span></button>`;
}
// What's behind a row: a can to delete, or (in the Trash) an arrow to restore.
export const behind = (kind, act, id) => kind === "trash"
  ? `<button class="swipe-del restore" data-act="restore" data-id="${esc(id)}" aria-label="Restore"><span class="sd">${I.undo}</span></button>`
  : `<button class="swipe-del" data-act="${act}" data-id="${esc(id)}" aria-label="Delete"><span class="sd">${I.binLid}</span></button>`;

// One expense (Archive, Trash, search, and History's lists). withEnv adds
// the envelope's colour.
export function expRow(x, withEnv, kind = "", where) {
  const env = withEnv && envById(x.env), trash = kind === "trash", acts = rightActs(kind, x.cents);
  return `<div class="swipe" data-id="${x.id}"${trash ? ' data-kind="trash"' : ""}${acts ? ` data-right="${acts}"` : ""}>${front(acts, x.id)}${behind(kind, "expdel", x.id)}
      <div class="swipe-body${x.pending ? " pend" : ""}" data-act="${trash ? "trashitem" : "expedit"}" data-id="${x.id}">
        <div class="main"><div class="name" style="font-weight:400">${esc(x.title || (x.cents < 0 ? "Refund" : "Expense"))}</div>
        <div class="meta">${metaLine({ env, imported: !!x.plaidId, pending: x.pending, ts: x.ts, where })}</div></div>
        <div class="amt ${x.cents < 0 ? "green" : ""}">${x.cents < 0 ? "+" + fmt(-x.cents) : fmt(x.cents)}</div>
      </div></div>`;
}

// A move between envelopes.
export function moveRow(v, kind = "", where) {
  const a = envById(v.from), b = envById(v.to), trash = kind === "trash";
  return `<div class="swipe" data-id="${v.id}"${trash ? ' data-kind="trash"' : ""}>${behind(kind, "expdel", v.id)}
      <div class="swipe-body" data-act="${trash ? "trashitem" : "moveedit"}" data-id="${v.id}">
        <div class="main"><div class="name" style="font-weight:400">${dot(a)}${esc(a.name)} → ${dot(b)}${esc(b.name)}</div>
        <div class="meta">${metaLine({ ts: v.ts, where })}</div></div>
        <div class="amt moved">${fmt(v.cents)}</div>
      </div></div>`;
}
