// Home Screen: small / medium / large. Lock Screen: inline / circular /
// rectangular. Long-press the widget → Edit Widget → Parameter: type an
// envelope's name to show just that envelope; leave it empty for all of them.
import { MONTHS, barFrac, cardAlert, envMoney, isSaving, money, paced, showsCents, showsSpent, bankTrouble, tone, totalTone } from "../shared/rules.js";
import { CURRENCY } from "./config.js";

const PALETTE = {
  blue: ["#007AFF", "#0A84FF"], green: ["#34C759", "#30D158"], orange: ["#FF9500", "#FF9F0A"],
  purple: ["#AF52DE", "#BF5AF2"], pink: ["#FF2D55", "#FF375F"], teal: ["#30B0C7", "#40CBE0"],
  yellow: ["#FFCC00", "#FFD60A"], indigo: ["#5856D6", "#5E5CE6"], brown: ["#A2845E", "#AC8E68"],
  mint: ["#00C7BE", "#63E6E2"], red: ["#FF3B30", "#FF453A"], gray: ["#8E8E93", "#98989D"],
};
const dyn = (l, d) => Color.dynamic(new Color(l), new Color(d));
const WC = {
  bg: dyn("#FFFFFF", "#1C1C1E"), label: dyn("#000000", "#FFFFFF"), sec: dyn("#8A8A8E", "#98989F"),
  fill: dyn("#E5E5EA", "#3A3A3C"), green: dyn("#34C759", "#30D158"), orange: dyn("#FF9500", "#FF9F0A"),
  red: dyn("#FF3B30", "#FF453A"),
};
// Money, colours and budgets follow the app's rules (shared.js).
const wFmt = (c, whole) => money(c, whole || !wCents, CURRENCY);
const wTone = (left, budget, tracksPace = true) => WC[tone(left, budget, undefined, undefined, tracksPace)];
const wEnvColor = e => { const p = PALETTE[e.color] || PALETTE.gray; return dyn(p[0], p[1]); };

// This month's numbers, using the same rules as the app.
/** @param {import("../shared/types").Data} d */
function monthSummary(d) {
  const now = new Date(), y = now.getFullYear(), m = now.getMonth();
  const mine = (d.expenses || []).filter(x => { const t = new Date(x.ts); return t.getFullYear() === y && t.getMonth() === m; });
  // Saving envelopes (left = their balance) aren't in the totals or the
  // list; a widget can show one by its name (Parameter).
  const all = (d.envelopes || []).filter(e => !e.deleted).map(e => {
    const budget = envMoney(d, e, y, m);
    const exps = mine.filter(x => x.env === e.id).sort((a, b) => b.ts - a.ts);
    const spent = exps.reduce((t, x) => t + x.cents, 0);
    return { e, budget, spent, left: budget - spent, exps };
  });
  const rows = all.filter(r => !isSaving(r.e)), saves = all.filter(r => isSaving(r.e));
  const budget = rows.reduce((a, r) => a + r.budget, 0), spent = rows.reduce((a, r) => a + r.spent, 0);
  const daysLeft = new Date(y, m + 1, 0).getDate() - now.getDate() + 1;
  const bank = d.bank || /** @type {Partial<import("../shared/types").Bank>} */ ({});
  return {
    rows, saves, budget, spent, left: budget - spent, month: MONTHS[m],
    days: daysLeft === 1 ? "Last day" : `${daysLeft} days left`,
    toSort: (bank.inbox || []).length,
    // A bank that needs signing in again.
    signIn: bankTrouble(d),
    // A credit card at or past its warning level (Settings).
    card: cardAlert(d),
  };
}

