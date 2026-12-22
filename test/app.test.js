// App behaviour: envelopes, expenses, moves, search, History.
// Today is fixed to Nov 20, 2026 (see fixtures.js).

const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { launchBrowser, openApp, sleep, SCRIPT_FILE, signed } = require("./harness");
const { newReleaseKeys } = require("../src/shared/verify.js");
const { makeData, withSavings, TODAY, M, Y, FIXED_NOW } = require("./fixtures");

let browser;
before(async () => { browser = await launchBrowser(); });
after(async () => { await browser.close(); });

// Open the app with fresh sample data; fail the test on any page error.
async function withApp(fn, opts = {}) {
  const app = await openApp(browser, { data: makeData(), ...opts });
  try {
    await fn(app);
    assert.deepEqual(app.errors, [], "page errors");
  } finally {
    await app.close();
  }
}

const tapKeys = async (sheet, digits) => { for (const k of digits) await sheet.locator(`[data-k="${k}"]`).click(); };
const rowCount = page => page.locator("#archList .swipe").count();

// Simulated touch gestures (Playwright's touchscreen only taps).
async function touch(page, selector, points, holdMs = 0) {
  await page.evaluate(async ({ selector, points, holdMs }) => {
    const el = document.querySelector(selector);
    const t = ([x, y]) => new Touch({ identifier: 1, target: el, clientX: x, clientY: y });
    const fire = (type, p) => el.dispatchEvent(new TouchEvent(type, {
      bubbles: true, cancelable: true, touches: type === "touchend" ? [] : [t(p)], changedTouches: [t(p)] }));
    fire("touchstart", points[0]);
    if (holdMs) await new Promise(r => setTimeout(r, holdMs));
    for (const p of points.slice(1)) { fire("touchmove", p); await new Promise(r => setTimeout(r, 16)); }
    fire("touchend", points[points.length - 1]);
  }, { selector, points, holdMs });
}

test("envelopes: bars show what's left and color follows the month's pace", () => withApp(async ({ page }) => {
  const pace = TODAY / 30;
  const rows = await page.$$eval("#envList .env", els => els.map(r => ({
    id: r.dataset.id,
    width: parseFloat(r.querySelector(".meter i").style.width),
    color: r.querySelector(".meter i").className,
    meta: r.querySelector(".meta").textContent,
  })));
  assert.equal(rows.length, 5);
  for (const r of rows) {
    const [spent, budget] = r.meta.match(/[\d,.]+/g).map(v => +v.replace(/,/g, ""));
    const left = Math.max(0, (budget - spent) / budget * 100);
    assert.ok(Math.abs(r.width - left) < 0.2, `${r.id}: bar ${r.width}% should show ${left}% left`);
    const want = spent > budget ? "red" : spent / budget > pace ? "orange" : "green";
    assert.equal(r.color, want, `${r.id} color`);
  }
  // Rent is paid in full on the 1st, so it's ahead of pace.
  assert.equal(rows.find(r => r.id === "r").color, "orange");
}));

test("envelopes: no Edit button; hold to jiggle shows Done, which ends it", () => withApp(async ({ page }) => {
  const doneVisible = () => page.$eval("#editBtn", b => getComputedStyle(b).visibility === "visible");
  assert.equal(await doneVisible(), false);
  await touch(page, ".env .name", [[100, 300]], 500);
  await sleep(500);   // the app ignores taps for a moment after a drag
  assert.equal(await page.evaluate(() => document.body.classList.contains("edit")), true);
  assert.equal(await doneVisible(), true);
  await page.click("#editBtn");
  assert.equal(await page.evaluate(() => document.body.classList.contains("edit")), false);
  assert.equal(await doneVisible(), false);
}));

test("expenses: add with title and note, then edit and delete", () => withApp(async ({ page, sheet, saved, lastToast }) => {
  await page.click('.env[data-id="h"]');
  await sleep(450);
  await tapKeys(sheet(), "12.5");
  await sheet().locator("#title").fill("Light bulbs");
  await sheet().locator("#note").fill("hardware store");
  await sheet().locator("#ok").click();
  await sleep(400);
  let d = await saved();
  const x = d.expenses.find(e => e.title === "Light bulbs");
  assert.ok(x, "expense saved");
  assert.equal(x.cents, 1250);
  assert.equal(x.note, "hardware store");
  assert.match(lastToast(), /Spent \$12\.50/);

  // Edit: tap the row in the Ledger, move it to Groceries, change the amount.
  await page.click('[data-id="arch"]');
  await page.fill("#q", "light bulbs");
  await page.locator("#archList .swipe-body").first().click();
  await sleep(450);
  assert.equal(await sheet().locator(".sheet-title").innerText(), "Edit Expense");
  await tapKeys(sheet(), "⌫⌫⌫⌫⌫9");   // clear "12.50", type 9
  await sheet().locator("#envsel").selectOption("g");
  await sheet().locator("#ok").click();
  await sleep(400);
  d = await saved();
  const edited = d.expenses.find(e => e.id === x.id);
  assert.equal(edited.cents, 900);
  assert.equal(edited.env, "g");

  // No delete button in the edit sheet: deleting is a swipe, like the other row actions.
  await page.locator("#archList .swipe-body").first().click();
  await sleep(450);
  assert.doesNotMatch(await sheet().innerText(), /Delete (Expense|Move)/);
}));

test("expenses: what's behind a row only appears while sliding it", () => withApp(async ({ page }) => {
  await page.click('[data-id="arch"]');
  const delVisible = () => page.$eval(".swipe-del", b => getComputedStyle(b).visibility);
  assert.equal(await delVisible(), "hidden");
  const box = await page.locator(".swipe").first().boundingBox();
  const y = box.y + box.height / 2;
  await touch(page, ".swipe-body", [[300, y], [280, y], [250, y], [220, y]]);
  await sleep(400);   // the app ignores taps for a moment after a swipe
  assert.equal(await page.$eval(".swipe", s => s.classList.contains("open")), true);
  assert.equal(await delVisible(), "visible");
  await page.click("h1");
  await sleep(350);
  assert.equal(await delVisible(), "hidden");
}));

