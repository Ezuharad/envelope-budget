// Interactive mock of Envelope Budget, running the real app from src/
// in this browser with stand-ins for Scriptable's APIs (like test/harness.js
// does in Node). The app's page runs in an iframe sized like the iPhone 13
// mini; widgets are built by the script's own widget code; Plaid is the fake
// in fake-plaid.js. Everything is kept in this browser's localStorage.

import { pageShim, SHIM_CSS } from "./page-shim.js";
import { FakePlaid, BANKS, ERRORS, MERCHANTS, ymd } from "./fake-plaid.js";
import { makeSample, makeEmpty } from "./sample-data.js";

const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const money = c => (c < 0 ? "−$" : "$") + (Math.abs(c) / 100).toFixed(2);

const SCREEN = { width: 375, height: 812 };          // iPhone 13 mini, in points
const SAFE = { top: 50, bottom: 34, left: 0, right: 0 };
const DOCS = "/iCloud/Scriptable";
const SCRIPT_FILE = DOCS + "/Envelope Budget.js";   // this script's own file (Software Update replaces it)
const DATA_PATH = DOCS + "/EnvelopeBudget/data.json";
const KEYCHAIN_PREFIX = "envbudget.plaid.";

// ------------------------------------------------------------------ settings
const settings = Object.assign(
  { scheme: matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light", clock: "real", date: "", param: "",
    scale: "auto", buttons: false, guides: false, running: true },
  JSON.parse(localStorage.getItem("sim.settings") || "{}"));
const saveSettings = () => localStorage.setItem("sim.settings", JSON.stringify(settings));

// The mock's clock: real time, or real time shifted to a chosen day.
function clockOffset() {
  if (settings.clock !== "fixed" || !settings.date) return 0;
  const [y, m, d] = settings.date.split("-").map(Number), real = new Date();
  return new Date(y, m - 1, d, real.getHours(), real.getMinutes(), real.getSeconds(), real.getMilliseconds()) - real;
}
const simNow = () => new Date(Date.now() + clockOffset());
function shiftedDate(off) {
  if (!off) return Date;
  const RealDate = Date;
  return class SimDate extends RealDate {
    constructor(...a) { if (a.length) super(...a); else super(RealDate.now() + off); }
    static now() { return RealDate.now() + off; }
  };
}

// ------------------------------------------------------------------ storage
const files = () => JSON.parse(localStorage.getItem("sim.files") || "{}");
function writeFile(p, s) {
  const f = files(); f[p] = s;
  localStorage.setItem("sim.files", JSON.stringify(f));
  if (p === DATA_PATH) dataChanged();
}
const readData = () => { try { return JSON.parse(files()[DATA_PATH] || "null"); } catch (e) { return null; } };
const keychain = () => JSON.parse(localStorage.getItem("sim.keychain") || "{}");
const setKeychain = k => { localStorage.setItem("sim.keychain", JSON.stringify(k)); renderKeys(); };

// ------------------------------------------------------------------ log
function log(text, kind = "") {
  const el = $("#log"), t = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const line = document.createElement("div");
  line.className = kind;
  line.innerHTML = `<span class="t">${t}</span> ${esc(text)}`;
  el.append(line);
  while (el.childElementCount > 200) el.firstChild.remove();
  el.scrollTop = el.scrollHeight;
}
function showError(text) {
  $("#bannerText").textContent = text;
  $("#banner").hidden = false;
  log(text.split("\n")[0], "err");
}
// Source maps (from the server) turn a position in the bundled script or
// page into a file and line in src/: lookup(line, column) → "src/page/bank.js:12".
function sourceMap(map) {
  const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  const lines = []; let src = 0, sl = 0;
  for (const line of map.mappings.split(";")) {
    const segs = []; let col = 0;
    for (const seg of line.split(",")) {
      if (!seg) continue;
      const v = []; let n = 0, shift = 0;
      for (const ch of seg) {
        const d = B64.indexOf(ch);
        n += (d & 31) << shift;
        if (d & 32) shift += 5; else { v.push(n & 1 ? -(n >>> 1) : n >>> 1); n = 0; shift = 0; }
      }
      col += v[0];
      if (v.length >= 4) { src += v[1]; sl += v[2]; segs.push([col, src, sl]); }
    }
    lines.push(segs);
  }
  return (line, col) => {
    const segs = lines[line - 1]; if (!segs || !segs.length) return null;
    let best = segs[0]; for (const s of segs) if (s[0] <= col) best = s;
    return `${map.sources[best[1]].replace(/^.*?(?=src\/)/, "")}:${best[2] + 1}`;
  };
}
let maps = { script: () => null, page: () => null };
const srcAt = (which, line, col) => maps[which](line, col) || `${which} line ${line}`;
// Script errors carry positions in the Function wrapper (2 lines of header).
const fixStack = s => String(s).replace(/<anonymous>:(\d+):(\d+)/g, (m, l, c) => srcAt("script", l - 2, c - 1));
const errText = e => fixStack((e && e.stack) || (e && e.message) || e);

// ------------------------------------------------------------------ plaid
const plaid = new FakePlaid(simNow);
plaid.onChange(() => renderBanks());

// ------------------------------------------------------------------ script
let scriptSrc = null;
async function loadScript(force) {
  if (scriptSrc && !force) return scriptSrc;
  const r = await fetch("/app.js", { cache: "no-store" });
  if (!r.ok) throw new Error(await r.text());
  scriptSrc = await r.text();
  try {
    const m = await (await fetch("/app-maps.json", { cache: "no-store" })).json();
    maps = { script: sourceMap(m.script), page: sourceMap(m.page) };
  } catch (e) {}
  return scriptSrc;
}
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const PARAMS = ["FileManager", "Keychain", "Request", "Safari", "ShareSheet", "Pasteboard", "Timer", "URLScheme", "Device", "config", "args", "Script",
  "WebView", "ListWidget", "Color", "Size", "Point", "Font", "SFSymbol", "Date", "console", "log", "logError", "logWarning"];

async function runScript(env) {
  const src = await loadScript();
  let fn;
  // Syntax errors in src/ are caught by the build (loadScript shows them);
  // this only fails if the bundle itself can't run here.
  try { fn = new AsyncFunction(...PARAMS, src); }
  catch (e) { throw new Error(`The app doesn't parse: ${e.message}`); }
  return fn(...PARAMS.map(k => env[k]));
}

