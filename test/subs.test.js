// Subscriptions (src/shared/subs.js): what counts as one, what doesn't,
// and the ones added by hand or swiped away.

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { findSubs, nextDate, monthly, samePrice } = require("../src/shared/subs.js");

const NOW = new Date(2026, 10, 20, 12).getTime();
const on = (y, m, d) => new Date(y, m - 1, d, 12).getTime();
const key = t => String(t || "").toLowerCase().trim();
let n = 0;
// An imported charge (by hand: plaidId left out).
const c = (title, cents, ts, extra = {}) => ({ id: "x" + n++, title, cents, ts, env: "e", plaidId: "p" + n, ...extra });
const none = () => ({ added: [], dismissed: [] });
const find = (xs, subs = none()) => findSubs(xs, subs, key, NOW);

test("subs: three monthly charges at about the same price are a subscription", () => {
  const s = find([c("Netflix", 1549, on(2026, 8, 3)), c("Netflix", 1549, on(2026, 9, 3)), c("Netflix", 1549, on(2026, 10, 3)), c("Netflix", 1549, on(2026, 11, 3))]);
  assert.equal(s.length, 1);
  assert.equal(s[0].every, "month");
  assert.equal(s[0].cents, 1549);
  assert.equal(s[0].charges.length, 4);
  assert.equal(s[0].next, on(2026, 12, 3));
  assert.equal(s[0].stopped, false);
  assert.equal(s[0].added, false);
});

test("subs: two monthly charges aren't enough; two yearly ones are", () => {
  assert.deepEqual(find([c("Gym", 3000, on(2026, 9, 10)), c("Gym", 3000, on(2026, 10, 10))]), []);
  const s = find([c("Cloud", 9900, on(2025, 3, 1)), c("Cloud", 9900, on(2026, 3, 1))]);
  assert.equal(s.length, 1);
  assert.equal(s[0].every, "year");
  assert.equal(s[0].next, on(2027, 3, 1));
});

test("subs: weekly needs three charges 6–8 days apart", () => {
  const s = find([c("Paper", 400, on(2026, 11, 1)), c("Paper", 400, on(2026, 11, 8)), c("Paper", 400, on(2026, 11, 15))]);
  assert.equal(s.length, 1);
  assert.equal(s[0].every, "week");
  assert.equal(s[0].next, on(2026, 11, 22));
  assert.deepEqual(find([c("Cafe", 400, on(2026, 11, 1)), c("Cafe", 400, on(2026, 11, 4)), c("Cafe", 400, on(2026, 11, 15))]), [], "uneven gaps");
});

test("subs: one merchant can have two subscriptions and one-off purchases", () => {
  const xs = [];
  for (const m of [8, 9, 10, 11]) xs.push(c("Apple", 299, on(2026, m, 5)), c("Apple", 1499, on(2026, m, 18)));
  xs.push(c("Apple", 129900, on(2026, 9, 22)), c("Apple", 899, on(2026, 10, 2)));   // a phone, an app
  const s = find(xs);
  assert.deepEqual(s.map(x => x.cents).sort((a, b) => a - b), [299, 1499]);
  assert.ok(s.every(x => x.every === "month" && x.charges.length === 4));
});

test("subs: an earlier one-off at the same price isn't part of it", () => {
  const s = find([c("Hulu", 1800, on(2026, 3, 9)), c("Hulu", 1800, on(2026, 9, 9)), c("Hulu", 1800, on(2026, 10, 9)), c("Hulu", 1800, on(2026, 11, 9))]);
  assert.equal(s.length, 1);
  assert.equal(s[0].charges.length, 3);
});

test("subs: a price that creeps up stays one subscription, shown at the latest price", () => {
  const s = find([c("Music", 1099, on(2026, 8, 12)), c("Music", 1199, on(2026, 9, 12)), c("Music", 1199, on(2026, 10, 12)), c("Music", 1299, on(2026, 11, 12))]);
  assert.equal(s.length, 1);
  assert.equal(s[0].cents, 1299);
  assert.ok(samePrice(1549, 1749) && !samePrice(1549, 1750), "$2 apart at low prices");
  assert.ok(samePrice(10000, 11000) && !samePrice(10000, 11200), "10% at high prices");
});

test("subs: charges typed in by hand aren't found, but can be added; a stopped one goes last", () => {
  const hand = [on(2026, 6, 1), on(2026, 7, 1), on(2026, 8, 1), on(2026, 9, 1)].map(ts => c("Rent", 140000, ts, { plaidId: undefined }));
  const tv = [c("TV", 1000, on(2026, 9, 14)), c("TV", 1000, on(2026, 10, 14)), c("TV", 1000, on(2026, 11, 14))];
  assert.deepEqual(find(hand), []);
  const s = find([...hand, ...tv], { added: [{ id: "a1", key: "rent", name: "Rent", cents: 140000, every: "month" }], dismissed: [] });
  assert.deepEqual(s.map(x => x.name), ["TV", "Rent"]);
  assert.equal(s[1].id, "a1");
  assert.equal(s[1].added, true);
  assert.equal(s[1].charges.length, 4);
  assert.equal(s[1].stopped, true, "last seen Sep 1, over 1.5 months ago");
});

test("subs: added by hand overrides how often; swiped away stays away", () => {
  const xs = [c("Box", 2500, on(2026, 9, 2)), c("Box", 2500, on(2026, 10, 2)), c("Box", 2600, on(2026, 11, 2))];
  const s = find(xs, { added: [{ id: "a", key: "box", name: "Box", cents: 2500, every: "year" }], dismissed: [] });
  assert.equal(s.length, 1, "not found twice");
  assert.equal(s[0].every, "year");
  assert.deepEqual(find(xs, { added: [], dismissed: [{ key: "box", cents: 2600 }] }), []);
  // Added with no charges left: still listed (so it can be swiped away).
  const g = find([], { added: [{ id: "g", key: "gone", name: "Gone", cents: 500, every: "month" }], dismissed: [] });
  assert.equal(g[0].cents, 500);
  assert.equal(g[0].stopped, true);
});

test("subs: next dates and the monthly total", () => {
  assert.equal(nextDate(on(2026, 1, 31), "month"), on(2026, 2, 28));
  assert.equal(nextDate(on(2028, 2, 29), "year"), on(2029, 2, 28));
  assert.equal(nextDate(on(2026, 12, 28), "week"), on(2027, 1, 4));
  assert.equal(monthly(1200, "week"), 5200);
  assert.equal(monthly(12000, "year"), 1000);
  assert.equal(monthly(1549, "month"), 1549);
});
