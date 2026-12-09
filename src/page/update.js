// Settings → About: the version, and Software Update (the Scriptable side
// does the downloading and installing; see script/update.js).
import { ask } from "./bridge.js";
import { BUILD, VER } from "./data.js";
import { $, esc } from "./helpers.js";
import { I } from "./icons.js";
import { openSheet } from "./sheets.js";

// What the last check found; checked once per app run, again on tap.
// "unsigned": GitHub has a newer build, but it isn't signed with Gudget's
// keys (script/update.js), so it's never offered.
/** @type {{ state: "idle" | "checking" | "current" | "available" | "installed" | "error" | "unsigned", found?: any, msg?: string }} */
const upd = { state: "idle" };

const statusText = () => ({
  idle: "", checking: "Checking…", current: "Up to date", error: "Couldn't check",
  available: upd.found ? `${upd.found.version} available` : "", installed: "Reopen to finish", unsigned: "Not signed",
})[upd.state];

export const aboutHTML = () => `
      <div class="form-title">About</div>
      <div class="group">
        <div class="set-row"><span>Version</span><span class="val" id="version">${esc(VER)} (${esc(BUILD)})</span></div>
        <button class="set-row" id="update"><span>Software Update</span><span class="val" id="updval">${statusText()}</span>${I.disc}</button>
      </div>`;

// Hook up the About rows in an open Settings sheet.
export function mountAbout(sheet) {
  const show = () => {
    const v = $("#updval", sheet); if (!v) return;
    v.textContent = statusText();
    v.classList.toggle("accent", upd.state === "available");
    v.classList.toggle("danger", upd.state === "unsigned");
  };
  async function check() {
    upd.state = "checking"; show();
    try {
      upd.found = await ask("update", "check");
      upd.state = upd.found.newer ? "available" : "current";
    } catch (e) { upd.state = e && e.error_code === "UNSIGNED" ? "unsigned" : "error"; upd.msg = (e && e.error_message) || ""; }
    show();
  }
  $("#update", sheet).onclick = () => {
    if (upd.state === "checking" || upd.state === "installed") return;
    if (upd.state === "available") confirmUpdate(show);
    else if (upd.state === "unsigned") notSignedSheet(upd.msg);
    else check();
  };
  show();
  if (upd.state === "idle") check();
}

function confirmUpdate(show) {
  const f = upd.found;
  const { sheet, close } = openSheet(`
      <div class="as-group"><div class="as-msg"><b>Update to Gudget ${esc(f.version)}?</b>Build ${esc(f.build)} · ${esc(f.hash)}</div>
      <button class="as-btn" id="yes">Update</button></div>
      <button class="as-btn cancel" id="no">Cancel</button>`, "as");
  $("#no", sheet).onclick = close;
  $("#yes", sheet).onclick = async () => {
    close();
    try {
      await ask("update", "install");
      upd.state = "installed"; show();
      setTimeout(() => installedSheet(f.version), 300);
    } catch (e) { upd.state = "error"; show(); setTimeout(() => failedSheet((e && e.error_message) || "Something went wrong."), 300); }
  };
}

function installedSheet(version) {
  const { sheet, close } = openSheet(`
      <div class="as-group"><div class="as-msg"><b>Gudget ${esc(version)} is installed</b>Close Gudget and open it again to use it.</div></div>
      <button class="as-btn cancel" id="ok">OK</button>`, "as");
  $("#ok", sheet).onclick = close;
}
function notSignedSheet(msg) {
  const { sheet, close } = openSheet(`
      <div class="as-group"><div class="as-msg"><b>Update blocked</b>${esc(msg)}</div></div>
      <button class="as-btn cancel" id="ok">OK</button>`, "as");
  $("#ok", sheet).onclick = close;
}
function failedSheet(msg) {
  const { sheet, close } = openSheet(`
      <div class="as-group"><div class="as-msg"><b>Couldn't update</b>${esc(msg)}</div></div>
      <button class="as-btn cancel" id="ok">OK</button>`, "as");
  $("#ok", sheet).onclick = close;
}
