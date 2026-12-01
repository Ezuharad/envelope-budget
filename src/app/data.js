  // Fills in defaults so files from older versions load, and moves old fields
  // to where they live now.
  const data = DATA;
  data.envelopes = data.envelopes || [];
  data.expenses = data.expenses || [];
  data.budgets = data.budgets || {};
  data.moves = data.moves || [];   // money moved between envelopes: { id, from, to, cents, note, ts }
  data.bank = data.bank || {};
  data.bank.items = data.bank.items || [];
  data.bank.inbox = data.bank.inbox || [];
  data.bank.ignored = data.bank.ignored || [];
  // The Trash: deleted Inbox charges, expenses and moves, kept 30 days.
  // { type: "charge" | "expense" | "move", item, trashedAt }
  data.trash = data.trash || [];
  const trashMoved = !!data.bank.trash;
  if (trashMoved) {   // files from 1.2–1.5 kept deleted charges under bank
    for (const { trashedAt, ...item } of data.bank.trash) data.trash.push({ type: "charge", item, trashedAt });
    delete data.bank.trash;
  }
  data.bank.rules = data.bank.rules || {};
  data.bank.ruleNames = data.bank.ruleNames || {};
  data.settings = data.settings || {};   // { bars: "left" | "spent" }
