// Hold an envelope (or an account, in Settings → Accounts) to jiggle, then
// drag to reorder. Accounts move only within their group (Cash, Credit
// Cards…): each group is its own list. In a sheet, the sheet scrolls, not
// the page.
import { saveAcctOrder } from "./accounts.js";
import { setEdit, suppressTaps } from "./actions.js";
import { save } from "./bridge.js";
import { data } from "./data.js";
import { targetOf } from "./helpers.js";
import { active, envById } from "./model.js";
import { render, state } from "./render.js";

let drag = null;
const ROWS = "#envList .env, #saveList .env, .acct-list .acct-row";
// How far the page (or the sheet the row is in) is scrolled.
const scrolled = () => drag.sc ? drag.sc.scrollTop : scrollY;
// Called once at start.
export function initDrag() {
  document.addEventListener("touchstart", e => {
    if (e.touches.length > 1) { cancelPress(); return; }
    const row = targetOf(e).closest(ROWS);
    if (!row || targetOf(e).closest(".del")) return;
    const t = e.touches[0];
    drag = { row, sc: row.closest(".sheet"), sx: t.clientX, sy: t.clientY, cy: t.clientY, scroll0: 0, active: false, timer: 0 };
    drag.scroll0 = scrolled();
    if (state.edit && targetOf(e).closest(".grip")) startDrag();
    else drag.timer = setTimeout(() => { if (!state.edit) setEdit(true); startDrag(); }, 420);
  }, { passive: true });

  document.addEventListener("touchmove", e => {
    if (!drag) return;
    const t = e.touches[0];
    if (!drag.active) {
      if (Math.hypot(t.clientX - drag.sx, t.clientY - drag.sy) > 10) cancelPress();
      return;
    }
    e.preventDefault();
    drag.cy = t.clientY;
    updateDrag();
  }, { passive: false });

  document.addEventListener("touchend", endPress);
  document.addEventListener("touchcancel", endPress);
}

function cancelPress() { if (drag && !drag.active) { clearTimeout(drag.timer); drag = null; } }

function startDrag() {
  const rows = /** @type {HTMLElement[]} */ ([...drag.row.parentElement.children].filter(r => r.matches(ROWS)));
  drag.rows = rows;
  drag.index = drag.target = rows.indexOf(drag.row);
  drag.mids = rows.map(r => { const b = r.getBoundingClientRect(); return b.top + scrolled() + b.height / 2; });
  drag.pitch = rows.length > 1 ? drag.mids[1] - drag.mids[0] : drag.row.offsetHeight;
  drag.active = true;
  document.body.classList.add("dragging");
  drag.row.classList.add("lifted");
  drag.row.style.transform = "scale(1.03)";
  suppressTaps(Infinity);
  autoScroll();
}

function updateDrag() {
  const dy = (drag.cy + scrolled()) - (drag.sy + drag.scroll0);
  drag.row.style.transform = `translateY(${dy}px) scale(1.03)`;
  const c = drag.mids[drag.index] + dy;
  let t = 0;
  // swap once the dragged card is halfway over its neighbour
  const half = drag.pitch / 2;
  drag.mids.forEach((mid, j) => {
    if (j < drag.index ? c > mid + half : j > drag.index && c > mid - half) t++;
  });
  drag.target = t;
  drag.rows.forEach((r, j) => {
    if (j === drag.index) return;
    let shift = 0;
    if (drag.index < t && j > drag.index && j <= t) shift = -drag.pitch;
    if (t < drag.index && j >= t && j < drag.index) shift = drag.pitch;
    r.style.transform = shift ? `translateY(${shift}px)` : "";
  });
}

function autoScroll() {
  if (!drag || !drag.active) return;
  const box = drag.sc && drag.sc.getBoundingClientRect();
  const top = box ? box.top + 70 : 90, bottom = box ? box.bottom - 40 : innerHeight - 140;
  let v = 0;
  if (drag.cy < top) v = -Math.ceil((top - drag.cy) / 8);
  else if (drag.cy > bottom) v = Math.ceil((drag.cy - bottom) / 8);
  if (v) { if (drag.sc) drag.sc.scrollTop += v; else scrollBy(0, v); updateDrag(); }
  drag.raf = requestAnimationFrame(autoScroll);
}

function endPress() {
  if (!drag) return;
  clearTimeout(drag.timer);
  if (drag.active) {
    const { row, index, target, pitch, rows } = drag;
    cancelAnimationFrame(drag.raf);
    row.style.transition = "transform .2s cubic-bezier(.2,.8,.2,1), box-shadow .2s";
    row.style.transform = `translateY(${(target - index) * pitch}px)`;
    row.classList.remove("lifted");
    setTimeout(() => {
      document.body.classList.remove("dragging");
      if (target !== index && row.classList.contains("acct-row")) {
        // Every account in the order shown, with this one moved.
        const all = [...document.querySelectorAll(".acct-list .acct-row")].map(r => /** @type {HTMLElement} */ (r).dataset.id);
        const group = rows.map(r => r.dataset.id), moved = group.splice(index, 1)[0];
        group.splice(target, 0, moved);
        const start = all.indexOf(rows[0].dataset.id);
        all.splice(start, group.length, ...group);
        saveAcctOrder(all);
      } else if (target !== index) {
        // The list it was dragged in (everyday or savings) in its new order,
        // then the other list, then deleted envelopes.
        const list = rows.map(r => envById(r.dataset.id));
        const [moved] = list.splice(index, 1);
        list.splice(target, 0, moved);
        data.envelopes = [...list, ...active().filter(e => !list.includes(e)), ...data.envelopes.filter(e => e.deleted)];
        save();
      }
      render();
    }, 200);
    suppressTaps(Date.now() + 450);
  }
  drag = null;
}