// Stand-ins for Scriptable's APIs. `session` is set when running the app,
// `widget` ({ family, param }) when building a widget.
function makeEnv({ session = null, widget = null } = {}) {
  const dirs = new Set();
  const fm = {
    documentsDirectory: () => DOCS,
    libraryDirectory: () => "/iCloud/Library",
    joinPath: (a, b) => a.replace(/\/$/, "") + "/" + b,
    fileExists: p => p in files() || p === SCRIPT_FILE || dirs.has(p) || Object.keys(files()).some(k => k.startsWith(p + "/")),
    isDirectory: p => dirs.has(p) || Object.keys(files()).some(k => k.startsWith(p + "/")),
    createDirectory: p => { dirs.add(p); },
    isFileStoredIniCloud: () => false,
    isFileDownloaded: () => true,
    downloadFileFromiCloud: async () => {},
    readString: p => (p in files() ? files()[p] : p === SCRIPT_FILE ? scriptSrc : null),
    writeString: (p, s) => writeFile(p, s),
    remove: p => { const f = files(); delete f[p]; localStorage.setItem("sim.files", JSON.stringify(f)); },
    listContents: p => Object.keys(files()).filter(k => k.startsWith(p + "/")).map(k => k.slice(p.length + 1).split("/")[0]),
  };
  const say = (kind) => (...a) => {
    const text = a.map(x => typeof x === "string" ? x : errText(x)).join(" ");
    (kind === "err" ? console.error : console.log)("[script]", ...a);
    log("script: " + text, kind);
  };
  const env = {
    Date: shiftedDate(clockOffset()),
    console: { log: say(""), warn: say(""), error: say("err"), info: say("") },
    log: say(""), logWarning: say(""), logError: say("err"),
    FileManager: { iCloud: () => fm, local: () => fm },
    Keychain: {
      contains: k => k in keychain(),
      get: k => { const c = keychain(); if (!(k in c)) throw new Error(`No item with key "${k}" in the keychain.`); return c[k]; },
      set: (k, v) => { const c = keychain(); c[k] = String(v); setKeychain(c); },
      remove: k => { const c = keychain(); delete c[k]; setKeychain(c); },
    },
    Request: class Request {
      constructor(url) { this.url = url; this.method = "GET"; this.headers = {}; this.body = null; this.timeoutInterval = 60; }
      async loadJSON() {
        const u = new URL(this.url);
        if (!/^production\.plaid\.com$/.test(u.host)) throw new Error(`The mock doesn't connect to the internet (${u.host}).`);
        let body = {};
        try { body = JSON.parse(this.body || "{}"); } catch (e) {}
        await sleep(200 + Math.random() * 300);
        if (session && session.ended) throw new Error("cancelled");
        if (plaid.state.offline) { log(`Plaid ${u.pathname} → no internet`, "err"); throw new Error("The Internet connection appears to be offline."); }
        const r = JSON.parse(JSON.stringify(plaid.handle(this.url, body)));
        log(`Plaid ${u.pathname} → ${r.error_code ? r.error_code : describe(u.pathname, r)}`, r.error_code ? "err" : "");
        return r;
      }
      async loadString() {
        // Software Update: a pretend newer release (this same script, stamped
        // one build and one patch version higher).
        if (new URL(this.url).host === "github.com") {
          await sleep(400);
          if (plaid.state.offline) throw new Error("The Internet connection appears to be offline.");
          this.response = { statusCode: 200 };
          const code = scriptSrc || "";
          log("GitHub → a pretend newer release");
          return code.replace(/^(\/\/ Gudget )(\d+)\.(\d+)\.(\d+)( · build )(\d+)/m, (m, a, x, y, z, b, n) => `${a}${x}.${y}.${+z + 1}${b}${+n + 1}`);
        }
        return JSON.stringify(await this.loadJSON());
      }
    },
    // The share sheet shows what would be shared; copying uses this computer's clipboard.
    ShareSheet: { present: items => showShare(items.join("\n"), session) },
    Pasteboard: {
      copy: text => { navigator.clipboard?.writeText(text).catch(() => {}); log(`Copied: ${text}`); },
      paste: () => "",
    },
    Safari: {
      openInApp: (url) => openSafari(url, session),
      open: (url) => openSafari(url, session),
    },
    Timer: {
      schedule(ms, repeats, fn) {
        const h = repeats ? setInterval(fn, ms) : setTimeout(fn, ms);
        return { invalidate: () => (repeats ? clearInterval(h) : clearTimeout(h)) };
      },
    },
    URLScheme: { forRunningScript: () => "scriptable:///run/Envelope%20Budget", allParameters: () => ({}) },
    Device: {
      screenSize: () => ({ ...SCREEN }), screenResolution: () => ({ width: SCREEN.width * 3, height: SCREEN.height * 3 }),
      screenScale: () => 3, isPhone: () => true, isPad: () => false, model: () => "iPhone", name: () => "iPhone",
      isUsingDarkAppearance: () => settings.scheme === "dark", locale: () => "en_US", language: () => "en",
    },
    config: { runsInWidget: !!widget, runsInApp: !widget, runsInActionExtension: false, runsWithSiri: false,
      runsInNotification: false, runsFromHomeScreen: false, widgetFamily: widget ? widget.family : null },
    args: { widgetParameter: widget && widget.param ? widget.param : null, queryParameters: {}, plainTexts: [], urls: [], fileURLs: [], images: [] },
    Script: { name: () => "Envelope Budget", complete() {}, setWidget(w) { env.result = w; }, setShortcutOutput() {} },
    WebView: makeWebView(session),
    ...widgetAPI(),
  };
  return env;
}
function describe(path, r) {
  if (path === "/transactions/sync") return `${r.added.length} added, ${r.modified.length} modified, ${r.removed.length} removed${r.has_more ? " (more)" : ""}`;
  if (path === "/link/token/get") return (r.link_sessions || []).length ? "finished" : "not finished yet";
  return "ok";
}

// ------------------------------------------------------------------ app session
let session = null;

function makeWebView(s) {
  return class WebView {
    async loadHTML(html) {
      if (!s || s.ended) throw new Error("web view closed");
      const doc = transformHTML(html, s);
      const iframe = document.createElement("iframe");
      iframe.className = "app-frame";
      iframe.title = "Envelope Budget";
      if (s.iframe) s.iframe.remove();   // drawn again: replace the old page
      s.iframe = iframe;
      const loaded = new Promise(r => iframe.addEventListener("load", r, { once: true }));
      iframe.srcdoc = doc;
      $("#screen").prepend(iframe);
      await loaded;
      s.win = iframe.contentWindow;
    }
    present() { return new Promise(r => { s.closeResolve = r; }); }
    async evaluateJavaScript(js, useCallback) {
      if (!s || s.ended || !s.win) throw new Error("web view closed");
      if (!useCallback) return s.win.eval(js);
      return new Promise((resolve, reject) => {
        s.rejects.add(reject);
        s.win.completion = v => { s.rejects.delete(reject); resolve(v); };
        try { s.win.eval(js); } catch (e) { s.rejects.delete(reject); reject(e); }
      });
    }
  };
}

