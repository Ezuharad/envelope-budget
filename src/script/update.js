// Software Update (Settings → About): fetch the newest release from GitHub
// and put it in place of this script. Runs on the Scriptable side.
//
// Every built copy starts with its stamp on the second line,
//   // Gudget 2.1.0 · build 7 · ae1ee46
// (scripts/build.js), which is how a download is checked: it must be a
// Gudget script, and only a higher build number counts as newer. A newer one
// must also be signed with the owner's keys (Envelope.Budget.js.sig, both
// Ed25519 and SLH-DSA; see shared/verify.js), or it isn't offered at all.
// What's installed is exactly the bytes that were checked. Before
// installing, the current script is copied to EnvelopeBudget/script-backup.js.
import { BUILD } from "./config.js";
import { DIR, fm } from "./storage.js";
import { fromBase64, verifyRelease } from "../shared/verify.js";

export const UPDATE_URL = "https://github.com/Ezuharad/envelope-budget/releases/latest/download/Envelope.Budget.js";
export const SIG_URL = UPDATE_URL + ".sig";
const STAMP = /^\/\/ Gudget (\d+\.\d+\.\d+) · build (\d+) · ([0-9a-f]{7})$/m;
const KEYS = __RELEASE_KEYS__;

/** The stamp at the top of a built script, or null if it isn't one. @param {string} code */
export function readStamp(code) {
  const m = String(code || "").slice(0, 300).match(STAMP);
  return m && { version: m[1], build: Number(m[2]), hash: m[3] };
}

const fail = (msg, code = "UPDATE") => ({ error_code: code, error_message: msg });
/** The checked download: @type {null | { data: Data, version: string, build: number, hash: string }} */
let fetched = null;

/** GET `url` as Data; throws `fail()` errors. @param {string} url */
async function download(url) {
  const req = new Request(url);
  req.timeoutInterval = 30;
  let data;
  try { data = await req.load(); } catch (e) { throw fail("Couldn't reach GitHub."); }
  const status = req.response && req.response.statusCode;
  return { data, status: status || 200 };
}

export const UPDATE = {
  /** @param {string} op @param {object} [args] unused */
  async handle(op, args) {
    if (op === "check") {
      fetched = null;
      const { data, status } = await download(UPDATE_URL);
      if (status !== 200) throw fail(status === 404 ? "No release found." : `GitHub answered ${status}.`);
      const s = readStamp(data.toRawString());
      if (!s) throw fail("The download isn't a Gudget script.");
      const mine = Number(BUILD.split(" ")[0]);   // NaN for a build made outside git: anything counts as newer
      const newer = !(s.build <= mine);
      if (newer) {
        // Only a newer build could be installed, so only it needs checking.
        const sig = await download(SIG_URL);
        if (sig.status !== 200 && sig.status !== 404) throw fail(`GitHub answered ${sig.status}.`);
        const bytes = fromBase64(data.toBase64String());
        if (sig.status === 404 || !verifyRelease(bytes, sig.data.toRawString(), KEYS))
          throw fail("The update on GitHub isn't signed with Gudget's key, so it can't be installed. Your copy hasn't changed.", "UNSIGNED");
        fetched = { data, ...s };
      }
      return { version: s.version, build: s.build, hash: s.hash, newer };
    }
    if (op === "install") {
      if (!fetched) throw fail("Check for an update first.");
      const path = fm.joinPath(fm.documentsDirectory(), Script.name() + ".js");
      if (!fm.fileExists(path)) throw fail("Couldn't find this script's file.");
      if (fm.isFileStoredIniCloud(path)) await fm.downloadFileFromiCloud(path);
      if (!fm.fileExists(DIR)) fm.createDirectory(DIR, true);
      fm.writeString(fm.joinPath(DIR, "script-backup.js"), fm.readString(path));
      fm.write(path, fetched.data);
      return { version: fetched.version, build: fetched.build };
    }
    throw fail(`Unknown request: ${op}`);
  },
};
