// What the shared Scriptable mock (../scriptable-mock) needs to know about
// Envelope Budget: its data and widgets, and a fake Plaid (fake-plaid.js)
// with a panel to add banks and charges and a pretend Plaid sign-in page in
// Safari. See ../scriptable-mock/README.md for what a plugin can give.

import { FakePlaid, BANKS, ERRORS, MERCHANTS, ymd } from "/app/fake-plaid.js";
import { makeSample, makeEmpty, SUBSCRIPTIONS } from "/app/sample-data.js";

const KEYCHAIN_PREFIX = "envbudget.plaid.";
const money = c => (c < 0 ? "−$" : "$") + (Math.abs(c) / 100).toFixed(2);

// The shared mock's helpers (set in init, before anything below runs).
let sim;
const $ = (s, el) => sim.$(s, el);
const esc = s => sim.esc(s);
const log = (t, k) => sim.log(t, k);
const simNow = () => sim ? sim.simNow() : new Date();
const keychain = () => sim.keychain();
const setKeychain = k => sim.setKeychain(k);
const readData = () => sim.readData();
const setData = (d, why) => sim.setData(d, why);
const startApp = () => sim.startApp();
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ------------------------------------------------------------------ plaid
const plaid = new FakePlaid(simNow);

// ------------------------------------------------------------------ fake bank data
// A connected bank without going through the sign-in page: the same three
// things a real connection leaves behind (the bank on Plaid's side, its token
// in the Keychain, the app's record of it in data.json).
// Paid in person or in cash, so not on the card.
const NOT_ON_CARD = new Set(["Farmers Market", "Corner Store", "BART", "Lime"]);

function addConnectedBank(d, { name, sortedHistory = false } = {}) {
  const now = simNow(), monthStart = ymd(new Date(now.getFullYear(), now.getMonth(), 1));
  const day = n => { const t = simNow(); t.setDate(t.getDate() - n); return ymd(t); };
  d.bank = Object.assign({ items: [], inbox: [], ignored: [], rules: {}, ruleNames: {} }, d.bank || {});
  name = name || BANKS.slice(2).concat(BANKS).find(b => !d.bank.items.some(i => i.name === b)) || "Bank";
  // The sample bank also has checking and savings accounts, so Settings → Accounts shows cash too (and has two to rearrange).
  // Same last four digits as the fake sign-in page gives, so connecting this
  // bank again there is caught as connecting it twice.
  const it = plaid.createItem({ name, accounts: [{ name: "Credit Card", mask: "1234", type: "credit" },
    ...(sortedHistory ? [{ name: "Checking", mask: "5678", type: "depository" },
      { name: "Savings", mask: "9012", type: "depository" }] : [])], exchanged: true });
  const acc = it.accounts[0];
  let cursor = "", lastSync = 0;

  if (sortedHistory) {
    // This month's card spending (and the subscriptions' earlier charges)
    // came from this card and was sorted already; a few new charges are
    // waiting for the next sync.
    const subs = new Set(SUBSCRIPTIONS.map(s => s[0]));
    for (const x of d.expenses) {
      const date = ymd(new Date(x.ts)), merchant = x.title;
      if ((date < monthStart && !subs.has(merchant)) || x.env === "r" || x.cents <= 0 || NOT_ON_CARD.has(merchant)) continue;
      const tx = plaid.addTx(it.id, { merchant, cents: x.cents, date, account_id: acc.account_id }, false);
      Object.assign(x, { title: merchant, plaidId: tx.transaction_id, plaidCents: x.cents });
    }
    it.synced = it.log.length;
    cursor = String(it.synced);
    lastSync = now.getTime() - 3 * 3600e3;
    for (const [m, env] of [["Trader Joe's", "g"], ["Shell", "t"]]) { d.bank.rules[m.toLowerCase()] = env; d.bank.ruleNames[m.toLowerCase()] = m; }
    for (const [merchant, cents, ago, o = {}] of [
      ["Trader Joe's", 3862, 0],                       // remembered: sorted automatically
      ["Sweetgreen", 1645, 0, { pending: true }],
      ["Target", 2899, 1],
      ["Amazon", -1200, 1],                            // refund
      ["Netflix", 1549, 2],
      ["Payment Thank You", -50000, 3, { kind: "payment" }],   // card payment: the app skips it
    ]) plaid.addTx(it.id, { merchant, cents, date: day(ago), account_id: acc.account_id, pending: !!o.pending, kind: o.kind }, false);
  } else plaid.addSample(it);
  plaid.save();

  const kc = keychain();
  kc[KEYCHAIN_PREFIX + "client_id"] = kc[KEYCHAIN_PREFIX + "client_id"] || "mock-client-id";
  kc[KEYCHAIN_PREFIX + "secret"] = kc[KEYCHAIN_PREFIX + "secret"] || "mock-secret";
  kc[KEYCHAIN_PREFIX + "env"] = "production";
  kc[KEYCHAIN_PREFIX + "token." + it.id] = it.token;
  let ids = [];
  try { ids = JSON.parse(kc[KEYCHAIN_PREFIX + "items"] || "[]"); } catch (e) {}
  kc[KEYCHAIN_PREFIX + "items"] = JSON.stringify([...ids, it.id]);
  setKeychain(kc);

  d.bank.items.push({ item_id: it.id, name: it.name, since: monthStart, cursor,
    accounts: Object.fromEntries(it.accounts.map(a => [a.account_id, { name: a.name, mask: a.mask, type: a.type }])), lastSync, error: null });
  return it;
}

