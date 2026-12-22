// Settings and its sheets (Request With, Plaid Keys). Accounts (with the
// banks) and Merchants open from its first group.
import { CARD_WARN_DEFAULT, bankTrouble, cardWarnPct, showsCents } from "../shared/rules.js";
import { accountsSheet } from "./accounts.js";
import { bank, bankState, plaidMsg } from "./bank.js";
import { plaid, post, save } from "./bridge.js";
import { data } from "./data.js";
import { $, esc, fmt, parseCents } from "./helpers.js";
import { I } from "./icons.js";
import { merchantsSheet } from "./merchants.js";
import { PAY, payCfg, payMark } from "./payments.js";
import { barsSpent, render, state } from "./render.js";
import { openSheet, toast } from "./sheets.js";
import { aboutHTML, mountAbout } from "./update.js";

export function settingsSheet() {
  const nRules = () => Object.keys(bank.rules).length || "";
  const { sheet, close, live } = openSheet(`
      <div class="sheet-head"><span></span><div class="sheet-title">Settings</div><button class="link bold" id="done">Done</button></div>
      <div class="group" style="margin-top:6px">
        <button class="set-row" id="accts"><span>Accounts</span><i class="alert-dot" id="acctdot" aria-label="A bank needs attention" ${bankTrouble(data) ? "" : "hidden"}></i>${I.disc}</button>
        <button class="set-row" id="rules"><span>Merchants</span><span class="val" id="nrules">${nRules()}</span>${I.disc}</button>
      </div>
      <div class="form-title">Envelopes and widgets show</div>
      <div class="seg" style="margin:0"><button data-bars="left" class="${barsSpent() ? "" : "on"}">Money Left</button><button data-bars="spent" class="${barsSpent() ? "on" : ""}">Money Spent</button></div>
      <label class="toggle roomy"><span>Show Cents</span><input type="checkbox" id="cents" ${showsCents(data) ? "checked" : ""}><i></i></label>
      <div class="form-title">Credit cards turn orange at</div>
      <div class="seg" style="margin:0">${CARD_WARN.map(p => `<button data-warn="${p}" class="${cardWarnPct(data) === p ? "on" : ""}">${p ? p + "%" : "Off"}</button>`).join("")}</div>
      <div class="form-title">Calendar dots compare</div>
      <div class="seg" style="margin:0"><button data-cal="month" class="${dayDots() ? "" : "on"}">Across the Month</button><button data-cal="day" class="${dayDots() ? "on" : ""}">Within a Day</button></div>
      <div class="form-title">Bank</div>
      <div class="group">
        <button class="set-row" id="keys"><span>Plaid Keys</span><span class="val" id="keysval">${bankState.configured ? "Saved" : "Not set"}</span>${I.disc}</button>
      </div>
      <div class="form-title">Payment requests</div>
      <div class="group"><button class="set-row" id="pay"><span>Request With</span><span class="val" id="payval">${payName()}</span>${I.disc}</button></div>
      ${aboutHTML()}`);
  const refresh = () => {
    $("#payval", sheet).textContent = payName();
    $("#keysval", sheet).textContent = bankState.configured ? "Saved" : "Not set";
    $("#nrules", sheet).textContent = nRules();
    $("#acctdot", sheet).hidden = !bankTrouble(data);
  };
  live(refresh);
  mountAbout(sheet);
  $("#done", sheet).onclick = close;
  $("#pay", sheet).onclick = () => paymentsSheet();
  $("#keys", sheet).onclick = () => plaidKeysSheet(refresh);
  $("#rules", sheet).onclick = () => merchantsSheet(refresh);
  $("#accts", sheet).onclick = () => accountsSheet();
  sheet.addEventListener("click", e => {
    const w = e.target.closest("[data-warn]"); if (!w) return;
    const p = Number(w.dataset.warn);
    if (p === CARD_WARN_DEFAULT) delete data.settings.cardWarn; else data.settings.cardWarn = p;
    sheet.querySelectorAll("[data-warn]").forEach(x => x.classList.toggle("on", x === w));
    save(); render();
  });
  $("#cents", sheet).onchange = e => {
    if (e.target.checked) delete data.settings.cents; else data.settings.cents = false;
    save(); render();
  };
  sheet.addEventListener("click", e => {
    const c = e.target.closest("[data-cal]"); if (!c) return;
    if (c.dataset.cal === "day") data.settings.calDots = "day"; else delete data.settings.calDots;
    sheet.querySelectorAll("[data-cal]").forEach(x => x.classList.toggle("on", x === c));
    save(); render();
  });
  sheet.addEventListener("click", e => {
    const b = e.target.closest("[data-bars]"); if (!b) return;
    if (b.dataset.bars === "spent") data.settings.bars = "spent"; else delete data.settings.bars;
    sheet.querySelectorAll("[data-bars]").forEach(x => x.classList.toggle("on", x === b));
    save(); render();
  });
}

