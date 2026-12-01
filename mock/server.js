// Dev server for the interactive mock.
//
//   npm run mock            → http://localhost:4173
//   PORT=5000 npm run mock
//
// Serves the mock page (mock/*) and the real app script (src/ put together,
// as for dist/ but with comments), and tells open pages to reload when either
// changes. Listens on this computer only.

const http = require("http");
const vm = require("vm");
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const MOCK_DIR = __dirname;
const { assemble, whereIs, SRC_DIR } = require("../scripts/build");
const PORT = process.env.PORT ? Number(process.env.PORT) : 4173;   // 0 = any free port

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };
const clients = new Set();

function send(res, status, body, type = "text/plain") {
  res.writeHead(status, { "Content-Type": type + "; charset=utf-8", "Cache-Control": "no-store" });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  const p = decodeURIComponent(url.pathname);

  if (p === "/events") {
    res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-store", Connection: "keep-alive" });
    res.write("retry: 1000\n\n");
    clients.add(res);
    req.on("close", () => clients.delete(res));
    return;
  }
  // Where a syntax error is, for the mock's error message.
  if (p === "/check") {
    let error = null;
    try {
      const { code, lines } = assemble();
      try { new vm.Script(`(async function () {\n${code}\n})`, { filename: "app", lineOffset: -1 }); }
      catch (e) { error = String(e.stack).split("\n").slice(0, 4).join("\n").replace(/^app:(\d+)/, (m, n) => whereIs(lines, Number(n))); }
    } catch (e) { error = e.message; }
    return send(res, 200, JSON.stringify({ error }), TYPES[".json"]);
  }
  // The script, and where each of its lines is in src/ ("app/bank.js:12"),
  // for error messages.
  if (p === "/app.js" || p === "/app-lines.json") {
    let a;
    try { a = assemble(); } catch (e) { return send(res, 500, e.message); }
    return p === "/app.js" ? send(res, 200, a.code, TYPES[".js"])
      : send(res, 200, JSON.stringify(a.lines.map(l => `${l.file}:${l.line}`)), TYPES[".json"]);
  }

  // Files directly inside mock/ only.
  const name = p === "/" ? "index.html" : p.replace(/^\/mock\//, "");
  if (name.includes("/") || name.includes("\\") || name.startsWith(".") || name === "server.js") return send(res, 404, "Not found");
  const file = path.join(MOCK_DIR, name);
  fs.readFile(file, (e, buf) => {
    if (e) return send(res, 404, "Not found");
    res.writeHead(200, { "Content-Type": (TYPES[path.extname(file)] || "application/octet-stream") + "; charset=utf-8", "Cache-Control": "no-store" });
    res.end(buf);
  });
});

// Tell pages what changed: "script" (restart the app, keep the page) or
// "mock" (reload the whole mock page). Editors often write a file in several
// steps, so changes are gathered for a moment first.
let pending = null, timer = null;
function changed(kind) {
  pending = pending === "mock" ? "mock" : kind;
  clearTimeout(timer);
  timer = setTimeout(() => {
    for (const c of clients) c.write(`data: ${pending}\n\n`);
    console.log(new Date().toLocaleTimeString(), pending === "script" ? "app script changed, restarting app" : "mock changed, reloading page");
    pending = null;
  }, 150);
}
fs.watch(SRC_DIR, { recursive: true }, (ev, f) => { if (f && !path.basename(f).startsWith(".")) changed("script"); });
fs.watch(MOCK_DIR, (ev, f) => { if (f && f !== "server.js" && !f.startsWith(".")) changed("mock"); });
setInterval(() => { for (const c of clients) c.write(": ping\n\n"); }, 25000);

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Envelope Budget mock: http://localhost:${server.address().port}`);
  console.log("Edits to files in src/ restart the app in the page. Ctrl+C to stop.");
});
