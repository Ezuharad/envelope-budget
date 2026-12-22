// History's charts: Line (burn-down), Calendar and Breakdown.
// Draws a burn-down chart into `box`. rem[d] is what's left at the end of
// day d (rem[0] = start of month). `bands` are optional colored stacks, each
// with a `bottom` and `top` array. `upfront` is the part of the budget that
// doesn't track pace: the even-pace line counts it as due on day 1. onDay(d)
// is called while scrubbing, and onDay(null) when the finger lifts.
import { MONTHS, paced } from "../shared/rules.js";
import { merchantKey } from "./bank.js";
import { data } from "./data.js";
import { $, daysIn, esc, fmt, isCur } from "./helpers.js";
import { I } from "./icons.js";
import { budgetFor, col, dot, envelopesForMonth, expensesFor } from "./model.js";
import { state } from "./render.js";
import { expRow } from "./rows.js";

function drawChart(box, { y, m, budget, rem, bands = [], color, onDay, upfront = 0 }) {
  const W = box.clientWidth || 315, H = 190;
  const days = daysIn(y, m), last = rem.length - 1;
  const tops = bands.length ? bands[bands.length - 1].top : [];
  const top = Math.max(budget, ...rem, ...tops, 100), bottom = Math.min(0, ...rem);
  // Labels at round steps ($1, 2, 2.5 or 5 × a power of ten), 3–6 of them.
  // The top follows the data (plus a little headroom) instead of rounding up
  // to the next step, which could leave an empty band above the chart.
  // Below zero gets whole steps, so small overspending doesn't squeeze its
  // label into the $0 line.
  let best = null;
  for (let mag = 1; mag <= 1e9; mag *= 10) for (const k of [1, 2, 2.5, 5]) {
    const step = k * mag * 100, lo = Math.floor(bottom / step) * step, n = Math.floor((top - lo) / step + 1e-9);
    if (n < 3 || n > 6) continue;
    const waste = bottom - lo, score = waste * 10 + Math.abs(n - 5) * step * 0.01;
    if (!best || score < best.score) best = { step, lo, score };
  }
  if (!best) best = { step: (top - bottom) / 4, lo: bottom };
  const minV = best.lo, maxV = top + (top - minV) * 0.04;
  const L = 46, R = 8, T = 10, B = 22, pw = W - L - R, ph = H - T - B;
  const X = d => L + d / days * pw, Y = v => T + (maxV - v) / (maxV - minV) * ph;
  const f = n => n.toFixed(1);
  const line = arr => arr.map((v, d) => `${f(X(d))},${f(Y(v))}`);

  let s = "";
  const ticks = [];
  for (let v = minV; v <= top + 1e-6; v += best.step) ticks.push(Math.round(v));
  for (const v of ticks) {
    s += `<line class="${v === 0 && minV < 0 ? "c-zero" : "c-grid"}" x1="${L}" x2="${W - R}" y1="${f(Y(v))}" y2="${f(Y(v))}"/>`;
    s += `<text class="c-lbl" x="${L - 6}" y="${f(Y(v) + 3.5)}" text-anchor="end">${fmt(v, true)}</text>`;
  }
  for (const d of [1, 8, 15, 22, days]) s += `<text class="c-lbl" x="${f(X(d))}" y="${H - 6}" text-anchor="middle">${d}</text>`;
  for (const b of bands)
    s += `<polygon class="c-band" style="fill:${b.color}" points="${line(b.top).join(" ")} ${line(b.bottom).reverse().join(" ")}"/>`;
  if (upfront > 0) s += `<polyline class="c-ideal" points="${f(X(0))},${f(Y(budget))} ${f(X(1))},${f(Y((budget - upfront) * (1 - 1 / days)))} ${f(X(days))},${f(Y(0))}"/>`;
  else s += `<line class="c-ideal" x1="${f(X(0))}" y1="${f(Y(budget))}" x2="${f(X(days))}" y2="${f(Y(0))}"/>`;
  const pts = line(rem).join(" ");
  if (!bands.length) s += `<polygon class="c-area" points="${f(X(0))},${f(Y(0))} ${pts} ${f(X(last))},${f(Y(0))}"/>`;
  s += `<polyline class="c-line" points="${pts}"/>`;
  // While scrubbing, the days after the finger (not counted in the readout)
  // are dimmed.
  s += `<g id="scrub" style="display:none"><rect class="c-dim" id="sdim" y="${T - 2}" height="${ph + 4}" x="${W - R}" width="0"/><line class="c-scrub" id="sl" y1="${T}" y2="${T + ph}"/><circle class="c-dot" id="sd" r="5"/></g>`;
  s += `<circle class="c-dot" id="end" r="4.5" cx="${f(X(last))}" cy="${f(Y(rem[last]))}"/>`;
  const neg = rem[last] < 0;
  box.innerHTML = `<svg class="${neg ? "neg" : ""}" style="--line:${color}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;

  onDay(null);
  const svg = $("svg", box), g = $("#scrub", box), sl = $("#sl", box), sd = $("#sd", box), end = $("#end", box), dim = $("#sdim", box);
  const scrub = e => {
    const t = e.touches ? e.touches[0] : e;
    const x = t.clientX - svg.getBoundingClientRect().left;
    const d = Math.max(0, Math.min(last, Math.round((x - L) / pw * days)));
    g.style.display = ""; end.style.display = "none";
    sl.setAttribute("x1", X(d)); sl.setAttribute("x2", X(d));
    sd.setAttribute("cx", X(d)); sd.setAttribute("cy", Y(rem[d]));
    dim.setAttribute("x", X(d)); dim.setAttribute("width", Math.max(0, W - R - X(d)));
    onDay(d);
  };
  const stop = () => { g.style.display = "none"; end.style.display = ""; onDay(null); };
  // The page still scrolls up and down under a finger on the chart
  // (touch-action: pan-y); the slider follows the finger sideways meanwhile.
  svg.addEventListener("touchstart", scrub, { passive: true });
  svg.addEventListener("touchmove", scrub, { passive: true });
  svg.addEventListener("touchend", stop);
  svg.addEventListener("touchcancel", stop);
}

const lastDay = (y, m) => isCur(y, m) ? new Date().getDate() : daysIn(y, m);
function dailyTotals(id, y, m) {
  const byDay = new Array(daysIn(y, m) + 1).fill(0), cnt = byDay.slice();
  for (const x of expensesFor(id, y, m)) { const d = new Date(x.ts).getDate(); byDay[d] += x.cents; cnt[d]++; }
  return { byDay, cnt };
}

// Every envelope in the month (History screen). The line is what's left
// overall; above it, each envelope's spending so far is stacked in its color,
// so the bands fill the gap between the line and the budget.
function mountAllChart() {
  const box = $("#chart"); if (!box) return;
  const { y, m } = state.hist, last = lastDay(y, m), mon = MONTHS[m].slice(0, 3);
  const all = envelopesForMonth(y, m).map(e => {
    const { byDay } = dailyTotals(e.id, y, m), cum = [0];
    for (let d = 1; d <= last; d++) cum.push(cum[d - 1] + byDay[d]);
    return { e, cum, byDay };
  });
  const cs = chipState(), series = all.filter(s => cs.shown(s.e.id));
  const budget = series.reduce((a, s) => a + budgetFor(s.e, y, m), 0);
  const upfront = series.filter(s => !paced(s.e)).reduce((a, s) => a + budgetFor(s.e, y, m), 0);
  const rem = [];
  for (let d = 0; d <= last; d++) rem.push(budget - series.reduce((a, s) => a + s.cum[d], 0));
  let base = rem.slice();
  const bands = series.map(s => {
    const top = base.map((v, d) => v + Math.max(0, s.cum[d]));
    const b = { color: col(s.e), bottom: base, top };
    base = top;
    return b;
  });
  const readout = $("#readout"), chips = $("#chips");
  drawChart(box, {
    y, m, budget, rem, bands, upfront, color: "var(--label)",
    onDay: d => {
      const k = d === null ? last : d;
      readout.innerHTML =
        d === null ? `${isCur(y, m) ? "Today" : `${mon} ${last}`} · <b>${fmt(rem[last])}</b>` :
        d === 0 ? `Start · <b>${fmt(rem[0])}</b>` :
        `${mon} ${d} · <b>${fmt(rem[d])}</b>`;
      chips.innerHTML = chipsHTML(all.map(s => ({ e: s.e, cents: s.cum[k] })), cs);
    },
  });
}

// The envelope list under the History charts (#chips). When some of the
// month's envelopes track pace and some don't, it's in two titled parts with
// a thin line between them:
//  - "Tracking pace": filter chips (state.only). With none picked, all of
//    them show; tapping one shows only it; tapping more adds them; tapping a
//    picked one drops it (none left = all again; all picked = none).
//  - "Not tracking pace" (things paid at once, like rent): simple on/off
//    toggles (state.extra), all off until tapped.
// When every envelope tracks pace, or none does, it's one list of filter
// chips. Both reset when the month changes; the three charts share them.
function chipState() {
  const { y, m } = state.hist, envs = envelopesForMonth(y, m), n = envs.filter(paced).length;
  const split = n > 0 && n < envs.length;
  const only = state.only || new Set(), extra = state.extra || new Set();
  const filtered = e => !split || paced(e);   // in the filter-chip part
  const byId = new Map(envs.map(e => [e.id, e]));
  /** @param {string} id */
  const shown = id => { const e = byId.get(id); return e && !filtered(e) ? extra.has(id) : !only.size || only.has(id); };
  return { envs, split, filtered, shown };
}
// The chips for `rows` ({ e, cents }). `narrowed`: only what a tapped day or
// area contains, without the titles.
/** @param {{ e: any, cents: number }[]} rows @param {ReturnType<typeof chipState>} cs */
function chipsHTML(rows, cs, narrowed = false) {
  const row = r => legendRow(r.e, r.cents, !cs.shown(r.e.id));
  if (!cs.split || narrowed) return rows.map(row).join("");
  const a = rows.filter(r => cs.filtered(r.e)), b = rows.filter(r => !cs.filtered(r.e));
  return (a.length ? `<div class="chip-h">Tracking pace</div>${a.map(row).join("")}` : "")
    + (a.length && b.length ? `<div class="chip-sep"></div>` : "")
    + (b.length ? `<div class="chip-h">Not tracking pace</div>${b.map(row).join("")}` : "");
}
const legendRow = (e, cents, off) => `<button class="${off ? "off" : ""}" data-act="legend" data-id="${e.id}" aria-pressed="${!off}">
      <span class="chk" style="--c:${col(e)}">${off ? "" : I.tickW}</span><em>${esc(e.name)}</em><b>${fmt(cents)}</b></button>`;
// A chip was tapped.
/** @param {string} id */
export function tapChip(id) {
  const cs = chipState(), e = cs.envs.find(x => x.id === id);
  if (e && !cs.filtered(e)) {
    const x = state.extra = new Set(state.extra || []);
    if (x.has(id)) x.delete(id); else x.add(id);
    return;
  }
  const only = state.only = new Set(state.only || []);
  if (!only.size) only.add(id);
  else if (only.has(id)) only.delete(id);
  else {
    only.add(id);
    // Every chip of the filter part picked is the same as none picked.
    if (cs.envs.filter(cs.filtered).every(x => only.has(x.id))) only.clear();
  }
}

// Calendar: each day shows a dot per envelope that had spending and the
// day's total. Tap a day for its breakdown; tap it again for the month.
export function mountCalendar() {
  const box = $("#chart"); if (!box) return;
  const { y, m } = state.hist, days = daysIn(y, m), mon = MONTHS[m].slice(0, 3);
  const today = isCur(y, m) ? new Date().getDate() : 0;
  const future = d => isCur(y, m) && d > today;
  const all = envelopesForMonth(y, m).map(e => ({ e, byDay: dailyTotals(e.id, y, m).byDay }));
  const cs = chipState(), shown = cs.shown, series = all.filter(s => shown(s.e.id));
  const dayTotal = d => series.reduce((a, s) => a + s.byDay[d], 0);
  // Days after today can't be picked (like the Line chart, which stops at today).
  const sel = state.calDay && state.calDay <= days && !future(state.calDay) ? state.calDay : null;

  // Dot area is proportional to the amount, on one scale for the whole
  // month. The scale tops out at the month's 90th-percentile envelope-day,
  // so one huge payment (like rent) doesn't shrink everything else to
  // specks; dots above it are full size with a ring inside ("big").
  // Each cell has a fixed dot box; if the busiest day's dots don't fit,
  // every dot in the month shrinks by the same factor, so sizes still
  // compare across days. With Settings → Calendar dots compare "Within a
  // Day" (settings.calDots = "day"), each day shrinks only its own dots
  // instead. Tiny amounts get a minimum size so they show.
  const cellW = ((box.clientWidth || 330) - 6 * 4) / 7;
  const BOX_W = Math.max(20, Math.floor(cellW - 8)), BOX_H = 30, GAP = 2, MIN_D = 3, MAX_D = Math.min(18, BOX_W);
  const amounts = [];
  for (const s of series) for (let d = 1; d <= days; d++) if (s.byDay[d]) amounts.push(Math.abs(s.byDay[d]));
  amounts.sort((a, b) => a - b);
  const peak = Math.max(1, amounts.length ? amounts[Math.floor((amounts.length - 1) * 0.9)] : 1);
  const diam = c => MAX_D * Math.sqrt(Math.min(1, Math.abs(c) / peak));
  const sized = (ds, k) => ds.map(d => Math.max(MIN_D, d * k));
  // The largest factor (1 or less) at which these dots fit in the box.
  function fitK(ds) {
    let k = 1;
    for (; k > 0.05; k *= 0.92) {
      const sz = sized(ds, k), rows = [];
      let row = [], w = 0;
      for (const d of sz) {
        if (row.length && w + GAP + d > BOX_W) { rows.push(row); row = []; w = 0; }
        w += (row.length ? GAP : 0) + d; row.push(d);
      }
      rows.push(row);
      const h = rows.reduce((a, r) => a + Math.max(...r), 0) + GAP * (rows.length - 1);
      const wMax = Math.max(...rows.map(r => r.reduce((a, b) => a + b, 0) + GAP * (r.length - 1)));
      if (h <= BOX_H && wMax <= BOX_W) break;
    }
    return k;
  }
  const hitsOn = d => series.filter(s => s.byDay[d]);
  const perDay = data.settings.calDots === "day";
  let K = 1;
  if (!perDay) for (let d = 1; d <= days; d++) {
    const hits = hitsOn(d);
    if (hits.length) K = Math.min(K, fitK(hits.map(s => diam(s.byDay[d]))));
  }
  const dotsFor = d => {
    const hits = hitsOn(d), ds = hits.map(s => diam(s.byDay[d]));
    const sz = sized(ds, perDay ? fitK(ds) : K);
    return hits.map((s, i) => {
      const px = sz[i].toFixed(1), v = s.byDay[d];
      const cls = [v < 0 ? "ref" : "", Math.abs(v) > peak ? "big" : ""].filter(Boolean).join(" ");
      return `<i${cls ? ` class="${cls}"` : ""} style="width:${px}px;height:${px}px;--c:${col(s.e)}"></i>`;
    }).join("");
  };
  let g = ["S", "M", "T", "W", "T", "F", "S"].map(h => `<div class="cal-h">${h}</div>`).join("");
  for (let i = new Date(y, m, 1).getDay(); i > 0; i--) g += "<div></div>";
  for (let d = 1; d <= days; d++) {
    const hits = series.filter(s => s.byDay[d]), t = dayTotal(d);
    g += `<button class="cal-d${d === today ? " today" : ""}${d === sel ? " sel" : ""}${future(d) ? " future" : ""}" ${future(d) ? "disabled" : `data-act="calday" data-id="${d}"`}>
        <span class="n">${d}</span>
        <span class="dots" style="width:${BOX_W + 0.5}px;height:${BOX_H}px">${dotsFor(d)}</span>
        <span class="t">${hits.length ? fmt(t, true) : ""}</span></button>`;
  }
  box.innerHTML = `<div class="cal">${g}</div>`;
  const readout = $("#readout"), chips = $("#chips");
  if (sel) {
    const hits = all.filter(s => s.byDay[sel]);
    readout.innerHTML = `${mon} ${sel} · <b>${fmt(dayTotal(sel))}</b>`;
    chips.innerHTML = hits.length ? chipsHTML(hits.map(s => ({ e: s.e, cents: s.byDay[sel] })), cs, true)
      : `<span class="none">No spending on ${mon} ${sel}.</span>`;
  } else {
    const monthTotal = s => s.byDay.reduce((a, v) => a + v, 0);
    readout.innerHTML = `${MONTHS[m]} · <b>${fmt(series.reduce((a, s) => a + monthTotal(s), 0))}</b>`;
    chips.innerHTML = chipsHTML(all.map(s => ({ e: s.e, cents: monthTotal(s) })), cs);
  }
  // The tapped day's expenses (envelopes hidden in the legend are left out).
  const dl = $("#daylist");
  if (dl) {
    const exps = !sel ? [] : data.expenses.filter(x => {
      const d = new Date(x.ts);
      return d.getFullYear() === y && d.getMonth() === m && d.getDate() === sel && shown(x.env);
    }).sort((a, b) => b.ts - a.ts);
    dl.innerHTML = !sel ? "" : `<div class="section-title">${MONTHS[m]} ${sel}</div>` + (exps.length
      ? `<div class="group">${exps.map(x => expRow(x, true)).join("")}</div>`
      : `<div class="empty" style="padding:16px 20px">No expenses</div>`);
  }
}

export function mountHist() {
  if (state.histView === "cal") mountCalendar();
  else if (state.histView === "area") mountBreakdown();
  else mountAllChart();
}

// Squarified treemap: rectangles for `vals` (largest first) filling the box,
// each with area proportional to its value and as close to square as it can.
function treemap(vals, x, y, w, h) {
  const total = vals.reduce((a, b) => a + b, 0), out = [];
  if (!total) return out;
  const areas = vals.map(v => v * w * h / total);
  const worst = (row, side) => {
    const s = row.reduce((a, b) => a + b, 0), mx = Math.max(...row), mn = Math.min(...row);
    return Math.max(side * side * mx / (s * s), s * s / (side * side * mn));
  };
  let i = 0;
  while (i < areas.length) {
    const side = Math.min(w, h), row = [areas[i]];
    let j = i + 1;
    while (j < areas.length && worst([...row, areas[j]], side) <= worst(row, side)) row.push(areas[j++]);
    const s = row.reduce((a, b) => a + b, 0);
    if (w >= h) { const cw = s / h; let yy = y; for (const a of row) { out.push({ x, y: yy, w: cw, h: a / cw }); yy += a / cw; } x += cw; w -= cw; }
    else { const rh = s / w; let xx = x; for (const a of row) { out.push({ x: xx, y, w: a / rh, h: rh }); xx += a / rh; } y += rh; h -= rh; }
    i = j;
  }
  return out;
}

// Breakdown: the month's spending as areas, one block per envelope split
// into its merchants (expense titles). Tap an area for its expenses.
export function mountBreakdown() {
  const box = $("#chart"); if (!box) return;
  const { y, m } = state.hist, W = box.clientWidth || 315, H = 260;
  // Areas are merchants (expense titles). Expenses without a real merchant
  // (untitled, or titled like their envelope) go into the envelope's Misc.
  const MISC = "~misc";
  const merchantOf = (x, e) => {
    const k = merchantKey(x.title);
    return !k || k === "expense" || k === "refund" || k === merchantKey(e.name) ? MISC : k;
  };
  const all = envelopesForMonth(y, m).map(e => {
    const by = new Map();
    for (const x of expensesFor(e.id, y, m)) {
      const k = merchantOf(x, e);
      if (!by.has(k)) by.set(k, { k, name: k === MISC ? "Misc." : x.title, cents: 0, keys: new Set([k]) });
      by.get(k).cents += x.cents;
    }
    // Refunds net against their merchant; whatever is left above zero is drawn.
    const groups = [...by.values()];
    return { e, merchants: groups.filter(g => g.cents > 0), net: groups.reduce((a, g) => a + g.cents, 0), cents: 0 };
  });
  // Merchants under 1.5% of the month's spending are too small to label: two
  // or more of them in an envelope are folded into its Misc.
  const monthTotal = all.reduce((a, s) => a + s.merchants.reduce((b, g) => b + g.cents, 0), 0);
  for (const s of all) {
    const tiny = s.merchants.filter(g => g.k !== MISC && g.cents < monthTotal * 0.015);
    const misc = s.merchants.find(g => g.k === MISC);
    if (tiny.length >= 2 || (tiny.length && misc)) {
      const into = misc || { k: MISC, name: "Misc.", cents: 0, keys: new Set([MISC]) };
      for (const g of tiny) { into.cents += g.cents; g.keys.forEach(k => into.keys.add(k)); }
      s.merchants = s.merchants.filter(g => !tiny.includes(g) && g !== misc).concat(into);
    }
    s.merchants.sort((a, b) => b.cents - a.cents);
    s.cents = s.merchants.reduce((a, g) => a + g.cents, 0);
  }
  const cs = chipState(), series = all.filter(s => cs.shown(s.e.id) && s.cents > 0).sort((a, b) => b.cents - a.cents);
  const total = series.reduce((a, s) => a + s.cents, 0);
  const sel = state.areaSel;
  let cells = "";
  treemap(series.map(s => s.cents), 0, 0, W, H).forEach((r, i) => {
    const s = series[i], G = 1.5, g2 = 0.75;
    treemap(s.merchants.map(g => g.cents), r.x + G, r.y + G, Math.max(0, r.w - 2 * G), Math.max(0, r.h - 2 * G)).forEach((c, j) => {
      const g = s.merchants[j], id = `${s.e.id}|${g.k}`;
      const w = Math.max(0, c.w - 2 * g2), h = Math.max(0, c.h - 2 * g2), label = w >= 46 && h >= 26, amt = label && h >= 42;
      cells += `<button class="tm-cell${sel && sel !== id ? " dim" : ""}${sel === id ? " sel" : ""}" data-act="area" data-id="${esc(id)}"
          style="left:${(c.x + g2).toFixed(1)}px;top:${(c.y + g2).toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;background:${col(s.e)};opacity:${(1 - Math.min(j, 4) * 0.12).toFixed(2)}"
          aria-label="${esc(g.name)} ${fmt(g.cents)}">${label ? `<span>${esc(g.name)}</span>${amt ? `<small>${fmt(g.cents, true)}</small>` : ""}` : ""}</button>`;
    });
  });
  box.innerHTML = total ? `<div class="tm" style="height:${H}px">${cells}</div>`
    : `<div class="empty" style="padding:28px 20px">No spending in ${MONTHS[m]}.</div>`;

  const readout = $("#readout"), chips = $("#chips"), dl = $("#daylist");
  const [envId, key] = sel ? sel.split("|") : [];
  const pick = sel && series.find(s => s.e.id === envId), g = pick && pick.merchants.find(x => x.k === key);
  if (!g) state.areaSel = null;
  readout.innerHTML = g ? `${esc(g.name)} · <b>${fmt(g.cents)}</b>` : `${MONTHS[m]} · <b>${fmt(total)}</b>`;
  // Like tapping a calendar day: the list shows just what's picked.
  chips.innerHTML = g ? chipsHTML([{ e: pick.e, cents: g.cents }], cs, true) : chipsHTML(all.map(s => ({ e: s.e, cents: s.net })), cs);
  if (dl) {
    const exps = !g ? [] : expensesFor(envId, y, m).filter(x => g.keys.has(merchantOf(x, pick.e))).sort((a, b) => b.ts - a.ts);
    dl.innerHTML = !g ? "" : `<div class="section-title">${dot(pick.e)}${esc(g.name)}</div><div class="group">${exps.map(x => expRow(x, false)).join("")}</div>`;
  }
}
