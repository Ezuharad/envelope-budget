// Starts the widget or the app.
//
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
  const data = await loadData();
  const wv = new WebView();
  await wv.loadHTML(buildHTML(data));
  let open = true;
  const closed = wv.present(true).then(() => { open = false; });

  // The page hands us messages by calling the `completion` callback of a
  // pending evaluateJavaScript call; we immediately wait for the next one.
  (async () => {
    // Give the web view time to appear before starting the save listener;
    // starting it immediately left the screen black.
    await new Promise(r => Timer.schedule(800, false, r));
    while (open) {
      let msg;
      try { msg = await wv.evaluateJavaScript("__wait()", true); }
      catch (e) { break; }
      if (!msg) continue;
      let m;
      try { m = JSON.parse(msg); } catch (e) { console.error(e); continue; }
      if (m.type === "save") {
        try { fm.writeString(PATH, JSON.stringify(m.data)); } catch (e) { console.error(e); }
      } else if (m.type === "share") {
        try { await ShareSheet.present([m.text]); } catch (e) { console.error(e); }
      } else if (m.type === "copy") {
        try { Pasteboard.copy(m.text); } catch (e) { console.error(e); }
      } else if (m.type === "plaid") {
        let reply;
        try { reply = { id: m.id, ok: true, result: await PLAID.handle(m.op, m.args || {}) }; }
        catch (e) {
          const err = e && e.error_code ? { error_code: e.error_code, error_message: e.display_message || e.error_message }
            : { error_code: "SCRIPT", error_message: String((e && e.message) || e) };
          reply = { id: m.id, ok: false, error: err };
        }
        try { await wv.evaluateJavaScript(`__plaidReply(${JSON.stringify(reply).replace(/</g, "\\u003c")})`, false); }
        catch (e) { console.error(e); }
      }
    }
  })();

  await closed;
  Script.complete();
}
