  // Hold an envelope to jiggle, then drag to reorder.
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