test("expenses: sliding a row shows a trash can that opens; red fills the whole gap", () => withApp(async ({ page, saved }) => {
  await page.click('[data-id="arch"]');
  const n0 = await rowCount(page);
  const row = page.locator("#archList .swipe").first();
  const box = await row.boundingBox(), y = box.y + box.height / 2;
  await touch(page, "#archList .swipe-body", [[300, y], [280, y], [250, y], [220, y]]);
  await sleep(400);
  const look = () => row.evaluate(el => {
    const del = el.querySelector(".swipe-del"), sd = del.querySelector(".sd"), body = el.querySelector(".swipe-body");
    return { label: del.getAttribute("aria-label"), text: del.textContent.trim(), delW: del.getBoundingClientRect().width, rowW: el.getBoundingClientRect().width,
      gap: -new DOMMatrix(getComputedStyle(body).transform).m41, sdW: sd.getBoundingClientRect().width,
      svg: del.querySelector("svg").style.transform, lid: del.querySelector(".lid").style.transform };
  });
  let v = await look();
  assert.equal(v.label, "Delete");
  assert.equal(v.text, "", "an icon, no word");
  assert.equal(v.delW, v.rowW, "red covers the whole row behind it");
  assert.equal(Math.round(v.sdW), Math.round(v.gap), "the icon is centred in the uncovered gap");
  assert.equal(v.svg, "scale(1)");
  assert.match(v.lid, /rotate\(12/, "lid lifted");
  // Tap it: the lid shuts, then the row goes.
  await row.locator(".swipe-del .sd").click();
  await sleep(80);
  v = await look();
  assert.equal(v.lid, "rotate(0deg)");
  await sleep(600);
  assert.equal(await rowCount(page), n0 - 1);
  assert.equal((await saved()).expenses.length, makeData().expenses.length - 1);
}));

test("moves: shift budget between envelopes without changing the total", () => withApp(async ({ page, sheet, saved }) => {
  const meta = id => page.locator(`.env[data-id="${id}"] .meta`).innerText();
  const total = () => page.locator(".hero-amt").first().innerText();
  const [f0, g0, t0] = [await meta("f"), await meta("g"), await total()];
  await page.click('.env[data-id="f"]');
  await sleep(450);
  await sheet().locator('[data-seg="move"]').click();
  assert.equal(await sheet().locator("#title").isVisible(), false, "no title for moves");
  await tapKeys(sheet(), "50");
  await sheet().locator("#tosel").selectOption("g");
  assert.match(await sheet().locator("#after").innerText(), /Eating out .* · Groceries /);
  await sheet().locator("#ok").click();
  await sleep(400);
  let d = await saved();
  assert.deepEqual(d.moves.map(v => [v.from, v.to, v.cents]), [["f", "g", 5000]]);
  assert.match(await meta("f"), /of \$200\.00$/);
  assert.match(await meta("g"), /of \$650\.00$/);
  assert.notEqual(await meta("f"), f0);
  assert.notEqual(await meta("g"), g0);
  assert.equal(await total(), t0);

  // Moves are listed in the Ledger and can be edited.
  await page.click('[data-id="arch"]');
  const row = page.locator('.swipe-body[data-act="moveedit"]');
  assert.match(await row.innerText(), /Eating out → Groceries/);
  await row.click();
  await sleep(450);
  assert.equal(await sheet().locator(".sheet-title").innerText(), "Edit Move");
  await tapKeys(sheet(), "⌫⌫25");
  await sheet().locator("#ok").click();
  await sleep(400);
  d = await saved();
  assert.equal(d.moves[0].cents, 2500);
}));

test("search: matches titles, notes, envelopes, dates and amounts, with typos", () => withApp(async ({ page }) => {
  await page.click('[data-id="arch"]');
  const data = makeData();
  const all = data.expenses;
  const day = x => new Date(x.ts).getDate();
  const thisMonth = x => new Date(x.ts).getMonth() === M;
  const isGroc = x => x.env === "g" || /grocer/i.test(x.title);
  const search = async q => { await page.fill("#q", q); await sleep(30); return rowCount(page); };
  const cases = [
    ["groceries", all.filter(isGroc).length],
    ["grocries", all.filter(isGroc).length],                  // typo
    ["dinner", all.filter(x => /dinner/i.test(x.title)).length],
    ["sam", 1],                                               // note
    ["wrong size", 1],
    ["eating out", all.filter(x => x.env === "f").length],
    ["nov", all.filter(thisMonth).length],
    ["nov 18", all.filter(x => thisMonth(x) && day(x) === 18).length],
    [`${M + 1}/18`, all.filter(x => thisMonth(x) && day(x) === 18).length],
    [`november ${Y}`, all.filter(thisMonth).length],
    ["refund", all.filter(x => x.cents < 0).length],
    ["1400", 1],                                              // amount
    ["xyzzy", 0],
  ];
  for (const [q, want] of cases) assert.equal(await search(q), want, `search "${q}"`);
  await page.click('[data-act="qclear"]');
  assert.equal(await rowCount(page), all.length);
}));

test("history: burn-down has no envelope list; scrubbing doesn't change the layout", () => withApp(async ({ page }) => {
  await page.click('[data-id="hist"]');
  assert.equal(await page.locator('.row[data-act="hist"]').count(), 0);
  assert.equal(await page.locator("#daylist").innerHTML(), "");
  // Tapping an envelope in the list shows only it on the chart; tapping it again shows all.
  const bands = () => page.locator(".c-band").count();
  const n = await bands();
  await page.click('#chips [data-act="legend"][data-id="r"]');
  assert.equal(await bands(), 1);
  await page.click('#chips [data-act="legend"][data-id="r"]');
  assert.equal(await bands(), n);
  // Drag across the chart: the card must not change height.
  const res = await page.evaluate(async () => {
    const svg = document.querySelector("#chart svg"), r = svg.getBoundingClientRect(), card = document.querySelector(".card");
    const heights = new Set(), texts = [], dims = [];
    let blocked = 0;   // touches the chart stopped the page from scrolling with
    const fire = (type, x) => {
      const t = new Touch({ identifier: 1, target: svg, clientX: x, clientY: r.top + 60 });
      const ev = new TouchEvent(type, { bubbles: true, cancelable: true, touches: type === "touchend" ? [] : [t], changedTouches: [t] });
      svg.dispatchEvent(ev);
      if (ev.defaultPrevented) blocked++;
    };
    fire("touchstart", r.left + 50);
    for (let x = r.left + 40; x < r.right; x += 5) {
      fire("touchmove", x);
      heights.add(Math.round(card.getBoundingClientRect().height));
      texts.push(document.querySelector("#readout").textContent);
      const dim = document.querySelector("#sdim"), sl = document.querySelector("#sl");
      dims.push({ x: +dim.getAttribute("x"), w: +dim.getAttribute("width"), line: +sl.getAttribute("x1") });
    }
    fire("touchend", r.right);
    window.__touchAction = getComputedStyle(svg).touchAction;
    window.__blocked = blocked;
    return { heights: [...heights], texts, dims, right: +document.querySelector("#sdim").getAttribute("x") + +document.querySelector("#sdim").getAttribute("width") };
  });
  // The days after the finger are dimmed: from the scrub line to the chart's right edge.
  assert.ok(res.dims.every(d => Math.abs(d.x - d.line) < 0.01), "dimming starts at the finger");
  assert.ok(res.dims.every(d => Math.abs(d.x + d.w - res.right) < 0.01), "…and runs to the right edge");
  assert.ok(res.dims[0].w > res.dims[res.dims.length - 1].w, "less is dimmed further right");
  assert.equal(res.heights.length, 1, "card height stayed fixed");
  assert.equal(await page.evaluate(() => window.__blocked), 0, "scrubbing never stops the page scrolling");
  assert.equal(await page.evaluate(() => window.__touchAction), "pan-y", "the page scrolls up and down under a finger on the chart");
  assert.ok(res.texts.every(t => !t.includes("−")), "no per-day change in the readout");
}));

test("history: calendar marks today and lists a tapped day's expenses", () => withApp(async ({ page, sheet }) => {
  await page.click('[data-id="hist"]');
  await page.click('[data-act="hview"][data-id="cal"]');
  const today = page.locator(".cal-d.today");
  assert.equal(await today.locator(".n").innerText(), String(TODAY));
  const bg = await today.evaluate(el => getComputedStyle(el).backgroundColor);
  assert.equal(bg, "rgb(0, 0, 0)", "today's cell is inverted");

  const data = makeData();
  const onDay1 = data.expenses.filter(x => new Date(x.ts).getMonth() === M && new Date(x.ts).getDate() === 1);
  await page.click('[data-act="calday"][data-id="1"]');
  assert.equal(await page.locator("#daylist .swipe").count(), onDay1.length);
  // Picking an envelope in the list shows only its expenses.
  await page.click('#chips [data-act="legend"][data-id="r"]');
  assert.equal(await page.locator("#daylist .swipe").count(), onDay1.filter(x => x.env === "r").length);
  await page.click('#chips [data-act="legend"][data-id="r"]');
  // Rows open the editor.
  await page.locator("#daylist .swipe-body").first().click();
  await sleep(450);
  assert.equal(await sheet().locator(".sheet-title").innerText(), "Edit Expense");
}));

test("history: previous month shows last month's spending", () => withApp(async ({ page }) => {
  await page.click('[data-id="hist"]');
  await page.click('[data-act="prev"]');
  assert.match(await page.locator(".month").innerText(), /October/);
  assert.equal(await page.locator(".hero-amt").first().innerText(), "$54.00", "the Spent card");
}));

test("sheets stay clear of the top of the screen; one toast at a time", () => withApp(async ({ page, toasts }) => {
  await page.click('[data-id="arch"]');
  await page.locator("#archList .swipe-body").first().click();
  await sleep(450);
  const top = await page.locator(".sheet").last().evaluate(s => s.getBoundingClientRect().top);
  assert.ok(top >= 56 + 50, `edit sheet top ${top} leaves room for Scriptable's buttons (+50 status bar)`);
  // Two quick toasts: only one should be on screen.
  await page.evaluate(() => {
    document.querySelector(".layer #cancel").click();
  });
  await sleep(350);
  await page.click('[data-id="env"]');
  await page.click('.env[data-id="h"]'); await sleep(400);
  for (const k of "1") await page.locator('.layer [data-k="' + k + '"]').last().click();
  await page.locator(".layer #ok").last().click();
  await page.click('.env[data-id="h"]'); await sleep(400);
  await page.locator('.layer [data-k="2"]').last().click();
  await page.locator(".layer #ok").last().click();
  await sleep(100);
  assert.equal(await page.locator(".toast").count(), 1);
  assert.ok(toasts.length >= 2);
}));

test("no hint or tip text anywhere", () => withApp(async ({ page }) => {
  let text = "";
  for (const tab of ["env", "hist", "arch"]) {
    await page.click(`[data-id="${tab}"]`);
    text += await page.evaluate(() => document.body.innerText);
  }
  assert.doesNotMatch(text, /swipe left|newest first|hold to|tap to|drag to|tap an envelope/i);
}));

test("settings: a gear on every tab; bars can show money spent", () => withApp(async ({ page, saved, sheet }) => {
  for (const tab of ["env", "hist", "arch"]) {
    await page.click(`[data-act="tab"][data-id="${tab}"]`);
    assert.equal(await page.locator('.title-row [data-act="settings"]').count(), 1, tab);
  }
  await page.click('[data-act="tab"][data-id="env"]');
  // Rent is fully spent: no bar when showing what's left, a full one when showing what's spent.
  const rentBar = () => page.$eval('#envList .env[data-id="r"] .meter i', i => i.style.width);
  assert.equal(await rentBar(), "0%");
  await page.click('[data-act="settings"]');
  await sleep(450);
  await sheet().locator('[data-bars="spent"]').click();
  await sleep(200);
  assert.equal(await rentBar(), "100%");
  assert.equal((await saved()).settings.bars, "spent");
  await sheet().locator('[data-bars="left"]').click();
  await sleep(200);
  assert.equal(await rentBar(), "0%");
  assert.equal((await saved()).settings.bars, undefined);
}));

test("envelopes: New Envelope button under the list", () => withApp(async ({ page, sheet }) => {
  assert.equal(await page.locator('.title-row [data-act="add"]').count(), 0, "no + by the title");
  await page.click('.add-btn[data-act="add"]');
  await sleep(450);
  assert.equal(await sheet().locator(".sheet-title").innerText(), "New Envelope");
}));

test("settings: remembered merchants — search, edit, add, swipe to delete", () => {
  const data = makeData();
  data.bank = {
    items: [], ignored: [],
    inbox: [{ id: "c1", item_id: "i", account_id: "a", merchant: "Shell", cents: 4000, date: `${Y}-${String(M + 1).padStart(2, "0")}-19`, pending: false }],
    rules: { "trader joe's": "g", chipotle: "f", uber: "t" },
    ruleNames: { "trader joe's": "Trader Joe's", chipotle: "Chipotle", uber: "Uber" },
  };
  return withApp(async ({ page, sheet, saved }) => {
    await page.click('[data-act="settings"]');
    await sleep(450);
    assert.equal(await sheet().locator("#nrules").innerText(), "3");
    await sheet().locator("#rules").click();
    await sleep(450);
    const names = () => sheet().locator("#ruleList .name").allInnerTexts();
    // Sorted by envelope (Groceries, Rent, Eating out, Transport, Household), then name.
    assert.deepEqual(await names(), ["Trader Joe's", "Chipotle", "Uber"]);

    // Fuzzy search over names and envelopes (a typo is fine).
    await sheet().locator("#mq").fill("chipolte");
    assert.deepEqual(await names(), ["Chipotle"]);
    await sheet().locator("#mq").fill("transport");
    assert.deepEqual(await names(), ["Uber"]);
    await sheet().locator("#mqclear").click();
    assert.equal((await names()).length, 3);

    // Tap to edit: Uber moves to Household.
    await sheet().locator('[data-rule="uber"]').click();
    await sleep(450);
    await sheet().locator('[data-env="h"]').click();
    await sheet().locator("#ok").click();
    await sleep(450);
    assert.equal((await saved()).bank.rules.uber, "h");
    // Uber is now under the Household heading.
    assert.deepEqual(await sheet().locator("#ruleList .section-title").allInnerTexts(), ["GROCERIES", "EATING OUT", "HOUSEHOLD"]);

    // Add a merchant: its charge waiting in the Inbox is sorted right away.
    await sheet().locator("#addrule").click();
    await sleep(450);
    await sheet().locator("#mn").fill("Shell");
    await sheet().locator('[data-env="t"]').click();
    await sheet().locator("#ok").click();
    await sleep(450);
    let d = await saved();
    assert.equal(d.bank.rules.shell, "t");
    assert.equal(d.bank.inbox.length, 0);
    assert.ok(d.expenses.some(x => x.title === "Shell" && x.env === "t" && x.cents === 4000));
    assert.deepEqual(await names(), ["Trader Joe's", "Chipotle", "Shell", "Uber"]);

    // Swipe left to delete.
    const r = await page.locator('.swipe[data-id="chipotle"] .swipe-body').boundingBox();
    const y = r.y + r.height / 2, x = r.x + r.width - 20;
    await touch(page, '.swipe[data-id="chipotle"] .swipe-body', [[x, y], ...[1, 2, 3, 4, 5, 6].map(i => [x - i * 20, y])]);
    await sleep(350);
    await sheet().locator('.swipe[data-id="chipotle"] .swipe-del .sd').click();
    await sleep(700);
    assert.deepEqual(await names(), ["Trader Joe's", "Shell", "Uber"]);
    assert.equal((await saved()).bank.rules.chipotle, undefined);

    // A merchant can go straight to the Trash; those sort after the envelopes.
    await sheet().locator("#addrule").click();
    await sleep(450);
    await sheet().locator("#mn").fill("Amazon");
    await sheet().locator('[data-env="trash"]').click();
    await sheet().locator("#ok").click();
    await sleep(450);
    assert.equal((await saved()).bank.rules.amazon, "trash");
    assert.deepEqual(await names(), ["Trader Joe's", "Shell", "Uber", "Amazon"]);
    // A heading for each envelope, then Trash.
    assert.deepEqual(await sheet().locator("#ruleList .section-title").allInnerTexts(), ["GROCERIES", "TRANSPORT", "HOUSEHOLD", "TRASH"]);
  }, { data });
});

test("history: Breakdown shows merchants as areas, coloured by envelope; tap one for its expenses", () => {
  const data = makeData();
  const nov = x => new Date(x.ts).getMonth() === M;
  // Two real merchants in Groceries (the rest are titled "Groceries", so they're Misc.).
  data.expenses.filter(x => x.env === "g" && x.title === "Groceries" && nov(x)).slice(0, 3).forEach(x => { x.title = "Trader Joe's"; });
  // Two tiny Household merchants get folded into Misc. too.
  data.expenses.push({ id: "t1", env: "h", cents: 400, title: "Hardware Shop", note: "", ts: new Date(Y, M, 3, 12).getTime() },
    { id: "t2", env: "h", cents: 350, title: "Key Cutter", note: "", ts: new Date(Y, M, 4, 12).getTime() });
  return withApp(async ({ page }) => {
    await page.click('[data-act="tab"][data-id="hist"]');
    await page.click('[data-act="hview"][data-id="area"]');
    const cells = await page.$$eval(".tm-cell", els => els.map(e => {
      const r = e.getBoundingClientRect();
      return { label: e.getAttribute("aria-label"), color: e.style.background, area: r.width * r.height };
    }));
    const names = cells.map(c => c.label.replace(/ \$.*$/, ""));
    // No area is named after an envelope; envelopes show as colour.
    for (const env of ["Groceries", "Rent", "Eating out", "Transport", "Household"]) assert.ok(!names.includes(env), `${env} isn't an area label: ${names.join(", ")}`);
    assert.ok(names.includes("Trader Joe's") && names.includes("Dinner"));
    assert.ok(!names.includes("Hardware Shop") && !names.includes("Key Cutter"), "tiny merchants folded away");
    assert.equal(cells.filter(c => c.color.includes("--c-blue")).length, 2, "Groceries: Trader Joe's + Misc.");
    assert.equal(cells.filter(c => c.color.includes("--c-teal") && c.label.startsWith("Misc.")).length, 1, "Household Misc.");
    // Areas are proportional to spending (gaps between areas aside).
    const total = data.expenses.filter(nov).reduce((a, x) => a + x.cents, 0) + 1200;   // the refund nets out of its own area
    const rent = cells.find(c => c.label.startsWith("November rent")), areaTotal = cells.reduce((a, c) => a + c.area, 0);
    assert.ok(Math.abs(rent.area / areaTotal - 140000 / total) < 0.02, "rent's share of the area matches its share of spending");

    // Tap Dinner: its expenses are listed under just the merchant (with the envelope's colour dot).
    await page.click('.tm-cell[aria-label^="Dinner"]');
    assert.equal(await page.locator("#daylist .swipe").count(), data.expenses.filter(x => nov(x) && x.title === "Dinner").length);
    assert.equal(await page.locator("#daylist .section-title").innerText(), "DINNER");
    assert.equal(await page.locator("#daylist .section-title .dot").count(), 1);
    assert.equal(await page.locator(".tm-cell.dim").count(), cells.length - 1);
    // Groceries' Misc. lists the untitled-merchant expenses; Household's has the two tiny ones.
    await page.click('.tm-cell[aria-label^="Misc."][style*="--c-blue"]');
    const miscG = data.expenses.filter(x => nov(x) && x.env === "g" && x.title === "Groceries").length;
    assert.equal(await page.locator("#daylist .swipe").count(), miscG);
    await page.click('.tm-cell[aria-label^="Misc."][style*="--c-teal"]');
    assert.match(await page.locator("#daylist").innerText(), /Hardware Shop[\s\S]*Key Cutter|Key Cutter[\s\S]*Hardware Shop/);
    await page.click('.tm-cell[aria-label^="Misc."][style*="--c-teal"]');
    assert.equal(await page.locator("#daylist .swipe").count(), 0);
    assert.equal(await page.locator(".tm-cell.dim").count(), 0);
  }, { data });
});

test("history: burn-down y-axis has even, readable steps when the balance goes negative", () => {
  const data = makeData();
  // Spend a little past the whole month's budget.
  const spent = data.expenses.filter(x => new Date(x.ts).getMonth() === M).reduce((a, x) => a + x.cents, 0);
  data.expenses.push({ id: "big", env: "h", cents: 250000 - spent + 3500, title: "Couch", note: "", ts: new Date(Y, M, 15, 12).getTime() });
  return withApp(async ({ page }) => {
    await page.click('[data-act="tab"][data-id="hist"]');
    const labels = await page.$$eval('#chart text.c-lbl[text-anchor="end"]', els => els.map(e => ({ t: e.textContent, y: +e.getAttribute("y") })));
    const values = labels.map(l => Number(l.t.replace(/[$,]/g, "")));
    assert.ok(values.includes(0) && values.some(v => v < 0), labels.map(l => l.t).join(" "));
    const steps = values.slice(1).map((v, i) => values[i] - v), gaps = labels.slice(1).map((l, i) => Math.abs(l.y - labels[i].y));
    assert.ok(steps.every(s => s === steps[0]), "even steps: " + values.join(", "));
    assert.ok(Math.min(...gaps) >= 20, "labels don't crowd: " + gaps.join(", "));
  }, { data });
});

test("settings: version in About; Ledger month headings have no totals", () => withApp(async ({ page, sheet }) => {
  await page.click('[data-act="settings"]');
  await sleep(450);
  assert.match(await sheet().locator("#version").innerText(), /^\d+\.\d+\.\d+ \((\d+|\?) · [0-9a-f]{7}\)$/);
  await sheet().locator("#done").click();
  await sleep(400);
  await page.click('[data-act="tab"][data-id="arch"]');
  const headings = await page.$$eval("#archList .section-title", els => els.map(e => e.textContent));
  assert.deepEqual(headings, ["November 2026", "October 2026"]);
}));

test("settings: Show Cents off shows whole dollars on the tabs; sheets keep cents", () => withApp(async ({ page, sheet, saved }) => {
  const cents = /\.\d\d\b/;
  assert.match(await page.locator(".hero-amt").first().innerText(), cents, "on by default");
  await page.click('[data-act="settings"]');
  await sleep(450);
  assert.equal(await sheet().locator("#cents").isChecked(), true);
  await sheet().locator("label:has(#cents)").click();
  assert.equal((await saved()).settings.cents, false);
  await sheet().locator("#done").click();
  await sleep(400);
  assert.doesNotMatch(await page.locator(".hero-amt").first().innerText(), cents);
  for (const t of await page.$$eval("#envList .amt", e => e.map(x => x.textContent))) assert.doesNotMatch(t, cents, t);
  await page.click('[data-act="env"][data-id="g"]');   // a sheet: still cents
  await sleep(450);
  assert.match(await sheet().locator("#after").innerText(), /\$[\d,]+\.\d\d left/);
  await sheet().locator("#cancel").click();
  await sleep(450);
  await page.click('[data-act="tab"][data-id="arch"]');
  await page.click('[data-act="expview"][data-id="archive"]');
  for (const t of await page.$$eval("#archList .amt", e => e.map(x => x.textContent))) assert.doesNotMatch(t, cents, t);
  await page.click('[data-act="settings"]');
  await sleep(450);
  await sheet().locator("label:has(#cents)").click();
  assert.ok(!("cents" in (await saved()).settings), "back on: the field is removed");
}));

test("settings: calendar dots compare across the month, or within a day", () => withApp(async ({ page, sheet, saved }) => {
  const sizes = d => page.$$eval(`.cal-d[data-id="${d}"] .dots i`, e => e.map(x => x.getBoundingClientRect().width));
  await page.click('[data-act="tab"][data-id="hist"]');
  await page.click('[data-act="hview"][data-id="cal"]');
  // Across the month (the default): Nov 1 is the busiest day, so its dots set
  // the shrink for everyone; one $87 dot on the 18th shrinks with it.
  const month1 = await sizes(1), month18 = await sizes(18);
  assert.equal(await page.locator('.cal-d[data-id="1"] .dots i.big').count(), 1, "rent is over the cap");
  await page.click('[data-act="settings"]');
  await sleep(450);
  assert.equal(await sheet().locator('[data-cal="month"]').getAttribute("class"), "on");
  await sheet().locator('[data-cal="day"]').click();
  assert.equal((await saved()).settings.calDots, "day");
  await sheet().locator("#done").click();
  await sleep(400);
  // Within a day: the 18th's lone dot no longer shrinks for Nov 1's sake.
  const day1 = await sizes(1), day18 = await sizes(18);
  assert.ok(day18[0] > month18[0], `${day18[0]} > ${month18[0]}`);
  assert.ok(Math.max(...day1) >= Math.max(...month1));
  await page.click('[data-act="settings"]');
  await sleep(450);
  await sheet().locator('[data-cal="month"]').click();
  assert.ok(!("calDots" in (await saved()).settings), "back to the month: the field is removed");
}));

const KEYS = { "envbudget.plaid.client_id": "id", "envbudget.plaid.secret": "secret", "envbudget.plaid.env": "production",
  "envbudget.plaid.items": '["i"]', "envbudget.plaid.token.i": "tok" };

// The Ledger with an Inbox: a pending Cafe charge and a posted Bakery one, plus
// one imported (and one pending) expense in the Archive.
function withInbox() {
  const data = makeData();
  const day = d => `${Y}-${String(M + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  // A connected bank with importing off, so nothing syncs during the test.
  data.bank = { items: [{ item_id: "i", name: "Card", since: day(1), cursor: "", accounts: { a: { name: "Card", mask: "1", type: "credit" } }, lastSync: 0, error: null, disabled: true }],
    ignored: [], rules: {}, ruleNames: {}, inbox: [
    { id: "c1", item_id: "i", account_id: "a", merchant: "Cafe Luna", cents: 450, date: day(19), pending: true },
    { id: "c2", item_id: "i", account_id: "a", merchant: "Bakery", cents: 820, date: day(18), pending: false },
    { id: "c3", item_id: "i", account_id: "a", merchant: "Cafe Luna", cents: 380, date: day(12), pending: false }] };
  data.expenses.push({ id: "imp", env: "g", cents: 2500, title: "Groceries Co-op", note: "", ts: new Date(Y, M, 17, 12).getTime(), plaidId: "p-imp", plaidCents: 2500 },
    { id: "pend", env: "f", cents: 1200, title: "Taqueria", note: "", ts: new Date(Y, M, 19, 12).getTime(), plaidId: "p-pend", plaidCents: 1200, pending: true });
  return data;
}

test("ledger: Inbox, Archive and Trash sub-tabs; the Inbox count is on the Ledger tab", () => withApp(async ({ page }) => {
  assert.deepEqual(await page.$$eval("#tabbar button span:last-child", e => e.map(x => x.textContent)), ["Envelopes", "History", "Ledger"], "Accounts moved into Settings in 2.15");
  assert.equal(await page.locator('[data-id="arch"] .badge').innerText(), "3");
  await page.click('[data-act="tab"][data-id="arch"]');
  // Opens on the Inbox when something's waiting.
  assert.equal(await page.locator('[data-act="expview"].on').getAttribute("aria-label"), "Inbox, 3 to sort");
  assert.equal(await page.locator('[data-act="expview"].on').innerText(), "3");
  // All three sub-tabs are icons.
  assert.deepEqual(await page.$$eval('[data-act="expview"]', b => b.map(x => !!x.querySelector("svg"))), [true, true, true]);
  assert.equal(await page.locator('.swipe-body[data-act="sort"]').count(), 3);
  await page.click('[data-act="expview"][data-id="archive"]');
  assert.equal(await page.locator('#archList .swipe-body[data-act="expedit"]').count(), withInbox().expenses.length);
  await page.click('[data-act="expview"][data-id="trash"]');
  assert.match(await page.locator("#archList").innerText(), /Trash is empty/);
}, { data: withInbox(), keychain: KEYS }));

test("expenses: rows show the envelope and date, with icons for imported and added by hand; pending is italic, no icon", () => withApp(async ({ page }) => {
  await page.click('[data-act="tab"][data-id="arch"]');
  await page.click('[data-act="expview"][data-id="archive"]');
  const row = id => page.locator(`.swipe[data-id="${id}"] .swipe-body`);
  const icons = id => row(id).locator(".meta .mi").evaluateAll(e => e.map(x => x.getAttribute("aria-label")));
  assert.deepEqual(await icons("imp"), ["Imported"]);
  assert.deepEqual(await icons("pend"), ["Imported"]);
  const manual = withInbox().expenses.find(x => !x.plaidId && x.note);   // has a note, which no longer shows
  assert.deepEqual(await icons(manual.id), ["Added by hand"]);
  const d = new Date(manual.ts);
  const envName = withInbox().envelopes.find(e => e.id === manual.env).name;
  assert.equal(await row(manual.id).locator(".meta").textContent(), `${envName} · ${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]} ${d.getDate()}`);
  // Pending is italic; the rest isn't.
  assert.equal(await row("pend").locator(".amt").evaluate(e => getComputedStyle(e).fontStyle), "italic");
  assert.equal(await row("imp").locator(".amt").evaluate(e => getComputedStyle(e).fontStyle), "normal");
  await page.click('[data-act="expview"][data-id="inbox"]');
  assert.deepEqual(await page.locator('.swipe[data-id="c1"] .meta .mi').evaluateAll(e => e.map(x => x.getAttribute("aria-label"))), ["Imported"]);
  assert.equal(await page.locator('.swipe[data-id="c1"] .amt').evaluate(e => getComputedStyle(e).fontStyle), "italic");
}, { data: withInbox(), keychain: KEYS }));

test("expenses: deleting goes to the Trash; restoring puts it back (and the bank may update it again)", () => withApp(async ({ page, saved }) => {
  await page.click('[data-act="tab"][data-id="arch"]');
  await page.click('[data-act="expview"][data-id="archive"]');
  const r = await page.locator('.swipe[data-id="imp"] .swipe-body').boundingBox();
  const y = r.y + r.height / 2;
  await touch(page, '.swipe[data-id="imp"] .swipe-body', [[300, y], [280, y], [250, y], [220, y]]);
  await sleep(400);
  await page.click('.swipe[data-id="imp"] .swipe-del .sd');
  await sleep(700);
  let d = await saved();
  assert.ok(!d.expenses.some(x => x.id === "imp"));
  assert.deepEqual(d.trash.map(t => [t.type, t.item.id]), [["expense", "imp"]]);
  assert.ok(d.bank.ignored.includes("p-imp"), "its charge won't come back from the bank");
  // In the Trash: its sheet has Delete Permanently (restoring is a swipe, not a button).
  await page.click('[data-act="expview"][data-id="trash"]');
  await page.click('.swipe-body[data-act="trashitem"][data-id="imp"]');
  await sleep(450);
  const text = await page.locator(".layer").last().innerText();
  assert.match(text, /Groceries Co-op[\s\S]*Groceries[\s\S]*Delete Permanently/);
  assert.doesNotMatch(text, /Restore/);
  await page.locator(".layer").last().locator("#cancel").click();
  await sleep(450);
  const tr = await page.locator('.swipe[data-kind="trash"][data-id="imp"] .swipe-body').boundingBox(), ty = tr.y + tr.height / 2;
  await touch(page, '.swipe[data-kind="trash"][data-id="imp"] .swipe-body', [[300, ty], [280, ty], [250, ty], [220, ty]]);
  await sleep(400);
  await page.click('.swipe[data-kind="trash"][data-id="imp"] .swipe-del .sd');
  await sleep(700);
  d = await saved();
  assert.ok(d.expenses.some(x => x.id === "imp") && !d.trash.length && !d.bank.ignored.includes("p-imp"));
}, { data: withInbox(), keychain: KEYS }));

test("expenses: search looks through the Inbox, Archive and Trash; closer and newer matches first", () => {
  const data = withInbox();
  data.trash = [{ type: "expense", item: { id: "old", env: "f", cents: 900, title: "Cafe Luna", note: "", ts: new Date(Y, M - 1, 2, 12).getTime() }, trashedAt: Date.now() }];
  data.expenses.push({ id: "arc", env: "f", cents: 700, title: "Cafe Luna", note: "", ts: new Date(Y, M, 5, 12).getTime() },
    { id: "lun", env: "f", cents: 600, title: "Lunar Diner", note: "", ts: new Date(Y, M, 19, 12).getTime() });
  return withApp(async ({ page }) => {
    await page.click('[data-act="tab"][data-id="arch"]');
    await page.fill("#q", "luna");
    assert.equal(await page.locator("#expSeg").isVisible(), false, "sub-tabs hide while searching");
    const ids = await page.$$eval("#archList .swipe", e => e.map(x => x.dataset.id));
    // This month's exact "Luna" matches come first (newest first), then
    // yesterday's partial "Lunar", then an exact match from seven weeks ago.
    assert.deepEqual(ids, ["c1", "c3", "arc", "lun", "old"]);
    const where = id => page.locator(`#archList .swipe[data-id="${id}"] .meta .mi`).evaluateAll(e => e.map(x => x.getAttribute("aria-label")));
    assert.ok((await where("c1")).includes("In Inbox"));
    assert.ok((await where("old")).includes("In Trash"));
    await page.click('[data-act="qclear"]');
    assert.equal(await page.locator("#expSeg").isVisible(), true);
  }, { data, keychain: KEYS });
});

