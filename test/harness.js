// Runs the real Scriptable script outside of iOS.
//
// Scriptable's APIs (FileManager, WebView, Keychain, Request, Safari, …) are
// replaced with stand-ins, and the app's web page runs in headless Chromium
// via Playwright. Messages between the page and the script go through the
// same evaluateJavaScript bridge the app uses on the phone, so saves and
// Plaid calls are exercised for real.

const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");
const { FIXED_NOW } = require("./fixtures");
const { createFakePlaid } = require("./fakePlaid");

const { bundle, SCRIPT_ENTRY, TEST_KEYS } = require("../scripts/build");
const { signRelease } = require("../src/shared/verify.js");

// The app as the tests run it: bundled fresh from src/ (with comments), or a
// built copy such as dist/Envelope Budget.js.
const SCRIPT_PATH = SCRIPT_ENTRY;
const DIST_PATH = path.join(__dirname, "..", "dist", "Envelope Budget.js");   // the same without comments
let fresh = null;
const readScript = script => script === SCRIPT_PATH ? (fresh = fresh || bundle().code) : fs.readFileSync(script, "utf8");
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Screen sizes in points: iPhone 13 mini (the user's phone) and a standard one.
const SCREENS = { mini: { width: 375, height: 812 }, standard: { width: 390, height: 844 } };

function launchBrowser() {
  // Set CHROME_PATH to use an installed Chrome instead of Playwright's Chromium.
  return chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
}

// Install Scriptable stand-ins as globals. Returns the shared state they use.
// `release` is what Software Update downloads from GitHub: { status, code,
// sig }, or null for no internet. `sig` is the .sig file's text (see
// signed()); without one the .sig download is a 404.
const SCRIPT_FILE = "/docs/Envelope Budget.js";
function installScriptable({ data, screen = SCREENS.mini, widget = null, plaid = createFakePlaid(), keychain = {}, release = null, deadAtStart = false }) {
  const ctx = {
    saved: null,            // last data.json written by the script
    keychain: { ...keychain }, // Keychain contents
    html: null,             // page HTML handed to WebView.loadHTML
    page: null,             // Playwright page the WebView forwards to
    widget: null,           // widget passed to Script.setWidget
    safariOpened: 0,
    shared: [],             // what was handed to the share sheet
    copied: [],             // what was copied to the clipboard
    files: { [SCRIPT_FILE]: "// the script as installed" },   // other files written (and this script's own)
    plaid,
    release,
    dead: deadAtStart,      // the page was shut down as it opened (black screen)
  };
  const raw = JSON.stringify(data);
  globalThis.FileManager = {
    iCloud() {
      return {
        documentsDirectory: () => "/docs",
        joinPath: (a, b) => a + "/" + b,
        fileExists: p => p.endsWith("data.json") || p.endsWith("EnvelopeBudget") || p in ctx.files,
        createDirectory() {},
        isFileStoredIniCloud: () => false,
        downloadFileFromiCloud: async () => {},
        readString: p => p in ctx.files ? ctx.files[p] : raw,
        writeString(p, s) { if (p.endsWith("/data.json")) ctx.saved = JSON.parse(s); else ctx.files[p] = s; },
        write(p, data) { ctx.files[p] = data.toRawString(); },
      };
    },
    local() { return this.iCloud(); },
  };
  globalThis.Keychain = {
    contains: k => k in ctx.keychain,
    get: k => { if (!(k in ctx.keychain)) throw new Error("No such key"); return ctx.keychain[k]; },
    set: (k, v) => { ctx.keychain[k] = v; },
    remove: k => { delete ctx.keychain[k]; },
  };
  globalThis.Request = class {
    constructor(url) { this.url = url; }
    async loadJSON() { return plaid.handle(this.url, JSON.parse(this.body)); }
    async loadString() { return (await this.load()).toRawString(); }
    async load() {
      if (!this.url.startsWith("https://github.com/")) throw new Error("unexpected request " + this.url);
      if (!ctx.release) throw new Error("The Internet connection appears to be offline.");
      ctx.requested = (ctx.requested || []).concat(this.url);
      if (this.url.endsWith(".sig")) {
        const has = typeof ctx.release.sig === "string";
        this.response = { statusCode: has ? 200 : 404 };
        return textData(has ? ctx.release.sig : "Not Found");
      }
      this.response = { statusCode: ctx.release.status || 200 };
      return textData(ctx.release.code);
    }
  };
  globalThis.Safari = { openInApp: async () => { ctx.safariOpened++; } };
  globalThis.ShareSheet = { present: async items => { ctx.shared.push(items); return { completed: true }; } };
  globalThis.Pasteboard = { copy: text => { ctx.copied.push(text); }, paste: () => ctx.copied[ctx.copied.length - 1] || "" };
  // Short waits are sped up; long ones (the "is the page still there?" checks) run in real time.
  globalThis.Timer = { schedule: (ms, repeat, fn) => setTimeout(fn, ms >= 1000 ? ms : Math.min(ms, 20)) };
  globalThis.URLScheme = { forRunningScript: () => "scriptable:///run/Envelope%20Budget" };
  globalThis.Device = { screenSize: () => ({ width: screen.width, height: screen.height }) };
  globalThis.config = { runsInWidget: !!widget, widgetFamily: widget ? widget.family : null };
  globalThis.args = { widgetParameter: widget ? widget.parameter || null : null };
  globalThis.Script = { name: () => "Envelope Budget", complete() {}, setWidget(w) { ctx.widget = w; } };
  installWidgetMocks();
  globalThis.WebView = class {
    async loadHTML(h) {
      ctx.html = h;
      if (ctx.page && !ctx.closed) {   // drawn again (after the page died): show the new page
        ctx.reloads = (ctx.reloads || 0) + 1;
        ctx.dead = false;
        await ctx.page.setContent(h);
      }
    }
    present() { return new Promise(() => {}); }   // stays open for the whole test
    async evaluateJavaScript(js, useCallback) {
      while (!ctx.page && !ctx.closed) await sleep(10);
      if (ctx.closed) throw new Error("web view closed");   // ends the script's message loop
      if (ctx.dead) return new Promise(() => {});           // iOS shut the page down: no answer, ever
      if (useCallback) {
        // The script waits for the page's next message, like on the phone.
        return ctx.page.evaluate(() => new Promise(r => { window.completion = r; __wait(); }));
      }
      return ctx.page.evaluate(js);
    }
  };
  return ctx;
}

// Scriptable's Data, for text: what Request.load() gives and FileManager.write() takes.
// toRawString() guesses the encoding like Scriptable on iOS 27: text with
// no byte above 127 is read as UTF-7, where "+…-" is base64 for UTF-16
// (the phone read 2.16.1's .sig like that and said "Not signed").
function textData(text) {
  const buf = Buffer.from(text, "utf8");
  const ascii = buf.every(b => b < 128);
  return { toRawString: () => ascii ? fromUtf7(text) : text, toBase64String: () => buf.toString("base64"), getBytes: () => [...buf] };
}
function fromUtf7(s) {
  return s.replace(/\+([A-Za-z0-9+/]*)-?/g, (m, b64) => {
    if (!b64) return m.endsWith("-") ? "+" : m;
    const bytes = Buffer.from(b64, "base64"), units = [];
    for (let i = 0; i + 1 < bytes.length; i += 2) units.push((bytes[i] << 8) | bytes[i + 1]);
    return String.fromCharCode(...units);
  });
}

// A release signed with the test keys (test/keys/), which the bundled app
// accepts: { code, sig }. Signing takes a moment (SLH-DSA), so it's cached.
const TEST_SECRET = JSON.parse(fs.readFileSync(TEST_KEYS, "utf8")).secret;
const sigCache = new Map();
function signed(code, secret = TEST_SECRET) {
  const k = code + "\0" + secret.ed25519 + secret.slhdsa;
  if (!sigCache.has(k)) sigCache.set(k, signRelease(new Uint8Array(Buffer.from(code, "utf8")), secret));
  return { code, sig: sigCache.get(k) };
}

// Minimal ListWidget / WidgetStack / Color stand-ins that record the layout
// tree, so tests can inspect or render it.
function installWidgetMocks() {
  const mk = n => {
    n.kids = []; n.dir = n.dir || "h";
    n.addStack = () => { const s = { k: "stack" }; mk(s); n.kids.push(s); return s; };
    n.addText = t => { const x = { k: "text", t, font: { size: 12 }, centerAlignText() {} }; n.kids.push(x); return x; };
    n.addSpacer = l => n.kids.push({ k: "spacer", l });
    n.addImage = img => { const x = { k: "image", img, imageSize: null }; n.kids.push(x); return x; };
    n.layoutVertically = () => { n.dir = "v"; };
    n.layoutHorizontally = () => { n.dir = "h"; };
    n.centerAlignContent = () => { n.center = true; };
    n.setPadding = (...p) => { n.pad = p; };
    return n;
  };
  globalThis.ListWidget = class { constructor() { this.k = "widget"; this.dir = "v"; mk(this); } };
  globalThis.Color = class {
    constructor(hex, alpha = 1) { this.hex = hex; this.alpha = alpha; }
    static dynamic(light) { return light; }
    static white() { return new Color("#FFFFFF"); }
  };
  globalThis.SFSymbol = { named: name => ({ image: { symbol: name }, applyFont() {} }) };
  globalThis.Size = class { constructor(w, h) { this.width = w; this.height = h; } };
  globalThis.Font = {
    systemFont: s => ({ size: s, weight: 400 }),
    semiboldSystemFont: s => ({ size: s, weight: 600 }),
    boldRoundedSystemFont: s => ({ size: s, weight: 700 }),
  };
}

// Start the app (not the widget) and open its page in Chromium.
// Returns { page, ctx, errors, toasts, close }.
async function openApp(browser, { data, screen = SCREENS.mini, colorScheme = "light", plaid, keychain, release, deadAtStart, script = SCRIPT_PATH } = {}) {
  const ctx = installScriptable({ data, screen, plaid, keychain, release, deadAtStart });
  new AsyncFunction(readScript(script))().catch(e => ctx.scriptError = e);
  while (!ctx.html) await sleep(5);

  const page = await browser.newPage({ viewport: screen, deviceScaleFactor: 2, hasTouch: true, colorScheme });
  // Start the page's clock at the fixed "today"; time then runs normally.
  await page.clock.install({ time: FIXED_NOW });
  const errors = [], toasts = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.exposeFunction("__toast", m => toasts.push(m));
  await page.setContent(ctx.html);
  await page.evaluate(() => {
    new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
      if (n.classList && n.classList.contains("toast")) __toast(n.textContent);
    }))).observe(document.body, { childList: true });
  });
  ctx.page = page;          // starts the bridge
  await sleep(150);         // let startup messages (snapshot save, Plaid status) flow
  return {
    page, ctx, errors, toasts,
    lastToast: () => toasts[toasts.length - 1],
    // Wait for pending saves to reach the script, then return saved data.
    saved: async () => { await sleep(150); return ctx.saved; },
    sheet: () => page.locator(".layer").last(),
    // Settings → Accounts (a tab before 2.15), on the sub-tab given.
    openAccounts: async (view = "accounts") => {
      if (!await page.locator(".layer:not(.closing) #acctBody").count()) {
        if (!await page.locator(".layer:not(.closing) #accts").count()) { await page.click('[data-act="settings"]'); await sleep(450); }
        await page.locator(".layer:not(.closing) #accts").click(); await sleep(450);
      }
      await page.locator(`.layer:not(.closing) [data-act="acctview"][data-id="${view}"]`).click(); await sleep(200);
    },
    // The open Accounts sheet.
    accounts: () => page.locator(".layer:not(.closing):has(#acctBody) .sheet"),
    close: () => { ctx.closed = true; return page.close(); },
  };
}

