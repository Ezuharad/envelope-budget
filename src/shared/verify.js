// Checking a release's signatures before it's installed.
//
// Every release (dist/Envelope Budget.js) is signed twice by scripts/sign.js,
// on the owner's computer, with keys that never leave it:
//   - Ed25519 (@noble/curves, independently audited), and
//   - SLH-DSA-SHA2-128s (FIPS 205; @noble/post-quantum), a hash-based scheme
//     that stays safe against quantum computers.
// A release is accepted only if BOTH signatures are valid, so neither a
// quantum computer (which could break Ed25519) nor a bug in the newer
// post-quantum library (which could accept a forgery) is enough by itself.
//
// The signatures sit next to the release as Envelope.Budget.js.sig:
//   {"v":1,"enc":"utf-8 ✓","ed25519":"<base64>","slhdsa":"<base64>"}
// "enc" is there only for its non-ASCII ✓ (from 2.16.2): Scriptable's
// Data.toRawString() on iOS 27 reads an all-ASCII file as UTF-7, which
// turns every "+…-" in the base64 into other characters, so 2.13–2.16.1
// saw "Not signed". With a ✓ in it the file can't be UTF-7. New code never
// lets iOS guess: it decodes the bytes itself (utf8Text). verifyRelease
// ignores fields it doesn't know.
// and cover the file's exact bytes. The public keys (base64) are
// release-key.pub.json, put into the app by the build (__RELEASE_KEYS__).
//
// Also reads a release's stamp line (readStamp). Used by the Scriptable side
// (Software Update), the installer (src/installer/), and
// scripts/sign.js (signing and the release workflow's check), so all of them
// check the same way. No DOM, no Scriptable APIs.
import { ed25519 } from "@noble/curves/ed25519.js";
import { slh_dsa_sha2_128s } from "@noble/post-quantum/slh-dsa.js";

/** @typedef {{ ed25519: string, slhdsa: string }} ReleaseKeys  public keys, base64 */

// Every built copy of the app has its stamp on the second line,
//   // Gudget 2.1.0 · build 7 · ae1ee46
// (scripts/build.js). Never change this format without keeping old
// versions able to read it.
const STAMP = /^\/\/ Gudget (\d+\.\d+\.\d+) · build (\d+) · ([0-9a-f]{7})$/m;

/** The stamp at the top of a built Gudget script, or null if it isn't one. @param {string} code */
export function readStamp(code) {
  const m = String(code || "").slice(0, 300).match(STAMP);
  return m && { version: m[1], build: Number(m[2]), hash: m[3] };
}

const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const B64_INDEX = (() => { const t = new Int16Array(128).fill(-1); for (let i = 0; i < 64; i++) t[B64.charCodeAt(i)] = i; return t; })();

/** Base64 (standard alphabet, with or without padding) to bytes; throws on anything else.
 * Scriptable's script side has no atob, and this is faster than Data.getBytes() for big files.
 * @param {string} s */
export function fromBase64(s) {
  s = String(s).replace(/=+$/, "");
  if (s.length % 4 === 1) throw new Error("bad base64");
  const out = new Uint8Array((s.length * 3) >> 2);
  let bits = 0, n = 0, o = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i), v = c < 128 ? B64_INDEX[c] : -1;
    if (v < 0) throw new Error("bad base64");
    bits = (bits << 6) | v; n += 6;
    if (n >= 8) { n -= 8; out[o++] = (bits >> n) & 255; }
  }
  return out;
}

/** UTF-8 bytes to text, decoded here (Scriptable has no TextDecoder, and
 * Data.toRawString() guesses the encoding: see the top of this file).
 * Bad or cut-off sequences become U+FFFD. @param {Uint8Array} b */
export function utf8Text(b) {
  let s = "";
  for (let i = 0; i < b.length;) {
    const c = b[i];
    const n = c < 0x80 ? 0 : c >= 0xc2 && c < 0xe0 ? 1 : c >= 0xe0 && c < 0xf0 ? 2 : c >= 0xf0 && c < 0xf5 ? 3 : -1;
    let cp = n === 0 ? c : n === 1 ? c & 31 : n === 2 ? c & 15 : c & 7, k = 1;
    for (; n > 0 && k <= n && i + k < b.length && (b[i + k] & 0xc0) === 0x80; k++) cp = (cp << 6) | (b[i + k] & 63);
    if (n < 0 || k <= n || (n === 2 && (cp < 0x800 || (cp >= 0xd800 && cp < 0xe000))) || (n === 3 && (cp < 0x10000 || cp > 0x10ffff))) { s += "\ufffd"; i += Math.max(1, k); continue; }
    s += String.fromCodePoint(cp); i += n + 1;
  }
  return s;
}

/** Bytes to base64 (with padding). @param {Uint8Array} b */
export function toBase64(b) {
  let s = "";
  for (let i = 0; i < b.length; i += 3) {
    const n = (b[i] << 16) | ((b[i + 1] || 0) << 8) | (b[i + 2] || 0);
    s += B64[n >> 18] + B64[(n >> 12) & 63] + (i + 1 < b.length ? B64[(n >> 6) & 63] : "=") + (i + 2 < b.length ? B64[n & 63] : "=");
  }
  return s;
}

/**
 * True only if `sigText` (the .sig file) holds a valid Ed25519 signature AND
 * a valid SLH-DSA signature of exactly `bytes`, made with the keys in `keys`.
 * Never throws: anything malformed is simply not valid.
 * @param {Uint8Array} bytes  the release, as downloaded
 * @param {string} sigText    the .sig file's text
 * @param {ReleaseKeys} keys
 */
export function verifyRelease(bytes, sigText, keys) {
  try {
    const sig = JSON.parse(sigText);
    if (!sig || sig.v !== 1 || typeof sig.ed25519 !== "string" || typeof sig.slhdsa !== "string") return false;
    // Strict RFC 8032 checks (zip215: false): no alternative encodings of a valid signature.
    if (!ed25519.verify(fromBase64(sig.ed25519), bytes, fromBase64(keys.ed25519), { zip215: false })) return false;
    return slh_dsa_sha2_128s.verify(fromBase64(sig.slhdsa), bytes, fromBase64(keys.slhdsa)) === true;
  } catch (e) {
    return false;
  }
}

/**
 * Signs `bytes` with both private keys: the .sig file's text. Only
 * scripts/sign.js and the tests (with test keys) use this.
 * @param {Uint8Array} bytes
 * @param {{ ed25519: string, slhdsa: string }} secretKeys  base64
 */
export function signRelease(bytes, secretKeys) {
  return JSON.stringify({
    v: 1,
    enc: "utf-8 ✓",   // keeps old versions from reading the file as UTF-7 (top of this file)
    ed25519: toBase64(ed25519.sign(bytes, fromBase64(secretKeys.ed25519))),
    slhdsa: toBase64(slh_dsa_sha2_128s.sign(bytes, fromBase64(secretKeys.slhdsa))),
  });
}

/** New key pairs (base64): { public: ReleaseKeys, secret: ReleaseKeys }. */
export function newReleaseKeys() {
  const e = ed25519.keygen(), s = slh_dsa_sha2_128s.keygen();
  return {
    public: { ed25519: toBase64(e.publicKey), slhdsa: toBase64(s.publicKey) },
    secret: { ed25519: toBase64(e.secretKey), slhdsa: toBase64(s.secretKey) },
  };
}
