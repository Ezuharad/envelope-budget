// App behaviour: envelopes, expenses, moves, search, History.
// Today is fixed to Nov 20, 2026 (see fixtures.js).

const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { launchBrowser, openApp, sleep } = require("./harness");
const { makeData, TODAY, M, Y } = require("./fixtures");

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

  // Edit: tap the row in Expenses, move it to Groceries, change the amount.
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

  // Delete from the edit sheet (asks to confirm).
  await page.locator("#archList .swipe-body").first().click();
  await sleep(450);
  await sheet().locator("#delexp").click();
  await sleep(450);
  await sheet().locator("#yes").click();
  await sleep(500);
  d = await saved();
  assert.equal(d.expenses.some(e => e.id === x.id), false);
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
  const total = () => page.locator(".hero-amt").innerText();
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

  // Moves are listed in Expenses and can be edited.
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
  // Legend entries hide/show envelopes on the chart.
  const bands = () => page.locator(".c-band").count();
  const n = await bands();
  await page.click('#chips [data-act="legend"][data-id="r"]');
  assert.equal(await bands(), n - 1);
  await page.click('#chips [data-act="legend"][data-id="r"]');
  // Drag across the chart: the card must not change height.
  const res = await page.evaluate(async () => {
    const svg = document.querySelector("#chart svg"), r = svg.getBoundingClientRect(), card = document.querySelector(".card");
    const heights = new Set(), texts = [];
    const fire = (type, x) => {
      const t = new Touch({ identifier: 1, target: svg, clientX: x, clientY: r.top + 60 });
      svg.dispatchEvent(new TouchEvent(type, { bubbles: true, cancelable: true, touches: type === "touchend" ? [] : [t], changedTouches: [t] }));
    };
    fire("touchstart", r.left + 50);
    for (let x = r.left + 40; x < r.right; x += 5) {
      fire("touchmove", x);
      heights.add(Math.round(card.getBoundingClientRect().height));
      texts.push(document.querySelector("#readout").textContent);
    }
    fire("touchend", r.right);
    return { heights: [...heights], texts };
  });
  assert.equal(res.heights.length, 1, "card height stayed fixed");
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
  // Hiding an envelope in the legend removes its expenses from the list.
  await page.click('#chips [data-act="legend"][data-id="r"]');
  assert.equal(await page.locator("#daylist .swipe").count(), onDay1.filter(x => x.env !== "r").length);
  // Rows open the editor.
  await page.locator("#daylist .swipe-body").first().click();
  await sleep(450);
  assert.equal(await sheet().locator(".sheet-title").innerText(), "Edit Expense");
}));

test("history: previous month shows last month's spending", () => withApp(async ({ page }) => {
  await page.click('[data-id="hist"]');
  await page.click('[data-act="prev"]');
  assert.match(await page.locator(".month").innerText(), /October/);
  assert.equal(await page.locator(".hero-amt").innerText(), "$54.00");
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
  for (const tab of ["env", "hist", "arch", "inbox"]) {
    await page.click(`[data-id="${tab}"]`);
    text += await page.evaluate(() => document.body.innerText);
  }
  assert.doesNotMatch(text, /swipe left|newest first|hold to|tap to|drag to|tap an envelope/i);
}));

test("settings: a gear on every tab; bars can show money spent", () => withApp(async ({ page, saved, sheet }) => {
  for (const tab of ["env", "hist", "arch", "inbox"]) {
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
  assert.equal(await page.locator('header [data-act="add"]').count(), 0, "no + in the header");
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
    assert.match(await sheet().locator('[data-rule="uber"]').innerText(), /Household/);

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
    assert.match(await sheet().locator('[data-rule="amazon"] .meta').innerText(), /Trash/);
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

test("settings: version at the bottom; Expenses month headings have no totals", () => withApp(async ({ page, sheet }) => {
  await page.click('[data-act="settings"]');
  await sleep(450);
  assert.match(await sheet().locator(".version").innerText(), /^Gudget v\d+(\.\d+)*$/);
  await sheet().locator("#done").click();
  await sleep(400);
  await page.click('[data-act="tab"][data-id="arch"]');
  const headings = await page.$$eval("#archList .section-title", els => els.map(e => e.textContent));
  assert.deepEqual(headings, ["November 2026", "October 2026"]);
}));