test("inbox: 'always' starts off; on with Move to Trash, the merchant goes to the Trash from now on", () => withApp(async ({ page, sheet, saved }) => {
  await page.click('[data-act="tab"][data-id="arch"]');
  await page.click('.swipe-body[data-act="sort"][data-id="c1"]');
  await sleep(450);
  assert.equal(await sheet().locator("#remember").isChecked(), false);
  assert.match(await sheet().locator(".toggle").innerText(), /Always do this for “Cafe Luna”/);
  await sheet().locator(".toggle").click();
  await sheet().locator("#totrash").click();
  await sleep(450);
  const d = await saved();
  assert.equal(d.bank.rules["cafe luna"], "trash");
  assert.deepEqual(d.bank.inbox.map(r => r.id), ["c2"], "the other Cafe Luna charge went too");
  assert.deepEqual(d.trash.map(t => t.item.id).sort(), ["c1", "c3"]);
}, { data: withInbox(), keychain: KEYS }));

test("sheets close when swiped down anywhere on them", () => withApp(async ({ page }) => {
  await page.click('.title-row [data-act="settings"]');
  await sleep(450);
  const r = await page.locator(".layer .set-row").first().boundingBox();
  await touch(page, ".layer .set-row", [[r.x + 100, r.y + 20], ...[1, 2, 3, 4, 5, 6, 7, 8].map(i => [r.x + 100, r.y + 20 + i * 20])]);
  await sleep(450);
  assert.equal(await page.locator(".layer").count(), 0);
}));

