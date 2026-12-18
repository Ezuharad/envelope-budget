// Bank import through Plaid, against the fake Plaid server in fakePlaid.js.
// Runs as one test because each step builds on the previous one.

const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { launchBrowser, openApp, sleep } = require("./harness");
const { makeData, FIXED_NOW } = require("./fixtures");
const { createFakePlaid } = require("./fakePlaid");

let browser;
before(async () => { browser = await launchBrowser(); });
after(async () => { await browser.close(); });

// Pull down at the top of the Inbox to sync.
async function pullToSync(page, distance = 140) {
  await page.evaluate(async d => {
    const el = document.querySelector("#view");
    const t = y => new Touch({ identifier: 1, target: el, clientX: 200, clientY: y });
    const fire = (type, y) => el.dispatchEvent(new TouchEvent(type, {
      bubbles: true, cancelable: true, touches: type === "touchend" ? [] : [t(y)], changedTouches: [t(y)] }));
    fire("touchstart", 200);
    for (let i = 1; i <= 7; i++) { fire("touchmove", 200 + d * i / 7); await new Promise(r => setTimeout(r, 16)); }
    fire("touchend", 200 + d);
  }, distance);
  await sleep(900);
}

// Slide a row left with a finger.
async function swipeLeft(page, selector, distance) {
  await page.evaluate(async ({ selector, distance }) => {
    const el = document.querySelector(selector), r = el.getBoundingClientRect();
    const y = r.top + r.height / 2, x0 = r.right - 20;
    const t = x => new Touch({ identifier: 1, target: el, clientX: x, clientY: y });
    const fire = (type, x) => el.dispatchEvent(new TouchEvent(type, {
      bubbles: true, cancelable: true, touches: type === "touchend" ? [] : [t(x)], changedTouches: [t(x)] }));
    fire("touchstart", x0);
    for (let i = 1; i <= 8; i++) { fire("touchmove", x0 - distance * i / 8); await new Promise(r => setTimeout(r, 16)); }
    fire("touchend", x0 - distance);
  }, { selector, distance });
  await new Promise(r => setTimeout(r, 400));
}

