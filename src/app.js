// Everything in app() runs inside the web view. It's put into the page as
// text (app.toString()), so it can't use anything defined outside it: the
// files in app/ are its body, which is why they're indented.
function app(DATA, CUR, VER) {
  // @include app/data.js
  // @include app/bridge.js
  // @include shared.js
  // @include app/helpers.js
  // @include app/icons.js
  // @include app/model.js
  // @include app/payments.js

  // Tabs and rows
  // @include app/render.js
  // @include app/envelopes.js
  // @include app/history.js
  // @include app/rows.js
  // @include app/expenses.js
  // @include app/search.js
  // @include app/charts.js

  // Banks, Inbox, Settings
  // @include app/bank.js
  // @include app/inbox.js
  // @include app/banks.js
  // @include app/settings.js
  // @include app/merchants.js

  // Touch
  // @include app/actions.js
  // @include app/drag.js
  // @include app/swipe.js
  // @include app/trash.js

  // Sheets
  // @include app/sheets.js
  // @include app/expense-sheet.js
  // @include app/envelope-sheet.js

  render();
  initBank();
}
