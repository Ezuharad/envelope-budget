// Adding or editing an envelope, and deleting one.
import { save } from "./bridge.js";
import { CUR, data } from "./data.js";
import { isSaving, keyOf, paced } from "../shared/rules.js";
import { $, esc, fmt, nowYM, parseCents, sum, uid } from "./helpers.js";
import { COLORS, active, budgetFor, envById, expensesFor, nextColor, setCurrentBudget } from "./model.js";
import { render, state } from "./render.js";
import { openSheet } from "./sheets.js";

// saving: a new envelope from the Savings card is a saving one (it keeps
// what's left from month to month); an existing one keeps its kind.
export function envelopeSheet(id, saving = false) {
  const env = id ? envById(id) : null;
  if (env) saving = isSaving(env);
  let color = env ? env.color : nextColor();
  const kind = saving ? "Saving Envelope" : "Envelope";
  const { sheet, close } = openSheet(`
      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>
        <div class="sheet-title">${env ? "Edit" : "New"} ${kind}</div>
        <button class="link bold" id="ok" ${env ? "" : "disabled"}>${env ? "Save" : "Create"}</button></div>
      <div class="form">
        <label><span>Name</span><input id="nm" value="${env ? esc(env.name) : ""}" placeholder="Groceries" maxlength="40" autocomplete="off"></label>
        <label><span>${saving ? "Each month" : "Monthly budget"}</span><input id="bd" inputmode="decimal" value="${env ? (env.budget / 100).toFixed(2) : ""}" placeholder="${CUR}0.00" autocomplete="off"></label>
        ${saving ? `<label><span>Target</span><input id="goal" inputmode="decimal" value="${env && env.goal ? (env.goal / 100).toFixed(2) : ""}" placeholder="Optional" autocomplete="off"></label>` : ""}
      </div>
      ${saving ? "" : `<label class="toggle"><span>Track Pace</span><input type="checkbox" id="pace" ${!env || paced(env) ? "checked" : ""}><i></i></label>`}
      <div class="form-title">Color</div>
      <div class="form"><div class="swatches">${COLORS.map(c =>
      `<button class="swatch${c === color ? " on" : ""}" data-color="${c}" style="background:var(--c-${c})" aria-label="${c}"></button>`).join("")}</div></div>`);
  const nm = $("#nm", sheet), bd = $("#bd", sheet), ok = $("#ok", sheet);
  const goalIn = $("#goal", sheet);
  // The target is optional: empty, or an amount above zero.
  const goalOk = () => !goalIn || !goalIn.value.trim() || parseCents(goalIn.value) > 0;
  const valid = () => nm.value.trim() && parseCents(bd.value) !== null && parseCents(bd.value) >= 0 && goalOk();
  const check = () => ok.disabled = !valid();
  nm.addEventListener("input", check); bd.addEventListener("input", check);
  if (goalIn) goalIn.addEventListener("input", check);
  sheet.addEventListener("click", e => {
    const sw = e.target.closest("[data-color]"); if (!sw) return;
    color = /** @type {import("../shared/types").Color} */ (sw.dataset.color);
    sheet.querySelectorAll("[data-color]").forEach(b => b.classList.toggle("on", b === sw));
  });
  if (!env) nm.focus();
  $("#cancel", sheet).onclick = close;
  ok.onclick = () => {
    if (!valid()) return;
    const name = nm.value.trim(), budget = parseCents(bd.value), pace = saving || $("#pace", sheet).checked;
    const goal = goalIn && goalIn.value.trim() ? parseCents(goalIn.value) : 0;
    /** @type {import("../shared/types").Envelope} */
    const e = env || { id: uid(), name, budget, color };
    e.name = name; e.budget = budget; e.color = color;
    if (pace) delete e.pace; else e.pace = false;
    if (saving) {
      if (!e.keep) { const { y, m } = nowYM(); e.keep = keyOf(y, m); }
      if (goal) e.goal = goal; else delete e.goal;
    }
    if (!env) data.envelopes.push(e);
    setCurrentBudget(e.id, budget);
    save(); close(); render();
  };
}

export function confirmDelete(id) {
  const env = envById(id);
  const has = data.expenses.some(x => x.env === id);
  // A saving envelope stays in History even without expenses: the money
  // put into it each month is part of those months. Its balance goes with it.
  const saving = isSaving(env), { y, m } = nowYM();
  const bal = saving ? budgetFor(env, y, m) - sum(expensesFor(id, y, m)) : 0;
  const msg = saving ? `${bal > 0 ? `Its ${fmt(bal, false, true)} will be gone. ` : ""}It will stay in History.`
    : has ? "Its past expenses will stay in History." : "This envelope has no expenses.";
  const { sheet, close } = openSheet(`
      <div class="as-group"><div class="as-msg"><b>Delete “${esc(env.name)}”?</b>${msg}</div>
      <button class="as-btn danger" id="yes">Delete Envelope</button></div>
      <button class="as-btn cancel" id="no">Cancel</button>`, "as");
  $("#no", sheet).onclick = close;
  $("#yes", sheet).onclick = () => {
    if (has || saving) env.deleted = true;
    else {
      data.envelopes = data.envelopes.filter(e => e.id !== id);
      for (const k in data.budgets) delete data.budgets[k][id];
    }
    if (!active().length) state.edit = false;
    save(); close(); render();
  };
}
