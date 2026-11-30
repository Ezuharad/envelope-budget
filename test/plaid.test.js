// Bank import through Plaid, against the fake Plaid server in fakePlaid.js.
// Runs as one test because each step builds on the previous one.

const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { launchBrowser, openApp, sleep } = require("./harness");
const { makeData } = require("./fixtures");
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

test("plaid: set up, connect, sync, sort, reconnect, disconnect", async () => {
  const plaid = createFakePlaid();
  const app = await openApp(browser, { data: makeData(), plaid });
  const { page, ctx, sheet, saved, lastToast } = app;
  const inboxNames = () => page.locator('.swipe-body[data-act="sort"] .name').allInnerTexts();
  try {
    await page.click('[data-id="inbox"]');
    assert.equal(await page.locator(".empty b").innerText(), "Import from your bank");

    // Keys are checked with Plaid before saving, and stored in the Keychain.
    await page.click('.pill[data-act="banksettings"]');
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

    // Before any bank is connected: one prompt, no sub-tabs.
    assert.equal(await page.locator('[data-act="inboxview"]').count(), 0);
    assert.equal(await page.locator(".empty b").innerText(), "Connect your card");

    // Connect: hosted Plaid page opens in Safari, then the first sync runs.
    await page.click('.pill[data-act="bankconnect"]');
    await sleep(2500);
    assert.equal(ctx.safariOpened, 1);
    // Last month's charge and the card payment are skipped.
    assert.deepEqual((await inboxNames()).sort(), ["Amazon", "Shell", "Trader Joe's"]);
    assert.equal(await page.locator(".badge").innerText(), "3");

    // Sort a charge and remember the merchant.
    await page.click(`.swipe-body[data-act="sort"]:has-text("Trader Joe's")`);
    await sleep(450);
    await sheet().locator('[data-env="g"]').click();
    await sleep(450);
    let d = await saved();
    const tj = d.expenses.find(x => x.plaidId === "tj-p");
    assert.ok(tj, "sorted into Groceries");
    assert.equal(tj.env, "g");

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

    // Ignore a charge.
    await page.click('.swipe-body[data-act="sort"]:has-text("Amazon")');
    await sleep(450);
    await sheet().locator("#ignore").click();
    await sleep(400);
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

    // Banks sub-tab: disconnect (with confirmation) hides the sub-tabs again.
    await page.click('[data-act="inboxview"][data-id="banks"]');
    await page.click('[data-act="bankunlink"]');
    await sleep(450);
    await sheet().locator("#yes").click();
    await sleep(500);
    d = await saved();
    assert.equal(d.bank.items.length, 0);
    assert.equal(await page.locator('[data-act="inboxview"]').count(), 0);

    // Secrets never end up in data.json.
    const json = JSON.stringify(d);
    assert.ok(!json.includes(plaid.KEYS.secret) && !json.includes("access-token"));
    assert.deepEqual(app.errors, []);
  } finally {
    await app.close();
  }
});