// Sample envelopes and expenses, with a card already connected.
function sampleWithBank() {
  resetBanks();
  const d = makeSample(simNow());
  addConnectedBank(d, { name: "Chase", sortedHistory: true });
  return d;
}

// Forget every fake bank: Plaid's side and the Keychain.
function resetBanks() {
  plaid.reset();
  const kc = keychain();
  for (const k of Object.keys(kc)) if (k.startsWith(KEYCHAIN_PREFIX)) delete kc[k];
  setKeychain(kc);
}

// ------------------------------------------------------------------ banks panel
function renderKeys() {
  const k = keychain(), set = k[KEYCHAIN_PREFIX + "client_id"] && k[KEYCHAIN_PREFIX + "secret"];
  $("#keysRow").innerHTML = set
    ? `<span class="lbl">Keys</span><span>In the Keychain</span><button id="keysClear" class="small">Remove</button>`
    : `<span class="lbl">Keys</span><span class="dim">Not set. Any values work in the app's settings, or</span><button id="keysSet" class="small">Put test keys in the Keychain</button>`;
  const b = $("#keysSet"), c = $("#keysClear");
  if (b) b.onclick = () => {
    setKeychain({ ...keychain(), [KEYCHAIN_PREFIX + "client_id"]: "mock-client-id", [KEYCHAIN_PREFIX + "secret"]: "mock-secret", [KEYCHAIN_PREFIX + "env"]: "production" });
    log("Test Plaid keys put in the Keychain"); startApp();
  };
  if (c) c.onclick = () => {
    const kc = keychain();
    for (const key of ["client_id", "secret", "env"]) delete kc[KEYCHAIN_PREFIX + key];
    setKeychain(kc); log("Plaid keys removed from the Keychain"); startApp();
  };
}