test("plaid: set up, connect, sync, sort, reconnect, disconnect", async () => {
  const plaid = createFakePlaid();
  const app = await openApp(browser, { data: makeData(), plaid });
  const { page, ctx, sheet, saved, lastToast, openAccounts, accounts } = app;
  const inboxNames = () => page.locator('.swipe-body[data-act="sort"] .name').allInnerTexts();
  try {
    await page.click('[data-act="tab"][data-id="arch"]');
    await page.click('[data-act="expview"][data-id="inbox"]');
    assert.equal(await page.locator(".empty b").innerText(), "Import from your bank");

    // Keys are checked with Plaid before saving, and stored in the Keychain.
    await page.click('.pill[data-act="plaidkeys"]');
    await sleep(450);
    await sheet().locator("#cid").fill(plaid.KEYS.client_id);
    await sheet().locator("#sec").fill("wrong");
    await sheet().locator("#savekeys").click();
    await sleep(400);
    assert.match(lastToast(), /invalid client_id or secret/);
    await sheet().locator("#sec").fill(plaid.KEYS.secret);
    await sheet().locator("#savekeys").click();
    await sleep(600);
    assert.deepEqual(Object.keys(ctx.keychain).sort(),
      ["envbudget.plaid.client_id", "envbudget.plaid.env", "envbudget.plaid.secret"]);

    // Before any bank is connected: one prompt.
    assert.equal(await page.locator(".empty b").innerText(), "Connect your card");

    // Connect: hosted Plaid page opens in Safari, then the first sync runs.
    await page.click('.pill[data-act="bankconnect"]');
    // Asked whether to import its charges (it can't be dismissed without picking).
    await page.locator(".layer #imp").waitFor({ timeout: 5000 });
    assert.match(await page.locator(".layer .as-msg").innerText(), /Import charges from Lakeside Credit Union\?/);
    await page.locator(".layer .backdrop").click({ force: true });
    await sleep(300);
    assert.equal(await page.locator(".layer:not(.closing) #imp").count(), 1, "still asking");
    await page.locator(".layer #imp").click();
    await sleep(2500);
    assert.equal(ctx.safariOpened, 1);
    assert.equal((await saved()).bank.items[0].institution_id, "ins_lakeside");
    // Last month's charge and the card payment are skipped.
    assert.deepEqual((await inboxNames()).sort(), ["Amazon", "Shell", "Trader Joe's"]);
    assert.equal(await page.locator(".badge").innerText(), "3");

    // Sort a charge and remember the merchant (the switch starts off).
    await page.click(`.swipe-body[data-act="sort"]:has-text("Trader Joe's")`);
    await sleep(450);
    assert.equal(await sheet().locator("#remember").isChecked(), false);
    await sheet().locator(".toggle").click();
    await sheet().locator('[data-env="g"]').click();
    await sleep(450);
    let d = await saved();
    const tj = d.expenses.find(x => x.plaidId === "tj-p");
    assert.ok(tj, "sorted into Groceries");
    assert.equal(tj.env, "g");
    assert.deepEqual(d.bank.logos, { shell: "https://plaid-merchant-logos.plaid.com/shell.png" }, "a merchant's logo is remembered");

    // Next sync: the pending charge posts (new id and amount), Shell changes.
    await pullToSync(page);
    d = await saved();
    const posted = d.expenses.find(x => x.id === tj.id);
    assert.equal(posted.plaidId, "tj");
    assert.equal(posted.cents, 3150);
    assert.equal(d.bank.inbox.find(x => x.id === "shell").cents, 4600);

    // A new charge from a remembered merchant is sorted automatically.
    await pullToSync(page);
    assert.match(lastToast(), /1 sorted automatically/);
    d = await saved();
    assert.equal(d.expenses.filter(x => x.title === "Trader Joe's").length, 2);

    // Move a charge to the Trash from its sheet.
    await page.click('.swipe-body[data-act="sort"]:has-text("Amazon")');
    await sleep(450);
    assert.equal(await sheet().locator("#totrash").innerText(), "Move to Trash");
    await sheet().locator("#totrash").click();
    await sleep(400);
    assert.deepEqual(await inboxNames(), ["Shell"]);

    // Swipe left to delete a charge: it goes to the Trash too, and a sync won't bring it back.
    await swipeLeft(page, '.swipe[data-kind="inbox"] .swipe-body', 120);
    assert.ok(await page.locator('.swipe[data-kind="inbox"].open .swipe-del').isVisible(), "Delete shows behind the row");
    await page.click('.swipe[data-kind="inbox"] .swipe-del .sd');
    await sleep(700);
    assert.deepEqual(await inboxNames(), []);
    d = await saved();
    assert.ok(d.bank.ignored.includes("shell"));
    assert.equal(d.bank.inbox.length, 0);
    assert.deepEqual(d.trash.map(t => t.item.id).sort(), ["amz", "shell"]);

    // Trash: swipe left to restore.
    await page.click('[data-act="expview"][data-id="trash"]');
    const trashNames = () => page.locator('.swipe-body[data-act="trashitem"] .name').allInnerTexts();
    assert.deepEqual(await trashNames(), ["Amazon", "Shell"]);
    await swipeLeft(page, '.swipe[data-kind="trash"][data-id="shell"] .swipe-body', 120);
    assert.equal(await page.locator('.swipe[data-kind="trash"].open .swipe-del').getAttribute("aria-label"), "Restore");
    await page.click('.swipe[data-kind="trash"][data-id="shell"] .swipe-del .sd');
    await sleep(700);
    assert.deepEqual(await trashNames(), ["Amazon"]);
    d = await saved();
    assert.ok(d.bank.inbox.some(r => r.id === "shell") && !d.bank.ignored.includes("shell"));

    // Tap for its sheet: delete it permanently (it still never comes back).
    await page.click('.swipe-body[data-act="trashitem"]:has-text("Amazon")');
    await sleep(450);
    await sheet().locator("#purge").click();
    await sleep(600);
    await sheet().locator("#yes").click();
    await sleep(400);
    d = await saved();
    assert.equal(d.trash.length, 0);
    assert.ok(d.bank.ignored.includes("amz"));
    assert.match(await page.locator("#view").innerText(), /Trash is empty/);
    await page.click('[data-act="expview"][data-id="inbox"]');
    assert.deepEqual(await inboxNames(), ["Shell"]);

    // A short pull doesn't sync.
    const before = app.toasts.length;
    await pullToSync(page, 40);
    assert.equal(app.toasts.length, before);

    // The bank asks for sign-in again: a banner offers Reconnect.
    plaid.state.syncError = { error_code: "ITEM_LOGIN_REQUIRED", error_message: "login changed" };
    await pullToSync(page);
    assert.equal(await page.locator('[data-act="bankreconnect"]').count(), 1);
    plaid.state.syncError = null;
    await page.click('[data-act="bankreconnect"]');
    await sleep(2500);
    assert.equal(await page.locator('[data-act="bankreconnect"]').count(), 0);

    // Plaid can't find the bank's accounts any more (NO_ACCOUNTS): no charges
    // come in, so it's never "Up to date": a red dot and a banner with Add Accounts.
    const gearDot = () => page.locator('[data-act="settings"] .badge.dot').count();
    assert.equal(await gearDot(), 0);
    plaid.state.syncError = { error_code: "NO_ACCOUNTS", error_message: "No valid accounts were found at the financial institution." };
    await pullToSync(page);
    assert.equal(lastToast(), "Lakeside Credit Union couldn't sync");
    assert.match(await page.locator(".banner").innerText(), /Lakeside Credit Union\s*Needs you to pick its accounts again/);
    assert.equal(await gearDot(), 1);
    plaid.state.syncError = null;
    plaid.state.pickerAddsCard = false;   // the same card is picked again
    await page.click('[data-act="bankaddaccts"]');
    await sleep(2500);
    assert.equal(plaid.state.pickerOpened, 1, "Plaid's account picker for that bank");
    assert.deepEqual(Object.keys((await saved()).bank.items[0].accounts), ["acc1"]);
    plaid.state.pickerAddsCard = true;
    assert.equal(await page.locator(".banner").count(), 0);
    assert.equal(await gearDot(), 0);
    // An error that passes by itself (no internet): said in the toast, but no dot or banner.
    plaid.state.syncError = { error_code: "INSTITUTION_DOWN", error_message: "The bank is down." };
    await pullToSync(page);
    assert.equal(lastToast(), "Lakeside Credit Union couldn't sync");
    assert.equal(await gearDot(), 0);
    assert.equal(await page.locator(".banner").count(), 0);
    plaid.state.syncError = null;
    await pullToSync(page);

    // Settings → Accounts: balances from the sync; a card's amount owed and limit.
    d = await saved();
    assert.deepEqual(d.bank.items[0].accounts.acc1.bal, { current: 41230, available: 458770, limit: 500000 });
    // Opening it syncs when the last sync is over 5 minutes old (there's no pull to sync there).
    const calls = () => plaid.state.calls.length;
    await page.clock.fastForward("06:00");
    const c0 = calls();
    await openAccounts();
    await sleep(800);
    assert.ok(calls() > c0, "synced on opening");
    assert.equal(await accounts().locator("#aspin").isVisible(), false, "the spinner goes once it's done");
    await accounts().locator("#done").click();
    await sleep(400);
    const c1 = calls();
    await openAccounts();
    await sleep(500);
    assert.equal(calls(), c1, "not again right after");
    assert.equal(await accounts().locator(".hero-amt").innerText(), "-$412.30", "After Cards: no cash, $412.30 owed");
    assert.match(await page.locator('.acct-row[data-id="item1:acc1"]').innerText(), /Mastercard[\s\S]*Lakeside Credit Union\s*· \$5,000 limit[\s\S]*\$412\.30/);
    // Left out of the totals from its page, and given a nickname.
    await page.click('.acct-row[data-id="item1:acc1"]');
    await sleep(450);
    await sheet().locator("#nick").fill("Groceries Card");
    assert.equal(await sheet().locator(".sheet-title").innerText(), "Groceries Card");
    await sheet().locator("label:has(#tot)").click();
    await sleep(300);
    assert.equal((await saved()).bank.items[0].accounts.acc1.total, false);
    await sheet().locator("#done").click();
    await sleep(400);
    assert.equal(await accounts().locator(".hero-amt").innerText(), "$0.00");
    assert.match(await page.locator(".acct-row.out").innerText(), /Groceries Card[\s\S]*Not in totals/);

    // Accounts → Banks: the bank, with its accounts under it.
    const openBanks = () => openAccounts("banks");
    // Close sheets until n are open (2: back to Accounts, over Settings).
    const closeSheets = async (n = 2) => {
      while (await page.locator(".layer:not(.closing)").count() > n) {
        await page.locator(".layer:not(.closing)").last().locator("#done").click();
        await sleep(400);
      }
    };
    await openBanks();
    assert.match(await page.locator(".bank-card").innerText(), /Lakeside Credit Union[\s\S]*Groceries Card[\s\S]*Credit card ••1234/);

    // An account opens the account's page (no Disconnect there), not the bank's.
    await page.locator(".bank-card .acct").first().click();
    await sleep(450);
    assert.match(await sheet().locator(".sheet-title").innerText(), /Groceries Card/);
    assert.equal(await sheet().locator("#unlink").count(), 0, "no Disconnect on an account's page");
    await sheet().locator("#done").click();
    await sleep(400);

    // The bank's page: its accounts (hiding and importing are on each account's own page).
    await page.locator(".bank-card .conn").click();
    await sleep(450);
    assert.match(await sheet().innerText(), /Accounts[\s\S]*Groceries Card/i);
    assert.equal(await sheet().locator('input[type="checkbox"]').count(), 0, "no switches on the bank's page");
    // Importing is turned off on the account's own page.
    await closeSheets();
    await page.locator(".bank-card .acct").first().click();
    await sleep(450);
    await sheet().locator("label:has(#imp)").click();
    await sleep(300);
    d = await saved();
    assert.equal(d.bank.items[0].accounts.acc1.noImport, true);
    assert.equal(await page.locator(".bank-card .acct").first().locator('[aria-label="Not importing"]').count(), 1, "an icon on the account");
    assert.doesNotMatch(await page.locator(".bank-card .conn").innerText(), /Not importing/, "not on the bank");
    const syncs = () => plaid.state.calls.filter(c => c === "/transactions/sync").length;
    const balanceCalls = () => plaid.state.calls.filter(c => c === "/accounts/get").length;
    const n0 = syncs(), b0 = balanceCalls();
    plaid.state.balance = 99.5;
    await closeSheets(0);
    await pullToSync(page);     // in the Inbox
    assert.equal(syncs(), n0, "no charges imported while importing is off");
    assert.ok(balanceCalls() > b0, "but its balances still update");
    assert.equal((await saved()).bank.items[0].accounts.acc1.bal.current, 9950);
    assert.equal((await saved()).bank.items[0].accounts.acc1.total, false, "Count in Totals kept through a sync");
    assert.equal((await saved()).bank.items[0].accounts.acc1.nick, "Groceries Card", "nickname kept through a sync");
    assert.equal(lastToast(), "Up to date");

    // Connecting the same bank again is undone (it would double every charge).
    // (Here importing is off, so the syncs below only fetch balances.)
    await openBanks();
    await accounts().locator('[data-act="bankconnect"]').click();
    await sleep(2500);
    assert.match(await page.locator(".layer .as-msg").innerText(), /Lakeside Credit Union is already connected/);
    assert.equal(await page.locator(".layer:not(.closing) #imp").count(), 0, "not asked about importing");
    assert.deepEqual((await saved()).bank.items.map(i => i.item_id), ["item1"]);
    assert.ok(plaid.state.calls.includes("/item/remove"), "the new connection is removed at Plaid");
    assert.ok(!ctx.keychain["envbudget.plaid.token.item2"], "and its key forgotten");
    // It offers to add accounts to the existing connection instead: Plaid's account picker.
    const shown = app.toasts.length;
    await page.locator(".layer #add").click();
    await sleep(2500);
    assert.ok(app.toasts.slice(shown).includes("Accounts updated"), app.toasts.slice(shown).join(" | "));
    const after = await saved();
    assert.deepEqual(Object.keys(after.bank.items[0].accounts).sort(), ["acc1", "acc2"], "the new card is added to the same bank");
    assert.equal(after.bank.items.length, 1);
    // Back on, then disconnect from the bank's page (with confirmation).
    // (The added card came in off too, like the rest of this bank.)
    assert.equal(after.bank.items[0].accounts.acc2.noImport, true);
    await openBanks();
    await page.locator(".bank-card .acct").first().click();
    await sleep(450);
    await sheet().locator("label:has(#imp)").click();
    await sleep(600);
    assert.equal((await saved()).bank.items[0].accounts.acc1.noImport, undefined);
    assert.ok(syncs() > n0, "syncs again when turned back on");
    await closeSheets();
    await page.locator(".bank-card .conn").click();
    await sleep(450);
    await sheet().locator("#unlink").click();
    await sleep(500);
    await sheet().locator("#yes").click();
    await sleep(500);
    d = await saved();
    assert.equal(d.bank.items.length, 0);
    assert.match(await accounts().innerText(), /No banks connected/);
    await closeSheets(0);
    await page.click('[data-act="tab"][data-id="arch"]');
    await page.click('[data-act="expview"][data-id="inbox"]');
    assert.equal(await page.locator(".empty b").innerText(), "Connect your card");

    // Secrets never end up in data.json.
    const json = JSON.stringify(d);
    assert.ok(!json.includes(plaid.KEYS.secret) && !json.includes("access-token"));
    assert.deepEqual(app.errors, []);
  } finally {
    await app.close();
  }
});

