// The installer: a small Scriptable script that downloads the newest
// release from GitHub, checks it's signed with Gudget's keys (both
// signatures, like Software Update; see shared/verify.js), and saves it as
// the script "Envelope Budget". For a new phone, or if Software Update can't
// be used. Built by scripts/build.js into dist/Install Envelope Budget.js
// (minified, with the public keys put in as __RELEASE_KEYS__) and attached
// to each release as Install.Envelope.Budget.js.
//
// An existing "Envelope Budget" is only replaced after asking, and is first
// copied to EnvelopeBudget/script-backup.js (as Software Update does).
import { APP_URL, sigUrl } from "../shared/release.js";
import { fromBase64, readStamp, utf8Text, verifyRelease } from "../shared/verify.js";

const NAME = "Envelope Budget";
const KEYS = __RELEASE_KEYS__;

/** Shows an alert; the last of several buttons is Cancel. Resolves to the
 * tapped button's index (-1 = Cancel). @param {string} title @param {string} message */
async function say(title, message, buttons = ["OK"]) {
  const a = new Alert();
  a.title = title;
  a.message = message;
  buttons.forEach((b, i) => buttons.length > 1 && i === buttons.length - 1 ? a.addCancelAction(b) : a.addAction(b));
  return a.present();
}

/** @param {string} url */
async function get(url) {
  const req = new Request(url);
  req.timeoutInterval = 30;
  const data = await req.load();
  return { data, status: (req.response && req.response.statusCode) || 200 };
}

async function install() {
  const offline = () => say("Couldn't download Envelope Budget", "Check your internet connection and try again.");
  let app, sig;
  try { app = await get(APP_URL); } catch (e) { return offline(); }
  if (app.status !== 200) return say("Couldn't download Envelope Budget", app.status === 404 ? "There's no release on GitHub." : `GitHub answered ${app.status}.`);
  const notSigned = () => say("Not installed", "The download isn't signed with Gudget's key, so it wasn't installed.");
  // Text is decoded here, never with toRawString(), which can guess the
  // wrong encoding (see shared/verify.js).
  const bytes = fromBase64(app.data.toBase64String()), stamp = readStamp(utf8Text(bytes.subarray(0, 400)));
  if (!stamp) return notSigned();
  // The signature from the release with that version (see shared/release.js).
  try { sig = await get(sigUrl(stamp.version)); } catch (e) { return offline(); }
  const valid = sig.status === 200 && verifyRelease(bytes, utf8Text(fromBase64(sig.data.toBase64String())), KEYS);
  if (!valid) return notSigned();

  let fm;
  try { fm = FileManager.iCloud(); fm.documentsDirectory(); }
  catch (e) { fm = FileManager.local(); }
  const path = fm.joinPath(fm.documentsDirectory(), NAME + ".js");
  if (fm.fileExists(path)) {
    if (fm.isFileStoredIniCloud(path)) await fm.downloadFileFromiCloud(path);
    const current = fm.readString(path), old = readStamp(current);
    const what = old ? `Gudget ${old.version} (build ${old.build})` : `the script “${NAME}”`;
    const ok = await say(`${NAME} is already installed`,
      `Replace ${what} with Gudget ${stamp.version} (build ${stamp.build})? The current copy is kept as EnvelopeBudget/script-backup.js.`, ["Replace", "Cancel"]);
    if (ok !== 0) return;
    const dir = fm.joinPath(fm.documentsDirectory(), "EnvelopeBudget");
    if (!fm.fileExists(dir)) fm.createDirectory(dir, true);
    fm.writeString(fm.joinPath(dir, "script-backup.js"), current);
  }
  fm.write(path, app.data);   // exactly the bytes that were checked
  return say(`Gudget ${stamp.version} is installed`, `Open “${NAME}” from your scripts. You can delete this installer.`);
}

await install();
Script.complete();
