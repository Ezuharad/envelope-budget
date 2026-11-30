// Home Screen and Lock Screen widgets. The layout is recorded with stand-ins
// for Scriptable's widget classes, then roughly rendered in Chromium to make
// sure nothing spills past the widget's padding on small and standard phones.

const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { launchBrowser, buildWidget, widgetToHTML, SCREENS } = require("./harness");
const { makeData, ts } = require("./fixtures");

let browser;
before(async () => { browser = await launchBrowser(); });
after(async () => { await browser.close(); });

const texts = n => n.k === "text" ? [n.t] : (n.kids || []).flatMap(texts);
function find(n, pred) {
  if (pred(n)) return n;
  for (const k of n.kids || []) { const r = find(k, pred); if (r) return r; }
  return null;
}

// How far content goes past the inside of the widget's padding, in points.
async function overflow(widget, family, screenWidth) {
  const page = await browser.newPage();
  await page.setContent(`<body style="margin:20px">${widgetToHTML(widget, family, screenWidth)}</body>`);
  const r = await page.evaluate(() => {
    const w = document.querySelector(".widget"), B = w.getBoundingClientRect(), cs = getComputedStyle(w);
    const inner = { left: B.left + parseFloat(cs.paddingLeft), right: B.right - parseFloat(cs.paddingRight), bottom: B.bottom - parseFloat(cs.paddingBottom) };
    let x = 0, y = 0;
    w.querySelectorAll("*").forEach(e => {
      const r = e.getBoundingClientRect();
      x = Math.max(x, r.right - inner.right, inner.left - r.left);
      y = Math.max(y, r.bottom - inner.bottom);
    });
    return { x: Math.round(x), y: Math.round(y) };
  });
  await page.close();
  return r;
}

for (const [screenName, screen] of Object.entries(SCREENS)) {
  for (const family of ["small", "medium", "large"]) {
    for (const parameter of [null, "Eating out"]) {
      test(`${family} widget fits on ${screenName} screen${parameter ? ` (${parameter})` : ""}`, async () => {
        const w = await buildWidget({ data: makeData(), family, parameter, screen });
        const o = await overflow(w, family, screen.width);
        assert.deepEqual(o, { x: 0, y: 0 });
      });
    }
  }
}

test("lock screen widgets build", async () => {
  for (const family of ["accessoryInline", "accessoryCircular", "accessoryRectangular"]) {
    const w = await buildWidget({ data: makeData(), family });
    assert.ok(texts(w).length > 0, family);
  }
});

test("widget uses the same numbers as the app, including moves", async () => {
  const data = makeData();
  data.moves = [{ id: "m1", from: "f", to: "g", cents: 5000, note: "", ts: ts(10) }];
  const w = await buildWidget({ data, family: "large" });
  const t = texts(w);
  const spentG = data.expenses.filter(x => x.env === "g" && new Date(x.ts).getMonth() === new Date(ts(1)).getMonth())
    .reduce((a, x) => a + x.cents, 0);
  const leftG = 60000 + 5000 - spentG;
  const fmt = c => (c < 0 ? "-" : "") + "$" + (Math.abs(c) / 100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  assert.ok(t.includes(fmt(leftG)), `Groceries shows ${fmt(leftG)}`);
});

test("widget bars start full and shrink; colors follow pace", async () => {
  const data = makeData();
  data.expenses = [];                                  // nothing spent yet
  const w = await buildWidget({ data, family: "large" });
  const track = find(w, n => n.k === "stack" && n.size && n.size.height === 6);
  const bar = track.kids.find(k => k.k === "stack");
  assert.equal(bar.size.width, track.size.width, "full bar when nothing is spent");
  assert.equal(bar.backgroundColor.hex, "#34C759", "green");

  data.expenses = [{ id: "a", env: "r", cents: 140000, title: "Rent", note: "", ts: ts(1) }];
  const w2 = await buildWidget({ data, family: "small", parameter: "Rent" });
  const track2 = find(w2, n => n.k === "stack" && n.size && n.size.height === 6);
  assert.equal(track2.kids.filter(k => k.k === "stack").length, 0, "empty bar when all spent");
  const amount = find(w2, n => n.k === "text" && n.t === "$0.00");
  assert.ok(amount, "shows $0.00 left");
});