test("plaid: connecting from Settings → Accounts: Only Show Balances stays there, Import Charges goes to the Inbox", async () => {
  for (const pick of ["bal", "imp"]) {
    const plaid = createFakePlaid();
    const keychain = { "envbudget.plaid.client_id": plaid.KEYS.client_id, "envbudget.plaid.secret": plaid.KEYS.secret, "envbudget.plaid.env": "production" };
    const app = await openApp(browser, { data: makeData(), plaid, keychain });
    const { page, accounts, openAccounts } = app;
    try {
      await openAccounts("banks");
      await accounts().locator('[data-act="bankconnect"]').click();
      await page.locator(`.layer #${pick}`).waitFor({ timeout: 5000 });
      await page.locator(`.layer #${pick}`).click();
      await sleep(2500);    // its first sync
      if (pick === "bal") {
        assert.equal(await accounts().count(), 1, "Accounts stays open");
        assert.equal(await accounts().locator('[data-act="acctview"].on').getAttribute("data-id"), "accounts", "on its balances");
        assert.match(await accounts().locator(".acct-row").first().innerText(), /Mastercard/);
      } else {
        assert.equal(await page.locator(".layer:not(.closing)").count(), 0, "every sheet closes");
        assert.equal(await page.locator("#tabbar .on").getAttribute("data-id"), "arch");
        assert.equal(await page.locator('[data-act="expview"].on').getAttribute("data-id"), "inbox");
        assert.ok(await page.locator('.swipe-body[data-act="sort"]').count() > 0, "its charges are waiting");
      }
      assert.deepEqual(app.errors, []);
    } finally { await app.close(); }
  }
});