test("history: the line chart is called Line; titles start right under the status bar", () => withApp(async ({ page }) => {
  await page.click('[data-act="tab"][data-id="hist"]');
  assert.equal(await page.locator('[data-act="hview"][data-id="burn"]').getAttribute("aria-label"), "Line");
  // All three History sub-tabs are icons, like the Ledger's.
  assert.deepEqual(await page.$$eval('[data-act="hview"]', b => b.map(x => !!x.querySelector("svg") && !x.textContent.trim())), [true, true, true]);
  assert.equal(await page.$eval("#view", v => getComputedStyle(v).paddingTop), "0px");   // the safe area is 0 in tests
}));

test("switching sub-tabs keeps the page where it was", () => withApp(async ({ page }) => {
  await page.click('[data-act="tab"][data-id="hist"]');
  // A day's list under the calendar makes the page long enough to scroll.
  await page.click('[data-act="hview"][data-id="cal"]');
  await page.click('[data-act="calday"][data-id="6"]');
  await page.evaluate(() => scrollTo(0, 150));
  assert.equal(await page.evaluate(() => scrollY), 150);
  for (const v of ["area", "burn", "cal"]) {
    await page.$eval(`[data-act="hview"][data-id="${v}"]`, b => b.click());   // a tap, without scrolling to it
    assert.equal(await page.evaluate(() => scrollY), 150, v);
  }
  await page.click('[data-act="tab"][data-id="arch"]');
  assert.equal(await page.evaluate(() => scrollY), 0, "a new tab starts at the top");
  await page.$eval('[data-act="expview"][data-id="archive"]', b => b.click());
  await page.evaluate(() => scrollTo(0, 60));
  await page.$eval('[data-act="expview"][data-id="trash"]', b => b.click());   // much shorter
  assert.equal(await page.evaluate(() => scrollY), 60);
}, { data: withInbox(), keychain: KEYS }));

test("history: deleting an expense from a day's list updates the charts and keeps the page where it was", () => withApp(async ({ page }) => {
  await page.click('[data-act="tab"][data-id="hist"]');
  await page.click('[data-act="hview"][data-id="cal"]');
  await page.click('[data-act="calday"][data-id="6"]');
  await page.evaluate(() => scrollTo(0, 150));
  const day = () => page.locator('.cal-d[data-id="6"] .t').innerText();
  assert.equal(await day(), "$129");
  const spent = await page.locator(".hero-amt").first().innerText();
  // A full swipe left on the first row deletes it.
  const sel = "#daylist .swipe .swipe-body", r = await page.locator(sel).first().boundingBox();
  const y = r.y + r.height / 2, x = r.x + r.width - 20;
  await touch(page, sel, [[x, y], ...[1, 2, 3, 4, 5, 6, 7, 8].map(i => [x - 340 * i / 8, y])]);
  await sleep(1000);
  assert.equal(await page.locator("#daylist .swipe").count(), 1);
  assert.equal(await day(), "$16", "the calendar");
  assert.match(await page.locator("#readout").innerText(), /Nov 6 · \$15\.83/);
  assert.notEqual(await page.locator(".hero-amt").first().innerText(), spent, "the Spent card");
  assert.equal(await page.evaluate(() => scrollY), 150, "not back at the top");
}));

test("history: the envelope list works as filter chips, the same on every chart", () => withApp(async ({ page }) => {
  await page.click('[data-act="tab"][data-id="hist"]');
  const on = () => page.$$eval('#chips [data-act="legend"]', b => b.filter(x => !x.classList.contains("off")).map(x => x.dataset.id));
  const tap = id => page.click(`#chips [data-act="legend"][data-id="${id}"]`);
  const all = await on();
  assert.equal(all.length, 5);
  await tap("g"); assert.deepEqual(await on(), ["g"], "everything showing: tap one to show only it");
  await tap("f"); assert.deepEqual(await on(), ["g", "f"], "then taps add more");
  await page.click('[data-act="hview"][data-id="cal"]');
  assert.deepEqual(await on(), ["g", "f"], "the same pick on the calendar");
  await tap("g"); assert.deepEqual(await on(), ["f"], "tap a picked one to drop it");
  await tap("f"); assert.deepEqual(await on(), all, "none left: everything shows");
  for (const id of all) await tap(id);
  assert.deepEqual(await on(), all, "picking every one is the same as none");
  await tap("g");
  await page.click('[data-act="prev"]');
  assert.equal((await on()).length, (await page.$$eval('#chips [data-act="legend"]', b => b.length)), "a new month starts unfiltered");
}));

test("history: month selector at the top, sub-tabs under the Spent card, readout under the chart; Breakdown filters the list", () => withApp(async ({ page }) => {
  await page.click('[data-act="tab"][data-id="hist"]');
  const order = await page.$$eval("#view .cards, #view .month, #view .hist-seg, #view .card", e => e.map(x => x.className.split(" ").pop()));
  assert.deepEqual(order, ["month", "cards", "hist-seg", "card"], "the Spent (and Saved) cards sit between the month and the sub-tabs");
  assert.equal(await page.locator(".card .seg").count(), 0, "the sub-tabs aren't inside the chart card");
  assert.equal(await page.locator(".chart-head").count(), 0);
  const y = sel => page.$eval(sel, e => e.getBoundingClientRect().top);
  assert.ok(await y("#chart") < await y("#readout") && await y("#readout") < await y("#chips"));
  await page.click('[data-act="hview"][data-id="area"]');
  await page.click('.tm-cell[aria-label^="Dinner"]');
  assert.deepEqual(await page.$$eval('#chips [data-act="legend"]', b => b.map(x => x.dataset.id)), ["f"]);
  assert.match(await page.locator("#readout").innerText(), /^Dinner · \$/);
  await page.click('.tm-cell[aria-label^="Dinner"]');
  assert.equal(await page.locator('#chips [data-act="legend"]').count(), 5);
}));

test("history: the Line chart's top follows the data, with no empty band above it", () => {
  const data = makeData();
  // A refund before any other Household spending lifts the line just above the budget.
  data.expenses.push({ id: "early", env: "h", cents: -1200, title: "Return", note: "", ts: new Date(Y, M, 1, 8).getTime() });
  return withApp(async ({ page }) => {
    await page.click('[data-act="tab"][data-id="hist"]');
    const check = async label => {
      const r = await page.evaluate(() => {
        const ys = [...document.querySelectorAll('#chart text.c-lbl[text-anchor="end"]')].map(t => ({ v: Number(t.textContent.replace(/[$,]/g, "")), y: +t.getAttribute("y") }));
        const top = Math.min(...[...document.querySelectorAll("#chart polygon.c-band, #chart polyline.c-line")].flatMap(p => p.getAttribute("points").trim().split(/\s+/).map(pt => +pt.split(",")[1])));
        return { ys, top };
      });
      const highest = r.ys.reduce((a, b) => (b.v > a.v ? b : a));
      // The highest label sits close to the top of the data: less than one step of empty space.
      const step = r.ys.length > 1 ? Math.abs(r.ys[0].y - r.ys[1].y) : 30;
      assert.ok(r.top > 0 && r.top < 30, `${label}: data reaches near the top (${r.top})`);
      assert.ok(highest.y - 3.5 >= r.top - step * 0.6, `${label}: top label ${highest.v} at ${highest.y}, data top ${r.top}`);
    };
    await check("all envelopes");
    await page.click('#chips [data-act="legend"][data-id="g"]');
    await page.click('#chips [data-act="legend"][data-id="f"]');
    await check("Groceries + Eating out");
  }, { data });
});

