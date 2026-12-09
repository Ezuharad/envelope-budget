// Signs releases, so the app (Software Update) and the installer only
// install a file the owner made. See src/shared/verify.js for the scheme
// (Ed25519 and SLH-DSA; both must be valid).
//
//   npm run keygen          once: makes the signing keys
//   npm run sign            signs dist/Envelope Budget.js (after npm run build)
//   npm run sign -- --check checks dist/Envelope Budget.js.sig (the release
//                           workflow runs this too); --check <file> <sig>
//                           checks another copy
//
// The private keys live outside the repo, on the owner's computer only:
// ~/.config/gudget/release-keys.json, or the path in GUDGET_SIGNING_KEY (an
// environment variable, or a line in .env). Keep a backup of that file
// (e.g. in a password manager): without it no new release can be installed
// by Software Update, only by running the installer by hand. The public keys
// are release-key.pub.json, in the repo, built into the app.

const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const { verifyRelease, signRelease, newReleaseKeys, fromBase64 } = require("../src/shared/verify.js");

const ROOT = path.join(__dirname, "..");
const PUB_FILE = path.join(ROOT, "release-key.pub.json");
const DIST = path.join(ROOT, "dist", "Envelope Budget.js");
const SIG = DIST + ".sig";

function keyFile() {
  if (process.env.GUDGET_SIGNING_KEY) return process.env.GUDGET_SIGNING_KEY;
  try {
    const m = fs.readFileSync(path.join(ROOT, ".env"), "utf8").match(/^GUDGET_SIGNING_KEY=(.+)$/m);
    if (m) return m[1].trim().replace(/^["']|["']$/g, "");
  } catch (e) {}
  return path.join(os.homedir(), ".config", "gudget", "release-keys.json");
}

/** The public keys the app checks against. */
function publicKeys(file = PUB_FILE) {
  const k = JSON.parse(fs.readFileSync(file, "utf8"));
  if (typeof k.ed25519 !== "string" || typeof k.slhdsa !== "string") throw new Error(`${file} doesn't hold the two public keys`);
  return { ed25519: k.ed25519, slhdsa: k.slhdsa };
}

// A second, independent check of the Ed25519 signature with Node's own
// crypto (OpenSSL), so the release workflow doesn't rely on one library.
function nodeEd25519(bytes, sigText, keys) {
  const sig = JSON.parse(sigText);
  const spki = Buffer.concat([Buffer.from("302a300506032b6570032100", "hex"), Buffer.from(fromBase64(keys.ed25519))]);
  const key = crypto.createPublicKey({ key: spki, format: "der", type: "spki" });
  return crypto.verify(null, bytes, key, Buffer.from(fromBase64(sig.ed25519)));
}

/** True if `sigText` is a valid signature of `bytes` (both schemes; Ed25519 checked twice). */
function check(bytes, sigText, keys = publicKeys()) {
  try { return verifyRelease(new Uint8Array(bytes), sigText, keys) && nodeEd25519(bytes, sigText, keys); }
  catch (e) { return false; }
}

function keygen() {
  const file = keyFile();
  if (fs.existsSync(file)) throw new Error(`There are signing keys already: ${file}\nThey aren't replaced: a new key would stop phones from installing updates.`);
  if (fs.existsSync(PUB_FILE)) throw new Error(`${path.relative(ROOT, PUB_FILE)} exists but ${file} doesn't.\nIf the private keys are lost, see the note at the top of scripts/sign.js.`);
  const k = newReleaseKeys();
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  fs.writeFileSync(file, JSON.stringify({
    about: "Gudget (Envelope Budget) release signing keys. PRIVATE: never share or commit this file. Keep a backup.",
    created: new Date().toISOString(), public: k.public, secret: k.secret,
  }, null, 2) + "\n", { mode: 0o600 });
  fs.writeFileSync(PUB_FILE, JSON.stringify(k.public, null, 2) + "\n");
  console.log(`Private keys: ${file} (back this file up)\nPublic keys:  ${path.relative(ROOT, PUB_FILE)} (commit this)`);
}

function sign() {
  const file = keyFile();
  if (!fs.existsSync(file)) throw new Error(`No signing keys at ${file}. Run npm run keygen once (or set GUDGET_SIGNING_KEY).`);
  const k = JSON.parse(fs.readFileSync(file, "utf8")), pub = publicKeys();
  if (k.public.ed25519 !== pub.ed25519 || k.public.slhdsa !== pub.slhdsa) throw new Error(`${file} doesn't match release-key.pub.json.`);
  const { build } = require("./build");
  const bytes = fs.readFileSync(DIST);
  if (bytes.toString("utf8") !== build()) throw new Error("dist/Envelope Budget.js isn't up to date: run npm run build first.");
  const sig = signRelease(new Uint8Array(bytes), k.secret);
  if (!check(bytes, sig, pub)) throw new Error("The new signature doesn't check out; nothing written.");
  fs.writeFileSync(SIG, sig + "\n");
  console.log(`Signed: ${path.relative(ROOT, SIG)}`);
}

if (require.main === module) {
  const [cmd, a, b] = process.argv.slice(2);
  try {
    if (cmd === "keygen") keygen();
    else if (cmd === "--check") {
      const file = a || DIST, sigFile = b || file + ".sig";
      if (!fs.existsSync(sigFile)) throw new Error(`No signature: ${path.relative(ROOT, sigFile)}. Run npm run sign.`);
      if (!check(fs.readFileSync(file), fs.readFileSync(sigFile, "utf8"))) throw new Error(`${path.relative(ROOT, file)}: the signature is NOT valid.`);
      console.log(`${path.relative(ROOT, file)}: signature valid (Ed25519 + SLH-DSA)`);
    } else if (!cmd) sign();
    else throw new Error(`Unknown option ${cmd}`);
  } catch (e) { console.error(e.message); process.exit(1); }
}

module.exports = { check, publicKeys, PUB_FILE, SIG };