// A bank gave its accounts new ids, Plaid lost them (NO_ACCOUNTS), and Add
// Accounts brought them back under the new ids: each new account takes its
// old twin's place (same type and last four digits) with its settings.
test("plaid: accounts back under new ids replace their old copies, keeping their settings", async () => {
  const row = (id, account_id) => ({ id, item_id: "it", account_id, merchant: "Cafe", cents: 500, date: "2026-11-18", pending: false });
  const data = makeData();
  data.bank = {
    items: [{ item_id: "it", name: "Bank", since: "2026-10-01", cursor: "c0", lastSync: 0, error: null, accounts: {
      card: { name: "Card", mask: "1111", type: "credit", nick: "Groceries Card", total: false },
      chk: { name: "Checking", mask: "2222", type: "depository", noImport: true, hidden: true },
      sav: { name: "Savings", mask: "3333", type: "depository", noImport: true },
      // What the sync after Add Accounts left (before 2.16.2): the new copies, with default settings.
      card2: { name: "Card", mask: "1111", type: "credit" },
      chk2: { name: "Checking", mask: "2222", type: "depository" },
    } }],
    inbox: [row("old1", "card"), row("dup1", "card2")], ignored: [], rules: {}, ruleNames: {},
    acctOrder: ["it:chk", "it:card", "it:card2"],
  };
  const acct = (account_id, name, mask, type) => ({ account_id, name, mask, type, balances: { current: 1, available: 1, limit: null } });
  const tx = (id, account_id) => ({ transaction_id: id, account_id, amount: 7, date: "2026-11-19", authorized_date: "2026-11-19",
    merchant_name: "Shop " + id, name: "SHOP", pending: false, pending_transaction_id: null, personal_finance_category: { primary: "GENERAL_MERCHANDISE", detailed: "X" } });
  const plaid = {
    KEYS: {}, state: { calls: [] },
    handle(url) {
      const path = url.replace(/^https:\/\/\w+\.plaid\.com/, "");
      this.state.calls.push(path);
      if (path === "/accounts/get") return { accounts: [acct("card2", "Card", "1111", "credit"), acct("chk2", "Checking", "2222", "depository"), acct("sav2", "Savings", "3333", "depository")] };
      if (path !== "/transactions/sync") return {};
      return { added: [tx("a", "card2"), tx("b", "chk2"), tx("c", "sav2")], modified: [], removed: [], next_cursor: "c1", has_more: false, accounts: [] };
    },
  };
  const keychain = { "envbudget.plaid.client_id": "id", "envbudget.plaid.secret": "secret", "envbudget.plaid.env": "production",
    "envbudget.plaid.items": '["it"]', "envbudget.plaid.token.it": "tok" };
  const app = await openApp(browser, { data, plaid, keychain });
  try {
    await sleep(1500);   // the sync on launch
    const b = (await app.saved()).bank, a = b.items[0].accounts;
    assert.deepEqual(Object.keys(a).sort(), ["card2", "chk2", "sav2"], "one copy of each");
    assert.equal(a.card2.nick, "Groceries Card");
    assert.equal(a.card2.total, false);
    assert.equal(a.card2.noImport, undefined);
    assert.equal(a.chk2.noImport, true, "Import Charges stays off");
    assert.equal(a.chk2.hidden, true);
    assert.equal(a.sav2.noImport, true, "also for one that wasn't added yet");
    assert.deepEqual(b.inbox.map(r => [r.id, r.account_id]).sort(), [["a", "card2"], ["dup1", "card2"], ["old1", "card2"]],
      "the old account's charges move over; only the card's new charge came in (the others don't import)");
    assert.deepEqual(b.acctOrder, ["it:chk2", "it:card2"], "its place in your order");
    assert.deepEqual(app.errors, []);
  } finally { await app.close(); }
});