test("settings: Money Spent shows spent amounts on envelopes, not just bars", () => withApp(async ({ page, sheet }) => {
  await page.click('.title-row [data-act="settings"]');
  await sleep(450);
  await sheet().locator('[data-bars="spent"]').click();
  await sheet().locator("#done").click();
  await sleep(400);
  assert.equal(await page.locator(".hero-label").first().innerText(), "SPENT");
  const g = page.locator('.env[data-id="g"]');
  const data = makeData();
  const spentG = data.expenses.filter(x => x.env === "g" && new Date(x.ts).getMonth() === M).reduce((a, x) => a + x.cents, 0);
  const money = c => "$" + (c / 100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  assert.match(await g.locator(".amt").innerText(), new RegExp(`^\\${money(spentG)}\\s+spent$`));
  assert.match(await g.locator(".meta").innerText(), new RegExp(`^\\${money(60000 - spentG)} left of \\$600\\.00$`));
}));

test("history: envelope filters are tiles with a check circle", () => withApp(async ({ page }) => {
  await page.click('[data-act="tab"][data-id="hist"]');
  const chip = page.locator('#chips [data-act="legend"][data-id="g"]');
  assert.ok((await chip.boundingBox()).height >= 40, "big enough to tap");
  assert.equal(await chip.locator(".chk svg").count(), 1, "checked");
  await page.click('#chips [data-act="legend"][data-id="r"]');
  assert.equal(await chip.locator(".chk svg").count(), 0, "filtered out: an empty ring");
}));

// Swipe a row to the right by `dx` points.
async function swipeRight(page, selector, dx) {
  const r = await page.locator(selector).boundingBox();
  const y = r.y + r.height / 2, x = r.x + 20;
  await touch(page, selector, [[x, y], ...[1, 2, 3, 4, 5, 6, 7, 8].map(i => [x + dx * i / 8, y])]);
  await sleep(450);
}

// Imported monthly charges: Netflix and two Apple plans (and a one-off at
// Apple); Gym Co typed in by hand.
function subsData() {
  const d = makeData();
  const on = (m, day) => new Date(Y, M - 2 + m, day, 12).getTime();   // the last two months and this one
  let n = 0;
  const imp = (title, cents, ts, env) => d.expenses.push({ id: "sub" + n++, env, cents, title, note: "", ts, plaidId: "ps" + n, plaidCents: cents });
  for (const m of [0, 1, 2]) { imp("Netflix", 1549, on(m, 3), "f"); imp("Apple", 299, on(m, 5), "h"); imp("Apple", 1499, on(m, 8), "h"); }
  imp("Apple", 89900, on(1, 20), "h");
  for (const m of [0, 1, 2]) d.expenses.push({ id: "gym" + m, env: "h", cents: 4500, title: "Gym Co", note: "", ts: on(m, 1) });
  return d;
}

test("subscriptions: found from imported charges, with a monthly total; swipe left = not one; add one from the Ledger", () => withApp(async ({ page, sheet, saved }) => {
  await page.click('[data-act="settings"]');
  await sleep(450);
  await sheet().locator("#rules").click();
  await sleep(450);
  assert.deepEqual(await sheet().locator("#mSeg button").evaluateAll(b => b.map(x => x.getAttribute("aria-label"))), ["Merchants", "Subscriptions"]);
  await sheet().locator('[data-mview="subs"]').click();
  const names = () => sheet().locator("#subList .sub-row .name").allInnerTexts();
  assert.deepEqual((await names()).sort(), ["Apple", "Apple", "Netflix"], "two Apple plans; the one-off and the typed-in gym aren't");
  assert.equal(await sheet().locator("#subList .hero-amt").innerText(), "$33.47", "2.99 + 14.99 + 15.49");
  assert.match(await sheet().locator('#subList .swipe[data-id="f:netflix:1549"]').innerText(), /Netflix\s+Eating out · Next \w{3} 3\s+\$15\.49\s+monthly/);
  // Swipe Netflix away: not a subscription, for good.
  await swipeRight(page, '.swipe[data-kind="sub"][data-id="f:netflix:1549"] .swipe-body', -320);
  await sleep(400);
  assert.deepEqual((await names()).sort(), ["Apple", "Apple"]);
  assert.deepEqual((await saved()).bank.subs.dismissed, [{ key: "netflix", cents: 1549 }]);
  assert.equal(await sheet().locator("#subList .hero-amt").innerText(), "$17.98");
  // Add the gym from the Ledger, yearly; then make it monthly on its page.
  await sheet().locator("#addsub").click();
  await sleep(450);
  await sheet().locator("#sq").fill("gym");
  assert.equal(await sheet().locator("[data-pick]").count(), 3);
  await sheet().locator("[data-pick]").first().click();
  await sleep(450);
  assert.match(await sheet().locator(".as-msg").innerText(), /Gym Co · \$45\.00/);
  await sheet().locator('[data-often="year"]').click();
  await sleep(500);
  const added = (await saved()).bank.subs.added;
  assert.equal(added.length, 1);
  assert.deepEqual({ ...added[0], id: "" }, { id: "", key: "gym co", name: "Gym Co", cents: 4500, every: "year" });
  await sheet().locator(`.swipe[data-id="${added[0].id}"] .swipe-body`).click();
  await sleep(450);
  assert.equal(await sheet().locator(".sheet-title").innerText(), "Gym Co");
  assert.equal(await sheet().locator(".sub-charge").count(), 3, "its charges");
  await sheet().locator('[data-every="month"]').click();
  await sleep(200);
  assert.equal((await saved()).bank.subs.added[0].every, "month");
  assert.equal(await sheet().locator('[data-every="month"]').getAttribute("class"), "on");
  await sheet().locator("#done").click();
  await sleep(400);
  // Changing how often a found one is makes it one of yours; its page stays open.
  await sheet().locator('.swipe[data-id="f:apple:1499"] .swipe-body').click();
  await sleep(450);
  await sheet().locator('[data-every="week"]').click();
  await sleep(200);
  assert.equal(await sheet().locator(".sheet-title").innerText(), "Apple");
  assert.equal(await sheet().locator('[data-every="week"]').getAttribute("class"), "on");
  assert.deepEqual((await saved()).bank.subs.added.map(a => [a.key, a.cents, a.every]), [["gym co", 4500, "month"], ["apple", 1499, "week"]]);
}, { data: subsData() }));

test("expenses: swipe right for a refund (filled in, still to approve); not on refunds, moves or the Trash", () => withApp(async ({ page, sheet, saved }) => {
  await page.click('[data-act="tab"][data-id="arch"]');
  await page.click('[data-act="expview"][data-id="archive"]');
  const sel = '.swipe[data-id="imp"] .swipe-body';
  // A short swipe uncovers the green refund button.
  await swipeRight(page, sel, 100);
  assert.ok(await page.locator('.swipe[data-id="imp"].open-r').count(), "open on the left");
  const bg = await page.locator('.swipe[data-id="imp"] .swipe-right').evaluate(e => getComputedStyle(e).backgroundColor);
  assert.equal(bg, "rgb(52, 199, 89)", "green");
  await page.click('.swipe[data-id="imp"] .swipe-right .sr');
  await sleep(450);
  assert.equal(await sheet().locator('[data-seg="refund"].on').count(), 1, "a refund");
  assert.equal(await sheet().locator("#amt").innerText(), "+$25");
  assert.equal(await sheet().locator("#title").inputValue(), "Groceries Co-op");
  const n = (await saved()).expenses.length;
  await sheet().locator("#ok").click();
  await sleep(450);
  const d = await saved();
  assert.equal(d.expenses.length, n + 1);
  assert.ok(d.expenses.some(x => x.cents === -2500 && x.env === "g" && x.title === "Groceries Co-op"));
  // The refund itself, moves and trashed things can't be swiped right.
  await page.click('[data-act="expview"][data-id="archive"]');
  const refundRow = d.expenses.find(x => x.cents === -2500);
  assert.equal(await page.locator(`.swipe[data-id="${refundRow.id}"][data-right]`).count(), 0);
  assert.equal(await page.locator('.swipe-body[data-act="moveedit"]').count(), 0);
  assert.equal(await page.locator(".swipe[data-right]").count(), d.expenses.filter(x => x.cents > 0).length);
}, { data: withInbox(), keychain: KEYS }));

test("payments: pick an app in Settings; swiping far right makes a request link to share or copy", () => withApp(async ({ page, sheet, saved, ctx }) => {
  await page.click('.title-row [data-act="settings"]');
  await sleep(450);
  assert.equal(await sheet().locator("#payval").innerText(), "Off");
  await sheet().locator("#pay").click();
  await sleep(450);
  await sheet().locator('[data-name="venmo"]').fill("@sam-lee");
  await sheet().locator('[data-name="paypal"]').fill("samlee");
  await sheet().locator('[data-use="venmo"] .pay-name').click();
  let d = await saved();
  assert.deepEqual(d.settings.pay, { use: "venmo", names: { venmo: "@sam-lee", paypal: "samlee" } });
  await sheet().locator("#done").click(); await sleep(400);
  assert.equal(await sheet().locator("#payval").innerText(), "Venmo");
  await sheet().locator("#done").click(); await sleep(400);

  await page.click('[data-act="tab"][data-id="arch"]');
  await page.click('[data-act="expview"][data-id="archive"]');
  // Far right: the app's colour and mark, then the request sheet.
  const sel = '.swipe[data-id="imp"] .swipe-body';
  const r = await page.locator(sel).boundingBox(), y = r.y + r.height / 2;
  await page.evaluate(async ({ sel, x0, y }) => {
    const el = document.querySelector(sel);
    const t = x => new Touch({ identifier: 1, target: el, clientX: x, clientY: y });
    const fire = (type, x) => el.dispatchEvent(new TouchEvent(type, { bubbles: true, cancelable: true, touches: type === "touchend" ? [] : [t(x)], changedTouches: [t(x)] }));
    fire("touchstart", x0);
    const scales = [];
    for (let i = 1; i <= 10; i++) {
      fire("touchmove", x0 + 300 * i / 10); await new Promise(r => setTimeout(r, 16));
      const m = (document.querySelector('.swipe[data-id="imp"] .sr-pay svg').style.transform.match(/scale\(([\d.]+)\)/) || [])[1];
      if (document.querySelector('.swipe[data-id="imp"]').classList.contains("far")) scales.push(+m);
    }
    window.__scales = scales;
    await new Promise(r => setTimeout(r, 250));   // the colour fades from green
    window.__far = document.querySelector('.swipe[data-id="imp"]').classList.contains("far");
    window.__bg = getComputedStyle(document.querySelector('.swipe[data-id="imp"] .swipe-right')).backgroundColor;
    fire("touchend", x0 + 300);
  }, { sel, x0: r.x + 20, y });
  assert.equal(await page.evaluate(() => window.__far), true);
  assert.equal(await page.evaluate(() => window.__bg), "rgb(0, 140, 255)", "Venmo blue");
  const scales = await page.evaluate(() => window.__scales);
  assert.ok(scales.length >= 2 && scales[scales.length - 1] > scales[0], `the mark grows as the row slides further (${scales})`);
  assert.ok(Math.max(...scales) <= 1.18 * 1.5 + 1e-9, "…up to a limit");
  await sleep(450);
  assert.match(await sheet().innerText(), /Venmo · @sam-lee/);
  await sheet().locator('[data-part="2"]').click();
  assert.equal(await sheet().locator("#rlink").innerText(), "https://venmo.com/sam-lee?txn=pay&amount=12.50&note=Groceries+Co-op");
  await sheet().locator("#share").click();
  await sleep(500);
  assert.deepEqual(ctx.shared, [["Groceries Co-op · $12.50\nhttps://venmo.com/sam-lee?txn=pay&amount=12.50&note=Groceries+Co-op"]]);

  // Inbox charges get the request too (no refund), with whichever app is picked.
  d = await saved(); d.settings.pay.use = "paypal";
  await page.click('.title-row [data-act="settings"]'); await sleep(450);
  await sheet().locator("#pay").click(); await sleep(450);
  await sheet().locator('[data-use="paypal"] .pay-name').click();
  await sheet().locator("#done").click(); await sleep(400);
  await sheet().locator("#done").click(); await sleep(400);
  await page.click('[data-act="expview"][data-id="inbox"]');
  assert.equal(await page.locator('.swipe[data-id="c2"]').getAttribute("data-right"), "pay");
  await swipeRight(page, '.swipe[data-id="c2"] .swipe-body', 80);
  await page.click('.swipe[data-id="c2"] .swipe-right .sr');
  await sleep(450);
  await sheet().locator("#copy").click();
  await sleep(400);
  assert.deepEqual(ctx.copied, ["https://paypal.me/samlee/8.20"]);
}, { data: withInbox(), keychain: KEYS }));

test("payments: Cash App links put the amount after the $cashtag", () => withApp(async ({ page, sheet, ctx }) => {
  await page.click('[data-act="tab"][data-id="arch"]');
  await page.click('[data-act="expview"][data-id="inbox"]');
  await swipeRight(page, '.swipe[data-id="c2"] .swipe-body', 300);
  assert.match(await sheet().locator("#rlink").innerText(), /^https:\/\/cash\.app\/\$lee\/8\.20$/);
}, { data: Object.assign(withInbox(), { settings: { pay: { use: "cashapp", names: { cashapp: "$lee" } } } }), keychain: KEYS }));

test("sheets: the page behind an open sheet stays put", () => withApp(async ({ page, sheet }) => {
  await page.click('[data-act="tab"][data-id="arch"]');
  await page.click('[data-act="expview"][data-id="archive"]');
  await page.evaluate(() => scrollTo(0, 200));
  await page.$eval('.title-row [data-act="settings"]', b => b.click());
  await sleep(450);
  assert.equal(await page.evaluate(() => document.body.classList.contains("locked")), true);
  assert.equal(await page.evaluate(() => getComputedStyle(document.body).position), "fixed");
  await sheet().locator("#done").click();
  await sleep(450);
  assert.equal(await page.evaluate(() => document.body.classList.contains("locked")), false);
}, { data: withInbox(), keychain: KEYS }));

test("payments: an app can be picked without a username, but Done waits for one", () => withApp(async ({ page, sheet, saved }) => {
  await page.click('.title-row [data-act="settings"]');
  await sleep(450);
  await sheet().locator("#pay").click();
  await sleep(450);
  const done = () => sheet().locator("#done");
  assert.equal(await done().isDisabled(), false, "Off is fine");
  // Picked without a username: ticked, its box is ready for typing (placeholder in red), Done is off.
  await sheet().locator('[data-use="cashapp"] .pay-name').click();
  await sleep(200);
  assert.equal(await sheet().locator('[data-use="cashapp"] .tick svg').count(), 1);
  assert.equal(await page.evaluate(() => document.activeElement.dataset.name), "cashapp");
  assert.equal(await sheet().locator('[data-name="cashapp"].need').count(), 1);
  assert.equal(await done().isDisabled(), true);
  // Tapping outside doesn't close it either.
  const layers = await page.locator(".layer:not(.closing)").count();
  await page.locator(".layer").last().locator(".backdrop").click({ position: { x: 20, y: 20 } });
  await sleep(400);
  assert.equal(await page.locator(".layer:not(.closing)").count(), layers);
  // Typing one enables Done.
  await sheet().locator('[data-name="cashapp"]').fill("$lee");
  assert.equal(await done().isDisabled(), false);
  assert.equal(await sheet().locator('[data-name="cashapp"].need').count(), 0);
  await done().click();
  await sleep(400);
  assert.deepEqual((await saved()).settings.pay, { use: "cashapp", names: { cashapp: "$lee" } });
  assert.equal(await page.locator(".layer:not(.closing)").count(), layers - 1);
}));

test("envelopes: the edit sheet has no Delete button; the ⊖ badge while rearranging deletes", () => withApp(async ({ page, sheet }) => {
  await touch(page, '#envList .env[data-id="h"]', [[100, 300]], 600);   // hold to rearrange
  await sleep(500);   // the app ignores taps for a moment after a hold
  await page.$eval('#envList .env[data-id="h"] .main', e => e.click());   // it's jiggling, so tap without waiting for it to sit still
  await sleep(450);
  assert.equal(await sheet().locator(".sheet-title").innerText(), "Edit Envelope");
  assert.doesNotMatch(await sheet().innerText(), /Delete Envelope/);
  await sheet().locator("#cancel").click();
  await sleep(450);
  await page.$eval('#envList .env[data-id="h"] .del', e => e.click());
  await sleep(450);
  assert.match(await sheet().innerText(), /Delete “Household”\?/);
}));

const shownPage = page => page.$$eval(".env-page", ps => ps.findIndex(p => !p.hidden));

test("savings: a second card on the Envelopes tab, with its own list; totals leave savings out", () => withApp(async ({ page }) => {
  assert.equal(await page.locator(".hero-amt").first().innerText(), "$262.11", "Left to spend: everyday envelopes only");
  assert.equal(await shownPage(page), 0);
  assert.equal(await page.locator("#envList .env").count(), 5);
  await page.click('[data-act="ecard"][data-id="1"]');
  await sleep(600);
  assert.equal(await shownPage(page), 1);
  assert.equal(await page.locator("#envCards .hero").nth(1).locator(".hero-amt").innerText(), "$600.00");
  const vac = page.locator('#saveList .env[data-id="s"]');
  assert.match(await vac.locator(".amt").innerText(), /\$550\.00\s*saved/);
  assert.equal(await vac.locator(".meta").innerText(), "$550.00 of $1,500.00");
  const frac = await vac.locator(".meter i").evaluate(i => i.getBoundingClientRect().width / i.parentElement.getBoundingClientRect().width);
  assert.ok(Math.abs(frac - 550 / 1500) < 0.01, String(frac));
  assert.equal(await page.locator('#saveList .env[data-id="c"] .meta').innerText(), "$50.00 a month");
  // The card stays while the app is open.
  await page.click('[data-act="tab"][data-id="hist"]');
  await page.click('[data-act="tab"][data-id="env"]');
  await sleep(300);
  assert.equal(await shownPage(page), 1);
  // Swiping back shows the everyday list again.
  await page.$eval("#envCards", b => b.scrollTo({ left: 0 }));
  await sleep(400);
  assert.equal(await shownPage(page), 0);
  // History's Spent card leaves savings out too.
  await page.click('[data-act="tab"][data-id="hist"]');
  assert.match(await page.locator("#histCards .hero-sub").first().innerText(), /^of \$2,500\.00/);
}, { data: withSavings() }));

test("savings: New Saving Envelope makes one that keeps leftovers, with an optional target", () => withApp(async ({ page, sheet, saved }) => {
  await page.click('[data-act="add"]');
  await sleep(450);
  assert.equal(await sheet().locator(".sheet-title").innerText(), "New Envelope");
  assert.equal(await sheet().locator("#goal").count(), 0);
  await sheet().locator("#cancel").click();
  await sleep(450);
  await page.click('[data-act="ecard"][data-id="1"]');
  await sleep(600);
  await page.click('.env-page:not([hidden]) [data-act="add"][data-id="save"]');   // the empty Savings card's button
  await sleep(450);
  assert.equal(await sheet().locator(".sheet-title").innerText(), "New Saving Envelope");
  assert.equal(await sheet().locator("#pace").count(), 0, "no Track Pace");
  await sheet().locator("#nm").fill("Car");
  await sheet().locator("#bd").fill("100");
  await sheet().locator("#goal").fill("0");
  assert.equal(await sheet().locator("#ok").isDisabled(), true, "a target must be above zero");
  await sheet().locator("#goal").fill("5000");
  await sheet().locator("#ok").click();
  await sleep(450);
  const car = (await saved()).envelopes.find(e => e.name === "Car");
  assert.equal(car.keep, `${Y}-${String(M + 1).padStart(2, "0")}`);
  assert.equal(car.goal, 500000);
  assert.equal(await page.locator(`#saveList .env[data-id="${car.id}"] .meta`).innerText(), "$100.00 of $5,000.00");
  assert.equal(await page.locator("#envList .env").count(), 5, "not with the everyday envelopes");
}));

test("savings: spending shows the balance; deleting one keeps it in History", () => withApp(async ({ page, sheet, saved }) => {
  await page.click('[data-act="ecard"][data-id="1"]');
  await sleep(600);
  await page.click('#saveList .env[data-id="s"]');
  await sleep(450);
  assert.equal(await sheet().locator("#after").innerText(), "$550.00 left");
  await sheet().locator("#cancel").click();
  await sleep(450);
  await touch(page, '#saveList .env[data-id="c"]', [[100, 300]], 600);   // hold to rearrange
  await sleep(500);
  await page.$eval('#saveList .env[data-id="c"] .del', e => e.click());
  await sleep(450);
  assert.match(await sheet().innerText(), /Its \$50\.00 will be gone/);
  await sheet().locator("#yes").click();
  await sleep(450);
  const c = (await saved()).envelopes.find(e => e.id === "c");
  assert.equal(c.deleted, true, "kept (deleted), though it has no expenses");
  assert.equal(await page.locator('#saveList .env[data-id="c"]').count(), 0);
  await page.click('[data-act="tab"][data-id="hist"]');
  assert.match(await page.locator("#chips").innerText(), /New phone/);
}, { data: withSavings() }));

// Software Update: a built script whose stamp line says this version and build.
const release = (version, build, extra = "") => ({ code: `// icon-color: green; icon-glyph: envelope;\n// Gudget ${version} · build ${build} · abcdef1\n${extra}` });
const openAbout = async (page, sheet) => {
  await page.click('[data-act="settings"]');
  await sleep(600);
  return sheet().locator("#updval");
};

test("software update: up to date when GitHub has the same or an older build", () => withApp(async ({ page, sheet, ctx }) => {
  const val = await openAbout(page, sheet);
  assert.equal(await val.innerText(), "Up to date");
  assert.equal(ctx.files[SCRIPT_FILE], "// the script as installed");
  assert.ok(!ctx.requested.some(u => u.endsWith(".sig")), "an older build's signature isn't needed");
}, { release: release("1.0.0", 1) }));

test("software update: no internet or no release shows it couldn't check", async () => {
  await withApp(async ({ page, sheet }) => assert.equal(await (await openAbout(page, sheet)).innerText(), "Couldn't check"), { release: null });
  await withApp(async ({ page, sheet }) => assert.equal(await (await openAbout(page, sheet)).innerText(), "Couldn't check"), { release: { status: 404, code: "Not Found" } });
  await withApp(async ({ page, sheet }) => assert.equal(await (await openAbout(page, sheet)).innerText(), "Couldn't check"), { release: { code: "<html>not a script</html>" } });
});

test("software update: a newer build is offered, and installing replaces the script (keeping a backup)", () => withApp(async ({ page, sheet, ctx }) => {
  const val = await openAbout(page, sheet);
  assert.equal(await val.innerText(), "9.9.9 available");
  await sheet().locator("#update").click();
  await sleep(450);
  assert.match(await sheet().locator(".as-msg").innerText(), /Update to Gudget 9\.9\.9\?/);
  await sheet().locator("#yes").click();
  await sleep(700);
  assert.match(await sheet().locator(".as-msg").innerText(), /Gudget 9\.9\.9 is installed/);
  assert.equal(ctx.files[SCRIPT_FILE], release("9.9.9", 99999, "new code").code);
  assert.equal(ctx.files["/docs/EnvelopeBudget/script-backup.js"], "// the script as installed");
  assert.ok(ctx.requested.includes("https://github.com/Ezuharad/envelope-budget/releases/download/v9.9.9/Envelope.Budget.js.sig"), "the signature from that release, not whatever is latest by then");
}, { release: signed(release("9.9.9", 99999, "new code").code) }));

// 2.13–2.16.1's .sig was all ASCII, which Scriptable on iOS 27 reads as
// UTF-7 (the harness's textData does too): the bytes are decoded by the app now.
const asciiSig = rel => { const { enc, ...old } = JSON.parse(rel.sig); return { code: rel.code, sig: JSON.stringify(old) }; };
test("software update: an all-ASCII .sig (read as UTF-7 by iOS 27) is still accepted", () => withApp(async ({ page, sheet }) => {
  assert.equal(await (await openAbout(page, sheet)).innerText(), "9.9.9 available");
}, { release: asciiSig(signed(release("9.9.9", 99999, "new code").code)) }));

// A newer build that isn't signed with Gudget's keys is never offered or installed.
const other = newReleaseKeys().secret, newCode = release("9.9.9", 99999, "new code").code;
const notSigned = {
  "no signature": { code: newCode },
  "a changed file": { code: newCode + "evil()", sig: signed(newCode).sig },
  "someone else's keys": signed(newCode, other),
  "only one of the two signatures right": { code: newCode, sig: JSON.stringify({ ...JSON.parse(signed(newCode).sig), slhdsa: JSON.parse(signed(newCode, other).sig).slhdsa }) },
  "a broken .sig": { code: newCode, sig: "<html>Not Found</html>" },
};
for (const [what, rel] of Object.entries(notSigned)) {
  test(`software update: a newer build with ${what} is blocked, and the script isn't touched`, () => withApp(async ({ page, sheet, ctx }) => {
    const val = await openAbout(page, sheet);
    assert.equal(await val.innerText(), "Not signed");
    assert.match(await val.getAttribute("class"), /danger/);
    await sheet().locator("#update").click();
    await sleep(450);
    assert.match(await sheet().locator(".as-msg").innerText(), /Update blocked[\s\S]*isn't signed with Gudget's key/);
    assert.equal(ctx.files[SCRIPT_FILE], "// the script as installed");
    assert.ok(!("/docs/EnvelopeBudget/script-backup.js" in ctx.files));
  }, { release: rel }));
}

// Track Pace (an envelope's edit sheet): off for things paid at once, like rent.
const unpacedRent = () => { const d = makeData(); d.envelopes.find(e => e.id === "r").pace = false; return d; };

test("track pace: an envelope that doesn't track pace isn't orange, and the Line chart's pace counts it up front", async () => {
  let paced;
  await withApp(async ({ page }) => {
    paced = await page.$eval('#envList .env[data-id="r"] .amt', e => e.className);
    await page.click('[data-act="tab"][data-id="hist"]');
    await sleep(300);
    assert.equal(await page.locator("#chart line.c-ideal").count(), 1, "a straight even-pace line");
  });
  assert.match(paced, /\borange\b/, "Rent, all paid on the 1st, is ahead of pace");
  await withApp(async ({ page }) => {
    assert.match(await page.$eval('#envList .env[data-id="r"] .amt', e => e.className), /\bgreen\b/);
    await page.click('[data-act="tab"][data-id="hist"]');
    await sleep(300);
    await page.click('#chips [data-act="legend"][data-id="r"]');   // Rent starts left out; put it back
    await sleep(200);
    assert.equal(await page.locator("#chart polyline.c-ideal").count(), 1, "the pace line drops by Rent's budget on day 1");
  }, { data: unpacedRent() });
});

test("history: envelopes that don't track pace get their own titled part of the list, with on/off chips", () => withApp(async ({ page }) => {
  const ids = sel => page.$$eval(sel, b => b.map(x => x.dataset.id));
  const on = () => ids('#chips [data-act="legend"]:not(.off)');
  const tap = async id => { await page.click(`#chips [data-act="legend"][data-id="${id}"]`); await sleep(150); };
  await page.click('[data-act="tab"][data-id="hist"]');
  await sleep(300);
  assert.deepEqual(await page.$$eval("#chips .chip-h", e => e.map(x => x.textContent)), ["Tracking pace", "Not tracking pace"]);
  assert.equal(await page.locator("#chips .chip-sep").count(), 1);
  const all = await ids('#chips [data-act="legend"]'), paced = all.filter(id => id !== "r");
  assert.equal(all[all.length - 1], "r", "Rent is in the second part");
  assert.deepEqual(await on(), paced, "Rent starts off; the others all show");
  await tap("g");                      // a filter chip: only it now
  assert.deepEqual(await on(), ["g"]);
  await tap("r");                      // an on/off chip: just adds Rent
  assert.deepEqual(await on(), ["g", "r"]);
  await page.click('[data-act="hview"][data-id="cal"]');   // the same on every chart
  await sleep(250);
  assert.deepEqual(await on(), ["g", "r"]);
  await tap("r");
  assert.deepEqual(await on(), ["g"]);
  await tap("g");                      // nothing picked in the filter part: all of it again
  assert.deepEqual(await on(), paced);
}, { data: unpacedRent() }));

test("history: when every envelope tracks pace, the list is one set of filter chips without titles", () => withApp(async ({ page }) => {
  await page.click('[data-act="tab"][data-id="hist"]');
  await sleep(300);
  assert.equal(await page.locator("#chips .chip-h, #chips .chip-sep").count(), 0);
}));

test("track pace: the switch in the edit sheet turns it off and on", () => withApp(async ({ page, sheet, saved }) => {
  const edit = async () => {
    await touch(page, '#envList .env[data-id="r"]', [[100, 300]], 600);   // hold to rearrange
    await sleep(500);
    await page.$eval('#envList .env[data-id="r"] .main', e => e.click());
    await sleep(450);
  };
  await edit();
  assert.equal(await sheet().locator("#pace").isChecked(), true, "on by default");
  await sheet().locator("label.toggle").click();
  await sheet().locator("#ok").click();
  await sleep(450);
  assert.equal((await saved()).envelopes.find(e => e.id === "r").pace, false);
  assert.match(await page.$eval('#envList .env[data-id="r"] .amt', e => e.className), /\bgreen\b/);
  await page.click('[data-act="edit"]');   // Done
  await sleep(300);
  await edit();
  assert.equal(await sheet().locator("#pace").isChecked(), false);
  await sheet().locator("label.toggle").click();
  await sheet().locator("#ok").click();
  await sleep(450);
  assert.ok(!("pace" in (await saved()).envelopes.find(e => e.id === "r")), "back on: the field is removed");
}));

test("merchants: a merchant's sheet has no Delete button (swipe left deletes)", () => withApp(async ({ page, sheet }) => {
  await page.click('[data-act="settings"]');
  await sleep(450);
  await sheet().locator("#rules").click();
  await sleep(450);
  await sheet().locator('.swipe[data-kind="rule"] .swipe-body').first().click();
  await sleep(450);
  assert.match(await sheet().innerText(), /Edit Merchant/);
  assert.doesNotMatch(await sheet().innerText(), /Delete Merchant/);
  assert.equal(await sheet().locator("label:has(#mn) span").innerText(), "Name");
  assert.equal(await sheet().locator("#forget").count(), 0);
}, { data: (() => { const d = makeData(); d.bank = { items: [], inbox: [], ignored: [], rules: { cafe: "f" }, ruleNames: { cafe: "Cafe" } }; return d; })() }));

test("track pace: History's charts start with envelopes that don't track pace left out", () => withApp(async ({ page }) => {
  const off = () => page.$$eval("#chips button.off", bs => bs.map(b => b.dataset.id));
  await page.click('[data-act="tab"][data-id="hist"]');
  await sleep(300);
  assert.deepEqual(await off(), ["r"], "Line: Rent starts unpicked");
  assert.equal(await page.locator("#chart line.c-ideal").count(), 1, "a straight pace line without Rent");
  for (const v of ["cal", "area"]) {
    await page.click(`[data-act="hview"][data-id="${v}"]`);
    await sleep(250);
    assert.deepEqual(await off(), ["r"], `${v}: same filter`);
  }
  await page.click('[data-act="hview"][data-id="burn"]');
  await sleep(250);
  await page.click('#chips [data-act="legend"][data-id="r"]');   // picking Rent too = everything
  await sleep(200);
  assert.deepEqual(await off(), []);
  assert.equal(await page.locator("#chart polyline.c-ideal").count(), 1, "with Rent, its budget is due on day 1");
  await page.click('[data-act="prev"]');
  await sleep(250);
  await page.click('[data-act="next"]');
  await sleep(250);
  assert.deepEqual(await off(), ["r"], "a new month starts from the default again");
}, { data: unpacedRent() }));

test("merchants: rows show the merchant's logo, or its first letter", () => withApp(async ({ page, sheet }) => {
  // A tiny PNG, served inside the test browser (nothing goes to the internet).
  const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==", "base64");
  await page.route("https://logos.test/**", r => r.fulfill({ status: 200, contentType: "image/png", body: png }));
  await page.route("https://broken.test/**", r => r.fulfill({ status: 404, body: "" }));
  await page.click('[data-act="settings"]');
  await sleep(450);
  await sheet().locator("#rules").click();
  await sleep(600);
  const row = k => sheet().locator(`.swipe[data-id="${k}"] .m-logo`);
  assert.equal(await row("shell").locator("img").getAttribute("src"), "https://logos.test/shell.png");
  assert.equal(await row("shell").evaluate(e => e.querySelector("img").naturalWidth), 1, "the logo loaded");
  assert.equal(await row("cafe").locator("img").count(), 0, "no logo: no picture");
  assert.equal(await row("cafe").getAttribute("data-letter"), "C");
  assert.equal(await row("tj").locator("img").count(), 0, "a logo that doesn't load is removed (the letter shows)");
  assert.equal(await row("tj").getAttribute("data-letter"), "T");
}, { data: (() => {
  const d = makeData();
  d.bank = { items: [], inbox: [], ignored: [], rules: { cafe: "f", shell: "t", tj: "g" },
    ruleNames: { cafe: "Cafe", shell: "Shell", tj: "Trader Joe's" },
    logos: { shell: "https://logos.test/shell.png", tj: "https://broken.test/tj.png" } };
  return d;
})() }));

test("app: if the page dies in the background (black screen), it's drawn again and keeps working", () => withApp(async ({ page, ctx, saved }) => {
  await sleep(300);
  ctx.dead = true;                       // what iOS does to the page while Gudget sits in the background
  for (let i = 0; i < 120 && !ctx.reloads; i++) await sleep(100);   // noticed within ~8–10 s
  assert.equal(ctx.reloads, 1, "drawn again");
  await sleep(500);
  assert.equal(await page.locator("h1.large").first().innerText(), "Envelopes");
  // And it still saves: change a setting.
  await page.click('[data-act="settings"]');
  await sleep(450);
  await page.locator('.layer [data-bars="spent"]').click();
  assert.equal((await saved()).settings.bars, "spent");
}));

test("app: if the page is shut down as it opens (black screen), it's drawn again within seconds", () => withApp(async ({ page, ctx }) => {
  for (let i = 0; i < 50 && !ctx.reloads; i++) await sleep(100);
  assert.equal(ctx.reloads, 1, "drawn again within ~3 s, not after 20");
  await sleep(300);
  assert.equal(await page.locator("h1.large").first().innerText(), "Envelopes");
}, { deadAtStart: true }));

test("app: a page that's only slow to answer (just back from the background) isn't drawn again", () => withApp(async ({ page, ctx, saved }) => {
  await sleep(300);
  // The page's next "still here" comes 7 s late, past the script's 6 s wait.
  await page.evaluate(() => {
    const wait = window.__wait;
    window.__wait = function () { const c = completion; window.__wait = wait; setTimeout(() => { window.completion = c; wait(); }, 7000); };
  });
  await sleep(11000);
  assert.equal(ctx.reloads, undefined, "not drawn again");
  await page.click('[data-act="settings"]');
  await sleep(450);
  await page.locator('.layer [data-bars="spent"]').click();
  assert.equal((await saved()).settings.bars, "spent", "still saves");
}));

test("tabs: dragging along the tab bar switches tabs as the finger passes over them", () => withApp(async ({ page }) => {
  const centre = async id => { const r = await page.locator(`[data-act="tab"][data-id="${id}"]`).boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2]; };
  const [x0, y] = await centre("env"), [x1] = await centre("arch");
  // Hold on Envelopes, slide to the Ledger (passing History), lift there.
  await page.evaluate(async ({ x0, x1, y }) => {
    let el = document.elementFromPoint(x0, y);
    const t = x => new Touch({ identifier: 1, target: el, clientX: x, clientY: y });
    const fire = (type, x) => el.dispatchEvent(new TouchEvent(type, { bubbles: true, cancelable: true, touches: type === "touchend" ? [] : [t(x)], changedTouches: [t(x)] }));
    fire("touchstart", x0);
    for (let i = 1; i <= 8; i++) { fire("touchmove", x0 + (x1 - x0) * i / 8); await new Promise(r => setTimeout(r, 16)); }
    fire("touchend", x1);
  }, { x0, x1, y });
  assert.equal(await page.locator('#tabbar .on').getAttribute("data-id"), "arch");
  assert.equal(await page.locator("h1.large").first().innerText(), "Ledger");
}));

