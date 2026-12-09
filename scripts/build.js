// Writes dist/Envelope Budget.js: the one file to paste into Scriptable.
//
//   npm run build        (npm test runs it first)
//
// The source is ES modules in src/, bundled with esbuild in two parts:
//
//   1. The page (src/page/main.js and what it imports): the app inside the
//      web view, as one self-running script.
//   2. The Scriptable side (src/script/main.js and what it imports), with the
//      page's code put in as the text __PAGE_JS__ (script/page.js puts it in
//      the HTML) and src/page/styles.css as text.
//
// src/shared/ is imported by both. Scriptable's icon line goes at the top.
//
// The build stamp (__BUILD__, shown under the version in Settings) is made
// here, never by hand: "57 · 3f9a2c1" is the build number (commits that
// changed the app's code, plus one while there are uncommitted changes, so
// it's the number the next commit will have) and the first 7 characters of
// a hash of dist/ without its stamp, so the same code always gets the same
// stamp. VERSION (src/script/config.js) is the Gudget version, changed by
// hand only when something the owner can see or use changes. Both go on the
// file's second line, "// Gudget 2.1.0 · build 57 · 3f9a2c1", which Software
// Update (src/script/update.js) reads from a downloaded release.
// The release-signing public keys (__RELEASE_KEYS__, see src/shared/verify.js)
// are release-key.pub.json for dist/, and the test keys in test/keys/ for
// bundle() (the tests and the mock sign their pretend releases with those).
// The signature libraries' licence notice is the file's third line.
// For dist/, comments are taken out of both parts (build()); the tests and
// the mock use bundle() with comments and source maps, for pointing errors
// at files in src/. test/dist.test.js checks both behave the same.

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { execFileSync } = require("child_process");
const esbuild = require("esbuild");
const { strip } = require("./strip-comments");

const ROOT = path.join(__dirname, "..");
const SRC_DIR = path.join(ROOT, "src");
const PAGE_ENTRY = path.join(SRC_DIR, "page", "main.js");
const SCRIPT_ENTRY = path.join(SRC_DIR, "script", "main.js");
const OUT = path.join(ROOT, "dist", "Envelope Budget.js");
const ICON_LINE = "// icon-color: green; icon-glyph: envelope;";
const LICENSE_LINE = "// Includes noble-curves, noble-hashes and noble-post-quantum: MIT License, (c) Paul Miller (paulmillr.com)";
const RELEASE_KEYS = path.join(ROOT, "release-key.pub.json");
const TEST_KEYS = path.join(ROOT, "test", "keys", "release-keys.json");

// The public keys Software Update accepts: { ed25519, slhdsa } (base64).
function releaseKeys(test) {
  if (test) return JSON.parse(fs.readFileSync(TEST_KEYS, "utf8")).public;
  if (!fs.existsSync(RELEASE_KEYS)) throw new Error("release-key.pub.json is missing: run npm run keygen once (see scripts/sign.js).");
  const k = JSON.parse(fs.readFileSync(RELEASE_KEYS, "utf8"));
  return { ed25519: k.ed25519, slhdsa: k.slhdsa };
}

// Safari 15 / iOS 15 and later: newer syntax is rewritten or refused.
const COMMON = { bundle: true, write: false, target: ["safari15"], charset: "utf8", legalComments: "none", logLevel: "silent", absWorkingDir: ROOT };

function run(options, sourcemap) {
  let r;
  try { r = esbuild.buildSync({ ...COMMON, ...options, sourcemap: sourcemap ? "external" : false, metafile: true }); }
  catch (e) { throw new Error(esbuild.formatMessagesSync(e.errors || [], { kind: "error", color: false }).join("\n") || e.message); }
  const js = r.outputFiles.find(f => f.path.endsWith(".js")), map = r.outputFiles.find(f => f.path.endsWith(".map"));
  return { code: js.text, map: map ? JSON.parse(map.text) : null, inputs: Object.keys(r.metafile.inputs) };
}

// What the build stamp's number counts: commits that changed these.
const CODE_PATHS = ["src", "scripts", "package-lock.json"];

function git(...args) {
  return execFileSync("git", args, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
}
function buildNumber() {
  try {
    const n = Number(git("rev-list", "--count", "HEAD", "--", ...CODE_PATHS));
    return n + (git("status", "--porcelain", "--", ...CODE_PATHS) ? 1 : 0);
  } catch (e) { return "?"; }   // not a git checkout
}
// "57 · 3f9a2c1" (see the top of this file).
function buildStamp() {
  const code = compile({ comments: false, stamp: "", keys: releaseKeys(false) }).code;
  return `${buildNumber()} · ${crypto.createHash("sha256").update(code).digest("hex").slice(0, 7)}`;
}

// { code, map, inputs, stamp, page: { code, map, inputs } }. `inputs` are
// the files used (relative to the project); maps only with
// { sourcemap: true }, and comments are left out with { comments: false }.
// It accepts releases signed with the test keys, unless { testKeys: false }.
function bundle({ sourcemap = false, comments = true, testKeys = true } = {}) {
  const stamp = buildStamp();
  return { ...compile({ sourcemap, comments, stamp, keys: releaseKeys(testKeys) }), stamp };
}

// The Gudget version, from src/script/config.js.
function gudgetVersion() {
  const m = fs.readFileSync(path.join(SRC_DIR, "script", "config.js"), "utf8").match(/export const VERSION = "(\d+\.\d+\.\d+)";/);
  if (!m) throw new Error('src/script/config.js needs a line like: export const VERSION = "1.2.3";');
  return m[1];
}

function compile({ sourcemap = false, comments = true, stamp, keys }) {
  const page = run({ entryPoints: [PAGE_ENTRY], format: "iife", outfile: "page.js" }, sourcemap);
  if (!comments) page.code = strip(page.code);
  // The page's code goes inside a <script> element.
  page.code = page.code.replace(/<\/(script)/gi, "<\\/$1");
  const script = run({
    entryPoints: [SCRIPT_ENTRY], format: "esm", outfile: "script.js", loader: { ".css": "text" },
    define: { __PAGE_JS__: JSON.stringify(page.code), __BUILD__: JSON.stringify(stamp), __RELEASE_KEYS__: JSON.stringify(keys) },
    banner: { js: `${ICON_LINE}\n// Gudget ${gudgetVersion()} · build ${stamp}\n${LICENSE_LINE}` },
  }, sourcemap);
  if (!comments) script.code = strip(script.code);
  return { ...script, page };
}

// What goes in dist/: accepts only releases signed with the owner's keys.
function build() {
  return bundle({ comments: false, testKeys: false }).code;
}

if (require.main === module) {
  let out;
  try { out = build(); }
  catch (e) { console.error(e.message); process.exit(1); }
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, out);
  console.log(`dist/Envelope Budget.js: ${(out.length / 1024).toFixed(0)} KB, build ${buildStamp()}`);
}

module.exports = { bundle, build, buildStamp, releaseKeys, SRC_DIR, PAGE_ENTRY, SCRIPT_ENTRY, OUT, TEST_KEYS };
