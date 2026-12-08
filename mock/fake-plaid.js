// A fake Plaid for the mock, controlled from the mock's side panel.
//
// It answers the same endpoints the app calls (/link/token/create, /link/
// token/get, /item/public_token/exchange, /transactions/sync, /accounts/get,
// /item/remove, /institutions/get). Balances follow the transactions: a
// card starts owing $800 (limit $5,000), a bank account starts at $2,400. Banks are added through a fake Plaid sign-in page that
// the mock shows when the app opens Safari. Every change to a bank's
// transactions is appended to that bank's log; a sync cursor is a position in
// the log, so the app sees adds, edits and removals the way Plaid sends them.

const KEY = "sim.plaid";
const PAGE_SIZE = 50;

export const MERCHANTS = [
  ["Trader Joe's", "FOOD_AND_DRINK", "FOOD_AND_DRINK_GROCERIES", 25, 90],
  ["Whole Foods", "FOOD_AND_DRINK", "FOOD_AND_DRINK_GROCERIES", 30, 120],
  ["Safeway", "FOOD_AND_DRINK", "FOOD_AND_DRINK_GROCERIES", 20, 80],
  ["Starbucks", "FOOD_AND_DRINK", "FOOD_AND_DRINK_COFFEE", 4, 9],
  ["Chipotle", "FOOD_AND_DRINK", "FOOD_AND_DRINK_FAST_FOOD", 10, 18],
  ["Sweetgreen", "FOOD_AND_DRINK", "FOOD_AND_DRINK_RESTAURANT", 13, 22],
  ["Shell", "TRANSPORTATION", "TRANSPORTATION_GAS", 30, 60],
  ["Uber", "TRANSPORTATION", "TRANSPORTATION_TAXIS_AND_RIDE_SHARES", 12, 35],
  ["Target", "GENERAL_MERCHANDISE", "GENERAL_MERCHANDISE_SUPERSTORES", 15, 120],
  ["Amazon", "GENERAL_MERCHANDISE", "GENERAL_MERCHANDISE_ONLINE_MARKETPLACES", 10, 80],
  ["Home Depot", "HOME_IMPROVEMENT", "HOME_IMPROVEMENT_HARDWARE", 15, 90],
  ["Netflix", "ENTERTAINMENT", "ENTERTAINMENT_TV_AND_MOVIES", 15.49, 15.49],
];

export const BANKS = ["Lakeside Credit Union", "Harbor Bank", "Chase", "Capital One", "Wells Fargo", "Bank of America"];

export const ERRORS = {
  "": "Working normally",
  ITEM_LOGIN_REQUIRED: "Needs sign-in again",
  INSTITUTION_DOWN: "Bank not responding",
  NOT_READY: "Still fetching history",
};
const ERROR_MESSAGES = {
  ITEM_LOGIN_REQUIRED: "the login details of this item have changed (credentials, MFA, or required user action) and a user login is required to update this information.",
  INSTITUTION_DOWN: "this institution is not currently responding to this request. please try again soon",
};

const pad = n => String(n).padStart(2, "0");
export const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fresh = () => ({ rejectKeys: false, offline: false, seq: 0, links: {}, publicTokens: {}, items: [] });

export class FakePlaid {
  constructor(now) {
    this.now = now;                 // () => Date, the mock's clock
    this.listeners = new Set();
    try { this.state = { ...fresh(), ...JSON.parse(localStorage.getItem(KEY) || "{}") }; }
    catch (e) { this.state = fresh(); }
  }
  onChange(fn) { this.listeners.add(fn); }
  save() {
    localStorage.setItem(KEY, JSON.stringify(this.state));
    for (const fn of this.listeners) fn();
  }
  reset() { const { rejectKeys, offline } = this.state; this.state = { ...fresh(), rejectKeys, offline }; this.save(); }
  id(prefix) { return `${prefix}-${(++this.state.seq).toString(36)}${Math.random().toString(36).slice(2, 6)}`; }
  item(id) { return this.state.items.find(i => i.id === id); }

