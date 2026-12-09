// Swiping rows: left to delete or restore, right for refunds and requests.
import { suppressTaps } from "./actions.js";
import { bank } from "./bank.js";
import { data } from "./data.js";
import { expenseSheet } from "./expense-sheet.js";
import { $, targetOf } from "./helpers.js";
import { forgetRule } from "./merchants.js";
import { dismissSub } from "./subscriptions.js";
import { requestSheet } from "./settings.js";
import { deleteCharge, deleteExpense, restoreFromTrash } from "./trash.js";

export let sw = null, openSwipe = null;
const SW_OPEN = -88;
// The icon behind a sliding row follows the slide: it grows into view, the
// can's lid lifts (or the arrow turns), and past the point where letting go
// deletes (or restores) it pops a little bigger with the lid wide open.
function swipeIcon(el, x) {
  const del = $(".swipe-del", el); if (!del) return;
  const w = Math.max(0, -x), p = Math.min(1, w / -SW_OPEN), full = w > el.offsetWidth * 0.6;
  del.style.setProperty("--w", w + "px");
  const svg = $("svg", del), lid = $(".lid", del), arr = $(".arr", del);
  svg.style.transform = `scale(${((0.55 + 0.45 * p) * (full ? 1.18 : 1)).toFixed(3)})`;
  // Hinged at its right end: turning clockwise lifts the free end.
  if (lid) lid.style.transform = `rotate(${full ? 32 : (12 * p).toFixed(1)}deg)`;
  if (arr) arr.style.transform = `rotate(${full ? -25 : ((1 - p) * 110).toFixed(1)}deg)`;
}
// The row's going: the lid snaps shut (or the arrow spins), then it folds away.
export function removeRow(el, then) {
  openSwipe = null;
  if (!el) return then();
  const del = $(".swipe-del", el), lid = del && $(".lid", del), arr = del && $(".arr", del), svg = del && $("svg", del);
  if (svg) svg.style.transform = "scale(.9)";
  if (lid) lid.style.transform = "rotate(0deg)";
  if (arr) arr.style.transform = "rotate(-360deg)";
  setTimeout(() => {
    el.style.height = el.offsetHeight + "px";
    requestAnimationFrame(() => { el.style.height = "0px"; el.style.opacity = "0"; });
    setTimeout(then, 260);
  }, svg && el.classList.contains("swiping") ? 230 : 0);
}
// Swiping right: the refund arrow turns as the row slides; past the far
// point (when a payment app is set up) it becomes the app's request.
const FAR = 0.66, REFUND_FULL = 0.38, PAY_MAX = 1.5;
function swipeRightIcon(el, x) {
  const r = $(".swipe-right", el); if (!r) return;
  const w = Math.max(0, x), p = Math.min(1, w / -SW_OPEN), W = el.offsetWidth || 375;
  const acts = (el.dataset.right || "").split(" "), two = acts.length > 1;
  const far = two && w > W * FAR, full = two ? far || w > W * REFUND_FULL : w > W * 0.6;
  el.classList.toggle("far", far);
  r.style.setProperty("--wr", w + "px");
  const base = (0.55 + 0.45 * p) * (full ? 1.18 : 1);
  // Past the far point the payment app's mark keeps growing with the slide,
  // up to PAY_MAX times its size.
  const grow = far ? 1 + (PAY_MAX - 1) * Math.min(1, (w - W * FAR) / (W * (1 - FAR) * 0.8)) : 1;
  r.querySelectorAll(".sr > i > svg").forEach(svg => {
    const pay = svg.parentElement.classList.contains("sr-pay");
    svg.style.transform = `scale(${(base * (pay ? grow : 1)).toFixed(3)})`;
  });
  const rot = $(".rot", r); if (rot) rot.style.transform = `rotate(${(-150 * p).toFixed(1)}deg)`;
}
// What letting go (or tapping the uncovered button) does.
export function runRight(act, id, isCharge) {
  if (act === "refund") {
    const x = data.expenses.find(e => e.id === id); if (!x) return;
    expenseSheet(x.env, null, null, { kind: "refund", cents: x.cents, title: x.title || "" });
  } else {
    /** @type {import("../shared/types").AnyItem} */
    const src = isCharge ? bank.inbox.find(r => r.id === id) : data.expenses.find(e => e.id === id); if (!src) return;
    requestSheet({ cents: src.cents, title: isCharge ? src.merchant : src.title || "" });
  }
}
export function closeSwipe(el) {
  swipeIcon(el, 0); swipeRightIcon(el, 0); el.classList.remove("open-r", "far");
  const b = $(".swipe-body", el); b.style.transform = ""; el.classList.remove("open");
  if (openSwipe === el) openSwipe = null;
  // Hide what's behind the row once it has slid back over it.
  setTimeout(() => { if (!el.classList.contains("open") && !el.classList.contains("open-r")) el.classList.remove("swiping", "swiping-r"); }, 260);
}
// Called once at start.
export function initSwipe() {
  document.addEventListener("touchstart", e => {
    const el = targetOf(e).closest(".swipe");
    if (!el || targetOf(e).closest(".swipe-del")) return;
    const t = e.touches[0];
    sw = { el, body: $(".swipe-body", el), sx: t.clientX, sy: t.clientY, base: el.classList.contains("open") ? SW_OPEN : el.classList.contains("open-r") ? -SW_OPEN : 0, x: 0, mode: null };
    sw.x = sw.base;
  }, { passive: true });
  document.addEventListener("touchmove", e => {
    if (!sw) return;
    const t = e.touches[0], dx = t.clientX - sw.sx, dy = t.clientY - sw.sy;
    if (!sw.mode && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      sw.mode = Math.abs(dx) > Math.abs(dy) ? "h" : "v";
      if (sw.mode === "h" && openSwipe && openSwipe !== sw.el) closeSwipe(openSwipe);
    }
    if (sw.mode !== "h") return;
    e.preventDefault();
    sw.el.classList.add("dragging");
    sw.x = sw.base + dx;
    if (!sw.el.dataset.right) sw.x = Math.min(0, sw.x);
    const right = sw.x > 0;
    sw.el.classList.toggle("swiping-r", right); sw.el.classList.toggle("swiping", !right);
    sw.body.style.transition = "none";
    sw.body.style.transform = `translateX(${sw.x}px)`;
    if (right) { swipeRightIcon(sw.el, sw.x); swipeIcon(sw.el, 0); } else { swipeIcon(sw.el, sw.x); swipeRightIcon(sw.el, 0); }
  }, { passive: false });
  document.addEventListener("touchend", () => {
    if (!sw) return;
    const s = sw; sw = null;
    if (s.mode !== "h") return;
    s.body.style.transition = "";
    s.el.classList.remove("dragging");
    suppressTaps(Date.now() + 350);
    if (s.x > 0) {
      const W = s.el.offsetWidth, acts = s.el.dataset.right.split(" "), two = acts.length > 1;
      const act = two ? (s.x > W * FAR ? "pay" : s.x > W * REFUND_FULL ? "refund" : null) : s.x > W * 0.6 ? acts[0] : null;
      if (act) { const el = s.el; closeSwipe(el); runRight(act, el.dataset.id, el.dataset.kind === "inbox"); }
      else if (s.x > -SW_OPEN / 2) { s.body.style.transform = `translateX(${-SW_OPEN}px)`; swipeRightIcon(s.el, -SW_OPEN); s.el.classList.add("open-r"); openSwipe = s.el; }
      else closeSwipe(s.el);
      return;
    }
    if (s.x < -s.el.offsetWidth * 0.6) { s.body.style.transform = `translateX(${-s.el.offsetWidth}px)`; swipeIcon(s.el, -s.el.offsetWidth); swipeDelete(s.el); }
    else if (s.x < SW_OPEN / 2) { s.body.style.transform = `translateX(${SW_OPEN}px)`; swipeIcon(s.el, SW_OPEN); s.el.classList.add("open"); openSwipe = s.el; }
    else closeSwipe(s.el);
  });
}

function swipeDelete(el) {
  const k = el.dataset.kind, id = el.dataset.id;
  if (k === "inbox") deleteCharge(id);
  else if (k === "trash") restoreFromTrash(id);
  else if (k === "rule") forgetRule(id);
  else if (k === "sub") dismissSub(id);
  else deleteExpense(id);
}
