// A tiny fake of the Plaid API endpoints the app uses. Transactions come in
// pages keyed by cursor, so tests can walk through realistic updates:
// a pending charge, then its posted version, an edit, and a new charge.

const { Y, M } = require("./fixtures");
const pad = n => String(n).padStart(2, "0");
const day = (d, m = M) => `${Y}-${pad(m + 1)}-${pad(d)}`;

const KEYS = { client_id: "test-client", secret: "test-secret" };

function tx(id, cents, merchant, date, extra = {}) {
  return {
    transaction_id: id, account_id: "acc1", amount: cents / 100, date, authorized_date: date,
    merchant_name: merchant, name: merchant, pending: false, pending_transaction_id: null,
    personal_finance_category: { primary: "FOOD_AND_DRINK", detailed: "FOOD_AND_DRINK_GROCERIES" },
    ...extra,
  };
}

function createFakePlaid() {
  // balance: what the card owes, in dollars, as /accounts/get reports it.
  const state = { calls: [], updateMode: false, syncError: null, balance: 412.3, exchanges: 0 };
  const pages = {
    "": {
      added: [
        tx("tj-p", 3094, "Trader Joe's", day(3), { pending: true }),
        tx("shell", 4500, "Shell", day(2), { logo_url: "https://plaid-merchant-logos.plaid.com/shell.png" }),
        tx("old", 999, "Old Cafe", day(28, M - 1)),                       // last month: skipped
        tx("pay", -50000, "Payment Thank You", day(4), {                    // card payment: skipped
          personal_finance_category: { primary: "LOAN_PAYMENTS", detailed: "LOAN_PAYMENTS_CREDIT_CARD_PAYMENT" } }),
        tx("amz", -1200, "Amazon", day(4)),                                 // refund: goes to Inbox
      ],
      modified: [], removed: [], next: "c1",
    },
    c1: {
      added: [tx("tj", 3150, "Trader Joe's", day(3), { pending_transaction_id: "tj-p" })],  // posted version
      modified: [tx("shell", 4600, "Shell", day(2))],
      removed: [{ transaction_id: "tj-p" }],
      next: "c2",
    },
    c2: { added: [tx("tj2", 2210, "Trader Joe's", day(5))], modified: [], removed: [], next: "c3" },
    c3: { added: [], modified: [], removed: [], next: "c3" },
  };

  function handle(url, b) {
    const path = url.replace(/^https:\/\/production\.plaid\.com/, "");
    state.calls.push(path);
    if (b.client_id !== KEYS.client_id || b.secret !== KEYS.secret)
      return { error_code: "INVALID_API_KEYS", error_message: "invalid client_id or secret provided" };
    switch (path) {
      case "/institutions/get": return { institutions: [] };
      case "/link/token/create":
        state.updateMode = !!b.access_token;
        // The picker: a second card is shared (unless pickerAddsCard is false).
        if (b.update && b.update.account_selection_enabled) { state.pickerOpened = (state.pickerOpened || 0) + 1; if (state.pickerAddsCard !== false) state.addedCard = true; }
        return { link_token: "link-token", hosted_link_url: "https://hosted.plaid.com/link/test" };
      case "/link/token/get":
        return state.updateMode
          ? { link_sessions: [{ finished_at: "now" }] }
          : { link_sessions: [{ finished_at: "now", results: { item_add_results: [{
              public_token: "public-token",
              institution: { name: "Lakeside Credit Union", institution_id: "ins_lakeside" },
              accounts: [{ id: "acc1", name: "Mastercard", mask: "1234", type: "credit" }],
            }] } }] };
      // Each connection is a new item (item1, item2, …), like Plaid.
      case "/item/public_token/exchange": return { access_token: "access-token", item_id: "item" + ++state.exchanges };
      case "/transactions/sync": {
        if (b.access_token !== "access-token") return { error_code: "INVALID_ACCESS_TOKEN", error_message: "bad token" };
        if (state.syncError) return state.syncError;
        const p = pages[b.cursor || ""];
        return {
          added: p.added, modified: p.modified, removed: p.removed, next_cursor: p.next, has_more: false,
          // Like Plaid: only accounts with transactions in this response (and an out-of-date balance).
          accounts: p.added.length || p.modified.length ? [{ account_id: "acc1", name: "Mastercard", mask: "1234", type: "credit", balances: { current: 1, available: 4999, limit: 5000 } }] : [],
          transactions_update_status: "HISTORICAL_UPDATE_COMPLETE",
        };
      }
      case "/accounts/get":
        if (b.access_token !== "access-token") return { error_code: "INVALID_ACCESS_TOKEN", error_message: "bad token" };
        return { accounts: [{ account_id: "acc1", name: "Mastercard", mask: "1234", type: "credit", balances: { current: state.balance, available: 5000 - state.balance, limit: 5000 } },
          ...(state.addedCard ? [{ account_id: "acc2", name: "Visa", mask: "5555", type: "credit", balances: { current: 0, available: 2000, limit: 2000 } }] : [])] };
      case "/item/get": return { item: { item_id: "item1", institution_id: "ins_lakeside" } };
      case "/item/remove": return {};
    }
    return { error_code: "UNKNOWN_ENDPOINT", error_message: path };
  }

  return { handle, state, KEYS };
}

module.exports = { createFakePlaid };
