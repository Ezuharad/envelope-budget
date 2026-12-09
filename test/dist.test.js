// dist/Envelope Budget.js (the copy to paste into Scriptable) is src/ bundled
// without comments: it must be up to date and behave exactly like the bundle
// with comments that the other tests run.

const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const { launchBrowser, openApp, buildWidget, sleep, SCRIPT_PATH, DIST_PATH, readScript } = require("./harness");
const { makeData } = require("./fixtures");
const { build } = require("../scripts/build");

let browser;
before(async () => { browser = await launchBrowser(); });
after(async () => { await browser.close(); });

test("dist: up to date with the source, and has no comments", () => {
  const dist = fs.readFileSync(DIST_PATH, "utf8");
  assert.equal(dist, build(), "run npm run build");
  assert.ok(!/^\s*\/\/(?! icon-| Gudget \d| Includes noble-)/m.test(dist), "no comment lines but the icon, stamp and licence lines");
  assert.ok(dist.length < readScript(SCRIPT_PATH).length);
});

// Every screen's HTML, from the given copy of the app.
async function screens(script) {
  const data = makeData();
  data.bank = { items: [], inbox: [{ id: "c1", item_id: "i", account_id: "a", merchant: "Cafe", cents: 450, date: "2026-11-19", pending: true }],
    ignored: [], rules: { cafe: "f" }, ruleNames: { cafe: "Cafe" } };
  const app = await openApp(browser, { data, script });
  const { page } = app, out = {};
  try {
    const grab = async k => { await sleep(150); out[k] = await page.evaluate(() => {
      const b = document.body.cloneNode(true);
      b.querySelectorAll("script").forEach(x => x.remove());   // the page's own code (which has comments in src)
      return b.innerHTML.replace(/ style="[^"]*transform[^"]*"/g, "");
    }); };
    await grab("envelopes");
    for (const v of ["burn", "cal", "area"]) { await page.click('[data-act="tab"][data-id="hist"]'); await page.click(`[data-act="hview"][data-id="${v}"]`); await grab("history-" + v); }
    await page.click('[data-act="tab"][data-id="arch"]');
    for (const v of ["inbox", "archive", "trash"]) { await page.click(`[data-act="expview"][data-id="${v}"]`); await grab("expenses-" + v); }
    await page.fill("#q", "gro"); await grab("search");
    await page.click('.title-row [data-act="settings"]'); await grab("settings");
    assert.deepEqual(app.errors, []);
  } finally { await app.close(); }
  return out;
}

test("dist: every screen and widget comes out exactly the same as from the source", async () => {
  const [a, b] = [await screens(SCRIPT_PATH), await screens(DIST_PATH)];
  for (const k of Object.keys(a)) assert.equal(b[k], a[k], k);
  for (const family of ["small", "medium", "large", "accessoryRectangular"]) {
    const w = async script => JSON.stringify(await buildWidget({ data: makeData(), family, script }));
    assert.equal(await w(DIST_PATH), await w(SCRIPT_PATH), family);
  }
});
