  // Small helpers: dates, money, escaping. (More in shared.js.)
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const nowYM = () => { const d = new Date(); return { y: d.getFullYear(), m: d.getMonth() }; };
  const daysIn = (y, m) => new Date(y, m + 1, 0).getDate();
  const isCur = (y, m) => { const n = nowYM(); return n.y === y && n.m === m; };
  const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const sum = a => a.reduce((t, x) => t + x.cents, 0);
  const $ = (s, r = document) => r.querySelector(s);

  const fmt = (c, whole) => money(c, whole, CUR);
  function parseCents(s) {
    s = String(s || "").replace(/[^0-9.,]/g, "");
    // A final "." or "," followed by 1–2 digits is the decimal point; any other
    // separators are thousands separators ("1,500" → 1500, "12,50" → 12.50).
    const dec = s.match(/[.,](\d{1,2})$/);
    s = dec ? s.slice(0, -dec[0].length).replace(/[.,]/g, "") + "." + dec[1] : s.replace(/[.,]/g, "");
    const n = parseFloat(s);
    return isNaN(n) ? null : Math.round(n * 100);
  }
