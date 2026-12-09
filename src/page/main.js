// The app inside the web view: the page bundle starts here (the build puts
// it into the page as text; see script/page.js). It can't use anything from
// the Scriptable side; data comes in through window.__boot (page/data.js).
//
// Modules are listed in the order they should load. Most only define things;
// the few that do something straight away (fill in data defaults, save
// colours, clear the old Trash, create the app state) need the ones above
// them. Event listeners are added below, in this order.
import "./data.js";
import "./bridge.js";
import "./helpers.js";
import "./icons.js";
import "./model.js";
import "./payments.js";

// Tabs and rows
import { render } from "./render.js";
import "./envelopes.js";
import "./history.js";
import "./rows.js";
import "./expenses.js";
import "./accounts.js";
import { initSearchKeys } from "./search.js";
import "./charts.js";

// Banks, Inbox, Settings
import { initBank } from "./bank.js";
import { initPullToRefresh } from "./inbox.js";
import "./banks.js";
import "./settings.js";
import "./merchants.js";
import "./subscriptions.js";
import "./update.js";

// Touch
import { initTabDrag, initTaps } from "./actions.js";
import { initDrag } from "./drag.js";
import { initSwipe } from "./swipe.js";
import "./trash.js";

// Sheets
import "./sheets.js";
import "./expense-sheet.js";
import "./envelope-sheet.js";

initSearchKeys();
initPullToRefresh();
initTaps();
initTabDrag();
initDrag();
initSwipe();
render();
initBank();
// Tell the Scriptable side the page is on screen (animation frames only run
// once it's visible and drawn); it waits for this before talking to the page.
requestAnimationFrame(() => requestAnimationFrame(() => { window.__painted = true; }));
