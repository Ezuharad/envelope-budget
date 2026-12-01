// The build: src/ files put together into one script (assemble), and the
// rules in src/shared.js that the app and the widget both use.

const { test, after } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { assemble, whereIs, SRC_DIR } = require("../scripts/build");

// A throwaway src/ folder: { "main.js": "…", "a/b.js": "…" }.
const temps = [];
after(() => temps.forEach(d => fs.rmSync(d, { recursive: true, force: true })));
function tempSrc(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "envbudget-src-"));
  temps.push(dir);
  for (const [name, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), text);
  }
  return dir;
}
test("build: includes are replaced by their files, nested and in place", () => {
  const dir = tempSrc({
    "main.js": "// top\n// @include a.js\nconst z = 3;\n",
    "a.js": "const a = 1;\n  // @include sub/b.js\n",
    "sub/b.js": "  const b = 2;\n",
    "s.css": "body{color:red}\n",
  });
  const { code, lines } = assemble(dir);
  assert.equal(code, "// top\nconst a = 1;\n  const b = 2;\nconst z = 3;\n");
  assert.deepEqual(lines.map(l => `${l.file}:${l.line}`), ["main.js:1", "a.js:1", "sub/b.js:1", "main.js:3"]);
  assert.equal(whereIs(lines, 3), "src/sub/b.js:1");
});

test("build: a text file becomes a template literal; unsafe text and bad includes are refused", () => {
  const css = assemble(tempSrc({ "main.js": "// @include s.css as CSS\n", "s.css": "a{b:c}\nd{e:f}\n" }));
  assert.equal(css.code, "const CSS = `\na{b:c}\nd{e:f}\n`;\n");
  assert.throws(() => assemble(tempSrc({ "main.js": "// @include s.css as CSS\n", "s.css": "a{content:\"\\2212\"}\n" })), /can't contain/);
  assert.throws(() => assemble(tempSrc({ "main.js": "// @include gone.js\n" })), /no file src\/gone\.js/);
  assert.throws(() => assemble(tempSrc({ "main.js": "// @include a.js\n", "a.js": "// @include main.js\n" })), /includes itself/);
});

test("build: every file in src/ is used", () => {
  const used = new Set(assemble().lines.map(l => l.file));
  const all = [];
  const walk = d => fs.readdirSync(path.join(SRC_DIR, d), { withFileTypes: true }).forEach(e =>
    e.isDirectory() ? walk(path.join(d, e.name)) : all.push(path.join(d, e.name).split(path.sep).join("/")));
  walk("");
  assert.deepEqual(all.filter(f => !used.has(f)), []);
});

// shared.js is put both inside app() (the web page) and at the top level (the
// widget), so it must work with nothing else around it.
test("shared rules: self-contained, and give the app's and widget's answers", () => {
  const src = fs.readFileSync(path.join(SRC_DIR, "shared.js"), "utf8");
  const r = new Function(`${src}; return { money, tone, monthBudget, barFrac, needsLogin, keyOf, MONTHS };`)();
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
});
