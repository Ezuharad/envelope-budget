  // App state, drawing the current tab and the tab bar, budget meters.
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
  const barsSpent = () => showsSpent(data);
  function meter(spent, budget, t) {
    const pct = barFrac(spent, budget, barsSpent()) * 100;
    return `<div class="meter${!barsSpent() && spent > budget ? " over" : ""}"><i class="${t}" style="width:${pct}%"></i></div>`;
  }
