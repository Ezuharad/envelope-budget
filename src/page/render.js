// App state, drawing the current tab and the tab bar, budget meters.
import { bankTrouble, barFrac, showsSpent } from "../shared/rules.js";
import { bank } from "./bank.js";
import { mountHist } from "./charts.js";
import { data } from "./data.js";
import { envHTML, mountEnv } from "./envelopes.js";
import { expensesHTML } from "./expenses.js";
import { $, nowYM } from "./helpers.js";
import { histHTML } from "./history.js";
import { mountCards } from "./cards.js";
import { I } from "./icons.js";
import { ensureSnapshot } from "./model.js";
import { payCfg } from "./payments.js";

// The gear has a red dot while a bank needs you to sign in again (it's in
// Settings → Accounts → Banks).
const gearBtn = () => `<button class="icon" data-act="settings" aria-label="Settings">${I.gear}${bankTrouble(data) ? `<em class="badge dot" aria-label="A bank needs attention"></em>` : ""}</button>`;
// Large title at the top of each tab, with the Settings gear (and anything
// else given, like Done) on the same line.
export const title = (name, extra = "") => `<div class="title-row"><h1 class="large">${name}</h1><span class="title-acts">${extra}${gearBtn()}</span></div>`;
// only: the History chart filter (ids of envelopes that track pace picked;
// empty or null = all of them); extra: the envelopes that don't track pace
// turned on (null = none). See chipState in charts.js.
/** @type {{ tab: string, edit: boolean, hist: { y: number, m: number }, histView: string, calDay: any, areaSel: any, only: Set<string> | null, extra?: Set<string> | null, histCard?: number, envCard?: number, expView: string | null, archQuery: string, acctView?: string }} */
export const state = { tab: "env", edit: false, hist: nowYM(), histView: "burn", calDay: null, areaSel: null, only: null, extra: null, expView: null, archQuery: "" };
export const view = $("#view");

// Open sheets that show app data refresh themselves after every change.
export const liveSheets = new Set();
export function render() {
  ensureSnapshot();
  const pc = payCfg();
  document.documentElement.style.setProperty("--pay", pc ? pc.svc.color : "var(--blue)");
  liveSheets.forEach(f => f());
  document.body.classList.toggle("edit", state.edit);
  if (state.tab === "env") { view.innerHTML = envHTML(); mountEnv(); }
  else if (state.tab === "arch") view.innerHTML = expensesHTML();
  else {
    // The charts are drawn after the HTML goes in, and drawing them measures
    // the page while it's still short, which scrolled it to the top (after
    // deleting or editing an expense, or a sync). Hold its height meanwhile.
    const y = scrollY, held = view.style.minHeight;
    view.style.minHeight = `${Math.max(view.offsetHeight, y + innerHeight)}px`;
    view.innerHTML = histHTML(); mountCards("hist", "histCard"); mountHist();
    view.style.minHeight = held;
    if (scrollY !== y) scrollTo(0, y);
  }
  renderTabbar();
}
function renderTabbar() {
  const n = bank.inbox.length;
  $("#tabbar").innerHTML =
    `<button data-act="tab" data-id="env" class="${state.tab === "env" ? "on" : ""}">${I.env}<span>Envelopes</span></button>` +
    `<button data-act="tab" data-id="hist" class="${state.tab === "hist" ? "on" : ""}">${I.chart}<span>History</span></button>` +
    `<button data-act="tab" data-id="arch" class="${state.tab === "arch" ? "on" : ""}"><span class="ico">${I.list}${n ? `<em class="badge">${n > 99 ? "99+" : n}</em>` : ""}</span><span>Ledger</span></button>`;
}

// Envelopes (and widgets) show what's left: bars full at the start of the
// month, shrinking as money is spent; overspent envelopes get an empty,
// red-tinted track. Settings can switch bars and amounts to what's spent.
export const barsSpent = () => showsSpent(data);
export function meter(spent, budget, t) {
  const pct = barFrac(spent, budget, barsSpent()) * 100;
  return `<div class="meter${!barsSpent() && spent > budget ? " over" : ""}"><i class="${t}" style="width:${pct}%"></i></div>`;
}