// Run the script as a widget and return the recorded layout tree.
// Date is frozen to FIXED_NOW while the widget is built.
async function buildWidget({ data, family, parameter, screen = SCREENS.mini, script = SCRIPT_PATH }) {
  const ctx = installScriptable({ data, screen, widget: { family, parameter } });
  const RealDate = Date;
  class FixedDate extends RealDate {
    constructor(...a) { if (a.length) super(...a); else super(FIXED_NOW); }
    static now() { return FIXED_NOW; }
  }
  globalThis.Date = FixedDate;
  try {
    await new AsyncFunction(readScript(script))();
  } finally {
    globalThis.Date = RealDate;
  }
  if (!ctx.widget) throw new Error("Script did not call Script.setWidget");
  return ctx.widget;
}

// Rough HTML rendering of a widget tree (stacks → flexbox), for overflow
// checks and previews. iOS will differ in details.
const WIDGET_SIZES = {
  375: { small: [155, 155], medium: [329, 155], large: [329, 345] },
  390: { small: [158, 158], medium: [338, 158], large: [338, 354] },
};
function widgetToHTML(w, family, screenWidth = 375) {
  const color = c => (c && c.hex ? c.hex : "#000");
  const node = n => {
    if (n.k === "text") {
      return `<span style="font-size:${n.font.size}px;font-weight:${n.font.weight || 400};color:${color(n.textColor)};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:none;max-width:100%">${n.t}</span>`;
    }
    if (n.k === "image") { const z = n.imageSize || { width: 20, height: 20 }; return `<div class="image" data-symbol="${n.img.symbol}" style="flex:none;width:${z.width}px;height:${z.height}px;background:${color(n.tintColor)}"></div>`; }
    // A spacer's length is along its stack (like the mock's renderer), not a square.
    if (n.k === "spacer") return n.l == null ? `<div style="flex:1 1 0"></div>` : `<div style="flex:0 0 ${n.l}px;min-width:0;min-height:0"></div>`;
    const st = ["display:flex", `flex-direction:${n.dir === "v" ? "column" : "row"}`,
      `align-items:${n.dir === "v" ? "flex-start" : "center"}`];
    if (n.size) {
      if (n.size.width > 0) st.push(`width:${n.size.width}px;flex:none`);
      if (n.size.height > 0) st.push(`height:${n.size.height}px`);
    } else if (n.k === "stack") st.push("min-width:0;align-self:stretch");
    if (n.backgroundColor) st.push(`background:${color(n.backgroundColor)}`);
    if (n.cornerRadius) st.push(`border-radius:${n.cornerRadius}px`);
    if (n.spacing) st.push(`gap:${n.spacing}px`);
    if (n.pad) st.push(`padding:${n.pad[0]}px ${n.pad[1]}px ${n.pad[2]}px ${n.pad[3]}px`);
    if (n.k === "widget") {
      const [ww, hh] = WIDGET_SIZES[screenWidth][family];
      st.push(`width:${ww}px;height:${hh}px;box-sizing:border-box;border-radius:22px;background:${color(n.backgroundColor)};font-family:-apple-system,system-ui,sans-serif`);
    }
    return `<div class="${n.k}" style="${st.join(";")}">${n.kids.map(node).join("")}</div>`;
  };
  return node(w);
}

module.exports = { SCRIPT_FILE, SCRIPT_PATH, DIST_PATH, readScript, SCREENS, launchBrowser, openApp, buildWidget, widgetToHTML, sleep, signed, textData };
