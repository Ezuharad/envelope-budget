// Envelope Budget for Scriptable (web UI + widget + Plaid)
//
// Copy dist/Envelope Budget.js into Scriptable. It's built from the files in
// src/ (npm run build), starting here (the Scriptable side) and at
// src/page/main.js (the app inside the web view).
//
// Settings (gear on the title line of every tab; a red dot: a bank needs
// you to sign in again)
//   • Accounts (a tab before 2.15; syncs when opened, if it's been a while):
//     – Accounts: what's left after cards (cash minus what you owe), then
//       each bank account and card with its balance. Tap one to rename it,
//       hide it, leave it out of the totals or stop importing its charges.
//       Balances update a few times a day.
//     – Banks: each bank with its accounts. Tap a bank to add accounts,
//       reconnect, or disconnect.
//   • Merchants: charges from these skip the Inbox and go straight into
//     their envelope (or the Trash). Search, tap to change, swipe left to
//     delete, or add one before its first charge arrives.
//     Subscriptions (second sub-tab): card charges that repeat, what they
//     come to each month and when each is next due. Swipe left if one
//     isn't; Add Subscription picks a charge from the Ledger.
//   • Envelopes and widgets show: Money Left (bars full on the 1st,
//     shrinking) or Money Spent (bars and amounts). Show Cents.
//   • Credit cards turn orange at: a share of the limit (or Off).
//   • Plaid Keys: your Production client ID + secret.
//   • Request With: a username for Venmo, Cash App or PayPal, one in use.
//   • The version is at the bottom.
//
// Envelopes tab
//   • Tap New Envelope under the list to add one.
//   • Tap an envelope to log an expense (or refund) with a title and note.
//   • Hold an envelope until the list jiggles, then drag to reorder.
//     In jiggle mode tap ⊖ to delete, tap a card to rename / change budget
//     / pick a color,
//     tap Done (or empty space) to finish.
//   • Balances only count this month's expenses, so envelopes reset on the 1st.
// History tab
//   • Browse months. The Line chart covers every envelope: the line is
//     what's left overall, and the colored bands above it show which
//     envelopes the money went to. Drag a finger across it to scrub.
//   • Switch the chart card to Calendar to see each day's spending by
//     envelope (bigger dot = more spent; a ring = a refund); tap a day for
//     its breakdown.
//   • Breakdown shows the month's merchants as areas sized by spending,
//     coloured by envelope. Untitled expenses and merchants too small to
//     label go into each envelope's Misc. Tap an area for its expenses.
//   • The envelope list under the chart filters it: tap one to show only
//     that envelope, tap more to add them, tap a picked one to drop it.
//   • While you drag across the Line chart (or tap a day or area) the readout
//     under the chart shows it.
//   • Tap an envelope for its own chart and expenses. Tap an expense to edit
//     it (amount, title, note, date, envelope); swipe left to delete.
// Ledger tab (the red count is charges waiting in the Inbox)
//   • Inbox: charges imported through Plaid (Settings → Plaid Keys, then
//     connect your card). New ones arrive each time the app opens, or pull
//     down to sync. Tap one to put it in an envelope or the Trash; "Always do
//     this" makes it the rule for that merchant. Swipe left to delete one.
//   • Archive: every expense and move, newest first, by month. Tap to edit,
//     swipe left to delete, swipe right for a refund (filled in, to approve)
//     or, very far right, a payment request with the app from Settings
//     (Inbox charges get the request too). Under each title: the date, and icons for
//     imported (card) and added by hand (pencil); pending ones are in
//     italics.
//   • Trash (the can): anything deleted, kept 30 days. Swipe left to restore;
//     tap for more, including Delete Permanently.
//   • Search looks through all three; closer and newer matches come first.
//   • Keys and bank tokens are stored in the Keychain, not in data.json.
//
// Widget
//   • Add a Scriptable widget to your Home Screen (or Lock Screen), long-press
//     it → Edit Widget → Script: pick this script. Tap it to open the app.
//   • Parameter: an envelope's name to show only that envelope.
//   • Shows the days left in the month, a red count of charges waiting in
//     the Inbox, a broken Wi-Fi symbol when a bank needs you to sign in
//     again, and a card when a credit card is near its limit.
//
// Data: iCloud Drive/Scriptable/EnvelopeBudget/data.json (v1/v2 files load fine;
// envelopes gain a "color", expenses gain a "title").
// A copy of the previous file is kept as data-backup.json on every launch.

import { buildHTML } from "./page.js";
import { PLAID } from "./plaid.js";
import { PATH, fm, loadData } from "./storage.js";
import { UPDATE } from "./update.js";
import { buildWidget } from "./widget.js";