// Credit card warning levels to pick from (percent of the limit; 0 = never).
const CARD_WARN = [0, 30, 50, 75, 90];
const dayDots = () => data.settings.calDots === "day";
const payName = () => { const c = payCfg(); return c ? c.svc.name : "Off"; };

// Settings → Request With: a name for each app, one of them in use.
function paymentsSheet() {
  const p = data.settings.pay || (data.settings.pay = { use: null, names: {} });
  p.names = p.names || {};
  const { sheet, dismiss, guard } = openSheet(`
      <div class="sheet-head"><span></span><div class="sheet-title">Request With</div><button class="link bold" id="done">Done</button></div>
      <div class="group" style="margin-top:6px">
        ${Object.entries(PAY).map(([k, v]) => `<div class="pay-row" data-use="${k}" role="button">
          <span class="pay-chip" style="background:${v.color}">${payMark(k)}</span><span class="pay-name">${v.name}</span>
          <input data-name="${k}" value="${esc(p.names[k] || "")}" placeholder="${v.hint}" aria-label="${v.name} ${v.hint}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done">
          <i class="tick"></i></div>`).join("")}
        <div class="pay-row" data-use="" role="button"><span class="pay-off">Off</span><i class="tick"></i></div>
      </div>`);
  // The app in use needs a username before the sheet can close.
  const ok = () => !p.use || !!p.names[p.use];
  const ticks = () => {
    sheet.querySelectorAll("[data-use]").forEach(b => { $(".tick", b).innerHTML = (p.use || "") === b.dataset.use ? I.tick : ""; });
    sheet.querySelectorAll("[data-name]").forEach(i => i.classList.toggle("need", i.dataset.name === p.use && !i.value.trim()));
    $("#done", sheet).disabled = !ok();
  };
  ticks();
  guard(ok, () => { const i = $(`[data-name="${p.use}"]`, sheet); if (i) i.focus(); });
  $("#done", sheet).onclick = dismiss;
  sheet.addEventListener("click", e => {
    const b = e.target.closest("[data-use]"); if (!b || e.target.closest("input")) return;
    p.use = b.dataset.use || null;
    ticks(); save(); render();
    const input = p.use && $(`[data-name="${p.use}"]`, sheet);
    if (input && !input.value.trim()) input.focus();
  });
  sheet.addEventListener("input", e => {
    const k = e.target.dataset.name; if (!k) return;
    const v = e.target.value.trim();
    if (v) p.names[k] = v; else delete p.names[k];
    ticks(); save(); render();
  });
  sheet.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.dataset.name) e.target.blur(); });
}

