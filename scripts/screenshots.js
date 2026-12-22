// Saves screenshots of the main screens (light and dark, iPhone 13 mini size)
// to screenshots/, using the sample data from test/fixtures.js.
//
//   npm run screenshots

const fs = require("fs");
const path = require("path");
const { launchBrowser, openApp, buildWidget, widgetToHTML, sleep } = require("../test/harness");
const { makeData, withSavings } = require("../test/fixtures");

const OUT = path.join(__dirname, "..", "screenshots");

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await launchBrowser();
  const shots = [];
  for (const scheme of ["light", "dark"]) {
    const data = withSavings();
    data.moves = [{ id: "m1", from: "f", to: "g", cents: 5000, note: "", ts: data.expenses[3].ts }];
    const app = await openApp(browser, { data, colorScheme: scheme });
    const { page, sheet } = app;
    const shot = async name => {
      await sleep(400);
      const file = path.join(OUT, `${name}-${scheme}.png`);
      await page.screenshot({ path: file });
      shots.push(file);
    };
    await shot("1-envelopes");
    await page.click('.env[data-id="g"]'); await shot("2-add-expense");
    await sheet().locator("#cancel").click(); await sleep(350);
    await page.click('[data-act="ecard"][data-id="1"]'); await sleep(400); await shot("10-savings");
    await page.click('.env[data-id="s"]'); await shot("11-savings-expense");
    await sheet().locator("#cancel").click(); await sleep(350);
    await page.click('[data-id="hist"]'); await shot("3-history-burndown");
    await page.click('[data-act="hview"][data-id="cal"]');
    await page.click('[data-act="calday"][data-id="6"]');
    await page.screenshot({ path: path.join(OUT, `4-history-calendar-${scheme}.png`), fullPage: true });
    shots.push(path.join(OUT, `4-history-calendar-${scheme}.png`));
    await page.click('[data-id="arch"]');
    await page.click('[data-act="expview"][data-id="archive"]'); await shot("5-ledger");
    await page.fill("#q", "groc"); await shot("6-search");
    await page.locator("#archList .swipe-body").nth(1).click(); await shot("7-edit-expense");
    await sheet().locator("#cancel").click(); await sleep(350);
    await page.fill("#q", ""); await page.dispatchEvent("#q", "input");
    await page.click('[data-act="expview"][data-id="inbox"]'); await shot("8-inbox");
    await app.close();
  }
  // Widgets (rough rendering; real iOS layout differs a little).
  const page = await browser.newPage({ deviceScaleFactor: 2 });
  let html = '<body style="background:#f2f2f7;margin:16px;display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;width:720px">';
  for (const [family, parameter] of [["small"], ["medium"], ["large"], ["small", "Eating out"], ["medium", "Eating out"]]) {
    const w = await buildWidget({ data: makeData(), family, parameter });
    html += `<div style="font:12px sans-serif">${family}${parameter ? ` · ${parameter}` : ""}<br>${widgetToHTML(w, family, 375)}</div>`;
  }
  await page.setContent(html + "</body>");
  const wfile = path.join(OUT, "9-widgets.png");
  await page.screenshot({ path: wfile, fullPage: true });
  shots.push(wfile);
  await browser.close();
  console.log(`Saved ${shots.length} screenshots to ${path.relative(process.cwd(), OUT) || OUT}/`);
})().catch(e => { console.error(e); process.exit(1); });
