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
import { APP_URL, sigUrl } from "../shared/release.js";
import { fromBase64, readStamp, utf8Text, verifyRelease } from "../shared/verify.js";

const KEYS = __RELEASE_KEYS__;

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
      const { data, status } = await download(APP_URL);
      if (status !== 200) throw fail(status === 404 ? "No release found." : `GitHub answered ${status}.`);
      // Text is decoded here, never with toRawString(), which can guess the
      // wrong encoding (iOS 27 read the .sig as UTF-7; see shared/verify.js).
      const bytes = fromBase64(data.toBase64String());
      const s = readStamp(utf8Text(bytes.subarray(0, 400)));
      if (!s) throw fail("The download isn't a Gudget script.");
      const mine = Number(BUILD.split(" ")[0]);   // NaN for a build made outside git: anything counts as newer
      const newer = !(s.build <= mine);
      if (newer) {
        // Only a newer build could be installed, so only it needs checking:
        // with the signature from its own release (see shared/release.js).
        const sig = await download(sigUrl(s.version));
        if (sig.status !== 200 && sig.status !== 404) throw fail(`GitHub answered ${sig.status}.`);
        if (sig.status === 404 || !verifyRelease(bytes, utf8Text(fromBase64(sig.data.toBase64String())), KEYS))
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
