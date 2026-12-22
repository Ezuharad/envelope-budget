// History tab (its charts are in charts.js).
import { MONTHS, isSaving, totalTone } from "../shared/rules.js";
import { cardsHTML } from "./cards.js";
import { esc, fmt, nowYM, sum } from "./helpers.js";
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

export function histHTML() {
  const { y, m } = state.hist;
  const n = nowYM(), atNow = y === n.y && m === n.m;
  const rows = envelopesForMonth(y, m).map(e => {
    const budget = budgetFor(e, y, m), spent = sum(expensesFor(e.id, y, m));
    return { e, budget, spent, left: budget - spent };
  });
  // The Spent card covers everyday envelopes, like the Envelopes tab.
  const daily = rows.filter(r => !isSaving(r.e));
  const tb = daily.reduce((a, r) => a + r.budget, 0), ts = daily.reduce((a, r) => a + r.spent, 0);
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
      ${cardsHTML("hist", "histCard", "hcard", [`<section class="hero">
        <div class="hero-label">Spent</div>
        <div class="hero-amt">${fmt(ts)}</div>
        <div class="hero-sub">of ${fmt(tb)} · ${fmt(Math.abs(tb - ts))} ${tb - ts < 0 ? "over" : "left"}</div>
        ${meter(ts, tb, totalTone(daily, y, m))}
      </section>`, savedCard(y, m)], ["Spent", "Saved"])}
      ${seg}
      <div class="card" style="margin-top:10px">
        <div id="chart"></div>
        ${state.histView !== "burn" ? "" : `<div class="legend" style="--line:var(--label)"><span><i></i>Left overall</span><span><i class="ideal"></i>Even pace</span></div>`}
        <div class="readout" id="readout"></div>
        <div class="chips" id="chips"></div>
      </div>
      <div id="daylist"></div>` : `<div class="empty"><b>Nothing here</b>No envelopes or expenses in ${MONTHS[m]} ${y}.</div>`}`;
}
