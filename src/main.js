// Envelope Budget for Scriptable (web UI + widget + Plaid)
// icon-color: green; icon-glyph: envelope;
//
// Copy dist/Envelope Budget.js into Scriptable. It's built from the files in
// src/ (npm run build): each `// @include` line below is replaced by that
// file, and comments are left out.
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
const VERSION = "2.1.0";

// @include shared.js

// @include storage.js

// @include page.js

// @include styles.css as CSS

// @include app.js

// @include plaid.js

// @include widget.js

// @include run.js
