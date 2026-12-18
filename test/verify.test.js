// Release signatures (src/shared/verify.js, scripts/sign.js): a release is
// accepted only when both its Ed25519 and SLH-DSA signatures are valid for
// exactly its bytes and the given public keys.

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { verifyRelease, signRelease, newReleaseKeys, fromBase64, toBase64, utf8Text } = require("../src/shared/verify.js");
const { check, publicKeys } = require("../scripts/sign.js");
const { TEST_KEYS } = require("../scripts/build");

const keys = JSON.parse(fs.readFileSync(TEST_KEYS, "utf8"));
const other = newReleaseKeys();
const msg = new Uint8Array(Buffer.from("// icon-color: green; icon-glyph: envelope;\n// Gudget 9.9.9 · build 99 · abcdef1\ncode()", "utf8"));
const sig = signRelease(msg, keys.secret);
const sigOther = signRelease(msg, other.secret);
const parts = JSON.parse(sig);

test("verify: a release signed with the keys is accepted", () => {
  assert.equal(verifyRelease(msg, sig, keys.public), true);
  assert.equal(check(Buffer.from(msg), sig, keys.public), true, "and by sign.js's check (with Node's own Ed25519 too)");
});

test("verify: any change to the file, the keys or the signatures is refused", () => {
  const changed = msg.slice(); changed[60] ^= 1;
  assert.equal(verifyRelease(changed, sig, keys.public), false, "one bit of the file");
  assert.equal(verifyRelease(msg.slice(0, -1), sig, keys.public), false, "a byte short");
  assert.equal(verifyRelease(msg, sigOther, keys.public), false, "signed with other keys");
  assert.equal(verifyRelease(msg, sig, other.public), false, "checked against other keys");
  const flip = b64 => { const b = fromBase64(b64); b[5] ^= 1; return toBase64(b); };
  assert.equal(verifyRelease(msg, JSON.stringify({ ...parts, ed25519: flip(parts.ed25519) }), keys.public), false, "Ed25519 signature changed");
  assert.equal(verifyRelease(msg, JSON.stringify({ ...parts, slhdsa: flip(parts.slhdsa) }), keys.public), false, "SLH-DSA signature changed");
});

test("verify: both signatures are needed (one valid one isn't enough)", () => {
  const o = JSON.parse(sigOther);
  assert.equal(verifyRelease(msg, JSON.stringify({ ...parts, slhdsa: o.slhdsa }), keys.public), false, "only Ed25519 right");
  assert.equal(verifyRelease(msg, JSON.stringify({ ...parts, ed25519: o.ed25519 }), keys.public), false, "only SLH-DSA right");
  assert.equal(verifyRelease(msg, JSON.stringify({ v: 1, ed25519: parts.ed25519 }), keys.public), false, "SLH-DSA missing");
  assert.equal(verifyRelease(msg, JSON.stringify({ v: 1, slhdsa: parts.slhdsa }), keys.public), false, "Ed25519 missing");
});

test("verify: malformed .sig files are refused, never thrown", () => {
  for (const bad of ["", "null", "{}", "<html>Not Found</html>", JSON.stringify({ ...parts, v: 2 }), JSON.stringify({ ...parts, ed25519: "!!" }), JSON.stringify({ ...parts, slhdsa: "" })])
    assert.equal(verifyRelease(msg, bad, keys.public), false, bad.slice(0, 30));
});

test("verify: the .sig has a non-ASCII ✓ (so iOS 27 can't read it as UTF-7), and old all-ASCII ones still verify", () => {
  assert.equal(parts.enc, "utf-8 ✓");
  assert.ok(/[^\x00-\x7f]/.test(sig));
  const { enc, ...old } = parts;
  assert.equal(verifyRelease(msg, JSON.stringify(old), keys.public), true, "2.13–2.16.1's format");
});

test("verify: utf8Text decodes UTF-8 like Node does; bad bytes become U+FFFD", () => {
  for (const t of ["", "abc+CYHUH-x", "// Gudget 2.16.2 · build 29 · abcdef1", "é ✓ € 😀", sig])
    assert.equal(utf8Text(new Uint8Array(Buffer.from(t, "utf8"))), t);
  for (const b of [[0x61, 0xe2, 0x9c], [0xff, 0x41], [0xc0, 0x80], [0xed, 0xa0, 0x80], [0xf4, 0x90, 0x80, 0x80], [0xe2, 0x41]])
    assert.match(utf8Text(new Uint8Array(b)), /^a?\ufffd+A?$/, JSON.stringify(b));
});

test("verify: base64 round trip", () => {
  for (const n of [0, 1, 2, 3, 4, 31, 32, 33, 64, 7856]) {
    const b = new Uint8Array(n).map((_, i) => (i * 37 + n) & 255);
    assert.equal(toBase64(b), Buffer.from(b).toString("base64"));
    assert.deepEqual(fromBase64(toBase64(b)), b);
  }
  assert.throws(() => fromBase64("ab$d"));
});

test("sign: the app is built with release-key.pub.json, and the test keys are different", () => {
  const real = publicKeys();
  assert.notEqual(real.ed25519, keys.public.ed25519);
  assert.notEqual(real.slhdsa, keys.public.slhdsa);
  const dist = fs.readFileSync(path.join(__dirname, "..", "dist", "Envelope Budget.js"), "utf8");
  assert.ok(dist.includes(real.ed25519) && dist.includes(real.slhdsa), "dist/ has the real public keys");
  assert.ok(!dist.includes(keys.public.ed25519), "and not the test keys");
});

test("sign: --check fails for a file that doesn't match its signature", () => {
  const dir = fs.mkdtempSync(path.join(require("os").tmpdir(), "gudget-sign-"));
  try {
    const file = path.join(dir, "rel.js");
    fs.writeFileSync(file, Buffer.from(msg));
    fs.writeFileSync(file + ".sig", sigOther);   // valid, but not with the real keys
    assert.throws(() => execFileSync(process.execPath, [path.join(__dirname, "..", "scripts", "sign.js"), "--check", file], { stdio: "pipe" }), /NOT valid/);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
