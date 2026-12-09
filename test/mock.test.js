// The interactive mock (npm run mock) still runs the app, draws the widgets
// and talks to its fake Plaid. Uses the mouse, like a person at the computer.

const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("child_process");
const path = require("path");
const { launchBrowser, sleep } = require("./harness");

let browser, server, url;
before(async () => {
  server = spawn(process.execPath, [path.join(__dirname, "..", "mock", "server.js")], { env: { ...process.env, PORT: "0" } });
  url = await new Promise((resolve, reject) => {
    let out = "";
    server.stdout.on("data", d => { out += d; const m = out.match(/http:\/\/localhost:\d+/); if (m) resolve(m[0]); });
    server.on("exit", c => reject(new Error("mock server exited " + c)));
  });
  browser = await launchBrowser();
});
after(async () => { await browser.close(); server.kill(); });

test("mock: app, widgets, fake bank data, and a bank from sign-in to sync", async () => {
  const page = await browser.newPage({ viewport: { width: 1400, height: 950 } });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  // Fresh browser storage, and the mock's clock fixed at Nov 20, 2026.
  await page.goto(url + "/sim/sim.css");   // any page of the mock, to reach its storage
  await page.evaluate(() => localStorage.setItem("sim.settings", JSON.stringify({ clock: "fixed", date: "2026-11-20", scheme: "light" })));
  await page.goto(url);
  const app = page.frameLocator(".app-frame");
  const inbox = async () => (await app.locator('.swipe-body[data-act="sort"] .name').allInnerTexts()).sort();
  try {
    // The app and all six widgets come from the real script.
    await app.locator("#envList .env").first().waitFor();
    assert.equal(await app.locator("#envList .env").count(), 5);
    await page.locator(".wg").nth(5).waitFor();
    assert.equal(await page.locator(".wg").count(), 6);
    assert.equal(await page.locator(".wg-err").count(), 0);

    // Sample data comes with a connected card. The app syncs it on launch:
    // the remembered merchant is sorted automatically, the card payment skipped.
    assert.match(await page.locator(".bank").innerText(), /Chase[\s\S]*in the app/);
    await page.waitForFunction(() => /4 in Inbox/.test(document.querySelector("#stats").textContent));
    await app.locator('[data-act="tab"][data-id="arch"]').click();
    await app.locator('[data-act="expview"][data-id="inbox"]').click();
    assert.deepEqual(await inbox(), ["Amazon", "Netflix", "Sweetgreen", "Target"]);
    const d = await page.evaluate(() => __sim.readData());
    assert.ok(d.expenses.some(x => x.title === "Trader Joe's" && x.cents === 3862 && x.env === "g"), "auto-sorted");
    assert.ok(d.expenses.filter(x => x.plaidId).length > 10, "earlier card charges are already sorted");

    // The card's monthly charges show as subscriptions.
    await app.locator('[data-act="settings"]').click();
    await app.locator(".layer #rules").click();
    await app.locator('.layer [data-mview="subs"]').click();
    assert.deepEqual((await app.locator(".layer #subList .sub-row .name").allInnerTexts()).sort(), ["Spotify", "iCloud+"]);
    for (let i = 0; i < 2; i++) {
      await app.locator(".layer:not(.closing)").last().locator("#done").click();
      await page.waitForTimeout(400);
    }

    // Another bank through the fake sign-in page.
    await app.locator('[data-act="settings"]').click();                // Settings → Accounts → Banks
    await app.locator(".layer #accts").click();
    await app.locator('.layer [data-act="acctview"][data-id="banks"]').click();
    await app.locator('.layer [data-act="bankconnect"]').click();      // Connect Another
    await page.selectOption("#pBank", "Wells Fargo");
    await page.click("#pConnect");
    await app.locator(".layer #imp").click({ timeout: 10000 });          // import its charges
    await page.locator(".bank").nth(1).getByText("in the app").waitFor({ timeout: 10000 });
    await page.locator("#log").getByText("9 added").waitFor({ timeout: 10000 });   // its first sync
    await app.locator('[data-act="tab"][data-id="arch"]').click();
    await app.locator('[data-act="expview"][data-id="inbox"]').click();
    await app.locator('.swipe-body[data-act="sort"]:has-text("Chipotle")').waitFor({ timeout: 10000 });
    assert.match(await page.locator(".bank").nth(1).innerText(), /Wells Fargo/);

    // Add a charge in the panel, then pull down in the Inbox with the mouse.
    const bank = page.locator(".bank").first();
    await bank.locator('[data-f="merchant"]').fill("Home Depot");
    await bank.locator('[data-f="amount"]').fill("23.10");
    await bank.locator('[data-a="add"]').click();
    const box = await page.locator(".app-frame").boundingBox();
    const x = box.x + 180, y = box.y + 320;
    await page.mouse.move(x, y); await page.mouse.down();
    for (let i = 1; i <= 10; i++) { await page.mouse.move(x, y + i * 16); await sleep(16); }
    await page.mouse.up();
    await app.locator('.swipe-body[data-act="sort"]:has-text("Home Depot")').waitFor({ timeout: 10000 });

    // A bank added from the panel, without the sign-in page.
    await page.click("#bankAdd");
    await page.waitForFunction(() => /3 banks/.test(document.querySelector("#stats").textContent));
    assert.equal(await page.locator(".bank").count(), 3);

    assert.deepEqual(errors, []);
    assert.equal(await page.locator("#banner").isVisible(), false);
  } finally {
    await page.close();
  }
});

test("mock: Software Update installs the pretend release only when it's signed", async () => {
  const page = await browser.newPage({ viewport: { width: 1400, height: 950 } });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const open = async settings => {
    await page.goto(url + "/sim/sim.css");
    await page.evaluate(s => { localStorage.clear(); localStorage.setItem("sim.settings", JSON.stringify({ clock: "fixed", date: "2026-11-20", scheme: "light", ...s })); }, settings);
    await page.goto(url);
    const app = page.frameLocator(".app-frame");
    await app.locator("#envList .env").first().waitFor();
    await app.locator('[data-act="settings"]').first().click();
    return app;
  };
  try {
    let app = await open({ unsignedRelease: true });
    await app.locator("#updval", { hasText: "Not signed" }).waitFor({ timeout: 10000 });
    assert.equal(await page.locator("#optUnsigned").isChecked(), true);

    app = await open({});
    await app.locator("#updval", { hasText: "available" }).waitFor({ timeout: 15000 });
    await app.locator("#update").click();
    await app.locator(".layer #yes").click();
    await app.getByText(/is installed/).waitFor({ timeout: 20000 });   // checking both signatures can be slow on a busy machine
    assert.match(await page.locator("#log").innerText(), /Wrote Envelope Budget\.js/);
    assert.deepEqual(errors, []);
  } finally {
    await page.close();
  }
});
