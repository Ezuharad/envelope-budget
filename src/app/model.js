  // Envelopes, colours, monthly budget snapshots, moves.
  const COLORS = ["blue", "green", "orange", "purple", "pink", "teal", "yellow", "indigo", "brown", "mint", "red", "gray"];
  const col = e => `var(--c-${COLORS.includes(e.color) ? e.color : "gray"})`;
  const dot = e => `<span class="dot" style="background:${col(e)}"></span>`;
  const active = () => data.envelopes.filter(e => !e.deleted);
  const nextColor = () => {
    const used = new Set(active().map(e => e.color));
    return COLORS.slice(0, 10).find(c => !used.has(c)) || COLORS[active().length % 10];
  };
  // Envelopes from before colors existed get one each.
  let colored = false;
  data.envelopes.forEach((e, i) => { if (!COLORS.includes(e.color)) { e.color = COLORS[i % 10]; colored = true; } });
  if (colored) save();
  const envById = id => data.envelopes.find(e => e.id === id);

  // Freeze each month's budgets so later edits don't rewrite history.
  function ensureSnapshot() {
    const { y, m } = nowYM();
    const k = keyOf(y, m);
    const snap = data.budgets[k] || (data.budgets[k] = {});
    let changed = false;
    for (const e of active()) if (!(e.id in snap)) { snap[e.id] = e.budget; changed = true; }
    if (changed) save();
  }
  function setCurrentBudget(id, cents) {
    const { y, m } = nowYM();
    (data.budgets[keyOf(y, m)] || (data.budgets[keyOf(y, m)] = {}))[id] = cents;
  }
  // A month's budget for an envelope, including any money moved in or out
  // (the rules are in shared.js).
  const budgetFor = (env, y, m) => monthBudget(data, env, y, m);
  function expensesFor(id, y, m) {
    return data.expenses.filter(x => {
      const d = new Date(x.ts);
      return x.env === id && d.getFullYear() === y && d.getMonth() === m;
    });
  }
  function envelopesForMonth(y, m) {
    const snap = data.budgets[keyOf(y, m)] || {};
    return data.envelopes.filter(e => (e.id in snap) || expensesFor(e.id, y, m).length || (isCur(y, m) && !e.deleted));
  }