  // ------------------------------------------------------------ API
  handle(url, body) {
    const path = url.replace(/^https:\/\/production\.plaid\.com/, "");
    const err = (code, msg, type = "INVALID_INPUT") => ({ error_type: type, error_code: code, error_message: msg, display_message: null });
    if (!body.client_id || !body.secret) return err("INVALID_API_KEYS", "client_id and secret are required", "INVALID_REQUEST");
    if (this.state.rejectKeys) return err("INVALID_API_KEYS", "invalid client_id or secret provided");
    const byToken = t => this.state.items.find(i => i.token === t);

    switch (path) {
      case "/institutions/get": return { institutions: [], total: 0 };

      case "/link/token/create": {
        let itemId = null;
        if (body.access_token) {
          const it = byToken(body.access_token);
          if (!it) return err("INVALID_ACCESS_TOKEN", "provided access token is in an invalid format or is no longer valid");
          itemId = it.id;
        }
        const token = this.id("link-sandbox");
        // addAccounts: the account picker (update mode); finishing it adds a second card.
        this.state.links[token] = { itemId, status: "open", addAccounts: !!(itemId && body.update && body.update.account_selection_enabled) };
        this.save();
        return { link_token: token, hosted_link_url: `https://hosted.plaid.com/link/${token}`, expiration: "" };
      }

      case "/link/token/get": {
        const l = this.state.links[body.link_token];
        if (!l) return err("INVALID_LINK_TOKEN", "link token is invalid");
        const at = this.now().toISOString();
        if (l.status === "open") return { link_sessions: [] };
        if (l.itemId) return { link_sessions: l.status === "done" ? [{ link_session_id: "s", started_at: at, finished_at: at }] : [] };
        if (l.status === "cancelled") return { link_sessions: [{ link_session_id: "s", started_at: at, finished_at: at, exit: { status: "requires_credentials" } }] };
        const it = this.item(l.newItemId);
        return { link_sessions: [{ link_session_id: "s", started_at: at, finished_at: at, results: { item_add_results: [{
          public_token: l.publicToken,
          institution: { name: it.name, institution_id: "ins_" + it.name.toLowerCase().replace(/\W+/g, "_") },
          accounts: it.accounts.map(a => ({ id: a.account_id, name: a.name, mask: a.mask, type: a.type, subtype: a.type === "credit" ? "credit card" : "checking" })),
        }] } }] };
      }

      case "/item/public_token/exchange": {
        const it = this.item(this.state.publicTokens[body.public_token]);
        if (!it) return err("INVALID_PUBLIC_TOKEN", "provided public token is expired or invalid");
        delete this.state.publicTokens[body.public_token];
        it.exchanged = true;
        this.save();
        return { access_token: it.token, item_id: it.id };
      }

      case "/transactions/sync": {
        const it = byToken(body.access_token);
        if (!it) return err("INVALID_ACCESS_TOKEN", "provided access token is in an invalid format or is no longer valid");
        if (it.error === "NOT_READY") {
          return { added: [], modified: [], removed: [], next_cursor: "", has_more: false, accounts: this.accounts(it), transactions_update_status: "NOT_READY" };
        }
        if (it.error) return { ...err(it.error, ERROR_MESSAGES[it.error] || it.error, "ITEM_ERROR"), display_message: null };
        const start = body.cursor ? Number(body.cursor) : 0;
        const end = Math.min(it.log.length, start + Math.min(body.count || 100, PAGE_SIZE));
        const page = this.coalesce(it.log.slice(start, end));
        it.synced = end;
        this.save();
        // Like Plaid: only the accounts with transactions in this page.
        const inPage = new Set([...page.added, ...page.modified].map(t => t.account_id));
        return { ...page, next_cursor: String(end), has_more: end < it.log.length, accounts: this.accounts(it).filter(a => inPage.has(a.account_id)), transactions_update_status: "HISTORICAL_UPDATE_COMPLETE" };
      }

      case "/accounts/get": {
        const it = byToken(body.access_token);
        if (!it) return err("INVALID_ACCESS_TOKEN", "provided access token is in an invalid format or is no longer valid");
        if (it.error && it.error !== "NOT_READY") return { ...err(it.error, ERROR_MESSAGES[it.error] || it.error, "ITEM_ERROR"), display_message: null };
        return { accounts: this.accounts(it), item: { item_id: it.id } };
      }

      case "/item/get": {
        const it = byToken(body.access_token);
        if (!it) return err("INVALID_ACCESS_TOKEN", "provided access token is in an invalid format or is no longer valid");
        return { item: { item_id: it.id, institution_id: "ins_" + it.name.toLowerCase().replace(/\W+/g, "_") } };
      }

      case "/item/remove": {
        const it = byToken(body.access_token);
        if (it) { this.state.items = this.state.items.filter(x => x !== it); this.save(); }
        return { request_id: "fake" };
      }
    }
    return err("UNKNOWN_ENDPOINT", path);
  }

