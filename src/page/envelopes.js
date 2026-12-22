// Envelopes tab: two cards you swipe between, each with its own list under
// it: everyday envelopes (Left to spend) and saving envelopes (Savings),
// which keep what's left from month to month. Only the list of the card
// showing is visible; both are drawn so swiping doesn't redraw the page.
import { MONTHS, paced, tone, totalTone } from "../shared/rules.js";
import { cardsHTML, mountCards } from "./cards.js";
import { esc, fmt, nowYM, sum } from "./helpers.js";
import { I } from "./icons.js";
import { budgetFor, dot, everyday, expensesFor, savings } from "./model.js";
import { barsSpent, meter, state, title } from "./render.js";

// This month's numbers for some envelopes. For a saving envelope, budget
// includes what it carried in, so left is its balance.
const rowsFor = list => {
  const { y, m } = nowYM();
  return list.map(e => {
    const budget = budgetFor(e, y, m), spent = sum(expensesFor(e.id, y, m));
    return { e, budget, spent, left: budget - spent };
  });
};
// A bar filling up toward a target (savings); empty and tinted red below zero.
const progress = (have, goal) => `<div class="meter${have < 0 ? " over" : ""}"><i style="width:${Math.max(0, Math.min(1, goal > 0 ? have / goal : 0)) * 100}%"></i></div>`;
const rowStart = (e, i) => `
        <div class="row env" data-act="env" data-id="${e.id}" style="animation-delay:-${(i % 3) * 0.08}s">
          <button class="del" data-act="del" data-id="${e.id}" aria-label="Delete ${esc(e.name)}"><span></span></button>
          <div class="main">
            <div class="name">${dot(e)}${esc(e.name)}</div>`;
const rowEnd = `
          <div class="grip">${I.grip}</div>
        </div>`;

export function envHTML() {
  const { y, m } = nowYM();
  const rows = rowsFor(everyday()), saves = rowsFor(savings());
  const nav = title("Envelopes", `<button class="link bold" data-act="edit" id="editBtn" ${state.edit ? "" : 'style="visibility:hidden"'}>Done</button>`);
  if (!rows.length && !saves.length) return nav + `<div class="empty">${I.env}<b>No envelopes yet</b>Create one for each thing you budget for, like groceries or rent.<br><button class="pill" data-act="add">Create Envelope</button></div>`;
  const sp = barsSpent(), card = state.envCard || 0;

  const tb = rows.reduce((a, r) => a + r.budget, 0), ts = rows.reduce((a, r) => a + r.spent, 0), tl = tb - ts;
  // Every amount gets the width of the longest one in its list, so all the
  // bars line up whatever the numbers (digits are all 1ch wide: tabular figures).
  const amtWidth = Math.max(0, ...rows.map(r => fmt(sp ? r.spent : r.left).length));
  const envList = !rows.length ? `<div class="empty"><b>No envelopes yet</b><button class="pill" data-act="add">Create Envelope</button></div>` : `
      <div class="list" id="envList" style="--amt:${amtWidth}ch">${rows.map(({ e, budget, spent, left }, i) => `${rowStart(e, i)}
            ${meter(spent, budget, tone(left, budget, y, m, paced(e)))}
            <div class="meta">${sp ? `${fmt(Math.abs(left))} ${left < 0 ? "over" : "left"} of ${fmt(budget)}` : `${fmt(spent)} spent of ${fmt(budget)}`}</div>
          </div>
          <div class="amt ${tone(left, budget, y, m, paced(e))}">${sp ? fmt(spent) : fmt(left)}<small>${sp ? "spent" : left < 0 ? "over" : "left"}</small></div>${rowEnd}`).join("")}
      </div>
      <button class="add-btn" data-act="add">New Envelope</button>`;

  // Savings: each one's balance; a bar toward its target, if it has one.
  const saved = saves.reduce((a, r) => a + r.left, 0), monthly = saves.reduce((a, r) => a + r.e.budget, 0);
  const goals = saves.filter(r => r.e.goal), goalSum = goals.reduce((a, r) => a + r.e.goal, 0);
  const goalHave = goals.reduce((a, r) => a + Math.min(r.e.goal, Math.max(0, r.left)), 0);
  const saveWidth = Math.max(0, ...saves.map(r => fmt(r.left).length));
  const saveList = !saves.length ? `<div class="empty">${I.env}<b>No savings yet</b><button class="pill" data-act="add" data-id="save">Create Saving Envelope</button></div>` : `
      <div class="list" id="saveList" style="--amt:${saveWidth}ch">${saves.map(({ e, left }, i) => `${rowStart(e, i)}
            ${e.goal ? progress(left, e.goal) : `<div class="meter" style="visibility:hidden"></div>`}
            <div class="meta">${e.goal ? `${fmt(left)} of ${fmt(e.goal)}` : `${fmt(e.budget)} a month`}</div>
          </div>
          <div class="amt ${left < 0 ? "red" : ""}">${fmt(left)}<small>${left < 0 ? "short" : "saved"}</small></div>${rowEnd}`).join("")}
      </div>
      <button class="add-btn" data-act="add" data-id="save">New Saving Envelope</button>`;

  return nav + cardsHTML("env", "envCard", "ecard", [`<section class="hero">
        <div class="hero-label">${sp ? "Spent" : "Left to spend"}</div>
        <div class="hero-amt ${tl < 0 ? "neg" : ""}">${fmt(sp ? ts : tl)}</div>
        <div class="hero-sub">of ${fmt(tb)} · ${MONTHS[m]}</div>
        ${meter(ts, tb, totalTone(rows))}
      </section>`, `<section class="hero">
        <div class="hero-label">Savings</div>
        <div class="hero-amt ${saved < 0 ? "neg" : ""}">${fmt(saved)}</div>
        <div class="hero-sub">${fmt(monthly)} a month${goalSum ? ` · ${fmt(goalSum)} in targets` : ""}</div>
        ${goalSum ? progress(goalHave, goalSum) : ""}
      </section>`], ["Envelopes", "Savings"]) + `
      <div class="env-page" ${card === 0 ? "" : "hidden"}>${envList}</div>
      <div class="env-page" ${card === 1 ? "" : "hidden"}>${saveList}</div>
`;
}

// After the tab is drawn: swiping the cards shows the matching list.
export function mountEnv() {
  mountCards("env", "envCard", i => document.querySelectorAll(".env-page").forEach((p, k) => { /** @type {HTMLElement} */ (p).hidden = k !== i; }));
}