test("plaid: merchants sent to the Trash, Trash empties after 30 days, Inbox grouped by month", async () => {
  const DAY = 864e5, row = (id, merchant, date, extra = {}) => ({ id, item_id: "it", account_id: "acc1", merchant, cents: 500, date, pending: false, ...extra });
  const data = makeData();
  data.bank = {
    items: [{ item_id: "it", name: "Card", since: "2026-10-01", cursor: "", accounts: { acc1: { name: "Card", mask: "1", type: "credit" } }, lastSync: 0, error: null }],
    inbox: [row("n1", "Cafe", "2026-11-18"), row("o1", "Bakery", "2026-10-30")],
    ignored: ["old", "recent"], rules: { spotify: "trash" }, ruleNames: { spotify: "Spotify" },
    trash: [row("old", "Old Shop", "2026-10-10", { trashedAt: FIXED_NOW - 31 * DAY }), row("recent", "New Shop", "2026-11-10", { trashedAt: FIXED_NOW - 2 * DAY })],
  };
  // A Plaid that sends one charge from Spotify.
  const plaid = {
    KEYS: {}, state: { calls: [] },
    handle(url) {
      const path = url.replace(/^https:\/\/\w+\.plaid\.com/, "");
      this.state.calls.push(path);
      if (path !== "/transactions/sync") return {};
      return { added: [{ transaction_id: "sp1", account_id: "acc1", amount: 11.99, date: "2026-11-19", authorized_date: "2026-11-19",
          merchant_name: "Spotify", name: "SPOTIFY", pending: false, pending_transaction_id: null,
          personal_finance_category: { primary: "ENTERTAINMENT", detailed: "ENTERTAINMENT_MUSIC" } }],
        modified: [], removed: [], next_cursor: "c1", has_more: false, accounts: [{ account_id: "acc1", name: "Card", mask: "1", type: "credit" }] };
    },
  };
  const keychain = { "envbudget.plaid.client_id": "id", "envbudget.plaid.secret": "secret", "envbudget.plaid.env": "production",
    "envbudget.plaid.items": '["it"]', "envbudget.plaid.token.it": "tok" };
  const app = await openApp(browser, { data, plaid, keychain });
  const { page } = app;
  try {
    await sleep(1500);   // the sync on launch
    const d = await app.saved();
    assert.deepEqual(d.trash.map(t => t.item.id).sort(), ["recent", "sp1"], "Spotify went to the Trash; the 31-day-old charge is gone");
    assert.equal(d.bank.trash, undefined, "the old place for the Trash is moved over");
    assert.ok(d.bank.ignored.includes("sp1") && d.bank.ignored.includes("old"));
    assert.deepEqual(d.bank.inbox.map(r => r.id).sort(), ["n1", "o1"]);
    assert.match(app.lastToast(), /1 sent to Trash/);

    // Inbox and Trash: charges under month headings.
    await page.click('[data-act="tab"][data-id="arch"]');
    await page.click('[data-act="expview"][data-id="inbox"]');
    const headings = () => page.$$eval("#view .section-title", els => els.map(e => e.textContent));
    assert.deepEqual(await headings(), ["November 2026", "October 2026"]);
    await page.click('[data-act="expview"][data-id="trash"]');
    assert.deepEqual(await headings(), ["November 2026"]);
    assert.deepEqual(await page.locator('.swipe-body[data-act="trashitem"] .name').allInnerTexts(), ["Spotify", "New Shop"]);
    assert.deepEqual(app.errors, []);
  } finally {
    await app.close();
  }
});