test("accounts: hold to jiggle, drag within a group, ⊖ hides (after asking)", () => withApp(async ({ page, saved, openAccounts, accounts }) => {
  await openAccounts();
  const names = () => page.locator(".acct-row .name").evaluateAll(e => e.map(x => x.firstChild.textContent));
  assert.deepEqual(await names(), ["Checking", "Savings", "Card"]);
  // Hold Savings, then drag it above Checking.
  const r = await page.locator('.acct-row[data-id="i:s"]').boundingBox(), y = r.y + r.height / 2;
  await touch(page, '.acct-row[data-id="i:s"]', [[200, y], ...[1, 2, 3, 4, 5, 6].map(i => [200, y - i * 15])], 500);
  await sleep(500);
  assert.deepEqual(await names(), ["Savings", "Checking", "Card"]);
  assert.deepEqual((await saved()).bank.acctOrder, ["i:s", "i:c", "i:k"]);
  assert.equal(await page.locator("body.edit").count(), 1, "jiggling");
  assert.equal(await accounts().count(), 1, "the sheet stays open (not swiped down by the drag)");
  await page.locator('.acct-row[data-id="i:c"]').click({ force: true });
  assert.equal(await page.locator(".layer").count(), 2, "tapping while jiggling opens nothing (Settings and Accounts are open)");
  // ⊖ asks, then hides.
  await page.locator('.acct-row[data-id="i:c"] .del').click({ force: true });
  await sleep(400);
  await page.locator(".layer #yes").click();
  await sleep(400);
  assert.deepEqual(await names(), ["Savings", "Card"]);
  assert.equal((await saved()).bank.items[0].accounts.c.hidden, true);
  // Done stops the jiggling first, then closes the sheet.
  await accounts().locator("#done").click();
  assert.equal(await page.locator("body.edit").count(), 0);
  assert.equal(await accounts().count(), 1);
  await accounts().locator("#done").click();
  await sleep(400);
  assert.equal(await accounts().count(), 0);
}, { keychain: KEYS, data: (() => {
  const d = makeData();
  const bal = c => ({ current: c, available: c, limit: null });
  d.bank = { items: [{ item_id: "i", name: "Bank", since: "2026-11-01", cursor: "x", lastSync: Date.now(), error: null, accounts: {
    c: { name: "Checking", type: "depository", bal: bal(100000) }, s: { name: "Savings", type: "depository", bal: bal(500000) },
    k: { name: "Card", type: "credit", bal: { current: 20000, available: 480000, limit: 500000 } } } }],
    inbox: [], ignored: [], rules: {}, ruleNames: {} };
  return d;
})() }));

