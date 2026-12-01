// Search across the Inbox, Archive and Trash.
// Every word of the query has to match something about the entry: its
// title, note, envelope, month/day/year, amount, or where it is. Words of 5+
// letters allow a typo in titles, notes and envelope names (two for 8+
// letters). A number next to a month name ("nov 18") is read as a day.
// Each word scores how closely it matched: exact 3, start of a word 2,
// inside a word 1.5, with a typo 1.
import { MONTHS, pad } from "../shared/rules.js";
import { expListHTML } from "./expenses.js";
import { $, targetOf } from "./helpers.js";
import { envById } from "./model.js";
import { state } from "./render.js";

function lev(a, b) {
  const m = a.length, n = b.length;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++)
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
function searchFields(it) {
  const x = it.x, d = new Date(x.ts), mi = d.getMonth(), D = d.getDate(), Y = d.getFullYear();
  const name = id => (envById(id) || {}).name || "";
  const text = (it.k === "m" ? [name(x.from), name(x.to), x.note, "move moved transfer"]
    : [x.title, x.note, name(x.env), x.cents < 0 ? "refund" : "expense", x.plaidId ? "imported" : "", x.pending ? "pending" : ""])
    .concat(it.where === "trash" ? "trash deleted" : it.where === "inbox" ? "inbox" : "").join(" ").toLowerCase().replace(/[’']/g, "");
  const words = text.split(/[^a-z0-9&]+/).filter(Boolean);
  const months = [MONTHS[mi].toLowerCase(), MONTHS[mi].slice(0, 3).toLowerCase()];
  const dates = [String(D), String(Y), `${mi + 1}/${D}`, `${pad(mi + 1)}/${pad(D)}`, `${mi + 1}/${D}/${Y}`, `${mi + 1}/${D}/${String(Y).slice(2)}`,
    `${mi + 1}/${Y}`, `${Y}-${pad(mi + 1)}`, `${Y}-${pad(mi + 1)}-${pad(D)}`];
  const a = Math.abs(x.cents) / 100;
  return { words, months, day: String(D), dates, amt: a.toFixed(2), whole: String(Math.floor(a)) };
}
export function tokenScore(t, f, dayOnly) {
  t = t.replace(/[’']/g, "").replace(/^\$/, "").replace(/,/g, "");
  if (!t) return 1;
  if (/^\d+$/.test(t)) return (dayOnly ? f.day === t || f.dates.includes(t) && t.length === 4 : f.dates.includes(t) || f.whole === t || f.words.includes(t)) ? 3 : 0;
  if (/^\d*\.\d*$/.test(t)) return f.amt.startsWith(t.startsWith(".") ? f.whole + t : t) ? 3 : 0;
  if (/\d[\/-]/.test(t)) return f.dates.some(x => x === t || x.startsWith(t)) ? 3 : 0;
  let best = 0;
  for (const w of f.words) best = Math.max(best, w === t ? 3 : w.startsWith(t) ? 2 : t.length >= 3 && w.includes(t) ? 1.5 : 0);
  if (best) return best;
  if (t.length >= 3 && f.months.some(w => w.startsWith(t))) return 2;
  if (t.length >= 5) {
    const tol = t.length >= 8 ? 2 : 1;
    for (const w of f.words) if (lev(t, w) <= tol || (w.length > t.length && lev(t, w.slice(0, t.length)) <= tol)) return 1;
  }
  return 0;
}
const isMonth = t => t.length >= 3 && MONTHS.some(m => m.toLowerCase().startsWith(t));
// 0 if any word doesn't match; otherwise the sum of the words' scores.
export function searchScore(it, q) {
  const f = searchFields(it), toks = q.toLowerCase().split(/\s+/).filter(Boolean);
  const dayOnly = toks.some(isMonth);
  let total = 0;
  for (const t of toks) { const v = tokenScore(t, f, dayOnly); if (!v) return 0; total += v; }
  return total;
}
// Typing in the search bar (called once at start).
export function initSearchKeys() {
  document.addEventListener("input", e => {
    if (targetOf(e).id !== "q") return;
    state.archQuery = targetOf(e).value;
    const c = $(".search .clear"); if (c) c.hidden = !state.archQuery;
    const searching = !!state.archQuery.trim();
    $("#expSeg").hidden = searching;
    $("#archList").style.marginTop = searching ? "14px" : "";
    $("#archList").innerHTML = expListHTML();
  });
  document.addEventListener("keydown", e => { if (targetOf(e).id === "q" && e.key === "Enter") targetOf(e).blur(); });
}