test("plaid: a saved cursor Plaid rejects is dropped, and the bank syncs from the start", async () => {
  const data = makeData();
  data.bank = {
    items: [{ item_id: "it", name: "Card", since: "2026-11-01", cursor: "not-a-plaid-cursor", accounts: { acc1: { name: "Card", mask: "1", type: "credit" } }, lastSync: 0, error: null }],
    inbox: [{ id: "a1", item_id: "it", account_id: "acc1", merchant: "Cafe", cents: 500, date: "2026-11-18", pending: false }],
    ignored: ["gone"], rules: {}, ruleNames: {},
  };
  const tx = (id, merchant, cents) => ({ transaction_id: id, account_id: "acc1", amount: cents / 100, date: "2026-11-19", authorized_date: "2026-11-19",
    merchant_name: merchant, name: merchant, pending: false, pending_transaction_id: null, personal_finance_category: { primary: "FOOD_AND_DRINK", detailed: "FOOD_AND_DRINK_COFFEE" } });
  const cursors = [];
  const plaid = {
    KEYS: {}, state: { calls: [] },
    handle(url, b) {
      const path = url.replace(/^https:\/\/\w+\.plaid\.com/, "");
      if (path !== "/transactions/sync") return {};
      cursors.push(b.cursor === undefined ? "(none)" : b.cursor);
      if (b.cursor && b.cursor !== "good-1")
        return { error_type: "INVALID_REQUEST", error_code: "INVALID_FIELD", error_message: "cursor must be a properly formatted string" };
      if (b.cursor === "good-1") return { added: [], modified: [], removed: [], next_cursor: "good-1", has_more: false, accounts: [] };
      // From the start: everything again, including what the app already has or ignores.
      return { added: [tx("a1", "Cafe", 500), tx("gone", "Old Shop", 700), tx("n1", "Bakery", 900)],
        modified: [], removed: [], next_cursor: "good-1", has_more: false, accounts: [{ account_id: "acc1", name: "Card", mask: "1", type: "credit" }] };
    },
  };
  const keychain = { "envbudget.plaid.client_id": "id", "envbudget.plaid.secret": "secret", "envbudget.plaid.env": "production",
    "envbudget.plaid.items": '["it"]', "envbudget.plaid.token.it": "tok" };
  const app = await openApp(browser, { data, plaid, keychain });
  try {
    await sleep(1500);   // the sync on launch
    const d = await app.saved();
    assert.deepEqual(cursors.slice(0, 2), ["not-a-plaid-cursor", "(none)"], "rejected, then from the start");
    const it = d.bank.items[0];
    assert.equal(it.error, null, "no error under the bank");
    assert.equal(it.cursor, "good-1", "Plaid's new cursor is saved");
    assert.deepEqual(d.bank.inbox.map(r => r.id).sort(), ["a1", "n1"], "nothing doubled up; the ignored charge stays out");
  } finally { await app.close(); }
});
