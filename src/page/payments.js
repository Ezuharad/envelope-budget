// Payment requests (Venmo, Cash App, PayPal).
// Links that open the payer's app to pay you a set amount. Zelle has no
// such links, so it isn't here. (Cash App's amount-in-link isn't documented.)
import { data } from "./data.js";

export const PAY = {
  venmo: { name: "Venmo", color: "#008CFF", mark: "V", hint: "@username",
    link: (u, c, note) => `https://venmo.com/${encodeURIComponent(u.replace(/^@/, ""))}?txn=pay&amount=${(c / 100).toFixed(2)}&note=${encodeURIComponent(note).replace(/%20/g, "+")}` },
  cashapp: { name: "Cash App", color: "#00C244", mark: "$", hint: "$Cashtag",
    link: (u, c) => `https://cash.app/$${encodeURIComponent(u.replace(/^\$/, ""))}/${(c / 100).toFixed(2)}` },
  paypal: { name: "PayPal", color: "#003087", mark: "P", hint: "paypal.me name",
    link: (u, c) => `https://paypal.me/${encodeURIComponent(u.replace(/^.*paypal\.me\//i, "").replace(/\/.*$/, ""))}/${(c / 100).toFixed(2)}` },
};
// A simple mark for each service (not the official logo).
export const payMark = k => `<svg viewBox="0 0 24 24"><text x="12" y="${k === "cashapp" ? 18 : 17.5}" text-anchor="middle" font-size="${k === "cashapp" ? 18 : 17}" font-weight="800" font-family="-apple-system,system-ui,sans-serif" fill="currentColor">${PAY[k].mark}</text></svg>`;
// The service picked in Settings, if it has a username.
export const payCfg = () => {
  const p = data.settings.pay;
  return p && PAY[p.use] && (p.names || {})[p.use] ? { key: p.use, svc: PAY[p.use], user: p.names[p.use] } : null;
};
