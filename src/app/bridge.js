  // Page ↔ Scriptable bridge.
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
