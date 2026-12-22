// Saving envelopes (src/shared/rules.js): what a saving envelope carries
// from one month into the next.

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { carriedIn, envMoney, isSaving, paced } = require("../src/shared/rules.js");

const on = (y, m, d = 10) => new Date(y, m - 1, d, 12).getTime();   // m counts from 1, like "YYYY-MM"
const env = (extra = {}) => ({ id: "s", name: "Trip", budget: 20000, color: "indigo", keep: "2026-08", ...extra });
const data = (extra = {}) => ({ envelopes: [env()], expenses: [], budgets: {}, moves: [], ...extra });
const spend = (cents, y, m) => ({ id: "x" + cents + y + m, env: "s", cents, title: "", note: "", ts: on(y, m) });

test("saving: each month's leftover carries into the next", () => {
  const d = data({ expenses: [spend(5000, 2026, 9)] });
  // August 200 + September 150 + October 200.
  assert.equal(carriedIn(d, env(), 2026, 10), 55000);
  // November's money: its own 200 plus what came in.
  assert.equal(envMoney(d, env(), 2026, 10), 75000);
});

test("saving: overspending carries forward as a shortfall", () => {
  const d = data({ expenses: [spend(80000, 2026, 9)] });
  assert.equal(carriedIn(d, env(), 2026, 9), 20000 + 20000 - 80000);
  assert.equal(carriedIn(d, env(), 2026, 10), -20000);
});

test("saving: moves in and out are kept too", () => {
  const d = data({ moves: [{ id: "m", from: "s", to: "g", cents: 10000, note: "", ts: on(2026, 9) }, { id: "n", from: "g", to: "s", cents: 3000, note: "", ts: on(2026, 10) }] });
  assert.equal(carriedIn(d, env(), 2026, 10), 60000 - 10000 + 3000);
});

test("saving: nothing carries before it started, or for everyday envelopes", () => {
  const d = data({ expenses: [spend(5000, 2026, 7)] });
  assert.equal(carriedIn(d, env(), 2026, 7), 0, "its first month");
  assert.equal(carriedIn(d, env(), 2026, 5), 0, "before it");
  const everyday = env({ keep: undefined });
  assert.equal(carriedIn(d, everyday, 2026, 10), 0);
  assert.equal(envMoney(d, everyday, 2026, 10), 20000);
});

test("saving: months with a snapshot use it; months without use the current budget", () => {
  const d = data({ budgets: { "2026-09": { s: 30000 } } });
  assert.equal(carriedIn(d, env(), 2026, 10), 20000 + 30000 + 20000);
});

test("saving: carries across the new year", () => {
  const d = data({ expenses: [spend(1000, 2027, 1)] });
  // November, December, January.
  assert.equal(carriedIn(d, env({ keep: "2026-11" }), 2027, 1), 60000 - 1000);
});

test("saving: never tracks pace", () => {
  assert.equal(isSaving(env()), true);
  assert.equal(paced(env()), false);
  assert.equal(paced(env({ keep: undefined })), true);
});
