// The installer (src/installer/main.js → dist/Install Envelope Budget.js):
// downloads the newest release, installs it only if both its signatures are
// valid, and asks before replacing an existing copy (keeping a backup).

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const { installer, INSTALLER_OUT, releaseKeys } = require("../scripts/build");
const { signed, textData } = require("./harness");
const { newReleaseKeys } = require("../src/shared/verify.js");

const APP_URL = "https://github.com/Ezuharad/envelope-budget/releases/latest/download/Envelope.Budget.js";
// The signature comes from the release with the downloaded file's version (9.9.9 here).
const SIG_URL = "https://github.com/Ezuharad/envelope-budget/releases/download/v9.9.9/Envelope.Budget.js.sig";
const PATH = "/docs/Envelope Budget.js", BACKUP = "/docs/EnvelopeBudget/script-backup.js";
const CODE = "// icon-color: green; icon-glyph: envelope;\n// Gudget 9.9.9 · build 99 · abcdef1\n// Includes noble-…\nnewApp()";
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const code = installer().code;   // accepts the test keys

// Runs the installer. `web` maps URLs to { status?, text }; no entry = offline.
// `answers` are the buttons tapped in successive alerts. Returns what happened.
async function runInstaller({ web = {}, files = {}, answers = [] } = {}) {
  const alerts = [], requested = [];
  files = { ...files };
  const fm = {
    documentsDirectory: () => "/docs",
    joinPath: (a, b) => a + "/" + b,
    fileExists: p => p in files || p === "/docs/EnvelopeBudget" && Object.keys(files).some(k => k.startsWith(p + "/")),
    createDirectory() {},
    isFileStoredIniCloud: () => false,
    downloadFileFromiCloud: async () => {},
    readString: p => files[p],
    writeString: (p, s) => { files[p] = s; },
    write: (p, d) => { files[p] = d.toRawString(); },
  };
  const env = {
    FileManager: { iCloud: () => fm, local: () => fm },
    Request: class {
      constructor(url) { this.url = url; }
      async load() {
        requested.push(this.url);
        const r = web[this.url];
        if (!r) throw new Error("The Internet connection appears to be offline.");
        this.response = { statusCode: r.status || 200 };
        return textData(r.text);
      }
    },
    Alert: class {
      constructor() { this.buttons = []; this.cancel = null; }
      addAction(t) { this.buttons.push(t); }
      addCancelAction(t) { this.cancel = t; }
      async present() {
        alerts.push({ title: this.title, message: this.message, buttons: this.buttons, cancel: this.cancel });
        const a = answers.shift();
        return a === undefined || a === this.cancel ? -1 : this.buttons.indexOf(a);
      }
    },
    Script: { complete() {} },
  };
  await new AsyncFunction(...Object.keys(env), code)(...Object.values(env));
  return { alerts, files, requested };
}
const release = (rel) => ({ [APP_URL]: { text: rel.code }, ...(rel.sig ? { [SIG_URL]: { text: rel.sig } } : { [SIG_URL]: { status: 404, text: "Not Found" } }) });

test("installer: installs a signed release when there's no copy yet", async () => {
  const r = await runInstaller({ web: release(signed(CODE)) });
  assert.equal(r.files[PATH], CODE);
  assert.ok(!(BACKUP in r.files));
  assert.equal(r.alerts.length, 1);
  assert.equal(r.alerts[0].title, "Gudget 9.9.9 is installed");
  assert.deepEqual(r.requested, [APP_URL, SIG_URL]);
});

test("installer: an all-ASCII .sig (read as UTF-7 by iOS 27) is still accepted", async () => {
  const { enc, ...old } = JSON.parse(signed(CODE).sig);
  assert.match(JSON.stringify(old), /\+/, "it has a + for iOS to misread");
  const r = await runInstaller({ web: release({ code: CODE, sig: JSON.stringify(old) }) });
  assert.equal(r.files[PATH], CODE);
});

test("installer: never installs a release that isn't signed with Gudget's keys", async () => {
  const other = newReleaseKeys().secret, good = signed(CODE);
  const cases = {
    "no signature": { code: CODE },
    "a changed file": { code: CODE + "evil()", sig: good.sig },
    "someone else's keys": signed(CODE, other),
    "only one signature right": { code: CODE, sig: JSON.stringify({ ...JSON.parse(good.sig), slhdsa: JSON.parse(signed(CODE, other).sig).slhdsa }) },
    "not a Gudget script": signed("<html>hello</html>"),
  };
  for (const [what, rel] of Object.entries(cases)) {
    const r = await runInstaller({ web: release(rel), files: { [PATH]: "old app" } });
    assert.equal(r.files[PATH], "old app", what);
    assert.ok(!(BACKUP in r.files), what);
    assert.deepEqual(r.alerts.map(a => a.title), ["Not installed"], what);
  }
});

test("installer: asks before replacing an existing copy, and keeps a backup", async () => {
  const old = "// icon-color: green; icon-glyph: envelope;\n// Gudget 2.13.0 · build 23 · 39434a3\noldApp()";
  let r = await runInstaller({ web: release(signed(CODE)), files: { [PATH]: old }, answers: ["Cancel"] });
  assert.equal(r.files[PATH], old, "Cancel leaves it alone");
  assert.ok(!(BACKUP in r.files));
  assert.equal(r.alerts.length, 1);
  assert.match(r.alerts[0].message, /Replace Gudget 2\.13\.0 \(build 23\) with Gudget 9\.9\.9 \(build 99\)\?/);
  assert.deepEqual([r.alerts[0].buttons, r.alerts[0].cancel], [["Replace"], "Cancel"]);

  r = await runInstaller({ web: release(signed(CODE)), files: { [PATH]: old }, answers: ["Replace"] });
  assert.equal(r.files[PATH], CODE);
  assert.equal(r.files[BACKUP], old);
  assert.deepEqual(r.alerts.map(a => a.title), ["Envelope Budget is already installed", "Gudget 9.9.9 is installed"]);
});

test("installer: says when it couldn't download", async () => {
  let r = await runInstaller({});
  assert.deepEqual(r.alerts.map(a => a.title), ["Couldn't download Envelope Budget"]);
  assert.match(r.alerts[0].message, /internet connection/);
  r = await runInstaller({ web: { [APP_URL]: { status: 404, text: "Not Found" } } });
  assert.match(r.alerts[0].message, /no release/);
  assert.deepEqual(Object.keys(r.files), []);
});

test("installer: dist/ has it up to date, with the real keys, small enough to paste", () => {
  const dist = fs.readFileSync(INSTALLER_OUT, "utf8"), real = releaseKeys(false);
  assert.equal(dist, installer({ testKeys: false }).code, "run npm run build");
  assert.ok(dist.includes(real.ed25519) && dist.includes(real.slhdsa));
  assert.ok(!dist.includes(releaseKeys(true).ed25519), "not the test keys");
  assert.match(dist, /^\/\/ icon-color: green; icon-glyph: download;\n/);
  assert.ok(!/^\s*(import|export)\b/m.test(dist));
  assert.ok(dist.length < 70 * 1024, `${dist.length} bytes`);
});
