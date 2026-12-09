// Small helpers: dates, money, escaping. (More in shared.js.)
import { money, pad, showsCents } from "../shared/rules.js";
import { CUR, data } from "./data.js";

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export const nowYM = () => { const d = new Date(); return { y: d.getFullYear(), m: d.getMonth() }; };
export const daysIn = (y, m) => new Date(y, m + 1, 0).getDate();
export const isCur = (y, m) => { const n = nowYM(); return n.y === y && n.m === m; };
export const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
/**
 * The element an event happened on. Typed loosely, like $.
 * @param {Event} e @returns {any}
 */
export const targetOf = e => /** @type {any} */ (e.target);
export const sum = a => a.reduce((t, x) => t + x.cents, 0);
/**
 * The first element matching `s`, in `r` (default: the whole page).
 * Typed loosely: callers know which kind of element they asked for.
 * @param {string} s @param {ParentNode} [r] @returns {any}
 */
export const $ = (s, r = document) => r.querySelector(s);

// Money: whole dollars when `whole`, or when Show Cents is off (Settings)
// unless `exact` (sheets, toasts and payment requests always show cents).
/** @param {number} c @param {boolean} [whole] @param {boolean} [exact] */
export const fmt = (c, whole, exact) => money(c, exact ? false : whole || !showsCents(data), CUR);
export function parseCents(s) {
  s = String(s || "").replace(/[^0-9.,]/g, "");
  // A final "." or "," followed by 1–2 digits is the decimal point; any other
  // separators are thousands separators ("1,500" → 1500, "12,50" → 12.50).
  const dec = s.match(/[.,](\d{1,2})$/);
  s = dec ? s.slice(0, -dec[0].length).replace(/[.,]/g, "") + "." + dec[1] : s.replace(/[.,]/g, "");
  const n = parseFloat(s);
  return isNaN(n) ? null : Math.round(n * 100);
}
