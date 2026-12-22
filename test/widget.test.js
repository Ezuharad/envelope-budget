// Home Screen and Lock Screen widgets. The layout is recorded with stand-ins
// for Scriptable's widget classes, then roughly rendered in Chromium to make
// sure nothing spills past the widget's padding on small and standard phones.

const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { launchBrowser, buildWidget, widgetToHTML, SCREENS } = require("./harness");
const { makeData, withSavings, ts } = require("./fixtures");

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

test("widget: an envelope that doesn't track pace isn't orange", async () => {
  const data = makeData();
  data.expenses = [{ id: "a", env: "r", cents: 140000, title: "Rent", note: "", ts: ts(1) }];
  const amountColor = async d => find(await buildWidget({ data: d, family: "large" }), n => n.k === "text" && n.t === "$0.00").textColor.hex;
  assert.equal(await amountColor(data), "#FF9500", "orange: all of it spent on the 1st");
  data.envelopes.find(e => e.id === "r").pace = false;
  assert.equal(await amountColor(data), "#34C759", "green once it doesn't track pace");
});

test("widget: savings are left out of the totals; one can be shown by name", async () => {
  const plain = texts(await buildWidget({ data: makeData(), family: "large" }));
  const t = texts(await buildWidget({ data: withSavings(), family: "large" }));
  assert.deepEqual(t, plain, "the same as without savings");
  const one = texts(await buildWidget({ data: withSavings(), family: "small", parameter: "Vacation" }));
  assert.ok(one.includes("$550.00"), one.join(" | "));
  assert.ok(one.includes("of $1,500.00"), one.join(" | "));
  const inline = texts(await buildWidget({ data: withSavings(), family: "accessoryInline", parameter: "New phone" }));
  assert.deepEqual(inline, ["$50 saved · New phone"]);
});

test("widget bars: the filled part and a fixed gap add up to the track exactly (no stretchy spacer)", async () => {
  const data = makeData();
  for (const spent of [[], [{ id: "a", env: "g", cents: 15000, title: "x", note: "", ts: ts(2) }]]) {
    data.expenses = spent;
    const w = await buildWidget({ data, family: "large" });
    const tracks = [];
    (function walk(n) { if (n.k === "stack" && n.size && n.size.height === 6) { tracks.push(n); return; } (n.kids || []).forEach(walk); })(w);   // not into the filled part
    assert.ok(tracks.length > 1);
    for (const t of tracks) {
      assert.ok(!t.kids.some(k => k.k === "spacer" && k.l == null), "no stretchy spacer in a bar");
      const filled = t.kids.filter(k => k.k === "stack").reduce((a, k) => a + k.size.width, 0);
      const gap = t.kids.filter(k => k.k === "spacer").reduce((a, k) => a + k.l, 0);
      assert.equal(filled + gap, t.size.width);
    }
  }
});