// One bank with checking, savings and a card (all synced just now).
function acctData(extra = {}) {
  const d = makeData();
  const bal = c => ({ current: c, available: c, limit: null });
  d.bank = { items: [{ item_id: "i", name: "Bank", since: "2026-11-01", cursor: "x", lastSync: FIXED_NOW, error: null, ...extra, accounts: {
    c: { name: "Checking", type: "depository", bal: bal(100000) }, s: { name: "Savings", type: "depository", bal: bal(500000) },
    k: { name: "Card", type: "credit", bal: { current: 20000, available: 480000, limit: 500000 } } } }],
    inbox: [], ignored: [], rules: {}, ruleNames: {} };
  return d;
}

test("accounts: in Settings, above Merchants; the gear and the row get a red dot when a bank needs sign-in", async () => {
  await withApp(async ({ page, sheet }) => {
    assert.equal(await page.locator('[data-act="settings"] .badge.dot').count(), 0);
    await page.click('[data-act="settings"]');
    await sleep(450);
    assert.deepEqual((await sheet().locator(".group").first().locator(".set-row span:first-child").allInnerTexts()), ["Accounts", "Merchants"]);
    assert.equal(await sheet().locator("#acctdot").isVisible(), false);
  }, { keychain: { ...KEYS, "envbudget.plaid.items": '["i"]', "envbudget.plaid.token.i": "t" }, data: acctData() });
  await withApp(async ({ page, sheet, openAccounts, accounts }) => {
    assert.equal(await page.locator('[data-act="settings"] .badge.dot').count(), 1, "on the gear");
    await page.click('[data-act="settings"]');
    await sleep(450);
    assert.equal(await sheet().locator("#acctdot").isVisible(), true, "on the Accounts row");
    await openAccounts();
    assert.equal(await accounts().locator('[data-id="banks"] .alert-dot').count(), 1, "and on Banks");
    await openAccounts("banks");
    const status = accounts().locator(".bank-card .conn .meta");
    assert.equal(await status.innerText(), "Needs you to sign in again");
    const red = await page.evaluate(() => { const x = document.createElement("i"); x.className = "neg"; document.body.append(x); const v = getComputedStyle(x).color; x.remove(); return v; });
    assert.equal(await status.evaluate(e => getComputedStyle(e).color), red, "in red");
  }, { keychain: { ...KEYS, "envbudget.plaid.items": '["i"]', "envbudget.plaid.token.i": "t" }, data: acctData({ error: { error_code: "ITEM_LOGIN_REQUIRED", error_message: "x" } }) });
});

