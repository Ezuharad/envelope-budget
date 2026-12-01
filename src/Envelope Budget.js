// Envelope Budget for Scriptable (web UI + widget + Plaid)
// icon-color: green; icon-glyph: envelope;
//
// Copy dist/Envelope Budget.js into Scriptable: it's this file without the
// comments (npm run build).
//
// Settings (gear on the title line of every tab)
//   • Envelopes and widgets show: Money Left (bars full on the 1st,
//     shrinking) or Money Spent (bars and amounts).
//   • Banks: each bank with its accounts. Tap one to turn off importing
//     (it stays connected), reconnect, or disconnect.
//   • Plaid Keys: your Production client ID + secret.
//   • Remembered Merchants: charges from these skip the Inbox and go straight
//     into their envelope (or the Trash). Search, tap to change, swipe left
//     to delete, or add one before its first charge arrives.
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
// Expenses tab (the red count is charges waiting in the Inbox)
//   • Inbox: charges imported through Plaid (Settings → Plaid Keys, then
//     connect your card). New ones arrive each time the app opens, or pull
//     down to sync. Tap one to put it in an envelope or the Trash; "Always do
//     this" makes it the rule for that merchant. Swipe left to delete one.
//   • Archive: every expense and move, newest first, by month. Tap to edit,
//     swipe left to delete, swipe right for a refund (filled in, to approve)
//     or, very far right, a payment request with the app from Settings
//     (Inbox charges get the request too). Under each title: the date, and icons for
//     imported (card), added by hand (pencil) and pending (clock; pending
//     ones are in italics).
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
//     the Inbox, and a ⚠ when a bank needs you to sign in again.
//
// Data: iCloud Drive/Scriptable/EnvelopeBudget/data.json (v1/v2 files load fine;
// envelopes gain a "color", expenses gain a "title").
// A copy of the previous file is kept as data-backup.json on every launch.

const CURRENCY = "$";
// Shown at the bottom of Settings. Semantic versioning (MAJOR.MINOR.PATCH): bump it with each change.
const VERSION = "2.0.0";

// ================================================================ storage
let fm;
try { fm = FileManager.iCloud(); fm.documentsDirectory(); }
catch (e) { fm = FileManager.local(); }
const DIR = fm.joinPath(fm.documentsDirectory(), "EnvelopeBudget");
const PATH = fm.joinPath(DIR, "data.json");
const BACKUP = fm.joinPath(DIR, "data-backup.json");

async function loadData(backup = true) {
  if (!fm.fileExists(DIR)) fm.createDirectory(DIR, true);
  if (fm.fileExists(PATH)) {
    if (fm.isFileStoredIniCloud(PATH)) await fm.downloadFileFromiCloud(PATH);
    const raw = fm.readString(PATH);
    try {
      const d = JSON.parse(raw);
      if (backup) fm.writeString(BACKUP, raw);
      return d;
    } catch (e) {
      fm.writeString(fm.joinPath(DIR, `data-corrupt-${Date.now()}.json`), raw);
    }
  }
  return { version: 1, envelopes: [], expenses: [], budgets: {} };
}

