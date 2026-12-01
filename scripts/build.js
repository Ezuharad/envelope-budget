// Writes dist/Envelope Budget.js: the one file to paste into Scriptable.
//
//   npm run build        (npm test runs it first)
//
// Two steps:
//
// 1. assemble(): the app is written as several files in src/, starting from
//    src/main.js. A line `// @include some/file.js` is replaced by that file
//    (paths are relative to src/, and included files may include others).
//    `// @include styles.css as CSS` becomes `const CSS = \`…\`;` with the
//    file's text. The result is one script, comments and all; the tests and
//    the mock run it, and `lines` says where each of its lines came from.
//
// 2. strip(): the assembled script without comments. Comments are found with
//    a small tokenizer that knows about strings, template literals (including
//    ${…} inside them) and regular expressions, so "//" or "/*" inside any of
//    those is left alone. Scriptable's icon line (icon-color / icon-glyph) is
//    kept at the top.

const fs = require("fs");
const path = require("path");

const SRC_DIR = path.join(__dirname, "..", "src");
const ENTRY = path.join(SRC_DIR, "main.js");
const OUT = path.join(__dirname, "..", "dist", "Envelope Budget.js");

const INCLUDE = /^\s*\/\/ @include (\S+)(?: as (\w+))?\s*$/;

// The whole app as one script: { code, lines }, where lines[i] is
// { file, line } (file relative to src/, line counted from 1) for line i + 1
// of code. `dir` is the source folder (tests use others).
function assemble(dir = SRC_DIR) {
  const out = [], lines = [];
  const add = (text, file, line) => { out.push(text); lines.push({ file, line }); };
  const rel = f => path.relative(dir, f).split(path.sep).join("/");

  function include(file, stack) {
    if (stack.includes(file)) throw new Error(`${rel(file)} includes itself (${[...stack, file].map(rel).join(" → ")})`);
    if (!fs.existsSync(file)) throw new Error(`${rel(stack[stack.length - 1])}: no file src/${rel(file)} to include`);
    const src = fs.readFileSync(file, "utf8").replace(/\n$/, "").split("\n");
    src.forEach((text, i) => {
      const m = text.match(INCLUDE);
      if (!m) return add(text, rel(file), i + 1);
      const target = path.join(dir, m[1]);
      if (!m[2]) return include(target, [...stack, file]);
      // A text file as a template literal. Backslashes, backticks and "${"
      // would change meaning there, so they're refused.
      const body = fs.readFileSync(target, "utf8");
      const bad = body.match(/\\|`|\$\{/);
      if (bad) throw new Error(`src/${m[1]}: can't contain ${bad[0]} (it's put in a template literal)`);
      add(`const ${m[2]} = \``, rel(file), i + 1);
      body.replace(/\n$/, "").split("\n").forEach((t, j) => add(t, m[1], j + 1));
      add("`;", rel(file), i + 1);
    });
  }
  include(path.join(dir, "main.js"), []);
  return { code: out.join("\n") + "\n", lines };
}

// "file:line" in src/ for a line number of the assembled script.
function whereIs(lines, n) {
  const l = lines[n - 1];
  return l ? `src/${l.file}:${l.line}` : `line ${n}`;
}

// Ranges [start, end) of every comment in `src`.
function findComments(src) {
  const out = [];
  const n = src.length;
  let i = 0;
  // After these, "/" starts a regular expression rather than dividing.
  const REGEX_AFTER_WORDS = new Set(["return", "typeof", "instanceof", "in", "of", "new", "delete", "void", "throw", "case", "do", "else", "yield", "await"]);
  let prev = "";        // last significant token: "word", "num", ")", "]", "}", or a punctuator
  let prevWord = "";
  const braces = [];    // for each open "{": true if it was a template's "${"

  const regexAllowed = () => {
    if (prev === "word") return REGEX_AFTER_WORDS.has(prevWord);
    return !(prev === "num" || prev === ")" || prev === "]" || prev === "}" || prev === "str");
  };

  function skipString(q) {
    i++;
    while (i < n && src[i] !== q) { if (src[i] === "\\") i++; i++; }
    i++;
  }
  // From just after "`" (or after the "}" closing a "${"), to the end of the
  // template or the next "${".
  function skipTemplate() {
    while (i < n) {
      const c = src[i];
      if (c === "\\") { i += 2; continue; }
      if (c === "`") { i++; return; }
      if (c === "$" && src[i + 1] === "{") { i += 2; braces.push(true); prev = "("; return; }
      i++;
    }
  }
  function skipRegex() {
    i++;
    let inClass = false;
    while (i < n) {
      const c = src[i];
      if (c === "\\") { i += 2; continue; }
      if (c === "[") inClass = true;
      else if (c === "]") inClass = false;
      else if (c === "/" && !inClass) { i++; break; }
      else if (c === "\n") throw new Error(`Unterminated regular expression near offset ${i}`);
      i++;
    }
    while (i < n && /[a-z]/i.test(src[i])) i++;   // flags
  }

  while (i < n) {
    const c = src[i], d = src[i + 1];
    if (c === "/" && d === "/") {
      const s = i; i = src.indexOf("\n", i); if (i < 0) i = n;
      out.push([s, i]); continue;
    }
    if (c === "/" && d === "*") {
      const s = i, e = src.indexOf("*/", i + 2);
      if (e < 0) throw new Error(`Unterminated comment at offset ${s}`);
      i = e + 2; out.push([s, i]); continue;
    }
    if (/\s/.test(c)) { i++; continue; }
    if (c === '"' || c === "'") { skipString(c); prev = "str"; continue; }
    if (c === "`") { i++; skipTemplate(); if (src[i - 1] === "`") prev = "str"; continue; }
    if (c === "/") { if (regexAllowed()) { skipRegex(); prev = "str"; } else { i++; prev = "/"; } continue; }
    if (/[A-Za-z_$]/.test(c)) {
      const s = i; while (i < n && /[\w$]/.test(src[i])) i++;
      prev = "word"; prevWord = src.slice(s, i); continue;
    }
    if (/[0-9]/.test(c) || (c === "." && /[0-9]/.test(d))) {
      while (i < n && /[\w.]/.test(src[i])) i++;
      prev = "num"; continue;
    }
    if (c === "{") { braces.push(false); i++; prev = "{"; continue; }
    if (c === "}") {
      i++;
      if (braces.pop()) { skipTemplate(); if (src[i - 1] === "`") prev = "str"; }
      else prev = "}";
      continue;
    }
    i++; prev = c;
  }
  return out;
}

function strip(src) {
  const keep = /icon-color|icon-glyph/;
  let out = src;
  for (const [s, e] of findComments(src).reverse()) {
    if (keep.test(src.slice(s, e))) continue;
    const ls = out.lastIndexOf("\n", s - 1) + 1;
    let le = out.indexOf("\n", e); if (le < 0) le = out.length;
    const before = out.slice(ls, s), after = out.slice(e, le);
    if (!before.trim() && !after.trim()) out = out.slice(0, ls) + out.slice(Math.min(le + 1, out.length));   // the whole line
    else out = out.slice(0, s - (before.length - before.trimEnd().length)) + out.slice(e);
  }
  return out.replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n").replace(/^\s*\n/, "");
}

function build() {
  return strip(assemble().code);
}

if (require.main === module) {
  const full = assemble().code, out = strip(full);
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, out);
  const kb = n => (n / 1024).toFixed(0) + " KB";
  console.log(`dist/Envelope Budget.js: ${kb(out.length)} (with comments ${kb(full.length)})`);
}

module.exports = { assemble, whereIs, build, strip, findComments, SRC_DIR, ENTRY, OUT };
