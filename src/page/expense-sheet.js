// Adding or editing an expense, refund or move.
// One sheet for adding an expense / refund / move from envelope `id`,
// editing an expense `ex`, or editing a move `mv`.
// `preset` fills in a new entry, e.g. a refund for an expense: { kind, cents, title }.
import { carriedIn, commas, isSaving, netMoved, pad, snapshotBudget } from "../shared/rules.js";
import { save } from "./bridge.js";
import { CUR, data } from "./data.js";
import { $, esc, fmt, sum, todayStr, uid } from "./helpers.js";
import { I } from "./icons.js";
import { col, envById, expensesFor } from "./model.js";
import { render } from "./render.js";
import { openSheet, toast } from "./sheets.js";

export function expenseSheet(id, ex, mv, preset) {
  const editing = !!(ex || mv), rec = ex || mv;
  let kind = mv ? "move" : ex && ex.cents < 0 ? "refund" : preset ? preset.kind : "expense";
  let envId = ex ? ex.env : id;                       // expense / refund
  let from = mv ? mv.from : id, to = mv ? mv.to : null;  // move
  const today = todayStr();
  const dstr = ts => { const d = new Date(ts); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const origDate = editing ? dstr(rec.ts) : today;
  let amt = "";
  const amtOf = c => { const a = Math.abs(c); return a % 100 ? (a / 100).toFixed(2) : String(a / 100); };
  if (editing) amt = amtOf(rec.cents); else if (preset) amt = amtOf(preset.cents);
  // Everyday envelopes first, then saving ones.
  const livePick = data.envelopes.filter(e => !e.deleted || e.id === envId || e.id === from || e.id === to)
    .sort((a, b) => Number(isSaving(a)) - Number(isSaving(b)));
  if (!to) to = (livePick.find(e => !e.deleted && e.id !== from) || {}).id || null;
  // What's left in an envelope for the month of the chosen date, not
  // counting the record being edited (for a saving envelope, its balance).
  const leftFor = eid => {
    const env = envById(eid); if (!env) return 0;
    const [Y, M] = ($("#date", sheet)?.value || origDate).split("-").map(Number);
    return snapshotBudget(data, env, Y, M - 1) + carriedIn(data, env, Y, M - 1) + netMoved(data.moves, eid, Y, M - 1, mv && mv.id)
      - sum(expensesFor(eid, Y, M - 1).filter(x => !ex || x.id !== ex.id));
  };
  const opts = sel => livePick.map(e => `<option value="${e.id}"${e.id === sel ? " selected" : ""}>${esc(e.name)}${e.deleted ? " (deleted)" : ""}</option>`).join("");
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "⌫"];
  const okLabel = () => editing ? "Save" : kind === "refund" ? "Add Refund" : kind === "move" ? "Move" : "Add";
  const segs = mv ? [] : editing ? ["expense", "refund"] : ["expense", "refund", "move"];
  const segName = { expense: "Expense", refund: "Refund", move: "Move" };
  const { sheet, close } = openSheet(`
      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>
        <div class="sheet-title">${mv ? "Edit Move" : ex ? "Edit Expense" : esc(envById(id).name)}</div>
        <button class="link bold" id="ok" disabled>${okLabel()}</button></div>
      ${segs.length ? `<div class="seg">${segs.map(k => `<button class="${k === kind ? "on" : ""}" data-seg="${k}">${segName[k]}</button>`).join("")}</div>` : ""}
      <div class="amount zero" id="amt">${CUR}0</div>
      <div class="after" id="after"></div>
      <div class="fields only-move"><label class="pick"><span class="dot" id="fdot"></span><select id="fromsel">${opts(from)}</select></label>
        <span class="arrow">→</span>
        <label class="pick"><span class="dot" id="tdot"></span><select id="tosel">${opts(to)}</select></label></div>
      ${ex ? `<div class="fields only-exp"><label class="pick"><span class="dot" id="pdot"></span>
        <select id="envsel">${opts(envId)}</select><span class="chevdown">${I.disc}</span></label></div>` : ""}
      <div class="fields only-exp"><input id="title" placeholder="Title" maxlength="40" autocomplete="off" enterkeyhint="next" value="${ex ? esc(ex.title || "") : preset ? esc(preset.title || "") : ""}"></div>
      <div class="fields"><input id="note" placeholder="Note (optional)" maxlength="60" autocomplete="off" enterkeyhint="done" value="${editing ? esc(rec.note || "") : ""}">
        <input id="date" type="date" value="${origDate}" max="${today}"></div>
      <div class="keypad">${keys.map(k => `<button data-k="${k}" aria-label="${k === "⌫" ? "Delete" : k}">${k}</button>`).join("")}</div>`);
  const ok = $("#ok", sheet);
  const cents = () => Math.round(parseFloat(amt || "0") * 100);
  const leftSpan = (v, label) => `<span class="${v < 0 ? "neg" : ""}">${label}${fmt(Math.abs(v), false, true)} ${v < 0 ? "over" : "left"}</span>`;
  const update = () => {
    sheet.classList.toggle("mode-move", kind === "move");
    const [ip, dp] = amt.split(".");
    const a = $("#amt", sheet);
    a.textContent = (kind === "refund" ? "+" : "") + CUR + commas(ip ? String(Number(ip)) : "0") + (dp !== undefined ? "." + dp : "");
    a.classList.toggle("zero", !cents());
    const c = cents();
    if (kind === "move") {
      $("#fdot", sheet).style.background = col(envById(from));
      $("#tdot", sheet).style.background = to ? col(envById(to)) : "var(--ter)";
      $("#after", sheet).innerHTML = !to || from === to ? "Pick two different envelopes"
        : leftSpan(leftFor(from) - c, esc(envById(from).name) + " ") + " · " + leftSpan(leftFor(to) + c, esc(envById(to).name) + " ");
      ok.disabled = !c || !to || from === to;
    } else {
      const left0 = leftFor(envId), after = left0 + (kind === "refund" ? c : -c);
      $("#after", sheet).innerHTML = c ? `${leftSpan(after, "")} ${editing ? "with this" : "after this"}` : `${fmt(left0, false, true)} left`;
      if (ex) $("#pdot", sheet).style.background = col(envById(envId));
      ok.disabled = !c;
    }
  };
  sheet.addEventListener("click", e => {
    const k = e.target.closest("[data-k]"), sg = e.target.closest("[data-seg]");
    if (k) {
      const v = k.dataset.k;
      if (v === "⌫") amt = amt.slice(0, -1);
      else if (v === ".") { if (!amt.includes(".")) amt = (amt || "0") + "."; }
      else {
        if (amt.includes(".") && amt.split(".")[1].length >= 2) return;
        if (amt.replace(".", "").length >= 8) return;
        amt = amt === "0" ? v : amt + v;
      }
      update();
    } else if (sg) {
      kind = sg.dataset.seg;
      sheet.querySelectorAll("[data-seg]").forEach(b => b.classList.toggle("on", b === sg));
      ok.textContent = okLabel();
      update();
    }
  });
  if (ex) $("#envsel", sheet).addEventListener("change", e => { envId = e.target.value; update(); });
  $("#fromsel", sheet).addEventListener("change", e => { from = e.target.value; update(); });
  $("#tosel", sheet).addEventListener("change", e => { to = e.target.value; update(); });
  $("#date", sheet).addEventListener("change", update);
  $("#title", sheet).addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); $("#note", sheet).focus(); } });
  $("#note", sheet).addEventListener("keydown", e => { if (e.key === "Enter") e.target.blur(); });
  $("#cancel", sheet).onclick = close;
  update();
  ok.onclick = () => {
    const c = cents(); if (ok.disabled || !c) return;
    const dv = $("#date", sheet).value;
    let ts;
    if (editing) ts = !dv || dv === origDate ? rec.ts : (() => { const [Y, M, D] = dv.split("-").map(Number); return new Date(Y, M - 1, D, 12).getTime(); })();
    else if (!dv || dv === today) ts = Date.now();
    else { const [Y, M, D] = dv.split("-").map(Number); ts = new Date(Y, M - 1, D, 12).getTime(); }
    const note = $("#note", sheet).value.trim();
    if (kind === "move") {
      if (mv) Object.assign(mv, { from, to, cents: c, note, ts });
      else data.moves.push({ id: uid(), from, to, cents: c, note, ts });
      save(); close(); render();
      toast(mv ? "Saved" : `Moved ${fmt(c, false, true)} · ${envById(from).name} → ${envById(to).name}`);
      return;
    }
    const title = $("#title", sheet).value.trim(), signed = kind === "refund" ? -c : c;
    if (ex) Object.assign(ex, { env: envId, cents: signed, title, note, ts });
    else data.expenses.push({ id: uid(), env: envId, cents: signed, title, note, ts });
    save(); close(); render();
    toast(ex ? "Saved" : `${kind === "refund" ? "Refunded" : "Spent"} ${fmt(c, false, true)} · ${title || envById(envId).name}`);
  };
}