// To preview the widget from inside the app, set this to "small", "medium",
// "large", "accessoryInline", "accessoryCircular" or "accessoryRectangular".
const WIDGET_PREVIEW = null;

if (config.runsInWidget || WIDGET_PREVIEW) {
  const data = await loadData(false);
  const family = config.widgetFamily || WIDGET_PREVIEW;
  const widget = buildWidget(data, family, args.widgetParameter);
  if (config.runsInWidget) Script.setWidget(widget);
  else await widget["present" + family[0].toUpperCase() + family.slice(1)]();
  Script.complete();
} else {
  const wv = new WebView();
  await wv.loadHTML(buildHTML(await loadData()));
  let open = true;
  const closed = wv.present(true).then(() => { open = false; });
  const pause = ms => new Promise(r => Timer.schedule(ms, false, () => r(null)));

  // One quick question to the page (asking without waiting for an answer
  // (false) is safe at any time). GONE if it doesn't answer within `ms`: iOS
  // shut its page down.
  const GONE = {}, SLOW = {};
  async function probe(js, ms) {
    try { return await Promise.race([wv.evaluateJavaScript(js, false), pause(ms).then(() => GONE)]); }
    catch (e) { return GONE; }
  }

  // Wait until the page is on screen: talking to it while it was still
  // appearing left the screen black. False if the page is gone instead (it
  // can be shut down even before it's shown, e.g. when opened from the
  // widget), so it's drawn again at once rather than after a long wait.
  async function untilPainted() {
    await pause(300);
    for (let i = 0; i < 150 && open; i++) {   // up to ~15 s, then go on anyway
      const painted = await probe("window.__painted === true", 2000);
      if (painted === true) return true;
      if (painted === GONE) return false;
      await pause(100);
    }
    return true;
  }

  // iOS sometimes shuts down the page (while Gudget sits in the background,
  // or as it opens), leaving a black screen. Draw it again from the saved data.
  async function redraw() {
    try { await Promise.race([wv.loadHTML(buildHTML(await loadData(false))), pause(10000)]); } catch (e) { console.error(e); }
    return untilPainted();
  }

  // The page hands us messages by calling the `completion` callback of a
  // pending evaluateJavaScript call; we immediately wait for the next one.
  (async () => {
    let failed = 0;
    while (open && !(await untilPainted()) && ++failed <= 5) await redraw();
    failed = 0;
    let pending = null, slow = 0;
    while (open) {
      // The page answers __wait at least every 2 s (page/bridge.js). After a
      // while in the background our timer can run out before the page has
      // caught up, so with no answer in 6 s, check it's really gone before
      // drawing it again (a redraw takes time and loses your place), and keep
      // waiting for the same answer so no message is lost.
      if (!pending) pending = wv.evaluateJavaScript("__wait()", true).catch(() => GONE);
      let msg = await Promise.race([pending, pause(6000).then(() => SLOW)]);
      if (!open) break;
      if (msg === SLOW) {
        if (await probe("typeof __wait", 2000) !== GONE) {
          if (++slow >= 3) { pending = null; slow = 0; }   // alive but that answer got lost: ask again
          continue;
        }
        msg = GONE;
      }
      pending = null; slow = 0;
      if (msg === GONE) {
        if (++failed > 5) break;   // it keeps failing: stop rather than loop
        while (open && !(await redraw()) && ++failed <= 5);
        continue;
      }
      failed = 0;
      if (!msg) continue;   // "still here"
      let m;
      try { m = JSON.parse(msg); } catch (e) { console.error(e); continue; }
      if (m.type === "save") {
        try { fm.writeString(PATH, JSON.stringify(m.data)); } catch (e) { console.error(e); }
      } else if (m.type === "share") {
        try { await ShareSheet.present([m.text]); } catch (e) { console.error(e); }
      } else if (m.type === "copy") {
        try { Pasteboard.copy(m.text); } catch (e) { console.error(e); }
      } else if (m.type === "plaid" || m.type === "update") {
        // A request the page waits for (see ask() in page/bridge.js).
        const handler = m.type === "plaid" ? PLAID : UPDATE;
        let reply;
        try { reply = { id: m.id, ok: true, result: await handler.handle(m.op, m.args || {}) }; }
        catch (e) {
          const err = e && e.error_code ? { error_code: e.error_code, error_message: e.display_message || e.error_message }
            : { error_code: "SCRIPT", error_message: String((e && e.message) || e) };
          reply = { id: m.id, ok: false, error: err };
        }
        try { await wv.evaluateJavaScript(`__reply(${JSON.stringify(reply).replace(/</g, "\\u003c")})`, false); }
        catch (e) { console.error(e); }
      }
    }
  })();

  await closed;
  Script.complete();
}