  accounts(it) {
    const txs = this.transactions(it.id);
    return it.accounts.map(a => {
      const net = txs.filter(t => t.account_id === a.account_id).reduce((s, t) => s + Math.round(t.amount * 100), 0);
      if (a.type === "credit") {
        const owed = 80000 + net, limit = 500000;
        return { ...a, balances: { current: owed / 100, available: (limit - owed) / 100, limit: limit / 100, iso_currency_code: "USD" } };
      }
      const cur = 240000 - net, pending = txs.filter(t => t.account_id === a.account_id && t.pending).reduce((s, t) => s + Math.round(t.amount * 100), 0);
      return { ...a, balances: { current: (cur + pending) / 100, available: cur / 100, limit: null, iso_currency_code: "USD" } };
    });
  }

  // Collapse a run of log entries the way Plaid reports a window of changes:
  // something added and edited in the window shows up once, as added; added
  // and removed in the window doesn't show up at all.
  coalesce(entries) {
    const state = new Map();   // id → { added, tx, removed }
    for (const e of entries) {
      const s = state.get(e.tx.transaction_id) || {};
      if (e.op === "add") Object.assign(s, { added: true, tx: e.tx, removed: false });
      else if (e.op === "mod") Object.assign(s, { tx: e.tx, modified: true });
      else s.removed = true;
      state.set(e.tx.transaction_id, s);
    }
    const out = { added: [], modified: [], removed: [] };
    for (const [id, s] of state) {
      if (s.removed) { if (!s.added) out.removed.push({ transaction_id: id, account_id: s.tx && s.tx.account_id }); }
      else if (s.added) out.added.push(s.tx);
      else out.modified.push(s.tx);
    }
    return out;
  }

  // ------------------------------------------------------------ sign-in page
  link(token) { return this.state.links[token]; }

  // The person finished the fake sign-in page.
  completeLink(token, { name, accounts, sample }) {
    const l = this.state.links[token]; if (!l) return;
    if (l.itemId) {
      const it = this.item(l.itemId);
      if (it) it.error = "";
      if (it && l.addAccounts && !it.accounts.some(a => a.name === "Second Card"))
        it.accounts.push({ account_id: this.id("acc"), name: "Second Card", mask: "3456", type: "credit" });
      l.status = "done";
    } else {
      const it = this.createItem({ name, accounts });
      l.newItemId = it.id;
      l.publicToken = this.id("public-sandbox");
      this.state.publicTokens[l.publicToken] = it.id;
      l.status = "done";
      if (sample) this.addSample(it);
    }
    this.save();
  }
  // A bank on Plaid's side. `exchanged` is true once the app holds its token.
  createItem({ name, accounts, exchanged = false }) {
    const it = {
      id: this.id("item"), token: this.id("access-sandbox"), name: name || "Bank", error: "", log: [], synced: 0, exchanged,
      accounts: accounts.map(a => ({ account_id: this.id("acc"), name: a.name, mask: a.mask || String(1000 + Math.floor(Math.random() * 9000)), type: a.type })),
    };
    this.state.items.push(it);
    return it;
  }
  cancelLink(token) {
    const l = this.state.links[token];
    if (l && !l.itemId) { l.status = "cancelled"; this.save(); }
  }

  // A month of believable history, including the cases the app treats
  // specially: a pending charge, a refund, a card payment and an old charge.
  addSample(it) {
    const acc = (it.accounts.find(a => a.type === "credit") || it.accounts[0]).account_id;
    const ago = d => { const t = this.now(); t.setDate(t.getDate() - d); return ymd(t); };
    const list = [
      ["Trader Joe's", 4718, 1, { pending: true }],
      ["Shell", 4502, 2],
      ["Starbucks", 645, 3],
      ["Amazon", -1200, 4],
      ["Chipotle", 1385, 5],
      ["Target", 6243, 6],
      ["Payment Thank You", -50000, 7, { category: "payment" }],
      ["Netflix", 1549, 9],
      ["Old Cafe", 999, 40],
    ];
    for (const [m, cents, d, o = {}] of list) {
      if (o.category === "payment" && !it.accounts.some(a => a.account_id === acc && a.type === "credit")) continue;
      this.addTx(it.id, { merchant: m, cents, date: ago(d), account_id: acc, pending: !!o.pending, kind: o.category }, false);
    }
    this.save();
  }

