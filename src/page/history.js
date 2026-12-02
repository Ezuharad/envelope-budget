// History tab (its charts are in charts.js).
import { MONTHS, totalTone } from "../shared/rules.js";
import { $, esc, fmt, nowYM, sum } from "./helpers.js";
import { I } from "./icons.js";
import { budgetFor, envelopesForMonth, expensesFor, savedThrough } from "./model.js";
import { meter, state, title } from "./render.js";

// The second card, swiped to from Spent: what's been left over at the end of
// every finished month, up to the one shown.
function savedCard(y, m) {
  const s = savedThrough(y, m);
  const since = s.first ? `${MONTHS[s.first.m].slice(0, 3)} ${s.first.y}` : "";
  return `<section class="hero">
        <div class="hero-label">Saved</div>
        <div class="hero-amt ${s.cents < 0 ? "neg" : ""}">${fmt(s.cents)}</div>
        <div class="hero-sub">${s.months ? `${s.months} month${s.months === 1 ? "" : "s"} since ${esc(since)}` : "No finished months yet"}</div>
      </section>`;
}

// After History is drawn: keep showing the card that was showing, and follow
// swipes between the cards (the dots show which one it is).
export function mountCards() {
  const box = $("#histCards"); if (!box) return;
  const at = i => box.children[i].offsetLeft - box.children[0].offsetLeft;
  box.scrollLeft = at(state.histCard || 0);
  box.addEventListener("scroll", () => {
    const i = Math.round(box.scrollLeft / Math.max(1, at(1)));
    if (i === (state.histCard || 0)) return;
    state.histCard = i;
    document.querySelectorAll("#histDots button").forEach((b, k) => b.classList.toggle("on", k === i));
  }, { passive: true });
}
export function showCard(i) {
  const box = $("#histCards"); if (!box) return;
  box.scrollTo({ left: box.children[i].offsetLeft - box.children[0].offsetLeft, behavior: "smooth" });
}

export function histHTML() {
  const { y, m } = state.hist;
  const n = nowYM(), atNow = y === n.y && m === n.m;
  const rows = envelopesForMonth(y, m).map(e => {
    const budget = budgetFor(e, y, m), spent = sum(expensesFor(e.id, y, m));
    return { e, budget, spent, left: budget - spent };
  });
  const tb = rows.reduce((a, r) => a + r.budget, 0), ts = rows.reduce((a, r) => a + r.spent, 0);
  const month = `<div class="month">
        <button class="chev" data-act="prev" aria-label="Previous month">${I.left}</button>
        <div>${MONTHS[m]} ${y}</div>
        <button class="chev" data-act="next" aria-label="Next month" ${atNow ? "disabled" : ""}>${I.right}</button>
      </div>`;
  const seg = `<div class="seg hist-seg">
          <button data-act="hview" data-id="burn" class="${state.histView === "burn" ? "on" : ""}" aria-label="Line">${I.hLine}</button>
          <button data-act="hview" data-id="cal" class="${state.histView === "cal" ? "on" : ""}" aria-label="Calendar">${I.hCal}</button>
          <button data-act="hview" data-id="area" class="${state.histView === "area" ? "on" : ""}" aria-label="Breakdown">${I.hArea}</button>
        </div>`;
  return `${title("History")}${month}
      ${rows.length ? `
      <div class="cards" id="histCards">
      <section class="hero">
        <div class="hero-label">Spent</div>
        <div class="hero-amt">${fmt(ts)}</div>
        <div class="hero-sub">of ${fmt(tb)} · ${fmt(Math.abs(tb - ts))} ${tb - ts < 0 ? "over" : "left"}</div>
        ${meter(ts, tb, totalTone(rows, y, m))}
      </section>
      ${savedCard(y, m)}
      </div>
      <div class="dots" id="histDots">${["Spent", "Saved"].map((k, i) =>
        `<button data-act="hcard" data-id="${i}" class="${(state.histCard || 0) === i ? "on" : ""}" aria-label="${k}"></button>`).join("")}</div>
      ${seg}
      <div class="card" style="margin-top:10px">
        <div id="chart"></div>
        ${state.histView !== "burn" ? "" : `<div class="legend" style="--line:var(--label)"><span><i></i>Left overall</span><span><i class="ideal"></i>Even pace</span></div>`}
        <div class="readout" id="readout"></div>
        <div class="chips" id="chips"></div>
      </div>
      <div id="daylist"></div>` : `<div class="empty"><b>Nothing here</b>No envelopes or expenses in ${MONTHS[m]} ${y}.</div>`}`;
}
