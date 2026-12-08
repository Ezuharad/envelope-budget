// Envelopes tab.
import { MONTHS, paced, tone, totalTone } from "../shared/rules.js";
import { esc, fmt, nowYM, sum } from "./helpers.js";
import { I } from "./icons.js";
import { active, budgetFor, dot, expensesFor } from "./model.js";
import { barsSpent, meter, state, title } from "./render.js";

export function envHTML() {
  const { y, m } = nowYM();
  const rows = active().map(e => {
    const budget = budgetFor(e, y, m), spent = sum(expensesFor(e.id, y, m));
    return { e, budget, spent, left: budget - spent };
  });
  const tb = rows.reduce((a, r) => a + r.budget, 0), ts = rows.reduce((a, r) => a + r.spent, 0), tl = tb - ts;
  const nav = title("Envelopes", `<button class="link bold" data-act="edit" id="editBtn" ${state.edit ? "" : 'style="visibility:hidden"'}>Done</button>`);
  if (!rows.length) return nav + `<div class="empty">${I.env}<b>No envelopes yet</b>Create one for each thing you budget for, like groceries or rent.<br><button class="pill" data-act="add">Create Envelope</button></div>`;
  const sp = barsSpent();
  // Every amount gets the width of the longest one, so all the bars line up
  // whatever the numbers (digits are all 1ch wide: tabular figures).
  const amtWidth = Math.max(...rows.map(r => fmt(sp ? r.spent : r.left).length));
  return nav + `
      <section class="hero">
        <div class="hero-label">${sp ? "Spent" : "Left to spend"}</div>
        <div class="hero-amt ${tl < 0 ? "neg" : ""}">${fmt(sp ? ts : tl)}</div>
        <div class="hero-sub">of ${fmt(tb)} · ${MONTHS[m]}</div>
        ${meter(ts, tb, totalTone(rows))}
      </section>
      <div class="list" id="envList" style="--amt:${amtWidth}ch">${rows.map(({ e, budget, spent, left }, i) => `
        <div class="row env" data-act="env" data-id="${e.id}" style="animation-delay:-${(i % 3) * 0.08}s">
          <button class="del" data-act="del" data-id="${e.id}" aria-label="Delete ${esc(e.name)}"><span></span></button>
          <div class="main">
            <div class="name">${dot(e)}${esc(e.name)}</div>
            ${meter(spent, budget, tone(left, budget, y, m, paced(e)))}
            <div class="meta">${sp ? `${fmt(Math.abs(left))} ${left < 0 ? "over" : "left"} of ${fmt(budget)}` : `${fmt(spent)} spent of ${fmt(budget)}`}</div>
          </div>
          <div class="amt ${tone(left, budget, y, m, paced(e))}">${sp ? fmt(spent) : fmt(left)}<small>${sp ? "spent" : left < 0 ? "over" : "left"}</small></div>
          <div class="grip">${I.grip}</div>
        </div>`).join("")}
      </div>
      <button class="add-btn" data-act="add">New Envelope</button>
`;
}
