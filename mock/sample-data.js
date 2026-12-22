// Sample data.json for the mock, built around the mock's "today" so it always
// looks like the middle of a real month. Same recipe as test/fixtures.js,
// plus a full previous month so History has something to show.

const ENVELOPES = [
  { id: "g", name: "Groceries", budget: 60000, color: "blue" },
  { id: "r", name: "Rent", budget: 140000, color: "green" },
  { id: "f", name: "Eating out", budget: 25000, color: "orange" },
  { id: "t", name: "Transport", budget: 15000, color: "purple" },
  { id: "h", name: "Household", budget: 10000, color: "teal" },
];

// Where the money goes, with rough weights: a few favourites and a long tail.
const MERCHANTS = {
  g: [["Trader Joe's", 5], ["Safeway", 3], ["Whole Foods", 2], ["Costco", 1.5], ["Farmers Market", 1], ["Corner Store", 0.6]],
  f: [["Chipotle", 3], ["Sweetgreen", 2.5], ["Starbucks", 3], ["Thai Basil", 1.5], ["Tony's Pizza", 1], ["Blue Bottle", 0.8]],
  t: [["Shell", 3], ["Uber", 2], ["BART", 2.5], ["Chevron", 1], ["Lime", 0.7]],
  h: [["Target", 3], ["Home Depot", 1.5], ["Amazon", 2], ["IKEA", 0.8]],
};

// Monthly subscriptions on the card: [merchant, cents, day of the month,
// envelope]. Charged the last three months, and this one once the day has
// come, so Settings → Merchants → Subscriptions finds them.
export const SUBSCRIPTIONS = [["Spotify", 1199, 12, "h"], ["iCloud+", 299, 5, "h"]];

function rng(seed = 7) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

export function makeSample(now) {
  const Y = now.getFullYear(), M = now.getMonth(), TODAY = now.getDate();
  const rnd = rng();
  const pick = env => {
    const list = MERCHANTS[env], total = list.reduce((a, [, w]) => a + w, 0);
    let r = rnd() * total;
    for (const [name, w] of list) if ((r -= w) <= 0) return name;
    return list[0][0];
  };
  const expenses = [];
  let id = 0;
  const add = (env, y, m, day, cents, title, note = "") =>
    expenses.push({ id: "x" + id++, env, cents, title, note, ts: new Date(y, m, day, 12).getTime() });

  const month = (y, m, lastDay) => {
    const name = new Date(y, m, 1).toLocaleString("en-US", { month: "long" });
    add("r", y, m, 1, 140000, `${name} rent`);
    for (let d = 1; d <= lastDay; d++) {
      if (d % 4 === 2 || d % 7 === 6) add("g", y, m, d, Math.round(2500 + rnd() * 5000), pick("g"));
      if (rnd() < 0.3) add("f", y, m, d, Math.round(600 + rnd() * 3000), pick("f"));
      if (rnd() < 0.35) add("t", y, m, d, Math.round(300 + rnd() * 2500), pick("t"));
      if (rnd() < 0.15) add("h", y, m, d, Math.round(800 + rnd() * 3000), pick("h"));
    }
  };
  const prev = new Date(Y, M - 1, 1);
  month(prev.getFullYear(), prev.getMonth(), new Date(Y, M, 0).getDate());
  month(Y, M, TODAY);
  add("h", Y, M, Math.min(9, TODAY), -1200, "Target", "Return, wrong size");
  for (const [title, cents, day, env] of SUBSCRIPTIONS)
    for (let k = 3; k >= 0; k--) if (k || day <= TODAY) { const d = new Date(Y, M - k, day); add(env, d.getFullYear(), d.getMonth(), day, cents, title); }
  const dinner = expenses.filter(x => x.title === "Thai Basil").pop();
  if (dinner) dinner.note = "with Sam";

  // Savings (the Envelopes tab's second card): a trip with a target, saved
  // for since five months ago, with the flights paid two months ago; and a
  // laptop fund with no target, started three months ago.
  const ago = k => { const d = new Date(Y, M - k, 1); return { y: d.getFullYear(), m: d.getMonth(), key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}` }; };
  const flights = ago(2);
  add("j", flights.y, flights.m, 14, 112000, "Flights to Tokyo");
  const saving = [
    { id: "j", name: "Japan trip", budget: 40000, color: "indigo", keep: ago(5).key, goal: 300000 },
    { id: "l", name: "New laptop", budget: 15000, color: "pink", keep: ago(3).key },
  ];
  return { version: 1, envelopes: [...ENVELOPES.map(e => ({ ...e })), ...saving], expenses, budgets: {} };
}

export function makeEmpty() {
  return { version: 1, envelopes: [], expenses: [], budgets: {} };
}