function wText(parent, str, size, color, weight = "regular") {
  const t = parent.addText(str);
  t.font = weight === "bold" ? Font.boldRoundedSystemFont(size)
    : weight === "semibold" ? Font.semiboldSystemFont(size) : Font.systemFont(size);
  t.textColor = color; t.lineLimit = 1; t.minimumScaleFactor = 0.5;
  return t;
}
function wMeter(parent, width, frac, color, over) {
  const track = parent.addStack();
  track.size = new Size(width, 6); track.cornerRadius = 3;
  track.backgroundColor = over ? new Color("#FF3B30", 0.28) : WC.fill;
  const f = Math.max(0, Math.min(1, frac));
  const barW = f > 0 ? Math.min(width, Math.max(6, Math.round(width * f))) : 0;
  if (barW) {
    const bar = track.addStack();
    bar.size = new Size(barW, 6); bar.cornerRadius = 3; bar.backgroundColor = color;
  }
  // The rest of the track, as a fixed gap: a stretchy spacer has a minimum
  // width on iOS, which squeezed a full bar short of the end.
  if (width - barW > 0) track.addSpacer(width - barW);
}
// How full a bar is: the share of the budget still left (bars start full and
// shrink), or spent if Settings says so. Same as the app's meter().
let wSpentBars = false, wCents = true;   // Settings, set by buildWidget
const wFrac = (spent, budget) => barFrac(spent, budget, wSpentBars);