const openEdits = new Set();   // transaction ids being edited in the panel
function renderBanks() {
  const box = $("#banks");
  if (box.contains(document.activeElement) && document.activeElement.matches("input,select")) { pendingBankRender = true; return; }
  pendingBankRender = false;
  $("#optReject").checked = !!plaid.state.rejectKeys;
  const inApp = new Set(((readData() || {}).bank || {}).items?.map(i => i.item_id) || []);
  const items = plaid.state.items;
  if (!items.length) {
    box.innerHTML = `<p class="empty-note">No banks yet. Use Add a connected bank, or connect from the app's Inbox to go through the fake Plaid sign-in page.</p>`;
    return;
  }
  const today = ymd(simNow());
  box.innerHTML = items.map(it => {
    const txs = plaid.transactions(it.id), waiting = plaid.unsynced(it.id);
    const status = !it.exchanged ? `<span class="tag warn">sign-in not finished in the app</span>`
      : inApp.has(it.id) ? `<span class="tag ok">in the app</span>` : `<span class="tag warn">not in the app</span>`;
    return `<div class="bank" data-item="${esc(it.id)}">
      <div class="bank-head"><b>${esc(it.name)}</b>${status}
        ${waiting ? `<span class="tag">${waiting} change${waiting > 1 ? "s" : ""} waiting for a sync</span>` : ""}
        <span class="grow"></span><button class="small danger" data-a="delete" title="As if the bank disappeared from Plaid">Remove from Plaid</button></div>
      <div class="dim">${it.accounts.map(a => `${esc(a.name)} ••${esc(a.mask)}`).join(" · ")}</div>
      <div class="row"><span class="lbl">Connection</span><select data-a="error">${Object.entries(ERRORS).map(([k, v]) =>
        `<option value="${k}" ${it.error === k ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></div>
      <div class="addtx">
        <input data-f="merchant" list="merchantNames" placeholder="Merchant">
        <input data-f="amount" type="number" step="0.01" min="0" placeholder="Amount">
        <input data-f="date" type="date" value="${today}">
        <div class="full">
          <select data-f="kind"><option value="charge">Charge</option><option value="refund">Refund</option><option value="payment">Card payment</option></select>
          ${it.accounts.length > 1 ? `<select data-f="account">${it.accounts.map(a => `<option value="${esc(a.account_id)}">${esc(a.name)}</option>`).join("")}</select>` : ""}
          <label><input type="checkbox" data-f="pending"> Pending</label>
          <span class="grow"></span>
          <button class="primary" data-a="add">Add</button><button data-a="random">Add random</button>
        </div>
      </div>
      ${txs.length ? `<table class="txs">${txs.map(t => {
        const cents = Math.round(t.amount * 100), editing = openEdits.has(t.transaction_id);
        const acct = it.accounts.length > 1 ? ` · ${esc((it.accounts.find(a => a.account_id === t.account_id) || {}).name || "")}` : "";
        return `<tr data-tx="${esc(t.transaction_id)}">
          <td>${esc(t.merchant_name)} ${t.pending ? `<span class="tag">pending</span>` : ""}${t.seen ? "" : ` <span class="tag">new</span>`}
            <div class="muted">${esc(t.date)}${acct}${t.personal_finance_category.primary === "LOAN_PAYMENTS" ? " · card payment" : ""}</div></td>
          <td class="amt">${editing ? `<input type="number" step="0.01" data-f="edit" value="${(cents / 100).toFixed(2)}">` : (cents < 0 ? "+" + money(-cents).slice(1) : money(cents))}</td>
          <td class="act">${editing ? `<button class="small primary" data-a="saveedit">Save</button>`
            : `${t.pending ? `<button class="small" data-a="post" title="The charge posts: Plaid replaces the pending one">Post</button>` : ""}<button class="small" data-a="edit">Edit</button>`}
            <button class="small danger" data-a="remove" title="Plaid removes it (e.g. a cancelled charge)">✕</button></td></tr>`;
      }).join("")}</table>` : `<p class="empty-note">No transactions.</p>`}
    </div>`;
  }).join("");
}
let pendingBankRender = false;

function bindBanks() {
  const box = $("#banks");
  box.addEventListener("focusout", () => setTimeout(() => { if (pendingBankRender && !box.contains(document.activeElement)) renderBanks(); }, 0));
  box.addEventListener("change", e => {
    const bank = e.target.closest("[data-item]"); if (!bank) return;
    if (e.target.dataset.a === "error") { plaid.setError(bank.dataset.item, e.target.value); log(`${plaid.item(bank.dataset.item).name}: ${ERRORS[e.target.value]}`); }
  });
  box.addEventListener("keydown", e => {
    if (e.key !== "Enter") return;
    const bank = e.target.closest("[data-item]"); if (!bank) return;
    const btn = e.target.dataset.f === "edit" ? $('[data-a="saveedit"]', e.target.closest("tr")) : $('[data-a="add"]', bank);
    if (btn) { e.preventDefault(); btn.click(); }
  });
  box.addEventListener("click", e => {
    const a = e.target.dataset.a, bank = e.target.closest("[data-item]");
    if (!a || !bank || e.target.tagName !== "BUTTON") return;
    const id = bank.dataset.item, it = plaid.item(id), tx = e.target.closest("[data-tx]")?.dataset.tx;
    const f = name => $(`[data-f="${name}"]`, bank);
    document.activeElement?.blur();
    if (a === "add") {
      const merchant = f("merchant").value.trim(), amount = parseFloat(f("amount").value);
      if (!merchant || !(amount > 0)) { (merchant ? f("amount") : f("merchant")).focus(); return; }
      const kind = f("kind").value, cents = Math.round(amount * 100) * (kind === "charge" ? 1 : -1);
      const account_id = f("account") ? f("account").value : (it.accounts.find(x => x.type === "credit") || it.accounts[0]).account_id;
      plaid.addTx(id, { merchant, cents, date: f("date").value || ymd(simNow()), account_id, pending: f("pending").checked, kind });
      log(`${it.name}: added ${merchant} ${money(cents)}`);
    } else if (a === "random") {
      const t = plaid.randomTx(id);
      log(`${it.name}: added ${t.merchant_name} ${money(Math.round(t.amount * 100))}${t.pending ? " (pending)" : ""}`);
    } else if (a === "delete") {
      plaid.deleteItem(id); log(`${it.name} removed from Plaid`);
    } else if (a === "post") {
      plaid.postTx(id, tx); log(`${it.name}: pending charge posted`);
    } else if (a === "edit") {
      openEdits.add(tx); renderBanks(); $(`[data-tx="${tx}"] [data-f="edit"]`, box)?.select();
    } else if (a === "saveedit") {
      const v = parseFloat($(`[data-tx="${tx}"] [data-f="edit"]`, box).value);
      openEdits.delete(tx);
      if (Number.isFinite(v)) { plaid.editTx(id, tx, { cents: Math.round(v * 100) }); log(`${it.name}: amount changed to ${money(Math.round(v * 100))}`); }
      else renderBanks();
    } else if (a === "remove") {
      plaid.removeTx(id, tx); log(`${it.name}: transaction removed`);
    }
  });
}


// ------------------------------------------------------------------ Plaid requests and sign-in page
function describe(path, r) {
  if (path === "/transactions/sync") return `${r.added.length} added, ${r.modified.length} modified, ${r.removed.length} removed${r.has_more ? " (more)" : ""}`;
  if (path === "/link/token/get") return (r.link_sessions || []).length ? "finished" : "not finished yet";
  return "ok";
}

async function request(req, s) {
  const u = new URL(req.url);
  if (!/^production\.plaid\.com$/.test(u.host)) return undefined;
  let body = {};
  try { body = JSON.parse(req.body || "{}"); } catch (e) {}
  await sleep(200 + Math.random() * 300);
  if (s.session && s.session.ended) throw new Error("cancelled");
  if (s.settings.offline || plaid.state.offline) { log(`Plaid ${u.pathname} → no internet`, "err"); throw new Error("The Internet connection appears to be offline."); }
  const r = JSON.parse(JSON.stringify(plaid.handle(req.url, body)));
  log(`Plaid ${u.pathname} → ${r.error_code ? r.error_code : describe(u.pathname, r)}`, r.error_code ? "err" : "");
  return r;
}

// Safari.openInApp for Plaid's hosted sign-in page: a pretend one.
function safari(url, s) {
  const token = (url.match(/hosted\.plaid\.com\/link\/([^/?#]+)/) || [])[1];
  const link = token && plaid.link(token);
  if (!link) return;
  const box = s.body;
  if (link.itemId) {
    const it = plaid.item(link.itemId);
    box.innerHTML = `<div class="plaid-logo">PLAID<small>fake</small></div>
        <h3>Sign in to ${esc(it ? it.name : "your bank")} again</h3>
        <p>Reconnects this bank so syncing works again.</p>
        <button class="big" id="pContinue">Continue</button>`;
  } else {
    box.innerHTML = `<div class="plaid-logo">PLAID<small>fake</small></div>
        <h3>Connect a bank</h3>
        <p>Pick a pretend bank and accounts. Nothing real is contacted.</p>
        <select id="pBank">${BANKS.map(b => `<option>${esc(b)}</option>`).join("")}<option value="">Other…</option></select>
        <input type="text" id="pOther" placeholder="Bank name" hidden style="margin-top:8px">
        <label><input type="checkbox" id="pCredit" checked> Credit card ••1234</label>
        <label><input type="checkbox" id="pChecking"> Checking ••5678</label>
        <label><input type="checkbox" id="pSample" checked> Start with a month of charges</label>
        <button class="big" id="pConnect">Connect</button>
        <button class="big secondary" id="pCancel">Cancel sign-in</button>
        <p style="margin-top:14px;font-size:13px;color:#888">Tapping Done without finishing leaves the sign-in unfinished, like when a bank's page can't complete.</p>`;
  }
  const success = () => {
    box.innerHTML = `<div class="ok">✓</div><p style="text-align:center">Success</p>`;
    setTimeout(() => s.close(), 700);
  };
  if (link.itemId) { $("#pContinue").onclick = () => { plaid.completeLink(token, {}); success(); }; return; }
  $("#pBank").onchange = e => { $("#pOther").hidden = !!e.target.value; };
  $("#pConnect").onclick = () => {
    const accounts = [];
    if ($("#pCredit").checked) accounts.push({ name: "Credit Card", mask: "1234", type: "credit" });
    if ($("#pChecking").checked) accounts.push({ name: "Checking", mask: "5678", type: "depository" });
    if (!accounts.length) accounts.push({ name: "Credit Card", mask: "1234", type: "credit" });
    const name = $("#pBank").value || $("#pOther").value.trim() || "My Bank";
    plaid.completeLink(token, { name, accounts, sample: $("#pSample").checked });
    success();
  };
  $("#pCancel").onclick = () => { plaid.cancelLink(token); s.close(); };
}

// ------------------------------------------------------------------ the plugin
const PANELS = `
    <div class="card">
      <h2>Fake Plaid</h2>
      <div class="row" id="keysRow"></div>
      <div class="row"><label><input type="checkbox" id="optReject"> Plaid rejects keys</label></div>
      <div id="banks"></div>
      <div class="row"><button id="bankAdd">Add a connected bank</button><button id="plaidReset" class="danger">Reset all bank data</button></div>
    </div>
    <datalist id="merchantNames"></datalist>`;

export default {
  title: "Envelope Budget",
  script: "Envelope Budget",
  dataPath: "EnvelopeBudget/data.json",
  keychainPrefix: KEYCHAIN_PREFIX,
  note: "Data stays in this browser. The real Plaid is never contacted.",
  sampleLog: "Loaded sample data with a connected Chase card",
  widgets: true,
  widgetParamPlaceholder: "(all envelopes)",
  widgetParams: d => (d.envelopes || []).filter(e => !e.deleted).map(e => e.name),
  // Sample data comes with a connected card; its Keychain items are put in
  // by addConnectedBank, so none are returned here.
  sample: () => ({ data: sampleWithBank() }),
  empty: () => { resetBanks(); return { data: makeEmpty() }; },
  stats(d) {
    const live = (d.envelopes || []).filter(e => !e.deleted), b = d.bank || {};
    return `${live.length} envelopes · ${(d.expenses || []).length} expenses · ${(d.moves || []).length} moves · ${(b.inbox || []).length} in Inbox · ${(b.items || []).length} banks`;
  },
  panels: PANELS,
  css: "/app/plugin.css",
  request,
  safari,
  // Software Update's pretend release, signed with the test keys by mock/server.js.
  signRelease: async code => {
    const r = await fetch("/sign-release", { method: "POST", body: code });
    return r.ok ? r.text() : null;
  },
  init(s) {
    sim = s;
    plaid.onChange(() => renderBanks());
    bindBanks();
    $("#optReject").onchange = e => { plaid.state.rejectKeys = e.target.checked; plaid.save(); };
    $("#bankAdd").onclick = () => {
      const d = readData() || makeEmpty();
      const it = addConnectedBank(d);
      setData(d, `Connected ${it.name} with a month of charges`);
    };
    $("#plaidReset").onclick = () => {
      resetBanks();
      const d = readData();
      if (d) { d.bank = { items: [], inbox: [], ignored: [], rules: {}, ruleNames: {} }; d.expenses = (d.expenses || []).map(x => { const { plaidId, plaidCents, ...rest } = x; return rest; }); sim.writeData(d); }
      log("Reset fake Plaid, Plaid keys and the app's bank data");
      startApp();
    };
    $("#merchantNames").innerHTML = MERCHANTS.map(m => `<option value="${esc(m[0])}">`).join("");
    renderKeys();
    renderBanks();
    window.__plaid = plaid;
  },
  onDataChanged: () => renderBanks(),
  onKeychainChanged: () => { if ($("#keysRow")) renderKeys(); },
};
