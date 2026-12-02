// Adding or editing an envelope, and deleting one.
import { save } from "./bridge.js";
import { CUR, data } from "./data.js";
import { paced } from "../shared/rules.js";
import { $, esc, parseCents, uid } from "./helpers.js";
import { COLORS, active, envById, nextColor, setCurrentBudget } from "./model.js";
import { render, state } from "./render.js";
import { openSheet } from "./sheets.js";

export function envelopeSheet(id) {
  const env = id ? envById(id) : null;
  let color = env ? env.color : nextColor();
  const { sheet, close } = openSheet(`
      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>
        <div class="sheet-title">${env ? "Edit Envelope" : "New Envelope"}</div>
        <button class="link bold" id="ok" ${env ? "" : "disabled"}>${env ? "Save" : "Create"}</button></div>
      <div class="form">
        <label><span>Name</span><input id="nm" value="${env ? esc(env.name) : ""}" placeholder="Groceries" maxlength="40" autocomplete="off"></label>
        <label><span>Monthly budget</span><input id="bd" inputmode="decimal" value="${env ? (env.budget / 100).toFixed(2) : ""}" placeholder="${CUR}0.00" autocomplete="off"></label>
      </div>
      <label class="toggle"><span>Track Pace</span><input type="checkbox" id="pace" ${!env || paced(env) ? "checked" : ""}><i></i></label>
      <div class="form-title">Color</div>
      <div class="form"><div class="swatches">${COLORS.map(c =>
      `<button class="swatch${c === color ? " on" : ""}" data-color="${c}" style="background:var(--c-${c})" aria-label="${c}"></button>`).join("")}</div></div>`);
  const nm = $("#nm", sheet), bd = $("#bd", sheet), ok = $("#ok", sheet);
  const valid = () => nm.value.trim() && parseCents(bd.value) !== null && parseCents(bd.value) >= 0;
  const check = () => ok.disabled = !valid();
  nm.addEventListener("input", check); bd.addEventListener("input", check);
  sheet.addEventListener("click", e => {
    const sw = e.target.closest("[data-color]"); if (!sw) return;
    color = /** @type {import("../shared/types").Color} */ (sw.dataset.color);
    sheet.querySelectorAll("[data-color]").forEach(b => b.classList.toggle("on", b === sw));
  });
  if (!env) nm.focus();
  $("#cancel", sheet).onclick = close;
  ok.onclick = () => {
    if (!valid()) return;
    const name = nm.value.trim(), budget = parseCents(bd.value), pace = $("#pace", sheet).checked;
    if (env) {
      env.name = name; env.budget = budget; env.color = color;
      if (pace) delete env.pace; else env.pace = false;
      setCurrentBudget(env.id, budget);
    } else {
      /** @type {import("../shared/types").Envelope} */
      const e = { id: uid(), name, budget, color, ...(pace ? {} : { pace: false }) };
      data.envelopes.push(e); setCurrentBudget(e.id, budget);
    }
    save(); close(); render();
  };
}

export function confirmDelete(id) {
  const env = envById(id);
  const has = data.expenses.some(x => x.env === id);
  const { sheet, close } = openSheet(`
      <div class="as-group"><div class="as-msg"><b>Delete “${esc(env.name)}”?</b>${has ? "Its past expenses will stay in History." : "This envelope has no expenses."}</div>
      <button class="as-btn danger" id="yes">Delete Envelope</button></div>
      <button class="as-btn cancel" id="no">Cancel</button>`, "as");
  $("#no", sheet).onclick = close;
  $("#yes", sheet).onclick = () => {
    if (has) env.deleted = true;
    else {
      data.envelopes = data.envelopes.filter(e => e.id !== id);
      for (const k in data.budgets) delete data.budgets[k][id];
    }
    if (!active().length) state.edit = false;
    save(); close(); render();
  };
}
