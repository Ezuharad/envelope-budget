// Subscriptions (Settings → Merchants → Subscriptions): charges that repeat.
// A subscription is a series of charges, not a merchant: one merchant can
// have several (two plans at different prices) next to one-off purchases.
//
// Found by itself: imported charges from one merchant at about the same
// price (samePrice), the latest of them at a steady gap, enough of them in a
// row (RULES). Charges before the steady run are one-offs and left out.
// Added by hand (bank.subs.added: { id, key, name, cents, every }): a charge
// picked in the Ledger and how often; every charge from that merchant at
// about that price counts (imported or not). Dismissed (bank.subs.dismissed:
// { key, cents }): swiped away, never found again. Both match a merchant's
// price group if any of its charges is about their price.
// No DOM, no Scriptable APIs (unit-tested in test/subs.test.js).

const DAY = 864e5;
/** @typedef {"week" | "month" | "year"} Every */
/** @typedef {{ id: string, title?: string, cents: number, ts: number, env?: string, plaidId?: string }} Charge */
// Days in each period (for the monthly total and when one has stopped).
export const PERIOD = { week: 7, month: 30.44, year: 365.25 };
// A run counts when every gap in it is in range and it has n charges.
const RULES = [
  { every: "week", min: 6, max: 8, n: 3 },
  { every: "month", min: 26, max: 35, n: 3 },
  { every: "year", min: 350, max: 380, n: 2 },
];
// Amounts within 10% or $2 (whichever is more) are the same price.
export const samePrice = (a, b) => Math.abs(a - b) <= Math.max(200, Math.max(a, b) * 0.1);
const days = (a, b) => Math.round((b - a) / DAY);

// A merchant's charges (oldest first) in groups of about the same price. A
// charge joins the group whose latest charge it's close to, so a price that
// creeps up stays one group.
/** @param {Charge[]} xs */
function priceGroups(xs) {
  /** @type {Charge[][]} */
  const groups = [];
  for (const x of xs) {
    const g = groups.find(g => samePrice(g[g.length - 1].cents, x.cents));
    if (g) g.push(x); else groups.push([x]);
  }
  return groups;
}
// The steady run at the end of a price group, or null.
/** @param {Charge[]} g @returns {{ every: Every, run: Charge[] } | null} */
function steadyRun(g) {
  if (g.length < 2) return null;
  const gap = i => days(g[i - 1].ts, g[i].ts);
  const r = RULES.find(r => gap(g.length - 1) >= r.min && gap(g.length - 1) <= r.max);
  if (!r) return null;
  let start = g.length - 1;
  while (start > 0 && gap(start) >= r.min && gap(start) <= r.max) start--;
  const run = g.slice(start);
  return run.length >= r.n ? { every: /** @type {Every} */ (r.every), run } : null;
}
// The next charge: a week, a month (same day, or the month's last) or a year on.
/** @param {number} ts @param {Every} every */
export function nextDate(ts, every) {
  const d = new Date(ts);
  if (every === "week") return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7, 12).getTime();
  const y = d.getFullYear() + (every === "year" ? 1 : 0), m = d.getMonth() + (every === "month" ? 1 : 0);
  const last = new Date(y, m + 1, 0).getDate();
  return new Date(y, m, Math.min(d.getDate(), last), 12).getTime();
}
// What one costs a month, roughly (weekly ×52/12, yearly /12).
/** @param {number} cents @param {Every} every */
export const monthly = (cents, every) => Math.round(every === "week" ? cents * 52 / 12 : every === "year" ? cents / 12 : cents);

/**
 * Every subscription: the ones added by hand, then the ones found, soonest
 * next charge first; ones that seem to have stopped (not seen for 1.5 of
 * their periods) last, most recently seen first.
 * @param {Charge[]} expenses
 * @param {{ added: { id: string, key: string, name: string, cents: number, every: Every }[], dismissed: { key: string, cents: number }[] }} subs
 * @param {(title: string | undefined) => string} keyOf the merchant key of a title
 * @param {number} now
 */
export function findSubs(expenses, subs, keyOf, now) {
  /** @type {Map<string, Charge[]>} */
  const byKey = new Map();
  for (const x of [...expenses].filter(x => x.cents > 0).sort((a, b) => a.ts - b.ts)) {
    const k = keyOf(x.title); if (!k) continue;
    if (!byKey.has(k)) byKey.set(k, []);
    byKey.get(k).push(x);
  }
  const matches = (e, k, g) => e.key === k && g.some(x => samePrice(x.cents, e.cents));
  const out = [];
  const add = (id, k, name, every, charges, added, fallback) => {
    const last = charges[charges.length - 1];
    const cents = last ? last.cents : fallback;
    const lastTs = last ? last.ts : 0;
    out.push({ id, key: k, name: last ? last.title : name, every, cents, monthly: monthly(cents, every), added,
      env: last ? last.env : undefined, charges: [...charges].reverse(), last: lastTs,
      next: last ? nextDate(lastTs, every) : 0, stopped: !last || now - lastTs > 1.5 * PERIOD[every] * DAY });
  };
  // Added by hand: the price group with a charge at about its price that
  // was charged most recently.
  for (const a of subs.added) {
    const g = priceGroups(byKey.get(a.key) || []).filter(g => g.some(x => samePrice(x.cents, a.cents)))
      .sort((p, q) => q[q.length - 1].ts - p[p.length - 1].ts)[0] || [];
    add(a.id, a.key, a.name, a.every, g, true, a.cents);
  }
  // Found: imported charges only (ones typed in by hand repeat too often by chance).
  for (const [k, xs] of byKey) {
    for (const g of priceGroups(xs.filter(x => x.plaidId))) {
      if (subs.added.some(e => matches(e, k, g)) || subs.dismissed.some(e => matches(e, k, g))) continue;
      const s = steadyRun(g); if (!s) continue;
      add(`f:${k}:${s.run[0].cents}`, k, "", s.every, s.run, false, 0);
    }
  }
  return out.sort((a, b) => Number(a.stopped) - Number(b.stopped) || (a.stopped ? b.last - a.last : a.next - b.next));
}
