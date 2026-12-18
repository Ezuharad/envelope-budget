// The build (scripts/build.js): src/ bundled into one script, and the rules
// in src/shared/ that the app and the widget both use.

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");
const { bundle, installer, SRC_DIR } = require("../scripts/build");

const b = bundle(), inst = installer();
const rel = f => f.replace(/^src\//, "");

test("build: every file in src/ is used", () => {
  const used = new Set([...b.inputs, ...b.page.inputs, ...inst.inputs].map(rel));
  const all = [];
  const walk = d => fs.readdirSync(path.join(SRC_DIR, d), { withFileTypes: true }).forEach(e =>
    e.isDirectory() ? walk(path.join(d, e.name)) : all.push(path.join(d, e.name).split(path.sep).join("/")));
  walk("");
  assert.deepEqual(all.filter(f => !used.has(f) && !f.endsWith(".d.ts") && !f.endsWith(".json")), []);
});

test("build: the page and the Scriptable side only share src/shared/", () => {
  const page = b.page.inputs.map(rel), script = b.inputs.map(rel);
  assert.deepEqual(page.filter(f => f.startsWith("script/")), [], "the page can't use Scriptable code");
  assert.deepEqual(script.filter(f => f.startsWith("page/") && f !== "page/styles.css"), [], "the Scriptable side can't use page code");
  assert.deepEqual(inst.inputs.map(rel).filter(f => /^(page|script)\//.test(f)), [], "the installer only shares src/shared/ with the app");
});

test("build: one script, starting with Scriptable's icon line and the stamp, with the page inside", () => {
  const stampLine = /^\/\/ icon-color: green; icon-glyph: envelope;\n\/\/ Gudget \d+\.\d+\.\d+ · build \d+ · [0-9a-f]{7}\n/;
  assert.match(b.code, stampLine);
  assert.match(fs.readFileSync(path.join(SRC_DIR, "..", "dist", "Envelope Budget.js"), "utf8"), stampLine, "dist keeps the stamp line");
  assert.ok(b.code.includes(`// Gudget `) && b.code.split("\n")[1].endsWith(b.stamp), "the line has this build's stamp");
  assert.ok(!/^\s*(import|export)\b/m.test(b.code), "no import/export left");
  assert.ok(!/<\/script/i.test(b.page.code), "the page code can't end its <script> early");
});

// src/shared/ is used by both sides, so it must work with nothing else around it.
test("shared rules: give the app's and widget's answers", () => {
  const cjs = esbuild.buildSync({ entryPoints: [path.join(SRC_DIR, "shared", "rules.js")], bundle: true, format: "cjs", write: false }).outputFiles[0].text;
  const m = { exports: {} };
  new Function("module", "exports", cjs)(m, m.exports);
  const r = m.exports;
  assert.equal(r.money(-123456, false, "$"), "-$1,234.56");
  assert.equal(r.money(99950, true, "$"), "$1,000");
  assert.equal(r.keyOf(2026, 0), "2026-01");
  assert.equal(r.tone(-1, 1000, 2026, 0), "red");
  assert.equal(r.tone(100, 1000, 2000, 0), "green");        // a past month: all of it may be spent
  assert.equal(r.tone(100, 1000, 2999, 0), "orange");       // a future month: nothing should be spent yet
  const d = { budgets: { "2026-11": { a: 5000 } }, moves: [
    { id: "m1", from: "b", to: "a", cents: 700, ts: new Date(2026, 10, 3).getTime() },
    { id: "m2", from: "a", to: "b", cents: 200, ts: new Date(2026, 10, 9).getTime() },
    { id: "m3", from: "b", to: "a", cents: 999, ts: new Date(2026, 9, 9).getTime() } ] };
  assert.equal(r.monthBudget(d, { id: "a", budget: 9999 }, 2026, 10), 5500);   // snapshot + 700 − 200
  assert.equal(r.monthBudget(d, { id: "a", budget: 9999 }, 2026, 11), 9999);   // no snapshot, no moves
  assert.equal(r.barFrac(250, 1000, false), 0.75);
  assert.equal(r.barFrac(250, 1000, true), 0.25);
  assert.equal(r.barFrac(1500, 1000, false), 0);
  assert.equal(r.barFrac(5, 0, true), 1);
  assert.ok(r.needsLogin("ITEM_LOGIN_REQUIRED") && !r.needsLogin("RATE_LIMIT"));
  const bankWith = code => ({ bank: { items: [{ item_id: "i", error: code ? { error_code: code } : null }] } });
  assert.ok(r.bankTrouble(bankWith("ITEM_LOGIN_REQUIRED")), "sign-in");
  assert.ok(r.bankTrouble(bankWith("NO_ACCOUNTS")), "lost its accounts");
  assert.ok(!r.bankTrouble(bankWith("NETWORK")) && !r.bankTrouble(bankWith("INSTITUTION_DOWN")), "passing errors: no dot");
  assert.ok(!r.bankTrouble(bankWith("INVALID_API_KEYS")), "wrong Plaid keys aren't a bank's problem");
  assert.ok(!r.bankTrouble(bankWith(null)) && !r.bankTrouble({}), "no errors");
});

test("shared rules: envelopes that don't track pace are never orange, alone or in totals", () => {
  const cjs = esbuild.buildSync({ entryPoints: [path.join(SRC_DIR, "shared", "rules.js")], bundle: true, format: "cjs", write: false }).outputFiles[0].text;
  const m = { exports: {} };
  new Function("module", "exports", cjs)(m, m.exports);
  const { tone, totalTone, paced } = m.exports, FUTURE = [2999, 0];
  assert.ok(paced({ id: "a" }) && paced({ id: "a", pace: true }) && !paced({ id: "a", pace: false }));
  assert.equal(tone(0, 1000, ...FUTURE), "orange");                // all spent before the month starts: ahead of pace
  assert.equal(tone(0, 1000, ...FUTURE, false), "green");          // …unless it doesn't track pace
  assert.equal(tone(-1, 1000, ...FUTURE, false), "red");           // over budget is still red
  const rent = { e: { id: "r", pace: false }, budget: 1000, spent: 1000 }, food = { e: { id: "f" }, budget: 500, spent: 0 };
  assert.equal(totalTone([rent, food], ...FUTURE), "green", "rent paid up front doesn't make the total orange");
  assert.equal(totalTone([rent, { ...food, spent: 100 }], ...FUTURE), "orange", "the paced envelopes still can");
  assert.equal(totalTone([{ ...rent, spent: 1200 }, { ...food, spent: 400 }], ...FUTURE), "red", "over in total is red");
  assert.equal(totalTone([{ ...rent, spent: 400 }, { ...food, spent: 600 }], ...FUTURE), "orange", "paced ones over (total not) is orange");
});