// Make the page look like it does on the phone: chosen light/dark, the
// iPhone 13 mini's safe areas, plus the shim (clock, touch, errors).
function transformHTML(html, s) {
  const dark = settings.scheme === "dark";
  html = html
    .replace(/prefers-color-scheme\s*:\s*dark/g, dark ? "min-width:0px" : "max-width:0px")
    .replace(/prefers-color-scheme\s*:\s*light/g, dark ? "max-width:0px" : "min-width:0px")
    .replace(/(<meta name="color-scheme" content=")[^"]*/, (m, a) => a + settings.scheme)
    .replace(/env\(\s*safe-area-inset-(top|bottom|left|right)\s*(?:,[^)]*)?\)/g, (m, side) => SAFE[side] + "px");
  const head = `<script>(${pageShim.toString()})(${JSON.stringify({ offset: clockOffset() })});<\/script><style>${SHIM_CSS}</style>`;
  html = html.replace(/<head>/i, m => m + head);
  // For mapping page error positions back to files in src/: the page's code
  // starts on the line after <script id="app">.
  const i = html.indexOf('<script id="app">');
  s.pageLine = i < 0 ? 0 : html.slice(0, i).split("\n").length;
  return html;
}

window.__simPageError = msg => {
  const s = session;
  const fixed = s ? String(msg).replace(/about:srcdoc:(\d+):(\d+)/g, (m, l, c) => srcAt("page", l - s.pageLine, c - 1)) : msg;
  showError("Error in the app's page:\n" + fixed);
};

async function startApp() {
  stopApp(false);
  const s = session = { ended: false, rejects: new Set(), iframe: null, win: null };
  settings.running = true; saveSettings();
  $("#closedView").hidden = true;
  try { await loadScript(); } catch (e) { showError("Couldn't load the script: " + errText(e)); return; }
  const env = makeEnv({ session: s });
  runScript(env)
    .then(() => { if (session === s) stopApp(true); })
    .catch(e => { if (!s.ended) { showError("Script error:\n" + errText(e)); stopApp(true); } });
}

function stopApp(showClosed = true) {
  if (session) {
    const s = session; session = null;
    s.ended = true;
    if (s.closeResolve) s.closeResolve();
    s.rejects.forEach(r => r(new Error("web view closed")));
    if (s.iframe) s.iframe.remove();
    closeSafari();
  }
  if (showClosed) { settings.running = false; saveSettings(); $("#closedView").hidden = false; }
}

// ------------------------------------------------------------------ Safari (Plaid sign-in)
let safari = null;

function closeSafari() {
  if (!safari) return;
  const s = safari; safari = null;
  $("#safari").hidden = true; $("#safari").innerHTML = "";
  s.resolve();
}

// Stand-in for iOS's share sheet: the message, with Copy and Done.
function showShare(text, s) {
  return new Promise(resolve => {
    if (!s || s.ended) return resolve({ completed: false });
    closeSafari();
    safari = { resolve: () => resolve({ completed: true }) };
    const box = $("#safari");
    box.innerHTML = `<div class="saf-bar"><button id="safDone">Done</button><div class="url">Share</div><span style="width:40px"></span></div>
      <div class="saf-body"><p style="white-space:pre-wrap;word-break:break-all;color:#111;background:#f2f2f7;border-radius:12px;padding:12px">${esc(text)}</p>
      <button class="big" id="shareCopy">Copy</button>
      <p style="margin-top:14px;font-size:13px;color:#888">On the phone, this is iOS's share sheet (Messages, Mail…).</p></div>`;
    box.hidden = false;
    log(`Share sheet: ${text.replace(/\n/g, " ")}`);
    $("#safDone").onclick = closeSafari;
    $("#shareCopy").onclick = () => { navigator.clipboard?.writeText(text).catch(() => {}); log("Copied the shared message"); closeSafari(); };
  });
}