  // ------------------------------------------------------------ transactions
  // Current state of a bank's transactions (newest first), from its log.
  transactions(itemId) {
    const it = this.item(itemId); if (!it) return [];
    const m = new Map();
    it.log.forEach((e, i) => {
      if (e.op === "rem") m.delete(e.tx.transaction_id);
      else m.set(e.tx.transaction_id, { ...e.tx, seen: i < it.synced });
    });
    return [...m.values()].sort((a, b) => b.date.localeCompare(a.date) || b.transaction_id.localeCompare(a.transaction_id));
  }
  unsynced(itemId) { const it = this.item(itemId); return it ? it.log.length - it.synced : 0; }

  makeTx({ merchant, cents, date, account_id, pending, kind, pending_transaction_id = null }) {
    const known = MERCHANTS.find(x => x[0].toLowerCase() === merchant.trim().toLowerCase());
    let pfc = known ? { primary: known[1], detailed: known[2] } : { primary: "GENERAL_MERCHANDISE", detailed: "GENERAL_MERCHANDISE_OTHER_GENERAL_MERCHANDISE" };
    if (kind === "payment") pfc = { primary: "LOAN_PAYMENTS", detailed: "LOAN_PAYMENTS_CREDIT_CARD_PAYMENT" };
    return {
      transaction_id: this.id("tx"), account_id, amount: cents / 100, iso_currency_code: "USD",
      date, authorized_date: date, merchant_name: merchant.trim(), name: merchant.trim().toUpperCase(),
      pending: !!pending, pending_transaction_id, personal_finance_category: pfc,
    };
  }

  addTx(itemId, opts, save = true) {
    const it = this.item(itemId); if (!it) return;
    const tx = this.makeTx({ account_id: it.accounts[0].account_id, ...opts });
    it.log.push({ op: "add", tx });
    if (save) this.save();
    return tx;
  }

  randomTx(itemId) {
    const it = this.item(itemId); if (!it) return;
    const [m, , , lo, hi] = MERCHANTS[Math.floor(Math.random() * MERCHANTS.length)];
    const cents = Math.round((lo + Math.random() * (hi - lo)) * 100);
    const acct = it.accounts.find(a => a.type === "credit") || it.accounts[0];
    return this.addTx(itemId, { merchant: m, cents, date: ymd(this.now()), account_id: acct.account_id, pending: Math.random() < 0.3 });
  }

  current(it, txId) {
    let tx = null;
    for (const e of it.log) if (e.tx.transaction_id === txId) tx = e.op === "rem" ? null : e.tx;
    return tx;
  }

  // A pending charge posts: Plaid removes the pending one and adds a new
  // transaction that points back to it, sometimes with a different amount.
  postTx(itemId, txId, cents) {
    const it = this.item(itemId); const tx = it && this.current(it, txId);
    if (!tx || !tx.pending) return;
    const posted = { ...tx, transaction_id: this.id("tx"), pending: false, pending_transaction_id: tx.transaction_id,
      amount: (cents == null ? Math.round(tx.amount * 100) : cents) / 100 };
    it.log.push({ op: "rem", tx }, { op: "add", tx: posted });
    this.save();
  }

  editTx(itemId, txId, changes) {
    const it = this.item(itemId); const tx = it && this.current(it, txId);
    if (!tx) return;
    const next = { ...tx };
    if (changes.cents != null) next.amount = changes.cents / 100;
    if (changes.merchant) { next.merchant_name = changes.merchant; next.name = changes.merchant.toUpperCase(); }
    if (changes.date) { next.date = changes.date; next.authorized_date = changes.date; }
    it.log.push({ op: "mod", tx: next });
    this.save();
  }

  removeTx(itemId, txId) {
    const it = this.item(itemId); const tx = it && this.current(it, txId);
    if (!tx) return;
    it.log.push({ op: "rem", tx });
    this.save();
  }

  setError(itemId, code) { const it = this.item(itemId); if (it) { it.error = code; this.save(); } }
  deleteItem(itemId) { this.state.items = this.state.items.filter(i => i.id !== itemId); this.save(); }
}