// A payment request for an amount: pick the share (all, half, a third),
// then share the message or copy the link.
export function requestSheet({ cents, title }) {
  const c0 = payCfg(); if (!c0) return;
  const { sheet, close } = openSheet(`
      <div class="sheet-head"><button class="link" id="cancel">Cancel</button><div class="sheet-title">Request</div><span></span></div>
      <div class="pay-mark" style="background:${c0.svc.color}">${payMark(c0.key)}</div>
      <div class="amount" id="ramtshow" style="font-size:40px"></div>
      <div class="after">${c0.svc.name} · ${esc(c0.user)}</div>
      <div class="seg" style="margin:4px 0 0"><button data-part="1" class="on">All</button><button data-part="2">Half</button><button data-part="3">A Third</button></div>
      <div class="form">
        <label><span>Amount</span><input id="ramt" inputmode="decimal" autocomplete="off"></label>
        <label><span>For</span><input id="rnote" value="${esc(title)}" maxlength="60" autocomplete="off" enterkeyhint="done"></label>
      </div>
      <div class="link-preview" id="rlink"></div>
      <button class="add-btn" id="share">Share Request</button>
      <button class="add-btn" id="copy" style="margin-top:10px">Copy Link</button>`);
  const amt = $("#ramt", sheet), note = $("#rnote", sheet);
  const setAmt = c => { amt.value = (c / 100).toFixed(2); };
  const cur = () => parseCents(amt.value) || 0;
  const link = () => c0.svc.link(c0.user, cur(), note.value.trim());
  const message = () => `${note.value.trim() ? note.value.trim() + " · " : ""}${fmt(cur(), false, true)}\n${link()}`;
  const update = () => {
    $("#ramtshow", sheet).textContent = fmt(cur(), false, true);
    $("#rlink", sheet).textContent = link();
    $("#share", sheet).disabled = $("#copy", sheet).disabled = !cur();
  };
  setAmt(cents); update();
  sheet.addEventListener("click", e => {
    const b = e.target.closest("[data-part]"); if (!b) return;
    sheet.querySelectorAll("[data-part]").forEach(x => x.classList.toggle("on", x === b));
    setAmt(Math.round(cents / Number(b.dataset.part))); update();
  });
  amt.addEventListener("input", () => { sheet.querySelectorAll("[data-part]").forEach(x => x.classList.remove("on")); update(); });
  note.addEventListener("input", update);
  $("#cancel", sheet).onclick = close;
  $("#share", sheet).onclick = () => { post({ type: "share", text: message() }); close(); };
  $("#copy", sheet).onclick = () => { post({ type: "copy", text: link() }); close(); toast("Link copied"); };
}

// Plaid client ID and secret (Production), checked with Plaid before saving.
export function plaidKeysSheet(onChange) {
  const was = bankState.configured;
  const { sheet, close } = openSheet(`
      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>
        <div class="sheet-title">Plaid Keys</div><button class="link bold" id="savekeys">Save</button></div>
      <div class="form">
        <label><span>Client ID</span><input id="cid" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${was ? "Saved" : "From Plaid dashboard"}"></label>
        <label><span>Secret</span><input id="sec" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${was ? "Saved" : "Production secret"}"></label>
      </div>
      ${was ? `<button class="danger-btn" id="clearkeys" style="margin-top:16px">Remove Plaid Keys</button>` : ""}`);
  $("#cancel", sheet).onclick = close;
  if (was) $("#clearkeys", sheet).onclick = async () => {
    await plaid("clearKeys", {});
    bankState.configured = false; bank.items = []; save(); close(); render(); toast("Keys removed");
    if (onChange) onChange();
  };
  const saveBtn = $("#savekeys", sheet);
  saveBtn.onclick = async () => {
    const cid = $("#cid", sheet).value.trim(), sec = $("#sec", sheet).value.trim();
    if (!cid && !sec && was) { close(); return; }
    saveBtn.disabled = true; saveBtn.textContent = "Checking…";
    try {
      const r = await plaid("saveKeys", { client_id: cid, secret: sec });
      bankState.configured = true;
      if (r.reset) { bank.items = []; bank.inbox = []; }
      save(); close();
      if (!was) { state.tab = "arch"; state.expView = "inbox"; }
      render(); toast("Plaid keys saved");
      if (onChange) onChange();
    } catch (err) { toast(plaidMsg(err)); saveBtn.disabled = false; saveBtn.textContent = "Save"; }
  };
}