function openSafari(url, s) {
  return new Promise(resolve => {
    if (!s || s.ended) return resolve();
    closeSafari();
    safari = { resolve };
    const box = $("#safari");
    const host = (() => { try { return new URL(url).host; } catch (e) { return url; } })();
    const token = (url.match(/hosted\.plaid\.com\/link\/([^/?#]+)/) || [])[1];
    const link = token && plaid.link(token);
    const bar = `<div class="saf-bar"><button id="safDone">Done</button><div class="url">🔒 ${esc(host)}</div><span style="width:40px"></span></div>`;
    let body;
    if (!link) body = `<p>The mock doesn't load web pages.</p><p style="word-break:break-all">${esc(url)}</p>`;
    else if (link.itemId) {
      const it = plaid.item(link.itemId);
      body = `<div class="plaid-logo">PLAID<small>fake</small></div>
        <h3>Sign in to ${esc(it ? it.name : "your bank")} again</h3>
        <p>Reconnects this bank so syncing works again.</p>
        <button class="big" id="pContinue">Continue</button>`;
    } else {
      body = `<div class="plaid-logo">PLAID<small>fake</small></div>
        <h3>Connect a bank</h3>
        <p>Pick a pretend bank and accounts. Nothing real is contacted.</p>
        <select id="pBank">${BANKS.map(b => `<option>${esc(b)}</option>`).join("")}<option value="">Other…</option></select>
        <input type="text" id="pOther" placeholder="Bank name" hidden style="margin-top:8px">
        <label><input type="checkbox" id="pCredit" checked> Credit card ••1234</label>
        <label><input type="checkbox" id="pChecking"> Checking ••5678</label>
        <label><input type="checkbox" id="pSample" checked> Start with a month of charges</label>
        <button class="big" id="pConnect">Connect</button>
        <button class="big secondary" id="pCancel">Cancel sign-in</button>
        <p style="margin-top:14px;font-size:13px;color:#888">Tapping Done without finishing leaves the sign-in unfinished, like when a bank's page can't complete.</p>`;
    }
    box.innerHTML = bar + `<div class="saf-body">${body}</div>`;
    box.hidden = false;
    log(`Safari opened ${host}`);

    const success = () => {
      $(".saf-body", box).innerHTML = `<div class="ok">✓</div><p style="text-align:center">Success</p>`;
      setTimeout(closeSafari, 700);
    };
    $("#safDone").onclick = closeSafari;
    if (!link) return;
    if (link.itemId) { $("#pContinue").onclick = () => { plaid.completeLink(token, {}); success(); }; return; }
    $("#pBank").onchange = e => { $("#pOther").hidden = !!e.target.value; };
    $("#pConnect").onclick = () => {
      const accounts = [];
      if ($("#pCredit").checked) accounts.push({ name: "Credit Card", mask: "1234", type: "credit" });
      if ($("#pChecking").checked) accounts.push({ name: "Checking", mask: "5678", type: "depository" });
      if (!accounts.length) accounts.push({ name: "Credit Card", mask: "1234", type: "credit" });
      const name = $("#pBank").value || $("#pOther").value.trim() || "My Bank";
      plaid.completeLink(token, { name, accounts, sample: $("#pSample").checked });
      success();
    };
    $("#pCancel").onclick = () => { plaid.cancelLink(token); closeSafari(); };
  });
}

// ------------------------------------------------------------------ widgets
function widgetAPI() {
  const container = (k, dir) => {
    const n = { k, dir, kids: [], align: "center" };
    Object.assign(n, {
      addStack() { const s = container("stack", "h"); n.kids.push(s); return s; },
      addText(t) {
        const x = { k: "text", t: String(t), align: "left", font: { size: 17, weight: 400 } };
        x.centerAlignText = () => { x.align = "center"; };
        x.leftAlignText = () => { x.align = "left"; };
        x.rightAlignText = () => { x.align = "right"; };
        n.kids.push(x); return x;
      },
      addDate(d) { return n.addText(d.toLocaleString()); },
      addSpacer(l) { const s = { k: "spacer", l: l == null ? null : l }; n.kids.push(s); return s; },
      addImage(img) { const x = { k: "image", img, imageSize: null }; n.kids.push(x); return Object.assign(x, { centerAlignImage() {}, leftAlignImage() {}, rightAlignImage() {} }); },
      layoutVertically() { n.dir = "v"; }, layoutHorizontally() { n.dir = "h"; },
      topAlignContent() { n.align = "top"; }, centerAlignContent() { n.align = "center"; }, bottomAlignContent() { n.align = "bottom"; },
      setPadding(t, l, b, r) { n.pad = [t, l, b, r]; }, useDefaultPadding() { n.pad = null; },
      presentSmall: async () => {}, presentMedium: async () => {}, presentLarge: async () => {},
      presentAccessoryInline: async () => {}, presentAccessoryCircular: async () => {}, presentAccessoryRectangular: async () => {},
    });
    return n;
  };
  const weights = { ultraLight: 200, thin: 100, light: 300, regular: 400, medium: 500, semibold: 600, bold: 700, heavy: 800, black: 900 };
  const Font = new Proxy({}, {
    get(t, name) {
      return size => {
        const m = String(name).match(/^(ultraLight|thin|light|regular|medium|semibold|bold|heavy|black)?(Rounded|Monospaced)?SystemFont$/i)
          || String(name).match(/^(italic)?SystemFont$/i) || [];
        const w = m[1] && weights[m[1][0].toLowerCase() + m[1].slice(1)] || 400;
        return { size, weight: w, rounded: m[2] === "Rounded", mono: m[2] === "Monospaced", italic: /^italic/i.test(name) };
      };
    },
  });
  class Color {
    constructor(hex, alpha = 1) { this.hex = hex; this.alpha = alpha; }
    static dynamic(light, dark) { const c = new Color(light.hex, light.alpha); c.dark = dark; return c; }
  }
  for (const [n, h] of Object.entries({ black: "#000", white: "#fff", clear: "#0000", red: "#ff3b30", green: "#34c759", blue: "#007aff", orange: "#ff9500", gray: "#8e8e93", lightGray: "#d1d1d6", darkGray: "#555" }))
    Color[n] = () => new Color(h);
  return {
    ListWidget: class ListWidget { constructor() { return container("widget", "v"); } },
    Color, Font,
    Size: class Size { constructor(w, h) { this.width = w; this.height = h; } },
    Point: class Point { constructor(x, y) { this.x = x; this.y = y; } },
    SFSymbol: { named: name => ({ image: { symbol: name }, applyFont() {}, applyMediumWeight() {}, applySemiboldWeight() {}, applyBoldWeight() {} }) },
  };
}

// Widget sizes on the iPhone 13 mini, in points.
const WIDGETS = [
  { family: "small", w: 155, h: 155, where: "home" },
  { family: "medium", w: 329, h: 155, where: "home", wide: true },
  { family: "large", w: 329, h: 345, where: "home", wide: true },
  { family: "accessoryInline", w: 234, h: 22, where: "lock" },
  { family: "accessoryCircular", w: 72, h: 72, where: "lock" },
  { family: "accessoryRectangular", w: 160, h: 72, where: "lock" },
];

function cssColor(c, dark) {
  if (!c) return null;
  if (dark && c.dark) c = c.dark;
  let h = String(c.hex || "000").replace("#", "");
  if (h.length <= 4) h = h.split("").map(x => x + x).join("");
  const n = parseInt(h.slice(0, 6), 16), a = h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1;
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${+((c.alpha ?? 1) * a).toFixed(3)})`;
}

// Turn the recorded ListWidget tree into HTML that lays out like iOS:
// stacks are flex boxes, flexible spacers share the leftover space, text
// truncates or shrinks (minimumScaleFactor) to fit.
function renderWidget(w, spec, dark) {
  const lock = spec.where === "lock";
  const textColor = lock ? "#fff" : dark ? "#fff" : "#000";
  const root = document.createElement("div");
  root.className = `wg ${lock ? "lock" : "home"}`;
  Object.assign(root.style, {
    width: spec.w + "px", height: spec.h + "px", display: "flex", flexDirection: "column", justifyContent: "center",
    alignItems: spec.family === "accessoryCircular" ? "center" : "flex-start",
    background: cssColor(w.backgroundColor, dark) || (lock ? "transparent" : dark ? "#1c1c1e" : "#fff"),
    padding: (w.pad || (lock ? [0, 0, 0, 0] : [16, 16, 16, 16])).map(x => x + "px").join(" "),
    fontFamily: "-apple-system,system-ui,sans-serif",
  });
  if (spec.family === "accessoryCircular") root.style.borderRadius = "50%";
  if (spec.family === "accessoryRectangular") root.style.borderRadius = "12px";
  if (w.addAccessoryWidgetBackground) { root.classList.add("acc-bg"); root.style.background = ""; }
  // Like SwiftUI: a stack holding a flexible spacer (directly or in a child
  // stack) grows along that direction to take the room it's given.
  const flexDirs = n => {
    const f = new Set();
    for (const k of n.kids || []) {
      if (k.k === "spacer" && k.l == null) f.add(n.dir);
      else if (k.kids) flexDirs(k).forEach(x => f.add(x));
    }
    return f;
  };
  const node = (n, parentDir) => {
    if (n.k === "text") {
      const t = document.createElement("div");
      t.className = "wt";
      t.textContent = n.t;
      const f = n.font || {};
      Object.assign(t.style, {
        fontSize: f.size + "px", fontWeight: f.weight, lineHeight: 1.2,
        fontFamily: f.rounded ? 'ui-rounded,"SF Pro Rounded",-apple-system,system-ui,sans-serif' : f.mono ? "ui-monospace,Menlo,monospace" : "inherit",
        fontStyle: f.italic ? "italic" : "", color: cssColor(n.textColor, dark) || textColor,
        opacity: n.textOpacity ?? "", textAlign: n.align,
      });
      const lines = n.lineLimit || 0;
      if (lines === 1) t.style.whiteSpace = "nowrap";
      else if (lines > 1) Object.assign(t.style, { display: "-webkit-box", webkitBoxOrient: "vertical", webkitLineClamp: lines });
      if (n.align !== "left" && parentDir === "v") t.style.alignSelf = "stretch";
      t.dataset.msf = n.minimumScaleFactor ?? 1;
      t.dataset.lines = lines;
      return t;
    }
    if (n.k === "spacer") {
      const d = document.createElement("div");
      d.style.flex = n.l == null ? "1 1 0" : `0 0 ${n.l}px`;
      d.style.minWidth = d.style.minHeight = "0";
      return d;
    }
    if (n.k === "image") {
      // SF Symbols, drawn approximately.
      const d = document.createElement("div"), z = n.imageSize || { width: 20, height: 20 };
      const tint = cssColor(n.tintColor, dark) || textColor, sym = (n.img && n.img.symbol) || "";
      d.style.cssText = `flex:none;width:${z.width}px;height:${z.height}px;color:${tint}`;
      d.title = sym;
      d.innerHTML = /^wifi\.slash/.test(sym)
        ? `<svg viewBox="0 0 20 20" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 7.5a11.5 11.5 0 0 1 16 0M5 10.8a7.2 7.2 0 0 1 10 0M7.9 13.9a3 3 0 0 1 4.2 0M3 2.5l14 15"/></svg>`
        : /^creditcard/.test(sym)
        ? `<svg viewBox="0 0 20 20" width="100%" height="100%"><rect x="1" y="3.5" width="18" height="13" rx="2.2" fill="currentColor"/><path d="M1 7.2h18" stroke="${lock ? "#000" : dark ? "#1c1c1e" : "#fff"}" stroke-width="2.2"/></svg>`
        : /exclamationmark\.triangle/.test(sym)
        ? `<svg viewBox="0 0 20 20" width="100%" height="100%"><path d="M10 1.8 19 17.6H1z" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 7v5" stroke="${lock ? "#000" : dark ? "#1c1c1e" : "#fff"}" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="14.9" r="1.15" fill="${lock ? "#000" : dark ? "#1c1c1e" : "#fff"}"/></svg>`
        : `<div style="width:100%;height:100%;border-radius:4px;background:currentColor;opacity:.4"></div>`;
      return d;
    }
    const d = document.createElement("div");
    d.className = "wst";
    Object.assign(d.style, {
      display: "flex", flexDirection: n.dir === "v" ? "column" : "row", flex: "0 1 auto",
      alignItems: n.dir === "v" ? "flex-start" : ({ top: "flex-start", center: "center", bottom: "flex-end" })[n.align],
      gap: n.spacing ? n.spacing + "px" : "", background: cssColor(n.backgroundColor, dark) || "",
      borderRadius: n.cornerRadius ? n.cornerRadius + "px" : "", overflow: n.cornerRadius ? "hidden" : "",
      padding: n.pad ? n.pad.map(x => x + "px").join(" ") : "",
    });
    const grow = flexDirs(n), fixedW = n.size && n.size.width > 0, fixedH = n.size && n.size.height > 0;
    for (const dir of grow) {
      if (dir === "h" ? fixedW : fixedH) continue;
      if (dir === parentDir) d.style.flex = "1 1 0"; else d.style.alignSelf = "stretch";
    }
    if (fixedW) Object.assign(d.style, { width: n.size.width + "px", flexShrink: "0" });
    if (fixedH) d.style.height = n.size.height + "px";
    n.kids.forEach(k => d.append(node(k, n.dir)));
    return d;
  };
  w.kids.forEach(k => root.append(node(k, "v")));
  if (w.spacing) root.style.gap = w.spacing + "px";
  return root;
}

// After the widget is in the page: shrink text that has a minimum scale
// factor until it fits, then flag anything that spills out.
function fitWidget(root) {
  for (const t of root.querySelectorAll(".wt")) {
    const msf = Number(t.dataset.msf), base = parseFloat(t.style.fontSize);
    if (!(msf < 1)) continue;
    // Exact (fractional) widths: rounding can leave text a hair too wide.
    const range = document.createRange();
    const over = () => {
      if (t.dataset.lines !== "1") return t.scrollHeight > t.clientHeight + 0.5;
      range.selectNodeContents(t);
      return range.getBoundingClientRect().width > t.getBoundingClientRect().width + 0.01;
    };
    let s = base;
    while (over() && s > base * msf) { s = Math.max(base * msf, s - 0.5); t.style.fontSize = s + "px"; }
  }
  const spill = root.scrollHeight > root.clientHeight + 1 || root.scrollWidth > root.clientWidth + 1;
  root.classList.toggle("overflow", spill);
  root.title = spill ? "Content spills out of this widget" : "Tap to open the app";
}

let widgetRun = 0;
async function renderWidgets() {
  const run = ++widgetRun, dark = settings.scheme === "dark";
  document.body.classList.toggle("dark-w", dark);
  const home = document.createElement("div"), lock = document.createElement("div");
  home.className = "homescreen"; home.id = "homescreen";
  lock.className = "lockscreen"; lock.id = "lockscreen";
  const now = simNow();
  lock.innerHTML = `<div class="lock-row" id="lockInline"></div>
    <div class="lock-time">${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, "0")}</div>
    <div class="lock-row" id="lockRow"></div>`;
  const built = [];
  for (const spec of WIDGETS) {
    let el;
    try {
      const env = makeEnv({ widget: { family: spec.family, param: settings.param } });
      await runScript(env);
      if (!env.result) throw new Error("The script didn't call Script.setWidget.");
      el = renderWidget(env.result, spec, dark);
      if (env.result.url) el.dataset.url = env.result.url;
    } catch (e) {
      el = document.createElement("div");
      el.className = "wg wg-err";
      el.style.width = spec.w + "px"; el.style.minHeight = Math.min(spec.h, 120) + "px";
      el.textContent = `${spec.family}: ${errText(e)}`;
    }
    if (run !== widgetRun) return;   // a newer redraw started
    el.onclick = () => openFromWidget();
    built.push([spec, el]);
  }
  for (const [spec, el] of built) {
    if (spec.where === "home") {
      const slot = document.createElement("div");
      slot.className = "slot" + (spec.wide ? " wide" : "");
      slot.append(el);
      slot.insertAdjacentHTML("beforeend", `<span class="slot-label">Scriptable · ${spec.family}</span>`);
      home.append(slot);
    } else (spec.family === "accessoryInline" ? $("#lockInline", lock) : $("#lockRow", lock)).append(el);
  }
  $("#homescreen").replaceWith(home);
  $("#lockscreen").replaceWith(lock);
  const fitAll = () => { for (const [, el] of built) if (!el.classList.contains("wg-err")) fitWidget(el); };
  fitAll();
  document.fonts.ready.then(fitAll);
}

function openFromWidget() {
  if (!session) startApp();
  const p = $("#phone");
  p.classList.remove("flash"); void p.offsetWidth; p.classList.add("flash");
}

// ------------------------------------------------------------------ data
let widgetTimer = null, lastSave = "—";
function dataChanged() {
  lastSave = new Date().toLocaleTimeString();
  renderStats();
  renderBanks();
  clearTimeout(widgetTimer);
  widgetTimer = setTimeout(renderWidgets, 250);
}

function renderStats() {
  const d = readData();
  const st = $("#stats");
  if (!d) { st.textContent = "No data.json yet."; return; }
  const live = (d.envelopes || []).filter(e => !e.deleted);
  const b = d.bank || {};
  st.innerHTML = `${live.length} envelopes · ${(d.expenses || []).length} expenses · ${(d.moves || []).length} moves · ${(b.inbox || []).length} in Inbox · ${(b.items || []).length} banks<br>Last saved ${esc(lastSave)}`;
  $("#envNames").innerHTML = live.map(e => `<option value="${esc(e.name)}">`).join("");
}

function setData(d, why) {
  writeFile(DATA_PATH, JSON.stringify(d));
  log(why);
  startApp();
}

// ------------------------------------------------------------------ fake bank data
// A connected bank without going through the sign-in page: the same three
// things a real connection leaves behind (the bank on Plaid's side, its token
// in the Keychain, the app's record of it in data.json).
// Paid in person or in cash, so not on the card.
const NOT_ON_CARD = new Set(["Farmers Market", "Corner Store", "BART", "Lime"]);

function addConnectedBank(d, { name, sortedHistory = false } = {}) {
  const now = simNow(), monthStart = ymd(new Date(now.getFullYear(), now.getMonth(), 1));
  const day = n => { const t = simNow(); t.setDate(t.getDate() - n); return ymd(t); };
  d.bank = Object.assign({ items: [], inbox: [], ignored: [], rules: {}, ruleNames: {} }, d.bank || {});
  name = name || BANKS.slice(2).concat(BANKS).find(b => !d.bank.items.some(i => i.name === b)) || "Bank";
  // The sample bank also has checking and savings accounts, so the Accounts tab shows cash too (and has two to rearrange).
  // Same last four digits as the fake sign-in page gives, so connecting this
  // bank again there is caught as connecting it twice.
  const it = plaid.createItem({ name, accounts: [{ name: "Credit Card", mask: "1234", type: "credit" },
    ...(sortedHistory ? [{ name: "Checking", mask: "5678", type: "depository" },
      { name: "Savings", mask: "9012", type: "depository" }] : [])], exchanged: true });
  const acc = it.accounts[0];
  let cursor = "", lastSync = 0;

  if (sortedHistory) {
    // This month's card spending came from this card and was sorted already;
    // a few new charges are waiting for the next sync.
    for (const x of d.expenses) {
      const date = ymd(new Date(x.ts)), merchant = x.title;
      if (date < monthStart || x.env === "r" || x.cents <= 0 || NOT_ON_CARD.has(merchant)) continue;
      const tx = plaid.addTx(it.id, { merchant, cents: x.cents, date, account_id: acc.account_id }, false);
      Object.assign(x, { title: merchant, plaidId: tx.transaction_id, plaidCents: x.cents });
    }
    it.synced = it.log.length;
    cursor = String(it.synced);
    lastSync = now.getTime() - 3 * 3600e3;
    for (const [m, env] of [["Trader Joe's", "g"], ["Shell", "t"]]) { d.bank.rules[m.toLowerCase()] = env; d.bank.ruleNames[m.toLowerCase()] = m; }
    for (const [merchant, cents, ago, o = {}] of [
      ["Trader Joe's", 3862, 0],                       // remembered: sorted automatically
      ["Sweetgreen", 1645, 0, { pending: true }],
      ["Target", 2899, 1],
      ["Amazon", -1200, 1],                            // refund
      ["Netflix", 1549, 2],
      ["Payment Thank You", -50000, 3, { kind: "payment" }],   // card payment: the app skips it
    ]) plaid.addTx(it.id, { merchant, cents, date: day(ago), account_id: acc.account_id, pending: !!o.pending, kind: o.kind }, false);
  } else plaid.addSample(it);
  plaid.save();

  const kc = keychain();
  kc[KEYCHAIN_PREFIX + "client_id"] = kc[KEYCHAIN_PREFIX + "client_id"] || "mock-client-id";
  kc[KEYCHAIN_PREFIX + "secret"] = kc[KEYCHAIN_PREFIX + "secret"] || "mock-secret";
  kc[KEYCHAIN_PREFIX + "env"] = "production";
  kc[KEYCHAIN_PREFIX + "token." + it.id] = it.token;
  let ids = [];
  try { ids = JSON.parse(kc[KEYCHAIN_PREFIX + "items"] || "[]"); } catch (e) {}
  kc[KEYCHAIN_PREFIX + "items"] = JSON.stringify([...ids, it.id]);
  setKeychain(kc);

  d.bank.items.push({ item_id: it.id, name: it.name, since: monthStart, cursor,
    accounts: Object.fromEntries(it.accounts.map(a => [a.account_id, { name: a.name, mask: a.mask, type: a.type }])), lastSync, error: null });
  return it;
}

// Sample envelopes and expenses, with a card already connected.
function sampleWithBank() {
  resetBanks();
  const d = makeSample(simNow());
  addConnectedBank(d, { name: "Chase", sortedHistory: true });
  return d;
}

// Forget every fake bank: Plaid's side and the Keychain.
function resetBanks() {
  plaid.reset();
  const kc = keychain();
  for (const k of Object.keys(kc)) if (k.startsWith(KEYCHAIN_PREFIX)) delete kc[k];
  setKeychain(kc);
}

// ------------------------------------------------------------------ banks panel
function renderKeys() {
  const k = keychain(), set = k[KEYCHAIN_PREFIX + "client_id"] && k[KEYCHAIN_PREFIX + "secret"];
  $("#keysRow").innerHTML = set
    ? `<span class="lbl">Keys</span><span>In the Keychain</span><button id="keysClear" class="small">Remove</button>`
    : `<span class="lbl">Keys</span><span class="dim">Not set. Any values work in the app's settings, or</span><button id="keysSet" class="small">Put test keys in the Keychain</button>`;
  const b = $("#keysSet"), c = $("#keysClear");
  if (b) b.onclick = () => {
    setKeychain({ ...keychain(), [KEYCHAIN_PREFIX + "client_id"]: "mock-client-id", [KEYCHAIN_PREFIX + "secret"]: "mock-secret", [KEYCHAIN_PREFIX + "env"]: "production" });
    log("Test Plaid keys put in the Keychain"); startApp();
  };
  if (c) c.onclick = () => {
    const kc = keychain();
    for (const key of ["client_id", "secret", "env"]) delete kc[KEYCHAIN_PREFIX + key];
    setKeychain(kc); log("Plaid keys removed from the Keychain"); startApp();
  };
}

const openEdits = new Set();   // transaction ids being edited in the panel
function renderBanks() {
  const box = $("#banks");
  if (box.contains(document.activeElement) && document.activeElement.matches("input,select")) { pendingBankRender = true; return; }
  pendingBankRender = false;
  $("#optReject").checked = !!plaid.state.rejectKeys;
  $("#optOffline").checked = !!plaid.state.offline;
  const inApp = new Set(((readData() || {}).bank || {}).items?.map(i => i.item_id) || []);
  const items = plaid.state.items;
  if (!items.length) {
    box.innerHTML = `<p class="empty-note">No banks yet. Use Add a connected bank, or connect from the app's Inbox to go through the fake Plaid sign-in page.</p>`;
    return;
  }
  const today = ymd(simNow());
  box.innerHTML = items.map(it => {
    const txs = plaid.transactions(it.id), waiting = plaid.unsynced(it.id);
    const status = !it.exchanged ? `<span class="tag warn">sign-in not finished in the app</span>`
      : inApp.has(it.id) ? `<span class="tag ok">in the app</span>` : `<span class="tag warn">not in the app</span>`;
    return `<div class="bank" data-item="${esc(it.id)}">
      <div class="bank-head"><b>${esc(it.name)}</b>${status}
        ${waiting ? `<span class="tag">${waiting} change${waiting > 1 ? "s" : ""} waiting for a sync</span>` : ""}
        <span class="grow"></span><button class="small danger" data-a="delete" title="As if the bank disappeared from Plaid">Remove from Plaid</button></div>
      <div class="dim">${it.accounts.map(a => `${esc(a.name)} ••${esc(a.mask)}`).join(" · ")}</div>
      <div class="row"><span class="lbl">Connection</span><select data-a="error">${Object.entries(ERRORS).map(([k, v]) =>
        `<option value="${k}" ${it.error === k ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></div>
      <div class="addtx">
        <input data-f="merchant" list="merchantNames" placeholder="Merchant">
        <input data-f="amount" type="number" step="0.01" min="0" placeholder="Amount">
        <input data-f="date" type="date" value="${today}">
        <div class="full">
          <select data-f="kind"><option value="charge">Charge</option><option value="refund">Refund</option><option value="payment">Card payment</option></select>
          ${it.accounts.length > 1 ? `<select data-f="account">${it.accounts.map(a => `<option value="${esc(a.account_id)}">${esc(a.name)}</option>`).join("")}</select>` : ""}
          <label><input type="checkbox" data-f="pending"> Pending</label>
          <span class="grow"></span>
          <button class="primary" data-a="add">Add</button><button data-a="random">Add random</button>
        </div>
      </div>
      ${txs.length ? `<table class="txs">${txs.map(t => {
        const cents = Math.round(t.amount * 100), editing = openEdits.has(t.transaction_id);
        const acct = it.accounts.length > 1 ? ` · ${esc((it.accounts.find(a => a.account_id === t.account_id) || {}).name || "")}` : "";
        return `<tr data-tx="${esc(t.transaction_id)}">
          <td>${esc(t.merchant_name)} ${t.pending ? `<span class="tag">pending</span>` : ""}${t.seen ? "" : ` <span class="tag">new</span>`}
            <div class="muted">${esc(t.date)}${acct}${t.personal_finance_category.primary === "LOAN_PAYMENTS" ? " · card payment" : ""}</div></td>
          <td class="amt">${editing ? `<input type="number" step="0.01" data-f="edit" value="${(cents / 100).toFixed(2)}">` : (cents < 0 ? "+" + money(-cents).slice(1) : money(cents))}</td>
          <td class="act">${editing ? `<button class="small primary" data-a="saveedit">Save</button>`
            : `${t.pending ? `<button class="small" data-a="post" title="The charge posts: Plaid replaces the pending one">Post</button>` : ""}<button class="small" data-a="edit">Edit</button>`}
            <button class="small danger" data-a="remove" title="Plaid removes it (e.g. a cancelled charge)">✕</button></td></tr>`;
      }).join("")}</table>` : `<p class="empty-note">No transactions.</p>`}
    </div>`;
  }).join("");
}
let pendingBankRender = false;

function bindBanks() {
  const box = $("#banks");
  box.addEventListener("focusout", () => setTimeout(() => { if (pendingBankRender && !box.contains(document.activeElement)) renderBanks(); }, 0));
  box.addEventListener("change", e => {
    const bank = e.target.closest("[data-item]"); if (!bank) return;
    if (e.target.dataset.a === "error") { plaid.setError(bank.dataset.item, e.target.value); log(`${plaid.item(bank.dataset.item).name}: ${ERRORS[e.target.value]}`); }
  });
  box.addEventListener("keydown", e => {
    if (e.key !== "Enter") return;
    const bank = e.target.closest("[data-item]"); if (!bank) return;
    const btn = e.target.dataset.f === "edit" ? $('[data-a="saveedit"]', e.target.closest("tr")) : $('[data-a="add"]', bank);
    if (btn) { e.preventDefault(); btn.click(); }
  });
  box.addEventListener("click", e => {
    const a = e.target.dataset.a, bank = e.target.closest("[data-item]");
    if (!a || !bank || e.target.tagName !== "BUTTON") return;
    const id = bank.dataset.item, it = plaid.item(id), tx = e.target.closest("[data-tx]")?.dataset.tx;
    const f = name => $(`[data-f="${name}"]`, bank);
    document.activeElement?.blur();
    if (a === "add") {
      const merchant = f("merchant").value.trim(), amount = parseFloat(f("amount").value);
      if (!merchant || !(amount > 0)) { (merchant ? f("amount") : f("merchant")).focus(); return; }
      const kind = f("kind").value, cents = Math.round(amount * 100) * (kind === "charge" ? 1 : -1);
      const account_id = f("account") ? f("account").value : (it.accounts.find(x => x.type === "credit") || it.accounts[0]).account_id;
      plaid.addTx(id, { merchant, cents, date: f("date").value || ymd(simNow()), account_id, pending: f("pending").checked, kind });
      log(`${it.name}: added ${merchant} ${money(cents)}`);
    } else if (a === "random") {
      const t = plaid.randomTx(id);
      log(`${it.name}: added ${t.merchant_name} ${money(Math.round(t.amount * 100))}${t.pending ? " (pending)" : ""}`);
    } else if (a === "delete") {
      plaid.deleteItem(id); log(`${it.name} removed from Plaid`);
    } else if (a === "post") {
      plaid.postTx(id, tx); log(`${it.name}: pending charge posted`);
    } else if (a === "edit") {
      openEdits.add(tx); renderBanks(); $(`[data-tx="${tx}"] [data-f="edit"]`, box)?.select();
    } else if (a === "saveedit") {
      const v = parseFloat($(`[data-tx="${tx}"] [data-f="edit"]`, box).value);
      openEdits.delete(tx);
      if (Number.isFinite(v)) { plaid.editTx(id, tx, { cents: Math.round(v * 100) }); log(`${it.name}: amount changed to ${money(Math.round(v * 100))}`); }
      else renderBanks();
    } else if (a === "remove") {
      plaid.removeTx(id, tx); log(`${it.name}: transaction removed`);
    }
  });
}

// ------------------------------------------------------------------ controls
function applyPhoneOptions() {
  document.body.classList.toggle("dark", settings.scheme === "dark");
  document.body.classList.toggle("no-buttons", !settings.buttons);
  document.body.classList.toggle("show-guides", settings.guides);
  const W = 399, H = 836;
  const k = settings.scale === "auto" ? Math.min(1, Math.max(0.5, (innerHeight - 90) / H)) : Number(settings.scale);
  $("#phone").style.transform = `scale(${k})`;
  Object.assign($("#phoneWrap").style, { width: W * k + "px", height: H * k + "px" });
}

function tick() {
  const n = simNow(), hm = `${n.getHours() % 12 || 12}:${String(n.getMinutes()).padStart(2, "0")}`;
  $("#sbTime").textContent = hm;
  $("#clockLabel").textContent = settings.clock === "fixed" && settings.date
    ? `· pretending it's ${n.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric", year: "numeric" })}` : "";
}

function bindControls() {
  $("#restart").onclick = () => startApp();
  $("#closeApp").onclick = $("#scClose").onclick = () => stopApp(true);
  $("#runBtn").onclick = () => startApp();
  $("#bannerClose").onclick = () => { $("#banner").hidden = true; };
  $("#logClear").onclick = () => { $("#log").innerHTML = ""; };

  for (const r of document.querySelectorAll('[name="scheme"]')) {
    r.checked = r.value === settings.scheme;
    r.onchange = () => { settings.scheme = r.value; saveSettings(); applyPhoneOptions(); if (session) startApp(); renderWidgets(); };
  }
  const fixed = $("#fixedDate");
  fixed.value = settings.date || ymd(new Date());
  const applyClock = () => { saveSettings(); tick(); if (session) startApp(); renderWidgets(); };
  for (const r of document.querySelectorAll('[name="clock"]')) {
    r.checked = r.value === settings.clock;
    r.onchange = () => { settings.clock = r.value; settings.date = fixed.value; applyClock(); };
  }
  fixed.onchange = () => {
    settings.date = fixed.value; settings.clock = "fixed";
    document.querySelector('[name="clock"][value="fixed"]').checked = true;
    applyClock();
  };

  $("#optButtons").checked = settings.buttons;
  $("#optButtons").onchange = e => { settings.buttons = e.target.checked; saveSettings(); applyPhoneOptions(); };
  $("#optGuides").checked = settings.guides;
  $("#optGuides").onchange = e => { settings.guides = e.target.checked; saveSettings(); applyPhoneOptions(); };
  $("#optScale").value = settings.scale;
  $("#optScale").onchange = e => { settings.scale = e.target.value; saveSettings(); applyPhoneOptions(); };
  addEventListener("resize", applyPhoneOptions);

  $("#wParam").value = settings.param;
  $("#wParam").oninput = e => { settings.param = e.target.value; saveSettings(); clearTimeout(widgetTimer); widgetTimer = setTimeout(renderWidgets, 300); };

  $("#dataSample").onclick = () => setData(sampleWithBank(), "Loaded sample data with a connected Chase card");
  $("#dataEmpty").onclick = () => { resetBanks(); setData(makeEmpty(), "Started with empty data"); };
  $("#bankAdd").onclick = () => {
    const d = readData() || makeEmpty();
    const it = addConnectedBank(d);
    setData(d, `Connected ${it.name} with a month of charges`);
  };
  $("#dataDownload").onclick = () => {
    const raw = files()[DATA_PATH];
    if (!raw) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(JSON.parse(raw), null, 2)], { type: "application/json" }));
    a.download = "data.json"; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $("#dataUpload").onchange = async e => {
    const file = e.target.files[0]; e.target.value = "";
    if (!file) return;
    try { setData(JSON.parse(await file.text()), `Opened ${file.name}`); }
    catch (err) { showError(`${file.name} isn't valid JSON: ${err.message}`); }
  };

  $("#optReject").onchange = e => { plaid.state.rejectKeys = e.target.checked; plaid.save(); };
  $("#optOffline").onchange = e => { plaid.state.offline = e.target.checked; plaid.save(); };
  $("#plaidReset").onclick = () => {
    resetBanks();
    const d = readData();
    if (d) { d.bank = { items: [], inbox: [], ignored: [], rules: {}, ruleNames: {} }; d.expenses = (d.expenses || []).map(x => { const { plaidId, plaidCents, ...rest } = x; return rest; }); writeFile(DATA_PATH, JSON.stringify(d)); }
    log("Reset fake Plaid, Plaid keys and the app's bank data");
    startApp();
  };
  $("#merchantNames").innerHTML = MERCHANTS.map(m => `<option value="${esc(m[0])}">`).join("");
}

// Reload when files change (see server.js).
function liveReload() {
  const es = new EventSource("/events");
  es.onopen = () => { $("#live").classList.add("on"); $("#live").title = "Connected: reloads when files in src/ change"; };
  es.onerror = () => { $("#live").classList.remove("on"); $("#live").title = "Not connected to the mock server (npm run mock)"; };
  es.onmessage = async e => {
    if (e.data === "mock") return location.reload();
    if (e.data === "script") {
      try { await loadScript(true); }
      catch (err) { showError("Couldn't load the script: " + err.message); return; }
      $("#banner").hidden = true;
      log("src/ changed, restarted");
      if (session || settings.running) startApp();
      renderWidgets();
    }
  };
}

// ------------------------------------------------------------------ start
bindControls();
bindBanks();
applyPhoneOptions();
if (!readData()) writeFile(DATA_PATH, JSON.stringify(sampleWithBank()));
renderStats();
renderKeys();
renderBanks();
tick(); setInterval(tick, 5000);
liveReload();
if (settings.running) startApp(); else stopApp(true);
renderWidgets();
window.__sim = { settings, plaid, startApp, stopApp, readData, renderWidgets, get session() { return session; } };