// ================================================================ page
function buildHTML(d) {
  const json = JSON.stringify(d).replace(/</g, "\\u003c");
  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<style>${CSS}</style></head>
<body><main id="view"></main>
<nav class="tabbar" id="tabbar"></nav>
<script>(${app.toString()})(${json}, ${JSON.stringify(CURRENCY)}, ${JSON.stringify(VERSION)});</script>
</body></html>`;
}

const CSS = `
:root{--bg:#F2F2F7;--card:#FFF;--label:#000;--sec:rgba(60,60,67,.6);--ter:rgba(60,60,67,.3);
--sep:rgba(60,60,67,.18);--fill:rgba(120,120,128,.16);--blue:#007AFF;--red:#FF3B30;--green:#34C759;
--orange:#FF9500;--key:#FFF;--tab:rgba(249,249,249,.92);
--c-blue:#007AFF;--c-green:#34C759;--c-orange:#FF9500;--c-purple:#AF52DE;--c-pink:#FF2D55;--c-teal:#30B0C7;
--c-yellow:#FFCC00;--c-indigo:#5856D6;--c-brown:#A2845E;--c-mint:#00C7BE;--c-red:#FF3B30;--c-gray:#8E8E93}
@media (prefers-color-scheme:dark){:root{--bg:#000;--card:#1C1C1E;--label:#FFF;--sec:rgba(235,235,245,.6);
--ter:rgba(235,235,245,.3);--sep:rgba(84,84,88,.6);--fill:rgba(120,120,128,.32);--blue:#0A84FF;--red:#FF453A;
--green:#30D158;--orange:#FF9F0A;--key:#2C2C2E;--tab:rgba(22,22,22,.92);
--c-blue:#0A84FF;--c-green:#30D158;--c-orange:#FF9F0A;--c-purple:#BF5AF2;--c-pink:#FF375F;--c-teal:#40CBE0;
--c-yellow:#FFD60A;--c-indigo:#5E5CE6;--c-brown:#AC8E68;--c-mint:#63E6E2;--c-red:#FF453A;--c-gray:#98989D}}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;background:var(--bg);color:var(--label);font:17px/1.3 -apple-system,system-ui,"Helvetica Neue",sans-serif;
-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-text-size-adjust:100%}
input{-webkit-user-select:text;user-select:text}
button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;touch-action:manipulation;cursor:pointer}
#view{padding:env(safe-area-inset-top) 16px calc(100px + env(safe-area-inset-bottom));min-height:100vh}
.link{color:var(--blue);font-size:17px;padding:10px 0}
.link:disabled{color:var(--ter)}
.bold{font-weight:600}
.icon{color:var(--blue);width:44px;height:44px;display:grid;place-items:center;margin-right:-10px}
.icon svg{width:24px;height:24px}
.large{font-size:34px;font-weight:700;letter-spacing:.3px;margin:0 0 12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.title-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 12px}
.title-row .large{margin:0;min-width:0}
.title-acts{display:flex;align-items:center;gap:6px;flex:none}
.hero{background:var(--card);border-radius:14px;padding:16px}
.hero-label{font-size:13px;color:var(--sec);text-transform:uppercase;letter-spacing:.4px;font-weight:600}
.hero-amt{font-size:40px;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:-.5px;margin:2px 0 0}
.hero-sub{color:var(--sec);font-size:15px;margin:0 0 12px}
.neg{color:var(--red)}
.meter{height:6px;border-radius:3px;background:var(--fill);overflow:hidden}
.meter i{display:block;height:100%;border-radius:3px;background:var(--green)}
.meter i.orange{background:var(--orange)}.meter i.red{background:var(--red)}
.meter.over{background:rgba(255,59,48,.28)}
.list{margin-top:14px;display:flex;flex-direction:column;gap:10px}
.row{display:flex;align-items:center;gap:12px;background:var(--card);border-radius:14px;padding:12px 14px;min-height:72px;position:relative}
.row .main{flex:1;min-width:0}
.name{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row .meter{margin:7px 0 5px}
.meta{font-size:13px;color:var(--sec);font-variant-numeric:tabular-nums}
.amt{text-align:right;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
.amt small{display:block;font-size:12px;font-weight:400;color:var(--sec)}
.amt.green{color:var(--green)}.amt.orange{color:var(--orange)}.amt.red{color:var(--red)}
.disclosure{color:var(--ter);width:8px;flex:none}
.del{display:none;position:absolute;left:-8px;top:-8px;width:26px;height:26px;border-radius:50%;background:#8E8E93;
place-items:center;z-index:2;box-shadow:0 1px 4px rgba(0,0,0,.3)}
.del span{width:11px;height:2.5px;background:#fff;border-radius:2px;display:block}
.grip{display:none;color:var(--ter);width:22px;flex:none}
body.edit .del{display:grid}body.edit .grip{display:block}
body.edit .env{animation:jiggle .25s ease-in-out infinite alternate}
body.dragging .env{animation:none}
body.dragging .env:not(.lifted){transition:transform .22s cubic-bezier(.2,.8,.2,1)}
.env.lifted{z-index:5;box-shadow:0 16px 36px rgba(0,0,0,.28)}
@keyframes jiggle{from{transform:rotate(-.45deg)}to{transform:rotate(.45deg)}}
.empty{text-align:center;color:var(--sec);padding:36px 20px}
.empty svg{width:56px;height:56px;color:var(--ter);margin-bottom:8px}
.empty b{display:block;color:var(--label);font-size:20px;margin-bottom:4px}
.pill{display:inline-block;margin-top:16px;background:var(--blue);color:#fff;border-radius:22px;padding:11px 22px;font-weight:600}
.tabbar{position:fixed;left:0;right:0;bottom:0;display:flex;background:var(--tab);
-webkit-backdrop-filter:saturate(180%) blur(20px);backdrop-filter:saturate(180%) blur(20px);
border-top:.5px solid var(--sep);padding:6px 0 max(env(safe-area-inset-bottom),12px);z-index:20}
.tabbar button{flex:1;display:flex;flex-direction:column;align-items:center;gap:1px;font-size:10px;font-weight:500;color:#8E8E93}
.tabbar button.on{color:var(--blue)}
.tabbar svg{width:28px;height:28px}
.month{display:flex;align-items:center;justify-content:space-between;background:var(--card);border-radius:12px;padding:2px 4px;margin-bottom:12px}
.month div{font-weight:600}
.chev{width:44px;height:40px;color:var(--blue);display:grid;place-items:center}
.chev:disabled{color:var(--ter)}
.chev svg{width:11px;height:19px}
.card{background:var(--card);border-radius:14px;padding:14px}
.readout{font-size:13px;color:var(--sec);height:18px;margin-top:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}
.readout b{color:var(--label);font-weight:600}
#chart svg{display:block;touch-action:none;overflow:visible}
.legend{display:flex;gap:16px;font-size:12px;color:var(--sec);margin-top:8px}
.legend i{display:inline-block;width:14px;height:3px;border-radius:2px;vertical-align:middle;margin-right:6px;background:var(--line,var(--blue))}
.legend i.ideal{background:none;border-top:2px dashed var(--sec);height:0}
.section-title{font-size:13px;color:var(--sec);text-transform:uppercase;letter-spacing:.4px;margin:22px 16px 6px}
.group{background:var(--card);border-radius:12px;overflow:hidden}
.swipe{position:relative;overflow:hidden;transition:height .25s,opacity .25s}
.swipe-del{position:absolute;inset:0;background:var(--red);color:#fff;visibility:hidden;display:flex;justify-content:flex-end}
.swipe-del .sd{width:var(--w,0px);flex:none;display:grid;place-items:center;overflow:hidden;transition:width .25s cubic-bezier(.2,.8,.2,1)}
.swipe-del svg{width:26px;height:26px;overflow:visible;transform:scale(.55);transition:transform .22s cubic-bezier(.3,1.4,.5,1)}
.swipe-del .lid{transform-box:fill-box;transform-origin:100% 100%;transition:transform .2s}
.swipe-del .arr{transform-box:fill-box;transform-origin:50% 50%;transition:transform .35s}
.swipe.dragging .swipe-del .sd,.swipe.dragging .swipe-del svg,.swipe.dragging .swipe-del .lid,.swipe.dragging .swipe-del .arr{transition:none}
.swipe-right{position:absolute;inset:0;background:var(--green);color:#fff;visibility:hidden;display:flex;justify-content:flex-start;transition:background .15s}
.swipe.swiping-r .swipe-right,.swipe.open-r .swipe-right{visibility:visible}
.swipe.swiping-r .swipe-del,.swipe.open-r .swipe-del{visibility:hidden}
.swipe-right .sr{width:var(--wr,0px);flex:none;display:grid;place-items:center;overflow:hidden;transition:width .25s cubic-bezier(.2,.8,.2,1)}
.swipe-right .sr>i{grid-area:1/1;display:none}
.swipe-right svg{width:26px;height:26px;overflow:visible;transform:scale(.55);transition:transform .22s cubic-bezier(.3,1.4,.5,1)}
.swipe-right .rot{transform-box:fill-box;transform-origin:50% 50%;transition:transform .35s}
.swipe[data-right^="refund"]:not(.far) .sr-refund,.swipe[data-right="pay"] .sr-pay,.swipe.far .sr-pay{display:block}
.swipe[data-right="pay"] .swipe-right,.swipe.far .swipe-right{background:var(--pay,var(--blue))}
.swipe.dragging .swipe-right .sr,.swipe.dragging .swipe-right svg,.swipe.dragging .swipe-right .rot{transition:none}
.pay-mark{width:60px;height:60px;border-radius:16px;margin:8px auto 4px;display:grid;place-items:center;color:#fff}.pay-mark svg{width:38px;height:38px}
.pay-chip{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;color:#fff;flex:none}.pay-chip svg{width:20px;height:20px}
.pay-row{position:relative;display:flex;align-items:center;gap:10px;padding:0 16px;min-height:52px}
.pay-row+.pay-row::before{content:"";position:absolute;left:56px;right:16px;top:0;height:.5px;background:var(--sep)}
.pay-row:active{background:var(--fill)}
.pay-name{flex:none}
.pay-row input{flex:1;min-width:0;text-align:right;background:none;border:0;padding:12px 0;font:inherit;font-size:16px;color:var(--label);outline:none}
.pay-row input::placeholder{color:var(--ter)}
.pay-row .tick{display:flex;width:16px;flex:none;color:var(--blue)}
.pay-off{flex:1;padding-left:38px}
.pay-row input.need::placeholder{color:var(--red)}
.link-preview{font-size:12px;color:var(--sec);margin:10px 16px 0;word-break:break-all}
.swipe.swiping .swipe-del,.swipe.open .swipe-del{visibility:visible}
.swipe-body{position:relative;background:var(--card);display:flex;align-items:center;gap:12px;padding:10px 16px;min-height:58px;
transition:transform .25s cubic-bezier(.2,.8,.2,1)}
.swipe:not(:last-child) .swipe-body::after{content:"";position:absolute;left:16px;right:16px;bottom:0;height:.5px;background:var(--sep)}
.swipe .main{flex:1;min-width:0}
.c-grid{stroke:var(--sep);stroke-width:1}
.c-zero{stroke:var(--red);stroke-width:1.2;opacity:.7}
.c-lbl{fill:var(--sec);font-size:10px;font-family:-apple-system,system-ui,sans-serif}
.c-ideal{stroke:var(--sec);stroke-width:1.5;stroke-dasharray:4 4;fill:none;opacity:.7}
.c-line{stroke:var(--line,var(--blue));stroke-width:2.5;fill:none;stroke-linejoin:round;stroke-linecap:round}
.c-area{fill:var(--line,var(--blue));opacity:.12}
.c-band{opacity:.8}
.c-dot{fill:var(--line,var(--blue));stroke:var(--card);stroke-width:2}
.neg .c-line{stroke:var(--red)}.neg .c-area{fill:var(--red)}.neg .c-dot{fill:var(--red)}
.c-scrub{stroke:var(--sec);stroke-width:1}
.layer{position:fixed;left:0;right:0;top:0;height:100%;z-index:50;display:flex;flex-direction:column;justify-content:flex-end}
.backdrop{position:absolute;inset:0;background:rgba(0,0,0,.4);opacity:0;transition:opacity .3s}
.sheet{position:relative;background:var(--bg);border-radius:14px 14px 0 0;padding:6px 16px max(env(safe-area-inset-bottom),16px);
transform:translateY(100%);transition:transform .34s cubic-bezier(.2,.9,.25,1);overflow:auto;
max-height:calc(100% - env(safe-area-inset-top) - 56px)}
.layer.kb .sheet{max-height:100%}
.layer.open .backdrop{opacity:1}.layer.open .sheet{transform:none}
.layer.closing{pointer-events:none}
.sheet{overscroll-behavior:contain}
body.locked{position:fixed;left:0;right:0;overflow:hidden}
.grabber{width:36px;height:5px;border-radius:3px;background:var(--ter);margin:0 auto 4px}
.sheet-head{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;min-height:44px}
.sheet-head .link:last-child{justify-self:end}.sheet-head .link:first-child{justify-self:start}
.sheet-title{font-weight:600;max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center}
.seg{display:flex;background:var(--fill);border-radius:9px;padding:2px;margin:6px 0 0}
.seg button{flex:1;border-radius:7px;padding:6px;font-size:14px;font-weight:500}
.seg button.on{background:var(--card);box-shadow:0 3px 8px rgba(0,0,0,.12)}
.amount{text-align:center;font-size:48px;font-weight:600;font-variant-numeric:tabular-nums;margin:6px 0 0;letter-spacing:-1px}
.amount.zero{color:var(--ter)}
.after{text-align:center;color:var(--sec);font-size:15px;min-height:20px;margin-bottom:12px;font-variant-numeric:tabular-nums}
.fields{display:flex;gap:8px;margin-bottom:8px}
.fields input{background:var(--card);border:0;border-radius:10px;padding:0 12px;height:44px;font:inherit;font-size:16px;color:var(--label);min-width:0;outline:none}
.fields #note{flex:1}
.fields #date{flex:none;width:136px;-webkit-appearance:none;appearance:none;text-align:center}
.keypad{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:4px}
.keypad button{height:46px;border-radius:10px;background:var(--key);font-size:26px;box-shadow:0 1px 0 rgba(0,0,0,.12)}
.keypad button:active{background:var(--fill)}
.layer.kb .keypad{display:none}
.form{background:var(--card);border-radius:12px;margin-top:8px}
.form label{display:flex;align-items:center;padding:0 16px;min-height:48px;gap:12px}
.form label+label{border-top:.5px solid var(--sep)}
.form input{flex:1;min-width:0;background:none;border:0;outline:none;font:inherit;color:var(--label);text-align:right;padding:12px 0}
.note{font-size:13px;color:var(--sec);margin:8px 16px 18px}
.danger-btn{width:100%;background:var(--card);color:var(--red);border-radius:12px;height:50px;margin-bottom:6px}
.layer.as .sheet{background:transparent;padding:0 8px max(env(safe-area-inset-bottom),8px)}
.as-group{border-radius:14px;overflow:hidden;margin-bottom:8px;text-align:center;background:var(--card)}
.as-msg{padding:14px 16px;font-size:13px;color:var(--sec);border-bottom:.5px solid var(--sep)}
.as-msg b{display:block;font-weight:600;margin-bottom:3px}
.as-btn{width:100%;height:56px;font-size:20px;color:var(--blue);background:var(--card)}
.as-btn.danger{color:var(--red)}.as-btn.cancel{font-weight:600;border-radius:14px}
.dot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:8px;vertical-align:1px;flex:none}
.chips{display:flex;flex-direction:column;gap:6px;margin-top:6px;font-size:15px;font-variant-numeric:tabular-nums}
.chips>span,.chips>button{display:flex;align-items:center;min-width:0;width:100%;text-align:left;font-size:inherit}
.chips>button{min-height:42px;padding:0 12px;border-radius:10px;background:var(--fill);transition:background .15s}
.chips>button:active{background:var(--sep)}
.chk{width:22px;height:22px;border-radius:50%;flex:none;margin-right:10px;display:grid;place-items:center;background:var(--c);color:#fff;transition:background .15s,box-shadow .15s}
.chk svg{width:13px;height:13px}
.chips .off{background:transparent;box-shadow:inset 0 0 0 1px var(--sep)}
.chips .off .chk{background:transparent;box-shadow:inset 0 0 0 1.8px var(--c)}
.chips .off em,.chips .off b{color:var(--sec)}
.swipe-body[data-act]:active{background:linear-gradient(var(--fill),var(--fill)),var(--card)}
.pick{flex:1;display:flex;align-items:center;background:var(--card);border-radius:10px;height:44px;padding:0 12px;position:relative}
.pick select{flex:1;min-width:0;height:100%;border:0;background:none;font:inherit;font-size:16px;color:var(--label);-webkit-appearance:none;appearance:none;outline:none}
.pick .chevdown{color:var(--ter);transform:rotate(90deg);display:flex}
.chips em{flex:1;min-width:0;font-style:normal;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.chips b{font-weight:600;white-space:nowrap;margin-left:12px}
.chips .none{color:var(--sec);padding:10px 2px}
.meta .dot{width:8px;height:8px;margin-right:5px;vertical-align:0}
.card .seg{margin:0 0 12px}
.hist-seg{margin:12px 0 0}.hist-seg button{display:grid;place-items:center}.hist-seg svg{width:20px;height:20px;display:block}
.cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}
.cal-h{font-size:11px;font-weight:600;color:var(--sec);text-align:center;padding-bottom:2px}
.cal-d{min-height:60px;border-radius:9px;padding:5px 3px 4px;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0}
.cal-d .n{font-size:13px;font-weight:500;line-height:20px;width:22px;height:20px;text-align:center;border-radius:10px}
.cal-d.today{background:var(--label)}
.cal-d.today .n{color:var(--card);font-weight:700}
.cal-d.today .t{color:var(--card);opacity:.75}
.cal-d.today.sel{background:var(--label);box-shadow:0 0 0 2px var(--card),0 0 0 4px var(--label)}
.cal-d.future{opacity:.35}
.cal-d.sel{background:var(--fill)}
.cal-d .dots{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;align-content:center;gap:2px;flex:none}
.cal-d .dots i{border-radius:50%;flex:none}
.cal-d .t{font-size:10px;color:var(--sec);font-variant-numeric:tabular-nums;white-space:nowrap;margin-top:auto}
.swatches{display:grid;grid-template-columns:repeat(6,1fr);gap:14px;padding:16px}
.swatch{aspect-ratio:1;border-radius:50%;width:100%}
.swatch.on{box-shadow:0 0 0 3px var(--card),0 0 0 5.5px var(--label)}
.form-title{font-size:13px;color:var(--sec);text-transform:uppercase;letter-spacing:.4px;margin:18px 16px 6px}
.swipe .meta{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fields #title{flex:1}
.tabbar .ico{position:relative;display:block;height:28px}
.badge{position:absolute;top:-3px;left:18px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--red);color:#fff;
font:600 11px/18px -apple-system,system-ui,sans-serif;font-style:normal;text-align:center}
.pill.small{margin:0;padding:7px 14px;font-size:14px;flex:none}
.banner{display:flex;align-items:center;gap:12px;background:var(--card);border-radius:12px;padding:12px 14px;margin-bottom:10px;font-size:14px;color:var(--sec)}
.banner div{flex:1}.banner b{display:block;color:var(--label);font-size:15px}
.conn{display:flex;align-items:center;gap:12px;padding:12px 16px;min-height:58px;position:relative}
.conn+.conn::before{content:"";position:absolute;left:16px;right:16px;top:0;height:.5px;background:var(--sep)}
.conn .main{flex:1;min-width:0}
.bank-ico{width:30px;height:30px;color:var(--blue);flex:none;align-self:flex-start;margin-top:2px}.bank-ico svg{width:30px;height:30px}
.pickenv button{display:flex;align-items:center;width:100%;padding:0 16px;min-height:50px;text-align:left;position:relative}
.pickenv button+button::before{content:"";position:absolute;left:34px;right:16px;top:0;height:.5px;background:var(--sep)}
.pickenv button span:not(.dot){flex:1}.pickenv button svg{color:var(--ter)}
.pickenv button:active{background:var(--fill)}
.toggle{display:flex;align-items:center;gap:12px;background:var(--card);border-radius:12px;padding:0 16px;min-height:50px;margin-top:10px;font-size:15px}
.toggle span{flex:1}
.toggle input{display:none}
.toggle i{width:51px;height:31px;border-radius:16px;background:var(--fill);position:relative;flex:none;transition:background .2s}
.toggle i::after{content:"";position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 2px 4px rgba(0,0,0,.2);transition:transform .2s}
.toggle input:checked+i{background:var(--green)}.toggle input:checked+i::after{transform:translateX(20px)}
#ptr{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 8px);width:30px;height:30px;color:var(--sec);z-index:30;
opacity:0;transform:translate(-50%,-40px);pointer-events:none}
#ptr svg{width:30px;height:30px;display:block}
#ptr.spin svg{animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.layer .only-move{display:none}.mode-move .only-move{display:flex}.mode-move .only-exp{display:none}
.only-move{align-items:center}.only-move .pick{min-width:0}
.arrow{color:var(--sec);font-size:18px;flex:none}
.amt.moved{color:var(--sec);font-weight:500}
.search{display:flex;align-items:center;gap:6px;background:var(--fill);border-radius:10px;height:38px;padding:0 4px 0 9px;color:var(--sec)}
.search>svg{width:17px;height:17px;flex:none}
.search input{flex:1;min-width:0;border:0;background:none;outline:none;font:inherit;font-size:17px;color:var(--label);padding:0;-webkit-appearance:none;appearance:none}
.search input::placeholder{color:var(--sec)}
.search input::-webkit-search-cancel-button{display:none}
.search .clear{width:30px;height:30px;display:grid;place-items:center;color:var(--ter);flex:none}
.search .clear[hidden]{display:none}.search .clear svg{width:17px;height:17px}
.toast{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom));transform:translate(-50%,20px);opacity:0;max-width:calc(100vw - 32px);overflow:hidden;text-overflow:ellipsis;
background:rgba(30,30,30,.92);color:#fff;padding:10px 18px;border-radius:20px;font-size:15px;font-weight:500;
transition:all .25s;z-index:60;white-space:nowrap;pointer-events:none}
.toast.show{opacity:1;transform:translate(-50%,0)}
.add-btn{width:100%;background:var(--card);color:var(--blue);border-radius:12px;height:50px;margin-top:14px}
.add-btn:active{background:linear-gradient(var(--fill),var(--fill)),var(--card)}
.sheet.full{height:calc(100% - env(safe-area-inset-top) - 56px)}
.sheet .search{margin:4px 0 12px}
.set-row{display:flex;align-items:center;gap:10px;width:100%;padding:0 16px;min-height:48px;text-align:left;position:relative}
.set-row+.set-row::before{content:"";position:absolute;left:16px;right:16px;top:0;height:.5px;background:var(--sep)}
.set-row span{flex:1}.set-row .val{flex:none;color:var(--sec)}.set-row svg{color:var(--ter);flex:none}
.set-row:active,.bank-card .conn:active,.acct:active{background:var(--fill)}
.bank-card{margin-bottom:12px}
.bank-card .conn{width:100%;text-align:left}
.bank-card .conn .disclosure,.acct .disclosure{align-self:center}
.bank-card .conn{min-height:66px}
.bank-card .conn .name{font-size:19px;font-weight:700}
.acct{display:flex;align-items:center;gap:10px;width:100%;padding:6px 16px 6px 58px;min-height:48px;text-align:left;position:relative;font-size:15px}
.acct::before{content:"";position:absolute;left:58px;right:16px;top:0;height:.5px;background:var(--sep)}
.acct-ico{width:20px;height:20px;color:var(--sec);flex:none;display:flex}.acct-ico svg{width:20px;height:20px}
.acct .main{flex:1;min-width:0}
.acct-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.paused .bank-ico{color:var(--ter)}
.pickenv .tick{display:flex;visibility:hidden}.pickenv .tick svg{color:var(--blue)}
.pickenv button.on .tick{visibility:visible}
.tm{position:relative;border-radius:10px;overflow:hidden}
.exp-seg{margin:12px 0 14px}.exp-seg[hidden]{display:none}
.exp-seg button{display:flex;align-items:center;justify-content:center;gap:5px;font-variant-numeric:tabular-nums}.exp-seg svg{width:20px;height:20px;display:block}.exp-seg button:first-child svg{width:24px;height:24px;margin:-2px 0}
.mi{display:inline-flex;width:13px;height:13px;margin-right:5px;vertical-align:-2px;color:var(--sec)}.mi svg{width:13px;height:13px}
.pend .name,.pend .amt{font-style:italic}
.swipe-del.restore{background:var(--blue)}
.trash-ico{display:flex;width:18px;margin-right:8px;flex:none;font-style:normal}.trash-ico svg{width:18px;height:18px;color:var(--sec)!important}
.meta .trash-ico{display:inline-flex;width:12px;margin-right:5px;vertical-align:-1px}.meta .trash-ico svg{width:12px;height:12px}
.version{text-align:center;color:var(--sec);font-size:13px;margin:26px 0 4px}
.tm-cell{position:absolute;border-radius:5px;padding:5px 6px;text-align:left;color:#fff;overflow:hidden;display:flex;flex-direction:column;
justify-content:flex-start;gap:1px;transition:opacity .2s,filter .2s;text-shadow:0 1px 2px rgba(0,0,0,.25)}
.tm-cell span{font-size:12px;font-weight:600;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.tm-cell small{font-size:11px;opacity:.9;font-variant-numeric:tabular-nums}
.tm-cell.dim{filter:saturate(.35);opacity:.35!important}
.tm-cell.sel{box-shadow:inset 0 0 0 2px var(--card)}
`;

// Everything below runs inside the web view.
function app(DATA, CUR, VER) {
  const data = DATA;
  data.envelopes = data.envelopes || [];
  data.expenses = data.expenses || [];
  data.budgets = data.budgets || {};
  data.moves = data.moves || [];   // money moved between envelopes: { id, from, to, cents, note, ts }
  data.bank = data.bank || {};
  data.bank.items = data.bank.items || [];
  data.bank.inbox = data.bank.inbox || [];
  data.bank.ignored = data.bank.ignored || [];
  // The Trash: deleted Inbox charges, expenses and moves, kept 30 days.
  // { type: "charge" | "expense" | "move", item, trashedAt }
  data.trash = data.trash || [];
  const trashMoved = !!data.bank.trash;
  if (trashMoved) {   // files from 1.2–1.5 kept deleted charges under bank
    for (const { trashedAt, ...item } of data.bank.trash) data.trash.push({ type: "charge", item, trashedAt });
    delete data.bank.trash;
  }
  data.bank.rules = data.bank.rules || {};
  data.bank.ruleNames = data.bank.ruleNames || {};
  data.settings = data.settings || {};   // { bars: "left" | "spent" }

  // ---------------------------------------------------------- bridge
  // Messages to the Scriptable side queue up here until it asks for the next
  // one (by calling __wait). Only the latest save needs to be kept.
  let waiter = null;
  const outq = [];
  window.__wait = function () {
    if (outq.length) completion(outq.shift());
    else waiter = completion;
  };
  function post(obj, isSave) {
    const m = JSON.stringify(obj);
    if (waiter) { const w = waiter; waiter = null; w(m); return; }
    if (isSave) { const k = outq.findIndex(x => x.startsWith('{"type":"save"')); if (k >= 0) { outq[k] = m; return; } }
    outq.push(m);
  }
  function save() { post({ type: "save", data }, true); }
  // Ask the Scriptable side to do something with Plaid; resolves with its reply.
  const calls = {};
  let callSeq = 0;
  function plaid(op, args) {
    return new Promise((resolve, reject) => {
      const id = ++callSeq;
      calls[id] = { resolve, reject };
      post({ type: "plaid", id, op, args });
    });
  }
  window.__plaidReply = r => {
    const c = calls[r.id]; if (!c) return;
    delete calls[r.id];
    r.ok ? c.resolve(r.result) : c.reject(r.error);
  };

  // ---------------------------------------------------------- helpers
  const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const pad = n => String(n).padStart(2, "0");
  const keyOf = (y, m) => `${y}-${pad(m + 1)}`;
  const nowYM = () => { const d = new Date(); return { y: d.getFullYear(), m: d.getMonth() }; };
  const daysIn = (y, m) => new Date(y, m + 1, 0).getDate();
  const isCur = (y, m) => { const n = nowYM(); return n.y === y && n.m === m; };
  const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const commas = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const sum = a => a.reduce((t, x) => t + x.cents, 0);
  const $ = (s, r = document) => r.querySelector(s);

  function fmt(c, whole) {
    const a = Math.abs(c) / 100;
    return (c < 0 ? "-" : "") + CUR + commas(whole ? String(Math.round(a)) : a.toFixed(2));
  }
  function parseCents(s) {
    s = String(s || "").replace(/[^0-9.,]/g, "");
    // A final "." or "," followed by 1–2 digits is the decimal point; any other
    // separators are thousands separators ("1,500" → 1500, "12,50" → 12.50).
    const dec = s.match(/[.,](\d{1,2})$/);
    s = dec ? s.slice(0, -dec[0].length).replace(/[.,]/g, "") + "." + dec[1] : s.replace(/[.,]/g, "");
    const n = parseFloat(s);
    return isNaN(n) ? null : Math.round(n * 100);
  }
  // How much of the month has gone by: today counts as used up. Past months
  // are fully used; future months haven't started.
  function paceFrac(y, m) {
    const n = new Date(), ny = n.getFullYear(), nm = n.getMonth();
    if (y === undefined || (y === ny && m === nm)) return n.getDate() / new Date(ny, nm + 1, 0).getDate();
    return y < ny || (y === ny && m < nm) ? 1 : 0;
  }
  // Red once over budget; orange while spending is ahead of an even pace.
  const tone = (left, budget, y, m) => left < 0 ? "red"
    : (budget > 0 && (budget - left) / budget > paceFrac(y, m) + 1e-9 ? "orange" : "green");

  const I = {
    grip: '<svg viewBox="0 0 22 22" width="22" height="22"><path d="M4 7h14M4 11h14M4 15h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    env: '<svg viewBox="0 0 28 28"><rect x="3.5" y="6.5" width="21" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M4.5 8.5l9.5 6.5 9.5-6.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    chart: '<svg viewBox="0 0 28 28"><path d="M4.5 4.5v19h19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M8.5 8.5l5 6 4-3 5.5 7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    list: '<svg viewBox="0 0 28 28"><path d="M10 8h13M10 14h13M10 20h13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="5.5" cy="8" r="1.4" fill="currentColor"/><circle cx="5.5" cy="14" r="1.4" fill="currentColor"/><circle cx="5.5" cy="20" r="1.4" fill="currentColor"/></svg>',
    inbox: '<svg viewBox="0 0 28 28"><path d="M4.5 15.5l3-9.5h13l3 9.5v6a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M4.5 15.5h5.5a4 4 0 0 0 8 0h5.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    // Like iOS's "gearshape" symbol.
    gear: '<svg viewBox="0 0 24 24"><path d="M12 1.8L12.4 1.81L12.8 1.83L13.2 1.87L13.53 2.36L13.7 3.43L13.82 4.43L14.04 4.78L14.32 4.87L14.6 4.96L14.87 5.07L15.14 5.19L15.4 5.32L15.66 5.46L16.07 5.36L16.85 4.73L17.74 4.1L18.31 3.99L18.62 4.24L18.92 4.51L19.21 4.79L19.49 5.08L19.76 5.38L20.01 5.69L19.9 6.26L19.27 7.15L18.64 7.93L18.54 8.34L18.68 8.6L18.81 8.86L18.93 9.13L19.04 9.4L19.13 9.68L19.22 9.96L19.57 10.18L20.57 10.3L21.64 10.47L22.13 10.8L22.17 11.2L22.19 11.6L22.2 12L22.19 12.4L22.17 12.8L22.13 13.2L21.64 13.53L20.57 13.7L19.57 13.82L19.22 14.04L19.13 14.32L19.04 14.6L18.93 14.87L18.81 15.14L18.68 15.4L18.54 15.66L18.64 16.07L19.27 16.85L19.9 17.74L20.01 18.31L19.76 18.62L19.49 18.92L19.21 19.21L18.92 19.49L18.62 19.76L18.31 20.01L17.74 19.9L16.85 19.27L16.07 18.64L15.66 18.54L15.4 18.68L15.14 18.81L14.87 18.93L14.6 19.04L14.32 19.13L14.04 19.22L13.82 19.57L13.7 20.57L13.53 21.64L13.2 22.13L12.8 22.17L12.4 22.19L12 22.2L11.6 22.19L11.2 22.17L10.8 22.13L10.47 21.64L10.3 20.57L10.18 19.57L9.96 19.22L9.68 19.13L9.4 19.04L9.13 18.93L8.86 18.81L8.6 18.68L8.34 18.54L7.93 18.64L7.15 19.27L6.26 19.9L5.69 20.01L5.38 19.76L5.08 19.49L4.79 19.21L4.51 18.92L4.24 18.62L3.99 18.31L4.1 17.74L4.73 16.85L5.36 16.07L5.46 15.66L5.32 15.4L5.19 15.14L5.07 14.87L4.96 14.6L4.87 14.32L4.78 14.04L4.43 13.82L3.43 13.7L2.36 13.53L1.87 13.2L1.83 12.8L1.81 12.4L1.8 12L1.81 11.6L1.83 11.2L1.87 10.8L2.36 10.47L3.43 10.3L4.43 10.18L4.78 9.96L4.87 9.68L4.96 9.4L5.07 9.13L5.19 8.86L5.32 8.6L5.46 8.34L5.36 7.93L4.73 7.15L4.1 6.26L3.99 5.69L4.24 5.38L4.51 5.08L4.79 4.79L5.08 4.51L5.38 4.24L5.69 3.99L6.26 4.1L7.15 4.73L7.93 5.36L8.34 5.46L8.6 5.32L8.86 5.19L9.13 5.07L9.4 4.96L9.68 4.87L9.96 4.78L10.18 4.43L10.3 3.43L10.47 2.36L10.8 1.87L11.2 1.83L11.6 1.81Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.3" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M4.5 6.5h15M9.5 6.5V4.8c0-.7.5-1.3 1.2-1.3h2.6c.7 0 1.2.6 1.2 1.3v1.7M6.5 6.5l.9 12.6c.1 1 .9 1.9 2 1.9h5.2c1 0 1.9-.8 2-1.9l.9-12.6M10.2 10.5v6.5M13.8 10.5v6.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    card: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12.5" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 10.2h18" stroke="currentColor" stroke-width="2.2"/></svg>',
    // Behind a sliding row: a can whose lid opens, and a turning "back" arrow.
    binLid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><g class="lid"><path d="M4.5 6.5h15M9.5 6.5V4.8c0-.7.5-1.3 1.2-1.3h2.6c.7 0 1.2.6 1.2 1.3v1.7"/></g><path d="M6.5 6.5l.9 12.6c.1 1 .9 1.9 2 1.9h5.2c1 0 1.9-.8 2-1.9l.9-12.6M10.2 10.5v6.5M13.8 10.5v6.5"/></svg>',
    undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g class="arr"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></g></svg>',
    // History's sub-tabs: a line chart, a calendar page, and areas (the Breakdown).
    hLine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v16h16"/><path d="M7.5 15l3.8-4.6 3 2.8 5-6.2"/></svg>',
    hCal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path d="M7.8 13.2h.4M11.8 13.2h.4M15.8 13.2h.4M7.8 16.6h.4M11.8 16.6h.4" stroke-width="2.2"/></svg>',
    hArea: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M11.5 4v16M11.5 12.5h9M16 12.5V20"/></svg>',
    archive: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="4.5" rx="1.2"/><path d="M4.7 9v9.3c0 .9.7 1.7 1.7 1.7h11.2c1 0 1.7-.8 1.7-1.7V9M10 12.6h4"/></svg>',
    pencil: '<svg viewBox="0 0 24 24"><path d="M4.5 19.5l1-4.2L16 4.8a2.1 2.1 0 0 1 3 3L8.7 18.5zM14.2 6.6l3.2 3.2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    // Money back: a turning arrow around a dollar sign.
    refund: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><g class="rot"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.2 3.6v3.6h3.6"/></g><path d="M12 7.8v8.4M14.2 9.6c-.4-.7-1.2-1.1-2.2-1.1-1.3 0-2.2.7-2.2 1.6 0 2.2 4.4 1.3 4.4 3.6 0 1-.9 1.7-2.2 1.7-1 0-1.9-.5-2.3-1.2"/></svg>',
    tickW: '<svg viewBox="0 0 16 16"><path d="M3.5 8.3l3 3 6-6.6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    tick: '<svg viewBox="0 0 16 16" width="16" height="16"><path d="M2.5 8.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    spinner: '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    bank: '<svg viewBox="0 0 28 28"><path d="M4 11L14 5l10 6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/><path d="M7 12v8M11.5 12v8M16.5 12v8M21 12v8M4 23h20" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 28 28"><circle cx="14" cy="14" r="10" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M9.5 14.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    search: '<svg viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    xcircle: '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.5" fill="currentColor"/><path d="M7 7l6 6M13 7l-6 6" style="stroke:var(--bg)" stroke-width="1.8" stroke-linecap="round"/></svg>',
    left: '<svg viewBox="0 0 11 19"><path d="M9.5 1.5l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    right: '<svg viewBox="0 0 11 19"><path d="M1.5 1.5l8 8-8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    disc: '<svg viewBox="0 0 8 14" width="8" height="14"><path d="M1 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  // ---------------------------------------------------------- model
  const COLORS = ["blue", "green", "orange", "purple", "pink", "teal", "yellow", "indigo", "brown", "mint", "red", "gray"];
  const col = e => `var(--c-${COLORS.includes(e.color) ? e.color : "gray"})`;
  const dot = e => `<span class="dot" style="background:${col(e)}"></span>`;
  const active = () => data.envelopes.filter(e => !e.deleted);
  const nextColor = () => {
    const used = new Set(active().map(e => e.color));
    return COLORS.slice(0, 10).find(c => !used.has(c)) || COLORS[active().length % 10];
  };
  // Envelopes from before colors existed get one each.
  let colored = false;
  data.envelopes.forEach((e, i) => { if (!COLORS.includes(e.color)) { e.color = COLORS[i % 10]; colored = true; } });
  if (colored) save();
  const envById = id => data.envelopes.find(e => e.id === id);

  // Freeze each month's budgets so later edits don't rewrite history.
  function ensureSnapshot() {
    const { y, m } = nowYM();
    const k = keyOf(y, m);
    const snap = data.budgets[k] || (data.budgets[k] = {});
    let changed = false;
    for (const e of active()) if (!(e.id in snap)) { snap[e.id] = e.budget; changed = true; }
    if (changed) save();
  }
  function setCurrentBudget(id, cents) {
    const { y, m } = nowYM();
    (data.budgets[keyOf(y, m)] || (data.budgets[keyOf(y, m)] = {}))[id] = cents;
  }
  function baseBudgetFor(env, y, m) {
    const snap = data.budgets[keyOf(y, m)];
    return snap && env.id in snap ? snap[env.id] : env.budget;
  }
  // Money moved into minus money moved out of an envelope in a month.
  function movesNet(id, y, m, skipId) {
    let n = 0;
    for (const v of data.moves) {
      if (v.id === skipId) continue;
      const d = new Date(v.ts);
      if (d.getFullYear() !== y || d.getMonth() !== m) continue;
      if (v.to === id) n += v.cents;
      if (v.from === id) n -= v.cents;
    }
    return n;
  }
  // A month's budget for an envelope, including any money moved in or out.
  const budgetFor = (env, y, m) => baseBudgetFor(env, y, m) + movesNet(env.id, y, m);
  function expensesFor(id, y, m) {
    return data.expenses.filter(x => {
      const d = new Date(x.ts);
      return x.env === id && d.getFullYear() === y && d.getMonth() === m;
    });
  }
  function envelopesForMonth(y, m) {
    const snap = data.budgets[keyOf(y, m)] || {};
    return data.envelopes.filter(e => (e.id in snap) || expensesFor(e.id, y, m).length || (isCur(y, m) && !e.deleted));
  }

  // ---------------------------------------------------------- payment requests
  // Links that open the payer's app to pay you a set amount. Zelle has no
  // such links, so it isn't here. (Cash App's amount-in-link isn't documented.)
  const PAY = {
    venmo: { name: "Venmo", color: "#008CFF", mark: "V", hint: "@username",
      link: (u, c, note) => `https://venmo.com/${encodeURIComponent(u.replace(/^@/, ""))}?txn=pay&amount=${(c / 100).toFixed(2)}&note=${encodeURIComponent(note).replace(/%20/g, "+")}` },
    cashapp: { name: "Cash App", color: "#00C244", mark: "$", hint: "$Cashtag",
      link: (u, c) => `https://cash.app/$${encodeURIComponent(u.replace(/^\$/, ""))}/${(c / 100).toFixed(2)}` },
    paypal: { name: "PayPal", color: "#003087", mark: "P", hint: "paypal.me name",
      link: (u, c) => `https://paypal.me/${encodeURIComponent(u.replace(/^.*paypal\.me\//i, "").replace(/\/.*$/, ""))}/${(c / 100).toFixed(2)}` },
  };
  // A simple mark for each service (not the official logo).
  const payMark = k => `<svg viewBox="0 0 24 24"><text x="12" y="${k === "cashapp" ? 18 : 17.5}" text-anchor="middle" font-size="${k === "cashapp" ? 18 : 17}" font-weight="800" font-family="-apple-system,system-ui,sans-serif" fill="currentColor">${PAY[k].mark}</text></svg>`;
  // The service picked in Settings, if it has a username.
  const payCfg = () => {
    const p = data.settings.pay;
    return p && PAY[p.use] && (p.names || {})[p.use] ? { key: p.use, svc: PAY[p.use], user: p.names[p.use] } : null;
  };

  // ---------------------------------------------------------- state & render
  const gearBtn = () => `<button class="icon" data-act="settings" aria-label="Settings">${I.gear}</button>`;
  // Large title at the top of each tab, with the Settings gear (and anything
  // else given, like Done) on the same line.
  const title = (name, extra = "") => `<div class="title-row"><h1 class="large">${name}</h1><span class="title-acts">${extra}${gearBtn()}</span></div>`;
  const state = { tab: "env", edit: false, hist: nowYM(), histView: "burn", calDay: null, areaSel: null, only: new Set(), expView: null, archQuery: "" };
  const view = $("#view");

  // Open sheets that show app data refresh themselves after every change.
  const liveSheets = new Set();
  function render() {
    ensureSnapshot();
    const pc = payCfg();
    document.documentElement.style.setProperty("--pay", pc ? pc.svc.color : "var(--blue)");
    liveSheets.forEach(f => f());
    document.body.classList.toggle("edit", state.edit);
    if (state.tab === "env") view.innerHTML = envHTML();
    else if (state.tab === "arch") view.innerHTML = expensesHTML();
    else { view.innerHTML = histHTML(); mountHist(); }
    renderTabbar();
  }
  function renderTabbar() {
    const n = bank.inbox.length;
    $("#tabbar").innerHTML =
      `<button data-act="tab" data-id="env" class="${state.tab === "env" ? "on" : ""}">${I.env}<span>Envelopes</span></button>` +
      `<button data-act="tab" data-id="hist" class="${state.tab === "hist" ? "on" : ""}">${I.chart}<span>History</span></button>` +
      `<button data-act="tab" data-id="arch" class="${state.tab === "arch" ? "on" : ""}"><span class="ico">${I.list}${n ? `<em class="badge">${n > 99 ? "99+" : n}</em>` : ""}</span><span>Expenses</span></button>`;
  }

  // Envelopes (and widgets) show what's left: bars full at the start of the
  // month, shrinking as money is spent; overspent envelopes get an empty,
  // red-tinted track. Settings can switch bars and amounts to what's spent.
  const barsSpent = () => data.settings.bars === "spent";
  function meter(spent, budget, t) {
    if (barsSpent()) {
      const pct = budget > 0 ? Math.max(0, Math.min(100, spent / budget * 100)) : spent > 0 ? 100 : 0;
      return `<div class="meter"><i class="${t}" style="width:${pct}%"></i></div>`;
    }
    const pct = budget > 0 ? Math.max(0, Math.min(100, (budget - spent) / budget * 100)) : 0;
    return `<div class="meter${spent > budget ? " over" : ""}"><i class="${t}" style="width:${pct}%"></i></div>`;
  }

  function envHTML() {
    const { y, m } = nowYM();
    const rows = active().map(e => {
      const budget = budgetFor(e, y, m), spent = sum(expensesFor(e.id, y, m));
      return { e, budget, spent, left: budget - spent };
    });
    const tb = rows.reduce((a, r) => a + r.budget, 0), ts = rows.reduce((a, r) => a + r.spent, 0), tl = tb - ts;
    const nav = title("Envelopes", `<button class="link bold" data-act="edit" id="editBtn" ${state.edit ? "" : 'style="visibility:hidden"'}>Done</button>`);
    if (!rows.length) return nav + `<div class="empty">${I.env}<b>No envelopes yet</b>Create one for each thing you budget for, like groceries or rent.<br><button class="pill" data-act="add">Create Envelope</button></div>`;
    const sp = barsSpent();
    return nav + `
      <section class="hero">
        <div class="hero-label">${sp ? "Spent" : "Left to spend"}</div>
        <div class="hero-amt ${tl < 0 ? "neg" : ""}">${fmt(sp ? ts : tl)}</div>
        <div class="hero-sub">of ${fmt(tb)} · ${MONTHS[m]}</div>
        ${meter(ts, tb, tone(tl, tb))}
      </section>
      <div class="list" id="envList">${rows.map(({ e, budget, spent, left }, i) => `
        <div class="row env" data-act="env" data-id="${e.id}" style="animation-delay:-${(i % 3) * 0.08}s">
          <button class="del" data-act="del" data-id="${e.id}" aria-label="Delete ${esc(e.name)}"><span></span></button>
          <div class="main">
            <div class="name">${dot(e)}${esc(e.name)}</div>
            ${meter(spent, budget, tone(left, budget))}
            <div class="meta">${sp ? `${fmt(Math.abs(left))} ${left < 0 ? "over" : "left"} of ${fmt(budget)}` : `${fmt(spent)} of ${fmt(budget)}`}</div>
          </div>
          <div class="amt ${tone(left, budget)}">${sp ? fmt(spent) : fmt(left)}<small>${sp ? "spent" : left < 0 ? "over" : "left"}</small></div>
          <div class="grip">${I.grip}</div>
        </div>`).join("")}
      </div>
      <button class="add-btn" data-act="add">New Envelope</button>
`;
  }

  function histHTML() {
    const { y, m } = state.hist;
    const n = nowYM(), atNow = y === n.y && m === n.m;
    const rows = envelopesForMonth(y, m).map(e => {
      const budget = budgetFor(e, y, m), spent = sum(expensesFor(e.id, y, m));
      return { e, budget, spent, left: budget - spent };
    });
    const tb = rows.reduce((a, r) => a + r.budget, 0), ts = rows.reduce((a, r) => a + r.spent, 0);
    const month = `<div class="month">
        <button class="chev" data-act="prev" aria-label="Previous month">${I.left}</button>
        <div>${MONTHS[m]} ${y}</div>
        <button class="chev" data-act="next" aria-label="Next month" ${atNow ? "disabled" : ""}>${I.right}</button>
      </div>`;
    const seg = `<div class="seg hist-seg">
          <button data-act="hview" data-id="burn" class="${state.histView === "burn" ? "on" : ""}" aria-label="Line">${I.hLine}</button>
          <button data-act="hview" data-id="cal" class="${state.histView === "cal" ? "on" : ""}" aria-label="Calendar">${I.hCal}</button>
          <button data-act="hview" data-id="area" class="${state.histView === "area" ? "on" : ""}" aria-label="Breakdown">${I.hArea}</button>
        </div>`;
    return `${title("History")}${month}
      ${rows.length ? `
      <section class="hero">
        <div class="hero-label">Spent</div>
        <div class="hero-amt">${fmt(ts)}</div>
        <div class="hero-sub">of ${fmt(tb)} · ${fmt(Math.abs(tb - ts))} ${tb - ts < 0 ? "over" : "left"}</div>
        ${meter(ts, tb, tone(tb - ts, tb, y, m))}
      </section>
      ${seg}
      <div class="card" style="margin-top:10px">
        <div id="chart"></div>
        ${state.histView !== "burn" ? "" : `<div class="legend" style="--line:var(--label)"><span><i></i>Left overall</span><span><i class="ideal"></i>Even pace</span></div>`}
        <div class="readout" id="readout"></div>
        <div class="chips" id="chips"></div>
      </div>
      <div id="daylist"></div>` : `<div class="empty"><b>Nothing here</b>No envelopes or expenses in ${MONTHS[m]} ${y}.</div>`}`;
  }

  // Under a row's title: the envelope (colour and name), small icons for how
  // it got here (card = imported, pencil = added by hand, clock = pending; in
  // search results also a tray or can for the Inbox or Trash), then the date.
  const ico = (svg, label) => `<i class="mi" role="img" aria-label="${label}">${svg}</i>`;
  function metaLine({ env, imported, pending, ts, where }) {
    const d = new Date(ts);
    return (env ? `${dot(env)}${esc(env.name)} · ` : "") +
      (where === "inbox" ? ico(I.inbox, "In Inbox") : where === "trash" ? ico(I.trash, "In Trash") : "") +
      (imported === undefined ? "" : imported ? ico(I.card, "Imported") : ico(I.pencil, "Added by hand")) +
      (pending ? ico(I.clock, "Pending") : "") +
      `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`;
  }
  // Behind a row's left edge (swipe right): a refund (expenses) and, very far,
  // a payment request with the app picked in Settings (expenses and Inbox
  // charges). Not for refunds, moves or anything in the Trash.
  function rightActs(kind, cents) {
    if (kind === "trash" || !(cents > 0)) return "";
    const pay = !!payCfg();
    return kind === "inbox" ? (pay ? "pay" : "") : pay ? "refund pay" : "refund";
  }
  function front(acts, id) {
    if (!acts) return "";
    const pc = payCfg(), first = acts.split(" ")[0];
    return `<button class="swipe-right" data-act="${first === "refund" ? "refund" : "payreq"}" data-id="${esc(id)}" aria-label="${first === "refund" ? "Refund" : "Request with " + pc.svc.name}">
      <span class="sr"><i class="sr-refund">${I.refund}</i>${pc ? `<i class="sr-pay">${payMark(pc.key)}</i>` : ""}</span></button>`;
  }
  // What's behind a row: a can to delete, or (in the Trash) an arrow to restore.
  const behind = (kind, act, id) => kind === "trash"
    ? `<button class="swipe-del restore" data-act="restore" data-id="${esc(id)}" aria-label="Restore"><span class="sd">${I.undo}</span></button>`
    : `<button class="swipe-del" data-act="${act}" data-id="${esc(id)}" aria-label="Delete"><span class="sd">${I.binLid}</span></button>`;

  // One expense (Archive, Trash, search, and History's lists). withEnv adds
  // the envelope's colour.
  function expRow(x, withEnv, kind = "", where) {
    const env = withEnv && envById(x.env), trash = kind === "trash", acts = rightActs(kind, x.cents);
    return `<div class="swipe" data-id="${x.id}"${trash ? ' data-kind="trash"' : ""}${acts ? ` data-right="${acts}"` : ""}>${front(acts, x.id)}${behind(kind, "expdel", x.id)}
      <div class="swipe-body${x.pending ? " pend" : ""}" data-act="${trash ? "trashitem" : "expedit"}" data-id="${x.id}">
        <div class="main"><div class="name" style="font-weight:400">${esc(x.title || (x.cents < 0 ? "Refund" : "Expense"))}</div>
        <div class="meta">${metaLine({ env, imported: !!x.plaidId, pending: x.pending, ts: x.ts, where })}</div></div>
        <div class="amt ${x.cents < 0 ? "green" : ""}">${x.cents < 0 ? "+" + fmt(-x.cents) : fmt(x.cents)}</div>
      </div></div>`;
  }

  // A move between envelopes.
  function moveRow(v, kind = "", where) {
    const a = envById(v.from), b = envById(v.to), trash = kind === "trash";
    return `<div class="swipe" data-id="${v.id}"${trash ? ' data-kind="trash"' : ""}>${behind(kind, "expdel", v.id)}
      <div class="swipe-body" data-act="${trash ? "trashitem" : "moveedit"}" data-id="${v.id}">
        <div class="main"><div class="name" style="font-weight:400">${dot(a)}${esc(a.name)} → ${dot(b)}${esc(b.name)}</div>
        <div class="meta">${metaLine({ ts: v.ts, where })}</div></div>
        <div class="amt moved">${fmt(v.cents)}</div>
      </div></div>`;
  }

  // Expenses tab: Inbox (imported charges to sort), Archive (everything in
  // envelopes) and Trash, under one search bar that looks through all three.
  const expView = () => state.expView || (bank.inbox.length ? "inbox" : "archive");
  function expensesHTML() {
    const v = expView(), n = bank.inbox.length, q = state.archQuery.trim();
    return title("Expenses") + `<div class="search">${I.search}
        <input id="q" type="search" placeholder="Search" value="${esc(state.archQuery)}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">
        <button class="clear" data-act="qclear" aria-label="Clear search"${q ? "" : " hidden"}>${I.xcircle}</button></div>
      <div class="seg exp-seg" id="expSeg"${q ? " hidden" : ""}>
        <button data-act="expview" data-id="inbox" class="${v === "inbox" ? "on" : ""}" aria-label="Inbox${n ? `, ${n} to sort` : ""}">${I.inbox}${n ? `<span>${n > 99 ? "99+" : n}</span>` : ""}</button>
        <button data-act="expview" data-id="archive" class="${v === "archive" ? "on" : ""}" aria-label="Archive">${I.archive}</button>
        <button data-act="expview" data-id="trash" class="${v === "trash" ? "on" : ""}" aria-label="Trash">${I.trash}</button></div>
      <div id="archList"${q ? ' style="margin-top:14px"' : ""}>${expListHTML()}</div>`;
  }
  function expListHTML() {
    if (state.archQuery.trim()) return searchHTML();
    const v = expView();
    return v === "inbox" ? inboxListHTML() : v === "trash" ? trashListHTML() : archiveListHTML();
  }
  function archiveListHTML() {
    if (!data.expenses.length && !data.moves.length)
      return `<div class="empty">${I.list}<b>No expenses yet</b>Expenses you add to any envelope show up here.</div>`;
    return byMonth([...data.expenses.map(x => ({ k: "x", x })), ...data.moves.map(x => ({ k: "m", x }))],
      i => i.k === "x" ? expRow(i.x, true) : moveRow(i.x), i => i.x.ts);
  }

  // Search: every word has to match; closer matches and recent ones come first.
  function searchHTML() {
    const q = state.archQuery.trim(), now = Date.now();
    const charge = r => ({ title: r.merchant, note: "", env: null, cents: r.cents, ts: dateTs(r.date), plaidId: r.id, pending: r.pending });
    const items = [
      ...data.expenses.map(x => ({ k: "x", x, where: "archive" })),
      ...data.moves.map(x => ({ k: "m", x, where: "archive" })),
      ...bank.inbox.map(r => ({ k: "c", x: charge(r), r, where: "inbox" })),
      ...data.trash.map(t => t.type === "charge" ? { k: "c", x: charge(t.item), r: t.item, t, where: "trash" }
        : { k: t.type === "move" ? "m" : "x", x: t.item, t, where: "trash" }),
    ];
    const hits = [];
    for (const it of items) {
      const score = searchScore(it, q);
      if (score) hits.push({ it, rank: score / (1 + Math.max(0, now - it.x.ts) / (60 * 864e5)) });
    }
    if (!hits.length) return `<div class="empty" style="padding:28px 20px"><b>No matches</b></div>`;
    hits.sort((a, b) => b.rank - a.rank || b.it.x.ts - a.it.x.ts);
    return `<div class="group">${hits.map(({ it }) =>
      it.k === "c" ? chargeRow(it.r, it.where === "trash" ? "trash" : "inbox", it.where)
      : it.k === "m" ? moveRow(it.x, it.where === "trash" ? "trash" : "", it.where === "trash" ? "trash" : undefined)
      : expRow(it.x, true, it.where === "trash" ? "trash" : "", it.where === "trash" ? "trash" : undefined)).join("")}</div>`;
  }

  // ---------------------------------------------------------- search
  // Every word of the query has to match something about the entry: its
  // title, note, envelope, month/day/year, amount, or where it is. Words of 5+
  // letters allow a typo in titles, notes and envelope names (two for 8+
  // letters). A number next to a month name ("nov 18") is read as a day.
  // Each word scores how closely it matched: exact 3, start of a word 2,
  // inside a word 1.5, with a typo 1.
  function lev(a, b) {
    const m = a.length, n = b.length;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++)
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  function searchFields(it) {
    const x = it.x, d = new Date(x.ts), mi = d.getMonth(), D = d.getDate(), Y = d.getFullYear();
    const name = id => (envById(id) || {}).name || "";
    const text = (it.k === "m" ? [name(x.from), name(x.to), x.note, "move moved transfer"]
      : [x.title, x.note, name(x.env), x.cents < 0 ? "refund" : "expense", x.plaidId ? "imported" : "", x.pending ? "pending" : ""])
      .concat(it.where === "trash" ? "trash deleted" : it.where === "inbox" ? "inbox" : "").join(" ").toLowerCase().replace(/[’']/g, "");
    const words = text.split(/[^a-z0-9&]+/).filter(Boolean);
    const months = [MONTHS[mi].toLowerCase(), MONTHS[mi].slice(0, 3).toLowerCase()];
    const dates = [String(D), String(Y), `${mi + 1}/${D}`, `${pad(mi + 1)}/${pad(D)}`, `${mi + 1}/${D}/${Y}`, `${mi + 1}/${D}/${String(Y).slice(2)}`,
      `${mi + 1}/${Y}`, `${Y}-${pad(mi + 1)}`, `${Y}-${pad(mi + 1)}-${pad(D)}`];
    const a = Math.abs(x.cents) / 100;
    return { words, months, day: String(D), dates, amt: a.toFixed(2), whole: String(Math.floor(a)) };
  }
  function tokenScore(t, f, dayOnly) {
    t = t.replace(/[’']/g, "").replace(/^\$/, "").replace(/,/g, "");
    if (!t) return 1;
    if (/^\d+$/.test(t)) return (dayOnly ? f.day === t || f.dates.includes(t) && t.length === 4 : f.dates.includes(t) || f.whole === t || f.words.includes(t)) ? 3 : 0;
    if (/^\d*\.\d*$/.test(t)) return f.amt.startsWith(t.startsWith(".") ? f.whole + t : t) ? 3 : 0;
    if (/\d[\/-]/.test(t)) return f.dates.some(x => x === t || x.startsWith(t)) ? 3 : 0;
    let best = 0;
    for (const w of f.words) best = Math.max(best, w === t ? 3 : w.startsWith(t) ? 2 : t.length >= 3 && w.includes(t) ? 1.5 : 0);
    if (best) return best;
    if (t.length >= 3 && f.months.some(w => w.startsWith(t))) return 2;
    if (t.length >= 5) {
      const tol = t.length >= 8 ? 2 : 1;
      for (const w of f.words) if (lev(t, w) <= tol || (w.length > t.length && lev(t, w.slice(0, t.length)) <= tol)) return 1;
    }
    return 0;
  }
  const isMonth = t => t.length >= 3 && MONTHS.some(m => m.toLowerCase().startsWith(t));
  // 0 if any word doesn't match; otherwise the sum of the words' scores.
  function searchScore(it, q) {
    const f = searchFields(it), toks = q.toLowerCase().split(/\s+/).filter(Boolean);
    const dayOnly = toks.some(isMonth);
    let total = 0;
    for (const t of toks) { const v = tokenScore(t, f, dayOnly); if (!v) return 0; total += v; }
    return total;
  }
  document.addEventListener("input", e => {
    if (e.target.id !== "q") return;
    state.archQuery = e.target.value;
    const c = $(".search .clear"); if (c) c.hidden = !state.archQuery;
    const searching = !!state.archQuery.trim();
    $("#expSeg").hidden = searching;
    $("#archList").style.marginTop = searching ? "14px" : "";
    $("#archList").innerHTML = expListHTML();
  });
  document.addEventListener("keydown", e => { if (e.target.id === "q" && e.key === "Enter") e.target.blur(); });

  // ---------------------------------------------------------- chart
  // Draws a burn-down chart into `box`. rem[d] is what's left at the end of
  // day d (rem[0] = start of month). `bands` are optional colored stacks, each
  // with a `bottom` and `top` array. onDay(d) is called while scrubbing, and
  // onDay(null) when the finger lifts.
  function drawChart(box, { y, m, budget, rem, bands = [], color, onDay }) {
    const W = box.clientWidth || 315, H = 190;
    const days = daysIn(y, m), last = rem.length - 1;
    const tops = bands.length ? bands[bands.length - 1].top : [];
    const top = Math.max(budget, ...rem, ...tops, 100), bottom = Math.min(0, ...rem);
    // Labels at round steps ($1, 2, 2.5 or 5 × a power of ten), 3–6 of them.
    // The top follows the data (plus a little headroom) instead of rounding up
    // to the next step, which could leave an empty band above the chart.
    // Below zero gets whole steps, so small overspending doesn't squeeze its
    // label into the $0 line.
    let best = null;
    for (let mag = 1; mag <= 1e9; mag *= 10) for (const k of [1, 2, 2.5, 5]) {
      const step = k * mag * 100, lo = Math.floor(bottom / step) * step, n = Math.floor((top - lo) / step + 1e-9);
      if (n < 3 || n > 6) continue;
      const waste = bottom - lo, score = waste * 10 + Math.abs(n - 5) * step * 0.01;
      if (!best || score < best.score) best = { step, lo, score };
    }
    if (!best) best = { step: (top - bottom) / 4, lo: bottom };
    const minV = best.lo, maxV = top + (top - minV) * 0.04;
    const L = 46, R = 8, T = 10, B = 22, pw = W - L - R, ph = H - T - B;
    const X = d => L + d / days * pw, Y = v => T + (maxV - v) / (maxV - minV) * ph;
    const f = n => n.toFixed(1);
    const line = arr => arr.map((v, d) => `${f(X(d))},${f(Y(v))}`);

    let s = "";
    const ticks = [];
    for (let v = minV; v <= top + 1e-6; v += best.step) ticks.push(Math.round(v));
    for (const v of ticks) {
      s += `<line class="${v === 0 && minV < 0 ? "c-zero" : "c-grid"}" x1="${L}" x2="${W - R}" y1="${f(Y(v))}" y2="${f(Y(v))}"/>`;
      s += `<text class="c-lbl" x="${L - 6}" y="${f(Y(v) + 3.5)}" text-anchor="end">${fmt(v, true)}</text>`;
    }
    for (const d of [1, 8, 15, 22, days]) s += `<text class="c-lbl" x="${f(X(d))}" y="${H - 6}" text-anchor="middle">${d}</text>`;
    for (const b of bands)
      s += `<polygon class="c-band" style="fill:${b.color}" points="${line(b.top).join(" ")} ${line(b.bottom).reverse().join(" ")}"/>`;
    s += `<line class="c-ideal" x1="${f(X(0))}" y1="${f(Y(budget))}" x2="${f(X(days))}" y2="${f(Y(0))}"/>`;
    const pts = line(rem).join(" ");
    if (!bands.length) s += `<polygon class="c-area" points="${f(X(0))},${f(Y(0))} ${pts} ${f(X(last))},${f(Y(0))}"/>`;
    s += `<polyline class="c-line" points="${pts}"/>`;
    s += `<g id="scrub" style="display:none"><line class="c-scrub" id="sl" y1="${T}" y2="${T + ph}"/><circle class="c-dot" id="sd" r="5"/></g>`;
    s += `<circle class="c-dot" id="end" r="4.5" cx="${f(X(last))}" cy="${f(Y(rem[last]))}"/>`;
    const neg = rem[last] < 0;
    box.innerHTML = `<svg class="${neg ? "neg" : ""}" style="--line:${color}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;

    onDay(null);
    const svg = $("svg", box), g = $("#scrub", box), sl = $("#sl", box), sd = $("#sd", box), end = $("#end", box);
    const scrub = e => {
      const t = e.touches ? e.touches[0] : e;
      const x = t.clientX - svg.getBoundingClientRect().left;
      const d = Math.max(0, Math.min(last, Math.round((x - L) / pw * days)));
      g.style.display = ""; end.style.display = "none";
      sl.setAttribute("x1", X(d)); sl.setAttribute("x2", X(d));
      sd.setAttribute("cx", X(d)); sd.setAttribute("cy", Y(rem[d]));
      onDay(d);
      if (e.cancelable) e.preventDefault();
    };
    const stop = () => { g.style.display = "none"; end.style.display = ""; onDay(null); };
    svg.addEventListener("touchstart", scrub, { passive: false });
    svg.addEventListener("touchmove", scrub, { passive: false });
    svg.addEventListener("touchend", stop);
    svg.addEventListener("touchcancel", stop);
  }

  const lastDay = (y, m) => isCur(y, m) ? new Date().getDate() : daysIn(y, m);
  function dailyTotals(id, y, m) {
    const byDay = new Array(daysIn(y, m) + 1).fill(0), cnt = byDay.slice();
    for (const x of expensesFor(id, y, m)) { const d = new Date(x.ts).getDate(); byDay[d] += x.cents; cnt[d]++; }
    return { byDay, cnt };
  }

  // Every envelope in the month (History screen). The line is what's left
  // overall; above it, each envelope's spending so far is stacked in its color,
  // so the bands fill the gap between the line and the budget.
  function mountAllChart() {
    const box = $("#chart"); if (!box) return;
    const { y, m } = state.hist, last = lastDay(y, m), mon = MONTHS[m].slice(0, 3);
    const all = envelopesForMonth(y, m).map(e => {
      const { byDay } = dailyTotals(e.id, y, m), cum = [0];
      for (let d = 1; d <= last; d++) cum.push(cum[d - 1] + byDay[d]);
      return { e, cum, byDay };
    });
    const series = all.filter(s => shown(s.e.id));
    const budget = series.reduce((a, s) => a + budgetFor(s.e, y, m), 0);
    const rem = [];
    for (let d = 0; d <= last; d++) rem.push(budget - series.reduce((a, s) => a + s.cum[d], 0));
    let base = rem.slice();
    const bands = series.map(s => {
      const top = base.map((v, d) => v + Math.max(0, s.cum[d]));
      const b = { color: col(s.e), bottom: base, top };
      base = top;
      return b;
    });
    const readout = $("#readout"), chips = $("#chips");
    drawChart(box, {
      y, m, budget, rem, bands, color: "var(--label)",
      onDay: d => {
        const k = d === null ? last : d;
        readout.innerHTML =
          d === null ? `${isCur(y, m) ? "Today" : `${mon} ${last}`} · <b>${fmt(rem[last])}</b>` :
          d === 0 ? `Start · <b>${fmt(rem[0])}</b>` :
          `${mon} ${d} · <b>${fmt(rem[d])}</b>`;
        chips.innerHTML = all.map(s => legendRow(s.e, s.cum[k])).join("");
      },
    });
  }

  // The envelope list under the History charts works as filter chips. With
  // none picked, everything shows; tapping one shows only it; tapping more
  // adds them; tapping a picked one drops it (and with none left, everything
  // shows again).
  const shown = id => !state.only.size || state.only.has(id);
  const legendRow = (e, cents) => {
    const off = !shown(e.id);
    return `<button class="${off ? "off" : ""}" data-act="legend" data-id="${e.id}" aria-pressed="${!off}">
      <span class="chk" style="--c:${col(e)}">${off ? "" : I.tickW}</span><em>${esc(e.name)}</em><b>${fmt(cents)}</b></button>`;
  };

  // Calendar: each day shows a dot per envelope that had spending and the
  // day's total. Tap a day for its breakdown; tap it again for the month.
  function mountCalendar() {
    const box = $("#chart"); if (!box) return;
    const { y, m } = state.hist, days = daysIn(y, m), mon = MONTHS[m].slice(0, 3);
    const today = isCur(y, m) ? new Date().getDate() : 0;
    const future = d => isCur(y, m) && d > today;
    const all = envelopesForMonth(y, m).map(e => ({ e, byDay: dailyTotals(e.id, y, m).byDay }));
    const series = all.filter(s => shown(s.e.id));
    const dayTotal = d => series.reduce((a, s) => a + s.byDay[d], 0);
    const sel = state.calDay && state.calDay <= days ? state.calDay : null;

    // Dot area is proportional to the amount. The scale tops out at the
    // month's 90th-percentile envelope-day, so one huge payment (like rent)
    // gets the biggest dot without shrinking everything else to specks.
    // Each cell has a fixed dot box; if a busy day's dots don't fit, that
    // day's dots shrink together so nothing spills over.
    const cellW = ((box.clientWidth || 330) - 6 * 4) / 7;
    const BOX_W = Math.max(20, Math.floor(cellW - 8)), BOX_H = 30, GAP = 2, MIN_D = 4, MAX_D = Math.min(18, BOX_W);
    const amounts = [];
    for (const s of series) for (let d = 1; d <= days; d++) if (s.byDay[d]) amounts.push(Math.abs(s.byDay[d]));
    amounts.sort((a, b) => a - b);
    const peak = Math.max(1, amounts.length ? amounts[Math.floor((amounts.length - 1) * 0.9)] : 1);
    const diam = c => MIN_D + (MAX_D - MIN_D) * Math.sqrt(Math.min(1, Math.abs(c) / peak));
    function fit(ds) {
      for (let k = 1; k > 0.05; k *= 0.92) {
        const sz = ds.map(d => d * k), rows = [];
        let row = [], w = 0;
        for (const d of sz) {
          if (row.length && w + GAP + d > BOX_W) { rows.push(row); row = []; w = 0; }
          w += (row.length ? GAP : 0) + d; row.push(d);
        }
        rows.push(row);
        const h = rows.reduce((a, r) => a + Math.max(...r), 0) + GAP * (rows.length - 1);
        const wMax = Math.max(...rows.map(r => r.reduce((a, b) => a + b, 0) + GAP * (r.length - 1)));
        if (h <= BOX_H && wMax <= BOX_W) return sz;
      }
      return ds.map(() => 2);
    }
    const dotsFor = d => {
      const hits = series.filter(s => s.byDay[d]);
      const sz = fit(hits.map(s => diam(s.byDay[d])));
      return hits.map((s, i) => {
        const px = sz[i].toFixed(1), c = col(s.e);
        return s.byDay[d] > 0
          ? `<i style="width:${px}px;height:${px}px;background:${c}"></i>`
          : `<i style="width:${px}px;height:${px}px;box-shadow:inset 0 0 0 1.5px ${c}"></i>`;
      }).join("");
    };
    let g = ["S", "M", "T", "W", "T", "F", "S"].map(h => `<div class="cal-h">${h}</div>`).join("");
    for (let i = new Date(y, m, 1).getDay(); i > 0; i--) g += "<div></div>";
    for (let d = 1; d <= days; d++) {
      const hits = series.filter(s => s.byDay[d]), t = dayTotal(d);
      g += `<button class="cal-d${d === today ? " today" : ""}${d === sel ? " sel" : ""}${future(d) ? " future" : ""}" data-act="calday" data-id="${d}">
        <span class="n">${d}</span>
        <span class="dots" style="width:${BOX_W + 0.5}px;height:${BOX_H}px">${dotsFor(d)}</span>
        <span class="t">${hits.length ? fmt(t, true) : ""}</span></button>`;
    }
    box.innerHTML = `<div class="cal">${g}</div>`;
    const readout = $("#readout"), chips = $("#chips");
    if (sel) {
      const hits = all.filter(s => s.byDay[sel]);
      readout.innerHTML = `${mon} ${sel} · <b>${fmt(dayTotal(sel))}</b>`;
      chips.innerHTML = hits.length ? hits.map(s => legendRow(s.e, s.byDay[sel])).join("")
        : `<span class="none">No spending on ${mon} ${sel}.</span>`;
    } else {
      const monthTotal = s => s.byDay.reduce((a, v) => a + v, 0);
      readout.innerHTML = `${MONTHS[m]} · <b>${fmt(series.reduce((a, s) => a + monthTotal(s), 0))}</b>`;
      chips.innerHTML = all.map(s => legendRow(s.e, monthTotal(s))).join("");
    }
    // The tapped day's expenses (envelopes hidden in the legend are left out).
    const dl = $("#daylist");
    if (dl) {
      const exps = !sel ? [] : data.expenses.filter(x => {
        const d = new Date(x.ts);
        return d.getFullYear() === y && d.getMonth() === m && d.getDate() === sel && shown(x.env);
      }).sort((a, b) => b.ts - a.ts);
      dl.innerHTML = !sel ? "" : `<div class="section-title">${MONTHS[m]} ${sel}</div>` + (exps.length
        ? `<div class="group">${exps.map(x => expRow(x, true)).join("")}</div>`
        : `<div class="empty" style="padding:16px 20px">No expenses</div>`);
    }
  }

  function mountHist() {
    if (state.histView === "cal") mountCalendar();
    else if (state.histView === "area") mountBreakdown();
    else mountAllChart();
  }

  // Squarified treemap: rectangles for `vals` (largest first) filling the box,
  // each with area proportional to its value and as close to square as it can.
  function treemap(vals, x, y, w, h) {
    const total = vals.reduce((a, b) => a + b, 0), out = [];
    if (!total) return out;
    const areas = vals.map(v => v * w * h / total);
    const worst = (row, side) => {
      const s = row.reduce((a, b) => a + b, 0), mx = Math.max(...row), mn = Math.min(...row);
      return Math.max(side * side * mx / (s * s), s * s / (side * side * mn));
    };
    let i = 0;
    while (i < areas.length) {
      const side = Math.min(w, h), row = [areas[i]];
      let j = i + 1;
      while (j < areas.length && worst([...row, areas[j]], side) <= worst(row, side)) row.push(areas[j++]);
      const s = row.reduce((a, b) => a + b, 0);
      if (w >= h) { const cw = s / h; let yy = y; for (const a of row) { out.push({ x, y: yy, w: cw, h: a / cw }); yy += a / cw; } x += cw; w -= cw; }
      else { const rh = s / w; let xx = x; for (const a of row) { out.push({ x: xx, y, w: a / rh, h: rh }); xx += a / rh; } y += rh; h -= rh; }
      i = j;
    }
    return out;
  }

  // Breakdown: the month's spending as areas, one block per envelope split
  // into its merchants (expense titles). Tap an area for its expenses.
  function mountBreakdown() {
    const box = $("#chart"); if (!box) return;
    const { y, m } = state.hist, W = box.clientWidth || 315, H = 260;
    // Areas are merchants (expense titles). Expenses without a real merchant
    // (untitled, or titled like their envelope) go into the envelope's Misc.
    const MISC = "~misc";
    const merchantOf = (x, e) => {
      const k = merchantKey(x.title);
      return !k || k === "expense" || k === "refund" || k === merchantKey(e.name) ? MISC : k;
    };
    const all = envelopesForMonth(y, m).map(e => {
      const by = new Map();
      for (const x of expensesFor(e.id, y, m)) {
        const k = merchantOf(x, e);
        if (!by.has(k)) by.set(k, { k, name: k === MISC ? "Misc." : x.title, cents: 0, keys: new Set([k]) });
        by.get(k).cents += x.cents;
      }
      // Refunds net against their merchant; whatever is left above zero is drawn.
      const groups = [...by.values()];
      return { e, merchants: groups.filter(g => g.cents > 0), net: groups.reduce((a, g) => a + g.cents, 0) };
    });
    // Merchants under 1.5% of the month's spending are too small to label: two
    // or more of them in an envelope are folded into its Misc.
    const monthTotal = all.reduce((a, s) => a + s.merchants.reduce((b, g) => b + g.cents, 0), 0);
    for (const s of all) {
      const tiny = s.merchants.filter(g => g.k !== MISC && g.cents < monthTotal * 0.015);
      const misc = s.merchants.find(g => g.k === MISC);
      if (tiny.length >= 2 || (tiny.length && misc)) {
        const into = misc || { k: MISC, name: "Misc.", cents: 0, keys: new Set([MISC]) };
        for (const g of tiny) { into.cents += g.cents; g.keys.forEach(k => into.keys.add(k)); }
        s.merchants = s.merchants.filter(g => !tiny.includes(g) && g !== misc).concat(into);
      }
      s.merchants.sort((a, b) => b.cents - a.cents);
      s.cents = s.merchants.reduce((a, g) => a + g.cents, 0);
    }
    const series = all.filter(s => shown(s.e.id) && s.cents > 0).sort((a, b) => b.cents - a.cents);
    const total = series.reduce((a, s) => a + s.cents, 0);
    const sel = state.areaSel;
    let cells = "";
    treemap(series.map(s => s.cents), 0, 0, W, H).forEach((r, i) => {
      const s = series[i], G = 1.5, g2 = 0.75;
      treemap(s.merchants.map(g => g.cents), r.x + G, r.y + G, Math.max(0, r.w - 2 * G), Math.max(0, r.h - 2 * G)).forEach((c, j) => {
        const g = s.merchants[j], id = `${s.e.id}|${g.k}`;
        const w = Math.max(0, c.w - 2 * g2), h = Math.max(0, c.h - 2 * g2), label = w >= 46 && h >= 26, amt = label && h >= 42;
        cells += `<button class="tm-cell${sel && sel !== id ? " dim" : ""}${sel === id ? " sel" : ""}" data-act="area" data-id="${esc(id)}"
          style="left:${(c.x + g2).toFixed(1)}px;top:${(c.y + g2).toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;background:${col(s.e)};opacity:${(1 - Math.min(j, 4) * 0.12).toFixed(2)}"
          aria-label="${esc(g.name)} ${fmt(g.cents)}">${label ? `<span>${esc(g.name)}</span>${amt ? `<small>${fmt(g.cents, true)}</small>` : ""}` : ""}</button>`;
      });
    });
    box.innerHTML = total ? `<div class="tm" style="height:${H}px">${cells}</div>`
      : `<div class="empty" style="padding:28px 20px">No spending in ${MONTHS[m]}.</div>`;

    const readout = $("#readout"), chips = $("#chips"), dl = $("#daylist");
    const [envId, key] = sel ? sel.split("|") : [];
    const pick = sel && series.find(s => s.e.id === envId), g = pick && pick.merchants.find(x => x.k === key);
    if (!g) state.areaSel = null;
    readout.innerHTML = g ? `${esc(g.name)} · <b>${fmt(g.cents)}</b>` : `${MONTHS[m]} · <b>${fmt(total)}</b>`;
    // Like tapping a calendar day: the list shows just what's picked.
    chips.innerHTML = g ? legendRow(pick.e, g.cents) : all.map(s => legendRow(s.e, s.net)).join("");
    if (dl) {
      const exps = !g ? [] : expensesFor(envId, y, m).filter(x => g.keys.has(merchantOf(x, pick.e))).sort((a, b) => b.ts - a.ts);
      dl.innerHTML = !g ? "" : `<div class="section-title">${dot(pick.e)}${esc(g.name)}</div><div class="group">${exps.map(x => expRow(x, false)).join("")}</div>`;
    }
  }

  // ---------------------------------------------------------- bank (Plaid)
  // The page never talks to Plaid directly: it asks the Scriptable side,
  // which holds the keys in the Keychain, and merges what comes back.
  const bank = data.bank;
  // The Trash keeps things for 30 days.
  const TRASH_DAYS = 30;
  {
    const keep = data.trash.filter(t => (t.trashedAt || 0) > Date.now() - TRASH_DAYS * 864e5);
    if (keep.length !== data.trash.length || trashMoved) { data.trash = keep; save(); }
  }
  const trashEntry = id => data.trash.find(t => t.item.id === id);
  // A trashed charge, or a trashed expense that came from it.
  const trashedFrom = plaidId => data.trash.find(t => t.type === "charge" ? t.item.id === plaidId : t.item.plaidId === plaidId);
  const bankState = { configured: false, syncing: false, ready: false, pending: null };
  const merchantKey = s => String(s || "").toLowerCase().replace(/\s+/g, " ").trim();
  const monthStart = () => { const { y, m } = nowYM(); return `${y}-${pad(m + 1)}-01`; };
  const dateTs = s => { const [Y, M, D] = s.split("-").map(Number); return new Date(Y, M - 1, D, 12).getTime(); };
  const bankItem = id => bank.items.find(i => i.item_id === id);
  const plaidMsg = e => (e && e.error_message) || "Something went wrong talking to Plaid.";
  const needsLogin = code => ["ITEM_LOGIN_REQUIRED", "PENDING_EXPIRATION", "PENDING_DISCONNECT", "NO_TOKEN",
    "OAUTH_INVALID_TOKEN", "OAUTH_CONSENT_EXPIRED", "INVALID_ACCESS_TOKEN"].includes(code);
  const ago = ts => {
    if (!ts) return "never";
    const s = Math.round((Date.now() - ts) / 1000);
    return s < 60 ? "just now" : s < 3600 ? `${Math.round(s / 60)} min ago` : s < 86400 ? `${Math.round(s / 3600)} hr ago` : `${Math.round(s / 86400)} d ago`;
  };
  const acctLabel = (it, id) => { const a = it && it.accounts[id]; return a ? `${a.name}${a.mask ? " ••" + a.mask : ""}` : ""; };
  const isCardPayment = (it, t) => {
    const a = it.accounts[t.account_id];
    return a && a.type === "credit" && t.cents < 0 && /^(LOAN_PAYMENTS|TRANSFER_IN)\//.test(t.pfc || "");
  };

  // Fold one item's sync result into the app's data. Returns counts.
  function mergeSync(it, res) {
    const n = { inbox: 0, auto: 0, trashed: 0, removed: 0, skipped: 0 };
    for (const a of res.accounts || []) it.accounts[a.account_id] = { name: a.name, mask: a.mask, type: a.type };
    const upsert = (t, modified) => {
      if (t.date < it.since) { n.skipped++; return; }
      if (isCardPayment(it, t)) { n.skipped++; return; }
      // A posted transaction replacing its pending version.
      if (t.pending_id) {
        const ex = data.expenses.find(x => x.plaidId === t.pending_id);
        if (ex) {
          if (ex.cents === ex.plaidCents) ex.cents = t.cents;
          ex.plaidId = t.id; ex.plaidCents = t.cents;
          if (t.pending) ex.pending = true; else delete ex.pending;
          return;
        }
        const k = bank.inbox.findIndex(x => x.id === t.pending_id);
        if (k >= 0) bank.inbox.splice(k, 1);
        if (bank.ignored.includes(t.pending_id)) {
          bank.ignored.push(t.id);
          const tr = trashedFrom(t.pending_id);
          if (tr && tr.type === "charge") Object.assign(tr.item, { id: t.id, cents: t.cents, date: t.date, pending: t.pending });
          else if (tr) { tr.item.plaidId = t.id; delete tr.item.pending; }
          return;
        }
      }
      if (bank.ignored.includes(t.id)) {
        const tr = trashedFrom(t.id);
        if (tr && tr.type === "charge") Object.assign(tr.item, { merchant: t.merchant, cents: t.cents, date: t.date, pending: t.pending });
        return;
      }
      const ex = data.expenses.find(x => x.plaidId === t.id);
      if (ex) {
        if (modified && ex.cents === ex.plaidCents) ex.cents = t.cents;
        ex.plaidCents = t.cents;
        if (t.pending) ex.pending = true; else delete ex.pending;
        return;
      }
      const row = { id: t.id, item_id: it.item_id, account_id: t.account_id, merchant: t.merchant, cents: t.cents, date: t.date, pending: t.pending };
      const k = bank.inbox.findIndex(x => x.id === t.id);
      if (k >= 0) { bank.inbox[k] = row; return; }
      const ruled = bank.rules[merchantKey(t.merchant)], env = ruled && envById(ruled);
      if (ruled === "trash") { bank.ignored.push(t.id); data.trash.push({ type: "charge", item: row, trashedAt: Date.now() }); n.trashed++; }
      else if (env && !env.deleted) { addFromBank(row, env.id); n.auto++; }
      else { bank.inbox.push(row); n.inbox++; }
    };
    (res.added || []).forEach(t => upsert(t, false));
    (res.modified || []).forEach(t => upsert(t, true));
    for (const id of res.removed || []) {
      const k = bank.inbox.findIndex(x => x.id === id);
      if (k >= 0) bank.inbox.splice(k, 1);
      data.trash = data.trash.filter(x => x !== trashedFrom(id));
      const before = data.expenses.length;
      data.expenses = data.expenses.filter(x => x.plaidId !== id);
      n.removed += before - data.expenses.length;
    }
    if (res.next_cursor) it.cursor = res.next_cursor;
    it.lastSync = Date.now(); it.error = null;
    return n;
  }

  function addFromBank(row, envId) {
    data.expenses.push({ id: uid(), env: envId, cents: row.cents, title: row.merchant, note: "", ts: dateTs(row.date), plaidId: row.id, plaidCents: row.cents,
      ...(row.pending ? { pending: true } : {}) });
  }

  async function syncBank(manual) {
    if (!bankState.configured || bankState.syncing) return;
    const items = bank.items.filter(i => !i.disabled && (!i.error || !needsLogin(i.error.error_code) || manual));
    if (!items.length) { if (manual) toast("Nothing to sync"); return; }
    bankState.syncing = true; if (state.tab === "arch") render();
    try {
      const results = await plaid("sync", { items: items.map(i => ({ item_id: i.item_id, cursor: i.cursor })) });
      const total = { inbox: 0, auto: 0, trashed: 0, removed: 0 };
      let notReady = false;
      for (const r of results) {
        const it = bankItem(r.item_id); if (!it) continue;
        if (r.error) { it.error = r.error; continue; }
        const c = mergeSync(it, r);
        total.inbox += c.inbox; total.auto += c.auto; total.trashed += c.trashed; total.removed += c.removed;
        if (!r.next_cursor && !r.added.length) notReady = true;
      }
      save();
      const parts = [];
      if (total.inbox) parts.push(`${total.inbox} new to sort`);
      if (total.auto) parts.push(`${total.auto} sorted automatically`);
      if (total.trashed) parts.push(`${total.trashed} sent to Trash`);
      if (total.removed) parts.push(`${total.removed} cancelled charge${total.removed > 1 ? "s" : ""} removed`);
      if (parts.length) toast(parts.join(" · "));
      else if (manual) toast(notReady ? "Plaid is still fetching — try again in a minute" : "Up to date");
    } catch (e) { if (manual) toast(plaidMsg(e)); }
    finally { bankState.syncing = false; render(); }
  }

  async function connectBank(itemId) {
    toast(itemId ? "Opening sign-in…" : "Opening Plaid…");
    try {
      const r = await plaid("connect", { itemId });
      afterConnect(r, itemId);
    } catch (e) { toast(plaidMsg(e)); }
  }
  function afterConnect(r, itemId) {
    if (r.pending) { bankState.pending = r; render(); return; }
    bankState.pending = null;
    if (r.cancelled) { toast("Connection cancelled"); render(); return; }
    if (r.updated) {
      const it = bankItem(itemId); if (it) it.error = null;
      save(); toast("Reconnected"); syncBank(); return;
    }
    if (r.item_id) {
      if (!bankItem(r.item_id)) {
        const accounts = {};
        for (const a of r.accounts || []) accounts[a.account_id] = { name: a.name, mask: a.mask, type: a.type };
        bank.items.push({ item_id: r.item_id, name: r.name, since: monthStart(), cursor: "", accounts, lastSync: 0, error: null });
      }
      save(); toast(`Connected ${r.name}`);
      state.tab = "arch"; state.expView = "inbox"; render();
      setTimeout(() => syncBank(true), 1500);
    }
  }
  async function finishPending() {
    const p = bankState.pending; if (!p) return;
    try { afterConnect(await plaid("finish", { linkToken: p.linkToken, itemId: p.itemId }), p.itemId); }
    catch (e) { toast(plaidMsg(e)); }
  }

  // Inbox sub-tab: set-up prompts until a bank is connected, then the charges.
  function inboxListHTML() {
    if (!bankState.ready) return `<div class="empty">Loading…</div>`;
    if (!bankState.configured) return `<div class="empty">${I.bank}<b>Import from your bank</b>
      Connect your card through Plaid and new charges will show up here to sort into envelopes.<br>
      <button class="pill" data-act="plaidkeys">Set Up Plaid</button></div>`;
    if (!bank.items.length) return pendingBanner() + `<div class="empty">${I.bank}<b>Connect your card</b>
      <button class="pill" data-act="bankconnect">Connect a Card</button></div>`;
    return pendingBanner() + sortListHTML();
  }
  const pendingBanner = () => bankState.pending ? `<div class="banner">
      <div><b>Finished signing in?</b>Plaid didn't report back yet.</div>
      <button class="pill small" data-act="bankfinish">Check Again</button></div>` : "";

  // Rows under month headings, newest first. tsOf gives a row's time.
  function byMonth(rows, rowHTML, tsOf) {
    const groups = [];
    for (const r of rows.slice().sort((a, b) => tsOf(b) - tsOf(a))) {
      const d = new Date(tsOf(r)), k = keyOf(d.getFullYear(), d.getMonth());
      if (!groups.length || groups[groups.length - 1].k !== k) groups.push({ k, d, rows: [] });
      groups[groups.length - 1].rows.push(r);
    }
    return groups.map((g, i) => `<div class="section-title"${i ? "" : ' style="margin-top:4px"'}>${MONTHS[g.d.getMonth()]} ${g.d.getFullYear()}</div>
      <div class="group">${g.rows.map(rowHTML).join("")}</div>`).join("");
  }
  // One imported charge (Inbox, Trash, search).
  function chargeRow(r, kind, where) {
    const acts = rightActs(kind, r.cents);
    return `<div class="swipe" data-id="${esc(r.id)}" data-kind="${kind}"${acts ? ` data-right="${acts}"` : ""}>${front(acts, r.id)}${behind(kind, "inboxdel", r.id)}
      <div class="swipe-body${r.pending ? " pend" : ""}" data-act="${kind === "trash" ? "trashitem" : "sort"}" data-id="${esc(r.id)}">
        <div class="main"><div class="name" style="font-weight:400">${esc(r.merchant)}</div>
        <div class="meta">${metaLine({ imported: true, pending: r.pending, ts: dateTs(r.date), where })}</div></div>
        <div class="amt ${r.cents < 0 ? "green" : ""}">${r.cents < 0 ? "+" + fmt(-r.cents) : fmt(r.cents)}</div>
        <span class="disclosure">${I.disc}</span></div></div>`;
  }

  // Trash sub-tab: deleted charges, expenses and moves for 30 days. Swipe left
  // to restore; tap for more.
  const trashTs = t => t.type === "charge" ? dateTs(t.item.date) : t.item.ts;
  function trashListHTML() {
    if (!data.trash.length) return `<div class="empty" style="padding:28px 20px">${I.trash}<b>Trash is empty</b></div>`;
    return byMonth(data.trash, t => t.type === "charge" ? chargeRow(t.item, "trash") : t.type === "move" ? moveRow(t.item, "trash") : expRow(t.item, true, "trash"), trashTs);
  }

  // Settings → Banks: every connection with its accounts under it. Tap either
  // for the bank's page.
  const acctType = t => ({ credit: "Credit card", depository: "Bank account", loan: "Loan", investment: "Investment" })[t] || "Account";
  function bankStatus(it) {
    if (it.disabled) return { text: "Not importing", bad: false };
    if (it.error) return { text: needsLogin(it.error.error_code) ? "Needs you to sign in again" : it.error.error_message || "Sync failed", bad: true };
    return { text: `Synced ${ago(it.lastSync)}`, bad: false };
  }
  function banksHTML() {
    return bank.items.map(it => {
      const st = bankStatus(it);
      return `<div class="group bank-card${it.disabled ? " paused" : ""}">
        <button class="conn" data-act="bank" data-id="${it.item_id}"><span class="bank-ico">${I.bank}</span>
          <div class="main"><div class="name">${esc(it.name)}</div><div class="meta ${st.bad ? "neg" : ""}">${esc(st.text)}</div></div>
          <span class="disclosure">${I.disc}</span></button>
        ${Object.values(it.accounts).map(a => `<button class="acct" data-act="bank" data-id="${it.item_id}">
          <span class="acct-ico">${I.card}</span><div class="main"><div class="acct-name">${esc(a.name)}</div><div class="meta">${acctType(a.type)}${a.mask ? " ••" + esc(a.mask) : ""}</div></div>
          <span class="disclosure">${I.disc}</span></button>`).join("")}
      </div>`;
    }).join("") + `<button class="add-btn" data-act="bankconnect">Connect Another</button>`;
  }

  // One bank: its accounts, importing on/off, reconnect and disconnect.
  function bankSheet(id) {
    const it = bankItem(id); if (!it) return;
    const st = bankStatus(it), bad = !it.disabled && it.error && needsLogin(it.error.error_code);
    const [, sm, sd] = (it.since || "").split("-").map(Number);
    const waiting = acc => bank.inbox.filter(x => x.item_id === id && x.account_id === acc).length;
    const { sheet, close } = openSheet(`
      <div class="sheet-head"><span></span><div class="sheet-title">${esc(it.name)}</div><button class="link bold" id="done">Done</button></div>
      <div class="group"><div class="conn"><span class="bank-ico">${I.bank}</span><div class="main">
        <div class="name">${esc(it.name)}</div><div class="meta ${st.bad ? "neg" : ""}">${esc(st.text)}</div>
        ${sm ? `<div class="meta">Charges from ${MONTHS[sm - 1].slice(0, 3)} ${sd} on</div>` : ""}</div></div></div>
      <div class="form-title">Accounts</div>
      <div class="group">${Object.entries(it.accounts).map(([acc, a]) => `<div class="conn"><div class="main">
        <div class="acct-name">${esc(a.name)}</div>
        <div class="meta">${acctType(a.type)}${a.mask ? " ••" + esc(a.mask) : ""}${waiting(acc) ? ` · ${waiting(acc)} to sort` : ""}</div></div></div>`).join("")
        || `<div class="conn"><div class="meta">None yet</div></div>`}</div>
      <label class="toggle" style="margin-top:22px"><span>Import New Charges</span><input type="checkbox" id="on" ${it.disabled ? "" : "checked"}><i></i></label>
      ${bad ? `<button class="add-btn" id="reconnect">Reconnect</button>` : ""}
      <button class="danger-btn" id="unlink" style="margin-top:14px">Disconnect</button>`);
    $("#done", sheet).onclick = close;
    $("#on", sheet).onchange = e => {
      if (e.target.checked) delete it.disabled; else it.disabled = true;
      save(); render();
      if (!it.disabled) syncBank(false);
    };
    if (bad) $("#reconnect", sheet).onclick = () => { close(); connectBank(id); };
    $("#unlink", sheet).onclick = () => { close(); setTimeout(() => confirmUnlink(id), 250); };
  }

  // Imported charges waiting for an envelope, under a warning if a bank
  // needs signing in again.
  function sortListHTML() {
    const broken = bank.items.filter(it => !it.disabled && it.error && needsLogin(it.error.error_code));
    const warn = broken.length ? `<div class="banner">
        <div><b>${esc(broken[0].name)}</b>${broken.length > 1 ? `and ${broken.length - 1} more need` : "Needs"} you to sign in again.</div>
        <button class="pill small" data-act="bankreconnect" data-id="${broken[0].item_id}">Reconnect</button></div>` : "";
    if (!bank.inbox.length) return warn + `<div class="empty" style="padding:28px 20px">${I.check}<b>All caught up</b></div>`;
    return warn + byMonth(bank.inbox, r => chargeRow(r, "inbox"), r => dateTs(r.date));
  }

  function confirmUnlink(id) {
    const it = bankItem(id); if (!it) return;
    const { sheet, close } = openSheet(`
      <div class="as-group"><div class="as-msg"><b>Disconnect ${esc(it.name)}?</b>Charges already sorted stay in your envelopes. Plaid's free plan won't give this connection slot back.</div>
      <button class="as-btn danger" id="yes">Disconnect</button></div>
      <button class="as-btn cancel" id="no">Cancel</button>`, "as");
    $("#no", sheet).onclick = close;
    $("#yes", sheet).onclick = async () => {
      close();
      try { await plaid("remove", { itemId: id }); } catch (e) {}
      bank.items = bank.items.filter(i => i.item_id !== id);
      bank.inbox = bank.inbox.filter(x => x.item_id !== id);
      save(); render(); toast("Disconnected");
    };
  }

  // Pull down at the top of Expenses to sync.
  (function pullToRefresh() {
    const ind = document.createElement("div");
    ind.id = "ptr"; ind.innerHTML = I.spinner;
    document.body.appendChild(ind);
    let p = null;
    const can = () => state.tab === "arch" && bankState.configured && bank.items.length && !bankState.syncing;
    const show = (d, spin) => {
      ind.style.transform = `translate(-50%, ${Math.min(d, 90) * 0.6 - 40}px) rotate(${spin ? 0 : d * 3}deg)`;
      ind.style.opacity = Math.min(1, d / 70);
      ind.classList.toggle("spin", !!spin);
    };
    const hide = () => { ind.style.transition = "transform .25s, opacity .25s"; show(0); view.style.transition = "transform .25s"; view.style.transform = ""; };
    window.__ptrDone = hide;
    document.addEventListener("touchstart", e => {
      if (!can() || scrollY > 0 || e.target.closest(".layer:not(.closing)")) return;
      p = { x: e.touches[0].clientX, y: e.touches[0].clientY, d: 0, dir: null };
      ind.style.transition = "none"; view.style.transition = "none";
    }, { passive: true });
    document.addEventListener("touchmove", e => {
      if (!p) return;
      const d = e.touches[0].clientY - p.y, dx = e.touches[0].clientX - p.x;
      if (!p.dir && (Math.abs(dx) > 8 || Math.abs(d) > 8)) p.dir = Math.abs(dx) > Math.abs(d) ? "h" : "v";
      if (p.dir === "h") { p = null; hide(); return; }
      if (d <= 0) { p.d = 0; show(0); view.style.transform = ""; return; }
      p.d = d;
      if (e.cancelable) e.preventDefault();
      view.style.transform = `translateY(${Math.min(d, 120) * 0.45}px)`;
      show(d);
    }, { passive: false });
    const end = () => {
      if (!p) return;
      const go = p.d > 70; p = null;
      if (!go) { hide(); return; }
      suppressUntil = Date.now() + 350;
      ind.style.transition = "transform .2s"; show(90, true);
      view.style.transition = "transform .2s"; view.style.transform = "translateY(40px)";
      syncBank(true).finally(hide);
    };
    document.addEventListener("touchend", end);
    document.addEventListener("touchcancel", end);
  })();

  // Put an imported charge in an envelope or the Trash; the switch makes
  // that the rule for the merchant (and applies it to its other waiting charges).
  function sortSheet(id) {
    const r = bank.inbox.find(x => x.id === id); if (!r) return;
    const envs = active();
    const key = merchantKey(r.merchant);
    let remember = false;
    const [Y, M, D] = r.date.split("-").map(Number);
    const { sheet, close } = openSheet(`
      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>
        <div class="sheet-title">${esc(r.merchant)}</div><span></span></div>
      <div class="amount" style="font-size:44px">${r.cents < 0 ? "+" + fmt(-r.cents) : fmt(r.cents)}</div>
      <div class="after">${MONTHS[M - 1]} ${D}${r.pending ? " · Pending" : ""}${acctLabel(bankItem(r.item_id), r.account_id) ? " · " + esc(acctLabel(bankItem(r.item_id), r.account_id)) : ""}</div>
      <div class="form-title" style="margin-top:4px">Put it in</div>
      ${envs.length ? `<div class="group pickenv">${envs.map(e => `<button data-env="${e.id}">${dot(e)}<span>${esc(e.name)}</span>${I.disc}</button>`).join("")}</div>`
        : `<div class="empty" style="padding:16px">Create an envelope first.</div>`}
      <label class="toggle"><span>Always do this for “${esc(r.merchant)}”</span><input type="checkbox" id="remember"><i></i></label>
      <button class="danger-btn" id="totrash" style="margin-top:14px">Move to Trash</button>`);
    $("#cancel", sheet).onclick = close;
    $("#remember", sheet).onchange = e => { remember = e.target.checked; };
    sheet.addEventListener("click", e => {
      const b = e.target.closest("[data-env]"); if (!b) return;
      const env = envById(b.dataset.env);
      addFromBank(r, env.id);
      bank.inbox = bank.inbox.filter(x => x.id !== id);
      let extra = 0;
      if (remember) {
        bank.rules[key] = env.id; bank.ruleNames[key] = r.merchant;
        // Sort any other waiting charges from the same merchant too.
        for (const o of bank.inbox.filter(x => merchantKey(x.merchant) === key)) { addFromBank(o, env.id); extra++; }
        bank.inbox = bank.inbox.filter(x => merchantKey(x.merchant) !== key);
      }
      save(); close(); render();
      toast(`${r.merchant} → ${env.name}${extra ? ` (+${extra} more)` : ""}`);
    });
    $("#totrash", sheet).onclick = () => {
      trashCharge(id);
      let extra = 0;
      if (remember) {
        bank.rules[key] = "trash"; bank.ruleNames[key] = r.merchant;
        for (const o of bank.inbox.filter(x => merchantKey(x.merchant) === key)) { trashCharge(o.id); extra++; }
      }
      save(); close(); render();
      toast(`Moved to Trash${extra ? ` (+${extra} more)` : ""}`);
    };
  }

  // ---------------------------------------------------------- settings
  function settingsSheet() {
    const nRules = () => Object.keys(bank.rules).length || "";
    const { sheet, close, live } = openSheet(`
      <div class="sheet-head"><span></span><div class="sheet-title">Settings</div><button class="link bold" id="done">Done</button></div>
      <div class="form-title" style="margin-top:6px">Envelopes and widgets show</div>
      <div class="seg" style="margin:0"><button data-bars="left" class="${barsSpent() ? "" : "on"}">Money Left</button><button data-bars="spent" class="${barsSpent() ? "on" : ""}">Money Spent</button></div>
      <div class="form-title">Bank</div>
      <div class="group">
        <button class="set-row" id="banks"><span>Banks</span><span class="val" id="nbanks">${bank.items.length || ""}</span>${I.disc}</button>
        <button class="set-row" id="keys"><span>Plaid Keys</span><span class="val" id="keysval">${bankState.configured ? "Saved" : "Not set"}</span>${I.disc}</button>
        <button class="set-row" id="rules"><span>Remembered Merchants</span><span class="val" id="nrules">${nRules()}</span>${I.disc}</button>
      </div>
      <div class="form-title">Payment requests</div>
      <div class="group"><button class="set-row" id="pay"><span>Request With</span><span class="val" id="payval">${payName()}</span>${I.disc}</button></div>
      <div class="version">Gudget v${esc(VER)}</div>`);
    const refresh = () => {
      $("#payval", sheet).textContent = payName();
      $("#nbanks", sheet).textContent = bank.items.length || "";
      $("#keysval", sheet).textContent = bankState.configured ? "Saved" : "Not set";
      $("#nrules", sheet).textContent = nRules();
    };
    live(refresh);
    $("#done", sheet).onclick = close;
    $("#banks", sheet).onclick = () => banksSheet();
    $("#pay", sheet).onclick = () => paymentsSheet();
    $("#keys", sheet).onclick = () => plaidKeysSheet(refresh);
    $("#rules", sheet).onclick = () => merchantsSheet(refresh);
    sheet.addEventListener("click", e => {
      const b = e.target.closest("[data-bars]"); if (!b) return;
      if (b.dataset.bars === "spent") data.settings.bars = "spent"; else delete data.settings.bars;
      sheet.querySelectorAll("[data-bars]").forEach(x => x.classList.toggle("on", x === b));
      save(); render();
    });
  }

  const payName = () => { const c = payCfg(); return c ? c.svc.name : "Off"; };

  // Settings → Request With: a name for each app, one of them in use.
  function paymentsSheet() {
    const p = data.settings.pay || (data.settings.pay = { use: null, names: {} });
    p.names = p.names || {};
    const { sheet, dismiss, guard } = openSheet(`
      <div class="sheet-head"><span></span><div class="sheet-title">Request With</div><button class="link bold" id="done">Done</button></div>
      <div class="group" style="margin-top:6px">
        ${Object.entries(PAY).map(([k, v]) => `<div class="pay-row" data-use="${k}" role="button">
          <span class="pay-chip" style="background:${v.color}">${payMark(k)}</span><span class="pay-name">${v.name}</span>
          <input data-name="${k}" value="${esc(p.names[k] || "")}" placeholder="${v.hint}" aria-label="${v.name} ${v.hint}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done">
          <i class="tick"></i></div>`).join("")}
        <div class="pay-row" data-use="" role="button"><span class="pay-off">Off</span><i class="tick"></i></div>
      </div>`);
    // The app in use needs a username before the sheet can close.
    const ok = () => !p.use || !!p.names[p.use];
    const ticks = () => {
      sheet.querySelectorAll("[data-use]").forEach(b => { $(".tick", b).innerHTML = (p.use || "") === b.dataset.use ? I.tick : ""; });
      sheet.querySelectorAll("[data-name]").forEach(i => i.classList.toggle("need", i.dataset.name === p.use && !i.value.trim()));
      $("#done", sheet).disabled = !ok();
    };
    ticks();
    guard(ok, () => { const i = $(`[data-name="${p.use}"]`, sheet); if (i) i.focus(); });
    $("#done", sheet).onclick = dismiss;
    sheet.addEventListener("click", e => {
      const b = e.target.closest("[data-use]"); if (!b || e.target.closest("input")) return;
      p.use = b.dataset.use || null;
      ticks(); save(); render();
      const input = p.use && $(`[data-name="${p.use}"]`, sheet);
      if (input && !input.value.trim()) input.focus();
    });
    sheet.addEventListener("input", e => {
      const k = e.target.dataset.name; if (!k) return;
      const v = e.target.value.trim();
      if (v) p.names[k] = v; else delete p.names[k];
      ticks(); save(); render();
    });
    sheet.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.dataset.name) e.target.blur(); });
  }

  // A payment request for an amount: pick the share (all, half, a third),
  // then share the message or copy the link.
  function requestSheet({ cents, title }) {
    const c0 = payCfg(); if (!c0) return;
    const { sheet, close } = openSheet(`
      <div class="sheet-head"><button class="link" id="cancel">Cancel</button><div class="sheet-title">Request</div><span></span></div>
      <div class="pay-mark" style="background:${c0.svc.color}">${payMark(c0.key)}</div>
      <div class="amount" id="ramtshow" style="font-size:40px"></div>
      <div class="after">${c0.svc.name} · ${esc(c0.user)}</div>
      <div class="seg" style="margin:4px 0 0"><button data-part="1" class="on">All</button><button data-part="2">Half</button><button data-part="3">A Third</button></div>
      <div class="form">
        <label><span>Amount</span><input id="ramt" inputmode="decimal" autocomplete="off"></label>
        <label><span>For</span><input id="rnote" value="${esc(title)}" maxlength="60" autocomplete="off" enterkeyhint="done"></label>
      </div>
      <div class="link-preview" id="rlink"></div>
      <button class="add-btn" id="share">Share Request</button>
      <button class="add-btn" id="copy" style="margin-top:10px">Copy Link</button>`);
    const amt = $("#ramt", sheet), note = $("#rnote", sheet);
    const setAmt = c => { amt.value = (c / 100).toFixed(2); };
    const cur = () => parseCents(amt.value) || 0;
    const link = () => c0.svc.link(c0.user, cur(), note.value.trim());
    const message = () => `${note.value.trim() ? note.value.trim() + " · " : ""}${fmt(cur())}\n${link()}`;
    const update = () => {
      $("#ramtshow", sheet).textContent = fmt(cur());
      $("#rlink", sheet).textContent = link();
      $("#share", sheet).disabled = $("#copy", sheet).disabled = !cur();
    };
    setAmt(cents); update();
    sheet.addEventListener("click", e => {
      const b = e.target.closest("[data-part]"); if (!b) return;
      sheet.querySelectorAll("[data-part]").forEach(x => x.classList.toggle("on", x === b));
      setAmt(Math.round(cents / Number(b.dataset.part))); update();
    });
    amt.addEventListener("input", () => { sheet.querySelectorAll("[data-part]").forEach(x => x.classList.remove("on")); update(); });
    note.addEventListener("input", update);
    $("#cancel", sheet).onclick = close;
    $("#share", sheet).onclick = () => { post({ type: "share", text: message() }); close(); };
    $("#copy", sheet).onclick = () => { post({ type: "copy", text: link() }); close(); toast("Link copied"); };
  }

  // Settings → Banks: every connection with its accounts. Tap one for its page.
  function banksSheet() {
    const body = () => {
      if (!bankState.configured) return `<div class="empty">${I.bank}<b>No banks connected</b>Add your Plaid keys first.<br>
        <button class="pill" data-act="plaidkeys">Set Up Plaid</button></div>`;
      if (!bank.items.length) return pendingBanner() + `<div class="empty">${I.bank}<b>No banks connected</b>
        <button class="pill" data-act="bankconnect">Connect a Card</button></div>`;
      return pendingBanner() + banksHTML();
    };
    const { sheet, close, live } = openSheet(`
      <div class="sheet-head"><span></span><div class="sheet-title">Banks</div><button class="link bold" id="done">Done</button></div>
      <div id="banksBody">${body()}</div>`);
    sheet.classList.add("full");
    live(() => { $("#banksBody", sheet).innerHTML = body(); });
    $("#done", sheet).onclick = close;
    sheet.addEventListener("click", e => {
      const el = e.target.closest("[data-act]");
      if (el && ["bank", "bankconnect", "bankfinish", "plaidkeys"].includes(el.dataset.act)) actions[el.dataset.act](el.dataset.id, el);
    });
  }

  // Plaid client ID and secret (Production), checked with Plaid before saving.
  function plaidKeysSheet(onChange) {
    const was = bankState.configured;
    const { sheet, close } = openSheet(`
      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>
        <div class="sheet-title">Plaid Keys</div><button class="link bold" id="savekeys">Save</button></div>
      <div class="form">
        <label><span>Client ID</span><input id="cid" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${was ? "Saved" : "From Plaid dashboard"}"></label>
        <label><span>Secret</span><input id="sec" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${was ? "Saved" : "Production secret"}"></label>
      </div>
      ${was ? `<button class="danger-btn" id="clearkeys" style="margin-top:16px">Remove Plaid Keys</button>` : ""}`);
    $("#cancel", sheet).onclick = close;
    if (was) $("#clearkeys", sheet).onclick = async () => {
      await plaid("clearKeys", {});
      bankState.configured = false; bank.items = []; save(); close(); render(); toast("Keys removed");
      if (onChange) onChange();
    };
    const saveBtn = $("#savekeys", sheet);
    saveBtn.onclick = async () => {
      const cid = $("#cid", sheet).value.trim(), sec = $("#sec", sheet).value.trim();
      if (!cid && !sec && was) { close(); return; }
      saveBtn.disabled = true; saveBtn.textContent = "Checking…";
      try {
        const r = await plaid("saveKeys", { client_id: cid, secret: sec });
        bankState.configured = true;
        if (r.reset) { bank.items = []; bank.inbox = []; }
        save(); close();
        if (!was) { state.tab = "arch"; state.expView = "inbox"; }
        render(); toast("Plaid keys saved");
        if (onChange) onChange();
      } catch (err) { toast(plaidMsg(err)); saveBtn.disabled = false; saveBtn.textContent = "Save"; }
    };
  }

  // Remembered merchants: charges from these skip the Inbox and go straight
  // into their envelope. Search, tap to edit, swipe left to delete.
  const ruleName = k => bank.ruleNames[k] || k;
  const ruleDest = k => bank.rules[k] === "trash" ? "trash" : envById(bank.rules[k]);
  // Envelope order, then Trash, then merchants whose envelope is gone.
  const ruleOrder = k => {
    if (bank.rules[k] === "trash") return 1e6;
    const i = active().findIndex(e => e.id === bank.rules[k]);
    return i < 0 ? 2e6 : i;
  };
  function ruleFields(k) {
    const env = envById(bank.rules[k]);
    const words = [ruleName(k), bank.rules[k] === "trash" ? "trash" : env ? env.name : ""].join(" ").toLowerCase().replace(/[’']/g, "").split(/[^a-z0-9&]+/).filter(Boolean);
    return { words, months: [], day: "", dates: [], amt: "", whole: "" };
  }
  let rulesChanged = null;
  function forgetRule(k) {
    delete bank.rules[k]; delete bank.ruleNames[k];
    save();
    const el = document.querySelector(`.swipe[data-kind="rule"][data-id="${CSS.escape(k)}"]`);
    removeRow(el, () => { if (rulesChanged) rulesChanged(); });
  }
  function merchantsSheet(onChange) {
    let q = "";
    const listHTML = () => {
      const all = Object.keys(bank.rules);
      if (!all.length) return `<div class="empty" style="padding:28px 20px"><b>No remembered merchants</b></div>`;
      const toks = q.toLowerCase().split(/\s+/).filter(Boolean);
      const keys = all.filter(k => !toks.length || toks.every(t => tokenScore(t, ruleFields(k), false)))
        .sort((a, b) => ruleOrder(a) - ruleOrder(b) || ruleName(a).localeCompare(ruleName(b)));
      if (!keys.length) return `<div class="empty" style="padding:28px 20px"><b>No matches</b></div>`;
      // A heading for each envelope (then Trash, then merchants whose envelope is gone).
      const sections = [];
      for (const k of keys) {
        const dest = ruleDest(k), sk = dest === "trash" ? "trash" : dest && !dest.deleted ? dest.id : "none";
        if (!sections.length || sections[sections.length - 1].sk !== sk) sections.push({ sk,
          head: sk === "trash" ? `<i class="trash-ico">${I.trash}</i>Trash` : sk === "none" ? "No envelope" : dot(dest) + esc(dest.name), keys: [] });
        sections[sections.length - 1].keys.push(k);
      }
      return sections.map((sec, i) => `<div class="section-title" style="display:flex;align-items:center${i ? "" : ";margin-top:4px"}">${sec.head}</div>
        <div class="group">${sec.keys.map(k => `<div class="swipe" data-id="${esc(k)}" data-kind="rule">
          <button class="swipe-del" data-forget="${esc(k)}" aria-label="Delete"><span class="sd">${I.binLid}</span></button>
          <div class="swipe-body" data-rule="${esc(k)}" data-act=""><div class="main"><div class="name" style="font-weight:400">${esc(ruleName(k))}</div></div>
          <span class="disclosure">${I.disc}</span></div></div>`).join("")}</div>`).join("");
    };
    const { sheet, close, live } = openSheet(`
      <div class="sheet-head"><span></span><div class="sheet-title">Merchants</div><button class="link bold" id="done">Done</button></div>
      <div class="search">${I.search}
        <input id="mq" type="search" placeholder="Search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">
        <button class="clear" id="mqclear" aria-label="Clear search" hidden>${I.xcircle}</button></div>
      <div id="ruleList">${listHTML()}</div>
      <button class="add-btn" id="addrule">Add Merchant</button>`);
    sheet.classList.add("full");
    const refresh = () => { $("#ruleList", sheet).innerHTML = listHTML(); if (onChange) onChange(); };
    rulesChanged = refresh;
    live(() => { $("#ruleList", sheet).innerHTML = listHTML(); });
    const mq = $("#mq", sheet), clear = $("#mqclear", sheet);
    mq.addEventListener("input", () => { q = mq.value; clear.hidden = !q; $("#ruleList", sheet).innerHTML = listHTML(); });
    mq.addEventListener("keydown", e => { if (e.key === "Enter") mq.blur(); });
    clear.onclick = () => { q = ""; mq.value = ""; clear.hidden = true; $("#ruleList", sheet).innerHTML = listHTML(); };
    $("#done", sheet).onclick = () => { rulesChanged = null; close(); };
    $("#addrule", sheet).onclick = () => ruleSheet(null, refresh);
    sheet.addEventListener("click", e => {
      if (openSwipe && sheet.contains(openSwipe) && !e.target.closest(".swipe-del")) { closeSwipe(openSwipe); return; }
      const del = e.target.closest("[data-forget]");
      if (del) { forgetRule(del.dataset.forget); return; }
      const row = e.target.closest("[data-rule]");
      if (row) ruleSheet(row.dataset.rule, refresh);
    });
  }

  // Add or edit one remembered merchant.
  function ruleSheet(k, onSaved) {
    const editing = k != null && k in bank.rules;
    let envId = editing ? bank.rules[k] : null;
    const envs = active();
    const { sheet, close } = openSheet(`
      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>
        <div class="sheet-title">${editing ? "Edit Merchant" : "New Merchant"}</div>
        <button class="link bold" id="ok" disabled>${editing ? "Save" : "Add"}</button></div>
      <div class="form"><label><span>Merchant</span><input id="mn" value="${editing ? esc(ruleName(k)) : ""}" placeholder="Trader Joe's" maxlength="60" autocomplete="off" autocorrect="off" spellcheck="false"></label></div>
      <div class="form-title">Put it in</div>
      ${envs.length ? `<div class="group pickenv">${envs.map(e => `<button data-env="${e.id}" class="${e.id === envId ? "on" : ""}">${dot(e)}<span>${esc(e.name)}</span><i class="tick">${I.tick}</i></button>`).join("")}</div>`
        : `<div class="empty" style="padding:16px">Create an envelope first.</div>`}
      <div class="group pickenv" style="margin-top:10px"><button data-env="trash" class="${envId === "trash" ? "on" : ""}"><i class="trash-ico">${I.trash}</i><span>Trash</span><i class="tick">${I.tick}</i></button></div>
      ${editing ? `<button class="danger-btn" id="forget" style="margin-top:14px">Delete Merchant</button>` : ""}`);
    const mn = $("#mn", sheet), ok = $("#ok", sheet);
    const valid = () => mn.value.trim() && (envId === "trash" || (envId && envById(envId) && !envById(envId).deleted));
    const check = () => { ok.disabled = !valid(); };
    check();
    mn.addEventListener("input", check);
    if (!editing) mn.focus();
    $("#cancel", sheet).onclick = close;
    sheet.addEventListener("click", e => {
      const b = e.target.closest("[data-env]"); if (!b) return;
      envId = b.dataset.env;
      sheet.querySelectorAll("[data-env]").forEach(x => x.classList.toggle("on", x === b));
      check();
    });
    ok.onclick = () => {
      if (!valid()) return;
      const name = mn.value.trim(), nk = merchantKey(name), toTrash = envId === "trash";
      if (editing && nk !== k) { delete bank.rules[k]; delete bank.ruleNames[k]; }
      bank.rules[nk] = envId; bank.ruleNames[nk] = name;
      // Charges from this merchant already waiting in the Inbox go now.
      const waiting = bank.inbox.filter(x => merchantKey(x.merchant) === nk);
      waiting.forEach(o => toTrash ? trashCharge(o.id) : addFromBank(o, envId));
      bank.inbox = bank.inbox.filter(x => merchantKey(x.merchant) !== nk);
      save(); close(); render(); if (onSaved) onSaved();
      toast(`${name} → ${toTrash ? "Trash" : envById(envId).name}${waiting.length ? ` (${waiting.length} ${toTrash ? "moved" : "sorted"})` : ""}`);
    };
    if (editing) $("#forget", sheet).onclick = () => { close(); forgetRule(k); };
  }

  async function initBank() {
    try {
      const s = await plaid("status", {});
      bankState.configured = s.configured;
      // Items whose token isn't on this phone (e.g. data synced from another device).
      for (const it of bank.items) if (!s.items.includes(it.item_id)) it.error = { error_code: "NO_TOKEN", error_message: "Reconnect on this phone." };
    } catch (e) {}
    bankState.ready = true;
    if (state.tab === "arch") render(); else renderTabbar();
    syncBank(false);
  }

  // ---------------------------------------------------------- edit mode
  function setEdit(on) {
    if (state.edit === on) return;
    state.edit = on;
    document.body.classList.toggle("edit", on);
    const b = $("#editBtn"); if (b) b.style.visibility = on ? "" : "hidden";
  }

  // ---------------------------------------------------------- taps
  let suppressUntil = 0;
  // Switching a sub-tab (or month) keeps the page where it is: the page keeps
  // at least its current height until you change tabs, so nothing jumps.
  function inPlace(fn) {
    const y = scrollY;
    view.style.minHeight = `${y + innerHeight}px`;
    fn();
    scrollTo(0, y);
  }
  const actions = {
    tab: id => { state.tab = id; state.edit = false; view.style.minHeight = ""; render(); scrollTo(0, 0); },
    edit: () => setEdit(false),
    add: () => envelopeSheet(null),
    env: id => state.edit ? envelopeSheet(id) : expenseSheet(id),
    del: id => confirmDelete(id),
    prev: () => inPlace(() => { const { y, m } = state.hist; state.hist = m ? { y, m: m - 1 } : { y: y - 1, m: 11 }; state.calDay = state.areaSel = null; state.only.clear(); render(); }),
    next: () => inPlace(() => { const { y, m } = state.hist; state.hist = m === 11 ? { y: y + 1, m: 0 } : { y, m: m + 1 }; state.calDay = state.areaSel = null; state.only.clear(); render(); }),
    hview: id => inPlace(() => { state.histView = id; state.calDay = state.areaSel = null; render(); }),
    area: id => { state.areaSel = state.areaSel === id ? null : id; mountBreakdown(); },
    calday: id => { const d = Number(id); state.calDay = state.calDay === d ? null : d; mountCalendar(); },
    expdel: id => deleteExpense(id),
    settings: () => settingsSheet(),
    plaidkeys: () => plaidKeysSheet(),
    bank: id => bankSheet(id),
    inboxdel: id => deleteCharge(id),
    restore: id => restoreFromTrash(id),
    refund: (id, el) => { const row = el.closest(".swipe"); closeSwipe(row); runRight("refund", id); },
    payreq: (id, el) => { const row = el.closest(".swipe"); closeSwipe(row); runRight("pay", id, row.dataset.kind === "inbox"); },
    trashitem: id => trashSheet(id),
    bankconnect: () => connectBank(),
    bankreconnect: id => connectBank(id),
    bankfinish: () => finishPending(),
    expview: id => inPlace(() => { state.expView = id; render(); }),
    sort: id => sortSheet(id),
    expedit: id => { const x = data.expenses.find(e => e.id === id); if (x) expenseSheet(x.env, x); },
    qclear: () => { state.archQuery = ""; render(); },
    moveedit: id => { const v = data.moves.find(e => e.id === id); if (v) expenseSheet(v.from, null, v); },
    legend: id => {
      if (!state.only.size) state.only.add(id);
      else if (state.only.has(id)) state.only.delete(id);
      else {
        state.only.add(id);
        // Every envelope picked is the same as none picked.
        const { y, m } = state.hist;
        if (envelopesForMonth(y, m).every(e => state.only.has(e.id))) state.only.clear();
      }
      mountHist();
    },
  };
  document.addEventListener("click", e => {
    if (Date.now() < suppressUntil) { e.preventDefault(); e.stopPropagation(); return; }
    if (e.target.closest(".layer")) return;
    const sw = e.target.closest(".swipe");
    if (openSwipe && (!sw || sw !== openSwipe || !e.target.closest(".swipe-del,.swipe-right"))) { closeSwipe(openSwipe); return; }
    const el = e.target.closest("[data-act]");
    if (!el) { if (state.edit) setEdit(false); return; }
    actions[el.dataset.act] && actions[el.dataset.act](el.dataset.id, el);
  }, true);

  // ---------------------------------------------------------- hold & drag to reorder
  let drag = null;
  document.addEventListener("touchstart", e => {
    if (e.touches.length > 1) { cancelPress(); return; }
    const row = e.target.closest("#envList .env");
    if (!row || e.target.closest(".del")) return;
    const t = e.touches[0];
    drag = { row, sx: t.clientX, sy: t.clientY, cy: t.clientY, scroll0: scrollY, active: false };
    if (state.edit && e.target.closest(".grip")) startDrag();
    else drag.timer = setTimeout(() => { if (!state.edit) setEdit(true); startDrag(); }, 420);
  }, { passive: true });

  document.addEventListener("touchmove", e => {
    if (!drag) return;
    const t = e.touches[0];
    if (!drag.active) {
      if (Math.hypot(t.clientX - drag.sx, t.clientY - drag.sy) > 10) cancelPress();
      return;
    }
    e.preventDefault();
    drag.cy = t.clientY;
    updateDrag();
  }, { passive: false });

  document.addEventListener("touchend", endPress);
  document.addEventListener("touchcancel", endPress);

  function cancelPress() { if (drag && !drag.active) { clearTimeout(drag.timer); drag = null; } }

  function startDrag() {
    const rows = [...document.querySelectorAll("#envList .env")];
    drag.rows = rows;
    drag.index = drag.target = rows.indexOf(drag.row);
    drag.mids = rows.map(r => { const b = r.getBoundingClientRect(); return b.top + scrollY + b.height / 2; });
    drag.pitch = rows.length > 1 ? drag.mids[1] - drag.mids[0] : drag.row.offsetHeight;
    drag.active = true;
    document.body.classList.add("dragging");
    drag.row.classList.add("lifted");
    drag.row.style.transform = "scale(1.03)";
    suppressUntil = Infinity;
    autoScroll();
  }

  function updateDrag() {
    const dy = (drag.cy + scrollY) - (drag.sy + drag.scroll0);
    drag.row.style.transform = `translateY(${dy}px) scale(1.03)`;
    const c = drag.mids[drag.index] + dy;
    let t = 0;
    // swap once the dragged card is halfway over its neighbour
    const half = drag.pitch / 2;
    drag.mids.forEach((mid, j) => {
      if (j < drag.index ? c > mid + half : j > drag.index && c > mid - half) t++;
    });
    drag.target = t;
    drag.rows.forEach((r, j) => {
      if (j === drag.index) return;
      let shift = 0;
      if (drag.index < t && j > drag.index && j <= t) shift = -drag.pitch;
      if (t < drag.index && j >= t && j < drag.index) shift = drag.pitch;
      r.style.transform = shift ? `translateY(${shift}px)` : "";
    });
  }

  function autoScroll() {
    if (!drag || !drag.active) return;
    const top = 90, bottom = innerHeight - 140;
    let v = 0;
    if (drag.cy < top) v = -Math.ceil((top - drag.cy) / 8);
    else if (drag.cy > bottom) v = Math.ceil((drag.cy - bottom) / 8);
    if (v) { scrollBy(0, v); updateDrag(); }
    drag.raf = requestAnimationFrame(autoScroll);
  }

  function endPress() {
    if (!drag) return;
    clearTimeout(drag.timer);
    if (drag.active) {
      const { row, index, target, pitch } = drag;
      cancelAnimationFrame(drag.raf);
      row.style.transition = "transform .2s cubic-bezier(.2,.8,.2,1), box-shadow .2s";
      row.style.transform = `translateY(${(target - index) * pitch}px)`;
      row.classList.remove("lifted");
      setTimeout(() => {
        document.body.classList.remove("dragging");
        if (target !== index) {
          const list = active();
          const [moved] = list.splice(index, 1);
          list.splice(target, 0, moved);
          data.envelopes = [...list, ...data.envelopes.filter(e => e.deleted)];
          save();
        }
        render();
      }, 200);
      suppressUntil = Date.now() + 450;
    }
    drag = null;
  }

  // ---------------------------------------------------------- swipe to delete
  let sw = null, openSwipe = null;
  const SW_OPEN = -88;
  // The icon behind a sliding row follows the slide: it grows into view, the
  // can's lid lifts (or the arrow turns), and past the point where letting go
  // deletes (or restores) it pops a little bigger with the lid wide open.
  function swipeIcon(el, x) {
    const del = $(".swipe-del", el); if (!del) return;
    const w = Math.max(0, -x), p = Math.min(1, w / -SW_OPEN), full = w > el.offsetWidth * 0.6;
    del.style.setProperty("--w", w + "px");
    const svg = $("svg", del), lid = $(".lid", del), arr = $(".arr", del);
    svg.style.transform = `scale(${((0.55 + 0.45 * p) * (full ? 1.18 : 1)).toFixed(3)})`;
    // Hinged at its right end: turning clockwise lifts the free end.
    if (lid) lid.style.transform = `rotate(${full ? 32 : (12 * p).toFixed(1)}deg)`;
    if (arr) arr.style.transform = `rotate(${full ? -25 : ((1 - p) * 110).toFixed(1)}deg)`;
  }
  // The row's going: the lid snaps shut (or the arrow spins), then it folds away.
  function removeRow(el, then) {
    openSwipe = null;
    if (!el) return then();
    const del = $(".swipe-del", el), lid = del && $(".lid", del), arr = del && $(".arr", del), svg = del && $("svg", del);
    if (svg) svg.style.transform = "scale(.9)";
    if (lid) lid.style.transform = "rotate(0deg)";
    if (arr) arr.style.transform = "rotate(-360deg)";
    setTimeout(() => {
      el.style.height = el.offsetHeight + "px";
      requestAnimationFrame(() => { el.style.height = "0px"; el.style.opacity = "0"; });
      setTimeout(then, 260);
    }, svg && el.classList.contains("swiping") ? 230 : 0);
  }
  // Swiping right: the refund arrow turns as the row slides; past the far
  // point (when a payment app is set up) it becomes the app's request.
  const FAR = 0.66, REFUND_FULL = 0.38;
  function swipeRightIcon(el, x) {
    const r = $(".swipe-right", el); if (!r) return;
    const w = Math.max(0, x), p = Math.min(1, w / -SW_OPEN), W = el.offsetWidth || 375;
    const acts = (el.dataset.right || "").split(" "), two = acts.length > 1;
    const far = two && w > W * FAR, full = two ? far || w > W * REFUND_FULL : w > W * 0.6;
    el.classList.toggle("far", far);
    r.style.setProperty("--wr", w + "px");
    r.querySelectorAll(".sr > i > svg").forEach(svg => { svg.style.transform = `scale(${((0.55 + 0.45 * p) * (full ? 1.18 : 1)).toFixed(3)})`; });
    const rot = $(".rot", r); if (rot) rot.style.transform = `rotate(${(-150 * p).toFixed(1)}deg)`;
  }
  // What letting go (or tapping the uncovered button) does.
  function runRight(act, id, isCharge) {
    if (act === "refund") {
      const x = data.expenses.find(e => e.id === id); if (!x) return;
      expenseSheet(x.env, null, null, { kind: "refund", cents: x.cents, title: x.title || "" });
    } else {
      const src = isCharge ? bank.inbox.find(r => r.id === id) : data.expenses.find(e => e.id === id); if (!src) return;
      requestSheet({ cents: src.cents, title: isCharge ? src.merchant : src.title || "" });
    }
  }
  function closeSwipe(el) {
    swipeIcon(el, 0); swipeRightIcon(el, 0); el.classList.remove("open-r", "far");
    const b = $(".swipe-body", el); b.style.transform = ""; el.classList.remove("open");
    if (openSwipe === el) openSwipe = null;
    // Hide what's behind the row once it has slid back over it.
    setTimeout(() => { if (!el.classList.contains("open") && !el.classList.contains("open-r")) el.classList.remove("swiping", "swiping-r"); }, 260);
  }
  document.addEventListener("touchstart", e => {
    const el = e.target.closest(".swipe");
    if (!el || e.target.closest(".swipe-del")) return;
    const t = e.touches[0];
    sw = { el, body: $(".swipe-body", el), sx: t.clientX, sy: t.clientY, base: el.classList.contains("open") ? SW_OPEN : el.classList.contains("open-r") ? -SW_OPEN : 0, x: 0, mode: null };
    sw.x = sw.base;
  }, { passive: true });
  document.addEventListener("touchmove", e => {
    if (!sw) return;
    const t = e.touches[0], dx = t.clientX - sw.sx, dy = t.clientY - sw.sy;
    if (!sw.mode && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      sw.mode = Math.abs(dx) > Math.abs(dy) ? "h" : "v";
      if (sw.mode === "h" && openSwipe && openSwipe !== sw.el) closeSwipe(openSwipe);
    }
    if (sw.mode !== "h") return;
    e.preventDefault();
    sw.el.classList.add("dragging");
    sw.x = sw.base + dx;
    if (!sw.el.dataset.right) sw.x = Math.min(0, sw.x);
    const right = sw.x > 0;
    sw.el.classList.toggle("swiping-r", right); sw.el.classList.toggle("swiping", !right);
    sw.body.style.transition = "none";
    sw.body.style.transform = `translateX(${sw.x}px)`;
    if (right) { swipeRightIcon(sw.el, sw.x); swipeIcon(sw.el, 0); } else { swipeIcon(sw.el, sw.x); swipeRightIcon(sw.el, 0); }
  }, { passive: false });
  document.addEventListener("touchend", () => {
    if (!sw) return;
    const s = sw; sw = null;
    if (s.mode !== "h") return;
    s.body.style.transition = "";
    s.el.classList.remove("dragging");
    suppressUntil = Date.now() + 350;
    if (s.x > 0) {
      const W = s.el.offsetWidth, acts = s.el.dataset.right.split(" "), two = acts.length > 1;
      const act = two ? (s.x > W * FAR ? "pay" : s.x > W * REFUND_FULL ? "refund" : null) : s.x > W * 0.6 ? acts[0] : null;
      if (act) { const el = s.el; closeSwipe(el); runRight(act, el.dataset.id, el.dataset.kind === "inbox"); }
      else if (s.x > -SW_OPEN / 2) { s.body.style.transform = `translateX(${-SW_OPEN}px)`; swipeRightIcon(s.el, -SW_OPEN); s.el.classList.add("open-r"); openSwipe = s.el; }
      else closeSwipe(s.el);
      return;
    }
    if (s.x < -s.el.offsetWidth * 0.6) { s.body.style.transform = `translateX(${-s.el.offsetWidth}px)`; swipeIcon(s.el, -s.el.offsetWidth); swipeDelete(s.el); }
    else if (s.x < SW_OPEN / 2) { s.body.style.transform = `translateX(${SW_OPEN}px)`; swipeIcon(s.el, SW_OPEN); s.el.classList.add("open"); openSwipe = s.el; }
    else closeSwipe(s.el);
  });

  function swipeDelete(el) {
    const k = el.dataset.kind, id = el.dataset.id;
    if (k === "inbox") deleteCharge(id);
    else if (k === "trash") restoreFromTrash(id);
    else if (k === "rule") forgetRule(id);
    else deleteExpense(id);
  }

  function collapseRow(kind, id, then) {
    removeRow(document.querySelector(`.swipe[data-kind="${kind}"][data-id="${CSS.escape(id)}"]`), then);
  }
  // A charge deleted from the Inbox goes to the Trash. Its id stays in
  // `ignored` so later syncs don't bring it back.
  function trashCharge(id) {
    const r = bank.inbox.find(x => x.id === id);
    if (!bank.ignored.includes(id)) bank.ignored.push(id);
    bank.inbox = bank.inbox.filter(x => x.id !== id);
    if (r && !trashEntry(id)) data.trash.push({ type: "charge", item: r, trashedAt: Date.now() });
  }
  // So do deleted expenses and moves (an imported expense's charge stays ignored).
  function trashExpense(id) {
    const x = data.expenses.find(e => e.id === id), v = !x && data.moves.find(e => e.id === id);
    if (x) {
      if (x.plaidId && !bank.ignored.includes(x.plaidId)) bank.ignored.push(x.plaidId);
      data.expenses = data.expenses.filter(e => e !== x);
      data.trash.push({ type: "expense", item: x, trashedAt: Date.now() });
    } else if (v) {
      data.moves = data.moves.filter(e => e !== v);
      data.trash.push({ type: "move", item: v, trashedAt: Date.now() });
    }
  }
  // Take something out of the Trash (it's no longer ignored by syncs).
  function untrash(id) {
    const t = trashEntry(id); if (!t) return null;
    data.trash = data.trash.filter(x => x !== t);
    const pid = t.type === "charge" ? id : t.item.plaidId;
    if (pid) bank.ignored = bank.ignored.filter(x => x !== pid);
    return t;
  }
  // Back where it came from: the Inbox, an envelope, or the moves.
  function putBack(t) {
    if (t.type === "charge") bank.inbox.push(t.item);
    else if (t.type === "expense") data.expenses.push(t.item);
    else data.moves.push(t.item);
  }
  // Swiped away in the Inbox: into the Trash.
  function deleteCharge(id) { trashCharge(id); save(); collapseRow("inbox", id, render); }
  function restoreFromTrash(id) {
    const t = untrash(id); if (!t) return;
    putBack(t); save(); collapseRow("trash", id, render);
  }
  function deleteExpense(id) {
    const el = document.querySelector(`.swipe:not([data-kind])[data-id="${CSS.escape(id)}"]`);
    trashExpense(id);
    save();
    removeRow(el, render);
  }

  // Something in the Trash: delete it for good, or (a charge) put it straight
  // into an envelope. Restoring is a swipe.
  function trashSheet(id) {
    const t = trashEntry(id); if (!t) return;
    const gone = new Date((t.trashedAt || Date.now()) + TRASH_DAYS * 864e5);
    const x = t.item, charge = t.type === "charge", move = t.type === "move";
    const envs = active(), when = new Date(charge ? dateTs(x.date) : x.ts);
    const name = charge ? x.merchant : move ? "Move" : x.title || (x.cents < 0 ? "Refund" : "Expense");
    const env = !charge && !move && envById(x.env), acct = charge && acctLabel(bankItem(x.item_id), x.account_id);
    const where = move ? `${esc(envById(x.from).name)} → ${esc(envById(x.to).name)}` : env ? esc(env.name) : acct ? esc(acct) : "";
    const { sheet, close } = openSheet(`
      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>
        <div class="sheet-title">${esc(name)}</div><span></span></div>
      <div class="amount" style="font-size:44px">${x.cents < 0 && !move ? "+" + fmt(-x.cents) : fmt(Math.abs(x.cents))}</div>
      <div class="after">${MONTHS[when.getMonth()]} ${when.getDate()}${x.pending ? " · Pending" : ""}${where ? " · " + where : ""}</div>
      ${charge ? `<div class="form-title" style="margin-top:4px">Put it in</div>
      ${envs.length ? `<div class="group pickenv">${envs.map(e => `<button data-env="${e.id}">${dot(e)}<span>${esc(e.name)}</span>${I.disc}</button>`).join("")}</div>`
        : `<div class="empty" style="padding:16px">Create an envelope first.</div>`}` : ""}
      <button class="danger-btn" id="purge" style="margin-top:14px">Delete Permanently</button>
      <div class="note" style="text-align:center">Deleted for good on ${MONTHS[gone.getMonth()].slice(0, 3)} ${gone.getDate()}</div>`);
    $("#cancel", sheet).onclick = close;
    sheet.addEventListener("click", e => {
      const b = e.target.closest("[data-env]"); if (!b) return;
      const env = envById(b.dataset.env);
      addFromBank(untrash(id).item, env.id);
      save(); close(); render(); toast(`${x.merchant} → ${env.name}`);
    });
    $("#purge", sheet).onclick = () => {
      close();
      setTimeout(() => {
        const a = openSheet(`
          <div class="as-group"><div class="as-msg"><b>Delete “${esc(name)}” permanently?</b>This can't be undone.</div>
          <button class="as-btn danger" id="yes">Delete Permanently</button></div>
          <button class="as-btn cancel" id="no">Cancel</button>`, "as");
        $("#no", a.sheet).onclick = a.close;
        $("#yes", a.sheet).onclick = () => { a.close(); data.trash = data.trash.filter(e => e !== t); save(); render(); toast("Deleted"); };
      }, 250);
    };
  }

  // ---------------------------------------------------------- sheets
  // While a sheet is open the page behind it is frozen, so scrolling can't
  // drag the page (and the sheet with it).
  let lockY = 0;
  const lockPage = () => {
    if (document.querySelectorAll(".layer:not(.closing)").length) return;
    lockY = scrollY; document.body.style.top = `-${lockY}px`; document.body.classList.add("locked");
  };
  const unlockPage = () => {
    if (document.querySelectorAll(".layer:not(.closing)").length) return;
    document.body.classList.remove("locked"); document.body.style.top = ""; scrollTo(0, lockY);
  };
  function openSheet(inner, cls = "") {
    lockPage();
    const layer = document.createElement("div");
    layer.className = "layer " + cls;
    layer.innerHTML = `<div class="backdrop"></div><div class="sheet">${cls ? "" : '<div class="grabber"></div>'}${inner}</div>`;
    document.body.appendChild(layer);
    const sheet = $(".sheet", layer);
    requestAnimationFrame(() => requestAnimationFrame(() => layer.classList.add("open")));
    const vv = window.visualViewport;
    const fit = () => {
      if (!vv) return;
      layer.style.top = vv.offsetTop + "px";
      layer.style.height = vv.height + "px";
      layer.classList.toggle("kb", vv.height < innerHeight * 0.8);
    };
    if (vv) { vv.addEventListener("resize", fit); vv.addEventListener("scroll", fit); }
    const hooks = [];
    const close = () => {
      hooks.splice(0).forEach(f => f());
      if (document.activeElement) document.activeElement.blur();
      // While it slides away, touches go to the screen behind it.
      layer.classList.remove("open"); layer.classList.add("closing");
      unlockPage();
      if (vv) { vv.removeEventListener("resize", fit); vv.removeEventListener("scroll", fit); }
      setTimeout(() => layer.remove(), 320);
    };
    // guard(fn): while fn() is false, Done-style closing (the backdrop, swiping
    // down) is refused; the sheet springs back and onRefuse() runs.
    let guard = null, onRefuse = null;
    const dismiss = () => {
      if (guard && !guard()) { if (onRefuse) onRefuse(); return; }
      close();
    };
    $(".backdrop", layer).addEventListener("click", dismiss);
    $(".backdrop", layer).addEventListener("touchmove", e => { if (e.cancelable) e.preventDefault(); }, { passive: false });
    // Swipe down anywhere on the sheet to dismiss it. If it's scrolled, it
    // scrolls back to the top first; sideways swipes (sliding a row) are left alone.
    let drag = null;
    sheet.addEventListener("touchstart", e => {
      if (cls || e.touches.length > 1) return;
      drag = { x: e.touches[0].clientX, y: e.touches[0].clientY, on: false, dy: 0 };
    }, { passive: true });
    sheet.addEventListener("touchmove", e => {
      if (!drag) return;
      const t = e.touches[0], dx = t.clientX - drag.x, dy = t.clientY - drag.y;
      if (!drag.on) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (Math.abs(dx) > Math.abs(dy) || dy < 0 || sheet.scrollTop > 0) { drag = null; return; }
        drag.on = true; drag.y = t.clientY; sheet.style.transition = "none";
        if (document.activeElement && sheet.contains(document.activeElement)) document.activeElement.blur();
      }
      drag.dy = Math.max(0, t.clientY - drag.y);
      sheet.style.transform = `translateY(${drag.dy}px)`;
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
    const endDrag = () => {
      if (!drag) return;
      const d = drag; drag = null;
      if (!d.on) return;
      sheet.style.transition = ""; sheet.style.transform = "";
      suppressUntil = Date.now() + 300;
      if (d.dy > 110) dismiss();
    };
    sheet.addEventListener("touchend", endDrag);
    sheet.addEventListener("touchcancel", endDrag);
    // live(fn): fn runs after every render while the sheet is open.
    const live = fn => { liveSheets.add(fn); hooks.push(() => liveSheets.delete(fn)); };
    return { sheet, close, live, dismiss, guard: (fn, refused) => { guard = fn; onRefuse = refused; } };
  }

  function toast(msg) {
    document.querySelectorAll(".toast").forEach(t => t.remove());   // newest replaces any still showing
    const t = document.createElement("div");
    t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add("show")));
    setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 300); }, 1600);
  }

  // One sheet for adding an expense / refund / move from envelope `id`,
  // editing an expense `ex`, or editing a move `mv`.
  // `preset` fills in a new entry, e.g. a refund for an expense: { kind, cents, title }.
  function expenseSheet(id, ex, mv, preset) {
    const editing = !!(ex || mv), rec = ex || mv;
    let kind = mv ? "move" : ex && ex.cents < 0 ? "refund" : preset ? preset.kind : "expense";
    let envId = ex ? ex.env : id;                       // expense / refund
    let from = mv ? mv.from : id, to = mv ? mv.to : null;  // move
    const today = todayStr();
    const dstr = ts => { const d = new Date(ts); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
    const origDate = editing ? dstr(rec.ts) : today;
    let amt = "";
    const amtOf = c => { const a = Math.abs(c); return a % 100 ? (a / 100).toFixed(2) : String(a / 100); };
    if (editing) amt = amtOf(rec.cents); else if (preset) amt = amtOf(preset.cents);
    const livePick = data.envelopes.filter(e => !e.deleted || e.id === envId || e.id === from || e.id === to);
    if (!to) to = (livePick.find(e => !e.deleted && e.id !== from) || {}).id || null;
    // What's left in an envelope for the month of the chosen date, not
    // counting the record being edited.
    const leftFor = eid => {
      const env = envById(eid); if (!env) return 0;
      const [Y, M] = ($("#date", sheet)?.value || origDate).split("-").map(Number);
      return baseBudgetFor(env, Y, M - 1) + movesNet(eid, Y, M - 1, mv && mv.id)
        - sum(expensesFor(eid, Y, M - 1).filter(x => !ex || x.id !== ex.id));
    };
    const opts = sel => livePick.map(e => `<option value="${e.id}"${e.id === sel ? " selected" : ""}>${esc(e.name)}${e.deleted ? " (deleted)" : ""}</option>`).join("");
    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "⌫"];
    const okLabel = () => editing ? "Save" : kind === "refund" ? "Add Refund" : kind === "move" ? "Move" : "Add";
    const segs = mv ? [] : editing ? ["expense", "refund"] : ["expense", "refund", "move"];
    const segName = { expense: "Expense", refund: "Refund", move: "Move" };
    const { sheet, close } = openSheet(`
      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>
        <div class="sheet-title">${mv ? "Edit Move" : ex ? "Edit Expense" : esc(envById(id).name)}</div>
        <button class="link bold" id="ok" disabled>${okLabel()}</button></div>
      ${segs.length ? `<div class="seg">${segs.map(k => `<button class="${k === kind ? "on" : ""}" data-seg="${k}">${segName[k]}</button>`).join("")}</div>` : ""}
      <div class="amount zero" id="amt">${CUR}0</div>
      <div class="after" id="after"></div>
      <div class="fields only-move"><label class="pick"><span class="dot" id="fdot"></span><select id="fromsel">${opts(from)}</select></label>
        <span class="arrow">→</span>
        <label class="pick"><span class="dot" id="tdot"></span><select id="tosel">${opts(to)}</select></label></div>
      ${ex ? `<div class="fields only-exp"><label class="pick"><span class="dot" id="pdot"></span>
        <select id="envsel">${opts(envId)}</select><span class="chevdown">${I.disc}</span></label></div>` : ""}
      <div class="fields only-exp"><input id="title" placeholder="Title" maxlength="40" autocomplete="off" enterkeyhint="next" value="${ex ? esc(ex.title || "") : preset ? esc(preset.title || "") : ""}"></div>
      <div class="fields"><input id="note" placeholder="Note (optional)" maxlength="60" autocomplete="off" enterkeyhint="done" value="${editing ? esc(rec.note || "") : ""}">
        <input id="date" type="date" value="${origDate}" max="${today}"></div>
      <div class="keypad">${keys.map(k => `<button data-k="${k}" aria-label="${k === "⌫" ? "Delete" : k}">${k}</button>`).join("")}</div>`);
    const ok = $("#ok", sheet);
    const cents = () => Math.round(parseFloat(amt || "0") * 100);
    const leftSpan = (v, label) => `<span class="${v < 0 ? "neg" : ""}">${label}${fmt(Math.abs(v))} ${v < 0 ? "over" : "left"}</span>`;
    const update = () => {
      sheet.classList.toggle("mode-move", kind === "move");
      const [ip, dp] = amt.split(".");
      const a = $("#amt", sheet);
      a.textContent = (kind === "refund" ? "+" : "") + CUR + commas(ip ? String(Number(ip)) : "0") + (dp !== undefined ? "." + dp : "");
      a.classList.toggle("zero", !cents());
      const c = cents();
      if (kind === "move") {
        $("#fdot", sheet).style.background = col(envById(from));
        $("#tdot", sheet).style.background = to ? col(envById(to)) : "var(--ter)";
        $("#after", sheet).innerHTML = !to || from === to ? "Pick two different envelopes"
          : leftSpan(leftFor(from) - c, esc(envById(from).name) + " ") + " · " + leftSpan(leftFor(to) + c, esc(envById(to).name) + " ");
        ok.disabled = !c || !to || from === to;
      } else {
        const left0 = leftFor(envId), after = left0 + (kind === "refund" ? c : -c);
        $("#after", sheet).innerHTML = c ? `${leftSpan(after, "")} ${editing ? "with this" : "after this"}` : `${fmt(left0)} left`;
        if (ex) $("#pdot", sheet).style.background = col(envById(envId));
        ok.disabled = !c;
      }
    };
    sheet.addEventListener("click", e => {
      const k = e.target.closest("[data-k]"), sg = e.target.closest("[data-seg]");
      if (k) {
        const v = k.dataset.k;
        if (v === "⌫") amt = amt.slice(0, -1);
        else if (v === ".") { if (!amt.includes(".")) amt = (amt || "0") + "."; }
        else {
          if (amt.includes(".") && amt.split(".")[1].length >= 2) return;
          if (amt.replace(".", "").length >= 8) return;
          amt = amt === "0" ? v : amt + v;
        }
        update();
      } else if (sg) {
        kind = sg.dataset.seg;
        sheet.querySelectorAll("[data-seg]").forEach(b => b.classList.toggle("on", b === sg));
        ok.textContent = okLabel();
        update();
      }
    });
    if (ex) $("#envsel", sheet).addEventListener("change", e => { envId = e.target.value; update(); });
    $("#fromsel", sheet).addEventListener("change", e => { from = e.target.value; update(); });
    $("#tosel", sheet).addEventListener("change", e => { to = e.target.value; update(); });
    $("#date", sheet).addEventListener("change", update);
    $("#title", sheet).addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); $("#note", sheet).focus(); } });
    $("#note", sheet).addEventListener("keydown", e => { if (e.key === "Enter") e.target.blur(); });
    $("#cancel", sheet).onclick = close;
    update();
    ok.onclick = () => {
      const c = cents(); if (ok.disabled || !c) return;
      const dv = $("#date", sheet).value;
      let ts;
      if (editing) ts = !dv || dv === origDate ? rec.ts : (() => { const [Y, M, D] = dv.split("-").map(Number); return new Date(Y, M - 1, D, 12).getTime(); })();
      else if (!dv || dv === today) ts = Date.now();
      else { const [Y, M, D] = dv.split("-").map(Number); ts = new Date(Y, M - 1, D, 12).getTime(); }
      const note = $("#note", sheet).value.trim();
      if (kind === "move") {
        if (mv) Object.assign(mv, { from, to, cents: c, note, ts });
        else data.moves.push({ id: uid(), from, to, cents: c, note, ts });
        save(); close(); render();
        toast(mv ? "Saved" : `Moved ${fmt(c)} · ${envById(from).name} → ${envById(to).name}`);
        return;
      }
      const title = $("#title", sheet).value.trim(), signed = kind === "refund" ? -c : c;
      if (ex) Object.assign(ex, { env: envId, cents: signed, title, note, ts });
      else data.expenses.push({ id: uid(), env: envId, cents: signed, title, note, ts });
      save(); close(); render();
      toast(ex ? "Saved" : `${kind === "refund" ? "Refunded" : "Spent"} ${fmt(c)} · ${title || envById(envId).name}`);
    };
  }

  function envelopeSheet(id) {
    const env = id ? envById(id) : null;
    let color = env ? env.color : nextColor();
    const { sheet, close } = openSheet(`
      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>
        <div class="sheet-title">${env ? "Edit Envelope" : "New Envelope"}</div>
        <button class="link bold" id="ok" ${env ? "" : "disabled"}>${env ? "Save" : "Create"}</button></div>
      <div class="form">
        <label><span>Name</span><input id="nm" value="${env ? esc(env.name) : ""}" placeholder="Groceries" maxlength="40" autocomplete="off"></label>
        <label><span>Monthly budget</span><input id="bd" inputmode="decimal" value="${env ? (env.budget / 100).toFixed(2) : ""}" placeholder="${CUR}0.00" autocomplete="off"></label>
      </div>
      <div class="form-title">Color</div>
      <div class="form"><div class="swatches">${COLORS.map(c =>
        `<button class="swatch${c === color ? " on" : ""}" data-color="${c}" style="background:var(--c-${c})" aria-label="${c}"></button>`).join("")}</div></div>`);
    const nm = $("#nm", sheet), bd = $("#bd", sheet), ok = $("#ok", sheet);
    const valid = () => nm.value.trim() && parseCents(bd.value) !== null && parseCents(bd.value) >= 0;
    const check = () => ok.disabled = !valid();
    nm.addEventListener("input", check); bd.addEventListener("input", check);
    sheet.addEventListener("click", e => {
      const sw = e.target.closest("[data-color]"); if (!sw) return;
      color = sw.dataset.color;
      sheet.querySelectorAll("[data-color]").forEach(b => b.classList.toggle("on", b === sw));
    });
    if (!env) nm.focus();
    $("#cancel", sheet).onclick = close;
    ok.onclick = () => {
      if (!valid()) return;
      const name = nm.value.trim(), budget = parseCents(bd.value);
      if (env) { env.name = name; env.budget = budget; env.color = color; setCurrentBudget(env.id, budget); }
      else { const e = { id: uid(), name, budget, color }; data.envelopes.push(e); setCurrentBudget(e.id, budget); }
      save(); close(); render();
    };
  }

  function confirmDelete(id) {
    const env = envById(id);
    const has = data.expenses.some(x => x.env === id);
    const { sheet, close } = openSheet(`
      <div class="as-group"><div class="as-msg"><b>Delete “${esc(env.name)}”?</b>${has ? "Its past expenses will stay in History." : "This envelope has no expenses."}</div>
      <button class="as-btn danger" id="yes">Delete Envelope</button></div>
      <button class="as-btn cancel" id="no">Cancel</button>`, "as");
    $("#no", sheet).onclick = close;
    $("#yes", sheet).onclick = () => {
      if (has) env.deleted = true;
      else {
        data.envelopes = data.envelopes.filter(e => e.id !== id);
        for (const k in data.budgets) delete data.budgets[k][id];
      }
      if (!active().length) state.edit = false;
      save(); close(); render();
    };
  }

  render();
  initBank();
}

// ================================================================ plaid
// Runs on the Scriptable side (never inside the web page). Keys and bank
// access tokens live in the iOS Keychain, not in data.json.
const PLAID = {
  key: k => "envbudget.plaid." + k,
  get(k) { const K = this.key(k); return Keychain.contains(K) ? Keychain.get(K) : null; },
  put(k, v) { const K = this.key(k); if (v == null) { if (Keychain.contains(K)) Keychain.remove(K); } else Keychain.set(K, String(v)); },
  itemIds() { try { return JSON.parse(this.get("items") || "[]"); } catch (e) { return []; } },
  setItemIds(ids) { this.put("items", JSON.stringify(ids)); },
  configured() { return !!(this.get("client_id") && this.get("secret")); },
  env() { return "production"; },
  base() { return `https://${this.env()}.plaid.com`; },

  async call(path, body, creds) {
    const c = creds || { client_id: this.get("client_id"), secret: this.get("secret") };
    const r = new Request(((creds && creds.base) || this.base()) + path);
    r.method = "POST";
    r.headers = { "Content-Type": "application/json" };
    r.body = JSON.stringify({ client_id: c.client_id, secret: c.secret, ...body });
    r.timeoutInterval = 30;
    let j;
    try { j = await r.loadJSON(); }
    catch (e) { throw { error_code: "NETWORK", error_message: "Couldn't reach Plaid. Check your connection." }; }
    if (!j || j.error_code) throw j || { error_code: "UNKNOWN", error_message: "Plaid returned an empty response." };
    return j;
  },

  // Check keys with a free endpoint before saving them.
  async saveKeys({ client_id, secret }) {
    client_id = (client_id || this.get("client_id") || "").trim();
    secret = (secret || this.get("secret") || "").trim();
    if (!client_id || !secret) throw { error_code: "MISSING_KEYS", error_message: "Enter both your client ID and secret." };
    await this.call("/institutions/get", { count: 1, offset: 0, country_codes: ["US"] },
      { client_id, secret, base: this.base() });
    // Connections made in the old Sandbox mode don't work in Production.
    const fromSandbox = this.get("env") === "sandbox" && this.itemIds().length;
    if (fromSandbox) this.forgetAllItems();
    this.put("client_id", client_id); this.put("secret", secret); this.put("env", "production");
    return { configured: true, reset: !!fromSandbox };
  },
  forgetAllItems() { for (const id of this.itemIds()) this.put("token." + id, null); this.setItemIds([]); },
  clearKeys() { this.forgetAllItems(); this.put("client_id", null); this.put("secret", null); this.put("env", null); return { configured: false }; },

  // Opens Plaid's hosted sign-in page in an in-app Safari sheet. With itemId
  // it re-authenticates an existing connection (update mode).
  async connect({ itemId }) {
    const req = {
      client_name: "Envelope Budget", language: "en", country_codes: ["US"],
      user: { client_user_id: "envelope-budget-user" },
      hosted_link: {},
    };
    if (itemId) req.access_token = this.get("token." + itemId);
    else { req.products = ["transactions"]; req.transactions = { days_requested: 30 }; }
    const { link_token, hosted_link_url } = await this.call("/link/token/create", req);
    try { await Safari.openInApp(hosted_link_url, true); } catch (e) {}
    // The sheet has closed (or the promise resolved early): look for a result.
    for (let i = 0; i < 3; i++) {
      const r = await this.finish({ linkToken: link_token, itemId });
      if (!r.pending) return r;
      await new Promise(res => Timer.schedule(1500, false, res));
    }
    return { pending: true, linkToken: link_token, itemId: itemId || null };
  },

  async finish({ linkToken, itemId }) {
    const t = await this.call("/link/token/get", { link_token: linkToken });
    const sessions = t.link_sessions || [];
    if (itemId) {
      const done = sessions.some(s => s.finished_at && !(s.exit && s.exit.error));
      return done ? { updated: true, item_id: itemId } : { pending: true, linkToken, itemId };
    }
    for (const s of sessions) {
      for (const add of ((s.results || {}).item_add_results || [])) {
        const ex = await this.call("/item/public_token/exchange", { public_token: add.public_token });
        this.put("token." + ex.item_id, ex.access_token);
        this.setItemIds([...new Set([...this.itemIds(), ex.item_id])]);
        return {
          item_id: ex.item_id,
          name: (add.institution && add.institution.name) || "Bank",
          accounts: (add.accounts || []).map(a => ({ account_id: a.id, name: a.name, mask: a.mask, type: a.type })),
        };
      }
      if (s.exit && s.finished_at) return { cancelled: true };
    }
    return { pending: true, linkToken };
  },

  // Pull everything new since each item's cursor. Only the fields the app
  // uses are passed back to the page.
  async sync({ items }) {
    const slim = t => ({
      id: t.transaction_id, account_id: t.account_id, cents: Math.round(t.amount * 100),
      date: t.authorized_date || t.date, merchant: t.merchant_name || t.name || "Transaction",
      pending: !!t.pending, pending_id: t.pending_transaction_id || null,
      pfc: t.personal_finance_category ? `${t.personal_finance_category.primary}/${t.personal_finance_category.detailed}` : "",
    });
    const out = [];
    for (const it of items) {
      const token = this.get("token." + it.item_id);
      if (!token) { out.push({ item_id: it.item_id, error: { error_code: "NO_TOKEN", error_message: "This connection's key is missing on this phone. Reconnect it." } }); continue; }
      let attempt = 0;
      while (true) {
        let cursor = it.cursor || undefined;
        const res = { item_id: it.item_id, added: [], modified: [], removed: [], accounts: [], next_cursor: it.cursor || "" };
        try {
          let more = true;
          while (more) {
            const body = { access_token: token, count: 500 };
            if (cursor) body.cursor = cursor;
            const r = await this.call("/transactions/sync", body);
            res.added.push(...r.added.map(slim));
            res.modified.push(...r.modified.map(slim));
            res.removed.push(...r.removed.map(x => x.transaction_id));
            res.accounts = (r.accounts || []).map(a => ({ account_id: a.account_id, name: a.name, mask: a.mask, type: a.type }));
            res.status = r.transactions_update_status;
            cursor = r.next_cursor; res.next_cursor = r.next_cursor;
            more = r.has_more;
          }
          out.push(res); break;
        } catch (e) {
          if (e && e.error_code === "TRANSACTIONS_SYNC_MUTATION_DURING_PAGINATION" && attempt++ < 3) continue;
          out.push({ item_id: it.item_id, error: { error_code: e.error_code || "UNKNOWN", error_message: e.display_message || e.error_message || String(e) } });
          break;
        }
      }
    }
    return out;
  },

  async remove({ itemId }) {
    const token = this.get("token." + itemId);
    if (token) { try { await this.call("/item/remove", { access_token: token }); } catch (e) {} }
    this.put("token." + itemId, null);
    this.setItemIds(this.itemIds().filter(i => i !== itemId));
    return { removed: true };
  },

  async handle(op, args) {
    if (op === "status") return { configured: this.configured(), items: this.itemIds() };
    if (op === "saveKeys") return this.saveKeys(args);
    if (op === "clearKeys") return this.clearKeys();
    if (!this.configured()) throw { error_code: "NOT_CONFIGURED", error_message: "Add your Plaid keys first." };
    if (op === "connect") return this.connect(args);
    if (op === "finish") return this.finish(args);
    if (op === "sync") return this.sync(args);
    if (op === "remove") return this.remove(args);
    throw { error_code: "UNKNOWN_OP", error_message: op };
  },
};

// ================================================================ widget
// Home Screen: small / medium / large. Lock Screen: inline / circular /
// rectangular. Long-press the widget → Edit Widget → Parameter: type an
// envelope's name to show just that envelope; leave it empty for all of them.
const PALETTE = {
  blue: ["#007AFF", "#0A84FF"], green: ["#34C759", "#30D158"], orange: ["#FF9500", "#FF9F0A"],
  purple: ["#AF52DE", "#BF5AF2"], pink: ["#FF2D55", "#FF375F"], teal: ["#30B0C7", "#40CBE0"],
  yellow: ["#FFCC00", "#FFD60A"], indigo: ["#5856D6", "#5E5CE6"], brown: ["#A2845E", "#AC8E68"],
  mint: ["#00C7BE", "#63E6E2"], red: ["#FF3B30", "#FF453A"], gray: ["#8E8E93", "#98989D"],
};
const dyn = (l, d) => Color.dynamic(new Color(l), new Color(d));
const WC = {
  bg: dyn("#FFFFFF", "#1C1C1E"), label: dyn("#000000", "#FFFFFF"), sec: dyn("#8A8A8E", "#98989F"),
  fill: dyn("#E5E5EA", "#3A3A3C"), green: dyn("#34C759", "#30D158"), orange: dyn("#FF9500", "#FF9F0A"),
  red: dyn("#FF3B30", "#FF453A"),
};
const W_MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function wFmt(c, whole) {
  const a = Math.abs(c) / 100;
  const s = (whole ? String(Math.round(a)) : a.toFixed(2)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (c < 0 ? "-" : "") + CURRENCY + s;
}
// Same rules as the app: red when over, orange while spending is ahead of
// an even pace through the month.
const wPace = () => { const n = new Date(); return n.getDate() / new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate(); };
const wTone = (left, budget) => left < 0 ? WC.red : (budget > 0 && (budget - left) / budget > wPace() + 1e-9 ? WC.orange : WC.green);
const wEnvColor = e => { const p = PALETTE[e.color] || PALETTE.gray; return dyn(p[0], p[1]); };

// This month's numbers, using the same rules as the app.
function monthSummary(d) {
  const now = new Date(), y = now.getFullYear(), m = now.getMonth();
  const key = `${y}-${String(m + 1).padStart(2, "0")}`, snap = (d.budgets || {})[key] || {};
  const mine = (d.expenses || []).filter(x => { const t = new Date(x.ts); return t.getFullYear() === y && t.getMonth() === m; });
  const moved = id => (d.moves || []).reduce((n, v) => {
    const t = new Date(v.ts);
    if (t.getFullYear() !== y || t.getMonth() !== m) return n;
    return n + (v.to === id ? v.cents : 0) - (v.from === id ? v.cents : 0);
  }, 0);
  const rows = (d.envelopes || []).filter(e => !e.deleted).map(e => {
    const budget = (e.id in snap ? snap[e.id] : e.budget) + moved(e.id);
    const exps = mine.filter(x => x.env === e.id).sort((a, b) => b.ts - a.ts);
    const spent = exps.reduce((t, x) => t + x.cents, 0);
    return { e, budget, spent, left: budget - spent, exps };
  });
  const budget = rows.reduce((a, r) => a + r.budget, 0), spent = rows.reduce((a, r) => a + r.spent, 0);
  const daysLeft = new Date(y, m + 1, 0).getDate() - now.getDate() + 1;
  const bank = d.bank || {};
  return {
    rows, budget, spent, left: budget - spent, month: W_MONTHS[m],
    days: daysLeft === 1 ? "Last day" : `${daysLeft} days left`,
    toSort: (bank.inbox || []).length,
    // A bank that needs signing in again (same codes as needsLogin in the app).
    signIn: (bank.items || []).some(it => !it.disabled && it.error && W_SIGN_IN.includes(it.error.error_code)),
  };
}
const W_SIGN_IN = ["ITEM_LOGIN_REQUIRED", "PENDING_EXPIRATION", "PENDING_DISCONNECT", "NO_TOKEN",
  "OAUTH_INVALID_TOKEN", "OAUTH_CONSENT_EXPIRED", "INVALID_ACCESS_TOKEN"];

function wText(parent, str, size, color, weight = "regular") {
  const t = parent.addText(str);
  t.font = weight === "bold" ? Font.boldRoundedSystemFont(size)
    : weight === "semibold" ? Font.semiboldSystemFont(size) : Font.systemFont(size);
  t.textColor = color; t.lineLimit = 1; t.minimumScaleFactor = 0.5;
  return t;
}
function wMeter(parent, width, frac, color, over) {
  const track = parent.addStack();
  track.size = new Size(width, 6); track.cornerRadius = 3;
  track.backgroundColor = over ? new Color("#FF3B30", 0.28) : WC.fill;
  const f = Math.max(0, Math.min(1, frac));
  if (f > 0) {
    const bar = track.addStack();
    bar.size = new Size(Math.max(6, Math.round(width * f)), 6); bar.cornerRadius = 3; bar.backgroundColor = color;
  }
  track.addSpacer();
}
// How full a bar is: the share of the budget still left (bars start full and
// shrink), or spent if Settings says so. Same as the app's meter().
let wSpentBars = false;
const wFrac = (spent, budget) => wSpentBars ? (budget > 0 ? spent / budget : spent > 0 ? 1 : 0)
  : budget > 0 ? (budget - spent) / budget : 0;

// Red count of charges waiting in the Inbox, like an app badge.
const wBadgeW = n => Math.max(17, String(n > 99 ? "99+" : n).length * 7 + 8);
function wBadge(parent, n) {
  const b = parent.addStack();
  b.size = new Size(wBadgeW(n), 17); b.cornerRadius = 8.5; b.backgroundColor = new Color("#FF3B30");
  b.centerAlignContent(); b.addSpacer();
  const t = b.addText(n > 99 ? "99+" : String(n));
  t.font = Font.semiboldSystemFont(11); t.textColor = Color.white(); t.lineLimit = 1;
  b.addSpacer();
}
// Rough width of text in points (SF Pro): narrow spaces and punctuation,
// wide capitals; bold is a little wider. Errs on the wide side.
function wTextW(str, size, weight = "regular") {
  let em = 0;
  for (const c of str) em += c === " " ? 0.28 : /[.,:']/.test(c) ? 0.3 : c === "-" ? 0.42 : /[A-Z]/.test(c) ? 0.7 : /[0-9$]/.test(c) ? 0.64 : c === "…" ? 1 : 0.57;
  return em * size * (weight === "bold" ? 1.08 : weight === "semibold" ? 1.04 : 1) + 2;
}
// Text that must fit `room` points: the largest size up to `size` that fits,
// never below `min` (then it's shortened with "…"). iOS can shrink text by
// itself, but in a fixed-width row it may instead centre it and cut off both
// ends, so it's sized here.
const wFitSize = (str, room, size, weight) => Math.min(size, Math.floor((room - 2) / (wTextW(str, 1, weight) - 2) * 2) / 2);
function wFit(parent, str, room, size, min, color, weight) {
  const sz = Math.max(min, wFitSize(str, room, size, weight));
  while (str.length > 1 && wTextW(str, sz, weight) > room) str = str.slice(0, -2).trimEnd() + "…";
  return wText(parent, str, sz, color, weight);
}

// Caption row: the caption, then a warning if a bank needs signing in again
// and the Inbox count. With both showing on a narrow widget, "Left to
// spend" becomes "Left" rather than tiny text.
function wCaption(parent, caption, width, s, short) {
  const row = parent.addStack(); row.centerAlignContent(); row.size = new Size(width, 0);
  const extra = (s.signIn ? 18 : 0) + (s.toSort ? wBadgeW(s.toSort) + 4 : 0), room = width - extra - 4;
  let text = caption.toUpperCase();
  if (short && wFitSize(text, room, 11, "semibold") < 9.5) text = short.toUpperCase();
  wFit(row, text, room, 11, 9.5, WC.sec, "semibold");
  row.addSpacer();
  if (s.signIn) {
    try {
      const img = row.addImage(SFSymbol.named("exclamationmark.triangle.fill").image);
      img.imageSize = new Size(14, 14); img.tintColor = WC.orange;
    } catch (e) { wText(row, "⚠︎", 12, WC.orange, "semibold"); }
    if (s.toSort) row.addSpacer(4);
  }
  if (s.toSort) wBadge(row, s.toSort);
}

// "Left to spend" block (or one envelope's version of it).
function wHeader(parent, { caption, short, left, budget, spent, sub, width, big, s }) {
  wCaption(parent, caption, width, s, short);
  parent.addSpacer(1);
  // In "spent" mode the big number is what's been spent (red once over budget).
  wFit(parent, wFmt(wSpentBars ? spent : left), width - 4, big, Math.round(big * 0.6), left < 0 ? WC.red : WC.label, "bold");
  if (sub) wText(parent, sub, 12, WC.sec);
  parent.addSpacer(6);
  wMeter(parent, width, wFrac(spent, budget), wTone(left, budget), spent > budget);
}

// Rough width of an amount in points, so names can be given whatever is left
// and get truncated instead of pushing the amount off the widget.
const wAmtW = (str, size) => Math.ceil(str.length * size * 0.62) + 2;

// One envelope: colored dot, name, amount left, and optionally a meter.
function wEnvRow(parent, r, width, withMeter, whole) {
  const col = parent.addStack(); col.layoutVertically();
  const line = col.addStack(); line.centerAlignContent(); line.size = new Size(width, 0);
  const amt = wFmt(wSpentBars ? r.spent : r.left, whole);
  wText(line, "●", 10, wEnvColor(r.e)); line.addSpacer(5);
  const nm = line.addStack(); nm.size = new Size(Math.max(30, width - 15 - 6 - wAmtW(amt, 13)), 0);
  wText(nm, r.e.name, 13, WC.label, "semibold"); nm.addSpacer();
  line.addSpacer(); line.addSpacer(6);
  wText(line, amt, 13, wTone(r.left, r.budget), "semibold");
  if (withMeter) { col.addSpacer(3); wMeter(col, width, wFrac(r.spent, r.budget), wTone(r.left, r.budget), r.spent > r.budget); }
}

function wExpRow(parent, x, width) {
  const line = parent.addStack(); line.centerAlignContent(); line.size = new Size(width, 0);
  const t = new Date(x.ts), amt = x.cents < 0 ? "+" + wFmt(-x.cents) : wFmt(x.cents);
  const date = `${W_MONTHS[t.getMonth()].slice(0, 3)} ${t.getDate()}`;
  const dateW = wAmtW(date, 11);
  const nm = line.addStack(); nm.size = new Size(Math.max(30, width - 6 - 4 - dateW - wAmtW(amt, 12)), 0);
  wText(nm, x.title || (x.cents < 0 ? "Refund" : "Expense"), 12, WC.label); nm.addSpacer();
  line.addSpacer(4);
  wText(line, date, 11, WC.sec);
  line.addSpacer(); line.addSpacer(6);
  wText(line, amt, 12, x.cents < 0 ? WC.green : WC.label, "semibold");
}

// Home Screen widget sizes in points, by the screen's long side (from
// Apple's guidelines). Unknown screens are scaled from the 390-pt-wide size.
function widgetBox(family) {
  const TABLE = {
    932: [170, 364, 382], 926: [170, 364, 382], 896: [169, 360, 379], 852: [158, 338, 354],
    844: [158, 338, 354], 812: [155, 329, 345], 736: [159, 348, 357], 667: [148, 321, 324], 568: [141, 292, 311],
  };
  let sw = 390, sh = 844;
  try { const z = Device.screenSize(); sw = Math.min(z.width, z.height); sh = Math.max(z.width, z.height); } catch (e) {}
  const [small, medW, largeH] = TABLE[Math.round(sh)] || [158, 338, 354].map(v => Math.floor(v * sw / 390));
  return family === "small" ? { w: small, h: small } : family === "medium" ? { w: medW, h: small } : { w: medW, h: largeH };
}

function buildWidget(d, family, param) {
  const w = new ListWidget();
  w.url = URLScheme.forRunningScript();
  w.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1000);
  const s = monthSummary(d);
  wSpentBars = (d.settings || {}).bars === "spent";
  const want = (param || "").trim().toLowerCase();
  const one = want ? s.rows.find(r => r.e.name.toLowerCase() === want) : null;
  const subject = one
    ? { caption: one.e.name, left: one.left, budget: one.budget, spent: one.spent }
    : wSpentBars ? { caption: "Spent", short: "Spent", left: s.left, budget: s.budget, spent: s.spent }
    : { caption: "Left to spend", short: "Left", left: s.left, budget: s.budget, spent: s.spent };

  // ---- Lock Screen
  if (family === "accessoryInline") {
    w.addText(wSpentBars ? `${wFmt(subject.spent, true)} spent${one ? " · " + one.e.name : ""}`
      : `${wFmt(subject.left, true)} ${subject.left < 0 ? "over" : "left"}${one ? " · " + one.e.name : ""}`);
    return w;
  }
  if (family === "accessoryCircular") {
    w.addAccessoryWidgetBackground = true;
    const t1 = w.addText(wSpentBars ? "SPENT" : subject.left < 0 ? "OVER" : "LEFT"); t1.font = Font.semiboldSystemFont(9); t1.centerAlignText();
    const t2 = w.addText(wFmt(wSpentBars ? subject.spent : Math.abs(subject.left), true)); t2.font = Font.boldRoundedSystemFont(14);
    t2.minimumScaleFactor = 0.4; t2.lineLimit = 1; t2.centerAlignText();
    return w;
  }
  if (family === "accessoryRectangular") {
    const t1 = w.addText(one ? one.e.name : wSpentBars ? "Spent" : "Left to spend"); t1.font = Font.semiboldSystemFont(12); t1.lineLimit = 1;
    const t2 = w.addText(wFmt(wSpentBars ? subject.spent : subject.left)); t2.font = Font.boldRoundedSystemFont(20); t2.minimumScaleFactor = 0.5; t2.lineLimit = 1;
    const t3 = w.addText(s.days); t3.font = Font.systemFont(11); t3.lineLimit = 1;
    return w;
  }

  // ---- Home Screen
  w.backgroundColor = WC.bg;
  w.setPadding(14, 15, 14, 15);
  // Usable width / height inside the padding, with a little slack so nothing
  // touches the edge.
  const box = widgetBox(family), IW = box.w - 30 - 4, IH = box.h - 28;
  if (!s.rows.length) {
    wText(w, "No envelopes yet", 15, WC.label, "semibold");
    wText(w, "Tap to create one.", 12, WC.sec);
    return w;
  }
  if (want && !one) {
    wText(w, `No envelope named “${param.trim()}”`, 13, WC.label, "semibold").lineLimit = 3;
    w.addSpacer(2);
    wText(w, "Check the widget's Parameter (long-press → Edit Widget).", 12, WC.sec).lineLimit = 3;
    return w;
  }

  if (family === "medium") {
    const row = w.addStack(); row.layoutHorizontally();
    const LW = Math.floor((IW - 14) * 0.4), RW = IW - 14 - LW;
    const left = row.addStack(); left.layoutVertically(); left.size = new Size(LW, 0);
    wHeader(left, { ...subject, sub: null, width: LW, big: 24, s });
    left.addSpacer();
    wText(left, s.days, 11, WC.sec);
    row.addSpacer(14);
    const right = row.addStack(); right.layoutVertically(); right.spacing = 8; right.size = new Size(RW, 0);
    if (one) one.exps.slice(0, 5).forEach(x => wExpRow(right, x, RW));
    else s.rows.slice(0, 3).forEach(r => wEnvRow(right, r, RW, true));
    if (one && !one.exps.length) wText(right, "No expenses this month.", 12, WC.sec);
    right.addSpacer();
    return w;
  }

  if (family === "large") {
    wHeader(w, { ...subject, sub: s.days, width: IW, big: 32, s });
    w.addSpacer(14);
    const list = w.addStack(); list.layoutVertically(); list.spacing = one ? 7 : 9;
    // The header takes ~96 pt; each envelope row ~35 pt, each expense row ~22 pt.
    const room = IH - 96;
    if (one) {
      one.exps.slice(0, Math.max(1, Math.floor(room / 22))).forEach(x => wExpRow(list, x, IW));
      if (!one.exps.length) wText(list, "No expenses this month.", 12, WC.sec);
    } else s.rows.slice(0, Math.max(1, Math.floor(room / 35))).forEach(r => wEnvRow(list, r, IW, true));
    w.addSpacer();
    return w;
  }

  // small
  wHeader(w, { ...subject, sub: s.days, width: IW, big: 26, s });
  w.addSpacer();
  if (one) {
    wText(w, `Spent ${wFmt(one.spent)}`, 12, WC.sec);
    if (one.exps[0]) wText(w, `Last: ${one.exps[0].title || "Expense"} · ${wFmt(one.exps[0].cents)}`, 12, WC.sec);
  } else {
    const list = w.addStack(); list.layoutVertically(); list.spacing = 3;
    s.rows.slice(0, 2).forEach(r => wEnvRow(list, r, IW, false, true));
  }
  return w;
}

// ================================================================ run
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