test("accounts: Show on Accounts is on each account's page; its bank's page just lists them", () => withApp(async ({ page, saved, sheet, openAccounts, accounts }) => {
  await openAccounts();
  const names = () => accounts().locator(".acct-row .name").evaluateAll(e => e.map(x => x.firstChild.textContent));
  await accounts().locator('.acct-row[data-id="i:s"]').click();
  await sleep(450);
  assert.match(await sheet().innerText(), /Import Charges[\s\S]*Show on Accounts[\s\S]*Count in Totals/);
  await sheet().locator("label:has(#show)").click();
  assert.equal((await saved()).bank.items[0].accounts.s.hidden, true);
  assert.deepEqual(await names(), ["Checking", "Card"], "gone from the list behind");
  await sheet().locator("#done").click();
  await sleep(400);
  // Banks still lists it (faded, with the hidden icon); its page brings it back.
  await openAccounts("banks");
  assert.equal(await accounts().locator('.bank-card .acct[data-id="i:s"] [aria-label="Hidden"]').count(), 1);
  await accounts().locator(".bank-card .conn").click();
  await sleep(450);
  assert.equal(await sheet().locator('input[type="checkbox"]').count(), 0, "no switches on the bank's page");
  assert.deepEqual(await sheet().locator(".acct .acct-name").allInnerTexts(), ["Checking", "Savings", "Card"]);
  await sheet().locator('.acct[data-id="i:s"]').click();
  await sleep(450);
  assert.equal(await sheet().locator(".sheet-title").innerText(), "Savings");
  assert.equal(await sheet().locator("#bank").count(), 0, "no way back to the bank from here (it's underneath)");
  await sheet().locator("label:has(#show)").click();
  assert.equal((await saved()).bank.items[0].accounts.s.hidden, undefined);
  await sheet().locator("#done").click();
  await sleep(400);
  assert.equal(await sheet().locator('.acct[data-id="i:s"] [aria-label="Hidden"]').count(), 0, "the bank's page follows");
  await sheet().locator("#done").click();
  await sleep(400);
  await openAccounts();
  assert.deepEqual(await names(), ["Checking", "Savings", "Card"]);
}, { keychain: { ...KEYS, "envbudget.plaid.items": '["i"]', "envbudget.plaid.token.i": "t" }, data: acctData() }));

test("envelopes: the line under each bar says what the amounts are", () => withApp(async ({ page }) => {
  for (const t of await page.locator("#envList .env .meta").allInnerTexts())
    assert.match(t, /^\$[\d,]+\.\d\d spent of \$[\d,]+\.\d\d$/);
}));

test("files from before 2.12: a bank with importing off becomes accounts with Import Charges off", () => withApp(async ({ page, saved, openAccounts }) => {
  await openAccounts("banks");
  assert.equal(await page.locator('.bank-card .acct [aria-label="Not importing"]').count(), 1);
  const it = (await saved()).bank.items[0];
  assert.equal(it.disabled, undefined);
  assert.equal(it.accounts.a.noImport, true);
}, { keychain: { ...KEYS, "envbudget.plaid.items": '["i"]', "envbudget.plaid.token.i": "t" }, data: withInbox() }));

test("banks: two connections to the same bank show as one bank; Disconnect covers both", () => withApp(async ({ page, saved, openAccounts }) => {
  await openAccounts("banks");
  assert.equal(await page.locator(".bank-card").count(), 2, "Chase (two connections) and Other Bank");
  assert.match(await page.locator(".bank-card").first().innerText(), /Chase[\s\S]*Freedom[\s\S]*Sapphire/);
  await page.locator(".bank-card .conn").first().click();
  await sleep(450);
  assert.match(await page.locator(".layer").last().locator(".sheet").innerText(), /Freedom[\s\S]*Sapphire/);
  await page.locator(".layer #unlink").click();
  await sleep(500);
  await page.locator(".layer #yes").click();
  await sleep(500);
  assert.deepEqual((await saved()).bank.items.map(i => i.name), ["Other Bank"], "both Chase connections disconnected");
}, { keychain: { ...KEYS, "envbudget.plaid.items": '["a","b","o"]', "envbudget.plaid.token.a": "t", "envbudget.plaid.token.b": "t", "envbudget.plaid.token.o": "t" }, data: (() => {
  const d = makeData();
  const item = (id, name, inst, accounts) => ({ item_id: id, name, ...(inst ? { institution_id: inst } : {}), since: "2026-11-01", cursor: "x", lastSync: Date.now(), error: null, accounts });
  d.bank = { items: [
    item("a", "Chase", null, { f: { name: "Freedom", type: "credit", mask: "1111" } }),            // from before 2.10: matched by name
    item("b", "Chase", "ins_chase", { s: { name: "Sapphire", type: "credit", mask: "2222" } }),
    item("o", "Other Bank", "ins_other", { c: { name: "Checking", type: "depository", mask: "3333" } }),
  ], inbox: [], ignored: [], rules: {}, ruleNames: {} };
  return d;
})() }));

test("envelopes: the bars line up however long each amount is", async () => {
  const data = makeData();
  data.expenses = data.expenses.filter(x => x.env !== "h");    // Household: nothing spent ($100.00 left)
  data.envelopes.find(e => e.id === "g").budget = 1200000;     // Groceries: a five-figure amount left
  await withApp(async ({ page }) => {
    const bars = await page.$$eval("#envList .env .meter", ms => ms.map(m => { const r = m.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right)]; }));
    const amts = await page.$$eval("#envList .env .amt b, #envList .env .amt", as => as.map(a => a.textContent));
    assert.ok(bars.length >= 3, "several envelopes");
    assert.ok(bars.every(b => b[0] === bars[0][0] && b[1] === bars[0][1]), `same left and right edges: ${JSON.stringify(bars)} for ${amts}`);
  }, { data });
});

// History's second card: lifetime savings over finished months.
const savedCard = page => page.locator("#histCards .hero").nth(1);

test("history: swiping the Spent card shows Saved, the money left over in finished months", () => withApp(async ({ page }) => {
  await page.click('[data-act="tab"][data-id="hist"]');
  await sleep(300);
  // November is still going, so only October counts: Groceries $600 budget − $54 spent.
  assert.match(await savedCard(page).innerText(), /SAVED\s+\$546\.00\s+1 month since Oct 2026/i);
  await page.click('[data-act="prev"]');   // October: the same, up to and including it
  await sleep(300);
  assert.match(await savedCard(page).innerText(), /\$546\.00\s+1 month since Oct 2026/);
}));

test("history: a month that went over counts against Saved", () => {
  const d = makeData();
  d.budgets = { "2026-09": { g: 10000 }, "2026-10": { g: 10000, r: 5000 } };
  d.expenses.push({ id: "sep", env: "g", cents: 12000, title: "Big shop", note: "", ts: new Date(2026, 8, 10, 12).getTime() });
  // September: $100 − $120 = −$20. October: Groceries $100 − $54, Rent $50 − $0 = $96. Total $76.
  return withApp(async ({ page }) => {
    await page.click('[data-act="tab"][data-id="hist"]');
    await sleep(300);
    assert.match(await savedCard(page).innerText(), /\$76\.00\s+2 months since Sep 2026/);
  }, { data: d });
});

test("history: the dots switch cards, and the card stays when the month changes", () => withApp(async ({ page }) => {
  await page.click('[data-act="tab"][data-id="hist"]');
  await sleep(300);
  const left = () => page.$eval("#histCards", b => b.scrollLeft);
  const on = () => page.$$eval("#histDots button", bs => bs.findIndex(b => b.classList.contains("on")));
  assert.equal(await left(), 0);
  await page.click('#histDots [data-id="1"]');
  await sleep(700);
  assert.ok(await left() > 0, "scrolled to Saved");
  assert.equal(await on(), 1);
  await page.click('[data-act="prev"]');
  await sleep(400);
  assert.ok(await left() > 0, "still on Saved in October");
  assert.equal(await on(), 1);
}));

test("history: days after today can't be tapped in the Calendar (like the Line chart)", () => withApp(async ({ page }) => {
  await page.click('[data-act="tab"][data-id="hist"]');
  await page.click('[data-act="hview"][data-id="cal"]');
  await sleep(300);
  const readout = () => page.locator("#readout").innerText();
  const before = await readout();
  const future = page.locator(".cal-d.future").first();
  assert.ok(await future.isDisabled(), "a day after today is disabled");
  await future.dispatchEvent("click");
  await sleep(200);
  assert.equal(await readout(), before, "nothing picked");
  assert.equal(await page.locator(".cal-d.sel").count(), 0);
  await page.locator('.cal-d[data-id="20"]').click();   // today still can be
  await sleep(200);
  assert.match(await readout(), /^Nov 20 · /);
}));
