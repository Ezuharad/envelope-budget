// Runs inside the app's page, before the app's own code. It is inlined into
// the page as text (pageShim.toString()), so it must not use anything outside
// itself.
//
//  • Clock: shifts Date so the page sees the mock's "today".
//  • Touch: the app only listens to touch events, so mouse drags are turned
//    into touches, following iOS rules: no tap after a drag or a long press,
//    and dragging scrolls the page unless the app takes the gesture.
//  • Errors: reported to the mock page.

export function pageShim(opts) {
  // ---------------------------------------------------------------- clock
  if (opts.offset) {
    const RealDate = Date, off = opts.offset;
    class SimDate extends RealDate {
      constructor(...a) { if (a.length) super(...a); else super(RealDate.now() + off); }
      static now() { return RealDate.now() + off; }
    }
    window.Date = SimDate;
  }

  // ---------------------------------------------------------------- hairlines
  // The app draws separators .5pt thick: crisp on the iPhone's 3× screen, but
  // on an ordinary monitor the browser drops some of them. Draw them 1px there.
  if (devicePixelRatio < 3) addEventListener("DOMContentLoaded", () => {
    const fix = rules => {
      for (const r of rules) {
        if (r.cssRules) fix(r.cssRules);
        if (!r.style) continue;
        for (const prop of [...r.style]) if (/^0?\.5px$/.test(r.style.getPropertyValue(prop).trim())) r.style.setProperty(prop, "1px");
      }
    };
    for (const sh of document.styleSheets) { try { fix(sh.cssRules); } catch (e) {} }
  });

  // ---------------------------------------------------------------- errors
  const report = m => { try { parent.__simPageError && parent.__simPageError(m); } catch (e) {} };
  addEventListener("error", e => report(e.error && e.error.stack || e.message));
  addEventListener("unhandledrejection", e => report("Unhandled promise rejection: " + (e.reason && e.reason.stack || e.reason)));

  // ---------------------------------------------------------------- touch
  let cur = null, suppressClick = false;
  const touch = (target, e) => new Touch({
    identifier: 1, target, clientX: e.clientX, clientY: e.clientY, pageX: e.pageX, pageY: e.pageY,
    screenX: e.screenX, screenY: e.screenY, radiusX: 11, radiusY: 11, force: 1,
  });
  const fire = (type, e) => {
    const t = touch(cur.target, e), ended = type === "touchend" || type === "touchcancel";
    const ev = new TouchEvent(type, { bubbles: true, cancelable: type !== "touchcancel", composed: true,
      touches: ended ? [] : [t], targetTouches: ended ? [] : [t], changedTouches: [t] });
    return cur.target.dispatchEvent(ev);
  };
  const scroller = el => {
    for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      const s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight) return el;
    }
    return document.scrollingElement;
  };
  const end = (type, e) => {
    if (!cur) return;
    fire(type, e);
    // iOS doesn't send a tap after a drag or a long press.
    suppressClick = cur.moved || Date.now() - cur.t0 > 500;
    cur = null;
  };
  addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    if (cur) end("touchcancel", e);
    cur = { target: e.target, x: e.clientX, y: e.clientY, lastY: e.clientY, t0: Date.now(), moved: false, taken: false,
      scroll: scroller(e.target) };
    suppressClick = false;
    fire("touchstart", e);
  }, true);
  addEventListener("pointermove", e => {
    if (!cur || e.pointerType !== "mouse") return;
    if (!(e.buttons & 1)) { end("touchend", e); return; }
    if (Math.hypot(e.clientX - cur.x, e.clientY - cur.y) > 8) cur.moved = true;
    const taken = !fire("touchmove", e);
    if (taken) cur.taken = true;
    // Finger scrolling, unless the app is using this gesture (pull to sync,
    // sliding a row, scrubbing the chart).
    if (cur.moved && !cur.taken && cur.scroll) cur.scroll.scrollTop -= e.clientY - cur.lastY;
    cur.lastY = e.clientY;
  }, true);
  addEventListener("pointerup", e => { if (e.pointerType === "mouse") end("touchend", e); }, true);
  addEventListener("pointercancel", e => { if (e.pointerType === "mouse") end("touchcancel", e); }, true);
  document.addEventListener("mouseleave", e => end("touchcancel", e));
  addEventListener("click", e => {
    if (suppressClick && !e.target.closest("input,select,textarea,label")) { e.stopPropagation(); e.preventDefault(); }
    suppressClick = false;
  }, true);
  addEventListener("dragstart", e => e.preventDefault(), true);
}

// CSS added to the page: hidden scrollbars (iOS overlays its own), and a
// fingertip cursor.
export const SHIM_CSS = `
::-webkit-scrollbar{width:0;height:0}
html{scrollbar-width:none}
html,body,*{cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Ccircle cx='12' cy='12' r='9' fill='rgba(128,128,128,.35)' stroke='rgba(255,255,255,.8)' stroke-width='1.5'/%3E%3C/svg%3E") 12 12,pointer!important}
input,textarea{cursor:text!important}
`;