test("widget Inbox badge: the number isn't squeezed out by stretchy spacers", async () => {
  const data = makeData();
  data.bank = { items: [], inbox: [{ id: "c1" }, { id: "c2" }, { id: "c3" }], ignored: [], rules: {}, ruleNames: {} };
  for (const family of ["small", "medium", "large"]) {
    const w = await buildWidget({ data, family });
    const badge = find(w, n => n.k === "stack" && n.size && n.size.height === 17);
    assert.ok(badge, `${family}: has a badge`);
    assert.deepEqual(texts(badge), ["3"]);
    assert.ok(!badge.kids.some(k => k.k === "spacer"), `${family}: no spacers in the badge`);
    assert.ok(!(badge.size.width > 0), `${family}: as wide as the number, so it's centred`);
    assert.ok(badge.pad && badge.pad[1] === badge.pad[3] && badge.pad[1] > 0, `${family}: equal padding on both sides`);
  }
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

// A bank that needs signing in again and 120 charges waiting in the Inbox.
function withBank(data, error = "ITEM_LOGIN_REQUIRED") {
  data.bank = {
    items: [{ item_id: "i1", name: "Bank", accounts: {}, error: error ? { error_code: error } : null }],
    inbox: Array.from({ length: 120 }, (_, i) => ({ id: "c" + i, merchant: "Shop", cents: 100, date: "2026-11-19" })),
    ignored: [], rules: {}, ruleNames: {},
  };
  return data;
}

for (const [screenName, screen] of Object.entries(SCREENS)) {
  for (const family of ["small", "medium", "large"]) {
    for (const parameter of [null, "Eating out"]) {
      test(`${family} widget with Inbox count and both warnings fits on ${screenName} screen${parameter ? ` (${parameter})` : ""}`, async () => {
        const data = withBank(makeData());
        data.bank.items[0].accounts = { c: { name: "Card", type: "credit", bal: { current: 100000, available: 0, limit: 100000 } } };
        const w = await buildWidget({ data, family, parameter, screen });
        assert.deepEqual(await overflow(w, family, screen.width), { x: 0, y: 0 });
      });
    }
  }
}

test("widgets show days left instead of the month, without 'of' amounts", async () => {
  // Nov 20 in a 30-day month: 11 days left, counting today.
  for (const family of ["small", "medium", "large", "accessoryRectangular"]) {
    const t = texts(await buildWidget({ data: makeData(), family }));
    assert.ok(t.includes("11 days left"), family);
    assert.ok(!t.some(x => /^of /.test(x) || /November/.test(x)), `${family}: ${t.join(" | ")}`);
  }
});

test("widgets show the Inbox count and warn when a bank needs signing in", async () => {
  for (const family of ["small", "medium", "large"]) {
    const w = await buildWidget({ data: withBank(makeData()), family });
    assert.ok(texts(w).includes("99+"), family);
    assert.ok(find(w, n => n.k === "image" && /^wifi\.slash/.test(n.img.symbol)), family);
  }
  // Nothing waiting, bank fine: neither shows.
  const quiet = withBank(makeData(), null); quiet.bank.inbox = [];
  const w = await buildWidget({ data: quiet, family: "small" });
  assert.ok(!find(w, n => n.k === "image"));
  assert.ok(!find(w, n => n.k === "stack" && n.cornerRadius === 8.5));
  // A bank with importing turned off still warns: its balances need it.
  const off = withBank(makeData()); off.bank.items[0].disabled = true;
  assert.ok(find(await buildWidget({ data: off, family: "small" }), n => n.k === "image" && /^wifi\.slash/.test(n.img.symbol)));
});

test("widgets warn when a credit card reaches its warning level (Settings), not before", async () => {
  const withCard = (owed, warn) => {
    const d = withBank(makeData(), null); d.bank.inbox = [];
    d.bank.items[0].accounts = { c: { name: "Card", type: "credit", bal: { current: owed, available: null, limit: 100000 } } };
    if (warn != null) d.settings = { cardWarn: warn };
    return d;
  };
  const cardIcon = async d => !!find(await buildWidget({ data: d, family: "small" }), n => n.k === "image" && /^creditcard/.test(n.img.symbol));
  assert.equal(await cardIcon(withCard(29000)), false, "29% of the limit: under the default 30%");
  assert.equal(await cardIcon(withCard(30000)), true, "30%");
  assert.equal(await cardIcon(withCard(60000, 75)), false, "60% with the level at 75%");
  assert.equal(await cardIcon(withCard(99000, 0)), false, "warning off");
  assert.equal(await cardIcon(withCard(100000, 0)), true, "at the limit, even with the warning off");
  const out = withCard(50000); out.bank.items[0].accounts.c.total = false;
  assert.equal(await cardIcon(out), false, "a card left out of the totals doesn't warn");
  const hid = withCard(50000); hid.bank.items[0].accounts.c.hidden = true;
  assert.equal(await cardIcon(hid), false, "nor does a hidden one");
});

test("widget bars can show money spent", async () => {
  const data = makeData();
  data.settings = { bars: "spent" };
  data.expenses = [{ id: "a", env: "r", cents: 140000, title: "Rent", note: "", ts: ts(1) }];
  const w = await buildWidget({ data, family: "small", parameter: "Rent" });
  const track = find(w, n => n.k === "stack" && n.size && n.size.height === 6);
  const bar = track.kids.find(k => k.k === "stack");
  assert.equal(bar.size.width, track.size.width, "full bar when the budget is spent");
  const w2 = await buildWidget({ data, family: "small", parameter: "Groceries" });
  const track2 = find(w2, n => n.k === "stack" && n.size && n.size.height === 6);
  assert.equal(track2.kids.filter(k => k.k === "stack").length, 0, "empty bar when nothing is spent");
});

test("widgets show whole dollars when Show Cents is off (Settings)", async () => {
  const data = makeData();
  data.expenses = [{ id: "a", env: "g", cents: 1234, title: "x", note: "", ts: ts(2) }];
  for (const family of ["small", "medium", "large"]) {
    const on = texts(await buildWidget({ data, family })).join(" ");
    assert.match(on, /\$\d[\d,]*\.\d\d/, `${family}: cents by default`);
    const off = texts(await buildWidget({ data: { ...data, settings: { cents: false } }, family })).join(" ");
    assert.doesNotMatch(off, /\$\d[\d,]*\.\d\d/, `${family}: no cents when off`);
    assert.match(off, /\$\d/);
  }
});

test("captions and amounts are sized to fit, never left to iOS to shrink (which can cut off the start)", async () => {
  const caption = w => find(w, n => n.k === "text" && /^[A-Z][A-Z .’'…-]*$/.test(n.t) && n.font.weight === 600 && n.font.size <= 11);
  for (const [screenName, screen] of Object.entries(SCREENS)) {
    for (const family of ["small", "medium", "large"]) {
      for (const bank of [false, true]) {
        const w = await buildWidget({ data: bank ? withBank(makeData()) : makeData(), family, screen });
        const c = caption(w);
        assert.ok(c, `${family} ${screenName}: caption`);
        assert.ok(c.font.size >= 9.5, `${family} ${screenName}: caption ${c.font.size}pt`);
        assert.ok(["LEFT TO SPEND", "LEFT"].includes(c.t), `${family} ${screenName}: "${c.t}"`);
        // With room, the full caption; "LEFT" only when the badge and warning crowd it.
        if (!bank) assert.equal(c.t, "LEFT TO SPEND", `${family} ${screenName}`);
        if (family === "large") assert.equal(c.t, "LEFT TO SPEND");
      }
    }
  }
  // An envelope's name is shortened with "…" rather than cut off.
  const data = withBank(makeData());
  data.envelopes[2].name = "Eating out with friends and family";
  const w = await buildWidget({ data, family: "medium", parameter: "Eating out with friends and family" });
  const c = caption(w);
  assert.match(c.t, /^EAT.*…$/, "the start of the name, then …");
});
