// The interactive mock: npm run mock → http://localhost:4173
// (PORT=5000 npm run mock for another port).
//
// The mock itself is shared with the other Scriptable apps and lives next
// to this project, in ../scriptable-mock; mock/plugin.js says what's
// particular to Envelope Budget (the fake Plaid, its panel and sign-in page).
const path = require("path");
const fs = require("fs");

const SHARED = path.join(__dirname, "..", "..", "scriptable-mock", "server.js");
if (!fs.existsSync(SHARED)) {
  console.error("The mock needs the shared scriptable-mock folder next to this project:\n  " + path.dirname(SHARED));
  process.exit(1);
}
// /sign-release: signs the mock's pretend GitHub release (POSTed by
// plugin.js) with the test keys, which the bundle the mock runs accepts
// (see src/shared/verify.js). The real keys are never used here.
const { signRelease } = require("../src/shared/verify.js");
const TEST_SECRET = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "test", "keys", "release-keys.json"), "utf8")).secret;
function signRoute(req, res) {
  if (req.method !== "POST") { res.writeHead(405); return res.end(); }
  const chunks = [];
  req.on("data", c => chunks.push(c));
  req.on("end", () => {
    try {
      const sig = signRelease(new Uint8Array(Buffer.concat(chunks)), TEST_SECRET);
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
      res.end(sig);
    } catch (e) { res.writeHead(500); res.end(String(e.message)); }
  });
}

require(SHARED).start({ appRoot: path.join(__dirname, ".."), routes: { "/sign-release": signRoute } });
