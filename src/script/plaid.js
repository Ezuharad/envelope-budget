// Runs on the Scriptable side (never inside the web page). Keys and bank
// access tokens live in the iOS Keychain, not in data.json.
export const PLAID = {
  key: k => "envbudget.plaid." + k,
  get(k) { const K = this.key(k); return Keychain.contains(K) ? Keychain.get(K) : null; },
  put(k, v) { const K = this.key(k); if (v == null) { if (Keychain.contains(K)) Keychain.remove(K); } else Keychain.set(K, String(v)); },
  itemIds() { try { return JSON.parse(this.get("items") || "[]"); } catch (e) { return []; } },
  setItemIds(ids) { this.put("items", JSON.stringify(ids)); },
  configured() { return !!(this.get("client_id") && this.get("secret")); },
  env() { return "production"; },
  base() { return `https://${this.env()}.plaid.com`; },

  async call(path, body, creds) {
    const c = creds || { client_id: this.get("client_id"), secret: this.get("secret") };
    const r = new Request(((creds && creds.base) || this.base()) + path);
    r.method = "POST";
    r.headers = { "Content-Type": "application/json" };
    r.body = JSON.stringify({ client_id: c.client_id, secret: c.secret, ...body });
    r.timeoutInterval = 30;
    let j;
    try { j = await r.loadJSON(); }
    catch (e) { throw { error_code: "NETWORK", error_message: "Couldn't reach Plaid. Check your connection." }; }
    if (!j || j.error_code) throw j || { error_code: "UNKNOWN", error_message: "Plaid returned an empty response." };
    return j;
  },

  // Check keys with a free endpoint before saving them.
  async saveKeys({ client_id, secret }) {
    client_id = (client_id || this.get("client_id") || "").trim();
    secret = (secret || this.get("secret") || "").trim();
    if (!client_id || !secret) throw { error_code: "MISSING_KEYS", error_message: "Enter both your client ID and secret." };
    await this.call("/institutions/get", { count: 1, offset: 0, country_codes: ["US"] },
      { client_id, secret, base: this.base() });
    // Connections made in the old Sandbox mode don't work in Production.
    const fromSandbox = this.get("env") === "sandbox" && this.itemIds().length;
    if (fromSandbox) this.forgetAllItems();
    this.put("client_id", client_id); this.put("secret", secret); this.put("env", "production");
    return { configured: true, reset: !!fromSandbox };
  },
  forgetAllItems() { for (const id of this.itemIds()) this.put("token." + id, null); this.setItemIds([]); },
  clearKeys() { this.forgetAllItems(); this.put("client_id", null); this.put("secret", null); this.put("env", null); return { configured: false }; },

  // Opens Plaid's hosted sign-in page in an in-app Safari sheet. With itemId
  // it re-authenticates an existing connection (update mode); with
  // addAccounts too, it lets you pick which of its accounts are shared, to
  // add a new one without a second connection.
  async connect({ itemId, addAccounts }) {
    const req = {
      client_name: "Envelope Budget", language: "en", country_codes: ["US"],
      user: { client_user_id: "envelope-budget-user" },
      hosted_link: {},
    };
    if (itemId) {
      req.access_token = this.get("token." + itemId);
      if (addAccounts) req.update = { account_selection_enabled: true };
    }
    else { req.products = ["transactions"]; req.transactions = { days_requested: 30 }; }
    const { link_token, hosted_link_url } = await this.call("/link/token/create", req);
    try { await Safari.openInApp(hosted_link_url, true); } catch (e) {}
    // The sheet has closed (or the promise resolved early): look for a result.
    for (let i = 0; i < 3; i++) {
      const r = await this.finish({ linkToken: link_token, itemId });
      if (!r.pending) return r;
      await new Promise(res => Timer.schedule(1500, false, () => res(null)));
    }
    return { pending: true, linkToken: link_token, itemId: itemId || null };
  },

  async finish({ linkToken, itemId }) {
    const t = await this.call("/link/token/get", { link_token: linkToken });
    const sessions = t.link_sessions || [];
    if (itemId) {
      const done = sessions.some(s => s.finished_at && !(s.exit && s.exit.error));
      return done ? { updated: true, item_id: itemId } : { pending: true, linkToken, itemId };
    }
    for (const s of sessions) {
      for (const add of ((s.results || {}).item_add_results || [])) {
        const ex = await this.call("/item/public_token/exchange", { public_token: add.public_token });
        this.put("token." + ex.item_id, ex.access_token);
        this.setItemIds([...new Set([...this.itemIds(), ex.item_id])]);
        return {
          item_id: ex.item_id,
          name: (add.institution && add.institution.name) || "Bank",
          institution_id: (add.institution && add.institution.institution_id) || null,
          accounts: (add.accounts || []).map(a => ({ account_id: a.id, name: a.name, mask: a.mask, type: a.type })),
        };
      }
      if (s.exit && s.finished_at) return { cancelled: true };
    }
    return { pending: true, linkToken };
  },

  // Pull everything new since each item's cursor. Only the fields the app
  // uses are passed back to the page. Accounts and balances come from
  // /accounts/get (free): a sync only lists the accounts that have charges
  // in it, so a card with none would never get a balance. Items with
  // balancesOnly (importing turned off) only get those, and their cursor
  // stays where it is.
  async sync({ items }) {
    const cents = v => typeof v === "number" ? Math.round(v * 100) : null;
    const slimAcct = a => ({ account_id: a.account_id, name: a.name, mask: a.mask, type: a.type,
      bal: { current: cents((a.balances || {}).current), available: cents((a.balances || {}).available), limit: cents((a.balances || {}).limit) } });
    const slim = t => ({
      id: t.transaction_id, account_id: t.account_id, cents: Math.round(t.amount * 100),
      date: t.authorized_date || t.date, merchant: t.merchant_name || t.name || "Transaction",
      pending: !!t.pending, pending_id: t.pending_transaction_id || null,
      pfc: t.personal_finance_category ? `${t.personal_finance_category.primary}/${t.personal_finance_category.detailed}` : "",
      logo: t.logo_url || ((t.counterparties || []).find(c => c.type === "merchant" && c.logo_url) || {}).logo_url || null,
    });
    const out = [];
    for (const it of items) {
      const token = this.get("token." + it.item_id);
      if (!token) { out.push({ item_id: it.item_id, error: { error_code: "NO_TOKEN", error_message: "This connection's key is missing on this phone. Reconnect it." } }); continue; }
      // Connections from before 2.10 don't know their bank's id (to show
      // several connections to one bank as one): ask once (/item/get, free).
      let inst = {};
      if (it.needInstitution) {
        try { const g = await this.call("/item/get", { access_token: token }); if (g.item && g.item.institution_id) inst = { institution_id: g.item.institution_id }; } catch (e) {}
      }
      if (it.balancesOnly) {
        try { out.push({ item_id: it.item_id, ...inst, balancesOnly: true, complete: true, accounts: ((await this.call("/accounts/get", { access_token: token })).accounts || []).map(slimAcct) }); }
        catch (e) { out.push({ item_id: it.item_id, error: { error_code: e.error_code || "UNKNOWN", error_message: e.display_message || e.error_message || String(e) } }); }
        continue;
      }
      let attempt = 0, fromStart = false;
      while (true) {
        let cursor = fromStart ? undefined : it.cursor || undefined;
        /** @type {any} */
        const res = { item_id: it.item_id, ...inst, added: [], modified: [], removed: [], accounts: [], next_cursor: it.cursor || "" };
        try {
          let more = true;
          while (more) {
            const body = { access_token: token, count: 500 };
            if (cursor) body.cursor = cursor;
            const r = await this.call("/transactions/sync", body);
            res.added.push(...r.added.map(slim));
            res.modified.push(...r.modified.map(slim));
            res.removed.push(...r.removed.map(x => x.transaction_id));
            res.accounts = (r.accounts || []).map(slimAcct);
            res.status = r.transactions_update_status;
            cursor = r.next_cursor; res.next_cursor = r.next_cursor;
            more = r.has_more;
          }
          // Every account's balance, not just those with new charges (the
          // sync's own list is kept if this fails). complete: the list is
          // every account Plaid has for this connection (see updateAccounts).
          try { res.accounts = ((await this.call("/accounts/get", { access_token: token })).accounts || []).map(slimAcct); res.complete = true; } catch (e) {}
          out.push(res); break;
        } catch (e) {
          if (e && e.error_code === "TRANSACTIONS_SYNC_MUTATION_DURING_PAGINATION" && attempt++ < 3) continue;
          // Plaid doesn't accept the saved cursor (e.g. data copied from another
          // phone or the mock): sync this bank from the start once instead. The
          // page already knows the charges it has seen, so nothing doubles up.
          if (e && !fromStart && it.cursor && /cursor/i.test(e.error_message || "") && /^INVALID_/.test(e.error_code || "")) { fromStart = true; continue; }
          out.push({ item_id: it.item_id, error: { error_code: e.error_code || "UNKNOWN", error_message: e.display_message || e.error_message || String(e) } });
          break;
        }
      }
    }
    return out;
  },

  async remove({ itemId }) {
    const token = this.get("token." + itemId);
    if (token) { try { await this.call("/item/remove", { access_token: token }); } catch (e) {} }
    this.put("token." + itemId, null);
    this.setItemIds(this.itemIds().filter(i => i !== itemId));
    return { removed: true };
  },

  async handle(op, args) {
    if (op === "status") return { configured: this.configured(), items: this.itemIds() };
    if (op === "saveKeys") return this.saveKeys(args);
    if (op === "clearKeys") return this.clearKeys();
    if (!this.configured()) throw { error_code: "NOT_CONFIGURED", error_message: "Add your Plaid keys first." };
    if (op === "connect") return this.connect(args);
    if (op === "finish") return this.finish(args);
    if (op === "sync") return this.sync(args);
    if (op === "remove") return this.remove(args);
    throw { error_code: "UNKNOWN_OP", error_message: op };
  },
};
