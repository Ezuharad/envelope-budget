// Sample data for tests and screenshots. Everything is relative to a fixed
// "today" so results don't depend on when the tests run.

// Friday, November 20, 2026, noon (local time). November has 30 days.
const FIXED_NOW = new Date(2026, 10, 20, 12, 0, 0).getTime();
const NOW = new Date(FIXED_NOW);
const Y = NOW.getFullYear(), M = NOW.getMonth(), TODAY = NOW.getDate();

const ENVELOPES = [
  { id: "g", name: "Groceries", budget: 60000, color: "blue" },
  { id: "r", name: "Rent", budget: 140000, color: "green" },
  { id: "f", name: "Eating out", budget: 25000, color: "orange" },
  { id: "t", name: "Transport", budget: 15000, color: "purple" },
  { id: "h", name: "Household", budget: 10000, color: "teal" },
];

// Deterministic pseudo-random numbers.
function rng(seed = 7) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

const ts = (day, month = M, hour = 12) => new Date(Y, month, day, hour).getTime();

function makeData() {
  const rnd = rng();
  const expenses = [];
  let id = 0;
  const add = (env, day, cents, title, note = "") =>
    expenses.push({ id: "x" + id++, env, cents, title, note, ts: ts(day) });
  add("r", 1, 140000, "November rent");
  for (let d = 1; d <= TODAY; d++) {
    if (d % 4 === 2 || d % 7 === 6) add("g", d, Math.round(3000 + rnd() * 9000), "Groceries");
    if (rnd() < 0.3) add("f", d, Math.round(1500 + rnd() * 4000), "Dinner");
    if (rnd() < 0.35) add("t", d, Math.round(300 + rnd() * 2500), "Bus / gas");
    if (rnd() < 0.12) add("h", d, Math.round(800 + rnd() * 3000), "Supplies");
  }
  add("g", 9, -1200, "Return", "Wrong size");
  const dinner = expenses.find(x => x.title === "Dinner");
  if (dinner) dinner.note = "with Sam";
  // Something from last month, so History has a previous month.
  expenses.push({ id: "old1", env: "g", cents: 5400, title: "Groceries", note: "", ts: ts(28, M - 1) });
  return {
    version: 1,
    envelopes: ENVELOPES.map(e => ({ ...e })),
    expenses,
    budgets: {},
  };
}

// Adds two saving envelopes (the Envelopes tab's Savings card): Vacation,
// saving $200 a month since August with a $1,500 target, a $250 deposit paid
// in October (balance $550); and New phone, $50 a month from this month.
function withSavings(d = makeData()) {
  const key = k => { const t = new Date(Y, M - k, 1); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}`; };
  d.envelopes.push(
    { id: "s", name: "Vacation", budget: 20000, color: "indigo", keep: key(3), goal: 150000 },
    { id: "c", name: "New phone", budget: 5000, color: "pink", keep: key(0) });
  d.expenses.push({ id: "dep", env: "s", cents: 25000, title: "Hotel deposit", note: "", ts: ts(10, M - 1) });
  return d;
}

module.exports = { FIXED_NOW, Y, M, TODAY, ENVELOPES, makeData, withSavings, ts };