// Red count of charges waiting in the Inbox, like an app badge. Only its
// height is fixed: it's as wide as the number plus equal padding on both
// sides, so the number is centred. (Stretchy spacers around it, each with a
// minimum width on iOS, squeezed it out of a fixed-width dot.)
// wBadgeW is its width, estimated on the wide side, for laying out the row.
const wBadgeLabel = n => n > 99 ? "99+" : String(n);
const wBadgePad = n => n < 10 ? 5 : 6;
const wBadgeW = n => Math.max(17, Math.ceil(wTextW(wBadgeLabel(n), 11, "semibold")) + 2 * wBadgePad(n));
function wBadge(parent, n) {
  const b = parent.addStack();
  b.size = new Size(0, 17); b.cornerRadius = 8.5; b.backgroundColor = new Color("#FF3B30");
  b.centerAlignContent(); b.setPadding(0, wBadgePad(n), 0, wBadgePad(n));
  const t = b.addText(wBadgeLabel(n));
  t.font = Font.semiboldSystemFont(11); t.textColor = Color.white(); t.lineLimit = 1;
}
// Rough width of text in points (SF Pro): narrow spaces and punctuation,
// wide capitals; bold is a little wider. Errs on the wide side.
function wTextW(str, size, weight = "regular") {
  let em = 0;
  for (const c of str) em += c === " " ? 0.28 : /[.,:']/.test(c) ? 0.3 : c === "-" ? 0.42 : /[A-Z]/.test(c) ? 0.7 : /[0-9$]/.test(c) ? 0.64 : c === "…" ? 1 : 0.57;
  return em * size * (weight === "bold" ? 1.08 : weight === "semibold" ? 1.04 : 1) + 2;
}
// Text that must fit `room` points: the largest size up to `size` that fits,
// never below `min` (then it's shortened with "…"). iOS can shrink text by
// itself, but in a fixed-width row it may instead centre it and cut off both
// ends, so it's sized here.
const wFitSize = (str, room, size, weight) => Math.min(size, Math.floor((room - 2) / (wTextW(str, 1, weight) - 2) * 2) / 2);
function wFit(parent, str, room, size, min, color, weight) {
  const sz = Math.max(min, wFitSize(str, room, size, weight));
  while (str.length > 1 && wTextW(str, sz, weight) > room) str = str.slice(0, -2).trimEnd() + "…";
  return wText(parent, str, sz, color, weight);
}

// Alerts at the end of the caption row: a bank needs signing in again (a
// broken Wi-Fi symbol), a credit card is at its warning level (a card), and
// the Inbox count.
const W_ALERTS = [["signIn", "wifi.slash", "⚠︎"], ["card", "creditcard.fill", "▭"]];
const wAlertsW = s => W_ALERTS.filter(([k]) => s[k]).length * 18 + (s.toSort ? wBadgeW(s.toSort) + 4 : 0);
function wAlerts(row, s) {
  const icons = W_ALERTS.filter(([k]) => s[k]);
  icons.forEach(([, sym, fallback], i) => {
    try {
      const img = row.addImage(SFSymbol.named(sym).image);
      img.imageSize = new Size(14, 14); img.tintColor = WC.orange;
    } catch (e) { wText(row, fallback, 12, WC.orange, "semibold"); }
    if (i < icons.length - 1 || s.toSort) row.addSpacer(4);
  });
  if (s.toSort) wBadge(row, s.toSort);
}
// Caption row: the caption, then the alerts. When they crowd a narrow
// widget, "Left to spend" becomes "Left" rather than tiny text.
function wCaption(parent, caption, width, s, short) {
  const row = parent.addStack(); row.centerAlignContent(); row.size = new Size(width, 0);
  const room = width - wAlertsW(s) - 4;
  let text = caption.toUpperCase();
  if (short && wFitSize(text, room, 11, "semibold") < 9.5) text = short.toUpperCase();
  wFit(row, text, room, 11, 9.5, WC.sec, "semibold");
  row.addSpacer();
  wAlerts(row, s);
}

// "Left to spend" block (or one envelope's version of it).
/**
 * @param {WidgetStack | ListWidget} parent
 * @param {{ caption: string, short?: string, left: number, budget: number, spent: number, t: "red" | "orange" | "green", sub?: string | null,
 *   width: number, big: number, s: ReturnType<typeof monthSummary>, saving?: boolean, goal?: number }} o
 */
function wHeader(parent, { caption, short, left, budget, spent, t, sub, width, big, s, saving, goal }) {
  wCaption(parent, caption, width, s, short);
  parent.addSpacer(1);
  // In "spent" mode the big number is what's been spent (red once over
  // budget); a saving envelope always shows its balance.
  wFit(parent, wFmt(wSpentBars && !saving ? spent : left), width - 4, big, Math.round(big * 0.6), left < 0 ? WC.red : WC.label, "bold");
  if (sub) wText(parent, sub, 12, WC.sec);
  parent.addSpacer(6);
  if (!saving) wMeter(parent, width, wFrac(spent, budget), WC[t], spent > budget);
  else if (goal) wMeter(parent, width, left / goal, left < 0 ? WC.red : WC.green, left < 0);
  else parent.addSpacer(6);
}

// Rough width of an amount in points, so names can be given whatever is left
// and get truncated instead of pushing the amount off the widget.
const wAmtW = (str, size) => Math.ceil(str.length * size * 0.62) + 2;

// One envelope: colored dot, name, amount left, and optionally a meter.
function wEnvRow(parent, r, width, withMeter, whole) {
  const col = parent.addStack(); col.layoutVertically();
  const line = col.addStack(); line.centerAlignContent(); line.size = new Size(width, 0);
  const amt = wFmt(wSpentBars ? r.spent : r.left, whole);
  wText(line, "●", 10, wEnvColor(r.e)); line.addSpacer(5);
  const nm = line.addStack(); nm.size = new Size(Math.max(30, width - 15 - 6 - wAmtW(amt, 13)), 0);
  wText(nm, r.e.name, 13, WC.label, "semibold"); nm.addSpacer();
  line.addSpacer(); line.addSpacer(6);
  const color = wTone(r.left, r.budget, paced(r.e));
  wText(line, amt, 13, color, "semibold");
  if (withMeter) { col.addSpacer(3); wMeter(col, width, wFrac(r.spent, r.budget), color, r.spent > r.budget); }
}

function wExpRow(parent, x, width) {
  const line = parent.addStack(); line.centerAlignContent(); line.size = new Size(width, 0);
  const t = new Date(x.ts), amt = x.cents < 0 ? "+" + wFmt(-x.cents) : wFmt(x.cents);
  const date = `${MONTHS[t.getMonth()].slice(0, 3)} ${t.getDate()}`;
  const dateW = wAmtW(date, 11);
  const nm = line.addStack(); nm.size = new Size(Math.max(30, width - 6 - 4 - dateW - wAmtW(amt, 12)), 0);
  wText(nm, x.title || (x.cents < 0 ? "Refund" : "Expense"), 12, WC.label); nm.addSpacer();
  line.addSpacer(4);
  wText(line, date, 11, WC.sec);
  line.addSpacer(); line.addSpacer(6);
  wText(line, amt, 12, x.cents < 0 ? WC.green : WC.label, "semibold");
}

// Home Screen widget sizes in points, by the screen's long side (from
// Apple's guidelines). Unknown screens are scaled from the 390-pt-wide size.
function widgetBox(family) {
  const TABLE = {
    932: [170, 364, 382], 926: [170, 364, 382], 896: [169, 360, 379], 852: [158, 338, 354],
    844: [158, 338, 354], 812: [155, 329, 345], 736: [159, 348, 357], 667: [148, 321, 324], 568: [141, 292, 311],
  };
  let sw = 390, sh = 844;
  try { const z = Device.screenSize(); sw = Math.min(z.width, z.height); sh = Math.max(z.width, z.height); } catch (e) {}
  const [small, medW, largeH] = TABLE[Math.round(sh)] || [158, 338, 354].map(v => Math.floor(v * sw / 390));
  return family === "small" ? { w: small, h: small } : family === "medium" ? { w: medW, h: small } : { w: medW, h: largeH };
}

/** @param {import("../shared/types").Data} d @param {string} family @param {string} [param] */
export function buildWidget(d, family, param) {
  const w = new ListWidget();
  w.url = URLScheme.forRunningScript();
  w.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
  const s = monthSummary(d);
  wSpentBars = showsSpent(d);
  wCents = showsCents(d);
  const want = (param || "").trim().toLowerCase();
  const one = want ? [...s.rows, ...s.saves].find(r => r.e.name.toLowerCase() === want) : null;
  // A saving envelope shows its balance (whatever the bars show), with a
  // bar toward its target if it has one.
  const saving = !!one && isSaving(one.e), goal = saving ? one.e.goal || 0 : 0;
  const t = one ? tone(one.left, one.budget, undefined, undefined, paced(one.e)) : totalTone(s.rows);
  const subject = saving
    ? { caption: one.e.name, left: one.left, budget: one.budget, spent: one.spent, t, saving, goal }
    : one
    ? { caption: one.e.name, left: one.left, budget: one.budget, spent: one.spent, t }
    : wSpentBars ? { caption: "Spent", short: "Spent", left: s.left, budget: s.budget, spent: s.spent, t }
    : { caption: "Left to spend", short: "Left", left: s.left, budget: s.budget, spent: s.spent, t };

  // ---- Lock Screen
  if (family === "accessoryInline") {
    w.addText(saving ? `${wFmt(one.left, true)} ${one.left < 0 ? "short" : "saved"} · ${one.e.name}` : wSpentBars ? `${wFmt(subject.spent, true)} spent${one ? " · " + one.e.name : ""}`
      : `${wFmt(subject.left, true)} ${subject.left < 0 ? "over" : "left"}${one ? " · " + one.e.name : ""}`);
    return w;
  }
  if (family === "accessoryCircular") {
    w.addAccessoryWidgetBackground = true;
    const t1 = w.addText(saving ? (one.left < 0 ? "SHORT" : "SAVED") : wSpentBars ? "SPENT" : subject.left < 0 ? "OVER" : "LEFT"); t1.font = Font.semiboldSystemFont(9); t1.centerAlignText();
    const t2 = w.addText(wFmt(wSpentBars && !saving ? subject.spent : Math.abs(subject.left), true)); t2.font = Font.boldRoundedSystemFont(14);
    t2.minimumScaleFactor = 0.4; t2.lineLimit = 1; t2.centerAlignText();
    return w;
  }
  if (family === "accessoryRectangular") {
    const t1 = w.addText(one ? one.e.name : wSpentBars ? "Spent" : "Left to spend"); t1.font = Font.semiboldSystemFont(12); t1.lineLimit = 1;
    const t2 = w.addText(wFmt(wSpentBars && !saving ? subject.spent : subject.left)); t2.font = Font.boldRoundedSystemFont(20); t2.minimumScaleFactor = 0.5; t2.lineLimit = 1;
    const t3 = w.addText(s.days); t3.font = Font.systemFont(11); t3.lineLimit = 1;
    return w;
  }

  // ---- Home Screen
  w.backgroundColor = WC.bg;
  w.setPadding(14, 15, 14, 15);
  // Usable width / height inside the padding, with a little slack so nothing
  // touches the edge.
  const box = widgetBox(family), IW = box.w - 30 - 4, IH = box.h - 28;
  if (!s.rows.length && !one) {
    wText(w, "No envelopes yet", 15, WC.label, "semibold");
    wText(w, "Tap to create one.", 12, WC.sec);
    return w;
  }
  if (want && !one) {
    wText(w, `No envelope named “${param.trim()}”`, 13, WC.label, "semibold").lineLimit = 3;
    w.addSpacer(2);
    wText(w, "Check the widget's Parameter (long-press → Edit Widget).", 12, WC.sec).lineLimit = 3;
    return w;
  }

  if (family === "medium") {
    const row = w.addStack(); row.layoutHorizontally();
    const LW = Math.floor((IW - 14) * 0.4), RW = IW - 14 - LW;
    const left = row.addStack(); left.layoutVertically(); left.size = new Size(LW, 0);
    wHeader(left, { ...subject, sub: null, width: LW, big: 24, s });
    left.addSpacer();
    wText(left, s.days, 11, WC.sec);
    row.addSpacer(14);
    const right = row.addStack(); right.layoutVertically(); right.spacing = 8; right.size = new Size(RW, 0);
    if (one) one.exps.slice(0, 5).forEach(x => wExpRow(right, x, RW));
    else s.rows.slice(0, 3).forEach(r => wEnvRow(right, r, RW, true));
    if (one && !one.exps.length) wText(right, "No expenses this month.", 12, WC.sec);
    right.addSpacer();
    return w;
  }

  if (family === "large") {
    wHeader(w, { ...subject, sub: s.days, width: IW, big: 32, s });
    w.addSpacer(14);
    const list = w.addStack(); list.layoutVertically(); list.spacing = one ? 7 : 9;
    // The header takes ~96 pt; each envelope row ~35 pt, each expense row ~22 pt.
    const room = IH - 96;
    if (one) {
      one.exps.slice(0, Math.max(1, Math.floor(room / 22))).forEach(x => wExpRow(list, x, IW));
      if (!one.exps.length) wText(list, "No expenses this month.", 12, WC.sec);
    } else s.rows.slice(0, Math.max(1, Math.floor(room / 35))).forEach(r => wEnvRow(list, r, IW, true));
    w.addSpacer();
    return w;
  }

  // small
  wHeader(w, { ...subject, sub: s.days, width: IW, big: 26, s });
  w.addSpacer();
  if (one) {
    wText(w, saving ? (goal ? `of ${wFmt(goal)}` : `${wFmt(one.e.budget)} a month`) : `Spent ${wFmt(one.spent)}`, 12, WC.sec);
    if (one.exps[0]) wText(w, `Last: ${one.exps[0].title || "Expense"} · ${wFmt(one.exps[0].cents)}`, 12, WC.sec);
  } else {
    const list = w.addStack(); list.layoutVertically(); list.spacing = 3;
    s.rows.slice(0, 2).forEach(r => wEnvRow(list, r, IW, false, true));
  }
  return w;
}
