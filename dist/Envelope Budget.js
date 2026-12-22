// icon-color: green; icon-glyph: envelope;
// Gudget 2.17.0 · build 30 · bcf4685
// Includes noble-curves, noble-hashes and noble-post-quantum: MIT License, (c) Paul Miller (paulmillr.com)

var define_RELEASE_KEYS_default = { ed25519: "yENWVE9YvjvTZBSbynW5oKaQGteT47X6T2VhCM7Fum4=", slhdsa: "UU6wqJr6UfLTehemgkBIL8JycBSdi2cDVtiPZw74rMA=" };

var styles_default = `:root{--bg:#F2F2F7;--card:#FFF;--label:#000;--sec:rgba(60,60,67,.6);--ter:rgba(60,60,67,.3);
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
.icon{color:var(--blue);width:44px;height:44px;display:grid;place-items:center;margin-right:-10px;position:relative}
.icon .badge.dot{top:7px;left:28px}
.icon svg{width:24px;height:24px}
.large{font-size:34px;font-weight:700;letter-spacing:.3px;margin:0 0 12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.title-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 12px}
.title-row .large{margin:0;min-width:0}
.title-acts{display:flex;align-items:center;gap:6px;flex:none}
.hero{background:var(--card);border-radius:14px;padding:16px}
.cards{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}
.cards::-webkit-scrollbar{display:none}
.cards>.hero{flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always}
.dots{display:flex;justify-content:center;margin:2px 0 -4px}
.dots button{width:22px;height:18px;display:grid;place-items:center;padding:0}
.dots button::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--ter);transition:background .2s}
.dots button.on::before{background:var(--sec)}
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
.meta.neg{color:var(--red)}
.amt{text-align:right;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
.amt small{display:block;font-size:12px;font-weight:400;color:var(--sec)}
#envList .amt,#saveList .amt{flex:none;width:calc(var(--amt) + 2px)}
.amt.green{color:var(--green)}.amt.orange{color:var(--orange)}.amt.red{color:var(--red)}
.disclosure{color:var(--ter);width:8px;flex:none}
.del{display:none;position:absolute;left:-8px;top:-8px;width:26px;height:26px;border-radius:50%;background:#8E8E93;
place-items:center;z-index:2;box-shadow:0 1px 4px rgba(0,0,0,.3)}
.del span{width:11px;height:2.5px;background:#fff;border-radius:2px;display:block}
.grip{display:none;color:var(--ter);width:22px;flex:none}
body.edit .del{display:grid}body.edit .grip{display:block}
body.edit :is(.env,.acct-row){animation:jiggle .25s ease-in-out infinite alternate}
body.dragging :is(.env,.acct-row){animation:none}
body.dragging :is(.env,.acct-row):not(.lifted){transition:transform .22s cubic-bezier(.2,.8,.2,1)}
.lifted{z-index:5;box-shadow:0 16px 36px rgba(0,0,0,.28)}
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
#chart svg{display:block;touch-action:pan-y;overflow:visible}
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
.m-logo{width:30px;height:30px;border-radius:7px;flex:none;background:var(--fill);position:relative;overflow:hidden;display:grid;place-items:center}
.m-logo::before{content:attr(data-letter);font-size:14px;font-weight:600;color:var(--sec)}
.m-logo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#fff}
.swipe-body{position:relative;background:var(--card);display:flex;align-items:center;gap:12px;padding:10px 16px;min-height:58px;
transition:transform .25s cubic-bezier(.2,.8,.2,1)}
.swipe:not(:last-child) .swipe-body::after{content:"";position:absolute;left:16px;right:16px;bottom:0;height:.5px;background:var(--sep)}
.swipe .main{flex:1;min-width:0}
.c-grid{stroke:var(--sep);stroke-width:1}
.c-zero{stroke:var(--red);stroke-width:1.2;opacity:.7}
.c-lbl{fill:var(--sec);font-size:10px;font-family:-apple-system,system-ui,sans-serif}
.c-dim{fill:var(--card);opacity:.65}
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
.chips .chip-h{font-size:13px;color:var(--sec);text-transform:uppercase;letter-spacing:.02em;padding:4px 4px 0}
.chips .chip-sep{height:1px;background:var(--sep);margin:6px 4px 2px}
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
.cal-d.future{opacity:.35}.cal-d:disabled{color:inherit}
.cal-d.sel{background:var(--fill)}
.cal-d .dots{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;align-content:center;gap:2px;flex:none}
.cal-d{--gap:var(--card)}.cal-d.sel{--gap:var(--fill)}.cal-d.today{--gap:var(--label)}
.cal-d .dots i{border-radius:50%;flex:none;background:var(--c)}
.cal-d .dots i.ref{background:none;box-shadow:inset 0 0 0 1.5px var(--c)}
.cal-d .dots i.big{box-shadow:inset 0 0 0 1.5px var(--c),inset 0 0 0 3px var(--gap)}
.cal-d .dots i.ref.big{box-shadow:inset 0 0 0 1.5px var(--c),inset 0 0 0 3px var(--gap),inset 0 0 0 4.5px var(--c)}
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
/* An account under its bank: the full width, its icon under the bank's. */
.acct{display:flex;align-items:center;gap:12px;width:100%;padding:6px 16px;min-height:48px;text-align:left;position:relative;font-size:15px}
.acct::before{content:"";position:absolute;left:16px;right:16px;top:0;height:.5px;background:var(--sep)}
.acct-ico{width:30px;height:20px;color:var(--sec);flex:none;display:flex;justify-content:center}.acct-ico svg{width:20px;height:20px}
#bankAccts .acct:first-child::before{display:none}
.acct .main{flex:1;min-width:0}
.acct-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pickenv .tick{display:flex;visibility:hidden}.pickenv .tick svg{color:var(--blue)}
.pickenv button.on .tick{visibility:visible}
.tm{position:relative;border-radius:10px;overflow:hidden}
.exp-seg{margin:12px 0 14px}.exp-seg[hidden]{display:none}
.exp-seg button{display:flex;align-items:center;justify-content:center;gap:5px;font-variant-numeric:tabular-nums}.exp-seg svg{width:20px;height:20px;display:block}.exp-seg button:first-child svg{width:24px;height:24px;margin:-2px 0}
.mi{display:inline-flex;width:13px;height:13px;margin-right:5px;vertical-align:-2px;color:var(--sec)}.mi svg{width:13px;height:13px}
/* Banks: account flags (not importing, hidden) after its type and number */
.acct .meta .mi:first-of-type{margin-left:7px}
.pend .name,.pend .amt{font-style:italic}
.swipe-del.restore{background:var(--blue)}
.trash-ico{display:flex;width:18px;margin-right:8px;flex:none;font-style:normal}.trash-ico svg{width:18px;height:18px;color:var(--sec)!important}
.meta .trash-ico{display:inline-flex;width:12px;margin-right:5px;vertical-align:-1px}.meta .trash-ico svg{width:12px;height:12px}
.set-row .val.accent{color:var(--blue)}.set-row .val.danger{color:var(--red)}
#version{font-variant-numeric:tabular-nums}
.tm-cell{position:absolute;border-radius:5px;padding:5px 6px;text-align:left;color:#fff;overflow:hidden;display:flex;flex-direction:column;
justify-content:flex-start;gap:1px;transition:opacity .2s,filter .2s;text-shadow:0 1px 2px rgba(0,0,0,.25)}
.tm-cell span{font-size:12px;font-weight:600;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.tm-cell small{font-size:11px;opacity:.9;font-variant-numeric:tabular-nums}
.tm-cell.dim{filter:saturate(.35);opacity:.35!important}
.tm-cell.sel{box-shadow:inset 0 0 0 2px var(--card)}

/* Settings → Accounts */
.hero-lines{display:flex;flex-direction:column;gap:2px;margin-top:6px;font-size:15px;font-variant-numeric:tabular-nums}
.hero-lines div{display:flex;justify-content:space-between;color:var(--sec)}.hero-lines b{font-weight:600;color:var(--label)}
.acct-list .amt{flex:none;min-width:calc(var(--amt) + 2px)}
.acct-row{min-height:64px}
.acct-row .mask{font-weight:400;color:var(--sec)}
.acct-meta{display:flex;white-space:nowrap;min-width:0}
.acct-meta .bn{overflow:hidden;text-overflow:ellipsis;min-width:0}.acct-meta .rest{flex:none;white-space:pre}
/* A card's bar is grey below the warning level. */
.card-meter i.grey{background:rgba(120,120,128,.75)}
@media (prefers-color-scheme:dark){.card-meter i.grey{background:rgba(235,235,245,.6)}}
.acct-row.out .amt{color:var(--sec)}
body:not(.edit) .acct-row:active{background:var(--fill)}
.badge.dot{min-width:10px;width:10px;height:10px;padding:0;top:0;left:22px}
.alert-dot{position:relative;top:-6px;width:8px;height:8px;border-radius:50%;background:var(--red);flex:none}
.set-row .alert-dot{top:0;width:10px;height:10px}
.head-spin{justify-self:start;display:flex;width:22px;height:22px;color:var(--sec)}.head-spin svg{width:22px;height:22px;animation:spin .8s linear infinite}
.head-spin[hidden]{display:flex;visibility:hidden}
.acct-facts{margin-top:18px}
.toggle.roomy{min-height:52px;font-size:17px}
.acct-facts .conn{min-height:46px}.acct-facts .val{color:var(--sec);font-variant-numeric:tabular-nums}
.amount.orange{color:var(--orange)}.amount.red{color:var(--red)}
.hidden-acct .main{opacity:.5}

/* Settings → Merchants → Subscriptions */
.sub-row .main{flex:1;min-width:0}
.sub-row .amt{font-weight:500}
.sub-row.stopped .main,.sub-row.stopped .amt,.sub-row.stopped .m-logo{opacity:.5}
.sub-charge{min-height:52px}.sub-charge .name{font-weight:400}.sub-charge .amt{font-weight:500}
/* Add Subscription: a charge to pick */
.pick-row{display:flex;align-items:center;gap:12px;width:100%;padding:10px 16px;min-height:58px;text-align:left;position:relative}
.pick-row+.pick-row::before{content:"";position:absolute;left:16px;right:16px;top:0;height:.5px;background:var(--sep)}
.pick-row .main{flex:1;min-width:0}.pick-row .name{font-weight:400}.pick-row .meta{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pick-row .amt{font-weight:500}
.pick-row:active{background:var(--fill)}
`;

var CURRENCY = "$";
var VERSION = "2.17.0";
var BUILD = "30 · bcf4685";

function buildHTML(d) {
  const boot = JSON.stringify({ data: d, cur: CURRENCY, ver: VERSION, build: BUILD }).replace(/</g, "\\u003c");
  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<style>${styles_default}</style></head>
<body><main id="view"></main>
<nav class="tabbar" id="tabbar"></nav>
<script>window.__boot = ${boot};<\/script>
<script id="app">
${'(() => {\n  var boot = window.__boot;\n  var CUR = boot.cur;\n  var VER = boot.ver;\n  var BUILD = boot.build;\n  var data = (\n    boot.data\n  );\n  data.envelopes = data.envelopes || [];\n  data.expenses = data.expenses || [];\n  data.budgets = data.budgets || {};\n  data.moves = data.moves || [];\n  data.bank = data.bank || {};\n  data.bank.items = data.bank.items || [];\n  data.bank.inbox = data.bank.inbox || [];\n  data.bank.ignored = data.bank.ignored || [];\n  data.trash = data.trash || [];\n  var trashMoved = !!data.bank.trash;\n  if (trashMoved) {\n    for (const { trashedAt, ...item } of data.bank.trash) data.trash.push({ type: "charge", item, trashedAt });\n    delete data.bank.trash;\n  }\n  for (const it of data.bank.items) {\n    const accts = Object.values(it.accounts || {});\n    if (it.disabled && accts.length) {\n      for (const a of accts) a.noImport = true;\n      delete it.disabled;\n    }\n  }\n  data.bank.rules = data.bank.rules || {};\n  data.bank.ruleNames = data.bank.ruleNames || {};\n  data.bank.logos = data.bank.logos || {};\n  data.bank.subs = data.bank.subs || { added: [], dismissed: [] };\n  data.bank.subs.added = data.bank.subs.added || [];\n  data.bank.subs.dismissed = data.bank.subs.dismissed || [];\n  data.settings = data.settings || {};\n\n  var waiter = null;\n  var outq = [];\n  window.__wait = function() {\n    if (outq.length) {\n      completion(outq.shift());\n      return;\n    }\n    const done = completion;\n    waiter = done;\n    setTimeout(() => {\n      if (waiter === done) {\n        waiter = null;\n        done("");\n      }\n    }, 2e3);\n  };\n  function post(obj, isSave) {\n    const m = JSON.stringify(obj);\n    if (waiter) {\n      const w = waiter;\n      waiter = null;\n      w(m);\n      return;\n    }\n    if (isSave) {\n      const k = outq.findIndex((x) => x.startsWith(\'{"type":"save"\'));\n      if (k >= 0) {\n        outq[k] = m;\n        return;\n      }\n    }\n    outq.push(m);\n  }\n  function save() {\n    post({ type: "save", data }, true);\n  }\n  var calls = {};\n  var callSeq = 0;\n  function ask(type, op, args) {\n    return new Promise((resolve, reject) => {\n      const id = ++callSeq;\n      calls[id] = { resolve, reject };\n      post({ type, id, op, args });\n    });\n  }\n  var plaid = (op, args) => ask("plaid", op, args);\n  window.__reply = (r) => {\n    const c = calls[r.id];\n    if (!c) return;\n    delete calls[r.id];\n    r.ok ? c.resolve(r.result) : c.reject(r.error);\n  };\n\n  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];\n  var pad = (n) => String(n).padStart(2, "0");\n  var keyOf = (y, m) => `${y}-${pad(m + 1)}`;\n  var commas = (s) => s.replace(/\\B(?=(\\d{3})+(?!\\d))/g, ",");\n  function money(c, whole, cur) {\n    const a = Math.abs(c) / 100;\n    return (c < 0 ? "-" : "") + cur + commas(whole ? String(Math.round(a)) : a.toFixed(2));\n  }\n  function paceFrac(y, m) {\n    const n = new Date(), ny = n.getFullYear(), nm = n.getMonth();\n    if (y === void 0 || y === ny && m === nm) return n.getDate() / new Date(ny, nm + 1, 0).getDate();\n    return y < ny || y === ny && m < nm ? 1 : 0;\n  }\n  var isSaving = (e) => !!e.keep;\n  var paced = (e) => e.pace !== false && !isSaving(e);\n  var tone = (left, budget, y, m, tracksPace = true) => left < 0 ? "red" : tracksPace && budget > 0 && (budget - left) / budget > paceFrac(y, m) + 1e-9 ? "orange" : "green";\n  function totalTone(rows, y, m) {\n    const sumOf = (list, k) => list.reduce((a, r) => a + r[k], 0);\n    if (sumOf(rows, "budget") - sumOf(rows, "spent") < 0) return "red";\n    const p = rows.filter((r) => paced(r.e)), pb = sumOf(p, "budget");\n    return tone(pb - sumOf(p, "spent"), pb, y, m) === "green" ? "green" : "orange";\n  }\n  function netMoved(moves, id, y, m, skipId) {\n    let n = 0;\n    for (const v of moves || []) {\n      if (v.id === skipId) continue;\n      const d = new Date(v.ts);\n      if (d.getFullYear() !== y || d.getMonth() !== m) continue;\n      if (v.to === id) n += v.cents;\n      if (v.from === id) n -= v.cents;\n    }\n    return n;\n  }\n  function snapshotBudget(d, env, y, m) {\n    const snap = (d.budgets || {})[keyOf(y, m)];\n    return snap && env.id in snap ? snap[env.id] : env.budget;\n  }\n  var monthBudget = (d, env, y, m) => snapshotBudget(d, env, y, m) + netMoved(d.moves, env.id, y, m);\n  function carriedIn(d, env, y, m) {\n    if (!isSaving(env)) return 0;\n    let [Y, M] = String(env.keep).split("-").map(Number);\n    M--;\n    if (!(Y >= 0 && M >= 0) || Y > y || Y === y && M >= m) return 0;\n    const spent = {};\n    for (const x of d.expenses || []) {\n      if (x.env !== env.id) continue;\n      const t = new Date(x.ts), k = keyOf(t.getFullYear(), t.getMonth());\n      spent[k] = (spent[k] || 0) + x.cents;\n    }\n    let n = 0;\n    for (; Y < y || Y === y && M < m; M === 11 ? (Y++, M = 0) : M++) n += monthBudget(d, env, Y, M) - (spent[keyOf(Y, M)] || 0);\n    return n;\n  }\n  var envMoney = (d, env, y, m) => monthBudget(d, env, y, m) + carriedIn(d, env, y, m);\n  var showsSpent = (d) => (d.settings || {}).bars === "spent";\n  var showsCents = (d) => (d.settings || {}).cents !== false;\n  function barFrac(spent, budget, spentMode) {\n    const f = spentMode ? budget > 0 ? spent / budget : spent > 0 ? 1 : 0 : budget > 0 ? (budget - spent) / budget : 0;\n    return Math.max(0, Math.min(1, f));\n  }\n  var needsLogin = (code) => [\n    "ITEM_LOGIN_REQUIRED",\n    "PENDING_EXPIRATION",\n    "PENDING_DISCONNECT",\n    "NO_TOKEN",\n    "OAUTH_INVALID_TOKEN",\n    "OAUTH_CONSENT_EXPIRED",\n    "INVALID_ACCESS_TOKEN"\n  ].includes(code);\n  var PASSING = [\n    "NETWORK",\n    "PRODUCT_NOT_READY",\n    "RATE_LIMIT",\n    "RATE_LIMIT_EXCEEDED",\n    "INSTITUTION_DOWN",\n    "INSTITUTION_NOT_RESPONDING",\n    "INSTITUTION_NOT_AVAILABLE",\n    "INTERNAL_SERVER_ERROR",\n    "PLANNED_MAINTENANCE",\n    "INVALID_API_KEYS"\n  ];\n  var bankBroken = (it) => !!it.error && !PASSING.includes(it.error.error_code);\n  var bankTrouble = (d) => (d.bank && d.bank.items || []).some(bankBroken);\n  var CARD_WARN_DEFAULT = 30;\n  var cardWarnPct = (d) => {\n    const v = (d.settings || {}).cardWarn;\n    return typeof v === "number" ? v : CARD_WARN_DEFAULT;\n  };\n  var cardUsed = (a) => {\n    const b = a.bal;\n    if (!b || !b.limit || b.limit <= 0 || b.current == null) return null;\n    return Math.max(0, b.current) / b.limit;\n  };\n  function cardTone(a, warnPct) {\n    const u = cardUsed(a);\n    if (u == null) return "green";\n    if (u >= 1 - 1e-9) return "red";\n    return warnPct > 0 && u * 100 >= warnPct - 1e-9 ? "orange" : "green";\n  }\n\n  var uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);\n  var nowYM = () => {\n    const d = new Date();\n    return { y: d.getFullYear(), m: d.getMonth() };\n  };\n  var daysIn = (y, m) => new Date(y, m + 1, 0).getDate();\n  var isCur = (y, m) => {\n    const n = nowYM();\n    return n.y === y && n.m === m;\n  };\n  var todayStr = () => {\n    const d = new Date();\n    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;\n  };\n  var esc = (s) => String(s).replace(/[&<>"\']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", \'"\': "&quot;", "\'": "&#39;" })[c]);\n  var targetOf = (e) => (\n    e.target\n  );\n  var sum = (a) => a.reduce((t, x) => t + x.cents, 0);\n  var $ = (s, r = document) => r.querySelector(s);\n  var fmt = (c, whole, exact) => money(c, exact ? false : whole || !showsCents(data), CUR);\n  function parseCents(s) {\n    s = String(s || "").replace(/[^0-9.,]/g, "");\n    const dec = s.match(/[.,](\\d{1,2})$/);\n    s = dec ? s.slice(0, -dec[0].length).replace(/[.,]/g, "") + "." + dec[1] : s.replace(/[.,]/g, "");\n    const n = parseFloat(s);\n    return isNaN(n) ? null : Math.round(n * 100);\n  }\n\n  var I = {\n    grip: \'<svg viewBox="0 0 22 22" width="22" height="22"><path d="M4 7h14M4 11h14M4 15h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>\',\n    env: \'<svg viewBox="0 0 28 28"><rect x="3.5" y="6.5" width="21" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M4.5 8.5l9.5 6.5 9.5-6.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>\',\n    chart: \'<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="4.5" y="13" width="5" height="10.5" rx="1.3"/><rect x="11.5" y="5" width="5" height="18.5" rx="1.3"/><rect x="18.5" y="9.5" width="5" height="14" rx="1.3"/></svg>\',\n    list: \'<svg viewBox="0 0 28 28"><path d="M10 8h13M10 14h13M10 20h13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="5.5" cy="8" r="1.4" fill="currentColor"/><circle cx="5.5" cy="14" r="1.4" fill="currentColor"/><circle cx="5.5" cy="20" r="1.4" fill="currentColor"/></svg>\',\n    inbox: \'<svg viewBox="0 0 28 28"><path d="M4.5 15.5l3-9.5h13l3 9.5v6a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M4.5 15.5h5.5a4 4 0 0 0 8 0h5.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>\',\n    gear: \'<svg viewBox="0 0 24 24"><path d="M12 1.8L12.4 1.81L12.8 1.83L13.2 1.87L13.53 2.36L13.7 3.43L13.82 4.43L14.04 4.78L14.32 4.87L14.6 4.96L14.87 5.07L15.14 5.19L15.4 5.32L15.66 5.46L16.07 5.36L16.85 4.73L17.74 4.1L18.31 3.99L18.62 4.24L18.92 4.51L19.21 4.79L19.49 5.08L19.76 5.38L20.01 5.69L19.9 6.26L19.27 7.15L18.64 7.93L18.54 8.34L18.68 8.6L18.81 8.86L18.93 9.13L19.04 9.4L19.13 9.68L19.22 9.96L19.57 10.18L20.57 10.3L21.64 10.47L22.13 10.8L22.17 11.2L22.19 11.6L22.2 12L22.19 12.4L22.17 12.8L22.13 13.2L21.64 13.53L20.57 13.7L19.57 13.82L19.22 14.04L19.13 14.32L19.04 14.6L18.93 14.87L18.81 15.14L18.68 15.4L18.54 15.66L18.64 16.07L19.27 16.85L19.9 17.74L20.01 18.31L19.76 18.62L19.49 18.92L19.21 19.21L18.92 19.49L18.62 19.76L18.31 20.01L17.74 19.9L16.85 19.27L16.07 18.64L15.66 18.54L15.4 18.68L15.14 18.81L14.87 18.93L14.6 19.04L14.32 19.13L14.04 19.22L13.82 19.57L13.7 20.57L13.53 21.64L13.2 22.13L12.8 22.17L12.4 22.19L12 22.2L11.6 22.19L11.2 22.17L10.8 22.13L10.47 21.64L10.3 20.57L10.18 19.57L9.96 19.22L9.68 19.13L9.4 19.04L9.13 18.93L8.86 18.81L8.6 18.68L8.34 18.54L7.93 18.64L7.15 19.27L6.26 19.9L5.69 20.01L5.38 19.76L5.08 19.49L4.79 19.21L4.51 18.92L4.24 18.62L3.99 18.31L4.1 17.74L4.73 16.85L5.36 16.07L5.46 15.66L5.32 15.4L5.19 15.14L5.07 14.87L4.96 14.6L4.87 14.32L4.78 14.04L4.43 13.82L3.43 13.7L2.36 13.53L1.87 13.2L1.83 12.8L1.81 12.4L1.8 12L1.81 11.6L1.83 11.2L1.87 10.8L2.36 10.47L3.43 10.3L4.43 10.18L4.78 9.96L4.87 9.68L4.96 9.4L5.07 9.13L5.19 8.86L5.32 8.6L5.46 8.34L5.36 7.93L4.73 7.15L4.1 6.26L3.99 5.69L4.24 5.38L4.51 5.08L4.79 4.79L5.08 4.51L5.38 4.24L5.69 3.99L6.26 4.1L7.15 4.73L7.93 5.36L8.34 5.46L8.6 5.32L8.86 5.19L9.13 5.07L9.4 4.96L9.68 4.87L9.96 4.78L10.18 4.43L10.3 3.43L10.47 2.36L10.8 1.87L11.2 1.83L11.6 1.81Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.3" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>\',\n    trash: \'<svg viewBox="0 0 24 24"><path d="M4.5 6.5h15M9.5 6.5V4.8c0-.7.5-1.3 1.2-1.3h2.6c.7 0 1.2.6 1.2 1.3v1.7M6.5 6.5l.9 12.6c.1 1 .9 1.9 2 1.9h5.2c1 0 1.9-.8 2-1.9l.9-12.6M10.2 10.5v6.5M13.8 10.5v6.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>\',\n    eyeOff: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 3.5l16 17" stroke-width="2"/></svg>\',\n    noImport: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 13.5l2.6-8h11.8l2.6 8v5a1.5 1.5 0 0 1-1.5 1.5h-14a1.5 1.5 0 0 1-1.5-1.5z"/><path d="M3.5 13.5h4.8a3.7 3.7 0 0 0 7.4 0h4.8"/><path d="M3.5 3l17 18" stroke-width="2"/></svg>\',\n    card: \'<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12.5" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 10.2h18" stroke="currentColor" stroke-width="2.2"/></svg>\',\n    binLid: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><g class="lid"><path d="M4.5 6.5h15M9.5 6.5V4.8c0-.7.5-1.3 1.2-1.3h2.6c.7 0 1.2.6 1.2 1.3v1.7"/></g><path d="M6.5 6.5l.9 12.6c.1 1 .9 1.9 2 1.9h5.2c1 0 1.9-.8 2-1.9l.9-12.6M10.2 10.5v6.5M13.8 10.5v6.5"/></svg>\',\n    undo: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g class="arr"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></g></svg>\',\n    hLine: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v16h16"/><path d="M7.3 7.3l4.3 5.1 3.4-2.6 4.7 6"/></svg>\',\n    hCal: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path d="M7.8 13.2h.4M11.8 13.2h.4M15.8 13.2h.4M7.8 16.6h.4M11.8 16.6h.4" stroke-width="2.2"/></svg>\',\n    hArea: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M11.5 4v16M11.5 12.5h9M16 12.5V20"/></svg>\',\n    archive: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="4.5" rx="1.2"/><path d="M4.7 9v9.3c0 .9.7 1.7 1.7 1.7h11.2c1 0 1.7-.8 1.7-1.7V9M10 12.6h4"/></svg>\',\n    pencil: \'<svg viewBox="0 0 24 24"><path d="M4.5 19.5l1-4.2L16 4.8a2.1 2.1 0 0 1 3 3L8.7 18.5zM14.2 6.6l3.2 3.2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>\',\n    refund: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><g class="rot"><path d="M4 12A8 8 0 1 0 7.1 5.6"/><path d="M4.2 8l1.8-3.8 2.2 2.8z" fill="currentColor" stroke-width="1.4"/></g><path d="M14.2 9.4c-.4-.8-1.2-1.2-2.2-1.2-1.3 0-2.3.7-2.3 1.7 0 2.4 4.7 1.4 4.7 3.9 0 1.1-1 1.9-2.4 1.9-1.1 0-2-.5-2.5-1.3M12 6.9v1.3M12 15.7v1.4"/></svg>\',\n    tickW: \'<svg viewBox="0 0 16 16"><path d="M3.5 8.3l3 3 6-6.6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>\',\n    tick: \'<svg viewBox="0 0 16 16" width="16" height="16"><path d="M2.5 8.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>\',\n    spinner: \'<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>\',\n    store: \'<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="M4.5 10.5L7 5h14l2.5 5.5"/><path d="M4.5 10.5a3.17 3.17 0 0 0 6.33 0a3.17 3.17 0 0 0 6.34 0a3.17 3.17 0 0 0 6.33 0"/><path d="M6.5 13.5V23h15v-9.5"/><path d="M12 23v-5h4v5"/></svg>\',\n    repeat: \'<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="M5.5 13v-1.5a4 4 0 0 1 4-4h13"/><path d="M19 4l3.5 3.5L19 11"/><path d="M22.5 15v1.5a4 4 0 0 1-4 4h-13"/><path d="M9 24l-3.5-3.5L9 17"/></svg>\',\n    bank: \'<svg viewBox="0 0 28 28"><path d="M4 11L14 5l10 6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/><path d="M7 12v8M11.5 12v8M16.5 12v8M21 12v8M4 23h20" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>\',\n    check: \'<svg viewBox="0 0 28 28"><circle cx="14" cy="14" r="10" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M9.5 14.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>\',\n    search: \'<svg viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>\',\n    xcircle: \'<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.5" fill="currentColor"/><path d="M7 7l6 6M13 7l-6 6" style="stroke:var(--bg)" stroke-width="1.8" stroke-linecap="round"/></svg>\',\n    left: \'<svg viewBox="0 0 11 19"><path d="M9.5 1.5l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>\',\n    right: \'<svg viewBox="0 0 11 19"><path d="M1.5 1.5l8 8-8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>\',\n    disc: \'<svg viewBox="0 0 8 14" width="8" height="14"><path d="M1 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>\'\n  };\n\n  var COLORS = ["blue", "green", "orange", "purple", "pink", "teal", "yellow", "indigo", "brown", "mint", "red", "gray"];\n  var col = (e) => `var(--c-${COLORS.includes(e.color) ? e.color : "gray"})`;\n  var dot = (e) => `<span class="dot" style="background:${col(e)}"></span>`;\n  var active = () => {\n    const a = data.envelopes.filter((e) => !e.deleted);\n    return [...a.filter((e) => !isSaving(e)), ...a.filter(isSaving)];\n  };\n  var nextColor = () => {\n    const used = new Set(active().map((e) => e.color));\n    return COLORS.slice(0, 10).find((c) => !used.has(c)) || COLORS[active().length % 10];\n  };\n  var colored = false;\n  data.envelopes.forEach((e, i) => {\n    if (!COLORS.includes(e.color)) {\n      e.color = COLORS[i % 10];\n      colored = true;\n    }\n  });\n  if (colored) save();\n  var envById = (id) => data.envelopes.find((e) => e.id === id);\n  function ensureSnapshot() {\n    const { y, m } = nowYM();\n    const k = keyOf(y, m);\n    const snap = data.budgets[k] || (data.budgets[k] = {});\n    let changed = false;\n    for (const e of active()) if (!(e.id in snap)) {\n      snap[e.id] = e.budget;\n      changed = true;\n    }\n    if (changed) save();\n  }\n  function setCurrentBudget(id, cents) {\n    const { y, m } = nowYM();\n    (data.budgets[keyOf(y, m)] || (data.budgets[keyOf(y, m)] = {}))[id] = cents;\n  }\n  var budgetFor = (env, y, m) => envMoney(data, env, y, m);\n  var everyday = () => active().filter((e) => !isSaving(e));\n  var savings = () => active().filter(isSaving);\n  function expensesFor(id, y, m) {\n    return data.expenses.filter((x) => {\n      const d = new Date(x.ts);\n      return x.env === id && d.getFullYear() === y && d.getMonth() === m;\n    });\n  }\n  function envelopesForMonth(y, m) {\n    const snap = data.budgets[keyOf(y, m)] || {};\n    return data.envelopes.filter((e) => e.id in snap || expensesFor(e.id, y, m).length || isCur(y, m) && !e.deleted);\n  }\n  function savedThrough(y, m) {\n    const n = nowYM();\n    let end = { y, m };\n    if (y > n.y || y === n.y && m >= n.m) end = n.m ? { y: n.y, m: n.m - 1 } : { y: n.y - 1, m: 11 };\n    let start = null;\n    const seen = (Y, M) => {\n      if (!start || Y < start.y || Y === start.y && M < start.m) start = { y: Y, m: M };\n    };\n    for (const x of [...data.expenses, ...data.moves]) {\n      const d = new Date(x.ts);\n      seen(d.getFullYear(), d.getMonth());\n    }\n    for (const k of Object.keys(data.budgets)) {\n      const [Y, Mo] = k.split("-").map(Number);\n      seen(Y, Mo - 1);\n    }\n    let cents = 0, months = 0;\n    let first = null;\n    for (let Y = start ? start.y : 0, Mo = start ? start.m : 0; start && (Y < end.y || Y === end.y && Mo <= end.m); ) {\n      const envs = envelopesForMonth(Y, Mo);\n      if (envs.length) {\n        cents += envs.reduce((a, e) => a + monthBudget(data, e, Y, Mo) - sum(expensesFor(e.id, Y, Mo)), 0);\n        months++;\n        if (!first) first = { y: Y, m: Mo };\n      }\n      if (Mo === 11) {\n        Y++;\n        Mo = 0;\n      } else Mo++;\n    }\n    return { cents, months, first };\n  }\n\n  var PAY = {\n    venmo: {\n      name: "Venmo",\n      color: "#008CFF",\n      mark: "V",\n      hint: "@username",\n      link: (u, c, note) => `https://venmo.com/${encodeURIComponent(u.replace(/^@/, ""))}?txn=pay&amount=${(c / 100).toFixed(2)}&note=${encodeURIComponent(note).replace(/%20/g, "+")}`\n    },\n    cashapp: {\n      name: "Cash App",\n      color: "#00C244",\n      mark: "$",\n      hint: "$Cashtag",\n      link: (u, c) => `https://cash.app/$${encodeURIComponent(u.replace(/^\\$/, ""))}/${(c / 100).toFixed(2)}`\n    },\n    paypal: {\n      name: "PayPal",\n      color: "#003087",\n      mark: "P",\n      hint: "paypal.me name",\n      link: (u, c) => `https://paypal.me/${encodeURIComponent(u.replace(/^.*paypal\\.me\\//i, "").replace(/\\/.*$/, ""))}/${(c / 100).toFixed(2)}`\n    }\n  };\n  var payMark = (k) => `<svg viewBox="0 0 24 24"><text x="12" y="${k === "cashapp" ? 18 : 17.5}" text-anchor="middle" font-size="${k === "cashapp" ? 18 : 17}" font-weight="800" font-family="-apple-system,system-ui,sans-serif" fill="currentColor">${PAY[k].mark}</text></svg>`;\n  var payCfg = () => {\n    const p = data.settings.pay;\n    return p && PAY[p.use] && (p.names || {})[p.use] ? { key: p.use, svc: PAY[p.use], user: p.names[p.use] } : null;\n  };\n\n  var ico = (svg, label) => `<i class="mi" role="img" aria-label="${label}">${svg}</i>`;\n  function metaLine({ env, imported, ts, where }) {\n    const d = new Date(ts);\n    return (env ? `${dot(env)}${esc(env.name)} · ` : "") + (where === "inbox" ? ico(I.inbox, "In Inbox") : where === "trash" ? ico(I.trash, "In Trash") : "") + (imported === void 0 ? "" : imported ? ico(I.card, "Imported") : ico(I.pencil, "Added by hand")) + `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`;\n  }\n  function rightActs(kind, cents) {\n    if (kind === "trash" || !(cents > 0)) return "";\n    const pay = !!payCfg();\n    return kind === "inbox" ? pay ? "pay" : "" : pay ? "refund pay" : "refund";\n  }\n  function front(acts, id) {\n    if (!acts) return "";\n    const pc = payCfg(), first = acts.split(" ")[0];\n    return `<button class="swipe-right" data-act="${first === "refund" ? "refund" : "payreq"}" data-id="${esc(id)}" aria-label="${first === "refund" ? "Refund" : "Request with " + pc.svc.name}">\n      <span class="sr"><i class="sr-refund">${I.refund}</i>${pc ? `<i class="sr-pay">${payMark(pc.key)}</i>` : ""}</span></button>`;\n  }\n  var behind = (kind, act, id) => kind === "trash" ? `<button class="swipe-del restore" data-act="restore" data-id="${esc(id)}" aria-label="Restore"><span class="sd">${I.undo}</span></button>` : `<button class="swipe-del" data-act="${act}" data-id="${esc(id)}" aria-label="Delete"><span class="sd">${I.binLid}</span></button>`;\n  function expRow(x, withEnv, kind = "", where) {\n    const env = withEnv && envById(x.env), trash = kind === "trash", acts = rightActs(kind, x.cents);\n    return `<div class="swipe" data-id="${x.id}"${trash ? \' data-kind="trash"\' : ""}${acts ? ` data-right="${acts}"` : ""}>${front(acts, x.id)}${behind(kind, "expdel", x.id)}\n      <div class="swipe-body${x.pending ? " pend" : ""}" data-act="${trash ? "trashitem" : "expedit"}" data-id="${x.id}">\n        <div class="main"><div class="name" style="font-weight:400">${esc(x.title || (x.cents < 0 ? "Refund" : "Expense"))}</div>\n        <div class="meta">${metaLine({ env, imported: !!x.plaidId, ts: x.ts, where })}</div></div>\n        <div class="amt ${x.cents < 0 ? "green" : ""}">${x.cents < 0 ? "+" + fmt(-x.cents) : fmt(x.cents)}</div>\n      </div></div>`;\n  }\n  function moveRow(v, kind = "", where) {\n    const a = envById(v.from), b = envById(v.to), trash = kind === "trash";\n    return `<div class="swipe" data-id="${v.id}"${trash ? \' data-kind="trash"\' : ""}>${behind(kind, "expdel", v.id)}\n      <div class="swipe-body" data-act="${trash ? "trashitem" : "moveedit"}" data-id="${v.id}">\n        <div class="main"><div class="name" style="font-weight:400">${dot(a)}${esc(a.name)} → ${dot(b)}${esc(b.name)}</div>\n        <div class="meta">${metaLine({ ts: v.ts, where })}</div></div>\n        <div class="amt moved">${fmt(v.cents)}</div>\n      </div></div>`;\n  }\n\n  function drawChart(box, { y, m, budget, rem, bands = [], color, onDay, upfront = 0 }) {\n    const W = box.clientWidth || 315, H = 190;\n    const days2 = daysIn(y, m), last = rem.length - 1;\n    const tops = bands.length ? bands[bands.length - 1].top : [];\n    const top = Math.max(budget, ...rem, ...tops, 100), bottom = Math.min(0, ...rem);\n    let best = null;\n    for (let mag = 1; mag <= 1e9; mag *= 10) for (const k of [1, 2, 2.5, 5]) {\n      const step = k * mag * 100, lo = Math.floor(bottom / step) * step, n = Math.floor((top - lo) / step + 1e-9);\n      if (n < 3 || n > 6) continue;\n      const waste = bottom - lo, score = waste * 10 + Math.abs(n - 5) * step * 0.01;\n      if (!best || score < best.score) best = { step, lo, score };\n    }\n    if (!best) best = { step: (top - bottom) / 4, lo: bottom };\n    const minV = best.lo, maxV = top + (top - minV) * 0.04;\n    const L = 46, R = 8, T = 10, B = 22, pw = W - L - R, ph = H - T - B;\n    const X = (d) => L + d / days2 * pw, Y = (v) => T + (maxV - v) / (maxV - minV) * ph;\n    const f = (n) => n.toFixed(1);\n    const line = (arr) => arr.map((v, d) => `${f(X(d))},${f(Y(v))}`);\n    let s = "";\n    const ticks = [];\n    for (let v = minV; v <= top + 1e-6; v += best.step) ticks.push(Math.round(v));\n    for (const v of ticks) {\n      s += `<line class="${v === 0 && minV < 0 ? "c-zero" : "c-grid"}" x1="${L}" x2="${W - R}" y1="${f(Y(v))}" y2="${f(Y(v))}"/>`;\n      s += `<text class="c-lbl" x="${L - 6}" y="${f(Y(v) + 3.5)}" text-anchor="end">${fmt(v, true)}</text>`;\n    }\n    for (const d of [1, 8, 15, 22, days2]) s += `<text class="c-lbl" x="${f(X(d))}" y="${H - 6}" text-anchor="middle">${d}</text>`;\n    for (const b of bands)\n      s += `<polygon class="c-band" style="fill:${b.color}" points="${line(b.top).join(" ")} ${line(b.bottom).reverse().join(" ")}"/>`;\n    if (upfront > 0) s += `<polyline class="c-ideal" points="${f(X(0))},${f(Y(budget))} ${f(X(1))},${f(Y((budget - upfront) * (1 - 1 / days2)))} ${f(X(days2))},${f(Y(0))}"/>`;\n    else s += `<line class="c-ideal" x1="${f(X(0))}" y1="${f(Y(budget))}" x2="${f(X(days2))}" y2="${f(Y(0))}"/>`;\n    const pts = line(rem).join(" ");\n    if (!bands.length) s += `<polygon class="c-area" points="${f(X(0))},${f(Y(0))} ${pts} ${f(X(last))},${f(Y(0))}"/>`;\n    s += `<polyline class="c-line" points="${pts}"/>`;\n    s += `<g id="scrub" style="display:none"><rect class="c-dim" id="sdim" y="${T - 2}" height="${ph + 4}" x="${W - R}" width="0"/><line class="c-scrub" id="sl" y1="${T}" y2="${T + ph}"/><circle class="c-dot" id="sd" r="5"/></g>`;\n    s += `<circle class="c-dot" id="end" r="4.5" cx="${f(X(last))}" cy="${f(Y(rem[last]))}"/>`;\n    const neg = rem[last] < 0;\n    box.innerHTML = `<svg class="${neg ? "neg" : ""}" style="--line:${color}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;\n    onDay(null);\n    const svg = $("svg", box), g = $("#scrub", box), sl = $("#sl", box), sd = $("#sd", box), end = $("#end", box), dim = $("#sdim", box);\n    const scrub = (e) => {\n      const t = e.touches ? e.touches[0] : e;\n      const x = t.clientX - svg.getBoundingClientRect().left;\n      const d = Math.max(0, Math.min(last, Math.round((x - L) / pw * days2)));\n      g.style.display = "";\n      end.style.display = "none";\n      sl.setAttribute("x1", X(d));\n      sl.setAttribute("x2", X(d));\n      sd.setAttribute("cx", X(d));\n      sd.setAttribute("cy", Y(rem[d]));\n      dim.setAttribute("x", X(d));\n      dim.setAttribute("width", Math.max(0, W - R - X(d)));\n      onDay(d);\n    };\n    const stop = () => {\n      g.style.display = "none";\n      end.style.display = "";\n      onDay(null);\n    };\n    svg.addEventListener("touchstart", scrub, { passive: true });\n    svg.addEventListener("touchmove", scrub, { passive: true });\n    svg.addEventListener("touchend", stop);\n    svg.addEventListener("touchcancel", stop);\n  }\n  var lastDay = (y, m) => isCur(y, m) ? ( new Date()).getDate() : daysIn(y, m);\n  function dailyTotals(id, y, m) {\n    const byDay = new Array(daysIn(y, m) + 1).fill(0), cnt = byDay.slice();\n    for (const x of expensesFor(id, y, m)) {\n      const d = new Date(x.ts).getDate();\n      byDay[d] += x.cents;\n      cnt[d]++;\n    }\n    return { byDay, cnt };\n  }\n  function mountAllChart() {\n    const box = $("#chart");\n    if (!box) return;\n    const { y, m } = state.hist, last = lastDay(y, m), mon = MONTHS[m].slice(0, 3);\n    const all = envelopesForMonth(y, m).map((e) => {\n      const { byDay } = dailyTotals(e.id, y, m), cum = [0];\n      for (let d = 1; d <= last; d++) cum.push(cum[d - 1] + byDay[d]);\n      return { e, cum, byDay };\n    });\n    const cs = chipState(), series = all.filter((s) => cs.shown(s.e.id));\n    const budget = series.reduce((a, s) => a + budgetFor(s.e, y, m), 0);\n    const upfront = series.filter((s) => !paced(s.e)).reduce((a, s) => a + budgetFor(s.e, y, m), 0);\n    const rem = [];\n    for (let d = 0; d <= last; d++) rem.push(budget - series.reduce((a, s) => a + s.cum[d], 0));\n    let base = rem.slice();\n    const bands = series.map((s) => {\n      const top = base.map((v, d) => v + Math.max(0, s.cum[d]));\n      const b = { color: col(s.e), bottom: base, top };\n      base = top;\n      return b;\n    });\n    const readout = $("#readout"), chips = $("#chips");\n    drawChart(box, {\n      y,\n      m,\n      budget,\n      rem,\n      bands,\n      upfront,\n      color: "var(--label)",\n      onDay: (d) => {\n        const k = d === null ? last : d;\n        readout.innerHTML = d === null ? `${isCur(y, m) ? "Today" : `${mon} ${last}`} · <b>${fmt(rem[last])}</b>` : d === 0 ? `Start · <b>${fmt(rem[0])}</b>` : `${mon} ${d} · <b>${fmt(rem[d])}</b>`;\n        chips.innerHTML = chipsHTML(all.map((s) => ({ e: s.e, cents: s.cum[k] })), cs);\n      }\n    });\n  }\n  function chipState() {\n    const { y, m } = state.hist, envs = envelopesForMonth(y, m), n = envs.filter(paced).length;\n    const split = n > 0 && n < envs.length;\n    const only = state.only || new Set(), extra = state.extra || new Set();\n    const filtered = (e) => !split || paced(e);\n    const byId = new Map(envs.map((e) => [e.id, e]));\n    const shown = (id) => {\n      const e = byId.get(id);\n      return e && !filtered(e) ? extra.has(id) : !only.size || only.has(id);\n    };\n    return { envs, split, filtered, shown };\n  }\n  function chipsHTML(rows, cs, narrowed = false) {\n    const row = (r) => legendRow(r.e, r.cents, !cs.shown(r.e.id));\n    if (!cs.split || narrowed) return rows.map(row).join("");\n    const a = rows.filter((r) => cs.filtered(r.e)), b = rows.filter((r) => !cs.filtered(r.e));\n    return (a.length ? `<div class="chip-h">Tracking pace</div>${a.map(row).join("")}` : "") + (a.length && b.length ? `<div class="chip-sep"></div>` : "") + (b.length ? `<div class="chip-h">Not tracking pace</div>${b.map(row).join("")}` : "");\n  }\n  var legendRow = (e, cents, off) => `<button class="${off ? "off" : ""}" data-act="legend" data-id="${e.id}" aria-pressed="${!off}">\n      <span class="chk" style="--c:${col(e)}">${off ? "" : I.tickW}</span><em>${esc(e.name)}</em><b>${fmt(cents)}</b></button>`;\n  function tapChip(id) {\n    const cs = chipState(), e = cs.envs.find((x) => x.id === id);\n    if (e && !cs.filtered(e)) {\n      const x = state.extra = new Set(state.extra || []);\n      if (x.has(id)) x.delete(id);\n      else x.add(id);\n      return;\n    }\n    const only = state.only = new Set(state.only || []);\n    if (!only.size) only.add(id);\n    else if (only.has(id)) only.delete(id);\n    else {\n      only.add(id);\n      if (cs.envs.filter(cs.filtered).every((x) => only.has(x.id))) only.clear();\n    }\n  }\n  function mountCalendar() {\n    const box = $("#chart");\n    if (!box) return;\n    const { y, m } = state.hist, days2 = daysIn(y, m), mon = MONTHS[m].slice(0, 3);\n    const today = isCur(y, m) ? ( new Date()).getDate() : 0;\n    const future = (d) => isCur(y, m) && d > today;\n    const all = envelopesForMonth(y, m).map((e) => ({ e, byDay: dailyTotals(e.id, y, m).byDay }));\n    const cs = chipState(), shown = cs.shown, series = all.filter((s) => shown(s.e.id));\n    const dayTotal = (d) => series.reduce((a, s) => a + s.byDay[d], 0);\n    const sel = state.calDay && state.calDay <= days2 && !future(state.calDay) ? state.calDay : null;\n    const cellW = ((box.clientWidth || 330) - 6 * 4) / 7;\n    const BOX_W = Math.max(20, Math.floor(cellW - 8)), BOX_H = 30, GAP = 2, MIN_D = 3, MAX_D = Math.min(18, BOX_W);\n    const amounts = [];\n    for (const s of series) for (let d = 1; d <= days2; d++) if (s.byDay[d]) amounts.push(Math.abs(s.byDay[d]));\n    amounts.sort((a, b) => a - b);\n    const peak = Math.max(1, amounts.length ? amounts[Math.floor((amounts.length - 1) * 0.9)] : 1);\n    const diam = (c) => MAX_D * Math.sqrt(Math.min(1, Math.abs(c) / peak));\n    const sized = (ds, k) => ds.map((d) => Math.max(MIN_D, d * k));\n    function fitK(ds) {\n      let k = 1;\n      for (; k > 0.05; k *= 0.92) {\n        const sz = sized(ds, k), rows = [];\n        let row = [], w = 0;\n        for (const d of sz) {\n          if (row.length && w + GAP + d > BOX_W) {\n            rows.push(row);\n            row = [];\n            w = 0;\n          }\n          w += (row.length ? GAP : 0) + d;\n          row.push(d);\n        }\n        rows.push(row);\n        const h = rows.reduce((a, r) => a + Math.max(...r), 0) + GAP * (rows.length - 1);\n        const wMax = Math.max(...rows.map((r) => r.reduce((a, b) => a + b, 0) + GAP * (r.length - 1)));\n        if (h <= BOX_H && wMax <= BOX_W) break;\n      }\n      return k;\n    }\n    const hitsOn = (d) => series.filter((s) => s.byDay[d]);\n    const perDay = data.settings.calDots === "day";\n    let K = 1;\n    if (!perDay) for (let d = 1; d <= days2; d++) {\n      const hits = hitsOn(d);\n      if (hits.length) K = Math.min(K, fitK(hits.map((s) => diam(s.byDay[d]))));\n    }\n    const dotsFor = (d) => {\n      const hits = hitsOn(d), ds = hits.map((s) => diam(s.byDay[d]));\n      const sz = sized(ds, perDay ? fitK(ds) : K);\n      return hits.map((s, i) => {\n        const px = sz[i].toFixed(1), v = s.byDay[d];\n        const cls = [v < 0 ? "ref" : "", Math.abs(v) > peak ? "big" : ""].filter(Boolean).join(" ");\n        return `<i${cls ? ` class="${cls}"` : ""} style="width:${px}px;height:${px}px;--c:${col(s.e)}"></i>`;\n      }).join("");\n    };\n    let g = ["S", "M", "T", "W", "T", "F", "S"].map((h) => `<div class="cal-h">${h}</div>`).join("");\n    for (let i = new Date(y, m, 1).getDay(); i > 0; i--) g += "<div></div>";\n    for (let d = 1; d <= days2; d++) {\n      const hits = series.filter((s) => s.byDay[d]), t = dayTotal(d);\n      g += `<button class="cal-d${d === today ? " today" : ""}${d === sel ? " sel" : ""}${future(d) ? " future" : ""}" ${future(d) ? "disabled" : `data-act="calday" data-id="${d}"`}>\n        <span class="n">${d}</span>\n        <span class="dots" style="width:${BOX_W + 0.5}px;height:${BOX_H}px">${dotsFor(d)}</span>\n        <span class="t">${hits.length ? fmt(t, true) : ""}</span></button>`;\n    }\n    box.innerHTML = `<div class="cal">${g}</div>`;\n    const readout = $("#readout"), chips = $("#chips");\n    if (sel) {\n      const hits = all.filter((s) => s.byDay[sel]);\n      readout.innerHTML = `${mon} ${sel} · <b>${fmt(dayTotal(sel))}</b>`;\n      chips.innerHTML = hits.length ? chipsHTML(hits.map((s) => ({ e: s.e, cents: s.byDay[sel] })), cs, true) : `<span class="none">No spending on ${mon} ${sel}.</span>`;\n    } else {\n      const monthTotal = (s) => s.byDay.reduce((a, v) => a + v, 0);\n      readout.innerHTML = `${MONTHS[m]} · <b>${fmt(series.reduce((a, s) => a + monthTotal(s), 0))}</b>`;\n      chips.innerHTML = chipsHTML(all.map((s) => ({ e: s.e, cents: monthTotal(s) })), cs);\n    }\n    const dl = $("#daylist");\n    if (dl) {\n      const exps = !sel ? [] : data.expenses.filter((x) => {\n        const d = new Date(x.ts);\n        return d.getFullYear() === y && d.getMonth() === m && d.getDate() === sel && shown(x.env);\n      }).sort((a, b) => b.ts - a.ts);\n      dl.innerHTML = !sel ? "" : `<div class="section-title">${MONTHS[m]} ${sel}</div>` + (exps.length ? `<div class="group">${exps.map((x) => expRow(x, true)).join("")}</div>` : `<div class="empty" style="padding:16px 20px">No expenses</div>`);\n    }\n  }\n  function mountHist() {\n    if (state.histView === "cal") mountCalendar();\n    else if (state.histView === "area") mountBreakdown();\n    else mountAllChart();\n  }\n  function treemap(vals, x, y, w, h) {\n    const total = vals.reduce((a, b) => a + b, 0), out = [];\n    if (!total) return out;\n    const areas = vals.map((v) => v * w * h / total);\n    const worst = (row, side) => {\n      const s = row.reduce((a, b) => a + b, 0), mx = Math.max(...row), mn = Math.min(...row);\n      return Math.max(side * side * mx / (s * s), s * s / (side * side * mn));\n    };\n    let i = 0;\n    while (i < areas.length) {\n      const side = Math.min(w, h), row = [areas[i]];\n      let j = i + 1;\n      while (j < areas.length && worst([...row, areas[j]], side) <= worst(row, side)) row.push(areas[j++]);\n      const s = row.reduce((a, b) => a + b, 0);\n      if (w >= h) {\n        const cw = s / h;\n        let yy = y;\n        for (const a of row) {\n          out.push({ x, y: yy, w: cw, h: a / cw });\n          yy += a / cw;\n        }\n        x += cw;\n        w -= cw;\n      } else {\n        const rh = s / w;\n        let xx = x;\n        for (const a of row) {\n          out.push({ x: xx, y, w: a / rh, h: rh });\n          xx += a / rh;\n        }\n        y += rh;\n        h -= rh;\n      }\n      i = j;\n    }\n    return out;\n  }\n  function mountBreakdown() {\n    const box = $("#chart");\n    if (!box) return;\n    const { y, m } = state.hist, W = box.clientWidth || 315, H = 260;\n    const MISC = "~misc";\n    const merchantOf = (x, e) => {\n      const k = merchantKey(x.title);\n      return !k || k === "expense" || k === "refund" || k === merchantKey(e.name) ? MISC : k;\n    };\n    const all = envelopesForMonth(y, m).map((e) => {\n      const by = new Map();\n      for (const x of expensesFor(e.id, y, m)) {\n        const k = merchantOf(x, e);\n        if (!by.has(k)) by.set(k, { k, name: k === MISC ? "Misc." : x.title, cents: 0, keys: new Set([k]) });\n        by.get(k).cents += x.cents;\n      }\n      const groups = [...by.values()];\n      return { e, merchants: groups.filter((g2) => g2.cents > 0), net: groups.reduce((a, g2) => a + g2.cents, 0), cents: 0 };\n    });\n    const monthTotal = all.reduce((a, s) => a + s.merchants.reduce((b, g2) => b + g2.cents, 0), 0);\n    for (const s of all) {\n      const tiny = s.merchants.filter((g2) => g2.k !== MISC && g2.cents < monthTotal * 0.015);\n      const misc = s.merchants.find((g2) => g2.k === MISC);\n      if (tiny.length >= 2 || tiny.length && misc) {\n        const into = misc || { k: MISC, name: "Misc.", cents: 0, keys: new Set([MISC]) };\n        for (const g2 of tiny) {\n          into.cents += g2.cents;\n          g2.keys.forEach((k) => into.keys.add(k));\n        }\n        s.merchants = s.merchants.filter((g2) => !tiny.includes(g2) && g2 !== misc).concat(into);\n      }\n      s.merchants.sort((a, b) => b.cents - a.cents);\n      s.cents = s.merchants.reduce((a, g2) => a + g2.cents, 0);\n    }\n    const cs = chipState(), series = all.filter((s) => cs.shown(s.e.id) && s.cents > 0).sort((a, b) => b.cents - a.cents);\n    const total = series.reduce((a, s) => a + s.cents, 0);\n    const sel = state.areaSel;\n    let cells = "";\n    treemap(series.map((s) => s.cents), 0, 0, W, H).forEach((r, i) => {\n      const s = series[i], G = 1.5, g2 = 0.75;\n      treemap(s.merchants.map((g3) => g3.cents), r.x + G, r.y + G, Math.max(0, r.w - 2 * G), Math.max(0, r.h - 2 * G)).forEach((c, j) => {\n        const g3 = s.merchants[j], id = `${s.e.id}|${g3.k}`;\n        const w = Math.max(0, c.w - 2 * g2), h = Math.max(0, c.h - 2 * g2), label = w >= 46 && h >= 26, amt = label && h >= 42;\n        cells += `<button class="tm-cell${sel && sel !== id ? " dim" : ""}${sel === id ? " sel" : ""}" data-act="area" data-id="${esc(id)}"\n          style="left:${(c.x + g2).toFixed(1)}px;top:${(c.y + g2).toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;background:${col(s.e)};opacity:${(1 - Math.min(j, 4) * 0.12).toFixed(2)}"\n          aria-label="${esc(g3.name)} ${fmt(g3.cents)}">${label ? `<span>${esc(g3.name)}</span>${amt ? `<small>${fmt(g3.cents, true)}</small>` : ""}` : ""}</button>`;\n      });\n    });\n    box.innerHTML = total ? `<div class="tm" style="height:${H}px">${cells}</div>` : `<div class="empty" style="padding:28px 20px">No spending in ${MONTHS[m]}.</div>`;\n    const readout = $("#readout"), chips = $("#chips"), dl = $("#daylist");\n    const [envId, key] = sel ? sel.split("|") : [];\n    const pick = sel && series.find((s) => s.e.id === envId), g = pick && pick.merchants.find((x) => x.k === key);\n    if (!g) state.areaSel = null;\n    readout.innerHTML = g ? `${esc(g.name)} · <b>${fmt(g.cents)}</b>` : `${MONTHS[m]} · <b>${fmt(total)}</b>`;\n    chips.innerHTML = g ? chipsHTML([{ e: pick.e, cents: g.cents }], cs, true) : chipsHTML(all.map((s) => ({ e: s.e, cents: s.net })), cs);\n    if (dl) {\n      const exps = !g ? [] : expensesFor(envId, y, m).filter((x) => g.keys.has(merchantOf(x, pick.e))).sort((a, b) => b.ts - a.ts);\n      dl.innerHTML = !g ? "" : `<div class="section-title">${dot(pick.e)}${esc(g.name)}</div><div class="group">${exps.map((x) => expRow(x, false)).join("")}</div>`;\n    }\n  }\n\n  function envelopeSheet(id, saving = false) {\n    const env = id ? envById(id) : null;\n    if (env) saving = isSaving(env);\n    let color = env ? env.color : nextColor();\n    const kind = saving ? "Saving Envelope" : "Envelope";\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>\n        <div class="sheet-title">${env ? "Edit" : "New"} ${kind}</div>\n        <button class="link bold" id="ok" ${env ? "" : "disabled"}>${env ? "Save" : "Create"}</button></div>\n      <div class="form">\n        <label><span>Name</span><input id="nm" value="${env ? esc(env.name) : ""}" placeholder="Groceries" maxlength="40" autocomplete="off"></label>\n        <label><span>${saving ? "Each month" : "Monthly budget"}</span><input id="bd" inputmode="decimal" value="${env ? (env.budget / 100).toFixed(2) : ""}" placeholder="${CUR}0.00" autocomplete="off"></label>\n        ${saving ? `<label><span>Target</span><input id="goal" inputmode="decimal" value="${env && env.goal ? (env.goal / 100).toFixed(2) : ""}" placeholder="Optional" autocomplete="off"></label>` : ""}\n      </div>\n      ${saving ? "" : `<label class="toggle"><span>Track Pace</span><input type="checkbox" id="pace" ${!env || paced(env) ? "checked" : ""}><i></i></label>`}\n      <div class="form-title">Color</div>\n      <div class="form"><div class="swatches">${COLORS.map((c) => `<button class="swatch${c === color ? " on" : ""}" data-color="${c}" style="background:var(--c-${c})" aria-label="${c}"></button>`).join("")}</div></div>`);\n    const nm = $("#nm", sheet), bd = $("#bd", sheet), ok = $("#ok", sheet);\n    const goalIn = $("#goal", sheet);\n    const goalOk = () => !goalIn || !goalIn.value.trim() || parseCents(goalIn.value) > 0;\n    const valid = () => nm.value.trim() && parseCents(bd.value) !== null && parseCents(bd.value) >= 0 && goalOk();\n    const check = () => ok.disabled = !valid();\n    nm.addEventListener("input", check);\n    bd.addEventListener("input", check);\n    if (goalIn) goalIn.addEventListener("input", check);\n    sheet.addEventListener("click", (e) => {\n      const sw2 = e.target.closest("[data-color]");\n      if (!sw2) return;\n      color =\n      sw2.dataset.color;\n      sheet.querySelectorAll("[data-color]").forEach((b) => b.classList.toggle("on", b === sw2));\n    });\n    if (!env) nm.focus();\n    $("#cancel", sheet).onclick = close;\n    ok.onclick = () => {\n      if (!valid()) return;\n      const name = nm.value.trim(), budget = parseCents(bd.value), pace = saving || $("#pace", sheet).checked;\n      const goal = goalIn && goalIn.value.trim() ? parseCents(goalIn.value) : 0;\n      const e = env || { id: uid(), name, budget, color };\n      e.name = name;\n      e.budget = budget;\n      e.color = color;\n      if (pace) delete e.pace;\n      else e.pace = false;\n      if (saving) {\n        if (!e.keep) {\n          const { y, m } = nowYM();\n          e.keep = keyOf(y, m);\n        }\n        if (goal) e.goal = goal;\n        else delete e.goal;\n      }\n      if (!env) data.envelopes.push(e);\n      setCurrentBudget(e.id, budget);\n      save();\n      close();\n      render();\n    };\n  }\n  function confirmDelete(id) {\n    const env = envById(id);\n    const has = data.expenses.some((x) => x.env === id);\n    const saving = isSaving(env), { y, m } = nowYM();\n    const bal = saving ? budgetFor(env, y, m) - sum(expensesFor(id, y, m)) : 0;\n    const msg = saving ? `${bal > 0 ? `Its ${fmt(bal, false, true)} will be gone. ` : ""}It will stay in History.` : has ? "Its past expenses will stay in History." : "This envelope has no expenses.";\n    const { sheet, close } = openSheet(`\n      <div class="as-group"><div class="as-msg"><b>Delete “${esc(env.name)}”?</b>${msg}</div>\n      <button class="as-btn danger" id="yes">Delete Envelope</button></div>\n      <button class="as-btn cancel" id="no">Cancel</button>`, "as");\n    $("#no", sheet).onclick = close;\n    $("#yes", sheet).onclick = () => {\n      if (has || saving) env.deleted = true;\n      else {\n        data.envelopes = data.envelopes.filter((e) => e.id !== id);\n        for (const k in data.budgets) delete data.budgets[k][id];\n      }\n      if (!active().length) state.edit = false;\n      save();\n      close();\n      render();\n    };\n  }\n\n  function expenseSheet(id, ex, mv, preset) {\n    const editing = !!(ex || mv), rec = ex || mv;\n    let kind = mv ? "move" : ex && ex.cents < 0 ? "refund" : preset ? preset.kind : "expense";\n    let envId = ex ? ex.env : id;\n    let from = mv ? mv.from : id, to = mv ? mv.to : null;\n    const today = todayStr();\n    const dstr = (ts) => {\n      const d = new Date(ts);\n      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;\n    };\n    const origDate = editing ? dstr(rec.ts) : today;\n    let amt = "";\n    const amtOf = (c) => {\n      const a = Math.abs(c);\n      return a % 100 ? (a / 100).toFixed(2) : String(a / 100);\n    };\n    if (editing) amt = amtOf(rec.cents);\n    else if (preset) amt = amtOf(preset.cents);\n    const livePick = data.envelopes.filter((e) => !e.deleted || e.id === envId || e.id === from || e.id === to).sort((a, b) => Number(isSaving(a)) - Number(isSaving(b)));\n    if (!to) to = (livePick.find((e) => !e.deleted && e.id !== from) || {}).id || null;\n    const leftFor = (eid) => {\n      const env = envById(eid);\n      if (!env) return 0;\n      const [Y, M] = ($("#date", sheet)?.value || origDate).split("-").map(Number);\n      return snapshotBudget(data, env, Y, M - 1) + carriedIn(data, env, Y, M - 1) + netMoved(data.moves, eid, Y, M - 1, mv && mv.id) - sum(expensesFor(eid, Y, M - 1).filter((x) => !ex || x.id !== ex.id));\n    };\n    const opts = (sel) => livePick.map((e) => `<option value="${e.id}"${e.id === sel ? " selected" : ""}>${esc(e.name)}${e.deleted ? " (deleted)" : ""}</option>`).join("");\n    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "⌫"];\n    const okLabel = () => editing ? "Save" : kind === "refund" ? "Add Refund" : kind === "move" ? "Move" : "Add";\n    const segs = mv ? [] : editing ? ["expense", "refund"] : ["expense", "refund", "move"];\n    const segName = { expense: "Expense", refund: "Refund", move: "Move" };\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>\n        <div class="sheet-title">${mv ? "Edit Move" : ex ? "Edit Expense" : esc(envById(id).name)}</div>\n        <button class="link bold" id="ok" disabled>${okLabel()}</button></div>\n      ${segs.length ? `<div class="seg">${segs.map((k) => `<button class="${k === kind ? "on" : ""}" data-seg="${k}">${segName[k]}</button>`).join("")}</div>` : ""}\n      <div class="amount zero" id="amt">${CUR}0</div>\n      <div class="after" id="after"></div>\n      <div class="fields only-move"><label class="pick"><span class="dot" id="fdot"></span><select id="fromsel">${opts(from)}</select></label>\n        <span class="arrow">→</span>\n        <label class="pick"><span class="dot" id="tdot"></span><select id="tosel">${opts(to)}</select></label></div>\n      ${ex ? `<div class="fields only-exp"><label class="pick"><span class="dot" id="pdot"></span>\n        <select id="envsel">${opts(envId)}</select><span class="chevdown">${I.disc}</span></label></div>` : ""}\n      <div class="fields only-exp"><input id="title" placeholder="Title" maxlength="40" autocomplete="off" enterkeyhint="next" value="${ex ? esc(ex.title || "") : preset ? esc(preset.title || "") : ""}"></div>\n      <div class="fields"><input id="note" placeholder="Note (optional)" maxlength="60" autocomplete="off" enterkeyhint="done" value="${editing ? esc(rec.note || "") : ""}">\n        <input id="date" type="date" value="${origDate}" max="${today}"></div>\n      <div class="keypad">${keys.map((k) => `<button data-k="${k}" aria-label="${k === "⌫" ? "Delete" : k}">${k}</button>`).join("")}</div>`);\n    const ok = $("#ok", sheet);\n    const cents = () => Math.round(parseFloat(amt || "0") * 100);\n    const leftSpan = (v, label) => `<span class="${v < 0 ? "neg" : ""}">${label}${fmt(Math.abs(v), false, true)} ${v < 0 ? "over" : "left"}</span>`;\n    const update = () => {\n      sheet.classList.toggle("mode-move", kind === "move");\n      const [ip, dp] = amt.split(".");\n      const a = $("#amt", sheet);\n      a.textContent = (kind === "refund" ? "+" : "") + CUR + commas(ip ? String(Number(ip)) : "0") + (dp !== void 0 ? "." + dp : "");\n      a.classList.toggle("zero", !cents());\n      const c = cents();\n      if (kind === "move") {\n        $("#fdot", sheet).style.background = col(envById(from));\n        $("#tdot", sheet).style.background = to ? col(envById(to)) : "var(--ter)";\n        $("#after", sheet).innerHTML = !to || from === to ? "Pick two different envelopes" : leftSpan(leftFor(from) - c, esc(envById(from).name) + " ") + " · " + leftSpan(leftFor(to) + c, esc(envById(to).name) + " ");\n        ok.disabled = !c || !to || from === to;\n      } else {\n        const left0 = leftFor(envId), after = left0 + (kind === "refund" ? c : -c);\n        $("#after", sheet).innerHTML = c ? `${leftSpan(after, "")} ${editing ? "with this" : "after this"}` : `${fmt(left0, false, true)} left`;\n        if (ex) $("#pdot", sheet).style.background = col(envById(envId));\n        ok.disabled = !c;\n      }\n    };\n    sheet.addEventListener("click", (e) => {\n      const k = e.target.closest("[data-k]"), sg = e.target.closest("[data-seg]");\n      if (k) {\n        const v = k.dataset.k;\n        if (v === "⌫") amt = amt.slice(0, -1);\n        else if (v === ".") {\n          if (!amt.includes(".")) amt = (amt || "0") + ".";\n        } else {\n          if (amt.includes(".") && amt.split(".")[1].length >= 2) return;\n          if (amt.replace(".", "").length >= 8) return;\n          amt = amt === "0" ? v : amt + v;\n        }\n        update();\n      } else if (sg) {\n        kind = sg.dataset.seg;\n        sheet.querySelectorAll("[data-seg]").forEach((b) => b.classList.toggle("on", b === sg));\n        ok.textContent = okLabel();\n        update();\n      }\n    });\n    if (ex) $("#envsel", sheet).addEventListener("change", (e) => {\n      envId = e.target.value;\n      update();\n    });\n    $("#fromsel", sheet).addEventListener("change", (e) => {\n      from = e.target.value;\n      update();\n    });\n    $("#tosel", sheet).addEventListener("change", (e) => {\n      to = e.target.value;\n      update();\n    });\n    $("#date", sheet).addEventListener("change", update);\n    $("#title", sheet).addEventListener("keydown", (e) => {\n      if (e.key === "Enter") {\n        e.preventDefault();\n        $("#note", sheet).focus();\n      }\n    });\n    $("#note", sheet).addEventListener("keydown", (e) => {\n      if (e.key === "Enter") e.target.blur();\n    });\n    $("#cancel", sheet).onclick = close;\n    update();\n    ok.onclick = () => {\n      const c = cents();\n      if (ok.disabled || !c) return;\n      const dv = $("#date", sheet).value;\n      let ts;\n      if (editing) ts = !dv || dv === origDate ? rec.ts : (() => {\n        const [Y, M, D] = dv.split("-").map(Number);\n        return new Date(Y, M - 1, D, 12).getTime();\n      })();\n      else if (!dv || dv === today) ts = Date.now();\n      else {\n        const [Y, M, D] = dv.split("-").map(Number);\n        ts = new Date(Y, M - 1, D, 12).getTime();\n      }\n      const note = $("#note", sheet).value.trim();\n      if (kind === "move") {\n        if (mv) Object.assign(mv, { from, to, cents: c, note, ts });\n        else data.moves.push({ id: uid(), from, to, cents: c, note, ts });\n        save();\n        close();\n        render();\n        toast(mv ? "Saved" : `Moved ${fmt(c, false, true)} · ${envById(from).name} → ${envById(to).name}`);\n        return;\n      }\n      const title2 = $("#title", sheet).value.trim(), signed = kind === "refund" ? -c : c;\n      if (ex) Object.assign(ex, { env: envId, cents: signed, title: title2, note, ts });\n      else data.expenses.push({ id: uid(), env: envId, cents: signed, title: title2, note, ts });\n      save();\n      close();\n      render();\n      toast(ex ? "Saved" : `${kind === "refund" ? "Refunded" : "Spent"} ${fmt(c, false, true)} · ${title2 || envById(envId).name}`);\n    };\n  }\n\n  function cardsHTML(id, key, act, cards, labels) {\n    return `<div class="cards" id="${id}Cards">${cards.join("")}</div>\n      <div class="dots" id="${id}Dots">${labels.map((k, i) => `<button data-act="${act}" data-id="${i}" class="${(state[key] || 0) === i ? "on" : ""}" aria-label="${k}"></button>`).join("")}</div>`;\n  }\n  function mountCards(id, key, onChange) {\n    const box = $(`#${id}Cards`);\n    if (!box) return;\n    const at = (i) => box.children[i].offsetLeft - box.children[0].offsetLeft;\n    box.scrollLeft = at(state[key] || 0);\n    box.addEventListener("scroll", () => {\n      const i = Math.round(box.scrollLeft / Math.max(1, at(1)));\n      if (i === (state[key] || 0)) return;\n      state[key] = i;\n      document.querySelectorAll(`#${id}Dots button`).forEach((b, k) => b.classList.toggle("on", k === i));\n      if (onChange) onChange(i);\n    }, { passive: true });\n  }\n  function showCard(id, i) {\n    const box = $(`#${id}Cards`);\n    if (!box) return;\n    box.scrollTo({ left: box.children[i].offsetLeft - box.children[0].offsetLeft, behavior: "smooth" });\n  }\n\n  var expView = () => state.expView || (bank.inbox.length ? "inbox" : "archive");\n  function expensesHTML() {\n    const v = expView(), n = bank.inbox.length, q = state.archQuery.trim();\n    return title("Ledger") + `<div class="search">${I.search}\n        <input id="q" type="search" placeholder="Search" value="${esc(state.archQuery)}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">\n        <button class="clear" data-act="qclear" aria-label="Clear search"${q ? "" : " hidden"}>${I.xcircle}</button></div>\n      <div class="seg exp-seg" id="expSeg"${q ? " hidden" : ""}>\n        <button data-act="expview" data-id="inbox" class="${v === "inbox" ? "on" : ""}" aria-label="Inbox${n ? `, ${n} to sort` : ""}">${I.inbox}${n ? `<span>${n > 99 ? "99+" : n}</span>` : ""}</button>\n        <button data-act="expview" data-id="archive" class="${v === "archive" ? "on" : ""}" aria-label="Archive">${I.archive}</button>\n        <button data-act="expview" data-id="trash" class="${v === "trash" ? "on" : ""}" aria-label="Trash">${I.trash}</button></div>\n      <div id="archList"${q ? \' style="margin-top:14px"\' : ""}>${expListHTML()}</div>`;\n  }\n  function expListHTML() {\n    if (state.archQuery.trim()) return searchHTML();\n    const v = expView();\n    return v === "inbox" ? inboxListHTML() : v === "trash" ? trashListHTML() : archiveListHTML();\n  }\n  function archiveListHTML() {\n    if (!data.expenses.length && !data.moves.length)\n      return `<div class="empty">${I.list}<b>No transactions yet</b>Expenses you add to any envelope show up here.</div>`;\n    return byMonth(\n      [...data.expenses.map((x) => ({ k: "x", x })), ...data.moves.map((x) => ({ k: "m", x }))],\n      (i) => i.k === "x" ? expRow(i.x, true) : moveRow(i.x),\n      (i) => i.x.ts\n    );\n  }\n  function searchHTML() {\n    const q = state.archQuery.trim(), now = Date.now();\n    const charge = (r) => ({ title: r.merchant, note: "", env: null, cents: r.cents, ts: dateTs(r.date), plaidId: r.id, pending: r.pending });\n    const items = [\n      ...data.expenses.map((x) => ({ k: "x", x, where: "archive" })),\n      ...data.moves.map((x) => ({ k: "m", x, where: "archive" })),\n      ...bank.inbox.map((r) => ({ k: "c", x: charge(r), r, where: "inbox" })),\n      ...data.trash.map((t) => t.type === "charge" ? { k: "c", x: charge(t.item), r: t.item, t, where: "trash" } : { k: t.type === "move" ? "m" : "x", x: t.item, t, where: "trash" })\n    ];\n    const hits = [];\n    for (const it of items) {\n      const score = searchScore(it, q);\n      if (score) hits.push({ it, rank: score / (1 + Math.max(0, now - it.x.ts) / (60 * 864e5)) });\n    }\n    if (!hits.length) return `<div class="empty" style="padding:28px 20px"><b>No matches</b></div>`;\n    hits.sort((a, b) => b.rank - a.rank || b.it.x.ts - a.it.x.ts);\n    return `<div class="group">${hits.map(({ it }) => it.k === "c" ? chargeRow(it.r, it.where === "trash" ? "trash" : "inbox", it.where) : it.k === "m" ? moveRow(it.x, it.where === "trash" ? "trash" : "", it.where === "trash" ? "trash" : void 0) : expRow(it.x, true, it.where === "trash" ? "trash" : "", it.where === "trash" ? "trash" : void 0)).join("")}</div>`;\n  }\n\n  function lev(a, b) {\n    const m = a.length, n = b.length;\n    let prev = Array.from({ length: n + 1 }, (_, j) => j);\n    for (let i = 1; i <= m; i++) {\n      const cur = [i];\n      for (let j = 1; j <= n; j++)\n        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));\n      prev = cur;\n    }\n    return prev[n];\n  }\n  function searchFields(it) {\n    const x = it.x, d = new Date(x.ts), mi = d.getMonth(), D = d.getDate(), Y = d.getFullYear();\n    const name = (id) => (envById(id) || {}).name || "";\n    const text = (it.k === "m" ? [name(x.from), name(x.to), x.note, "move moved transfer"] : [x.title, x.note, name(x.env), x.cents < 0 ? "refund" : "expense", x.plaidId ? "imported" : "", x.pending ? "pending" : ""]).concat(it.where === "trash" ? "trash deleted" : it.where === "inbox" ? "inbox" : "").join(" ").toLowerCase().replace(/[’\']/g, "");\n    const words = text.split(/[^a-z0-9&]+/).filter(Boolean);\n    const months = [MONTHS[mi].toLowerCase(), MONTHS[mi].slice(0, 3).toLowerCase()];\n    const dates = [\n      String(D),\n      String(Y),\n      `${mi + 1}/${D}`,\n      `${pad(mi + 1)}/${pad(D)}`,\n      `${mi + 1}/${D}/${Y}`,\n      `${mi + 1}/${D}/${String(Y).slice(2)}`,\n      `${mi + 1}/${Y}`,\n      `${Y}-${pad(mi + 1)}`,\n      `${Y}-${pad(mi + 1)}-${pad(D)}`\n    ];\n    const a = Math.abs(x.cents) / 100;\n    return { words, months, day: String(D), dates, amt: a.toFixed(2), whole: String(Math.floor(a)) };\n  }\n  function tokenScore(t, f, dayOnly) {\n    t = t.replace(/[’\']/g, "").replace(/^\\$/, "").replace(/,/g, "");\n    if (!t) return 1;\n    if (/^\\d+$/.test(t)) return (dayOnly ? f.day === t || f.dates.includes(t) && t.length === 4 : f.dates.includes(t) || f.whole === t || f.words.includes(t)) ? 3 : 0;\n    if (/^\\d*\\.\\d*$/.test(t)) return f.amt.startsWith(t.startsWith(".") ? f.whole + t : t) ? 3 : 0;\n    if (/\\d[\\/-]/.test(t)) return f.dates.some((x) => x === t || x.startsWith(t)) ? 3 : 0;\n    let best = 0;\n    for (const w of f.words) best = Math.max(best, w === t ? 3 : w.startsWith(t) ? 2 : t.length >= 3 && w.includes(t) ? 1.5 : 0);\n    if (best) return best;\n    if (t.length >= 3 && f.months.some((w) => w.startsWith(t))) return 2;\n    if (t.length >= 5) {\n      const tol = t.length >= 8 ? 2 : 1;\n      for (const w of f.words) if (lev(t, w) <= tol || w.length > t.length && lev(t, w.slice(0, t.length)) <= tol) return 1;\n    }\n    return 0;\n  }\n  var isMonth = (t) => t.length >= 3 && MONTHS.some((m) => m.toLowerCase().startsWith(t));\n  function searchScore(it, q) {\n    const f = searchFields(it), toks = q.toLowerCase().split(/\\s+/).filter(Boolean);\n    const dayOnly = toks.some(isMonth);\n    let total = 0;\n    for (const t of toks) {\n      const v = tokenScore(t, f, dayOnly);\n      if (!v) return 0;\n      total += v;\n    }\n    return total;\n  }\n  function initSearchKeys() {\n    document.addEventListener("input", (e) => {\n      if (targetOf(e).id !== "q") return;\n      state.archQuery = targetOf(e).value;\n      const c = $(".search .clear");\n      if (c) c.hidden = !state.archQuery;\n      const searching = !!state.archQuery.trim();\n      $("#expSeg").hidden = searching;\n      $("#archList").style.marginTop = searching ? "14px" : "";\n      $("#archList").innerHTML = expListHTML();\n    });\n    document.addEventListener("keydown", (e) => {\n      if (targetOf(e).id === "q" && e.key === "Enter") targetOf(e).blur();\n    });\n  }\n\n  var DAY = 864e5;\n  var PERIOD = { week: 7, month: 30.44, year: 365.25 };\n  var RULES = [\n    { every: "week", min: 6, max: 8, n: 3 },\n    { every: "month", min: 26, max: 35, n: 3 },\n    { every: "year", min: 350, max: 380, n: 2 }\n  ];\n  var samePrice = (a, b) => Math.abs(a - b) <= Math.max(200, Math.max(a, b) * 0.1);\n  var days = (a, b) => Math.round((b - a) / DAY);\n  function priceGroups(xs) {\n    const groups = [];\n    for (const x of xs) {\n      const g = groups.find((g2) => samePrice(g2[g2.length - 1].cents, x.cents));\n      if (g) g.push(x);\n      else groups.push([x]);\n    }\n    return groups;\n  }\n  function steadyRun(g) {\n    if (g.length < 2) return null;\n    const gap = (i) => days(g[i - 1].ts, g[i].ts);\n    const r = RULES.find((r2) => gap(g.length - 1) >= r2.min && gap(g.length - 1) <= r2.max);\n    if (!r) return null;\n    let start = g.length - 1;\n    while (start > 0 && gap(start) >= r.min && gap(start) <= r.max) start--;\n    const run = g.slice(start);\n    return run.length >= r.n ? { every: (\n      r.every\n    ), run } : null;\n  }\n  function nextDate(ts, every) {\n    const d = new Date(ts);\n    if (every === "week") return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 7, 12).getTime();\n    const y = d.getFullYear() + (every === "year" ? 1 : 0), m = d.getMonth() + (every === "month" ? 1 : 0);\n    const last = new Date(y, m + 1, 0).getDate();\n    return new Date(y, m, Math.min(d.getDate(), last), 12).getTime();\n  }\n  var monthly = (cents, every) => Math.round(every === "week" ? cents * 52 / 12 : every === "year" ? cents / 12 : cents);\n  function findSubs(expenses, subs2, keyOf2, now) {\n    const byKey = new Map();\n    for (const x of [...expenses].filter((x2) => x2.cents > 0).sort((a, b) => a.ts - b.ts)) {\n      const k = keyOf2(x.title);\n      if (!k) continue;\n      if (!byKey.has(k)) byKey.set(k, []);\n      byKey.get(k).push(x);\n    }\n    const matches = (e, k, g) => e.key === k && g.some((x) => samePrice(x.cents, e.cents));\n    const out = [];\n    const add = (id, k, name, every, charges, added, fallback) => {\n      const last = charges[charges.length - 1];\n      const cents = last ? last.cents : fallback;\n      const lastTs = last ? last.ts : 0;\n      out.push({\n        id,\n        key: k,\n        name: last ? last.title : name,\n        every,\n        cents,\n        monthly: monthly(cents, every),\n        added,\n        env: last ? last.env : void 0,\n        charges: [...charges].reverse(),\n        last: lastTs,\n        next: last ? nextDate(lastTs, every) : 0,\n        stopped: !last || now - lastTs > 1.5 * PERIOD[every] * DAY\n      });\n    };\n    for (const a of subs2.added) {\n      const g = priceGroups(byKey.get(a.key) || []).filter((g2) => g2.some((x) => samePrice(x.cents, a.cents))).sort((p, q) => q[q.length - 1].ts - p[p.length - 1].ts)[0] || [];\n      add(a.id, a.key, a.name, a.every, g, true, a.cents);\n    }\n    for (const [k, xs] of byKey) {\n      for (const g of priceGroups(xs.filter((x) => x.plaidId))) {\n        if (subs2.added.some((e) => matches(e, k, g)) || subs2.dismissed.some((e) => matches(e, k, g))) continue;\n        const s = steadyRun(g);\n        if (!s) continue;\n        add(`f:${k}:${s.run[0].cents}`, k, "", s.every, s.run, false, 0);\n      }\n    }\n    return out.sort((a, b) => Number(a.stopped) - Number(b.stopped) || (a.stopped ? b.last - a.last : a.next - b.next));\n  }\n\n  var EVERY = { week: "Weekly", month: "Monthly", year: "Yearly" };\n  var day = (ts) => {\n    const d = new Date(ts);\n    return `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`;\n  };\n  var subs = () => findSubs(data.expenses, bank.subs, merchantKey, Date.now());\n  var envPart = (id) => {\n    const e = id && envById(id);\n    return e && !e.deleted ? `${dot(e)}${esc(e.name)} · ` : "";\n  };\n  var when = (s) => s.stopped ? s.last ? `Not seen since ${day(s.last)}` : "No charges" : `Next ${day(s.next)}`;\n  function subsHTML() {\n    const list = subs();\n    if (!list.length) return `<div class="empty" style="padding:28px 20px">${I.repeat}<b>No subscriptions yet</b></div>`;\n    const on = list.filter((s) => !s.stopped), total = on.reduce((t, s) => t + s.monthly, 0);\n    return `<section class="hero"><div class="hero-label">Each month</div><div class="hero-amt">${fmt(total)}</div>\n        <div class="hero-sub" style="margin:0">${on.length} subscription${on.length === 1 ? "" : "s"}</div></section>\n      <div class="group" style="margin-top:14px">${list.map((s) => `<div class="swipe" data-id="${esc(s.id)}" data-kind="sub">\n        <button class="swipe-del" data-unsub="${esc(s.id)}" aria-label="Not a subscription"><span class="sd">${I.binLid}</span></button>\n        <div class="swipe-body sub-row${s.stopped ? " stopped" : ""}" data-sub="${esc(s.id)}" data-act="">${logoHTML(s.key, s.name)}\n          <div class="main"><div class="name" style="font-weight:400">${esc(s.name)}</div>\n          <div class="meta">${s.stopped ? "" : envPart(s.env)}${when(s)}</div></div>\n          <div class="amt">${fmt(s.cents)}<small>${EVERY[s.every].toLowerCase()}</small></div></div></div>`).join("")}</div>`;\n  }\n  function dismissSub(id) {\n    const s = subs().find((x) => x.id === id);\n    if (!s) return;\n    bank.subs.added = bank.subs.added.filter((a) => a.id !== id);\n    bank.subs.dismissed.push({ key: s.key, cents: s.cents });\n    save();\n    removeRow(document.querySelector(`.swipe[data-kind="sub"][data-id="${CSS.escape(id)}"]`), render);\n  }\n  function addSub(key, name, cents, every) {\n    const same = (e) => e.key === key && samePrice(e.cents, cents);\n    bank.subs.dismissed = bank.subs.dismissed.filter((e) => !same(e));\n    bank.subs.added = bank.subs.added.filter((e) => !same(e));\n    const id = uid();\n    bank.subs.added.push({ id, key, name, cents, every });\n    save();\n    return id;\n  }\n  function subSheet(id) {\n    const { sheet, close, live } = openSheet(`\n      <div class="sheet-head"><span></span><div class="sheet-title" id="stitle"></div><button class="link bold" id="done">Done</button></div>\n      <div id="subBody"></div>`);\n    const draw = () => {\n      const s = subs().find((x) => x.id === id);\n      if (!s) {\n        close();\n        return;\n      }\n      $("#stitle", sheet).textContent = s.name;\n      $("#subBody", sheet).innerHTML = `\n      <div class="amount" style="font-size:44px">${fmt(s.cents, false, true)}</div>\n      <div class="after">${when(s)}</div>\n      <div class="form-title">How often</div>\n      <div class="seg" style="margin:0">${["week", "month", "year"].map((k) => `<button data-every="${k}" class="${s.every === k ? "on" : ""}">${EVERY[k]}</button>`).join("")}</div>\n      <div class="form-title">Charges</div>\n      <div class="group">${s.charges.map((x) => {\n        const d = new Date(x.ts);\n        return `<div class="conn sub-charge"><div class="main">\n        <div class="name">${day(x.ts)}, ${d.getFullYear()}</div><div class="meta">${envPart(x.env).replace(/ · $/, "")}</div></div>\n        <div class="amt">${fmt(x.cents, false, true)}</div></div>`;\n      }).join("") || `<div class="conn"><div class="meta">None</div></div>`}</div>`;\n    };\n    draw();\n    live(draw);\n    $("#done", sheet).onclick = close;\n    sheet.addEventListener("click", (e) => {\n      const b = e.target.closest("[data-every]");\n      if (!b) return;\n      const s = subs().find((x) => x.id === id);\n      if (!s || s.every === b.dataset.every) return;\n      const every = (\n        b.dataset.every\n      );\n      const mine = bank.subs.added.find((a) => a.id === id);\n      if (mine) {\n        mine.every = every;\n        save();\n        render();\n      } else id = addSub(s.key, s.name, s.cents, every);\n      render();\n    });\n  }\n  function addSubSheet() {\n    let q = "";\n    const listHTML = () => {\n      const xs = data.expenses.filter((x) => x.cents > 0 && (x.title || "").trim() && (!q.trim() || searchScore({ k: "e", x, where: "" }, q) > 0)).sort((a, b) => b.ts - a.ts).slice(0, 100);\n      if (!xs.length) return `<div class="empty" style="padding:28px 20px"><b>${q.trim() ? "No matches" : "No expenses yet"}</b></div>`;\n      return `<div class="group">${xs.map((x) => `<button class="pick-row" data-pick="${esc(x.id)}"><div class="main">\n        <div class="name">${esc(x.title)}</div><div class="meta">${envPart(x.env)}${day(x.ts)}</div></div>\n        <div class="amt">${fmt(x.cents, false, true)}</div></button>`).join("")}</div>`;\n    };\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><button class="link" id="cancel">Cancel</button><div class="sheet-title">Add Subscription</div><span></span></div>\n      <div class="search">${I.search}\n        <input id="sq" type="search" placeholder="Search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">\n        <button class="clear" id="sqclear" aria-label="Clear search" hidden>${I.xcircle}</button></div>\n      <div id="pickList">${listHTML()}</div>`);\n    sheet.classList.add("full");\n    const sq = $("#sq", sheet), clear = $("#sqclear", sheet);\n    const redraw = () => {\n      clear.hidden = !q;\n      $("#pickList", sheet).innerHTML = listHTML();\n    };\n    sq.addEventListener("input", () => {\n      q = sq.value;\n      redraw();\n    });\n    sq.addEventListener("keydown", (e) => {\n      if (e.key === "Enter") sq.blur();\n    });\n    clear.onclick = () => {\n      q = "";\n      sq.value = "";\n      redraw();\n    };\n    $("#cancel", sheet).onclick = close;\n    sheet.addEventListener("click", (e) => {\n      const b = e.target.closest("[data-pick]");\n      if (!b) return;\n      const x = data.expenses.find((y) => y.id === b.dataset.pick);\n      if (!x) return;\n      const { sheet: as, close: asClose } = openSheet(`\n        <div class="as-group"><div class="as-msg"><b>${esc(x.title)} · ${fmt(x.cents, false, true)}</b>How often is it charged?</div>\n        ${["month", "year", "week"].map((k) => `<button class="as-btn" data-often="${k}">${EVERY[k]}</button>`).join("")}</div>\n        <button class="as-btn cancel" id="no">Cancel</button>`, "as");\n      $("#no", as).onclick = asClose;\n      as.addEventListener("click", (ev) => {\n        const o = ev.target.closest("[data-often]");\n        if (!o) return;\n        addSub(\n          merchantKey(x.title),\n          x.title.trim(),\n          x.cents,\n          o.dataset.often\n        );\n        asClose();\n        close();\n        render();\n        toast(`${x.title.trim()} added`);\n      });\n    });\n  }\n\n  var ruleName = (k) => bank.ruleNames[k] || k;\n  var ruleDest = (k) => bank.rules[k] === "trash" ? "trash" : envById(bank.rules[k]);\n  var ruleOrder = (k) => {\n    if (bank.rules[k] === "trash") return 1e6;\n    const i = active().findIndex((e) => e.id === bank.rules[k]);\n    return i < 0 ? 2e6 : i;\n  };\n  function ruleFields(k) {\n    const env = envById(bank.rules[k]);\n    const words = [ruleName(k), bank.rules[k] === "trash" ? "trash" : env ? env.name : ""].join(" ").toLowerCase().replace(/[’\']/g, "").split(/[^a-z0-9&]+/).filter(Boolean);\n    return { words, months: [], day: "", dates: [], amt: "", whole: "" };\n  }\n  var rulesChanged = null;\n  var logoHTML = (k, name = ruleName(k)) => {\n    const letter = esc((name.match(/[A-Za-z0-9]/) || ["?"])[0].toUpperCase()), url = bank.logos[k];\n    return `<span class="m-logo" data-letter="${letter}">${url ? `<img src="${esc(url)}" alt="" loading="lazy" onerror="this.remove()">` : ""}</span>`;\n  };\n  function forgetRule(k) {\n    delete bank.rules[k];\n    delete bank.ruleNames[k];\n    save();\n    const el = document.querySelector(`.swipe[data-kind="rule"][data-id="${CSS.escape(k)}"]`);\n    removeRow(el, () => {\n      if (rulesChanged) rulesChanged();\n    });\n  }\n  var mView = "merchants";\n  function merchantsSheet(onChange) {\n    let q = "";\n    const listHTML = () => {\n      const all = Object.keys(bank.rules);\n      if (!all.length) return `<div class="empty" style="padding:28px 20px"><b>No remembered merchants</b></div>`;\n      const toks = q.toLowerCase().split(/\\s+/).filter(Boolean);\n      const keys = all.filter((k) => !toks.length || toks.every((t) => tokenScore(t, ruleFields(k), false))).sort((a, b) => ruleOrder(a) - ruleOrder(b) || ruleName(a).localeCompare(ruleName(b)));\n      if (!keys.length) return `<div class="empty" style="padding:28px 20px"><b>No matches</b></div>`;\n      const sections = [];\n      for (const k of keys) {\n        const dest = ruleDest(k), sk = dest === "trash" ? "trash" : dest && !dest.deleted ? dest.id : "none";\n        if (!sections.length || sections[sections.length - 1].sk !== sk) sections.push({\n          sk,\n          head: dest === "trash" ? `<i class="trash-ico">${I.trash}</i>Trash` : !dest || sk === "none" ? "No envelope" : dot(dest) + esc(dest.name),\n          keys: []\n        });\n        sections[sections.length - 1].keys.push(k);\n      }\n      return sections.map((sec, i) => `<div class="section-title" style="display:flex;align-items:center${i ? "" : ";margin-top:4px"}">${sec.head}</div>\n        <div class="group">${sec.keys.map((k) => `<div class="swipe" data-id="${esc(k)}" data-kind="rule">\n          <button class="swipe-del" data-forget="${esc(k)}" aria-label="Delete"><span class="sd">${I.binLid}</span></button>\n          <div class="swipe-body" data-rule="${esc(k)}" data-act="">${logoHTML(k)}<div class="main"><div class="name" style="font-weight:400">${esc(ruleName(k))}</div></div>\n          <span class="disclosure">${I.disc}</span></div></div>`).join("")}</div>`).join("");\n    };\n    const { sheet, close, live } = openSheet(`\n      <div class="sheet-head"><span></span><div class="sheet-title">Merchants</div><button class="link bold" id="done">Done</button></div>\n      <div class="seg exp-seg" id="mSeg" style="margin-top:4px">\n        <button data-mview="merchants" aria-label="Merchants">${I.store}</button>\n        <button data-mview="subs" aria-label="Subscriptions">${I.repeat}</button></div>\n      <div id="mMerchants">\n        <div class="search">${I.search}\n          <input id="mq" type="search" placeholder="Search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">\n          <button class="clear" id="mqclear" aria-label="Clear search" hidden>${I.xcircle}</button></div>\n        <div id="ruleList">${listHTML()}</div>\n        <button class="add-btn" id="addrule">Add Merchant</button></div>\n      <div id="mSubs"><div id="subList">${subsHTML()}</div>\n        <button class="add-btn" id="addsub">Add Subscription</button></div>`);\n    sheet.classList.add("full");\n    const showView = () => {\n      sheet.querySelectorAll("[data-mview]").forEach((b) => b.classList.toggle("on", b.dataset.mview === mView));\n      $("#mMerchants", sheet).hidden = mView !== "merchants";\n      $("#mSubs", sheet).hidden = mView !== "subs";\n    };\n    showView();\n    const refresh = () => {\n      $("#ruleList", sheet).innerHTML = listHTML();\n      if (onChange) onChange();\n    };\n    rulesChanged = refresh;\n    live(() => {\n      $("#ruleList", sheet).innerHTML = listHTML();\n      $("#subList", sheet).innerHTML = subsHTML();\n    });\n    const mq = $("#mq", sheet), clear = $("#mqclear", sheet);\n    mq.addEventListener("input", () => {\n      q = mq.value;\n      clear.hidden = !q;\n      $("#ruleList", sheet).innerHTML = listHTML();\n    });\n    mq.addEventListener("keydown", (e) => {\n      if (e.key === "Enter") mq.blur();\n    });\n    clear.onclick = () => {\n      q = "";\n      mq.value = "";\n      clear.hidden = true;\n      $("#ruleList", sheet).innerHTML = listHTML();\n    };\n    $("#done", sheet).onclick = () => {\n      rulesChanged = null;\n      close();\n    };\n    $("#addrule", sheet).onclick = () => ruleSheet(null, refresh);\n    $("#addsub", sheet).onclick = () => addSubSheet();\n    sheet.addEventListener("click", (e) => {\n      if (openSwipe && sheet.contains(openSwipe) && !e.target.closest(".swipe-del")) {\n        closeSwipe(openSwipe);\n        return;\n      }\n      const v = e.target.closest("[data-mview]");\n      if (v) {\n        mView = v.dataset.mview;\n        showView();\n        return;\n      }\n      const del = e.target.closest("[data-forget]");\n      if (del) {\n        forgetRule(del.dataset.forget);\n        return;\n      }\n      const un = e.target.closest("[data-unsub]");\n      if (un) {\n        dismissSub(un.dataset.unsub);\n        return;\n      }\n      const row = e.target.closest("[data-rule]");\n      if (row) {\n        ruleSheet(row.dataset.rule, refresh);\n        return;\n      }\n      const sub = e.target.closest("[data-sub]");\n      if (sub) subSheet(sub.dataset.sub);\n    });\n  }\n  function ruleSheet(k, onSaved) {\n    const editing = k != null && k in bank.rules;\n    let envId = editing ? bank.rules[k] : null;\n    const envs = active();\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>\n        <div class="sheet-title">${editing ? "Edit Merchant" : "New Merchant"}</div>\n        <button class="link bold" id="ok" disabled>${editing ? "Save" : "Add"}</button></div>\n      <div class="form"><label><span>Name</span><input id="mn" value="${editing ? esc(ruleName(k)) : ""}" placeholder="Trader Joe\'s" maxlength="60" autocomplete="off" autocorrect="off" spellcheck="false"></label></div>\n      <div class="form-title">Put it in</div>\n      ${envs.length ? `<div class="group pickenv">${envs.map((e) => `<button data-env="${e.id}" class="${e.id === envId ? "on" : ""}">${dot(e)}<span>${esc(e.name)}</span><i class="tick">${I.tick}</i></button>`).join("")}</div>` : `<div class="empty" style="padding:16px">Create an envelope first.</div>`}\n      <div class="group pickenv" style="margin-top:10px"><button data-env="trash" class="${envId === "trash" ? "on" : ""}"><i class="trash-ico">${I.trash}</i><span>Trash</span><i class="tick">${I.tick}</i></button></div>`);\n    const mn = $("#mn", sheet), ok = $("#ok", sheet);\n    const valid = () => mn.value.trim() && (envId === "trash" || envId && envById(envId) && !envById(envId).deleted);\n    const check = () => {\n      ok.disabled = !valid();\n    };\n    check();\n    mn.addEventListener("input", check);\n    if (!editing) mn.focus();\n    $("#cancel", sheet).onclick = close;\n    sheet.addEventListener("click", (e) => {\n      const b = e.target.closest("[data-env]");\n      if (!b) return;\n      envId = b.dataset.env;\n      sheet.querySelectorAll("[data-env]").forEach((x) => x.classList.toggle("on", x === b));\n      check();\n    });\n    ok.onclick = () => {\n      if (!valid()) return;\n      const name = mn.value.trim(), nk = merchantKey(name), toTrash = envId === "trash";\n      if (editing && nk !== k) {\n        delete bank.rules[k];\n        delete bank.ruleNames[k];\n      }\n      bank.rules[nk] = envId;\n      bank.ruleNames[nk] = name;\n      const waiting = bank.inbox.filter((x) => merchantKey(x.merchant) === nk);\n      waiting.forEach((o) => toTrash ? trashCharge(o.id) : addFromBank(o, envId));\n      bank.inbox = bank.inbox.filter((x) => merchantKey(x.merchant) !== nk);\n      save();\n      close();\n      render();\n      if (onSaved) onSaved();\n      toast(`${name} → ${toTrash ? "Trash" : envById(envId).name}${waiting.length ? ` (${waiting.length} ${toTrash ? "moved" : "sorted"})` : ""}`);\n    };\n  }\n\n  var upd = { state: "idle" };\n  var statusText = () => ({\n    idle: "",\n    checking: "Checking…",\n    current: "Up to date",\n    error: "Couldn\'t check",\n    available: upd.found ? `${upd.found.version} available` : "",\n    installed: "Reopen to finish",\n    unsigned: "Not signed"\n  })[upd.state];\n  var aboutHTML = () => `\n      <div class="form-title">About</div>\n      <div class="group">\n        <div class="set-row"><span>Version</span><span class="val" id="version">${esc(VER)} (${esc(BUILD)})</span></div>\n        <button class="set-row" id="update"><span>Software Update</span><span class="val" id="updval">${statusText()}</span>${I.disc}</button>\n      </div>`;\n  function mountAbout(sheet) {\n    const show = () => {\n      const v = $("#updval", sheet);\n      if (!v) return;\n      v.textContent = statusText();\n      v.classList.toggle("accent", upd.state === "available");\n      v.classList.toggle("danger", upd.state === "unsigned");\n    };\n    async function check() {\n      upd.state = "checking";\n      show();\n      try {\n        upd.found = await ask("update", "check");\n        upd.state = upd.found.newer ? "available" : "current";\n      } catch (e) {\n        upd.state = e && e.error_code === "UNSIGNED" ? "unsigned" : "error";\n        upd.msg = e && e.error_message || "";\n      }\n      show();\n    }\n    $("#update", sheet).onclick = () => {\n      if (upd.state === "checking" || upd.state === "installed") return;\n      if (upd.state === "available") confirmUpdate(show);\n      else if (upd.state === "unsigned") notSignedSheet(upd.msg);\n      else check();\n    };\n    show();\n    if (upd.state === "idle") check();\n  }\n  function confirmUpdate(show) {\n    const f = upd.found;\n    const { sheet, close } = openSheet(`\n      <div class="as-group"><div class="as-msg"><b>Update to Gudget ${esc(f.version)}?</b>Build ${esc(f.build)} · ${esc(f.hash)}</div>\n      <button class="as-btn" id="yes">Update</button></div>\n      <button class="as-btn cancel" id="no">Cancel</button>`, "as");\n    $("#no", sheet).onclick = close;\n    $("#yes", sheet).onclick = async () => {\n      close();\n      try {\n        await ask("update", "install");\n        upd.state = "installed";\n        show();\n        setTimeout(() => installedSheet(f.version), 300);\n      } catch (e) {\n        upd.state = "error";\n        show();\n        setTimeout(() => failedSheet(e && e.error_message || "Something went wrong."), 300);\n      }\n    };\n  }\n  function installedSheet(version) {\n    const { sheet, close } = openSheet(`\n      <div class="as-group"><div class="as-msg"><b>Gudget ${esc(version)} is installed</b>Close Gudget and open it again to use it.</div></div>\n      <button class="as-btn cancel" id="ok">OK</button>`, "as");\n    $("#ok", sheet).onclick = close;\n  }\n  function notSignedSheet(msg) {\n    const { sheet, close } = openSheet(`\n      <div class="as-group"><div class="as-msg"><b>Update blocked</b>${esc(msg)}</div></div>\n      <button class="as-btn cancel" id="ok">OK</button>`, "as");\n    $("#ok", sheet).onclick = close;\n  }\n  function failedSheet(msg) {\n    const { sheet, close } = openSheet(`\n      <div class="as-group"><div class="as-msg"><b>Couldn\'t update</b>${esc(msg)}</div></div>\n      <button class="as-btn cancel" id="ok">OK</button>`, "as");\n    $("#ok", sheet).onclick = close;\n  }\n\n  function settingsSheet() {\n    const nRules = () => Object.keys(bank.rules).length || "";\n    const { sheet, close, live } = openSheet(`\n      <div class="sheet-head"><span></span><div class="sheet-title">Settings</div><button class="link bold" id="done">Done</button></div>\n      <div class="group" style="margin-top:6px">\n        <button class="set-row" id="accts"><span>Accounts</span><i class="alert-dot" id="acctdot" aria-label="A bank needs attention" ${bankTrouble(data) ? "" : "hidden"}></i>${I.disc}</button>\n        <button class="set-row" id="rules"><span>Merchants</span><span class="val" id="nrules">${nRules()}</span>${I.disc}</button>\n      </div>\n      <div class="form-title">Envelopes and widgets show</div>\n      <div class="seg" style="margin:0"><button data-bars="left" class="${barsSpent() ? "" : "on"}">Money Left</button><button data-bars="spent" class="${barsSpent() ? "on" : ""}">Money Spent</button></div>\n      <label class="toggle roomy"><span>Show Cents</span><input type="checkbox" id="cents" ${showsCents(data) ? "checked" : ""}><i></i></label>\n      <div class="form-title">Credit cards turn orange at</div>\n      <div class="seg" style="margin:0">${CARD_WARN.map((p) => `<button data-warn="${p}" class="${cardWarnPct(data) === p ? "on" : ""}">${p ? p + "%" : "Off"}</button>`).join("")}</div>\n      <div class="form-title">Calendar dots compare</div>\n      <div class="seg" style="margin:0"><button data-cal="month" class="${dayDots() ? "" : "on"}">Across the Month</button><button data-cal="day" class="${dayDots() ? "on" : ""}">Within a Day</button></div>\n      <div class="form-title">Bank</div>\n      <div class="group">\n        <button class="set-row" id="keys"><span>Plaid Keys</span><span class="val" id="keysval">${bankState.configured ? "Saved" : "Not set"}</span>${I.disc}</button>\n      </div>\n      <div class="form-title">Payment requests</div>\n      <div class="group"><button class="set-row" id="pay"><span>Request With</span><span class="val" id="payval">${payName()}</span>${I.disc}</button></div>\n      ${aboutHTML()}`);\n    const refresh = () => {\n      $("#payval", sheet).textContent = payName();\n      $("#keysval", sheet).textContent = bankState.configured ? "Saved" : "Not set";\n      $("#nrules", sheet).textContent = nRules();\n      $("#acctdot", sheet).hidden = !bankTrouble(data);\n    };\n    live(refresh);\n    mountAbout(sheet);\n    $("#done", sheet).onclick = close;\n    $("#pay", sheet).onclick = () => paymentsSheet();\n    $("#keys", sheet).onclick = () => plaidKeysSheet(refresh);\n    $("#rules", sheet).onclick = () => merchantsSheet(refresh);\n    $("#accts", sheet).onclick = () => accountsSheet();\n    sheet.addEventListener("click", (e) => {\n      const w = e.target.closest("[data-warn]");\n      if (!w) return;\n      const p = Number(w.dataset.warn);\n      if (p === CARD_WARN_DEFAULT) delete data.settings.cardWarn;\n      else data.settings.cardWarn = p;\n      sheet.querySelectorAll("[data-warn]").forEach((x) => x.classList.toggle("on", x === w));\n      save();\n      render();\n    });\n    $("#cents", sheet).onchange = (e) => {\n      if (e.target.checked) delete data.settings.cents;\n      else data.settings.cents = false;\n      save();\n      render();\n    };\n    sheet.addEventListener("click", (e) => {\n      const c = e.target.closest("[data-cal]");\n      if (!c) return;\n      if (c.dataset.cal === "day") data.settings.calDots = "day";\n      else delete data.settings.calDots;\n      sheet.querySelectorAll("[data-cal]").forEach((x) => x.classList.toggle("on", x === c));\n      save();\n      render();\n    });\n    sheet.addEventListener("click", (e) => {\n      const b = e.target.closest("[data-bars]");\n      if (!b) return;\n      if (b.dataset.bars === "spent") data.settings.bars = "spent";\n      else delete data.settings.bars;\n      sheet.querySelectorAll("[data-bars]").forEach((x) => x.classList.toggle("on", x === b));\n      save();\n      render();\n    });\n  }\n  var CARD_WARN = [0, 30, 50, 75, 90];\n  var dayDots = () => data.settings.calDots === "day";\n  var payName = () => {\n    const c = payCfg();\n    return c ? c.svc.name : "Off";\n  };\n  function paymentsSheet() {\n    const p = data.settings.pay || (data.settings.pay = { use: null, names: {} });\n    p.names = p.names || {};\n    const { sheet, dismiss, guard } = openSheet(`\n      <div class="sheet-head"><span></span><div class="sheet-title">Request With</div><button class="link bold" id="done">Done</button></div>\n      <div class="group" style="margin-top:6px">\n        ${Object.entries(PAY).map(([k, v]) => `<div class="pay-row" data-use="${k}" role="button">\n          <span class="pay-chip" style="background:${v.color}">${payMark(k)}</span><span class="pay-name">${v.name}</span>\n          <input data-name="${k}" value="${esc(p.names[k] || "")}" placeholder="${v.hint}" aria-label="${v.name} ${v.hint}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done">\n          <i class="tick"></i></div>`).join("")}\n        <div class="pay-row" data-use="" role="button"><span class="pay-off">Off</span><i class="tick"></i></div>\n      </div>`);\n    const ok = () => !p.use || !!p.names[p.use];\n    const ticks = () => {\n      sheet.querySelectorAll("[data-use]").forEach((b) => {\n        $(".tick", b).innerHTML = (p.use || "") === b.dataset.use ? I.tick : "";\n      });\n      sheet.querySelectorAll("[data-name]").forEach((i) => i.classList.toggle("need", i.dataset.name === p.use && !i.value.trim()));\n      $("#done", sheet).disabled = !ok();\n    };\n    ticks();\n    guard(ok, () => {\n      const i = $(`[data-name="${p.use}"]`, sheet);\n      if (i) i.focus();\n    });\n    $("#done", sheet).onclick = dismiss;\n    sheet.addEventListener("click", (e) => {\n      const b = e.target.closest("[data-use]");\n      if (!b || e.target.closest("input")) return;\n      p.use = b.dataset.use || null;\n      ticks();\n      save();\n      render();\n      const input = p.use && $(`[data-name="${p.use}"]`, sheet);\n      if (input && !input.value.trim()) input.focus();\n    });\n    sheet.addEventListener("input", (e) => {\n      const k = e.target.dataset.name;\n      if (!k) return;\n      const v = e.target.value.trim();\n      if (v) p.names[k] = v;\n      else delete p.names[k];\n      ticks();\n      save();\n      render();\n    });\n    sheet.addEventListener("keydown", (e) => {\n      if (e.key === "Enter" && e.target.dataset.name) e.target.blur();\n    });\n  }\n  function requestSheet({ cents, title: title2 }) {\n    const c0 = payCfg();\n    if (!c0) return;\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><button class="link" id="cancel">Cancel</button><div class="sheet-title">Request</div><span></span></div>\n      <div class="pay-mark" style="background:${c0.svc.color}">${payMark(c0.key)}</div>\n      <div class="amount" id="ramtshow" style="font-size:40px"></div>\n      <div class="after">${c0.svc.name} · ${esc(c0.user)}</div>\n      <div class="seg" style="margin:4px 0 0"><button data-part="1" class="on">All</button><button data-part="2">Half</button><button data-part="3">A Third</button></div>\n      <div class="form">\n        <label><span>Amount</span><input id="ramt" inputmode="decimal" autocomplete="off"></label>\n        <label><span>For</span><input id="rnote" value="${esc(title2)}" maxlength="60" autocomplete="off" enterkeyhint="done"></label>\n      </div>\n      <div class="link-preview" id="rlink"></div>\n      <button class="add-btn" id="share">Share Request</button>\n      <button class="add-btn" id="copy" style="margin-top:10px">Copy Link</button>`);\n    const amt = $("#ramt", sheet), note = $("#rnote", sheet);\n    const setAmt = (c) => {\n      amt.value = (c / 100).toFixed(2);\n    };\n    const cur = () => parseCents(amt.value) || 0;\n    const link = () => c0.svc.link(c0.user, cur(), note.value.trim());\n    const message = () => `${note.value.trim() ? note.value.trim() + " · " : ""}${fmt(cur(), false, true)}\n${link()}`;\n    const update = () => {\n      $("#ramtshow", sheet).textContent = fmt(cur(), false, true);\n      $("#rlink", sheet).textContent = link();\n      $("#share", sheet).disabled = $("#copy", sheet).disabled = !cur();\n    };\n    setAmt(cents);\n    update();\n    sheet.addEventListener("click", (e) => {\n      const b = e.target.closest("[data-part]");\n      if (!b) return;\n      sheet.querySelectorAll("[data-part]").forEach((x) => x.classList.toggle("on", x === b));\n      setAmt(Math.round(cents / Number(b.dataset.part)));\n      update();\n    });\n    amt.addEventListener("input", () => {\n      sheet.querySelectorAll("[data-part]").forEach((x) => x.classList.remove("on"));\n      update();\n    });\n    note.addEventListener("input", update);\n    $("#cancel", sheet).onclick = close;\n    $("#share", sheet).onclick = () => {\n      post({ type: "share", text: message() });\n      close();\n    };\n    $("#copy", sheet).onclick = () => {\n      post({ type: "copy", text: link() });\n      close();\n      toast("Link copied");\n    };\n  }\n  function plaidKeysSheet(onChange) {\n    const was = bankState.configured;\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>\n        <div class="sheet-title">Plaid Keys</div><button class="link bold" id="savekeys">Save</button></div>\n      <div class="form">\n        <label><span>Client ID</span><input id="cid" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${was ? "Saved" : "From Plaid dashboard"}"></label>\n        <label><span>Secret</span><input id="sec" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${was ? "Saved" : "Production secret"}"></label>\n      </div>\n      ${was ? `<button class="danger-btn" id="clearkeys" style="margin-top:16px">Remove Plaid Keys</button>` : ""}`);\n    $("#cancel", sheet).onclick = close;\n    if (was) $("#clearkeys", sheet).onclick = async () => {\n      await plaid("clearKeys", {});\n      bankState.configured = false;\n      bank.items = [];\n      save();\n      close();\n      render();\n      toast("Keys removed");\n      if (onChange) onChange();\n    };\n    const saveBtn = $("#savekeys", sheet);\n    saveBtn.onclick = async () => {\n      const cid = $("#cid", sheet).value.trim(), sec = $("#sec", sheet).value.trim();\n      if (!cid && !sec && was) {\n        close();\n        return;\n      }\n      saveBtn.disabled = true;\n      saveBtn.textContent = "Checking…";\n      try {\n        const r = await plaid("saveKeys", { client_id: cid, secret: sec });\n        bankState.configured = true;\n        if (r.reset) {\n          bank.items = [];\n          bank.inbox = [];\n        }\n        save();\n        close();\n        if (!was) {\n          state.tab = "arch";\n          state.expView = "inbox";\n        }\n        render();\n        toast("Plaid keys saved");\n        if (onChange) onChange();\n      } catch (err) {\n        toast(plaidMsg(err));\n        saveBtn.disabled = false;\n        saveBtn.textContent = "Save";\n      }\n    };\n  }\n\n  var sw = null;\n  var openSwipe = null;\n  var SW_OPEN = -88;\n  function swipeIcon(el, x) {\n    const del = $(".swipe-del", el);\n    if (!del) return;\n    const w = Math.max(0, -x), p = Math.min(1, w / -SW_OPEN), full = w > el.offsetWidth * 0.6;\n    del.style.setProperty("--w", w + "px");\n    const svg = $("svg", del), lid = $(".lid", del), arr = $(".arr", del);\n    svg.style.transform = `scale(${((0.55 + 0.45 * p) * (full ? 1.18 : 1)).toFixed(3)})`;\n    if (lid) lid.style.transform = `rotate(${full ? 32 : (12 * p).toFixed(1)}deg)`;\n    if (arr) arr.style.transform = `rotate(${full ? -25 : ((1 - p) * 110).toFixed(1)}deg)`;\n  }\n  function removeRow(el, then) {\n    openSwipe = null;\n    if (!el) return then();\n    const del = $(".swipe-del", el), lid = del && $(".lid", del), arr = del && $(".arr", del), svg = del && $("svg", del);\n    if (svg) svg.style.transform = "scale(.9)";\n    if (lid) lid.style.transform = "rotate(0deg)";\n    if (arr) arr.style.transform = "rotate(-360deg)";\n    setTimeout(() => {\n      el.style.height = el.offsetHeight + "px";\n      requestAnimationFrame(() => {\n        el.style.height = "0px";\n        el.style.opacity = "0";\n      });\n      setTimeout(then, 260);\n    }, svg && el.classList.contains("swiping") ? 230 : 0);\n  }\n  var FAR = 0.66;\n  var REFUND_FULL = 0.38;\n  var PAY_MAX = 1.5;\n  function swipeRightIcon(el, x) {\n    const r = $(".swipe-right", el);\n    if (!r) return;\n    const w = Math.max(0, x), p = Math.min(1, w / -SW_OPEN), W = el.offsetWidth || 375;\n    const acts = (el.dataset.right || "").split(" "), two = acts.length > 1;\n    const far = two && w > W * FAR, full = two ? far || w > W * REFUND_FULL : w > W * 0.6;\n    el.classList.toggle("far", far);\n    r.style.setProperty("--wr", w + "px");\n    const base = (0.55 + 0.45 * p) * (full ? 1.18 : 1);\n    const grow = far ? 1 + (PAY_MAX - 1) * Math.min(1, (w - W * FAR) / (W * (1 - FAR) * 0.8)) : 1;\n    r.querySelectorAll(".sr > i > svg").forEach((svg) => {\n      const pay = svg.parentElement.classList.contains("sr-pay");\n      svg.style.transform = `scale(${(base * (pay ? grow : 1)).toFixed(3)})`;\n    });\n    const rot = $(".rot", r);\n    if (rot) rot.style.transform = `rotate(${(-150 * p).toFixed(1)}deg)`;\n  }\n  function runRight(act, id, isCharge) {\n    if (act === "refund") {\n      const x = data.expenses.find((e) => e.id === id);\n      if (!x) return;\n      expenseSheet(x.env, null, null, { kind: "refund", cents: x.cents, title: x.title || "" });\n    } else {\n      const src = isCharge ? bank.inbox.find((r) => r.id === id) : data.expenses.find((e) => e.id === id);\n      if (!src) return;\n      requestSheet({ cents: src.cents, title: isCharge ? src.merchant : src.title || "" });\n    }\n  }\n  function closeSwipe(el) {\n    swipeIcon(el, 0);\n    swipeRightIcon(el, 0);\n    el.classList.remove("open-r", "far");\n    const b = $(".swipe-body", el);\n    b.style.transform = "";\n    el.classList.remove("open");\n    if (openSwipe === el) openSwipe = null;\n    setTimeout(() => {\n      if (!el.classList.contains("open") && !el.classList.contains("open-r")) el.classList.remove("swiping", "swiping-r");\n    }, 260);\n  }\n  function initSwipe() {\n    document.addEventListener("touchstart", (e) => {\n      const el = targetOf(e).closest(".swipe");\n      if (!el || targetOf(e).closest(".swipe-del")) return;\n      const t = e.touches[0];\n      sw = { el, body: $(".swipe-body", el), sx: t.clientX, sy: t.clientY, base: el.classList.contains("open") ? SW_OPEN : el.classList.contains("open-r") ? -SW_OPEN : 0, x: 0, mode: null };\n      sw.x = sw.base;\n    }, { passive: true });\n    document.addEventListener("touchmove", (e) => {\n      if (!sw) return;\n      const t = e.touches[0], dx = t.clientX - sw.sx, dy = t.clientY - sw.sy;\n      if (!sw.mode && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {\n        sw.mode = Math.abs(dx) > Math.abs(dy) ? "h" : "v";\n        if (sw.mode === "h" && openSwipe && openSwipe !== sw.el) closeSwipe(openSwipe);\n      }\n      if (sw.mode !== "h") return;\n      e.preventDefault();\n      sw.el.classList.add("dragging");\n      sw.x = sw.base + dx;\n      if (!sw.el.dataset.right) sw.x = Math.min(0, sw.x);\n      const right = sw.x > 0;\n      sw.el.classList.toggle("swiping-r", right);\n      sw.el.classList.toggle("swiping", !right);\n      sw.body.style.transition = "none";\n      sw.body.style.transform = `translateX(${sw.x}px)`;\n      if (right) {\n        swipeRightIcon(sw.el, sw.x);\n        swipeIcon(sw.el, 0);\n      } else {\n        swipeIcon(sw.el, sw.x);\n        swipeRightIcon(sw.el, 0);\n      }\n    }, { passive: false });\n    document.addEventListener("touchend", () => {\n      if (!sw) return;\n      const s = sw;\n      sw = null;\n      if (s.mode !== "h") return;\n      s.body.style.transition = "";\n      s.el.classList.remove("dragging");\n      suppressTaps(Date.now() + 350);\n      if (s.x > 0) {\n        const W = s.el.offsetWidth, acts = s.el.dataset.right.split(" "), two = acts.length > 1;\n        const act = two ? s.x > W * FAR ? "pay" : s.x > W * REFUND_FULL ? "refund" : null : s.x > W * 0.6 ? acts[0] : null;\n        if (act) {\n          const el = s.el;\n          closeSwipe(el);\n          runRight(act, el.dataset.id, el.dataset.kind === "inbox");\n        } else if (s.x > -SW_OPEN / 2) {\n          s.body.style.transform = `translateX(${-SW_OPEN}px)`;\n          swipeRightIcon(s.el, -SW_OPEN);\n          s.el.classList.add("open-r");\n          openSwipe = s.el;\n        } else closeSwipe(s.el);\n        return;\n      }\n      if (s.x < -s.el.offsetWidth * 0.6) {\n        s.body.style.transform = `translateX(${-s.el.offsetWidth}px)`;\n        swipeIcon(s.el, -s.el.offsetWidth);\n        swipeDelete(s.el);\n      } else if (s.x < SW_OPEN / 2) {\n        s.body.style.transform = `translateX(${SW_OPEN}px)`;\n        swipeIcon(s.el, SW_OPEN);\n        s.el.classList.add("open");\n        openSwipe = s.el;\n      } else closeSwipe(s.el);\n    });\n  }\n  function swipeDelete(el) {\n    const k = el.dataset.kind, id = el.dataset.id;\n    if (k === "inbox") deleteCharge(id);\n    else if (k === "trash") restoreFromTrash(id);\n    else if (k === "rule") forgetRule(id);\n    else if (k === "sub") dismissSub(id);\n    else deleteExpense(id);\n  }\n\n  function collapseRow(kind, id, then) {\n    removeRow(document.querySelector(`.swipe[data-kind="${kind}"][data-id="${CSS.escape(id)}"]`), then);\n  }\n  function trashCharge(id) {\n    const r = bank.inbox.find((x) => x.id === id);\n    if (!bank.ignored.includes(id)) bank.ignored.push(id);\n    bank.inbox = bank.inbox.filter((x) => x.id !== id);\n    if (r && !trashEntry(id)) data.trash.push({ type: "charge", item: r, trashedAt: Date.now() });\n  }\n  function trashExpense(id) {\n    const x = data.expenses.find((e) => e.id === id), v = !x && data.moves.find((e) => e.id === id);\n    if (x) {\n      if (x.plaidId && !bank.ignored.includes(x.plaidId)) bank.ignored.push(x.plaidId);\n      data.expenses = data.expenses.filter((e) => e !== x);\n      data.trash.push({ type: "expense", item: x, trashedAt: Date.now() });\n    } else if (v) {\n      data.moves = data.moves.filter((e) => e !== v);\n      data.trash.push({ type: "move", item: v, trashedAt: Date.now() });\n    }\n  }\n  function untrash(id) {\n    const t = trashEntry(id);\n    if (!t) return null;\n    data.trash = data.trash.filter((x) => x !== t);\n    const pid = t.type === "charge" ? id : t.item.plaidId;\n    if (pid) bank.ignored = bank.ignored.filter((x) => x !== pid);\n    return t;\n  }\n  function putBack(t) {\n    if (t.type === "charge") bank.inbox.push(t.item);\n    else if (t.type === "expense") data.expenses.push(t.item);\n    else data.moves.push(t.item);\n  }\n  function deleteCharge(id) {\n    trashCharge(id);\n    save();\n    collapseRow("inbox", id, render);\n  }\n  function restoreFromTrash(id) {\n    const t = untrash(id);\n    if (!t) return;\n    putBack(t);\n    save();\n    collapseRow("trash", id, render);\n  }\n  function deleteExpense(id) {\n    const el = document.querySelector(`.swipe:not([data-kind])[data-id="${CSS.escape(id)}"]`);\n    trashExpense(id);\n    save();\n    removeRow(el, render);\n  }\n  function trashSheet(id) {\n    const t = trashEntry(id);\n    if (!t) return;\n    const gone = new Date((t.trashedAt || Date.now()) + TRASH_DAYS * 864e5);\n    const x = t.item, charge = t.type === "charge", move = t.type === "move";\n    const envs = active(), when2 = new Date(charge ? dateTs(x.date) : x.ts);\n    const name = charge ? x.merchant : move ? "Move" : x.title || (x.cents < 0 ? "Refund" : "Expense");\n    const env = !charge && !move && envById(x.env), acct = charge && acctLabel(bankItem(x.item_id), x.account_id);\n    const where = move ? `${esc(envById(x.from).name)} → ${esc(envById(x.to).name)}` : env ? esc(env.name) : acct ? esc(acct) : "";\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>\n        <div class="sheet-title">${esc(name)}</div><span></span></div>\n      <div class="amount" style="font-size:44px">${x.cents < 0 && !move ? "+" + fmt(-x.cents, false, true) : fmt(Math.abs(x.cents), false, true)}</div>\n      <div class="after">${MONTHS[when2.getMonth()]} ${when2.getDate()}${x.pending ? " · Pending" : ""}${where ? " · " + where : ""}</div>\n      ${charge ? `<div class="form-title" style="margin-top:4px">Put it in</div>\n      ${envs.length ? `<div class="group pickenv">${envs.map((e) => `<button data-env="${e.id}">${dot(e)}<span>${esc(e.name)}</span>${I.disc}</button>`).join("")}</div>` : `<div class="empty" style="padding:16px">Create an envelope first.</div>`}` : ""}\n      <button class="danger-btn" id="purge" style="margin-top:14px">Delete Permanently</button>\n      <div class="note" style="text-align:center">Deleted for good on ${MONTHS[gone.getMonth()].slice(0, 3)} ${gone.getDate()}</div>`);\n    $("#cancel", sheet).onclick = close;\n    sheet.addEventListener("click", (e) => {\n      const b = e.target.closest("[data-env]");\n      if (!b) return;\n      const env2 = envById(b.dataset.env);\n      addFromBank(untrash(id).item, env2.id);\n      save();\n      close();\n      render();\n      toast(`${x.merchant} → ${env2.name}`);\n    });\n    $("#purge", sheet).onclick = () => {\n      close();\n      setTimeout(() => {\n        const a = openSheet(`\n          <div class="as-group"><div class="as-msg"><b>Delete “${esc(name)}” permanently?</b>This can\'t be undone.</div>\n          <button class="as-btn danger" id="yes">Delete Permanently</button></div>\n          <button class="as-btn cancel" id="no">Cancel</button>`, "as");\n        $("#no", a.sheet).onclick = a.close;\n        $("#yes", a.sheet).onclick = () => {\n          a.close();\n          data.trash = data.trash.filter((e) => e !== t);\n          save();\n          render();\n          toast("Deleted");\n        };\n      }, 250);\n    };\n  }\n\n  function inboxListHTML() {\n    if (!bankState.ready) return `<div class="empty">Loading…</div>`;\n    if (!bankState.configured) return `<div class="empty">${I.bank}<b>Import from your bank</b>\n      Connect your card through Plaid and new charges will show up here to sort into envelopes.<br>\n      <button class="pill" data-act="plaidkeys">Set Up Plaid</button></div>`;\n    if (!bank.items.length) return pendingBanner() + `<div class="empty">${I.bank}<b>Connect your card</b>\n      <button class="pill" data-act="bankconnect">Connect a Card</button></div>`;\n    return pendingBanner() + sortListHTML();\n  }\n  var pendingBanner = () => bankState.pending ? `<div class="banner">\n      <div><b>Finished signing in?</b>Plaid didn\'t report back yet.</div>\n      <button class="pill small" data-act="bankfinish">Check Again</button></div>` : "";\n  function byMonth(rows, rowHTML, tsOf) {\n    const groups = [];\n    for (const r of rows.slice().sort((a, b) => tsOf(b) - tsOf(a))) {\n      const d = new Date(tsOf(r)), k = keyOf(d.getFullYear(), d.getMonth());\n      if (!groups.length || groups[groups.length - 1].k !== k) groups.push({ k, d, rows: [] });\n      groups[groups.length - 1].rows.push(r);\n    }\n    return groups.map((g, i) => `<div class="section-title"${i ? "" : \' style="margin-top:4px"\'}>${MONTHS[g.d.getMonth()]} ${g.d.getFullYear()}</div>\n      <div class="group">${g.rows.map(rowHTML).join("")}</div>`).join("");\n  }\n  function chargeRow(r, kind, where) {\n    const acts = rightActs(kind, r.cents);\n    return `<div class="swipe" data-id="${esc(r.id)}" data-kind="${kind}"${acts ? ` data-right="${acts}"` : ""}>${front(acts, r.id)}${behind(kind, "inboxdel", r.id)}\n      <div class="swipe-body${r.pending ? " pend" : ""}" data-act="${kind === "trash" ? "trashitem" : "sort"}" data-id="${esc(r.id)}">\n        <div class="main"><div class="name" style="font-weight:400">${esc(r.merchant)}</div>\n        <div class="meta">${metaLine({ imported: true, ts: dateTs(r.date), where })}</div></div>\n        <div class="amt ${r.cents < 0 ? "green" : ""}">${r.cents < 0 ? "+" + fmt(-r.cents) : fmt(r.cents)}</div>\n        <span class="disclosure">${I.disc}</span></div></div>`;\n  }\n  var trashTs = (t) => t.type === "charge" ? dateTs(t.item.date) : t.item.ts;\n  function trashListHTML() {\n    if (!data.trash.length) return `<div class="empty" style="padding:28px 20px">${I.trash}<b>Trash is empty</b></div>`;\n    return byMonth(data.trash, (t) => t.type === "charge" ? chargeRow(t.item, "trash") : t.type === "move" ? moveRow(t.item, "trash") : expRow(t.item, true, "trash"), trashTs);\n  }\n  function sortListHTML() {\n    const broken = bank.items.filter((it) => imports(it) && bankBroken(it));\n    const first = broken[0], login = first && needsLogin(first.error.error_code), lost = first && first.error.error_code === "NO_ACCOUNTS";\n    const what = login ? "you to sign in again" : lost ? "you to pick its accounts again" : "attention: it couldn\'t sync";\n    const warn = first ? `<div class="banner">\n        <div><b>${esc(first.name)}</b>${broken.length > 1 ? ` and ${broken.length - 1} more need` : "Needs"} ${what}.</div>\n        ${login ? `<button class="pill small" data-act="bankreconnect" data-id="${first.item_id}">Reconnect</button>` : lost ? `<button class="pill small" data-act="bankaddaccts" data-id="${first.item_id}">Add Accounts</button>` : `<button class="pill small" data-act="bankopen" data-id="${first.item_id}">Open</button>`}</div>` : "";\n    if (!bank.inbox.length) return warn + `<div class="empty" style="padding:28px 20px">${I.check}<b>All caught up</b></div>`;\n    return warn + byMonth(bank.inbox, (r) => chargeRow(r, "inbox"), (r) => dateTs(r.date));\n  }\n  function initPullToRefresh() {\n    const ind = document.createElement("div");\n    ind.id = "ptr";\n    ind.innerHTML = I.spinner;\n    document.body.appendChild(ind);\n    let p = null;\n    const can = () => state.tab === "arch" && bankState.configured && bank.items.length && !bankState.syncing;\n    const show = (d, spin) => {\n      ind.style.transform = `translate(-50%, ${Math.min(d, 90) * 0.6 - 40}px) rotate(${spin ? 0 : d * 3}deg)`;\n      ind.style.opacity = String(Math.min(1, d / 70));\n      ind.classList.toggle("spin", !!spin);\n    };\n    const hide = () => {\n      ind.style.transition = "transform .25s, opacity .25s";\n      show(0);\n      view.style.transition = "transform .25s";\n      view.style.transform = "";\n    };\n    window.__ptrDone = hide;\n    document.addEventListener("touchstart", (e) => {\n      if (!can() || scrollY > 0 || targetOf(e).closest(".layer:not(.closing)")) return;\n      p = { x: e.touches[0].clientX, y: e.touches[0].clientY, d: 0, dir: null };\n      ind.style.transition = "none";\n      view.style.transition = "none";\n    }, { passive: true });\n    document.addEventListener("touchmove", (e) => {\n      if (!p) return;\n      const d = e.touches[0].clientY - p.y, dx = e.touches[0].clientX - p.x;\n      if (!p.dir && (Math.abs(dx) > 8 || Math.abs(d) > 8)) p.dir = Math.abs(dx) > Math.abs(d) ? "h" : "v";\n      if (p.dir === "h") {\n        p = null;\n        hide();\n        return;\n      }\n      if (d <= 0) {\n        p.d = 0;\n        show(0);\n        view.style.transform = "";\n        return;\n      }\n      p.d = d;\n      if (e.cancelable) e.preventDefault();\n      view.style.transform = `translateY(${Math.min(d, 120) * 0.45}px)`;\n      show(d);\n    }, { passive: false });\n    const end = () => {\n      if (!p) return;\n      const go = p.d > 70;\n      p = null;\n      if (!go) {\n        hide();\n        return;\n      }\n      suppressTaps(Date.now() + 350);\n      ind.style.transition = "transform .2s";\n      show(90, true);\n      view.style.transition = "transform .2s";\n      view.style.transform = "translateY(40px)";\n      syncBank(true).finally(hide);\n    };\n    document.addEventListener("touchend", end);\n    document.addEventListener("touchcancel", end);\n  }\n  function sortSheet(id) {\n    const r = bank.inbox.find((x) => x.id === id);\n    if (!r) return;\n    const envs = active();\n    const key = merchantKey(r.merchant);\n    let remember = false;\n    const [Y, M, D] = r.date.split("-").map(Number);\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>\n        <div class="sheet-title">${esc(r.merchant)}</div><span></span></div>\n      <div class="amount" style="font-size:44px">${r.cents < 0 ? "+" + fmt(-r.cents, false, true) : fmt(r.cents, false, true)}</div>\n      <div class="after">${MONTHS[M - 1]} ${D}${r.pending ? " · Pending" : ""}${acctLabel(bankItem(r.item_id), r.account_id) ? " · " + esc(acctLabel(bankItem(r.item_id), r.account_id)) : ""}</div>\n      <div class="form-title" style="margin-top:4px">Put it in</div>\n      ${envs.length ? `<div class="group pickenv">${envs.map((e) => `<button data-env="${e.id}">${dot(e)}<span>${esc(e.name)}</span>${I.disc}</button>`).join("")}</div>` : `<div class="empty" style="padding:16px">Create an envelope first.</div>`}\n      <label class="toggle"><span>Always do this for “${esc(r.merchant)}”</span><input type="checkbox" id="remember"><i></i></label>\n      <button class="danger-btn" id="totrash" style="margin-top:14px">Move to Trash</button>`);\n    $("#cancel", sheet).onclick = close;\n    $("#remember", sheet).onchange = (e) => {\n      remember = targetOf(e).checked;\n    };\n    sheet.addEventListener("click", (e) => {\n      const b = targetOf(e).closest("[data-env]");\n      if (!b) return;\n      const env = envById(b.dataset.env);\n      addFromBank(r, env.id);\n      bank.inbox = bank.inbox.filter((x) => x.id !== id);\n      let extra = 0;\n      if (remember) {\n        bank.rules[key] = env.id;\n        bank.ruleNames[key] = r.merchant;\n        for (const o of bank.inbox.filter((x) => merchantKey(x.merchant) === key)) {\n          addFromBank(o, env.id);\n          extra++;\n        }\n        bank.inbox = bank.inbox.filter((x) => merchantKey(x.merchant) !== key);\n      }\n      save();\n      close();\n      render();\n      toast(`${r.merchant} → ${env.name}${extra ? ` (+${extra} more)` : ""}`);\n    });\n    $("#totrash", sheet).onclick = () => {\n      trashCharge(id);\n      let extra = 0;\n      if (remember) {\n        bank.rules[key] = "trash";\n        bank.ruleNames[key] = r.merchant;\n        for (const o of bank.inbox.filter((x) => merchantKey(x.merchant) === key)) {\n          trashCharge(o.id);\n          extra++;\n        }\n      }\n      save();\n      close();\n      render();\n      toast(`Moved to Trash${extra ? ` (+${extra} more)` : ""}`);\n    };\n  }\n\n  function setEdit(on) {\n    if (state.edit === on) return;\n    state.edit = on;\n    document.body.classList.toggle("edit", on);\n    const b = $("#editBtn");\n    if (b) b.style.visibility = on ? "" : "hidden";\n  }\n  var suppressUntil = 0;\n  var suppressTaps = (until) => {\n    suppressUntil = until;\n  };\n  function inPlace(fn) {\n    const y = scrollY;\n    view.style.minHeight = `${y + innerHeight}px`;\n    fn();\n    scrollTo(0, y);\n  }\n  var actions = {\n    tab: (id) => {\n      state.tab = id;\n      state.edit = false;\n      view.style.minHeight = "";\n      render();\n      scrollTo(0, 0);\n    },\n    edit: () => setEdit(false),\n    add: (id) => envelopeSheet(null, id === "save"),\n    env: (id) => state.edit ? envelopeSheet(id) : expenseSheet(id),\n    del: (id) => confirmDelete(id),\n    prev: () => inPlace(() => {\n      const { y, m } = state.hist;\n      state.hist = m ? { y, m: m - 1 } : { y: y - 1, m: 11 };\n      state.calDay = state.areaSel = null;\n      state.only = state.extra = null;\n      render();\n    }),\n    next: () => inPlace(() => {\n      const { y, m } = state.hist;\n      state.hist = m === 11 ? { y: y + 1, m: 0 } : { y, m: m + 1 };\n      state.calDay = state.areaSel = null;\n      state.only = state.extra = null;\n      render();\n    }),\n    hcard: (id) => showCard("hist", Number(id)),\n    ecard: (id) => showCard("env", Number(id)),\n    hview: (id) => inPlace(() => {\n      state.histView = id;\n      state.calDay = state.areaSel = null;\n      render();\n    }),\n    area: (id) => {\n      state.areaSel = state.areaSel === id ? null : id;\n      mountBreakdown();\n    },\n    calday: (id) => {\n      const d = Number(id), n = new Date(), { y, m } = state.hist;\n      if (y === n.getFullYear() && m === n.getMonth() && d > n.getDate()) return;\n      state.calDay = state.calDay === d ? null : d;\n      mountCalendar();\n    },\n    expdel: (id) => deleteExpense(id),\n    settings: () => settingsSheet(),\n    plaidkeys: () => plaidKeysSheet(),\n    bank: (id) => bankSheet(id),\n    inboxdel: (id) => deleteCharge(id),\n    restore: (id) => restoreFromTrash(id),\n    refund: (id, el) => {\n      const row = el.closest(".swipe");\n      closeSwipe(row);\n      runRight("refund", id);\n    },\n    payreq: (id, el) => {\n      const row = el.closest(".swipe");\n      closeSwipe(row);\n      runRight("pay", id, row.dataset.kind === "inbox");\n    },\n    trashitem: (id) => trashSheet(id),\n    bankconnect: () => connectBank(),\n    bankreconnect: (id) => connectBank(id),\n    bankaddaccts: (id) => connectBank(id, true),\n    bankopen: (id) => {\n      accountsSheet("banks");\n      setTimeout(() => bankSheet(id), 350);\n    },\n    bankfinish: () => finishPending(),\n    expview: (id) => inPlace(() => {\n      state.expView = id;\n      render();\n    }),\n    acctview: (id) => {\n      state.acctView = id;\n      state.edit = false;\n      render();\n    },\n    acct: (id) => {\n      if (!state.edit) accountSheet(id);\n    },\n    accthide: (id) => confirmHide(id),\n    sort: (id) => sortSheet(id),\n    expedit: (id) => {\n      const x = data.expenses.find((e) => e.id === id);\n      if (x) expenseSheet(x.env, x);\n    },\n    qclear: () => {\n      state.archQuery = "";\n      render();\n    },\n    moveedit: (id) => {\n      const v = data.moves.find((e) => e.id === id);\n      if (v) expenseSheet(v.from, null, v);\n    },\n    legend: (id) => {\n      tapChip(id);\n      mountHist();\n    }\n  };\n  function initTaps() {\n    document.addEventListener("click", (e) => {\n      if (Date.now() < suppressUntil) {\n        e.preventDefault();\n        e.stopPropagation();\n        return;\n      }\n      const layer = targetOf(e).closest(".layer");\n      if (layer && (!layer.classList.contains("acts") || targetOf(e).closest(".sheet-head"))) return;\n      const sw2 = targetOf(e).closest(".swipe");\n      if (openSwipe && (!sw2 || sw2 !== openSwipe || !targetOf(e).closest(".swipe-del,.swipe-right"))) {\n        closeSwipe(openSwipe);\n        return;\n      }\n      const el = targetOf(e).closest("[data-act]");\n      if (!el) {\n        if (state.edit) setEdit(false);\n        return;\n      }\n      actions[el.dataset.act] && actions[el.dataset.act](el.dataset.id, el);\n    }, true);\n  }\n  function initTabDrag() {\n    const bar = $("#tabbar");\n    bar.addEventListener("touchstart", (e) => {\n      const t = targetOf(e);\n      if (!t.closest(\'[data-act="tab"]\')) return;\n      let moved = false;\n      const under = (x) => [...bar.querySelectorAll(\'[data-act="tab"]\')].find((b) => {\n        const r = b.getBoundingClientRect();\n        return x >= r.left && x < r.right;\n      });\n      const move = (ev) => {\n        const b = under(ev.touches[0].clientX);\n        if (b && b.dataset.id !== state.tab) {\n          moved = true;\n          actions.tab(b.dataset.id);\n        }\n      };\n      const end = () => {\n        t.removeEventListener("touchmove", move);\n        t.removeEventListener("touchend", end);\n        t.removeEventListener("touchcancel", end);\n        if (moved) suppressTaps(Date.now() + 350);\n      };\n      t.addEventListener("touchmove", move, { passive: true });\n      t.addEventListener("touchend", end);\n      t.addEventListener("touchcancel", end);\n    }, { passive: true });\n  }\n\n  var lockY = 0;\n  var closers = new Set();\n  var lockPage = () => {\n    if (document.querySelectorAll(".layer:not(.closing)").length) return;\n    lockY = scrollY;\n    document.body.style.top = `-${lockY}px`;\n    document.body.classList.add("locked");\n  };\n  var unlockPage = () => {\n    if (document.querySelectorAll(".layer:not(.closing)").length) return;\n    document.body.classList.remove("locked");\n    document.body.style.top = "";\n    scrollTo(0, lockY);\n  };\n  function openSheet(inner, cls = "") {\n    lockPage();\n    const layer = document.createElement("div");\n    layer.className = "layer " + cls;\n    layer.innerHTML = `<div class="backdrop"></div><div class="sheet">${cls ? "" : \'<div class="grabber"></div>\'}${inner}</div>`;\n    document.body.appendChild(layer);\n    const sheet = $(".sheet", layer);\n    requestAnimationFrame(() => requestAnimationFrame(() => layer.classList.add("open")));\n    const vv = window.visualViewport;\n    const fit = () => {\n      if (!vv) return;\n      layer.style.top = vv.offsetTop + "px";\n      layer.style.height = vv.height + "px";\n      layer.classList.toggle("kb", vv.height < innerHeight * 0.8);\n    };\n    if (vv) {\n      vv.addEventListener("resize", fit);\n      vv.addEventListener("scroll", fit);\n    }\n    const hooks = [];\n    const close = () => {\n      closers.delete(close);\n      hooks.splice(0).forEach((f) => f());\n      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();\n      layer.classList.remove("open");\n      layer.classList.add("closing");\n      unlockPage();\n      if (vv) {\n        vv.removeEventListener("resize", fit);\n        vv.removeEventListener("scroll", fit);\n      }\n      setTimeout(() => layer.remove(), 320);\n    };\n    closers.add(close);\n    let guard = null, onRefuse = null;\n    const dismiss = () => {\n      if (guard && !guard()) {\n        if (onRefuse) onRefuse();\n        return;\n      }\n      close();\n    };\n    $(".backdrop", layer).addEventListener("click", dismiss);\n    $(".backdrop", layer).addEventListener("touchmove", (e) => {\n      if (e.cancelable) e.preventDefault();\n    }, { passive: false });\n    let drag2 = null;\n    sheet.addEventListener("touchstart", (e) => {\n      if (cls || e.touches.length > 1) return;\n      drag2 = { x: e.touches[0].clientX, y: e.touches[0].clientY, on: false, dy: 0 };\n    }, { passive: true });\n    sheet.addEventListener("touchmove", (e) => {\n      if (!drag2) return;\n      if (document.body.classList.contains("dragging")) {\n        drag2 = null;\n        return;\n      }\n      const t = e.touches[0], dx = t.clientX - drag2.x, dy = t.clientY - drag2.y;\n      if (!drag2.on) {\n        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;\n        if (Math.abs(dx) > Math.abs(dy) || dy < 0 || sheet.scrollTop > 0) {\n          drag2 = null;\n          return;\n        }\n        drag2.on = true;\n        drag2.y = t.clientY;\n        sheet.style.transition = "none";\n        if (document.activeElement instanceof HTMLElement && sheet.contains(document.activeElement)) document.activeElement.blur();\n      }\n      drag2.dy = Math.max(0, t.clientY - drag2.y);\n      sheet.style.transform = `translateY(${drag2.dy}px)`;\n      if (e.cancelable) e.preventDefault();\n    }, { passive: false });\n    const endDrag = () => {\n      if (!drag2) return;\n      const d = drag2;\n      drag2 = null;\n      if (!d.on) return;\n      sheet.style.transition = "";\n      sheet.style.transform = "";\n      suppressTaps(Date.now() + 300);\n      if (d.dy > 110) dismiss();\n    };\n    sheet.addEventListener("touchend", endDrag);\n    sheet.addEventListener("touchcancel", endDrag);\n    const live = (fn) => {\n      liveSheets.add(fn);\n      hooks.push(() => liveSheets.delete(fn));\n    };\n    return { sheet, close, live, dismiss, onClose: (fn) => {\n      hooks.push(fn);\n    }, guard: (fn, refused) => {\n      guard = fn;\n      onRefuse = refused;\n    } };\n  }\n  function closeAllSheets() {\n    [...closers].forEach((c) => c());\n  }\n  function toast(msg) {\n    document.querySelectorAll(".toast").forEach((t2) => t2.remove());\n    const t = document.createElement("div");\n    t.className = "toast";\n    t.textContent = msg;\n    document.body.appendChild(t);\n    requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add("show")));\n    setTimeout(() => {\n      t.classList.remove("show");\n      setTimeout(() => t.remove(), 300);\n    }, 1600);\n  }\n\n  var acctType = (t) => ({ credit: "Credit card", depository: "Bank account", loan: "Loan", investment: "Investment" })[t] || "Account";\n  var flag = (svg, label) => `<span class="mi" role="img" aria-label="${label}">${svg}</span>`;\n  var flags = (a) => (a.noImport ? flag(I.noImport, "Not importing") : "") + (a.hidden ? flag(I.eyeOff, "Hidden") : "");\n  function bankStatus(it) {\n    if (it.error && needsLogin(it.error.error_code)) return { text: "Needs you to sign in again", bad: true };\n    if (it.error) return { text: needsLogin(it.error.error_code) ? "Needs you to sign in again" : it.error.error_message || "Sync failed", bad: true };\n    return { text: `Synced ${ago(it.lastSync)}`, bad: false };\n  }\n  function groupStatus(g) {\n    const sts = g.map(bankStatus);\n    return sts.find((x) => x.bad) || sts[0];\n  }\n  var groupAccounts = (g) => g.flatMap((it) => Object.entries(it.accounts).map(([id, a]) => ({ it, id, a })));\n  var acctRow = (it, id, a, extra = "") => `<button class="acct${a.hidden ? " hidden-acct" : ""}" data-act="acct" data-id="${esc(it.item_id + ":" + id)}">\n          <span class="acct-ico">${I.card}</span><div class="main"><div class="acct-name">${esc(acctName(a))}</div><div class="meta">${acctType(a.type)}${a.mask ? " ••" + esc(a.mask) : ""}${extra}${flags(a)}</div></div>\n          <span class="disclosure">${I.disc}</span></button>`;\n  function banksHTML() {\n    return bankGroups().map((g) => {\n      const st = groupStatus(g), head = g[0];\n      return `<div class="group bank-card">\n        <button class="conn" data-act="bank" data-id="${head.item_id}"><span class="bank-ico">${I.bank}</span>\n          <div class="main"><div class="name">${esc(head.name)}</div><div class="meta ${st.bad ? "neg" : ""}">${esc(st.text)}</div></div>\n          <span class="disclosure">${I.disc}</span></button>\n        ${groupAccounts(g).map(({ it, id, a }) => acctRow(it, id, a)).join("")}\n      </div>`;\n    }).join("") + `<button class="add-btn" data-act="bankconnect">Connect Another</button>`;\n  }\n  function bankSheet(id) {\n    const g = bankGroupOf(id);\n    if (!g.length) return;\n    const head = g[0], st = groupStatus(g);\n    const broken = g.find((it) => it.error && needsLogin(it.error.error_code));\n    const lost = g.find((it) => it.error && it.error.error_code === "NO_ACCOUNTS");\n    const since = g.map((it) => it.since).filter(Boolean).sort()[0] || "";\n    const [, sm, sd] = since.split("-").map(Number);\n    const waiting = (it, acc) => bank.inbox.filter((x) => x.item_id === it.item_id && x.account_id === acc).length;\n    const acctsHTML = () => groupAccounts(bankGroupOf(id)).map(({ it, id: acc, a }) => acctRow(it, acc, a, waiting(it, acc) ? ` · ${waiting(it, acc)} to sort` : "")).join("") || `<div class="conn"><div class="meta">None yet</div></div>`;\n    const { sheet, close, live } = openSheet(`\n      <div class="sheet-head"><span></span><div class="sheet-title">${esc(head.name)}</div><button class="link bold" id="done">Done</button></div>\n      <div class="group"><div class="conn"><span class="bank-ico">${I.bank}</span><div class="main">\n        <div class="name">${esc(head.name)}</div><div class="meta ${st.bad ? "neg" : ""}">${esc(st.text)}</div>\n        ${sm ? `<div class="meta">Charges from ${MONTHS[sm - 1].slice(0, 3)} ${sd} on</div>` : ""}</div></div></div>\n      <div class="form-title">Accounts</div>\n      <div class="group" id="bankAccts">${acctsHTML()}</div>\n      <button class="add-btn" id="addacc" style="margin-top:12px">Add Accounts</button>\n      ${broken ? `<button class="add-btn" id="reconnect">Reconnect</button>` : ""}\n      <button class="danger-btn" id="unlink" style="margin-top:14px">Disconnect</button>`);\n    $("#done", sheet).onclick = close;\n    live(() => {\n      $("#bankAccts", sheet).innerHTML = acctsHTML();\n    });\n    sheet.addEventListener("click", (e) => {\n      const row = e.target.closest(\'[data-act="acct"]\');\n      if (row) accountSheet(row.dataset.id, true);\n    });\n    if (broken) $("#reconnect", sheet).onclick = () => {\n      close();\n      connectBank(broken.item_id);\n    };\n    $("#addacc", sheet).onclick = () => {\n      close();\n      connectBank((lost || head).item_id, true);\n    };\n    $("#unlink", sheet).onclick = () => {\n      close();\n      setTimeout(() => confirmUnlink(id), 250);\n    };\n  }\n  function confirmUnlink(id) {\n    const g = bankGroupOf(id);\n    if (!g.length) return;\n    const { sheet, close } = openSheet(`\n      <div class="as-group"><div class="as-msg"><b>Disconnect ${esc(g[0].name)}?</b>Charges already sorted stay in your envelopes. Plaid\'s free plan won\'t give this connection slot back.</div>\n      <button class="as-btn danger" id="yes">Disconnect</button></div>\n      <button class="as-btn cancel" id="no">Cancel</button>`, "as");\n    $("#no", sheet).onclick = close;\n    $("#yes", sheet).onclick = async () => {\n      close();\n      const ids = g.map((it) => it.item_id);\n      for (const itemId of ids) {\n        try {\n          await plaid("remove", { itemId });\n        } catch (e) {\n        }\n      }\n      bank.items = bank.items.filter((i) => !ids.includes(i.item_id));\n      bank.inbox = bank.inbox.filter((x) => !ids.includes(x.item_id));\n      save();\n      render();\n      toast("Disconnected");\n    };\n  }\n\n  var kindOf = (a) => a.type === "depository" ? "cash" : a.type === "credit" ? "card" : "other";\n  function allAccounts() {\n    const out = [];\n    for (const it of bank.items) for (const [id, a] of Object.entries(it.accounts)) if (!a.hidden) out.push({ it, id, a, kind: kindOf(a) });\n    const order = bank.acctOrder || [], pos = (x) => {\n      const k = order.indexOf(acctKey(x.it.item_id, x.id));\n      return k < 0 ? order.length : k;\n    };\n    return out.map((x, i) => ({ x, i })).sort((p, q) => pos(p.x) - pos(q.x) || p.i - q.i).map((p) => p.x);\n  }\n  function saveAcctOrder(keys) {\n    bank.acctOrder = keys;\n    save();\n  }\n  var amountOf = (a, kind) => {\n    const b = a.bal;\n    if (!b) return null;\n    return kind === "cash" && b.available != null ? b.available : b.current;\n  };\n  var counted = (a) => a.total !== false;\n  var acctKey = (itemId, id) => `${itemId}:${id}`;\n  var findAcct = (key) => {\n    const [itemId, id] = key.split(":");\n    const it = bankItem(itemId);\n    return it && it.accounts[id] ? { it, id, a: it.accounts[id] } : null;\n  };\n  var acctView = () => state.acctView || "accounts";\n  function accountsHTML() {\n    const v = acctView();\n    return `<div class="seg exp-seg" id="acctSeg">\n        <button data-act="acctview" data-id="accounts" class="${v === "accounts" ? "on" : ""}" aria-label="Accounts">${I.card}</button>\n        <button data-act="acctview" data-id="banks" class="${v === "banks" ? "on" : ""}" aria-label="Banks">${I.bank}${bankTrouble(data) ? `<i class="alert-dot"></i>` : ""}</button></div>\n      ${v === "banks" ? banksBody() : accountsBody()}`;\n  }\n  var STALE = 5 * 60 * 1e3;\n  var acctOpen = false;\n  function accountsSheet(view2) {\n    if (view2) state.acctView = view2;\n    if (acctOpen) {\n      render();\n      return;\n    }\n    state.edit = false;\n    const { sheet, close, live, onClose } = openSheet(`\n      <div class="sheet-head"><span class="head-spin" id="aspin" aria-label="Syncing" ${bankState.syncing ? "" : "hidden"}>${I.spinner}</span>\n        <div class="sheet-title">Accounts</div><button class="link bold" id="done">Done</button></div>\n      <div id="acctBody">${accountsHTML()}</div>`);\n    sheet.classList.add("full");\n    sheet.closest(".layer").classList.add("acts");\n    acctOpen = true;\n    live(() => {\n      $("#acctBody", sheet).innerHTML = accountsHTML();\n      $("#aspin", sheet).hidden = !bankState.syncing;\n    });\n    onClose(() => {\n      acctOpen = false;\n      if (state.edit) {\n        state.edit = false;\n        render();\n      }\n    });\n    $("#done", sheet).onclick = () => {\n      if (state.edit) {\n        state.edit = false;\n        render();\n      } else close();\n    };\n    const last = Math.max(0, ...bank.items.map((it) => it.lastSync || 0));\n    if (bankState.configured && bank.items.length && Date.now() - last > STALE) syncBank(false);\n  }\n  function noBanks() {\n    if (!bankState.configured) return `<div class="empty">${I.bank}<b>No banks connected</b>Add your Plaid keys first.<br>\n        <button class="pill" data-act="plaidkeys">Set Up Plaid</button></div>`;\n    if (!bank.items.length) return pendingBanner() + `<div class="empty">${I.bank}<b>No banks connected</b>\n        <button class="pill" data-act="bankconnect">Connect a Card</button></div>`;\n    return "";\n  }\n  function banksBody() {\n    return noBanks() || pendingBanner() + banksHTML();\n  }\n  function accountsBody() {\n    const none = noBanks();\n    if (none) return none;\n    const list = allAccounts();\n    if (!list.length) return pendingBanner() + `<div class="empty">${I.card}<b>No accounts yet</b>${bank.items.some((it) => Object.keys(it.accounts).length) ? "All hidden" : "They show up after the next sync."}</div>`;\n    const sumOf = (kind) => list.filter((x) => x.kind === kind && counted(x.a)).reduce((t, x) => t + (amountOf(x.a, kind) || 0), 0);\n    const cash = sumOf("cash"), owed = sumOf("card"), net = cash - owed, pct = cardWarnPct(data);\n    const amtWidth = Math.max(4, ...list.map((x) => {\n      const v = amountOf(x.a, x.kind);\n      return v == null ? 1 : fmt(v).length;\n    }));\n    const row = ({ it, id, a, kind }) => {\n      const v = amountOf(a, kind), out = !counted(a), lim = a.bal && a.bal.limit;\n      const tone2 = kind === "card" ? cardTone(a, pct) : "", t = tone2 === "green" ? "" : tone2, used = kind === "card" ? cardUsed(a) : null;\n      const rest = [kind === "card" && lim ? `${fmt(lim, true)} limit` : "", out ? "Not in totals" : ""].filter(Boolean).map((x) => " · " + x).join("");\n      const meta = `<span class="bn">${esc(it.name)}</span>${rest ? `<span class="rest">${rest}</span>` : ""}`;\n      const key = esc(acctKey(it.item_id, id));\n      return `<div class="row acct-row${out ? " out" : ""}" data-act="acct" data-id="${key}">\n          <button class="del" data-act="accthide" data-id="${key}" aria-label="Hide ${esc(acctName(a))}"><span></span></button>\n          <div class="main">\n            <div class="name">${esc(acctName(a))}${a.mask ? `<span class="mask"> ••${esc(a.mask)}</span>` : ""}</div>\n            ${used != null ? `<div class="meter card-meter"><i class="${t || "grey"}" style="width:${Math.min(100, used * 100)}%"></i></div>` : ""}\n            <div class="meta acct-meta">${meta}</div>\n          </div>\n          <div class="amt ${out ? "" : t}">${v == null ? "—" : fmt(v)}${kind === "card" ? "<small>owed</small>" : ""}</div>\n          <div class="grip">${I.grip}</div>\n        </div>`;\n    };\n    const group = (kind, name) => {\n      const rows = list.filter((x) => x.kind === kind);\n      if (!rows.length) return "";\n      return `<div class="section-title">${name}</div><div class="list acct-list" style="--amt:${amtWidth}ch;margin-top:0">${rows.map(row).join("")}</div>`;\n    };\n    return pendingBanner() + `\n      <section class="hero">\n        <div class="hero-label">After Cards</div>\n        <div class="hero-amt ${net < 0 ? "neg" : ""}">${fmt(net)}</div>\n        <div class="hero-lines"><div><span>Cash</span><b>${fmt(cash)}</b></div><div><span>Owed</span><b>${fmt(owed)}</b></div></div>\n      </section>\n      ${group("cash", "Cash")}${group("card", "Credit Cards")}${group("other", "Other")}`;\n  }\n  function confirmHide(key) {\n    const f = findAcct(key);\n    if (!f) return;\n    const { sheet, close } = openSheet(`\n      <div class="as-group"><div class="as-msg"><b>Hide “${esc(acctName(f.a))}”?</b>It leaves this list and its totals. Its page in Banks can show it again.</div>\n      <button class="as-btn danger" id="yes">Hide Account</button></div>\n      <button class="as-btn cancel" id="no">Cancel</button>`, "as");\n    $("#no", sheet).onclick = close;\n    $("#yes", sheet).onclick = () => {\n      f.a.hidden = true;\n      if (!allAccounts().length) state.edit = false;\n      save();\n      close();\n      render();\n    };\n  }\n  function accountSheet(key, fromBank) {\n    const f = findAcct(key);\n    if (!f) return;\n    const { it, a } = f;\n    const kind = kindOf(a);\n    const b = a.bal || { current: null, available: null, limit: null };\n    const used = cardUsed(a), tone2 = kind === "card" ? cardTone(a, cardWarnPct(data)) : "", t = tone2 === "green" ? "" : tone2;\n    const line = (label, v) => v == null ? "" : `<div class="conn"><div class="main">${label}</div><div class="val">${v}</div></div>`;\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><span></span><div class="sheet-title" id="atitle">${esc(acctName(a))}</div><button class="link bold" id="done">Done</button></div>\n      <div class="amount ${t}" style="font-size:44px">${amountOf(a, kind) == null ? "—" : fmt(amountOf(a, kind), false, true)}</div>\n      <div class="after">${kind === "card" ? "Owed · " : ""}${esc(it.name)}${a.mask ? " ••" + esc(a.mask) : ""}</div>\n      <div class="form"><label><span>Nickname</span><input id="nick" value="${esc(a.nick || "")}" placeholder="${esc(a.name)}" maxlength="40" autocomplete="off" enterkeyhint="done"></label></div>\n      <div class="group acct-facts">\n        ${kind === "card" ? line("Owed", b.current == null ? null : fmt(b.current, false, true)) + line("Available", b.available == null ? null : fmt(b.available, false, true)) + line("Limit", b.limit == null ? null : fmt(b.limit, false, true)) + line("Used", used == null ? null : `${Math.round(used * 100)}%`) : line("Balance", b.current == null ? null : fmt(b.current, false, true)) + line("Available", b.available == null ? null : fmt(b.available, false, true))}\n        ${line("Updated", !it.lastSync && a.noImport ? null : esc(it.lastSync ? `Synced ${ago(it.lastSync)}` : "Not synced yet"))}\n      </div>\n      <label class="toggle roomy" style="margin-top:22px"><span>Import Charges</span><input type="checkbox" id="imp" ${a.noImport ? "" : "checked"}><i></i></label>\n      <label class="toggle roomy"><span>Show on Accounts</span><input type="checkbox" id="show" ${a.hidden ? "" : "checked"}><i></i></label>\n      ${kind === "other" ? "" : `<label class="toggle roomy"><span>Count in Totals</span><input type="checkbox" id="tot" ${counted(a) ? "checked" : ""}><i></i></label>`}\n      ${fromBank ? "" : `<div class="group" style="margin-top:22px"><button class="set-row" id="bank"><span>${esc(it.name)}</span><span class="val">Bank</span>${I.disc}</button></div>`}`);\n    $("#done", sheet).onclick = close;\n    const nick = $("#nick", sheet);\n    nick.addEventListener("input", () => {\n      const v = nick.value.trim();\n      if (v) a.nick = v;\n      else delete a.nick;\n      $("#atitle", sheet).textContent = acctName(a);\n      save();\n      render();\n    });\n    nick.addEventListener("keydown", (e) => {\n      if (e.key === "Enter") nick.blur();\n    });\n    $("#imp", sheet).onchange = (e) => {\n      if (e.target.checked) {\n        delete a.noImport;\n        delete it.disabled;\n      } else a.noImport = true;\n      save();\n      render();\n      syncBank(false);\n    };\n    const tot = $("#tot", sheet);\n    if (tot) tot.onchange = () => {\n      if (tot.checked) delete a.total;\n      else a.total = false;\n      save();\n      render();\n    };\n    $("#show", sheet).onchange = (e) => {\n      if (e.target.checked) delete a.hidden;\n      else a.hidden = true;\n      save();\n      render();\n    };\n    if (!fromBank) $("#bank", sheet).onclick = () => bankSheet(it.item_id);\n  }\n\n  var bank = data.bank;\n  var TRASH_DAYS = 30;\n  {\n    const keep = data.trash.filter((t) => (t.trashedAt || 0) > Date.now() - TRASH_DAYS * 864e5);\n    if (keep.length !== data.trash.length || trashMoved) {\n      data.trash = keep;\n      save();\n    }\n  }\n  var trashEntry = (id) => data.trash.find((t) => t.item.id === id);\n  var trashedFrom = (plaidId) => data.trash.find((t) => t.type === "charge" ? t.item.id === plaidId : t.item.plaidId === plaidId);\n  var bankState = { configured: false, syncing: false, ready: false, pending: null };\n  var merchantKey = (s) => String(s || "").toLowerCase().replace(/\\s+/g, " ").trim();\n  var monthStart = () => {\n    const { y, m } = nowYM();\n    return `${y}-${pad(m + 1)}-01`;\n  };\n  var dateTs = (s) => {\n    const [Y, M, D] = s.split("-").map(Number);\n    return new Date(Y, M - 1, D, 12).getTime();\n  };\n  var bankItem = (id) => bank.items.find((i) => i.item_id === id);\n  var imports = (it) => {\n    const a = Object.values(it.accounts);\n    return a.length ? a.some((x) => !x.noImport) : !it.disabled;\n  };\n  var sameBank = (a, b) => a.institution_id && b.institution_id ? a.institution_id === b.institution_id : a.name === b.name;\n  function bankGroups() {\n    const groups = [];\n    for (const it of bank.items) {\n      const g = groups.find((g2) => sameBank(g2[0], it));\n      if (g) g.push(it);\n      else groups.push([it]);\n    }\n    return groups;\n  }\n  var bankGroupOf = (id) => bankGroups().find((g) => g.some((it) => it.item_id === id)) || [];\n  var plaidMsg = (e) => e && e.error_message || "Something went wrong talking to Plaid.";\n  var ago = (ts) => {\n    if (!ts) return "never";\n    const s = Math.round((Date.now() - ts) / 1e3);\n    return s < 60 ? "just now" : s < 3600 ? `${Math.round(s / 60)} min ago` : s < 86400 ? `${Math.round(s / 3600)} hr ago` : `${Math.round(s / 86400)} d ago`;\n  };\n  var acctName = (a) => a.nick || a.name;\n  var acctLabel = (it, id) => {\n    const a = it && it.accounts[id];\n    return a ? `${acctName(a)}${a.mask ? " ••" + a.mask : ""}` : "";\n  };\n  var isCardPayment = (it, t) => {\n    const a = it.accounts[t.account_id];\n    return a && a.type === "credit" && t.cents < 0 && /^(LOAN_PAYMENTS|TRANSFER_IN)\\//.test(t.pfc || "");\n  };\n  function mergeSync(it, res) {\n    const n = { inbox: 0, auto: 0, trashed: 0, removed: 0, skipped: 0 };\n    if (res.complete) replaceAccounts(it, res.accounts);\n    updateAccounts(it, res.accounts);\n    if (res.balancesOnly) {\n      it.error = null;\n      return n;\n    }\n    const upsert = (t, modified) => {\n      if (t.logo && /^https:\\/\\//.test(t.logo)) bank.logos[merchantKey(t.merchant)] = t.logo;\n      if (t.date < it.since) {\n        n.skipped++;\n        return;\n      }\n      if (isCardPayment(it, t)) {\n        n.skipped++;\n        return;\n      }\n      if (t.pending_id) {\n        const ex2 = data.expenses.find((x) => x.plaidId === t.pending_id);\n        if (ex2) {\n          if (ex2.cents === ex2.plaidCents) ex2.cents = t.cents;\n          ex2.plaidId = t.id;\n          ex2.plaidCents = t.cents;\n          if (t.pending) ex2.pending = true;\n          else delete ex2.pending;\n          return;\n        }\n        const k2 = bank.inbox.findIndex((x) => x.id === t.pending_id);\n        if (k2 >= 0) bank.inbox.splice(k2, 1);\n        if (bank.ignored.includes(t.pending_id)) {\n          bank.ignored.push(t.id);\n          const tr = trashedFrom(t.pending_id);\n          if (tr && tr.type === "charge") Object.assign(tr.item, { id: t.id, cents: t.cents, date: t.date, pending: t.pending });\n          else if (tr) {\n            tr.item.plaidId = t.id;\n            delete tr.item.pending;\n          }\n          return;\n        }\n      }\n      if (bank.ignored.includes(t.id)) {\n        const tr = trashedFrom(t.id);\n        if (tr && tr.type === "charge") Object.assign(tr.item, { merchant: t.merchant, cents: t.cents, date: t.date, pending: t.pending });\n        return;\n      }\n      const ex = data.expenses.find((x) => x.plaidId === t.id);\n      if (ex) {\n        if (modified && ex.cents === ex.plaidCents) ex.cents = t.cents;\n        ex.plaidCents = t.cents;\n        if (t.pending) ex.pending = true;\n        else delete ex.pending;\n        return;\n      }\n      const row = { id: t.id, item_id: it.item_id, account_id: t.account_id, merchant: t.merchant, cents: t.cents, date: t.date, pending: t.pending };\n      const k = bank.inbox.findIndex((x) => x.id === t.id);\n      if (k >= 0) {\n        bank.inbox[k] = row;\n        return;\n      }\n      const acct = it.accounts[t.account_id];\n      if (acct && acct.noImport) {\n        n.skipped++;\n        return;\n      }\n      const ruled = bank.rules[merchantKey(t.merchant)], env = ruled && envById(ruled);\n      if (ruled === "trash") {\n        bank.ignored.push(t.id);\n        data.trash.push({ type: "charge", item: row, trashedAt: Date.now() });\n        n.trashed++;\n      } else if (env && !env.deleted) {\n        addFromBank(row, env.id);\n        n.auto++;\n      } else {\n        bank.inbox.push(row);\n        n.inbox++;\n      }\n    };\n    (res.added || []).forEach((t) => upsert(t, false));\n    (res.modified || []).forEach((t) => upsert(t, true));\n    for (const id of res.removed || []) {\n      const k = bank.inbox.findIndex((x) => x.id === id);\n      if (k >= 0) bank.inbox.splice(k, 1);\n      data.trash = data.trash.filter((x) => x !== trashedFrom(id));\n      const before = data.expenses.length;\n      data.expenses = data.expenses.filter((x) => x.plaidId !== id);\n      n.removed += before - data.expenses.length;\n    }\n    if (res.next_cursor) it.cursor = res.next_cursor;\n    it.lastSync = Date.now();\n    it.error = null;\n    return n;\n  }\n  function replaceAccounts(it, list) {\n    if (!list || !list.length) return;\n    const listed = new Set(list.map((a) => a.account_id));\n    const same = (x, y) => x.type === y.type && (x.mask && y.mask ? x.mask === y.mask : !x.mask && !y.mask && x.name === y.name);\n    const gone = Object.keys(it.accounts).filter((id) => !listed.has(id));\n    for (const oldId of gone) {\n      const old = it.accounts[oldId], twins = list.filter((a) => same(a, old));\n      if (twins.length !== 1 || gone.some((id) => id !== oldId && it.accounts[id] && same(it.accounts[id], twins[0]))) continue;\n      const newId = twins[0].account_id, cur = it.accounts[newId] ||\n      {};\n      const kept = (\n        { ...old, ...cur }\n      );\n      for (\n        const k of\n        ["nick", "total", "hidden", "noImport"]\n      ) {\n        if (k in old) kept[k] = old[k];\n        else delete kept[k];\n      }\n      it.accounts[newId] = kept;\n      delete it.accounts[oldId];\n      for (const r of bank.inbox) if (r.item_id === it.item_id && r.account_id === oldId) r.account_id = newId;\n      for (const t of data.trash) if (t.type === "charge" && t.item.item_id === it.item_id && t.item.account_id === oldId) t.item.account_id = newId;\n      if (bank.acctOrder) {\n        const ok = `${it.item_id}:${oldId}`, nk = `${it.item_id}:${newId}`;\n        bank.acctOrder = bank.acctOrder.filter((k) => k !== nk).map((k) => k === ok ? nk : k);\n      }\n    }\n  }\n  function updateAccounts(it, list) {\n    const off = it.disabled || Object.keys(it.accounts).length > 0 && !imports(it);\n    for (const a of list || []) {\n      const old = it.accounts[a.account_id] ||\n      {};\n      it.accounts[a.account_id] = {\n        name: a.name,\n        mask: a.mask,\n        type: a.type,\n        ...a.bal ? { bal: a.bal } : old.bal ? { bal: old.bal } : {},\n        ...old.total === false ? { total: false } : {},\n        ...old.nick ? { nick: old.nick } : {},\n        ...old.hidden ? { hidden: true } : {},\n        ...old.noImport || !it.accounts[a.account_id] && off ? { noImport: true } : {}\n      };\n    }\n  }\n  function addFromBank(row, envId) {\n    data.expenses.push({\n      id: uid(),\n      env: envId,\n      cents: row.cents,\n      title: row.merchant,\n      note: "",\n      ts: dateTs(row.date),\n      plaidId: row.id,\n      plaidCents: row.cents,\n      ...row.pending ? { pending: true } : {}\n    });\n  }\n  async function syncBank(manual) {\n    if (!bankState.configured || bankState.syncing) return;\n    const items = bank.items.filter((i) => !i.error || !needsLogin(i.error.error_code) || manual);\n    if (!items.length) {\n      if (manual) toast("Nothing to sync");\n      return;\n    }\n    bankState.syncing = true;\n    render();\n    try {\n      const results = await plaid("sync", { items: items.map((i) => ({\n        item_id: i.item_id,\n        ...!imports(i) ? { balancesOnly: true } : { cursor: i.cursor },\n        ...i.institution_id ? {} : { needInstitution: true }\n      })) });\n      const total = { inbox: 0, auto: 0, trashed: 0, removed: 0 };\n      let notReady = false;\n      const failed = [];\n      for (const r of results) {\n        const it = bankItem(r.item_id);\n        if (!it) continue;\n        if (r.institution_id) it.institution_id = r.institution_id;\n        if (r.error) {\n          it.error = r.error;\n          if (!failed.includes(it.name)) failed.push(it.name);\n          continue;\n        }\n        const c = mergeSync(it, r);\n        total.inbox += c.inbox;\n        total.auto += c.auto;\n        total.trashed += c.trashed;\n        total.removed += c.removed;\n        if (!r.balancesOnly && !r.next_cursor && !(r.added || []).length) notReady = true;\n      }\n      save();\n      const parts = [];\n      if (total.inbox) parts.push(`${total.inbox} new to sort`);\n      if (total.auto) parts.push(`${total.auto} sorted automatically`);\n      if (total.trashed) parts.push(`${total.trashed} sent to Trash`);\n      if (total.removed) parts.push(`${total.removed} cancelled charge${total.removed > 1 ? "s" : ""} removed`);\n      if (failed.length && manual) parts.push(`${failed.length > 1 ? `${failed.length} banks` : failed[0]} couldn\'t sync`);\n      if (parts.length) toast(parts.join(" · "));\n      else if (manual) toast(notReady ? "Plaid is still fetching — try again in a minute" : "Up to date");\n    } catch (e) {\n      if (manual) toast(plaidMsg(e));\n    } finally {\n      bankState.syncing = false;\n      render();\n    }\n  }\n  async function connectBank(itemId, addAccounts) {\n    toast(itemId ? "Opening sign-in…" : "Opening Plaid…");\n    try {\n      const r = await plaid("connect", { itemId, addAccounts: !!addAccounts });\n      afterConnect(r, itemId, !!addAccounts);\n    } catch (e) {\n      toast(plaidMsg(e));\n    }\n  }\n  function afterConnect(r, itemId, addAccounts) {\n    if (r.pending) {\n      bankState.pending = { ...r, addAccounts };\n      render();\n      return;\n    }\n    bankState.pending = null;\n    if (r.cancelled) {\n      toast("Connection cancelled");\n      render();\n      return;\n    }\n    if (r.updated) {\n      const it = bankItem(itemId);\n      if (it) it.error = null;\n      save();\n      toast(addAccounts ? "Accounts updated" : "Reconnected");\n      syncBank();\n      return;\n    }\n    if (r.item_id) {\n      const dup = !bankItem(r.item_id) && alreadyConnected(r);\n      if (dup) {\n        plaid("remove", { itemId: r.item_id }).catch(() => {\n        });\n        accountsSheet("banks");\n        alreadyConnectedSheet(dup);\n        return;\n      }\n      if (!bankItem(r.item_id)) {\n        const accounts = {};\n        for (const a of r.accounts || []) accounts[a.account_id] = { name: a.name, mask: a.mask, type: a.type };\n        bank.items.push({\n          item_id: r.item_id,\n          name: r.name,\n          ...r.institution_id ? { institution_id: r.institution_id } : {},\n          since: monthStart(),\n          cursor: "",\n          accounts,\n          lastSync: 0,\n          error: null\n        });\n      }\n      save();\n      const it = bankItem(r.item_id), other = it && bank.items.find((x) => x !== it && sameBank(x, it));\n      if (other) {\n        if (!imports(other)) setImport(it, false);\n        save();\n        toast(`Added to ${other.name}`);\n        accountsSheet("accounts");\n        setTimeout(() => syncBank(true), 1500);\n        return;\n      }\n      askImport(r.item_id);\n    }\n  }\n  function setImport(it, on) {\n    for (const a of Object.values(it.accounts)) {\n      if (on) delete a.noImport;\n      else a.noImport = true;\n    }\n    if (on || Object.keys(it.accounts).length) delete it.disabled;\n    else it.disabled = true;\n  }\n  function alreadyConnected(r) {\n    const same = (x, y) => x.type === y.type && (x.mask && y.mask ? x.mask === y.mask : x.name === y.name);\n    return bank.items.find((it) => (it.institution_id && r.institution_id ? it.institution_id === r.institution_id : it.name === r.name) && (r.accounts || []).some((a) => Object.values(it.accounts).some((b) => same(a, b)))) || null;\n  }\n  function alreadyConnectedSheet(it) {\n    const { sheet, close } = openSheet(`\n      <div class="as-group"><div class="as-msg"><b>${esc(it.name)} is already connected</b>Connecting it again would bring in every charge twice.</div>\n      <button class="as-btn" id="add">Add Accounts to ${esc(it.name)}</button></div>\n      <button class="as-btn cancel" id="no">Cancel</button>`, "as");\n    $("#no", sheet).onclick = close;\n    $("#add", sheet).onclick = () => {\n      close();\n      connectBank(it.item_id, true);\n    };\n  }\n  function askImport(itemId) {\n    const it = bankItem(itemId);\n    if (!it) return;\n    const { sheet, close, guard } = openSheet(`\n      <div class="as-group"><div class="as-msg"><b>Import charges from ${esc(it.name)}?</b>New charges go to your Inbox to sort into envelopes.</div>\n      <button class="as-btn" id="imp">Import Charges</button>\n      <button class="as-btn" id="bal">Only Show Balances</button></div>`, "as");\n    guard(() => false);\n    const go = (importing) => {\n      setImport(it, importing);\n      save();\n      close();\n      if (importing) {\n        closeAllSheets();\n        state.tab = "arch";\n        state.expView = "inbox";\n        state.edit = false;\n        scrollTo(0, 0);\n        render();\n      } else accountsSheet("accounts");\n      setTimeout(() => syncBank(true), 1500);\n    };\n    $("#imp", sheet).onclick = () => go(true);\n    $("#bal", sheet).onclick = () => go(false);\n  }\n  async function finishPending() {\n    const p = bankState.pending;\n    if (!p) return;\n    try {\n      afterConnect(await plaid("finish", { linkToken: p.linkToken, itemId: p.itemId }), p.itemId, !!p.addAccounts);\n    } catch (e) {\n      toast(plaidMsg(e));\n    }\n  }\n  async function initBank() {\n    try {\n      const s = await plaid("status", {});\n      bankState.configured = s.configured;\n      for (const it of bank.items) if (!s.items.includes(it.item_id)) it.error = { error_code: "NO_TOKEN", error_message: "Reconnect on this phone." };\n    } catch (e) {\n    }\n    bankState.ready = true;\n    render();\n    syncBank(false);\n  }\n\n  var rowsFor = (list) => {\n    const { y, m } = nowYM();\n    return list.map((e) => {\n      const budget = budgetFor(e, y, m), spent = sum(expensesFor(e.id, y, m));\n      return { e, budget, spent, left: budget - spent };\n    });\n  };\n  var progress = (have, goal) => `<div class="meter${have < 0 ? " over" : ""}"><i style="width:${Math.max(0, Math.min(1, goal > 0 ? have / goal : 0)) * 100}%"></i></div>`;\n  var rowStart = (e, i) => `\n        <div class="row env" data-act="env" data-id="${e.id}" style="animation-delay:-${i % 3 * 0.08}s">\n          <button class="del" data-act="del" data-id="${e.id}" aria-label="Delete ${esc(e.name)}"><span></span></button>\n          <div class="main">\n            <div class="name">${dot(e)}${esc(e.name)}</div>`;\n  var rowEnd = `\n          <div class="grip">${I.grip}</div>\n        </div>`;\n  function envHTML() {\n    const { y, m } = nowYM();\n    const rows = rowsFor(everyday()), saves = rowsFor(savings());\n    const nav = title("Envelopes", `<button class="link bold" data-act="edit" id="editBtn" ${state.edit ? "" : \'style="visibility:hidden"\'}>Done</button>`);\n    if (!rows.length && !saves.length) return nav + `<div class="empty">${I.env}<b>No envelopes yet</b>Create one for each thing you budget for, like groceries or rent.<br><button class="pill" data-act="add">Create Envelope</button></div>`;\n    const sp = barsSpent(), card = state.envCard || 0;\n    const tb = rows.reduce((a, r) => a + r.budget, 0), ts = rows.reduce((a, r) => a + r.spent, 0), tl = tb - ts;\n    const amtWidth = Math.max(0, ...rows.map((r) => fmt(sp ? r.spent : r.left).length));\n    const envList = !rows.length ? `<div class="empty"><b>No envelopes yet</b><button class="pill" data-act="add">Create Envelope</button></div>` : `\n      <div class="list" id="envList" style="--amt:${amtWidth}ch">${rows.map(({ e, budget, spent, left }, i) => `${rowStart(e, i)}\n            ${meter(spent, budget, tone(left, budget, y, m, paced(e)))}\n            <div class="meta">${sp ? `${fmt(Math.abs(left))} ${left < 0 ? "over" : "left"} of ${fmt(budget)}` : `${fmt(spent)} spent of ${fmt(budget)}`}</div>\n          </div>\n          <div class="amt ${tone(left, budget, y, m, paced(e))}">${sp ? fmt(spent) : fmt(left)}<small>${sp ? "spent" : left < 0 ? "over" : "left"}</small></div>${rowEnd}`).join("")}\n      </div>\n      <button class="add-btn" data-act="add">New Envelope</button>`;\n    const saved = saves.reduce((a, r) => a + r.left, 0), monthly2 = saves.reduce((a, r) => a + r.e.budget, 0);\n    const goals = saves.filter((r) => r.e.goal), goalSum = goals.reduce((a, r) => a + r.e.goal, 0);\n    const goalHave = goals.reduce((a, r) => a + Math.min(r.e.goal, Math.max(0, r.left)), 0);\n    const saveWidth = Math.max(0, ...saves.map((r) => fmt(r.left).length));\n    const saveList = !saves.length ? `<div class="empty">${I.env}<b>No savings yet</b><button class="pill" data-act="add" data-id="save">Create Saving Envelope</button></div>` : `\n      <div class="list" id="saveList" style="--amt:${saveWidth}ch">${saves.map(({ e, left }, i) => `${rowStart(e, i)}\n            ${e.goal ? progress(left, e.goal) : `<div class="meter" style="visibility:hidden"></div>`}\n            <div class="meta">${e.goal ? `${fmt(left)} of ${fmt(e.goal)}` : `${fmt(e.budget)} a month`}</div>\n          </div>\n          <div class="amt ${left < 0 ? "red" : ""}">${fmt(left)}<small>${left < 0 ? "short" : "saved"}</small></div>${rowEnd}`).join("")}\n      </div>\n      <button class="add-btn" data-act="add" data-id="save">New Saving Envelope</button>`;\n    return nav + cardsHTML("env", "envCard", "ecard", [`<section class="hero">\n        <div class="hero-label">${sp ? "Spent" : "Left to spend"}</div>\n        <div class="hero-amt ${tl < 0 ? "neg" : ""}">${fmt(sp ? ts : tl)}</div>\n        <div class="hero-sub">of ${fmt(tb)} · ${MONTHS[m]}</div>\n        ${meter(ts, tb, totalTone(rows))}\n      </section>`, `<section class="hero">\n        <div class="hero-label">Savings</div>\n        <div class="hero-amt ${saved < 0 ? "neg" : ""}">${fmt(saved)}</div>\n        <div class="hero-sub">${fmt(monthly2)} a month${goalSum ? ` · ${fmt(goalSum)} in targets` : ""}</div>\n        ${goalSum ? progress(goalHave, goalSum) : ""}\n      </section>`], ["Envelopes", "Savings"]) + `\n      <div class="env-page" ${card === 0 ? "" : "hidden"}>${envList}</div>\n      <div class="env-page" ${card === 1 ? "" : "hidden"}>${saveList}</div>\n`;\n  }\n  function mountEnv() {\n    mountCards("env", "envCard", (i) => document.querySelectorAll(".env-page").forEach((p, k) => {\n      p.hidden = k !== i;\n    }));\n  }\n\n  function savedCard(y, m) {\n    const s = savedThrough(y, m);\n    const since = s.first ? `${MONTHS[s.first.m].slice(0, 3)} ${s.first.y}` : "";\n    return `<section class="hero">\n        <div class="hero-label">Saved</div>\n        <div class="hero-amt ${s.cents < 0 ? "neg" : ""}">${fmt(s.cents)}</div>\n        <div class="hero-sub">${s.months ? `${s.months} month${s.months === 1 ? "" : "s"} since ${esc(since)}` : "No finished months yet"}</div>\n      </section>`;\n  }\n  function histHTML() {\n    const { y, m } = state.hist;\n    const n = nowYM(), atNow = y === n.y && m === n.m;\n    const rows = envelopesForMonth(y, m).map((e) => {\n      const budget = budgetFor(e, y, m), spent = sum(expensesFor(e.id, y, m));\n      return { e, budget, spent, left: budget - spent };\n    });\n    const daily = rows.filter((r) => !isSaving(r.e));\n    const tb = daily.reduce((a, r) => a + r.budget, 0), ts = daily.reduce((a, r) => a + r.spent, 0);\n    const month = `<div class="month">\n        <button class="chev" data-act="prev" aria-label="Previous month">${I.left}</button>\n        <div>${MONTHS[m]} ${y}</div>\n        <button class="chev" data-act="next" aria-label="Next month" ${atNow ? "disabled" : ""}>${I.right}</button>\n      </div>`;\n    const seg = `<div class="seg hist-seg">\n          <button data-act="hview" data-id="burn" class="${state.histView === "burn" ? "on" : ""}" aria-label="Line">${I.hLine}</button>\n          <button data-act="hview" data-id="cal" class="${state.histView === "cal" ? "on" : ""}" aria-label="Calendar">${I.hCal}</button>\n          <button data-act="hview" data-id="area" class="${state.histView === "area" ? "on" : ""}" aria-label="Breakdown">${I.hArea}</button>\n        </div>`;\n    return `${title("History")}${month}\n      ${rows.length ? `\n      ${cardsHTML("hist", "histCard", "hcard", [`<section class="hero">\n        <div class="hero-label">Spent</div>\n        <div class="hero-amt">${fmt(ts)}</div>\n        <div class="hero-sub">of ${fmt(tb)} · ${fmt(Math.abs(tb - ts))} ${tb - ts < 0 ? "over" : "left"}</div>\n        ${meter(ts, tb, totalTone(daily, y, m))}\n      </section>`, savedCard(y, m)], ["Spent", "Saved"])}\n      ${seg}\n      <div class="card" style="margin-top:10px">\n        <div id="chart"></div>\n        ${state.histView !== "burn" ? "" : `<div class="legend" style="--line:var(--label)"><span><i></i>Left overall</span><span><i class="ideal"></i>Even pace</span></div>`}\n        <div class="readout" id="readout"></div>\n        <div class="chips" id="chips"></div>\n      </div>\n      <div id="daylist"></div>` : `<div class="empty"><b>Nothing here</b>No envelopes or expenses in ${MONTHS[m]} ${y}.</div>`}`;\n  }\n\n  var gearBtn = () => `<button class="icon" data-act="settings" aria-label="Settings">${I.gear}${bankTrouble(data) ? `<em class="badge dot" aria-label="A bank needs attention"></em>` : ""}</button>`;\n  var title = (name, extra = "") => `<div class="title-row"><h1 class="large">${name}</h1><span class="title-acts">${extra}${gearBtn()}</span></div>`;\n  var state = { tab: "env", edit: false, hist: nowYM(), histView: "burn", calDay: null, areaSel: null, only: null, extra: null, expView: null, archQuery: "" };\n  var view = $("#view");\n  var liveSheets = new Set();\n  function render() {\n    ensureSnapshot();\n    const pc = payCfg();\n    document.documentElement.style.setProperty("--pay", pc ? pc.svc.color : "var(--blue)");\n    liveSheets.forEach((f) => f());\n    document.body.classList.toggle("edit", state.edit);\n    if (state.tab === "env") {\n      view.innerHTML = envHTML();\n      mountEnv();\n    } else if (state.tab === "arch") view.innerHTML = expensesHTML();\n    else {\n      const y = scrollY, held = view.style.minHeight;\n      view.style.minHeight = `${Math.max(view.offsetHeight, y + innerHeight)}px`;\n      view.innerHTML = histHTML();\n      mountCards("hist", "histCard");\n      mountHist();\n      view.style.minHeight = held;\n      if (scrollY !== y) scrollTo(0, y);\n    }\n    renderTabbar();\n  }\n  function renderTabbar() {\n    const n = bank.inbox.length;\n    $("#tabbar").innerHTML = `<button data-act="tab" data-id="env" class="${state.tab === "env" ? "on" : ""}">${I.env}<span>Envelopes</span></button><button data-act="tab" data-id="hist" class="${state.tab === "hist" ? "on" : ""}">${I.chart}<span>History</span></button><button data-act="tab" data-id="arch" class="${state.tab === "arch" ? "on" : ""}"><span class="ico">${I.list}${n ? `<em class="badge">${n > 99 ? "99+" : n}</em>` : ""}</span><span>Ledger</span></button>`;\n  }\n  var barsSpent = () => showsSpent(data);\n  function meter(spent, budget, t) {\n    const pct = barFrac(spent, budget, barsSpent()) * 100;\n    return `<div class="meter${!barsSpent() && spent > budget ? " over" : ""}"><i class="${t}" style="width:${pct}%"></i></div>`;\n  }\n\n  var drag = null;\n  var ROWS = "#envList .env, #saveList .env, .acct-list .acct-row";\n  var scrolled = () => drag.sc ? drag.sc.scrollTop : scrollY;\n  function initDrag() {\n    document.addEventListener("touchstart", (e) => {\n      if (e.touches.length > 1) {\n        cancelPress();\n        return;\n      }\n      const row = targetOf(e).closest(ROWS);\n      if (!row || targetOf(e).closest(".del")) return;\n      const t = e.touches[0];\n      drag = { row, sc: row.closest(".sheet"), sx: t.clientX, sy: t.clientY, cy: t.clientY, scroll0: 0, active: false, timer: 0 };\n      drag.scroll0 = scrolled();\n      if (state.edit && targetOf(e).closest(".grip")) startDrag();\n      else drag.timer = setTimeout(() => {\n        if (!state.edit) setEdit(true);\n        startDrag();\n      }, 420);\n    }, { passive: true });\n    document.addEventListener("touchmove", (e) => {\n      if (!drag) return;\n      const t = e.touches[0];\n      if (!drag.active) {\n        if (Math.hypot(t.clientX - drag.sx, t.clientY - drag.sy) > 10) cancelPress();\n        return;\n      }\n      e.preventDefault();\n      drag.cy = t.clientY;\n      updateDrag();\n    }, { passive: false });\n    document.addEventListener("touchend", endPress);\n    document.addEventListener("touchcancel", endPress);\n  }\n  function cancelPress() {\n    if (drag && !drag.active) {\n      clearTimeout(drag.timer);\n      drag = null;\n    }\n  }\n  function startDrag() {\n    const rows = (\n      [...drag.row.parentElement.children].filter((r) => r.matches(ROWS))\n    );\n    drag.rows = rows;\n    drag.index = drag.target = rows.indexOf(drag.row);\n    drag.mids = rows.map((r) => {\n      const b = r.getBoundingClientRect();\n      return b.top + scrolled() + b.height / 2;\n    });\n    drag.pitch = rows.length > 1 ? drag.mids[1] - drag.mids[0] : drag.row.offsetHeight;\n    drag.active = true;\n    document.body.classList.add("dragging");\n    drag.row.classList.add("lifted");\n    drag.row.style.transform = "scale(1.03)";\n    suppressTaps(Infinity);\n    autoScroll();\n  }\n  function updateDrag() {\n    const dy = drag.cy + scrolled() - (drag.sy + drag.scroll0);\n    drag.row.style.transform = `translateY(${dy}px) scale(1.03)`;\n    const c = drag.mids[drag.index] + dy;\n    let t = 0;\n    const half = drag.pitch / 2;\n    drag.mids.forEach((mid, j) => {\n      if (j < drag.index ? c > mid + half : j > drag.index && c > mid - half) t++;\n    });\n    drag.target = t;\n    drag.rows.forEach((r, j) => {\n      if (j === drag.index) return;\n      let shift = 0;\n      if (drag.index < t && j > drag.index && j <= t) shift = -drag.pitch;\n      if (t < drag.index && j >= t && j < drag.index) shift = drag.pitch;\n      r.style.transform = shift ? `translateY(${shift}px)` : "";\n    });\n  }\n  function autoScroll() {\n    if (!drag || !drag.active) return;\n    const box = drag.sc && drag.sc.getBoundingClientRect();\n    const top = box ? box.top + 70 : 90, bottom = box ? box.bottom - 40 : innerHeight - 140;\n    let v = 0;\n    if (drag.cy < top) v = -Math.ceil((top - drag.cy) / 8);\n    else if (drag.cy > bottom) v = Math.ceil((drag.cy - bottom) / 8);\n    if (v) {\n      if (drag.sc) drag.sc.scrollTop += v;\n      else scrollBy(0, v);\n      updateDrag();\n    }\n    drag.raf = requestAnimationFrame(autoScroll);\n  }\n  function endPress() {\n    if (!drag) return;\n    clearTimeout(drag.timer);\n    if (drag.active) {\n      const { row, index, target, pitch, rows } = drag;\n      cancelAnimationFrame(drag.raf);\n      row.style.transition = "transform .2s cubic-bezier(.2,.8,.2,1), box-shadow .2s";\n      row.style.transform = `translateY(${(target - index) * pitch}px)`;\n      row.classList.remove("lifted");\n      setTimeout(() => {\n        document.body.classList.remove("dragging");\n        if (target !== index && row.classList.contains("acct-row")) {\n          const all = [...document.querySelectorAll(".acct-list .acct-row")].map((r) => (\n            r.dataset.id\n          ));\n          const group = rows.map((r) => r.dataset.id), moved = group.splice(index, 1)[0];\n          group.splice(target, 0, moved);\n          const start = all.indexOf(rows[0].dataset.id);\n          all.splice(start, group.length, ...group);\n          saveAcctOrder(all);\n        } else if (target !== index) {\n          const list = rows.map((r) => envById(r.dataset.id));\n          const [moved] = list.splice(index, 1);\n          list.splice(target, 0, moved);\n          data.envelopes = [...list, ...active().filter((e) => !list.includes(e)), ...data.envelopes.filter((e) => e.deleted)];\n          save();\n        }\n        render();\n      }, 200);\n      suppressTaps(Date.now() + 450);\n    }\n    drag = null;\n  }\n\n  initSearchKeys();\n  initPullToRefresh();\n  initTaps();\n  initTabDrag();\n  initDrag();\n  initSwipe();\n  render();\n  initBank();\n  requestAnimationFrame(() => requestAnimationFrame(() => {\n    window.__painted = true;\n  }));\n})();\n'}<\/script>
</body></html>`;
}

var PLAID = {
  key: (k) => "envbudget.plaid." + k,
  get(k) {
    const K = this.key(k);
    return Keychain.contains(K) ? Keychain.get(K) : null;
  },
  put(k, v) {
    const K = this.key(k);
    if (v == null) {
      if (Keychain.contains(K)) Keychain.remove(K);
    } else Keychain.set(K, String(v));
  },
  itemIds() {
    try {
      return JSON.parse(this.get("items") || "[]");
    } catch (e) {
      return [];
    }
  },
  setItemIds(ids) {
    this.put("items", JSON.stringify(ids));
  },
  configured() {
    return !!(this.get("client_id") && this.get("secret"));
  },
  env() {
    return "production";
  },
  base() {
    return `https://${this.env()}.plaid.com`;
  },
  async call(path, body, creds) {
    const c = creds || { client_id: this.get("client_id"), secret: this.get("secret") };
    const r = new Request((creds && creds.base || this.base()) + path);
    r.method = "POST";
    r.headers = { "Content-Type": "application/json" };
    r.body = JSON.stringify({ client_id: c.client_id, secret: c.secret, ...body });
    r.timeoutInterval = 30;
    let j;
    try {
      j = await r.loadJSON();
    } catch (e) {
      throw { error_code: "NETWORK", error_message: "Couldn't reach Plaid. Check your connection." };
    }
    if (!j || j.error_code) throw j || { error_code: "UNKNOWN", error_message: "Plaid returned an empty response." };
    return j;
  },
  async saveKeys({ client_id, secret }) {
    client_id = (client_id || this.get("client_id") || "").trim();
    secret = (secret || this.get("secret") || "").trim();
    if (!client_id || !secret) throw { error_code: "MISSING_KEYS", error_message: "Enter both your client ID and secret." };
    await this.call(
      "/institutions/get",
      { count: 1, offset: 0, country_codes: ["US"] },
      { client_id, secret, base: this.base() }
    );
    const fromSandbox = this.get("env") === "sandbox" && this.itemIds().length;
    if (fromSandbox) this.forgetAllItems();
    this.put("client_id", client_id);
    this.put("secret", secret);
    this.put("env", "production");
    return { configured: true, reset: !!fromSandbox };
  },
  forgetAllItems() {
    for (const id of this.itemIds()) this.put("token." + id, null);
    this.setItemIds([]);
  },
  clearKeys() {
    this.forgetAllItems();
    this.put("client_id", null);
    this.put("secret", null);
    this.put("env", null);
    return { configured: false };
  },
  async connect({ itemId, addAccounts }) {
    const req = {
      client_name: "Envelope Budget",
      language: "en",
      country_codes: ["US"],
      user: { client_user_id: "envelope-budget-user" },
      hosted_link: {}
    };
    if (itemId) {
      req.access_token = this.get("token." + itemId);
      if (addAccounts) req.update = { account_selection_enabled: true };
    } else {
      req.products = ["transactions"];
      req.transactions = { days_requested: 30 };
    }
    const { link_token, hosted_link_url } = await this.call("/link/token/create", req);
    try {
      await Safari.openInApp(hosted_link_url, true);
    } catch (e) {
    }
    for (let i = 0; i < 3; i++) {
      const r = await this.finish({ linkToken: link_token, itemId });
      if (!r.pending) return r;
      await new Promise((res) => Timer.schedule(1500, false, () => res(null)));
    }
    return { pending: true, linkToken: link_token, itemId: itemId || null };
  },
  async finish({ linkToken, itemId }) {
    const t = await this.call("/link/token/get", { link_token: linkToken });
    const sessions = t.link_sessions || [];
    if (itemId) {
      const done = sessions.some((s) => s.finished_at && !(s.exit && s.exit.error));
      return done ? { updated: true, item_id: itemId } : { pending: true, linkToken, itemId };
    }
    for (const s of sessions) {
      for (const add of (s.results || {}).item_add_results || []) {
        const ex = await this.call("/item/public_token/exchange", { public_token: add.public_token });
        this.put("token." + ex.item_id, ex.access_token);
        this.setItemIds([... new Set([...this.itemIds(), ex.item_id])]);
        return {
          item_id: ex.item_id,
          name: add.institution && add.institution.name || "Bank",
          institution_id: add.institution && add.institution.institution_id || null,
          accounts: (add.accounts || []).map((a) => ({ account_id: a.id, name: a.name, mask: a.mask, type: a.type }))
        };
      }
      if (s.exit && s.finished_at) return { cancelled: true };
    }
    return { pending: true, linkToken };
  },
  async sync({ items }) {
    const cents = (v) => typeof v === "number" ? Math.round(v * 100) : null;
    const slimAcct = (a) => ({
      account_id: a.account_id,
      name: a.name,
      mask: a.mask,
      type: a.type,
      bal: { current: cents((a.balances || {}).current), available: cents((a.balances || {}).available), limit: cents((a.balances || {}).limit) }
    });
    const slim = (t) => ({
      id: t.transaction_id,
      account_id: t.account_id,
      cents: Math.round(t.amount * 100),
      date: t.authorized_date || t.date,
      merchant: t.merchant_name || t.name || "Transaction",
      pending: !!t.pending,
      pending_id: t.pending_transaction_id || null,
      pfc: t.personal_finance_category ? `${t.personal_finance_category.primary}/${t.personal_finance_category.detailed}` : "",
      logo: t.logo_url || ((t.counterparties || []).find((c) => c.type === "merchant" && c.logo_url) || {}).logo_url || null
    });
    const out = [];
    for (const it of items) {
      const token = this.get("token." + it.item_id);
      if (!token) {
        out.push({ item_id: it.item_id, error: { error_code: "NO_TOKEN", error_message: "This connection's key is missing on this phone. Reconnect it." } });
        continue;
      }
      let inst = {};
      if (it.needInstitution) {
        try {
          const g = await this.call("/item/get", { access_token: token });
          if (g.item && g.item.institution_id) inst = { institution_id: g.item.institution_id };
        } catch (e) {
        }
      }
      if (it.balancesOnly) {
        try {
          out.push({ item_id: it.item_id, ...inst, balancesOnly: true, complete: true, accounts: ((await this.call("/accounts/get", { access_token: token })).accounts || []).map(slimAcct) });
        } catch (e) {
          out.push({ item_id: it.item_id, error: { error_code: e.error_code || "UNKNOWN", error_message: e.display_message || e.error_message || String(e) } });
        }
        continue;
      }
      let attempt = 0, fromStart = false;
      while (true) {
        let cursor = fromStart ? void 0 : it.cursor || void 0;
        const res = { item_id: it.item_id, ...inst, added: [], modified: [], removed: [], accounts: [], next_cursor: it.cursor || "" };
        try {
          let more = true;
          while (more) {
            const body = { access_token: token, count: 500 };
            if (cursor) body.cursor = cursor;
            const r = await this.call("/transactions/sync", body);
            res.added.push(...r.added.map(slim));
            res.modified.push(...r.modified.map(slim));
            res.removed.push(...r.removed.map((x) => x.transaction_id));
            res.accounts = (r.accounts || []).map(slimAcct);
            res.status = r.transactions_update_status;
            cursor = r.next_cursor;
            res.next_cursor = r.next_cursor;
            more = r.has_more;
          }
          try {
            res.accounts = ((await this.call("/accounts/get", { access_token: token })).accounts || []).map(slimAcct);
            res.complete = true;
          } catch (e) {
          }
          out.push(res);
          break;
        } catch (e) {
          if (e && e.error_code === "TRANSACTIONS_SYNC_MUTATION_DURING_PAGINATION" && attempt++ < 3) continue;
          if (e && !fromStart && it.cursor && /cursor/i.test(e.error_message || "") && /^INVALID_/.test(e.error_code || "")) {
            fromStart = true;
            continue;
          }
          out.push({ item_id: it.item_id, error: { error_code: e.error_code || "UNKNOWN", error_message: e.display_message || e.error_message || String(e) } });
          break;
        }
      }
    }
    return out;
  },
  async remove({ itemId }) {
    const token = this.get("token." + itemId);
    if (token) {
      try {
        await this.call("/item/remove", { access_token: token });
      } catch (e) {
      }
    }
    this.put("token." + itemId, null);
    this.setItemIds(this.itemIds().filter((i) => i !== itemId));
    return { removed: true };
  },
  async handle(op, args2) {
    if (op === "status") return { configured: this.configured(), items: this.itemIds() };
    if (op === "saveKeys") return this.saveKeys(args2);
    if (op === "clearKeys") return this.clearKeys();
    if (!this.configured()) throw { error_code: "NOT_CONFIGURED", error_message: "Add your Plaid keys first." };
    if (op === "connect") return this.connect(args2);
    if (op === "finish") return this.finish(args2);
    if (op === "sync") return this.sync(args2);
    if (op === "remove") return this.remove(args2);
    throw { error_code: "UNKNOWN_OP", error_message: op };
  }
};

var fm;
try {
  fm = FileManager.iCloud();
  fm.documentsDirectory();
} catch (e) {
  fm = FileManager.local();
}
var DIR = fm.joinPath(fm.documentsDirectory(), "EnvelopeBudget");
var PATH = fm.joinPath(DIR, "data.json");
var BACKUP = fm.joinPath(DIR, "data-backup.json");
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

var RELEASES = "https://github.com/Ezuharad/envelope-budget/releases";
var APP_URL = `${RELEASES}/latest/download/Envelope.Budget.js`;
var sigUrl = (version) => `${RELEASES}/download/v${version}/Envelope.Budget.js.sig`;

var fromNumH = (n) => n / 2 ** 32 | 0;
var fromNumL = (n) => n >>> 0;
function setU64FromNum(view, byteOffset, n, isLE2) {
  const h = fromNumH(n);
  const l = fromNumL(n);
  view.setUint32(byteOffset, isLE2 ? l : h, isLE2);
  view.setUint32(byteOffset + 4, isLE2 ? h : l, isLE2);
}

function isBytes(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
}
var atitle = (title) => title ? `"${title}" ` : "";
function anumber(n, title = "") {
  if (typeof n !== "number")
    throw new TypeError(atitle(title) + "expected number, got " + typeof n);
  if (!Number.isSafeInteger(n) || n < 0)
    throw new RangeError(atitle(title) + "expected integer >= 0, got " + n);
  return n;
}
function _checkOutputLength(length, title = "outputLen") {
  anumber(length, title);
  if (length >= 2 ** 29)
    throw new RangeError(atitle(title) + "expected fewer than 2^29 bytes");
  return length;
}
function abool(value, title = "") {
  if (typeof value !== "boolean")
    throw new TypeError(atitle(title) + "expected boolean, got type=" + typeof value);
  return value;
}
function abytes(value, length, title = "") {
  if (isBytes(value) && (length === void 0 || value.length === length))
    return value;
  if (length !== void 0)
    anumber(length, "length");
  const bytes = isBytes(value);
  const ofLen = length !== void 0 ? ` of length ${length}` : "";
  const got = bytes ? `length=${value.length}` : `type=${typeof value}`;
  const message = atitle(title) + "expected Uint8Array" + ofLen + ", got " + got;
  if (!bytes)
    throw new TypeError(message);
  throw new RangeError(message);
}
function ahash(h) {
  if (typeof h !== "function" || typeof h.create !== "function")
    throw new TypeError("expected hash wrapped by utils.createHasher");
  if (Object.prototype.hasOwnProperty.call(h, "tupleMode") && h.tupleMode)
    throw new TypeError("expected a byte-stream hash");
  anumber(h.outputLen);
  anumber(h.blockLen);
  if (h.outputLen < 1 || h.blockLen < 1)
    throw new Error("hash blockLen / outputLen must be >= 1");
}
function aexists(instance, checkFinished = true) {
  if (checkFinished !== true && checkFinished !== false)
    throw new TypeError('"checkFinished" expected boolean, got type=' + typeof checkFinished);
  if (instance.destroyed)
    throw new Error("hash was destroyed");
  if (checkFinished && instance.finished)
    throw new Error("digest() was already called");
}
function aoutput(out, instance) {
  abytes(out, void 0, "output");
  const min = instance.outputLen;
  if (!(out.length >= min)) {
    throw new RangeError('"output" expected length >= ' + min);
  }
}
function clean(...arrays) {
  for (let i = 0; i < arrays.length; i++) {
    arrays[i].fill(0);
  }
}
function createView(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
var hasHexBuiltin = (() => (
  typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function"
))();
var hexes = Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, "0"));
function bytesToHex(bytes) {
  abytes(bytes);
  if (hasHexBuiltin)
    return bytes.toHex();
  const batch = [];
  let hex = "";
  for (const byte of bytes) {
    batch.push(hexes[byte]);
    if (batch.length === 4096) {
      hex += batch.join("");
      batch.length = 0;
    }
  }
  return hex + batch.join("");
}
function asciiToBase16(ch) {
  return ch >= 48 && ch <= 57 ? ch - 48 : ch >= 65 && ch <= 70 ? ch - (65 - 10) : ch >= 97 && ch <= 102 ? ch - (97 - 10) : void 0;
}
function hexToBytes(hex) {
  if (typeof hex !== "string")
    throw new TypeError("hex string expected, got " + typeof hex);
  if (hasHexBuiltin) {
    try {
      return Uint8Array.fromHex(hex);
    } catch (error) {
      if (error instanceof SyntaxError)
        throw new RangeError(error.message);
      throw error;
    }
  }
  const hl = hex.length;
  const al = hl / 2;
  if (hl % 2)
    throw new RangeError("hex string expected, got unpadded hex of length " + hl);
  const array = new Uint8Array(al);
  for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
    const n1 = asciiToBase16(hex.charCodeAt(hi));
    const n2 = asciiToBase16(hex.charCodeAt(hi + 1));
    if (n1 === void 0 || n2 === void 0) {
      const char = hex[hi] + hex[hi + 1];
      throw new RangeError('hex string expected, got non-hex character "' + char + '" at index ' + hi);
    }
    array[ai] = n1 * 16 + n2;
  }
  return array;
}
function concatBytes(...arrays) {
  let sum = 0;
  for (let i = 0; i < arrays.length; i++) {
    const a = arrays[i];
    abytes(a);
    sum += a.length;
  }
  const res = new Uint8Array(sum);
  for (let i = 0, pad2 = 0; i < arrays.length; i++) {
    const a = arrays[i];
    res.set(a, pad2);
    pad2 += a.length;
  }
  return res;
}
function _hashOnce(hash, message) {
  try {
    _checkOutputLength(hash.outputLen);
    return hash.update(message).digest();
  } catch (error) {
    hash.destroy();
    throw error;
  }
}
function _digestOutput(hash) {
  let out;
  try {
    out = new Uint8Array(_checkOutputLength(hash.outputLen));
    hash.digestInto(out);
    return out;
  } catch (error) {
    if (out)
      clean(out);
    hash.destroy();
    throw error;
  }
}
function _wrapShortHash(stateful, maxLen, direct, onlyDefaultOpts = false) {
  const U8_PROTOTYPE = Uint8Array.prototype;
  const GET_PROTOTYPE = Object.getPrototypeOf;
  const IS_VIEW = ArrayBuffer.isView;
  const HAS_OWN = Object.prototype.hasOwnProperty;
  const GET_TAG = Object.getOwnPropertyDescriptor(GET_PROTOTYPE(U8_PROTOTYPE), Symbol.toStringTag).get;
  const oneShot = (msg, opts) => (
    onlyDefaultOpts && opts !== void 0 || !IS_VIEW(msg) || GET_PROTOTYPE(msg) !== U8_PROTOTYPE || GET_TAG.call(msg) !== "Uint8Array" || HAS_OWN.call(msg, "length") || HAS_OWN.call(msg, "buffer") || HAS_OWN.call(msg, "byteOffset") || HAS_OWN.call(msg, "byteLength") || msg.length > maxLen ? stateful(msg, opts) : direct(msg, msg.length)
  );
  return Object.freeze(Object.assign(oneShot, stateful));
}
function _initHasher(hashC, hashCons, info) {
  const tmp = hashCons(void 0);
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.canXOF = tmp.canXOF;
  hashC.create = (opts) => hashCons(opts);
  if (info)
    Object.assign(hashC, info);
  return Object.freeze(hashC);
}
function _createHasher(hashCons, info) {
  const hashC = (msg, opts) => {
    const h = hashCons(opts);
    try {
      return h.update(msg).digest();
    } catch (error) {
      h.destroy();
      throw error;
    }
  };
  return _initHasher(hashC, hashCons, info);
}
function randomBytes(bytesLength = 32) {
  anumber(bytesLength, "bytesLength");
  const cr = typeof globalThis === "object" ? globalThis.crypto : null;
  if (typeof cr?.getRandomValues !== "function")
    throw new Error("crypto.getRandomValues must be defined");
  if (bytesLength > 65536)
    throw new RangeError(`"bytesLength" expected <= 65536, got ${bytesLength}`);
  return cr.getRandomValues(new Uint8Array(bytesLength));
}
var oidNist = (suffix) => ({
  oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, suffix])
});

var HashMD = class {
  blockLen;
  outputLen;
  canXOF = false;
  padOffset;
  isLE;
  buffer;
  view;
  finished = false;
  length = 0;
  pos = 0;
  destroyed = false;
  constructor(blockLen, outputLen, padOffset, isLE2) {
    anumber(blockLen, "blockLen");
    anumber(outputLen, "outputLen");
    anumber(padOffset, "padOffset");
    abool(isLE2, "isLE");
    this.blockLen = blockLen;
    this.outputLen = outputLen;
    this.padOffset = padOffset;
    this.isLE = isLE2;
    this.buffer = new Uint8Array(blockLen);
    this.view = createView(this.buffer);
  }
  update(data) {
    aexists(this);
    abytes(data);
    const { view, buffer, blockLen } = this;
    const len = data.length;
    let processed = false;
    for (let pos = 0; pos < len; ) {
      const take = Math.min(blockLen - this.pos, len - pos);
      if (take === blockLen) {
        if (len - pos < 2 * blockLen && data.byteLength - pos >= blockLen) {
          buffer.set(len === blockLen ? data : data.subarray(pos, pos + blockLen));
          this.process(view, 0);
          buffer.fill(0);
          pos += blockLen;
          processed = true;
          continue;
        }
        const dataView = createView(data);
        for (; blockLen <= len - pos; pos += blockLen)
          this.process(dataView, pos);
        processed = true;
        continue;
      }
      buffer.set(pos === 0 && take === len ? data : data.subarray(pos, pos + take), this.pos);
      this.pos += take;
      pos += take;
      if (this.pos === blockLen) {
        this.process(view, 0);
        this.pos = 0;
        processed = true;
      }
    }
    this.length += data.length;
    if (processed)
      this.roundClean();
    return this;
  }
  digestInto(out) {
    aexists(this);
    aoutput(out, this);
    this.finished = true;
    const { buffer, view, blockLen, isLE: isLE2 } = this;
    let { pos } = this;
    buffer[pos++] = 128;
    buffer.fill(0, pos);
    if (this.padOffset > blockLen - pos) {
      this.process(view, 0);
      buffer.fill(0);
    }
    setU64FromNum(view, blockLen - 8, this.length * 8, isLE2);
    this.process(view, 0);
    this.roundClean();
    const len = this.outputLen;
    const outLen = len / 4;
    const state = this.get();
    if (len % 4 || outLen > state.length)
      throw new Error("invalid outputLen");
    for (let i = 0, p = 0; i < outLen; i++, p += 4) {
      const w = state[i];
      if (isLE2) {
        out[p] = w;
        out[p + 1] = w >>> 8;
        out[p + 2] = w >>> 16;
        out[p + 3] = w >>> 24;
      } else {
        out[p] = w >>> 24;
        out[p + 1] = w >>> 16;
        out[p + 2] = w >>> 8;
        out[p + 3] = w;
      }
    }
  }
  digest() {
    const { buffer, outputLen } = this;
    this.digestInto(buffer);
    const res = buffer.slice(0, outputLen);
    this.destroy();
    return res;
  }
  _cloneIntoMeta(to) {
    const { buffer, length, finished, destroyed, pos } = this;
    to.destroyed = destroyed;
    to.finished = finished;
    to.length = length;
    to.pos = pos;
    if (pos)
      to.buffer.set(buffer);
    return to;
  }
  clone() {
    return this._cloneInto();
  }
};
function _primeRoots(out, fn, check) {
  let h = 0;
  for (let p = 2, i = 0; i < out.length; p++) {
    let d = 2;
    while (p % d)
      d++;
    if (d === p) {
      const w = fn(p) % 1 * 2 ** 32 | 0;
      out[i++] = w;
      h = (h << 5) - h + w | 0;
    }
  }
  if (h !== check)
    throw new Error("invalid SHA2 constants");
  return out;
}
var SHA256_IV = _primeRoots(
 new Uint32Array(8),
  Math.sqrt,
  -1516613119
);
var SHA512_IV = Uint32Array.from([
  1779033703,
  4089235720,
  3144134277,
  2227873595,
  1013904242,
  4271175723,
  2773480762,
  1595750129,
  1359893119,
  2917565137,
  2600822924,
  725511199,
  528734635,
  4215389547,
  1541459225,
  327033209
]);

var SHA256_K = _primeRoots(
 new Int32Array(64),
  Math.cbrt,
  -366505483
);
var SHA256_W = new Int32Array( new ArrayBuffer(64));
var sha256OneShotBusy = false;
function setBig32(out, pos, word) {
  out[pos] = word >>> 24;
  out[pos + 1] = word >>> 16;
  out[pos + 2] = word >>> 8;
  out[pos + 3] = word;
}
var SHA256_S = new Int32Array(8);
function sha256Compress(S, W) {
  let A = S[0], B = S[1], C = S[2], D = S[3], E = S[4], F = S[5], G = S[6], H = S[7];
  let T1 = 0, T2 = 0;
  for (let i = 0; i < 64; i += 2) {
    const j = i & 15;
    let w0 = W[j];
    if (i >= 16) {
      const W15 = W[j + 1 & 15], W2 = W[j + 14 & 15];
      w0 = (w0 + ((W15 >>> 7 | W15 << 25) ^ (W15 >>> 18 | W15 << 14) ^ W15 >>> 3) | 0) + (W[j + 9 & 15] + ((W2 >>> 17 | W2 << 15) ^ (W2 >>> 19 | W2 << 13) ^ W2 >>> 10) | 0) | 0;
      W[j] = w0;
    }
    T1 = ((H + SHA256_K[i] | 0) + w0 | 0) + (G ^ E & (F ^ G)) | 0;
    T1 = T1 + ((E >>> 6 | E << 26) ^ (E >>> 11 | E << 21) ^ (E >>> 25 | E << 7)) | 0;
    T2 = ((A >>> 2 | A << 30) ^ (A >>> 13 | A << 19) ^ (A >>> 22 | A << 10)) + (A & B ^ C & (A ^ B)) | 0;
    H = G;
    G = F;
    F = E;
    E = D + T1 | 0;
    D = C;
    C = B;
    B = A;
    A = T1 + T2 | 0;
    const j1 = i + 1 & 15;
    let w1 = W[j1];
    if (i >= 16) {
      const W15 = W[j1 + 1 & 15], W2 = W[j1 + 14 & 15];
      w1 = (w1 + ((W15 >>> 7 | W15 << 25) ^ (W15 >>> 18 | W15 << 14) ^ W15 >>> 3) | 0) + (W[j1 + 9 & 15] + ((W2 >>> 17 | W2 << 15) ^ (W2 >>> 19 | W2 << 13) ^ W2 >>> 10) | 0) | 0;
      W[j1] = w1;
    }
    T1 = ((H + SHA256_K[i + 1] | 0) + w1 | 0) + (G ^ E & (F ^ G)) | 0;
    T1 = T1 + ((E >>> 6 | E << 26) ^ (E >>> 11 | E << 21) ^ (E >>> 25 | E << 7)) | 0;
    T2 = ((A >>> 2 | A << 30) ^ (A >>> 13 | A << 19) ^ (A >>> 22 | A << 10)) + (A & B ^ C & (A ^ B)) | 0;
    H = G;
    G = F;
    F = E;
    E = D + T1 | 0;
    D = C;
    C = B;
    B = A;
    A = T1 + T2 | 0;
  }
  S[0] = A + S[0] | 0;
  S[1] = B + S[1] | 0;
  S[2] = C + S[2] | 0;
  S[3] = D + S[3] | 0;
  S[4] = E + S[4] | 0;
  S[5] = F + S[5] | 0;
  S[6] = G + S[6] | 0;
  S[7] = H + S[7] | 0;
}
function sha256OneShotCore(input, len, IV, outputLen, W, S) {
  S.set(IV);
  for (let start = 0; ; start += 64) {
    const blockLen = Math.min(64, Math.max(0, len - start));
    let pos = 0;
    for (; pos + 4 <= blockLen; pos += 4) {
      const offset = start + pos;
      W[pos >>> 2] = input[offset] << 24 | input[offset + 1] << 16 | input[offset + 2] << 8 | input[offset + 3];
    }
    for (let i = pos >>> 2; i < 16; i++)
      W[i] = 0;
    let word = 0;
    let shift = 24;
    for (; pos < blockLen; pos++, shift -= 8)
      word |= input[start + pos] << shift;
    if (len >= start && blockLen < 64)
      W[pos >>> 2] = word | 128 << shift;
    const last = len - start < 56;
    if (last)
      W[15] = len * 8;
    sha256Compress(S, W);
    if (last)
      break;
  }
  const out = new Uint8Array(outputLen);
  for (let pos = 0; pos < outputLen; pos += 4)
    setBig32(out, pos, S[pos >>> 2]);
  return out;
}
function sha256HashOneShot(input, len, IV, outputLen) {
  const shared = !sha256OneShotBusy;
  const W = shared ? SHA256_W : new Int32Array(16);
  const S = shared ? SHA256_S : new Int32Array(8);
  if (shared)
    sha256OneShotBusy = true;
  try {
    return sha256OneShotCore(input, len, IV, outputLen, W, S);
  } finally {
    for (let i = 0; i < 16; i++)
      W[i] = 0;
    for (let i = 0; i < 8; i++)
      S[i] = 0;
    if (shared)
      sha256OneShotBusy = false;
  }
}
function sha256Wrap(stateful, IV) {
  const outputLen = stateful.outputLen;
  return _wrapShortHash(stateful, 119, (input, len) => sha256HashOneShot(input, len, IV, outputLen));
}
var SHA2_32B = class extends HashMD {
  S;
  constructor(outputLen, IV) {
    super(64, outputLen, 8, false);
    const S = new Int32Array(8);
    S.set(IV);
    this.S = S;
  }
  get() {
    return this.S;
  }
  _cloneInto(to) {
    (to ||= new this.constructor()).S.set(this.S);
    return this._cloneIntoMeta(to);
  }
  process(view, offset) {
    for (let i = 0; i < 16; i++, offset += 4)
      SHA256_W[i] = view.getInt32(offset, false);
    sha256Compress(this.S, SHA256_W);
  }
  roundClean() {
    for (let i = 0; i < 16; i++)
      SHA256_W[i] = 0;
  }
  destroy() {
    this.destroyed = true;
    this.buffer.fill(0);
    for (let i = 0; i < 8; i++)
      this.S[i] = 0;
  }
};
var _SHA256 = class extends SHA2_32B {
  constructor() {
    super(32, SHA256_IV);
  }
};
var SHA512_K = (() => {
  const K = new Uint32Array(160);
  const big = BigInt;
  const _2n4 = big(2);
  const _3n2 = big(3);
  const _2_32n = big(2 ** 32);
  for (let p = 2, i = 0; i < 160; p++) {
    let d = 2;
    while (p % d)
      d++;
    if (d < p)
      continue;
    const n = big(p) << big(192);
    let y = big(Math.ceil(Math.cbrt(p) * 2 ** 40)) << big(24);
    let x;
    do {
      x = y;
      y = (_2n4 * x + n / (x * x)) / _3n2;
    } while (y < x);
    K[i++] = Number(x / _2_32n);
    K[i++] = Number(x % _2_32n);
  }
  return K;
})();
var SHA512_W_H = new Uint32Array(16);
var SHA512_W_L = new Uint32Array(16);
var SHA512_S = new Int32Array(16);
var sha512OneShotBusy = false;
function sha512Compress(S, Wh, Wl) {
  let Ah = S[0] | 0;
  let Al = S[1] | 0;
  let Bh = S[2] | 0;
  let Bl = S[3] | 0;
  let Ch = S[4] | 0;
  let Cl = S[5] | 0;
  let Dh = S[6] | 0;
  let Dl = S[7] | 0;
  let Eh = S[8] | 0;
  let El = S[9] | 0;
  let Fh = S[10] | 0;
  let Fl = S[11] | 0;
  let Gh = S[12] | 0;
  let Gl = S[13] | 0;
  let Hh = S[14] | 0;
  let Hl = S[15] | 0;
  for (let i = 0; i < 80; i++) {
    const j = i & 15;
    if (i >= 16) {
      const xh = Wh[j + 1 & 15];
      const xl = Wl[j + 1 & 15];
      const yh = Wh[j + 14 & 15];
      const yl = Wl[j + 14 & 15];
      const s0h = xh >>> 1 ^ xl << 31 ^ xh >>> 8 ^ xl << 24 ^ xh >>> 7;
      const s0l = xh << 31 ^ xl >>> 1 ^ xh << 24 ^ xl >>> 8 ^ xh << 25 ^ xl >>> 7;
      const s1h = yh >>> 19 ^ yl << 13 ^ yh << 3 ^ yl >>> 29 ^ yh >>> 6;
      const s1l = yh << 13 ^ yl >>> 19 ^ yh >>> 29 ^ yl << 3 ^ yh << 26 ^ yl >>> 6;
      const lo = Wl[j + 9 & 15] + Wl[j] + (s0l >>> 0) + (s1l >>> 0);
      Wh[j] = Wh[j + 9 & 15] + Wh[j] + s0h + s1h + (lo / 2 ** 32 | 0);
      Wl[j] = lo;
    }
    const S1h = Eh >>> 14 ^ El << 18 ^ Eh >>> 18 ^ El << 14 ^ Eh << 23 ^ El >>> 9;
    const S1l = Eh << 18 ^ El >>> 14 ^ Eh << 14 ^ El >>> 18 ^ Eh >>> 9 ^ El << 23;
    const t1l = (Hl >>> 0) + SHA512_K[2 * i + 1] + Wl[j] + ((Gl ^ El & (Fl ^ Gl)) >>> 0) + (S1l >>> 0);
    const T1h = Hh + SHA512_K[2 * i] + Wh[j] + (Gh ^ Eh & (Fh ^ Gh)) + S1h;
    const S0h = Ah >>> 28 ^ Al << 4 ^ Ah << 30 ^ Al >>> 2 ^ Ah << 25 ^ Al >>> 7;
    const S0l = Ah << 4 ^ Al >>> 28 ^ Ah >>> 2 ^ Al << 30 ^ Ah >>> 7 ^ Al << 25;
    const MAJh = Ah & Bh ^ Ch & (Ah ^ Bh);
    const MAJl = Al & Bl ^ Cl & (Al ^ Bl);
    Hh = Gh;
    Hl = Gl;
    Gh = Fh;
    Gl = Fl;
    Fh = Eh;
    Fl = El;
    const el = (Dl >>> 0) + t1l;
    Eh = Dh + T1h + (el / 2 ** 32 | 0) | 0;
    El = el | 0;
    Dh = Ch;
    Dl = Cl;
    Ch = Bh;
    Cl = Bl;
    Bh = Ah;
    Bl = Al;
    const al = t1l + (S0l >>> 0) + (MAJl >>> 0);
    Ah = T1h + S0h + MAJh + (al / 2 ** 32 | 0) | 0;
    Al = al | 0;
  }
  let l = (S[1] >>> 0) + (Al >>> 0);
  S[0] += Ah + (l / 2 ** 32 | 0);
  S[1] = l;
  l = (S[3] >>> 0) + (Bl >>> 0);
  S[2] += Bh + (l / 2 ** 32 | 0);
  S[3] = l;
  l = (S[5] >>> 0) + (Cl >>> 0);
  S[4] += Ch + (l / 2 ** 32 | 0);
  S[5] = l;
  l = (S[7] >>> 0) + (Dl >>> 0);
  S[6] += Dh + (l / 2 ** 32 | 0);
  S[7] = l;
  l = (S[9] >>> 0) + (El >>> 0);
  S[8] += Eh + (l / 2 ** 32 | 0);
  S[9] = l;
  l = (S[11] >>> 0) + (Fl >>> 0);
  S[10] += Fh + (l / 2 ** 32 | 0);
  S[11] = l;
  l = (S[13] >>> 0) + (Gl >>> 0);
  S[12] += Gh + (l / 2 ** 32 | 0);
  S[13] = l;
  l = (S[15] >>> 0) + (Hl >>> 0);
  S[14] += Hh + (l / 2 ** 32 | 0);
  S[15] = l;
}
function sha512PaddedWord(input, len, pos) {
  if (pos + 4 <= len)
    return input[pos] << 24 | input[pos + 1] << 16 | input[pos + 2] << 8 | input[pos + 3];
  let word = 0;
  for (let k = 0; k < 4 && pos + k <= len; k++)
    word |= (pos + k < len ? input[pos + k] : 128) << 24 - 8 * k;
  return word;
}
function sha512OneShotCore(input, len, IV, outputLen, S, Wh, Wl) {
  S.set(IV);
  const end = len < 112 ? 128 : 256;
  for (let block = 0; block < end; block += 128) {
    for (let i = 0; i < 16; i++) {
      Wh[i] = sha512PaddedWord(input, len, block + i * 8);
      Wl[i] = sha512PaddedWord(input, len, block + i * 8 + 4);
    }
    if (block + 128 === end)
      Wl[15] = len * 8;
    sha512Compress(S, Wh, Wl);
  }
  const out = new Uint8Array(outputLen);
  for (let pos = 0; pos < outputLen; pos += 4)
    setBig32(out, pos, S[pos >>> 2]);
  return out;
}
function sha512HashOneShot(input, len, IV, outputLen) {
  const shared = !sha512OneShotBusy;
  const S = shared ? SHA512_S : new Int32Array(16);
  const Wh = shared ? SHA512_W_H : new Uint32Array(16);
  const Wl = shared ? SHA512_W_L : new Uint32Array(16);
  if (shared)
    sha512OneShotBusy = true;
  try {
    return sha512OneShotCore(input, len, IV, outputLen, S, Wh, Wl);
  } finally {
    clean(S, Wh, Wl);
    if (shared)
      sha512OneShotBusy = false;
  }
}
function sha512Wrap(stateful, IV) {
  const outputLen = stateful.outputLen;
  return _wrapShortHash(stateful, 239, (input, len) => sha512HashOneShot(input, len, IV, outputLen));
}
var SHA2_64B = class extends HashMD {
  S;
  constructor(outputLen, IV) {
    super(128, outputLen, 16, false);
    this.S = new Int32Array(IV);
  }
  get() {
    return this.S;
  }
  _cloneInto(to) {
    (to ||= new this.constructor()).S.set(this.S);
    return this._cloneIntoMeta(to);
  }
  process(view, offset) {
    for (let i = 0; i < 16; i++, offset += 8) {
      SHA512_W_H[i] = view.getUint32(offset);
      SHA512_W_L[i] = view.getUint32(offset + 4);
    }
    sha512Compress(this.S, SHA512_W_H, SHA512_W_L);
  }
  roundClean() {
    clean(SHA512_W_H, SHA512_W_L);
  }
  destroy() {
    this.destroyed = true;
    clean(this.buffer, this.S);
  }
};
var _SHA512 = class extends SHA2_64B {
  constructor() {
    super(64, SHA512_IV);
  }
};
var sha256 = sha256Wrap(
 _createHasher(() => new _SHA256(), oidNist(1)),
  SHA256_IV
);
var sha512 = sha512Wrap(
 _createHasher(() => new _SHA512(), oidNist(3)),
  SHA512_IV
);

function aarray(item, title, inner = () => {
}) {
  if (!Array.isArray(item))
    throw new TypeError(`"${title}" expected array, got type=${typeof item}`);
  for (let i = 0; i < item.length; i++)
    inner(item[i], `${title}[${i}]`);
  return item;
}
var abytes2 = (value, length, title) => abytes(value, length, title);
var anumber2 = anumber;
function aobject(value, title = "object") {
  if (value === null || typeof value !== "object" || Array.isArray(value) || ArrayBuffer.isView(value) || Object.prototype.toString.call(value) !== "[object Object]")
    throw new TypeError(title === "object" ? "expected valid options object" : `"${title}" expected object, got type=${typeof value}`);
  return value;
}
var hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
function _getOwnOption(options, key) {
  const o = options;
  if (hasOwn(o, key))
    return options[key];
  if (!(key in o))
    return void 0;
  for (let p = Object.getPrototypeOf(o); p !== null; p = Object.getPrototypeOf(p)) {
    if (!hasOwn(p, key))
      continue;
    if (p === Object.prototype)
      return void 0;
    throw new TypeError(`param "${String(key)}" is invalid: expected own property`);
  }
  return void 0;
}
function afunction(value, title) {
  if (typeof value !== "function")
    throw new TypeError(`"${title}" is invalid: expected function, got ${typeof value}`);
  return value;
}
var bytesToHex2 = bytesToHex;
var concatBytes2 = (...arrays) => concatBytes(...arrays);
var hexToBytes2 = (hex) => hexToBytes(hex);
var isBytes2 = isBytes;
var randomBytes2 = (bytesLength) => randomBytes(bytesLength);
var _0n = BigInt(0);
var _1n = BigInt(1);
var atitle2 = (title) => title ? `"${title}" ` : "";
function abool2(value, title = "") {
  if (typeof value !== "boolean")
    throw new TypeError(atitle2(title) + "expected boolean, got type=" + typeof value);
  return value;
}
function abignumber(n) {
  if (typeof n === "bigint") {
    if (!isPosBig(n))
      throw new RangeError("positive bigint expected, got " + n);
  } else
    anumber2(n);
  return n;
}
function asafenumber(value, title = "") {
  if (typeof value !== "number") {
    const prefix = title && `"${title}" `;
    throw new TypeError(prefix + "expected number, got type=" + typeof value);
  }
  if (!Number.isSafeInteger(value)) {
    const prefix = title && `"${title}" `;
    throw new RangeError(prefix + "expected safe integer, got " + value);
  }
}
function hexToNumber(hex) {
  if (typeof hex !== "string")
    throw new TypeError("hex string expected, got " + typeof hex);
  return hex === "" ? _0n : BigInt("0x" + hex);
}
function bytesToNumberBE(bytes) {
  return hexToNumber(bytesToHex(bytes));
}
function bytesToNumberLE(bytes) {
  return hexToNumber(bytesToHex(copyBytes(abytes(bytes)).reverse()));
}
function numberToBytesBE(n, len) {
  anumber(len);
  if (len === 0)
    throw new Error("zero output length is invalid");
  n = abignumber(n);
  const expectedLen = len * 2;
  const hex = n.toString(16);
  if (hex.length > expectedLen)
    throw new RangeError("number is too large");
  return hexToBytes(hex.padStart(expectedLen, "0"));
}
function numberToBytesLE(n, len) {
  return numberToBytesBE(n, len).reverse();
}
function copyBytes(bytes) {
  return Uint8Array.from(abytes2(bytes));
}
function isPosBig(n) {
  return typeof n === "bigint" && _0n <= n;
}
function inRange(n, min, max) {
  return isPosBig(n) && isPosBig(min) && isPosBig(max) && min <= n && n < max;
}
function aInRange(title, n, min, max) {
  if (!inRange(n, min, max))
    throw new RangeError("expected valid " + title + ": " + min + " <= n < " + max + ", got " + n);
}
function bitLen(n) {
  if (n < _0n)
    throw new Error("expected non-negative bigint, got " + n);
  return n === _0n ? 0 : n.toString(2).length;
}
var bitMask = (n) => {
  anumber2(n, "n");
  return (_1n << BigInt(n)) - _1n;
};
function validateObject(object, fields = {}, optFields = {}, title = "object") {
  aobject(object, title);
  aobject(fields, "fields");
  aobject(optFields, "optFields");
  function checkField(fieldName, expectedType, isOpt) {
    const label = title === "object" ? `param "${String(fieldName)}"` : `"${title}.${String(fieldName)}"`;
    let val;
    if (!isOpt && expectedType === "function") {
      val = object[fieldName];
    } else {
      try {
        val = _getOwnOption(object, fieldName);
      } catch {
        throw new TypeError(`${label} is invalid: expected own property`);
      }
    }
    if (isOpt && val === void 0)
      return;
    const current = typeof val;
    if (current !== expectedType || val === null)
      throw new TypeError(`${label} is invalid: expected ${expectedType}, got ${current}`);
  }
  const iter = (f, isOpt) => Object.entries(f).forEach(([k, v]) => checkField(k, v, isOpt));
  iter(fields, false);
  iter(optFields, true);
}

var _0n2 = BigInt(0);
var _1n2 = BigInt(1);
var _2n = BigInt(2);
var _3n = BigInt(3);
var _4n = BigInt(4);
var _5n = BigInt(5);
var _7n = BigInt(7);
var _8n = BigInt(8);
var _9n = BigInt(9);
var _15n = BigInt(15);
var _16n = BigInt(16);
var POW_WINDOWED_MIN = BigInt("0x10000000000000000");
function mod(a, b) {
  if (b <= _0n2)
    throw new Error("mod: expected positive modulus, got " + b);
  const result = a % b;
  return result >= _0n2 ? result : b + result;
}
function pow(num, power, modulo) {
  if (modulo <= _1n2)
    throw new Error("pow: expected modulus > 1, got " + modulo);
  if (typeof power !== "bigint")
    throw new TypeError("invalid exponent: expected bigint, got " + typeof power);
  if (power < _0n2)
    throw new Error("invalid exponent, negatives unsupported");
  if (power === _0n2)
    return _1n2;
  if (power === _1n2)
    return num;
  let d = num % modulo;
  if (d < _0n2)
    d += modulo;
  if (power < POW_WINDOWED_MIN) {
    let p2 = _1n2;
    while (power > _0n2) {
      if (power & _1n2)
        p2 = p2 * d % modulo;
      d = d * d % modulo;
      power >>= _1n2;
    }
    return p2;
  }
  const digits = [];
  while (power > _0n2) {
    digits.push(Number(power & _15n));
    power >>= _4n;
  }
  const table = new Array(16);
  table[0] = _1n2;
  table[1] = d;
  for (let i = 2; i < 16; i++)
    table[i] = table[i - 1] * d % modulo;
  let p = table[digits[digits.length - 1]];
  for (let w = digits.length - 2; w >= 0; w--) {
    p = p * p % modulo;
    p = p * p % modulo;
    p = p * p % modulo;
    p = p * p % modulo;
    const digit = digits[w];
    if (digit !== 0)
      p = p * table[digit] % modulo;
  }
  return p;
}
function pow2(x, power, modulo) {
  if (modulo <= _1n2)
    throw new Error("pow2: expected modulus > 1, got " + modulo);
  if (power < _0n2)
    throw new Error("pow2: expected non-negative exponent, got " + power);
  let res = x;
  while (power-- > _0n2) {
    res *= res;
    res %= modulo;
  }
  return res;
}
function invert(number, modulo) {
  if (number === _0n2)
    throw new Error("invert: expected non-zero number");
  if (modulo <= _1n2)
    throw new Error("invert: expected modulus > 1, got " + modulo);
  let a = mod(number, modulo);
  let b = modulo;
  let x = _0n2, u = _1n2;
  while (a !== _0n2) {
    const q = b / a;
    const r = b - a * q;
    const m = x - u * q;
    b = a, a = r, x = u, u = m;
  }
  const gcd = b;
  if (gcd !== _1n2)
    throw new Error("invert: does not exist");
  return mod(x, modulo);
}
function assertIsSquare(Fp2, root, n) {
  const F = Fp2;
  if (!F.eql(F.sqr(root), n))
    throw new Error("Cannot find square root");
}
function aoddModulus(order, fnName) {
  if ((order & _1n2) === _0n2)
    throw new Error(fnName + ": expected odd modulus, got " + order);
}
function sqrt3mod4(Fp2, n) {
  const F = Fp2;
  const p1div4 = (F.ORDER + _1n2) / _4n;
  const root = F.pow(n, p1div4);
  assertIsSquare(F, root, n);
  return root;
}
function sqrt5mod8(Fp2, n) {
  const F = Fp2;
  const p5div8 = (F.ORDER - _5n) / _8n;
  const n2 = F.mul(n, _2n);
  const v = F.pow(n2, p5div8);
  const nv = F.mul(n, v);
  const i = F.mul(F.mul(nv, _2n), v);
  const root = F.mul(nv, F.sub(i, F.ONE));
  assertIsSquare(F, root, n);
  return root;
}
function sqrt9mod16(P) {
  const Fp_ = Field(P);
  const tn = tonelliShanks(P);
  const c1 = tn(Fp_, Fp_.neg(Fp_.ONE));
  const c2 = tn(Fp_, c1);
  const c3 = tn(Fp_, Fp_.neg(c1));
  const c4 = (P + _7n) / _16n;
  return ((Fp2, n) => {
    const F = Fp2;
    let tv1 = F.pow(n, c4);
    let tv2 = F.mul(tv1, c1);
    const tv3 = F.mul(tv1, c2);
    const tv4 = F.mul(tv1, c3);
    const e1 = F.eql(F.sqr(tv2), n);
    const e2 = F.eql(F.sqr(tv3), n);
    tv1 = F.cmov(tv1, tv2, e1);
    tv2 = F.cmov(tv4, tv3, e2);
    const e3 = F.eql(F.sqr(tv2), n);
    const root = F.cmov(tv1, tv2, e3);
    assertIsSquare(F, root, n);
    return root;
  });
}
function tonelliShanks(P) {
  if (P < _3n)
    throw new Error("sqrt is not defined for small field");
  aoddModulus(P, "tonelliShanks");
  let Q = P - _1n2;
  let S = 0;
  while (Q % _2n === _0n2) {
    Q /= _2n;
    S++;
  }
  let Z = _2n;
  const _Fp = Field(P);
  while (FpLegendre(_Fp, Z) === 1) {
    if (Z++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  }
  if (S === 1)
    return sqrt3mod4;
  let cc = _Fp.pow(Z, Q);
  const Q1div2 = (Q + _1n2) / _2n;
  return function tonelliSlow(Fp2, n) {
    const F = Fp2;
    if (F.is0(n))
      return n;
    if (FpLegendre(F, n) !== 1)
      throw new Error("Cannot find square root");
    let M = S;
    let c = F.mul(F.ONE, cc);
    let t = F.pow(n, Q);
    let R = F.pow(n, Q1div2);
    while (!F.eql(t, F.ONE)) {
      if (F.is0(t))
        throw new Error("Cannot find square root: probably non-prime P");
      let i = 1;
      let t_tmp = F.sqr(t);
      while (!F.eql(t_tmp, F.ONE)) {
        i++;
        t_tmp = F.sqr(t_tmp);
        if (i === M)
          throw new Error("Cannot find square root");
      }
      const exponent = _1n2 << BigInt(M - i - 1);
      const b = F.pow(c, exponent);
      M = i;
      c = F.sqr(b);
      t = F.mul(t, c);
      R = F.mul(R, b);
    }
    return R;
  };
}
function FpSqrt(P) {
  aoddModulus(P, "Fp.sqrt");
  if (P % _4n === _3n)
    return sqrt3mod4;
  if (P % _8n === _5n)
    return sqrt5mod8;
  if (P % _16n === _9n)
    return sqrt9mod16(P);
  return tonelliShanks(P);
}
var isNegativeLE = (num, modulo) => (mod(num, modulo) & _1n2) === _1n2;
var FIELD_FIELDS = [
  "create",
  "isValid",
  "is0",
  "neg",
  "inv",
  "sqrt",
  "sqr",
  "eql",
  "add",
  "sub",
  "mul",
  "pow",
  "div",
  "addN",
  "subN",
  "mulN",
  "sqrN"
];
function validateField(field) {
  aobject(field, "field");
  if (typeof field.ORDER !== "bigint")
    throw new TypeError('param "ORDER" is invalid: expected bigint, got ' + typeof field.ORDER);
  asafenumber(field.BYTES, "BYTES");
  asafenumber(field.BITS, "BITS");
  for (const name of FIELD_FIELDS)
    afunction(field[name], "field." + name);
  if (field.BYTES < 1 || field.BITS < 1)
    throw new Error("invalid field: expected BYTES/BITS > 0");
  if (field.ORDER <= _1n2)
    throw new Error("invalid field: expected ORDER > 1, got " + field.ORDER);
  return field;
}
function FpInvertBatch(Fp2, nums, passZero = false) {
  validateField(Fp2);
  aarray(nums, "nums");
  abool2(passZero, "passZero");
  const F = Fp2;
  const inverted = new Array(nums.length).fill(passZero ? F.ZERO : void 0);
  const multipliedAcc = nums.reduce((acc, num, i) => {
    if (F.is0(num))
      return acc;
    inverted[i] = acc;
    return F.mul(acc, num);
  }, F.ONE);
  const invertedAcc = F.inv(multipliedAcc);
  nums.reduceRight((acc, num, i) => {
    if (F.is0(num))
      return acc;
    inverted[i] = F.mul(acc, inverted[i]);
    return F.mul(acc, num);
  }, invertedAcc);
  return inverted;
}
function FpLegendre(Fp2, n) {
  validateField(Fp2);
  const F = Fp2;
  aoddModulus(F.ORDER, "FpLegendre");
  const p1mod2 = (F.ORDER - _1n2) / _2n;
  const powered = F.pow(n, p1mod2);
  const yes = F.eql(powered, F.ONE);
  const zero = F.eql(powered, F.ZERO);
  const no = F.eql(powered, F.neg(F.ONE));
  if (!yes && !zero && !no)
    throw new Error("invalid Legendre symbol result");
  return yes ? 1 : zero ? 0 : -1;
}
function nLength(n, nBitLength) {
  if (nBitLength !== void 0)
    anumber2(nBitLength);
  if (n <= _0n2)
    throw new Error("invalid n length: expected positive n, got " + n);
  if (nBitLength !== void 0 && nBitLength < 1)
    throw new Error("invalid n length: expected positive bit length, got " + nBitLength);
  const bits = bitLen(n);
  if (nBitLength !== void 0 && nBitLength < bits)
    throw new Error(`invalid n length: expected nBitLength (${nBitLength}) >= bitLen(n) (${bits})`);
  const _nBitLength = nBitLength !== void 0 ? nBitLength : bits;
  const nByteLength = Math.ceil(_nBitLength / 8);
  return { nBitLength: _nBitLength, nByteLength };
}
var FIELD_SQRT = new WeakMap();
var _Field = class {
  ORDER;
  BITS;
  BYTES;
  isLE;
  ZERO = _0n2;
  ONE = _1n2;
  _lengths;
  _mod;
  constructor(ORDER, opts = {}) {
    if (ORDER <= _1n2)
      throw new Error("invalid field: expected ORDER > 1, got " + ORDER);
    let _nbitLength = void 0;
    this.isLE = false;
    validateObject(opts, {}, {
      BITS: "number",
      sqrt: "function",
      isLE: "boolean",
      allowedLengths: "object",
      modFromBytes: "boolean"
    });
    const BITS = _getOwnOption(opts, "BITS");
    const sqrt = _getOwnOption(opts, "sqrt");
    const isLE2 = _getOwnOption(opts, "isLE");
    const allowedLengths = _getOwnOption(opts, "allowedLengths");
    const modFromBytes = _getOwnOption(opts, "modFromBytes");
    if (typeof BITS === "number")
      _nbitLength = BITS;
    if (typeof sqrt === "function")
      Object.defineProperty(this, "sqrt", { value: sqrt, enumerable: true });
    if (typeof isLE2 === "boolean")
      this.isLE = isLE2;
    if (allowedLengths)
      this._lengths = Object.freeze(allowedLengths.slice());
    if (typeof modFromBytes === "boolean")
      this._mod = modFromBytes;
    const { nBitLength, nByteLength } = nLength(ORDER, _nbitLength);
    if (nByteLength > 2048)
      throw new Error("invalid field: expected ORDER of <= 2048 bytes");
    this.ORDER = ORDER;
    this.BITS = nBitLength;
    this.BYTES = nByteLength;
    Object.freeze(this);
  }
  create(num) {
    return mod(num, this.ORDER);
  }
  isValid(num) {
    if (typeof num !== "bigint")
      throw new TypeError("invalid field element: expected bigint, got " + typeof num);
    return _0n2 <= num && num < this.ORDER;
  }
  is0(num) {
    return num === _0n2;
  }
  isValidNot0(num) {
    return !this.is0(num) && this.isValid(num);
  }
  isOdd(num) {
    return (num & _1n2) === _1n2;
  }
  neg(num) {
    return mod(-num, this.ORDER);
  }
  eql(lhs, rhs) {
    return lhs === rhs;
  }
  sqr(num) {
    return mod(num * num, this.ORDER);
  }
  add(lhs, rhs) {
    return mod(lhs + rhs, this.ORDER);
  }
  sub(lhs, rhs) {
    return mod(lhs - rhs, this.ORDER);
  }
  mul(lhs, rhs) {
    return mod(lhs * rhs, this.ORDER);
  }
  pow(num, power) {
    return pow(num, power, this.ORDER);
  }
  div(lhs, rhs) {
    return mod(lhs * invert(rhs, this.ORDER), this.ORDER);
  }
  sqrN(num) {
    return num * num;
  }
  addN(lhs, rhs) {
    return lhs + rhs;
  }
  subN(lhs, rhs) {
    return lhs - rhs;
  }
  mulN(lhs, rhs) {
    return lhs * rhs;
  }
  inv(num) {
    return invert(num, this.ORDER);
  }
  sqrt(num) {
    let sqrt = FIELD_SQRT.get(this);
    if (!sqrt)
      FIELD_SQRT.set(this, sqrt = FpSqrt(this.ORDER));
    return sqrt(this, num);
  }
  toBytes(num) {
    return this.isLE ? numberToBytesLE(num, this.BYTES) : numberToBytesBE(num, this.BYTES);
  }
  fromBytes(bytes, skipValidation = false) {
    abytes2(bytes);
    abool2(skipValidation, "skipValidation");
    const { _lengths: allowedLengths, BYTES, isLE: isLE2, ORDER, _mod: modFromBytes } = this;
    if (allowedLengths) {
      if (bytes.length < 1 || !allowedLengths.includes(bytes.length) || bytes.length > BYTES) {
        throw new Error("Field.fromBytes: expected " + allowedLengths + " bytes, got " + bytes.length);
      }
      const padded = new Uint8Array(BYTES);
      padded.set(bytes, isLE2 ? 0 : padded.length - bytes.length);
      bytes = padded;
    }
    if (bytes.length !== BYTES)
      throw new Error("Field.fromBytes: expected " + BYTES + " bytes, got " + bytes.length);
    let scalar = isLE2 ? bytesToNumberLE(bytes) : bytesToNumberBE(bytes);
    if (modFromBytes)
      scalar = mod(scalar, ORDER);
    if (!skipValidation) {
      if (!this.isValid(scalar))
        throw new Error("invalid field element: outside of range 0..ORDER");
    }
    return scalar;
  }
  invertBatch(lst) {
    return FpInvertBatch(this, lst, true);
  }
  cmov(a, b, condition) {
    abool2(condition, "condition");
    return condition ? b : a;
  }
};
function Field(ORDER, opts = {}) {
  Object.freeze(_Field.prototype);
  return new _Field(ORDER, opts);
}

var _0n3 = BigInt(0);
var _1n3 = BigInt(1);
var _4n2 = BigInt(4);
var BLIND_BYTES = 16;
var BLIND_BITS = 128;
var FW_WINDOW = 5;
var TABLE_BYTES_MAX = (() => 2 ** 31)();
function validatePointCons(Point) {
  const pc = Point;
  if (typeof pc !== "function")
    throw new TypeError('"Point" expected constructor, got type=' + typeof Point);
  afunction(pc.fromAffine, "Point.fromAffine");
  afunction(pc.fromBytes, "Point.fromBytes");
  afunction(pc.fromHex, "Point.fromHex");
  aobject(pc.BASE, "Point.BASE");
  aobject(pc.ZERO, "Point.ZERO");
  validateField(pc.Fp);
  validateField(pc.Fn);
}
function normalizeZ(c, points) {
  validatePointCons(c);
  validateMSMPoints(points, c);
  const invertedZs = FpInvertBatch(c.Fp, points.map((p) => p.Z));
  return points.map((p, i) => c.fromAffine(p.toAffine(invertedZs[i])));
}
function validateW(W, bits, min = 1) {
  anumber2(W, "windowSize");
  if (W < min || W > bits)
    throw new RangeError("invalid window size, expected [" + min + ".." + bits + "], got W=" + W);
}
function validateTableBytes(numPoints, fpBytes) {
  const bytes = numPoints * (4 * fpBytes + 128);
  if (bytes > TABLE_BYTES_MAX)
    throw new RangeError("invalid window size: table would need ~" + Math.ceil(bytes / 2 ** 20) + " MiB, max " + TABLE_BYTES_MAX / 2 ** 20 + " MiB");
}
function probeRandomBytes(randomBytes4, length) {
  if (randomBytes4 === void 0)
    return void 0;
  afunction(randomBytes4, "randomBytes");
  try {
    const probe = randomBytes4(length);
    if (!isBytes2(probe) || probe.length !== length)
      return void 0;
  } catch {
    return void 0;
  }
  return randomBytes4;
}
function validateMSMPoints(points, c) {
  aarray(points, "points");
  points.forEach((p, i) => {
    if (!(p instanceof c))
      throw new Error("invalid point at index " + i);
  });
}
function validateMSMScalars(scalars, field, maxScalar) {
  if (!Array.isArray(scalars))
    throw new Error("array of scalars expected");
  scalars.forEach((s, i) => {
    const ok = maxScalar === void 0 ? field.isValid(s) : isPosBig(s) && s < maxScalar;
    if (!ok)
      throw new Error("invalid scalar at index " + i);
  });
}
var pointWindowSizes = new WeakMap();
function getWindowSize(P) {
  return pointWindowSizes.get(P) || 1;
}
function oddMultiples(p, size) {
  const dbl = p.double();
  const t = [p];
  for (let j = 1; j < size; j++)
    t.push(t[j - 1].add(dbl));
  return t;
}
function wnafDigits(n, W) {
  const size = 2 ** W;
  const half = size / 2;
  const mask = BigInt(size - 1);
  const d = [];
  while (n > _0n3) {
    let w = 0;
    if (n & _1n3) {
      w = Number(n & mask);
      if (w >= half)
        w -= size;
      n -= BigInt(w);
    }
    d.push(w);
    n >>= _1n3;
  }
  return d;
}
function signedWindowDigits(n, W, windows) {
  const size = 2 ** W;
  const half = size / 2;
  const mask = BigInt(size - 1);
  const shiftBy = BigInt(W);
  const d = [];
  for (let w = 0; w < windows; w++) {
    let v = Number(n & mask);
    n >>= shiftBy;
    if (v > half) {
      v -= size;
      n += _1n3;
    }
    d.push(v);
  }
  if (n !== _0n3)
    throw new Error("invalid wnaf");
  return d;
}
function wnafWalk(zero, tables, digits) {
  let max = 0;
  for (const d of digits)
    max = Math.max(max, d.length);
  let acc = zero;
  for (let bit = max - 1; bit >= 0; bit--) {
    if (bit !== max - 1)
      acc = acc.double();
    for (let i = 0; i < digits.length; i++) {
      const w = digits[i][bit];
      if (w) {
        const item = tables[i][Math.abs(w) - 1 >> 1];
        acc = acc.add(w < 0 ? item.negate() : item);
      }
    }
  }
  return acc;
}
var ScalarMultiplier = class {
  Point;
  BASE;
  ZERO;
  randomBytes;
  wnafPrecomputes = new WeakMap();
  baseCanBeBlinded;
  bits;
  constructor(Point, randomBytes4) {
    validatePointCons(Point);
    this.randomBytes = probeRandomBytes(randomBytes4, BLIND_BYTES);
    this.Point = Point;
    this.BASE = Point.BASE;
    this.ZERO = Point.ZERO;
    this.bits = Point.Fn.BITS;
  }
  buildWnafTable(point, W, bits) {
    const windows = Math.ceil(bits / W) + 1;
    const half = 2 ** (W - 1);
    const comp = [];
    let base = point;
    for (let w = 0; w < windows; w++) {
      let acc = base;
      for (let i = 0; i < half; i++) {
        comp.push(acc);
        acc = acc.add(base);
      }
      base = comp[comp.length - 1].double();
    }
    return { W, bits, windows, comp };
  }
  wnafCachedCT(precomputes, n) {
    const { W, windows, comp } = precomputes;
    const half = 2 ** (W - 1);
    const digits = signedWindowDigits(n, W, windows);
    let p = this.ZERO;
    let f = this.BASE;
    for (let w = 0; w < windows; w++) {
      const digit = digits[w];
      const start = w * half;
      const idx = Math.abs(digit) - 1;
      let sel = comp[start];
      for (let i = 1; i < half; i++)
        sel = i === idx ? comp[start + i] : sel;
      const neg = sel.negate();
      if (digit === 0)
        f = f.add(comp[start]);
      else
        p = p.add(digit < 0 ? neg : sel);
    }
    return { p, f };
  }
  getWnafPrecomputes(W, point, bits, transform) {
    let entries = this.wnafPrecomputes.get(point);
    let comp = entries?.find((entry) => entry.W === W && entry.bits === bits);
    if (!comp) {
      comp = this.buildWnafTable(point, W, bits);
      if (typeof transform === "function")
        comp = { ...comp, comp: transform(comp.comp) };
      if (!entries) {
        entries = [];
        this.wnafPrecomputes.set(point, entries);
      }
      entries.push(comp);
    }
    return comp;
  }
  assertPoint(point) {
    if (!(point instanceof this.Point))
      throw new TypeError('"point" expected Point instance, got type=' + typeof point);
  }
  validateMulInput(point, scalar) {
    this.assertPoint(point);
    if (!inRange(scalar, _1n3, this.Point.Fn.ORDER))
      throw new Error("invalid scalar");
  }
  runCT(point, n, bits, transform) {
    const W = getWindowSize(point);
    if (W === 1)
      return this.fixedWindowCT(point, n, bits);
    return this.wnafCachedCT(this.getWnafPrecomputes(W, point, bits, transform), n);
  }
  mulCT(point, scalar, transform) {
    this.validateMulInput(point, scalar);
    return this.runCT(point, scalar, this.bits, transform);
  }
  mulCTBlinded(point, scalar, transform) {
    this.validateMulInput(point, scalar);
    if (this.randomBytes === void 0)
      throw new Error("randomBytes is required for scalar blinding");
    const bits = this.Point.Fn.BITS + BLIND_BITS;
    const blind = this.randomBytes(BLIND_BYTES);
    if (!isBytes2(blind) || blind.length !== BLIND_BYTES)
      throw new Error("randomBytes returned invalid byte array");
    blind[0] = blind[0] & 63 | 128;
    const n = scalar + bytesToNumberBE(blind) * this.Point.Fn.ORDER;
    return this.runCT(point, n, bits, transform);
  }
  fixedWindowCT(point, n, bits) {
    const W = FW_WINDOW;
    const size = 1 << W;
    const mask = bitMask(W);
    const table = new Array(size);
    table[0] = this.ZERO;
    for (let i = 1; i < size; i++)
      table[i] = table[i - 1].add(point);
    const windows = Math.ceil(bits / W);
    let acc = this.ZERO;
    for (let window = windows - 1; window >= 0; window--) {
      if (window !== windows - 1)
        for (let d = 0; d < W; d++)
          acc = acc.double();
      const digit = Number(n >> BigInt(window * W) & mask);
      let sel = table[0];
      for (let i = 1; i < size; i++)
        sel = i === digit ? table[i] : sel;
      acc = acc.add(sel);
    }
    return { p: acc, f: acc };
  }
  shouldBlind(point, cofactor) {
    if (this.randomBytes === void 0)
      return false;
    if (cofactor === _1n3)
      return true;
    if (point !== this.BASE)
      return false;
    if (this.baseCanBeBlinded === void 0)
      this.baseCanBeBlinded = this.mulUnsafe(this.BASE, this.Point.Fn.ORDER).is0();
    return this.baseCanBeBlinded;
  }
  mulSecret(point, scalar, cofactor, transform) {
    return this.shouldBlind(point, cofactor) ? this.mulCTBlinded(point, scalar, transform) : this.mulCT(point, scalar, transform);
  }
  mulUnsafe(point, scalar, transform) {
    this.assertPoint(point);
    if (!isPosBig(scalar))
      throw new Error("invalid scalar");
    const W = getWindowSize(point);
    if (W === 1 || scalar >= this.Point.Fn.ORDER)
      return mulAddUnsafe(this.Point, [point], [scalar], true);
    const precomputes = this.getWnafPrecomputes(W, point, this.bits, transform);
    return this.wnafCachedCT(precomputes, scalar).p;
  }
  setWindowSize(point, W) {
    this.assertPoint(point);
    validateW(W, this.bits);
    const windows = Math.ceil((this.bits + BLIND_BITS) / W) + 1;
    validateTableBytes(windows * 2 ** (W - 1), this.Point.Fp.BYTES);
    pointWindowSizes.set(point, W);
    this.wnafPrecomputes.delete(point);
  }
  hasWindowSize(point) {
    return getWindowSize(point) !== 1;
  }
};
function mulAddUnsafe(c, points, scalars, allowOversized = false) {
  validatePointCons(c);
  validateMSMPoints(points, c);
  abool2(allowOversized, "allowOversized");
  validateMSMScalars(scalars, c.Fn, allowOversized ? c.Fn.ORDER ** _4n2 : void 0);
  if (points.length !== scalars.length)
    throw new Error("arrays of points and scalars must have equal length");
  const tables = points.map((p) => oddMultiples(p, 4));
  const digits = scalars.map((n) => wnafDigits(n, 4));
  return wnafWalk(c.ZERO, tables, digits);
}
function createField(order, field, isLE2) {
  if (field) {
    if (field.ORDER !== order)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    validateField(field);
    return field;
  } else {
    return Field(order, { isLE: isLE2 });
  }
}
function createCurveFields(type, CURVE, curveOpts = {}, FpFnLE) {
  if (type !== "weierstrass" && type !== "edwards")
    throw new Error('expected curve type "weierstrass" or "edwards"');
  if (FpFnLE === void 0)
    FpFnLE = type === "edwards";
  if (!CURVE || typeof CURVE !== "object")
    throw new Error(`expected valid ${type} CURVE object`);
  validateObject(curveOpts);
  const _b = type === "weierstrass" ? "b" : "d";
  const own = {};
  for (const p of ["p", "n", "h", "Gx", "Gy", "a", _b]) {
    const val = _getOwnOption(CURVE, p);
    if (val !== void 0)
      own[p] = val;
  }
  for (const p of ["p", "n", "h"]) {
    const val = own[p];
    if (!(isPosBig(val) && val !== _0n3))
      throw new Error(`CURVE.${p} must be positive bigint`);
  }
  const Fp2 = createField(own.p, _getOwnOption(curveOpts, "Fp"), FpFnLE);
  const Fn = createField(own.n, _getOwnOption(curveOpts, "Fn"), FpFnLE);
  for (const p of ["Gx", "Gy", "a", _b]) {
    if (!Fp2.isValid(own[p]))
      throw new Error(`CURVE.${p} must be valid field element of CURVE.Fp`);
  }
  CURVE = Object.freeze({ ...CURVE, ...own });
  return { CURVE, Fp: Fp2, Fn };
}
function createKeygen(randomSecretKey, getPublicKey) {
  return function keygen(seed) {
    const secretKey = randomSecretKey(seed);
    return { secretKey, publicKey: getPublicKey(secretKey) };
  };
}

var _0n4 = BigInt(0);
var _1n4 = BigInt(1);
var _2n2 = BigInt(2);
var _4n3 = BigInt(4);
var _8n2 = BigInt(8);
function isEdValidXY(Fp2, CURVE, x, y) {
  const x2 = Fp2.sqr(x);
  const y2 = Fp2.sqr(y);
  const left = Fp2.add(Fp2.mul(CURVE.a, x2), y2);
  const right = Fp2.add(Fp2.ONE, Fp2.mul(CURVE.d, Fp2.mul(x2, y2)));
  return Fp2.eql(left, right);
}
function edwards(params, extraOpts = {}) {
  validateObject(extraOpts, {}, { FpFnLE: "boolean" }, "extraOpts");
  const opts = extraOpts;
  const validated = createCurveFields("edwards", params, opts, _getOwnOption(opts, "FpFnLE"));
  const { Fp: Fp2, Fn } = validated;
  let CURVE = validated.CURVE;
  const { h: cofactor } = CURVE;
  if (FpLegendre(Fp2, CURVE.a) !== 1)
    throw new Error("edwards: CURVE.a must be a square in Fp for complete addition formulas");
  if (FpLegendre(Fp2, CURVE.d) !== -1)
    throw new Error("edwards: CURVE.d must be a non-square in Fp for complete addition formulas");
  validateObject(opts, {}, { uvRatio: "function", randomBytes: "function" });
  const randomBytes4 = _getOwnOption(opts, "randomBytes") ?? randomBytes2;
  const uvRatioOpt = _getOwnOption(opts, "uvRatio");
  const MASK = _2n2 << BigInt(Fp2.BYTES * 8) - _1n4;
  if (!Fp2.isLE)
    throw new RangeError("edwards: Fp must be little-endian");
  if (Fp2.ORDER >= MASK >> _1n4)
    throw new RangeError("edwards: Fp needs a spare top bit for the sign of x, use wider Fp");
  function isOdd(n) {
    if (!Fp2.isOdd)
      throw new Error("Field does not have .isOdd()");
    return Fp2.isOdd(n);
  }
  const uvRatio2 = uvRatioOpt === void 0 ? (u, v) => {
    try {
      return { isValid: true, value: Fp2.sqrt(Fp2.div(u, v)) };
    } catch (e) {
      return { isValid: false, value: _0n4 };
    }
  } : uvRatioOpt;
  if (!isEdValidXY(Fp2, CURVE, CURVE.Gx, CURVE.Gy))
    throw new Error("bad curve params: generator point");
  const mulA = Fp2.eql(CURVE.a, Fp2.neg(Fp2.ONE)) ? (x) => Fp2.neg(x) : Fp2.eql(CURVE.a, Fp2.ONE) ? (x) => x : (x) => Fp2.mul(CURVE.a, x);
  function acoord(title, n, banZero = false) {
    const min = banZero ? _1n4 : _0n4;
    aInRange("coordinate " + title, n, min, Fp2.ORDER);
    return n;
  }
  function aedpoint(other) {
    if (!(other instanceof Point))
      throw new Error("EdwardsPoint expected");
  }
  class Point {
    static BASE = new Point(CURVE.Gx, CURVE.Gy, Fp2.ONE, Fp2.mul(CURVE.Gx, CURVE.Gy));
    static ZERO = new Point(Fp2.ZERO, Fp2.ONE, Fp2.ONE, Fp2.ZERO);
    static Fp = Fp2;
    static Fn = Fn;
    X;
    Y;
    Z;
    T;
    constructor(X, Y, Z, T) {
      this.X = acoord("x", X);
      this.Y = acoord("y", Y);
      this.Z = acoord("z", Z, true);
      this.T = acoord("t", T);
      Object.freeze(this);
    }
    static CURVE() {
      return CURVE;
    }
    static fromAffine(p) {
      if (p instanceof Point)
        throw new Error("extended point not allowed");
      const { x, y } = p || {};
      acoord("x", x);
      acoord("y", y);
      return new Point(x, y, Fp2.ONE, Fp2.mul(x, y));
    }
    static fromBytes(bytes, zip215 = false) {
      const len = Fp2.BYTES;
      const { a, d } = CURVE;
      bytes = copyBytes(abytes2(bytes, len, "point"));
      abool2(zip215, "zip215");
      const normed = copyBytes(bytes);
      const lastByte = bytes[len - 1];
      normed[len - 1] = lastByte & ~128;
      const y = bytesToNumberLE(normed);
      const max = zip215 ? MASK : Fp2.ORDER;
      aInRange("point.y", y, _0n4, max);
      const y2 = Fp2.sqr(y);
      const u = Fp2.sub(y2, Fp2.ONE);
      const v = Fp2.sub(Fp2.mulN(d, y2), a);
      let { isValid, value: x } = uvRatio2(u, v);
      if (!isValid)
        throw new RangeError("bad point: invalid y coordinate");
      const isXOdd = isOdd(x);
      const isLastByteOdd = (lastByte & 128) !== 0;
      if (!zip215 && Fp2.is0(x) && isLastByteOdd)
        throw new RangeError("bad point: x=0 and x_0=1");
      if (isLastByteOdd !== isXOdd)
        x = Fp2.neg(x);
      return Point.fromAffine({ x, y: zip215 ? Fp2.create(y) : y });
    }
    static fromHex(hex, zip215 = false) {
      return Point.fromBytes(hexToBytes2(hex), zip215);
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    precompute(windowSize = 6, isLazy = true) {
      abool2(isLazy, "isLazy");
      wnaf.setWindowSize(this, windowSize);
      if (!isLazy)
        this.multiply(_2n2);
      return this;
    }
    assertValidity() {
      const p = this;
      const { a, d } = CURVE;
      if (p.is0())
        throw new RangeError("bad point: ZERO");
      const { X, Y, Z, T } = p;
      const X2 = Fp2.sqr(X);
      const Y2 = Fp2.sqr(Y);
      const Z2 = Fp2.sqr(Z);
      const Z4 = Fp2.sqr(Z2);
      const aX2 = Fp2.mul(X2, a);
      const left = Fp2.mul(Fp2.add(aX2, Y2), Z2);
      const right = Fp2.add(Z4, Fp2.mul(d, Fp2.mul(X2, Y2)));
      if (!Fp2.eql(left, right))
        throw new RangeError("bad point: equation left != right (1)");
      const XY = Fp2.mul(X, Y);
      const ZT = Fp2.mul(Z, T);
      if (!Fp2.eql(XY, ZT))
        throw new RangeError("bad point: equation left != right (2)");
    }
    equals(other) {
      aedpoint(other);
      const { X: X1, Y: Y1, Z: Z1 } = this;
      const { X: X2, Y: Y2, Z: Z2 } = other;
      const X1Z2 = Fp2.mul(X1, Z2);
      const X2Z1 = Fp2.mul(X2, Z1);
      const Y1Z2 = Fp2.mul(Y1, Z2);
      const Y2Z1 = Fp2.mul(Y2, Z1);
      return Fp2.eql(X1Z2, X2Z1) && Fp2.eql(Y1Z2, Y2Z1);
    }
    is0() {
      return this.equals(Point.ZERO);
    }
    negate() {
      return new Point(Fp2.neg(this.X), this.Y, this.Z, Fp2.neg(this.T));
    }
    double() {
      const { X: X1, Y: Y1, Z: Z1 } = this;
      const A = Fp2.sqr(X1);
      const B = Fp2.sqr(Y1);
      const C = Fp2.mul(Fp2.sqr(Z1), _2n2);
      const D = mulA(A);
      const x1y1 = Fp2.addN(X1, Y1);
      const E = Fp2.sub(Fp2.subN(Fp2.sqr(x1y1), A), B);
      const G = Fp2.addN(D, B);
      const F = Fp2.subN(G, C);
      const H = Fp2.subN(D, B);
      const X3 = Fp2.mul(E, F);
      const Y3 = Fp2.mul(G, H);
      const T3 = Fp2.mul(E, H);
      const Z3 = Fp2.mul(F, G);
      return new Point(X3, Y3, Z3, T3);
    }
    add(other) {
      aedpoint(other);
      const { d } = CURVE;
      const { X: X1, Y: Y1, Z: Z1, T: T1 } = this;
      const { X: X2, Y: Y2, Z: Z2, T: T2 } = other;
      const A = Fp2.mul(X1, X2);
      const B = Fp2.mul(Y1, Y2);
      const C = Fp2.mul(Fp2.mulN(T1, d), T2);
      const D = Fp2.mul(Z1, Z2);
      const E = Fp2.sub(Fp2.subN(Fp2.mulN(Fp2.addN(X1, Y1), Fp2.addN(X2, Y2)), A), B);
      const F = Fp2.subN(D, C);
      const G = Fp2.addN(D, C);
      const H = Fp2.sub(B, mulA(A));
      const X3 = Fp2.mul(E, F);
      const Y3 = Fp2.mul(G, H);
      const T3 = Fp2.mul(E, H);
      const Z3 = Fp2.mul(F, G);
      return new Point(X3, Y3, Z3, T3);
    }
    subtract(other) {
      aedpoint(other);
      return this.add(other.negate());
    }
    multiply(scalar) {
      if (!Fn.isValidNot0(scalar))
        throw new RangeError("invalid scalar: expected 1 <= sc < curve.n");
      const { p, f } = wnaf.mulSecret(this, scalar, cofactor, normalize);
      return normalize([p, f])[0];
    }
    multiplyUnsafe(scalar) {
      if (!Fn.isValid(scalar))
        throw new RangeError("invalid scalar: expected 0 <= sc < curve.n");
      if (scalar === _0n4)
        return Point.ZERO;
      if (this.is0() || scalar === _1n4)
        return this;
      return wnaf.mulUnsafe(this, scalar, normalize);
    }
    isSmallOrder() {
      return this.clearCofactor().is0();
    }
    isTorsionFree() {
      return wnaf.mulUnsafe(this, CURVE.n).is0();
    }
    toAffine(invertedZ) {
      const p = this;
      let iz = invertedZ;
      if (iz != null && typeof iz !== "bigint")
        throw new TypeError('"invertedZ" expected bigint, got type=' + typeof iz);
      const { X, Y, Z } = p;
      const is0 = p.is0();
      if (iz == null)
        iz = is0 ? Fp2.create(_8n2) : Fp2.inv(Z);
      const x = Fp2.mul(X, iz);
      const y = Fp2.mul(Y, iz);
      const zz = Fp2.mul(Z, iz);
      if (is0)
        return { x: Fp2.ZERO, y: Fp2.ONE };
      if (!Fp2.eql(zz, Fp2.ONE))
        throw new Error("invZ was invalid");
      return { x, y };
    }
    clearCofactor() {
      if (cofactor === _1n4)
        return this;
      if (cofactor === _2n2)
        return this.double();
      if (cofactor === _4n3)
        return this.double().double();
      if (cofactor === _8n2)
        return this.double().double().double();
      return this.multiplyUnsafe(cofactor);
    }
    toBytes() {
      const { x, y } = this.toAffine();
      const bytes = Fp2.toBytes(y);
      bytes[bytes.length - 1] |= isOdd(x) ? 128 : 0;
      return bytes;
    }
    toHex() {
      return bytesToHex2(this.toBytes());
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  }
  const normalize = (points) => normalizeZ(Point, points);
  const wnaf = new ScalarMultiplier(Point, randomBytes4);
  if (wnaf.bits >= 6)
    Point.BASE.precompute(6);
  Object.freeze(Point.prototype);
  Object.freeze(Point);
  return Point;
}
function eddsa(Point, cHash, eddsaOpts = {}) {
  validatePointCons(Point);
  if (typeof cHash !== "function")
    throw new Error('"hash" function param is required');
  const hash = cHash;
  const opts = eddsaOpts;
  validateObject(opts, {}, {
    adjustScalarBytes: "function",
    randomBytes: "function",
    domain: "function",
    prehash: "function",
    zip215: "boolean",
    mapToCurve: "function",
    toMontgomery: "function",
    toMontgomerySecret: "function"
  });
  const prehash = _getOwnOption(opts, "prehash");
  const { BASE, Fp: Fp2, Fn } = Point;
  if (!Fn.isLE)
    throw new RangeError("eddsa: Fn must be little-endian");
  const outputLen = hash.outputLen;
  const expectedLen = 2 * Fp2.BYTES;
  if (outputLen !== void 0) {
    asafenumber(outputLen, "hash.outputLen");
    if (outputLen !== expectedLen)
      throw new Error(`hash.outputLen must be ${expectedLen}, got ${outputLen}`);
  }
  const randomBytes4 = _getOwnOption(opts, "randomBytes") ?? randomBytes2;
  const toMontgomery2 = _getOwnOption(opts, "toMontgomery");
  const toMontgomerySecret2 = _getOwnOption(opts, "toMontgomerySecret");
  const adjustScalarBytesOpt = _getOwnOption(opts, "adjustScalarBytes");
  const adjustScalarBytes2 = adjustScalarBytesOpt === void 0 ? (bytes) => bytes : adjustScalarBytesOpt;
  const domainOpt = _getOwnOption(opts, "domain");
  const domain = domainOpt === void 0 ? (data, ctx, phflag) => {
    abool2(phflag, "phflag");
    if (ctx.length || phflag)
      throw new Error("Contexts/pre-hash are not supported");
    return data;
  } : domainOpt;
  function modN_LE(hash2) {
    return Fn.create(bytesToNumberLE(hash2));
  }
  function getPrivateScalar(key) {
    const len = lengths.secretKey;
    abytes2(key, lengths.secretKey, "secretKey");
    const hashed = abytes2(hash(key), 2 * len, "hashedSecretKey");
    const head = adjustScalarBytes2(hashed.slice(0, len));
    const prefix = hashed.slice(len, 2 * len);
    const scalar = modN_LE(head);
    return { head, prefix, scalar };
  }
  function getExtendedPublicKey(secretKey) {
    const { head, prefix, scalar } = getPrivateScalar(secretKey);
    const point = BASE.multiply(scalar);
    const pointBytes = point.toBytes();
    return { head, prefix, scalar, point, pointBytes };
  }
  function getPublicKey(secretKey) {
    return getExtendedPublicKey(secretKey).pointBytes;
  }
  function hashDomainToScalar(context = Uint8Array.of(), ...msgs) {
    const msg = concatBytes2(...msgs);
    return modN_LE(hash(domain(msg, abytes2(context, void 0, "context"), !!prehash)));
  }
  function sign(msg, secretKey, options = {}) {
    validateObject(options, {}, {}, "options");
    msg = copyBytes(abytes2(msg, void 0, "message"));
    let context = _getOwnOption(options, "context");
    if (context !== void 0)
      context = copyBytes(abytes2(context, void 0, "context"));
    if (prehash)
      msg = prehash(msg);
    const { prefix, scalar, pointBytes } = getExtendedPublicKey(secretKey);
    const r = hashDomainToScalar(context, prefix, msg);
    const R = BASE.multiply(r).toBytes();
    const k = hashDomainToScalar(context, R, pointBytes, msg);
    const s = Fn.create(r + k * scalar);
    if (!Fn.isValid(s))
      throw new Error("sign failed: invalid s");
    const rs = concatBytes2(R, Fn.toBytes(s));
    return abytes2(rs, lengths.signature, "result");
  }
  const verifyOpts = {
    zip215: _getOwnOption(opts, "zip215")
  };
  function verify(sig, msg, publicKey, options = verifyOpts) {
    validateObject(options);
    const context = _getOwnOption(options, "context");
    const zip215Option = _getOwnOption(options, "zip215");
    const zip215 = zip215Option === void 0 ? !!verifyOpts.zip215 : zip215Option;
    const len = lengths.signature;
    sig = copyBytes(abytes2(sig, len, "signature"));
    msg = abytes2(msg, void 0, "message");
    publicKey = copyBytes(abytes2(publicKey, lengths.publicKey, "publicKey"));
    if (zip215 !== void 0)
      abool2(zip215, "zip215");
    domain(Uint8Array.of(), context === void 0 ? Uint8Array.of() : abytes2(context, void 0, "context"), !!prehash);
    if (prehash)
      msg = prehash(msg);
    const mid = len / 2;
    const r = sig.subarray(0, mid);
    const s = bytesToNumberLE(sig.subarray(mid, len));
    let A, R, SB;
    try {
      A = Point.fromBytes(publicKey, zip215);
      R = Point.fromBytes(r, zip215);
      SB = BASE.multiplyUnsafe(s);
    } catch (error) {
      return false;
    }
    if (!zip215 && A.isSmallOrder())
      return false;
    const k = hashDomainToScalar(context, r, publicKey, msg);
    const RkA = R.add(A.multiplyUnsafe(k));
    return RkA.subtract(SB).clearCofactor().is0();
  }
  const _size = Fp2.BYTES;
  const lengths = {
    secretKey: _size,
    publicKey: _size,
    signature: 2 * _size,
    seed: _size
  };
  function randomSecretKey(seed) {
    seed = seed === void 0 ? randomBytes4(lengths.seed) : seed;
    return abytes2(seed, lengths.seed, "seed");
  }
  function isValidSecretKey(key) {
    return isBytes2(key) && key.length === lengths.secretKey;
  }
  function isValidPublicKey(key, zip215) {
    if (zip215 !== void 0)
      abool2(zip215, "zip215");
    try {
      return !!Point.fromBytes(key, zip215 === void 0 ? verifyOpts.zip215 : zip215);
    } catch (error) {
      return false;
    }
  }
  const utils = {
    getExtendedPublicKey,
    randomSecretKey,
    isValidSecretKey,
    isValidPublicKey,
    toMontgomery(publicKey) {
      if (toMontgomery2 === void 0)
        throw new Error("Montgomery conversion is not supported for this curve");
      return toMontgomery2(Point.fromBytes(publicKey));
    },
    toMontgomerySecret(secretKey) {
      if (toMontgomerySecret2 === void 0)
        throw new Error("Montgomery conversion is not supported for this curve");
      return toMontgomerySecret2(secretKey);
    }
  };
  Object.freeze(lengths);
  Object.freeze(utils);
  return Object.freeze({
    keygen: createKeygen(randomSecretKey, getPublicKey),
    getPublicKey,
    sign,
    verify,
    utils,
    Point,
    lengths
  });
}

var _1n5 = BigInt(1);
var _2n3 = BigInt(2);
var _5n2 = BigInt(5);
var _8n3 = BigInt(8);
var ed25519_CURVE_p = BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffed");
var ed25519_CURVE = (() => ({
  p: ed25519_CURVE_p,
  n: BigInt("0x1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3ed"),
  h: _8n3,
  a: BigInt("0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffec"),
  d: BigInt("0x52036cee2b6ffe738cc740797779e89800700a4d4141d8ab75eb4dca135978a3"),
  Gx: BigInt("0x216936d3cd6e53fec0a4e231fdd6dc5c692cc7609525a7b2c9562d608f25d51a"),
  Gy: BigInt("0x6666666666666666666666666666666666666666666666666666666666666658")
}))();
function ed25519_pow_2_252_3(x) {
  const _10n = BigInt(10), _20n = BigInt(20), _40n = BigInt(40), _80n = BigInt(80);
  const P = ed25519_CURVE_p;
  const x2 = x * x % P;
  const b2 = x2 * x % P;
  const b4 = pow2(b2, _2n3, P) * b2 % P;
  const b5 = pow2(b4, _1n5, P) * x % P;
  const b10 = pow2(b5, _5n2, P) * b5 % P;
  const b20 = pow2(b10, _10n, P) * b10 % P;
  const b40 = pow2(b20, _20n, P) * b20 % P;
  const b80 = pow2(b40, _40n, P) * b40 % P;
  const b160 = pow2(b80, _80n, P) * b80 % P;
  const b240 = pow2(b160, _80n, P) * b80 % P;
  const b250 = pow2(b240, _10n, P) * b10 % P;
  const pow_p_5_8 = pow2(b250, _2n3, P) * x % P;
  return { pow_p_5_8, b2 };
}
function adjustScalarBytes(bytes) {
  bytes[0] &= 248;
  bytes[31] &= 127;
  bytes[31] |= 64;
  return bytes;
}
var ED25519_SQRT_M1 = BigInt("19681161376707505956807079304988542015446066515923890162744021073123829784752");
function uvRatio(u, v) {
  const P = ed25519_CURVE_p;
  const v3 = mod(v * v * v, P);
  const v7 = mod(v3 * v3 * v, P);
  const pow3 = ed25519_pow_2_252_3(u * v7).pow_p_5_8;
  let x = mod(u * v3 * pow3, P);
  const vx2 = mod(v * x * x, P);
  const root1 = x;
  const root2 = mod(x * ED25519_SQRT_M1, P);
  const useRoot1 = vx2 === u;
  const useRoot2 = vx2 === mod(-u, P);
  const noRoot = vx2 === mod(-u * ED25519_SQRT_M1, P);
  if (useRoot1)
    x = root1;
  if (useRoot2 || noRoot)
    x = root2;
  if (isNegativeLE(x, P))
    x = mod(-x, P);
  return { isValid: useRoot1 || useRoot2, value: x };
}
var ed25519_Point = edwards(ed25519_CURVE, { uvRatio });
var Fp = (() => ed25519_Point.Fp)();
function toMontgomery(point) {
  const { y } = point;
  return Fp.toBytes(Fp.div(_1n5 + y, _1n5 - y));
}
function toMontgomerySecret(secretKey) {
  const size = ed25519_Point.Fp.BYTES;
  abytes(secretKey, size);
  return adjustScalarBytes(sha512(secretKey.subarray(0, size))).slice(0, size);
}
function ed(opts) {
  return eddsa(ed25519_Point, sha512, Object.assign({ adjustScalarBytes, toMontgomery, toMontgomerySecret, zip215: true }, opts));
}
var ed25519 = ed({});

var _HMAC = class {
  oHash;
  iHash;
  blockLen;
  outputLen;
  canXOF = false;
  finished = false;
  destroyed = false;
  constructor(hash, key) {
    ahash(hash);
    abytes(key, void 0, "key");
    this.iHash = hash.create();
    if (typeof this.iHash.update !== "function")
      throw new Error("expected Hash instance");
    this.blockLen = this.iHash.blockLen;
    this.outputLen = this.iHash.outputLen;
    const blockLen = this.blockLen;
    const pad2 = new Uint8Array(blockLen);
    let hashedKey;
    let oHash;
    try {
      if (key.length > blockLen) {
        const keyHash = hash.create();
        try {
          hashedKey = new Uint8Array(_checkOutputLength(keyHash.outputLen));
          keyHash.update(key).digestInto(hashedKey);
        } finally {
          keyHash.destroy();
        }
      }
      pad2.set(hashedKey ?? key);
      for (let i = 0; i < pad2.length; i++)
        pad2[i] ^= 54;
      this.iHash.update(pad2);
      this.oHash = oHash = hash.create();
      for (let i = 0; i < pad2.length; i++)
        pad2[i] ^= 54 ^ 92;
      oHash.update(pad2);
    } catch (error) {
      this.iHash.destroy();
      oHash?.destroy();
      throw error;
    } finally {
      clean(pad2);
      if (hashedKey)
        clean(hashedKey);
    }
  }
  update(buf) {
    aexists(this);
    this.iHash.update(buf);
    return this;
  }
  digestInto(out) {
    aexists(this);
    aoutput(out, this);
    this.finished = true;
    const buf = out.subarray(0, this.outputLen);
    this.iHash.digestInto(buf);
    this.oHash.update(buf);
    this.oHash.digestInto(buf);
    this.destroy();
  }
  digest() {
    aexists(this);
    return _digestOutput(this);
  }
  _cloneInto(to) {
    const existing = to;
    to ||= Object.create(Object.getPrototypeOf(this), {});
    const { oHash, iHash, finished, destroyed, blockLen, outputLen, canXOF } = this;
    to = to;
    to.finished = finished;
    to.destroyed = destroyed;
    to.blockLen = blockLen;
    to.outputLen = outputLen;
    to.canXOF = canXOF;
    to.oHash = oHash._cloneInto(existing?.oHash);
    to.iHash = iHash._cloneInto(existing?.iHash);
    return to;
  }
  clone() {
    return this._cloneInto();
  }
  destroy() {
    this.destroyed = true;
    this.oHash.destroy();
    this.iHash.destroy();
  }
};
var hmac = (() => {
  const hmac_ = ((hash, key, message) => _hashOnce(new _HMAC(hash, key), message));
  hmac_.create = (hash, key) => new _HMAC(hash, key);
  return hmac_;
})();

var abytesDoc = abytes;
var randomBytes3 = randomBytes;
function aobject2(value, title = "object") {
  if (value === null || typeof value !== "object" || Array.isArray(value) || Object.prototype.toString.call(value) !== "[object Object]")
    throw new TypeError(title === "object" ? "expected valid options object" : `"${title}" expected object, got type=${typeof value}`);
  return value;
}
function equalBytes(a, b) {
  a = abytes(a);
  b = abytes(b);
  if (a.length !== b.length)
    return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++)
    diff |= a[i] ^ b[i];
  return diff === 0;
}
function validateOpts(opts) {
  if (isBytes(opts))
    throw new TypeError('"opts" expected object, got Uint8Array');
  if (ArrayBuffer.isView(opts))
    throw new TypeError('"opts" expected object, got ArrayBuffer view');
  aobject2(opts, "opts");
}
var hasOwn2 = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
function getOwnOption(opts, key) {
  if (hasOwn2(opts, key))
    return opts[key];
  if (!(key in opts))
    return void 0;
  for (let p = Object.getPrototypeOf(opts); p !== null; p = Object.getPrototypeOf(p)) {
    if (!hasOwn2(p, key))
      continue;
    if (p === Object.prototype)
      return void 0;
    throw new TypeError(`"${key}" option must be an own property`);
  }
  return void 0;
}
var VER_OPT_KEYS = Object.freeze([
  "context"
]);
var SIG_OPT_KEYS = Object.freeze([
  "context",
  "extraEntropy"
]);
function checkOptKeys(opts, allowed) {
  validateOpts(opts);
  for (const k of Object.keys(opts)) {
    if (allowed.includes(k))
      continue;
    if (opts[k] === void 0)
      continue;
    throw new TypeError('unexpected option "' + String(k) + '"; expected one of: ' + allowed.join(", "));
  }
  const normalized = Object.create(null);
  for (const k of allowed) {
    const v = getOwnOption(opts, k);
    if (v !== void 0)
      normalized[k] = v;
  }
  return Object.freeze(normalized);
}
function validateVerOpts(opts, allowed = VER_OPT_KEYS) {
  const normalized = checkOptKeys(opts, allowed);
  if (normalized.context !== void 0)
    abytes(normalized.context, void 0, "opts.context");
  return normalized;
}
function validateSigOpts(opts, allowed = SIG_OPT_KEYS) {
  const normalized = checkOptKeys(opts, allowed);
  if (normalized.context !== void 0)
    abytes(normalized.context, void 0, "opts.context");
  if (normalized.extraEntropy !== false && normalized.extraEntropy !== void 0)
    abytes(normalized.extraEntropy, void 0, "opts.extraEntropy");
  return normalized;
}
function cleanBytes(...list) {
  for (const t of list) {
    if (Array.isArray(t))
      for (const b of t)
        b.fill(0);
    else
      t.fill(0);
  }
}
function getMask(bits) {
  anumber(bits, "bits");
  if (bits > 32)
    throw new RangeError('"bits" expected <= 32, got ' + bits);
  return bits === 32 ? 4294967295 : ~(-1 << bits) >>> 0;
}
var EMPTY = Uint8Array.of();
function getMessage(msg, ctx = EMPTY) {
  abytes(msg, void 0, "msg");
  abytes(ctx, void 0, "ctx");
  if (ctx.length > 255)
    throw new RangeError("context should be 255 bytes or less");
  return concatBytes(new Uint8Array([0, ctx.length]), ctx, msg);
}
var oidNistP = Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2]);
var XOF_OID_OUTPUT_LEN = (() => ({
  "060960864801650304020b": 32,
  "060960864801650304020c": 64
}))();
function checkHash(hash, requiredStrength = 0) {
  if (typeof hash !== "function" || typeof hash.create !== "function")
    throw new TypeError('"hash" expected hash function, got type=' + typeof hash);
  ahash(hash);
  anumber(requiredStrength, "requiredStrength");
  const oid = hash.oid;
  abytes(oid, void 0, "hash.oid");
  if (!equalBytes(oid.subarray(0, 10), oidNistP))
    throw new Error('"hash.oid" is invalid: expected NIST hash');
  const xofLen = XOF_OID_OUTPUT_LEN[bytesToHex(oid)];
  if (xofLen !== void 0 && hash.outputLen !== xofLen) {
    throw new Error("Pre-hash XOF output length must be " + xofLen + " bytes for this OID, got: " + hash.outputLen);
  }
  const collisionResistance = hash.outputLen * 8 / 2;
  if (requiredStrength > collisionResistance) {
    throw new Error("Pre-hash security strength too low: " + collisionResistance + ", required: " + requiredStrength);
  }
}
function getMessagePrehash(hash, msg, ctx = EMPTY) {
  checkHash(hash);
  abytes(msg, void 0, "msg");
  abytes(ctx, void 0, "ctx");
  if (ctx.length > 255)
    throw new RangeError("context should be 255 bytes or less");
  const { outputLen, oid } = hash;
  const hashed = abytes(hash(msg), outputLen, "hash(msg)");
  return concatBytes(new Uint8Array([1, ctx.length]), ctx, oid, hashed);
}

var INTERNAL_SIG_OPT_KEYS = Object.freeze(["extraEntropy"]);
var INTERNAL_VER_OPT_KEYS = Object.freeze([]);
var PARAMS = (() => Object.freeze({
  "128f": Object.freeze({ W: 16, N: 16, H: 66, D: 22, K: 33, A: 6, securityLevel: 128 }),
  "128s": Object.freeze({ W: 16, N: 16, H: 63, D: 7, K: 14, A: 12, securityLevel: 128 }),
  "192f": Object.freeze({ W: 16, N: 24, H: 66, D: 22, K: 33, A: 8, securityLevel: 192 }),
  "192s": Object.freeze({ W: 16, N: 24, H: 63, D: 7, K: 17, A: 14, securityLevel: 192 }),
  "256f": Object.freeze({ W: 16, N: 32, H: 68, D: 17, K: 35, A: 9, securityLevel: 256 }),
  "256s": Object.freeze({ W: 16, N: 32, H: 64, D: 8, K: 22, A: 14, securityLevel: 256 })
}))();
var AddressType = {
  WOTS: 0,
  WOTSPK: 1,
  HASHTREE: 2,
  FORSTREE: 3,
  FORSPK: 4,
  WOTSPRF: 5,
  FORSPRF: 6
};
var base2b = (outLen, b) => {
  const mask = getMask(b);
  return (bytes) => {
    const baseB = new Uint32Array(outLen);
    for (let out = 0, pos = 0, bits = 0, total = 0; out < outLen; out++) {
      while (bits < b) {
        total = total << 8 | bytes[pos++];
        bits += 8;
      }
      bits -= b;
      baseB[out] = total >>> bits & mask;
    }
    return baseB;
  };
};
var _1n6 = BigInt(1);
var _8n4 = BigInt(8);
var _0xffn = BigInt(255);
function getMaskBig(bits) {
  return (_1n6 << BigInt(bits)) - _1n6;
}
function bytesToBigIntBE(bytes, off, len) {
  let n = BigInt(0);
  for (let i = 0; i < len; i++)
    n = n << _8n4 | BigInt(bytes[off + i]);
  return n;
}
function copyN(dst, dstOff, src, srcOff, n) {
  for (let i = 0; i < n; i++)
    dst[dstOff + i] = src[srcOff + i];
}
function gen(opts, hashOpts_) {
  const hashOpts = hashOpts_;
  const { N, W, H, D, K, A, securityLevel } = opts;
  const getContext = hashOpts.getContext(opts);
  if (W !== 16)
    throw new Error("Unsupported Winternitz parameter");
  const WOTS_LOGW = 4;
  const WOTS_LEN1 = 8 * N / WOTS_LOGW;
  const WOTS_LEN2 = 3;
  const TREE_HEIGHT = Math.floor(H / D);
  const WOTS_LEN = WOTS_LEN1 + WOTS_LEN2;
  const WOTS_BYTES = WOTS_LEN * N;
  const AUTH_BYTES = TREE_HEIGHT * N;
  const FORS_TREE_BYTES = (A + 1) * N;
  const FORS_BYTES = K * FORS_TREE_BYTES;
  const HT_LAYER_BYTES = WOTS_BYTES + AUTH_BYTES;
  const SIG_LEN = N + FORS_BYTES + D * HT_LAYER_BYTES;
  const PK_LEN = 2 * N;
  const SK_LEN = 4 * N;
  const SEED_LEN = 3 * N;
  const isComp = hashOpts.isCompressed;
  const ADDR_BYTES = isComp ? 22 : 32;
  const OFFSET_LAYER = isComp ? 0 : 3;
  const OFFSET_TREE = isComp ? 1 : 8;
  const OFFSET_TYPE = isComp ? 9 : 19;
  const OFFSET_KP_ADDR2 = isComp ? 12 : 22;
  const OFFSET_KP_ADDR1 = isComp ? 13 : 23;
  const OFFSET_CHAIN_ADDR = isComp ? 17 : 27;
  const OFFSET_TREE_INDEX = isComp ? 18 : 28;
  const OFFSET_HASH_ADDR = isComp ? 21 : 31;
  const SUBTREE_LEN = OFFSET_TREE + 8;
  const WIDE_KP = TREE_HEIGHT > 8;
  const setTree = (addr, tree) => {
    let t = tree;
    for (let i = 7; i >= 0; i--, t >>= _8n4)
      addr[OFFSET_TREE + i] = Number(t & _0xffn);
  };
  const setIndex = (addr, index) => {
    addr[OFFSET_TREE_INDEX] = index >>> 24;
    addr[OFFSET_TREE_INDEX + 1] = index >>> 16;
    addr[OFFSET_TREE_INDEX + 2] = index >>> 8;
    addr[OFFSET_TREE_INDEX + 3] = index;
  };
  const setKeypair = (addr, kp) => {
    addr[OFFSET_KP_ADDR1] = kp;
    if (WIDE_KP)
      addr[OFFSET_KP_ADDR2] = kp >>> 8;
  };
  const copySubtree = (dst, src) => {
    for (let i = 0; i < SUBTREE_LEN; i++)
      dst[i] = src[i];
  };
  const copyKeypairAddr = (dst, src) => {
    copySubtree(dst, src);
    dst[OFFSET_KP_ADDR1] = src[OFFSET_KP_ADDR1];
    if (WIDE_KP)
      dst[OFFSET_KP_ADDR2] = src[OFFSET_KP_ADDR2];
  };
  const chainLengthsInto = (msg, out) => {
    let csum = 0;
    for (let i = 0, p = 0; i < N; i++) {
      const b = msg[i];
      const hi = b >>> 4;
      const lo = b & 15;
      out[p++] = hi;
      out[p++] = lo;
      csum += 30 - hi - lo;
    }
    out[WOTS_LEN1] = csum >>> 8 & 15;
    out[WOTS_LEN1 + 1] = csum >>> 4 & 15;
    out[WOTS_LEN1 + 2] = csum & 15;
  };
  const messageToIndices = base2b(K, A);
  const TREE_BITS = TREE_HEIGHT * (D - 1);
  const LEAF_BITS = TREE_HEIGHT;
  const MD_BYTES = Math.ceil(A * K / 8);
  const TREE_BYTES = Math.ceil(TREE_BITS / 8);
  const LEAF_BYTES = Math.ceil(TREE_HEIGHT / 8);
  const HASH_MSG_LEN = MD_BYTES + TREE_BYTES + LEAF_BYTES;
  const TREE_MASK = getMaskBig(TREE_BITS);
  const LEAF_MASK = getMask(LEAF_BITS);
  const TREE_HEIGHT_BIG = BigInt(TREE_HEIGHT);
  const hashMessage = (R, pk, msg, context) => {
    const digest = context.Hmsg(R, pk, msg, HASH_MSG_LEN);
    const md = digest.subarray(0, MD_BYTES);
    const tree = bytesToBigIntBE(digest, MD_BYTES, TREE_BYTES) & TREE_MASK;
    const leafIdx = Number(bytesToBigIntBE(digest, MD_BYTES + TREE_BYTES, LEAF_BYTES)) & LEAF_MASK;
    return { tree, leafIdx, md };
  };
  const forsTreehash = (context, leafIdx, idxOffset, treeAddr, leafAddr, stack, current, authOut, authOff, rootOut, rootOff) => {
    const maxIdx = (1 << A) - 1;
    const forsLeafInto = context.forsLeafInto;
    const thash2Into = context.thash2Into;
    for (let idx = 0; ; idx++) {
      const addrOffset = idx + idxOffset;
      setIndex(leafAddr, addrOffset);
      if (forsLeafInto) {
        forsLeafInto(current, N, leafAddr);
      } else {
        leafAddr[OFFSET_TYPE] = AddressType.FORSPRF;
        const prf = context.PRFaddr(leafAddr);
        leafAddr[OFFSET_TYPE] = AddressType.FORSTREE;
        copyN(current, N, context.thash1(prf, leafAddr), 0, N);
      }
      let h = 0;
      for (let i = idx, o = idxOffset, l = leafIdx; ; h++, i >>>= 1, l >>>= 1, o >>>= 1) {
        if (h === A) {
          copyN(rootOut, rootOff, current, N, N);
          return;
        }
        if ((i ^ l) === 1)
          copyN(authOut, authOff + h * N, current, N, N);
        if ((i & 1) === 0 && idx < maxIdx)
          break;
        treeAddr[OFFSET_CHAIN_ADDR] = h + 1;
        setIndex(treeAddr, (i >> 1) + (o >> 1));
        copyN(current, 0, stack, h * N, N);
        if (thash2Into)
          thash2Into(current, N, current, treeAddr);
        else
          copyN(current, N, context.thashN(2, current, treeAddr), 0, N);
      }
      copyN(stack, h * N, current, N, N);
    }
  };
  const merkleSign = (context, wotsAddr, treeAddr, leafIdx, wotsSteps, wotsPk, stack, current, leafAddr, pkAddr, sigWotsOut, sigWotsOff, authOut, authOff, rootOut, rootOff) => {
    treeAddr[OFFSET_TYPE] = AddressType.HASHTREE;
    leafAddr.fill(0);
    copySubtree(leafAddr, wotsAddr);
    pkAddr.fill(0);
    copySubtree(pkAddr, wotsAddr);
    pkAddr[OFFSET_TYPE] = AddressType.WOTSPK;
    const maxIdx = (1 << TREE_HEIGHT) - 1;
    const wotsChainGen = context.wotsChainGen;
    const thash2Into = context.thash2Into;
    for (let idx = 0; ; idx++) {
      const isTarget = idx === leafIdx && sigWotsOut !== null && wotsSteps !== null;
      setKeypair(leafAddr, idx);
      setKeypair(pkAddr, idx);
      if (wotsChainGen) {
        for (let i = 0; i < WOTS_LEN; i++) {
          leafAddr[OFFSET_CHAIN_ADDR] = i;
          wotsChainGen(wotsPk, i * N, isTarget ? sigWotsOut : null, sigWotsOff + i * N, leafAddr, isTarget ? wotsSteps[i] : -1);
        }
      } else {
        for (let i = 0; i < WOTS_LEN; i++) {
          const wotsK = isTarget ? wotsSteps[i] : -1;
          const pkOff = i * N;
          const pk = wotsPk.subarray(pkOff, pkOff + N);
          leafAddr[OFFSET_CHAIN_ADDR] = i;
          leafAddr[OFFSET_HASH_ADDR] = 0;
          leafAddr[OFFSET_TYPE] = AddressType.WOTSPRF;
          pk.set(context.PRFaddr(leafAddr));
          leafAddr[OFFSET_TYPE] = AddressType.WOTS;
          for (let k = 0; ; k++) {
            if (k === wotsK)
              copyN(sigWotsOut, sigWotsOff + pkOff, pk, 0, N);
            if (k === W - 1)
              break;
            leafAddr[OFFSET_HASH_ADDR] = k;
            pk.set(context.thash1(pk, leafAddr));
          }
        }
      }
      copyN(current, N, context.thashN(WOTS_LEN, wotsPk, pkAddr), 0, N);
      let h = 0;
      for (let i = idx, l = leafIdx; ; h++, i >>>= 1, l >>>= 1) {
        if (h === TREE_HEIGHT) {
          copyN(rootOut, rootOff, current, N, N);
          return;
        }
        if (authOut !== null && (i ^ l) === 1)
          copyN(authOut, authOff + h * N, current, N, N);
        if ((i & 1) === 0 && idx < maxIdx)
          break;
        treeAddr[OFFSET_CHAIN_ADDR] = h + 1;
        setIndex(treeAddr, i >> 1);
        copyN(current, 0, stack, h * N, N);
        if (thash2Into)
          thash2Into(current, N, current, treeAddr);
        else
          copyN(current, N, context.thashN(2, current, treeAddr), 0, N);
      }
      copyN(stack, h * N, current, N, N);
    }
  };
  const computeRootInto = (leaf, leafOff, leafIdx, idxOffset, authSrc, authOff, treeHeight, context, addr, buffer, out, outOff) => {
    const thash2Into = context.thash2Into;
    if ((leafIdx & 1) !== 0) {
      copyN(buffer, N, leaf, leafOff, N);
      copyN(buffer, 0, authSrc, authOff, N);
    } else {
      copyN(buffer, 0, leaf, leafOff, N);
      copyN(buffer, N, authSrc, authOff, N);
    }
    leafIdx >>>= 1;
    idxOffset >>>= 1;
    for (let i = 0; i < treeHeight - 1; i++, leafIdx >>>= 1, idxOffset >>>= 1) {
      addr[OFFSET_CHAIN_ADDR] = i + 1;
      setIndex(addr, leafIdx + idxOffset);
      const aOff = authOff + (i + 1) * N;
      if ((leafIdx & 1) !== 0) {
        if (thash2Into)
          thash2Into(buffer, N, buffer, addr);
        else
          copyN(buffer, N, context.thashN(2, buffer, addr), 0, N);
        copyN(buffer, 0, authSrc, aOff, N);
      } else {
        if (thash2Into)
          thash2Into(buffer, 0, buffer, addr);
        else
          copyN(buffer, 0, context.thashN(2, buffer, addr), 0, N);
        copyN(buffer, N, authSrc, aOff, N);
      }
    }
    addr[OFFSET_CHAIN_ADDR] = treeHeight;
    setIndex(addr, leafIdx + idxOffset);
    if (thash2Into)
      thash2Into(out, outOff, buffer, addr);
    else
      copyN(out, outOff, context.thashN(2, buffer, addr), 0, N);
  };
  const internal = Object.freeze({
    info: Object.freeze({ type: "internal-slh-dsa" }),
    lengths: Object.freeze({
      publicKey: PK_LEN,
      secretKey: SK_LEN,
      signature: SIG_LEN,
      seed: SEED_LEN,
      signRand: N
    }),
    keygen(seed) {
      const ownSeed = seed === void 0;
      if (!ownSeed)
        abytesDoc(seed, SEED_LEN, "seed");
      const s = ownSeed ? randomBytes3(SEED_LEN) : seed;
      const secretSeed = s.subarray(0, N);
      const secretPRF = s.subarray(N, 2 * N);
      const publicSeed = s.subarray(2 * N, SEED_LEN);
      const context = getContext(publicSeed, secretSeed);
      const topTreeAddr = new Uint8Array(ADDR_BYTES);
      const wotsAddr = new Uint8Array(ADDR_BYTES);
      const leafAddr = new Uint8Array(ADDR_BYTES);
      const pkAddr = new Uint8Array(ADDR_BYTES);
      const wotsPk = new Uint8Array(WOTS_BYTES);
      const stack = new Uint8Array(AUTH_BYTES);
      const current = new Uint8Array(2 * N);
      try {
        topTreeAddr[OFFSET_LAYER] = D - 1;
        wotsAddr[OFFSET_LAYER] = D - 1;
        const publicKey = new Uint8Array(PK_LEN);
        publicKey.set(publicSeed, 0);
        merkleSign(context, wotsAddr, topTreeAddr, ~0 >>> 0, null, wotsPk, stack, current, leafAddr, pkAddr, null, 0, null, 0, publicKey, N);
        const secretKey = new Uint8Array(SK_LEN);
        secretKey.set(secretSeed, 0);
        secretKey.set(secretPRF, N);
        secretKey.set(publicKey, 2 * N);
        return { publicKey, secretKey };
      } finally {
        context.clean();
        topTreeAddr.fill(0);
        wotsAddr.fill(0);
        leafAddr.fill(0);
        pkAddr.fill(0);
        wotsPk.fill(0);
        stack.fill(0);
        current.fill(0);
        if (ownSeed)
          s.fill(0);
      }
    },
    getPublicKey: (secretKey) => {
      abytesDoc(secretKey, SK_LEN, "secretKey");
      return Uint8Array.from(secretKey.subarray(2 * N, SK_LEN));
    },
    sign: (msg, sk, opts2 = {}) => {
      opts2 = validateSigOpts(opts2, INTERNAL_SIG_OPT_KEYS);
      abytesDoc(sk, SK_LEN, "secretKey");
      const skSeed = sk.subarray(0, N);
      const skPRF = sk.subarray(N, 2 * N);
      const pk = sk.subarray(2 * N, SK_LEN);
      const pkSeed = pk.subarray(0, N);
      const { extraEntropy } = opts2;
      const ownRand = extraEntropy === void 0;
      const random = extraEntropy === false ? pkSeed : ownRand ? randomBytes3(N) : abytesDoc(extraEntropy, N);
      const context = getContext(pkSeed, skSeed);
      const wotsAddr = new Uint8Array(ADDR_BYTES);
      const forsLeaf = new Uint8Array(ADDR_BYTES);
      const forsTreeAddr = new Uint8Array(ADDR_BYTES);
      const forsPkAddr = new Uint8Array(ADDR_BYTES);
      const treeAddr = new Uint8Array(ADDR_BYTES);
      const leafAddr = new Uint8Array(ADDR_BYTES);
      const pkAddr = new Uint8Array(ADDR_BYTES);
      const forsRoots = new Uint8Array(K * N);
      const forsStack = new Uint8Array(A * N);
      const htStack = new Uint8Array(AUTH_BYTES);
      const current = new Uint8Array(2 * N);
      const wotsPk = new Uint8Array(WOTS_BYTES);
      const wotsSteps = new Uint32Array(WOTS_LEN);
      const root = new Uint8Array(N);
      let indices;
      let R;
      try {
        const SIG = new Uint8Array(SIG_LEN);
        R = context.PRFmsg(skPRF, random, msg);
        SIG.set(R, 0);
        let { tree, leafIdx, md } = hashMessage(R, pk, msg, context);
        wotsAddr[OFFSET_TYPE] = AddressType.WOTS;
        setTree(wotsAddr, tree);
        setKeypair(wotsAddr, leafIdx);
        copyKeypairAddr(forsLeaf, wotsAddr);
        copyKeypairAddr(forsTreeAddr, wotsAddr);
        indices = messageToIndices(md);
        let sigOff = N;
        const prfInto = context.prfInto;
        for (let i = 0; i < K; i++) {
          const idxOffset = i << A;
          forsTreeAddr[OFFSET_TYPE] = AddressType.FORSPRF;
          forsTreeAddr[OFFSET_CHAIN_ADDR] = 0;
          setIndex(forsTreeAddr, indices[i] + idxOffset);
          if (prfInto)
            prfInto(SIG, sigOff, forsTreeAddr);
          else
            copyN(SIG, sigOff, context.PRFaddr(forsTreeAddr), 0, N);
          sigOff += N;
          forsTreeAddr[OFFSET_TYPE] = AddressType.FORSTREE;
          forsTreehash(context, indices[i], idxOffset, forsTreeAddr, forsLeaf, forsStack, current, SIG, sigOff, forsRoots, i * N);
          sigOff += A * N;
        }
        copyKeypairAddr(forsPkAddr, wotsAddr);
        forsPkAddr[OFFSET_TYPE] = AddressType.FORSPK;
        root.set(context.thashN(K, forsRoots, forsPkAddr));
        treeAddr[OFFSET_TYPE] = AddressType.HASHTREE;
        for (let i = 0; i < D; i++, tree >>= TREE_HEIGHT_BIG) {
          treeAddr[OFFSET_LAYER] = i;
          setTree(treeAddr, tree);
          copySubtree(wotsAddr, treeAddr);
          setKeypair(wotsAddr, leafIdx);
          chainLengthsInto(root, wotsSteps);
          merkleSign(context, wotsAddr, treeAddr, leafIdx, wotsSteps, wotsPk, htStack, current, leafAddr, pkAddr, SIG, sigOff, SIG, sigOff + WOTS_BYTES, root, 0);
          sigOff += HT_LAYER_BYTES;
          leafIdx = Number(tree & BigInt(LEAF_MASK));
        }
        return SIG;
      } finally {
        context.clean();
        if (R !== void 0)
          R.fill(0);
        if (ownRand)
          random.fill(0);
        if (indices !== void 0)
          indices.fill(0);
        wotsAddr.fill(0);
        forsLeaf.fill(0);
        forsTreeAddr.fill(0);
        forsPkAddr.fill(0);
        treeAddr.fill(0);
        leafAddr.fill(0);
        pkAddr.fill(0);
        forsRoots.fill(0);
        forsStack.fill(0);
        htStack.fill(0);
        current.fill(0);
        wotsPk.fill(0);
        wotsSteps.fill(0);
        root.fill(0);
      }
    },
    verify: (sig, msg, publicKey, opts2 = {}) => {
      validateVerOpts(opts2, INTERNAL_VER_OPT_KEYS);
      abytesDoc(publicKey, PK_LEN, "publicKey");
      abytesDoc(sig, SIG_LEN, "signature");
      const pkSeed = publicKey.subarray(0, N);
      const pubRoot = publicKey.subarray(N, PK_LEN);
      const context = getContext(pkSeed);
      const wotsAddr = new Uint8Array(ADDR_BYTES);
      const forsTreeAddr = new Uint8Array(ADDR_BYTES);
      const forsPkAddr = new Uint8Array(ADDR_BYTES);
      const treeAddr = new Uint8Array(ADDR_BYTES);
      const wotsPkAddr = new Uint8Array(ADDR_BYTES);
      const forsRoots = new Uint8Array(K * N);
      const wotsPk = new Uint8Array(WOTS_BYTES);
      const wotsSteps = new Uint32Array(WOTS_LEN);
      const buffer = new Uint8Array(2 * N);
      const leafBuf = new Uint8Array(N);
      const root = new Uint8Array(N);
      try {
        const random = sig.subarray(0, N);
        let { tree, leafIdx, md } = hashMessage(random, publicKey, msg, context);
        wotsAddr[OFFSET_TYPE] = AddressType.WOTS;
        setTree(wotsAddr, tree);
        setKeypair(wotsAddr, leafIdx);
        copyKeypairAddr(forsTreeAddr, wotsAddr);
        forsTreeAddr[OFFSET_TYPE] = AddressType.FORSTREE;
        const indices = messageToIndices(md);
        const thash1Into = context.thash1Into;
        let sigOff = N;
        for (let i = 0; i < K; i++) {
          const idxOffset = i << A;
          forsTreeAddr[OFFSET_CHAIN_ADDR] = 0;
          setIndex(forsTreeAddr, indices[i] + idxOffset);
          if (thash1Into)
            thash1Into(leafBuf, 0, sig, sigOff, forsTreeAddr);
          else
            copyN(leafBuf, 0, context.thash1(sig.subarray(sigOff, sigOff + N), forsTreeAddr), 0, N);
          sigOff += N;
          computeRootInto(leafBuf, 0, indices[i], idxOffset, sig, sigOff, A, context, forsTreeAddr, buffer, forsRoots, i * N);
          sigOff += A * N;
        }
        copyKeypairAddr(forsPkAddr, wotsAddr);
        forsPkAddr[OFFSET_TYPE] = AddressType.FORSPK;
        root.set(context.thashN(K, forsRoots, forsPkAddr));
        treeAddr[OFFSET_TYPE] = AddressType.HASHTREE;
        wotsPkAddr[OFFSET_TYPE] = AddressType.WOTSPK;
        const wotsChainVer = context.wotsChainVer;
        for (let i = 0; i < D; i++, tree >>= TREE_HEIGHT_BIG) {
          treeAddr[OFFSET_LAYER] = i;
          setTree(treeAddr, tree);
          copySubtree(wotsAddr, treeAddr);
          setKeypair(wotsAddr, leafIdx);
          copyKeypairAddr(wotsPkAddr, wotsAddr);
          chainLengthsInto(root, wotsSteps);
          if (wotsChainVer) {
            for (let j = 0; j < WOTS_LEN; j++) {
              wotsAddr[OFFSET_CHAIN_ADDR] = j;
              wotsChainVer(wotsPk, j * N, sig, sigOff + j * N, wotsAddr, wotsSteps[j]);
            }
          } else {
            for (let j = 0; j < WOTS_LEN; j++) {
              wotsAddr[OFFSET_CHAIN_ADDR] = j;
              const start = wotsSteps[j];
              const pkOff = j * N;
              const out = wotsPk.subarray(pkOff, pkOff + N);
              copyN(wotsPk, pkOff, sig, sigOff + pkOff, N);
              for (let k = start; k < W - 1; k++) {
                wotsAddr[OFFSET_HASH_ADDR] = k;
                out.set(context.thash1(out, wotsAddr));
              }
            }
          }
          sigOff += WOTS_BYTES;
          leafBuf.set(context.thashN(WOTS_LEN, wotsPk, wotsPkAddr));
          computeRootInto(leafBuf, 0, leafIdx, 0, sig, sigOff, TREE_HEIGHT, context, treeAddr, buffer, root, 0);
          sigOff += AUTH_BYTES;
          leafIdx = Number(tree & BigInt(LEAF_MASK));
        }
        return equalBytes(root, pubRoot);
      } finally {
        context.clean();
      }
    }
  });
  return Object.freeze({
    info: Object.freeze({ type: "slh-dsa" }),
    internal,
    securityLevel,
    lengths: internal.lengths,
    keygen: internal.keygen,
    getPublicKey: internal.getPublicKey,
    sign: (msg, secretKey, opts2 = {}) => {
      opts2 = validateSigOpts(opts2);
      const M = getMessage(msg, opts2.context);
      const res = internal.sign(M, secretKey, { extraEntropy: opts2.extraEntropy });
      cleanBytes(M);
      return res;
    },
    verify: (sig, msg, publicKey, opts2 = {}) => {
      opts2 = validateVerOpts(opts2);
      return internal.verify(sig, getMessage(msg, opts2.context), publicKey);
    },
    prehash: (hash) => {
      checkHash(hash, securityLevel);
      const rawHash = hash;
      return Object.freeze({
        info: Object.freeze({ type: "hashslh-dsa" }),
        lengths: internal.lengths,
        keygen: internal.keygen,
        getPublicKey: internal.getPublicKey,
        sign: (msg, secretKey, opts2 = {}) => {
          opts2 = validateSigOpts(opts2);
          const M = getMessagePrehash(rawHash, msg, opts2.context);
          const res = internal.sign(M, secretKey, { extraEntropy: opts2.extraEntropy });
          cleanBytes(M);
          return res;
        },
        verify: (sig, msg, publicKey, opts2 = {}) => {
          opts2 = validateVerOpts(opts2);
          return internal.verify(sig, getMessagePrehash(rawHash, msg, opts2.context), publicKey);
        }
      });
    }
  });
}
function writeWordsBE(dst, dstOff, S, words) {
  for (let i = 0, p = dstOff; i < words; i++, p += 4) {
    const w = S[i];
    dst[p] = w >>> 24;
    dst[p + 1] = w >>> 16;
    dst[p + 2] = w >>> 8;
    dst[p + 3] = w;
  }
}
var FastSHA256 = class extends _SHA256 {
  initS;
  blk;
  blkView;
  prfBlk;
  prfView;
  N;
  words;
  bits1Hi;
  bits1Lo;
  hasSk;
  constructor(pubSeed, N, skSeed) {
    super();
    this.N = N;
    this.words = N >>> 2;
    this.initS = new Int32Array(8);
    this.blk = new Uint8Array(64);
    this.blkView = new DataView(this.blk.buffer);
    this.blk.set(pubSeed, 0);
    this.process(this.blkView, 0);
    this.initS.set(this.S);
    this.roundClean();
    this.blk.fill(0);
    const bits1 = (86 + N) * 8;
    this.bits1Hi = bits1 >>> 8;
    this.bits1Lo = bits1 & 255;
    this.prfBlk = new Uint8Array(64);
    this.prfView = new DataView(this.prfBlk.buffer);
    this.hasSk = skSeed !== void 0;
    if (skSeed !== void 0) {
      this.prfBlk.set(skSeed, 22);
      this.prfBlk[22 + N] = 128;
      this.prfBlk[62] = this.bits1Hi;
      this.prfBlk[63] = this.bits1Lo;
    }
  }
  loadInit() {
    const { S, initS } = this;
    S[0] = initS[0];
    S[1] = initS[1];
    S[2] = initS[2];
    S[3] = initS[3];
    S[4] = initS[4];
    S[5] = initS[5];
    S[6] = initS[6];
    S[7] = initS[7];
    return S;
  }
  compressPrf(addr) {
    if (!this.hasSk)
      throw new Error("No sk seed");
    const { prfBlk, prfView } = this;
    for (let i = 0; i < 22; i++)
      prfBlk[i] = addr[i];
    const S = this.loadInit();
    this.process(prfView, 0);
    this.roundClean();
    return S;
  }
  prfInto(out, outOff, addr) {
    writeWordsBE(out, outOff, this.compressPrf(addr), this.words);
  }
  thash1Into(out, outOff, inp, inpOff, addr) {
    const { blk, blkView, N } = this;
    for (let i = 0; i < 22; i++)
      blk[i] = addr[i];
    for (let i = 0; i < N; i++)
      blk[22 + i] = inp[inpOff + i];
    blk[22 + N] = 128;
    for (let i = 23 + N; i < 62; i++)
      blk[i] = 0;
    blk[62] = this.bits1Hi;
    blk[63] = this.bits1Lo;
    const S = this.loadInit();
    this.process(blkView, 0);
    writeWordsBE(out, outOff, S, this.words);
  }
  thash2Into16(out, outOff, inp, addr) {
    const { blk, blkView } = this;
    for (let i = 0; i < 22; i++)
      blk[i] = addr[i];
    for (let i = 0; i < 32; i++)
      blk[22 + i] = inp[i];
    blk[54] = 128;
    blk[55] = 0;
    blk[56] = 0;
    blk[57] = 0;
    blk[58] = 0;
    blk[59] = 0;
    blk[60] = 0;
    blk[61] = 0;
    blk[62] = 3;
    blk[63] = 176;
    const S = this.loadInit();
    this.process(blkView, 0);
    writeWordsBE(out, outOff, S, 4);
  }
  forsLeafInto(out, outOff, addr) {
    const { blk, blkView, N, words } = this;
    addr[9] = AddressType.FORSPRF;
    const S0 = this.compressPrf(addr);
    for (let i = 0; i < 22; i++)
      blk[i] = addr[i];
    blk[9] = AddressType.FORSTREE;
    writeWordsBE(blk, 22, S0, words);
    blk[22 + N] = 128;
    for (let i = 23 + N; i < 62; i++)
      blk[i] = 0;
    blk[62] = this.bits1Hi;
    blk[63] = this.bits1Lo;
    const S = this.loadInit();
    this.process(blkView, 0);
    writeWordsBE(out, outOff, S, words);
  }
  wotsChainGen(pkOut, pkOff, sigOut, sigOff, addr, sigStep) {
    const { blk, blkView, N, words } = this;
    addr[21] = 0;
    addr[9] = AddressType.WOTSPRF;
    const S0 = this.compressPrf(addr);
    for (let i = 0; i < 22; i++)
      blk[i] = addr[i];
    blk[9] = AddressType.WOTS;
    writeWordsBE(blk, 22, S0, words);
    blk[22 + N] = 128;
    for (let i = 23 + N; i < 62; i++)
      blk[i] = 0;
    blk[62] = this.bits1Hi;
    blk[63] = this.bits1Lo;
    if (sigStep === 0)
      copyN(sigOut, sigOff, blk, 22, N);
    for (let k = 0; k < 15; k++) {
      blk[21] = k;
      const S = this.loadInit();
      this.process(blkView, 0);
      writeWordsBE(blk, 22, S, words);
      if (k + 1 === sigStep)
        copyN(sigOut, sigOff, blk, 22, N);
    }
    copyN(pkOut, pkOff, blk, 22, N);
  }
  wotsChainVer(pkOut, pkOff, sigIn, sigOff, addr, start) {
    const { blk, blkView, N, words } = this;
    for (let i = 0; i < 22; i++)
      blk[i] = addr[i];
    for (let i = 0; i < N; i++)
      blk[22 + i] = sigIn[sigOff + i];
    blk[22 + N] = 128;
    for (let i = 23 + N; i < 62; i++)
      blk[i] = 0;
    blk[62] = this.bits1Hi;
    blk[63] = this.bits1Lo;
    for (let k = start; k < 15; k++) {
      blk[21] = k;
      const S = this.loadInit();
      this.process(blkView, 0);
      writeWordsBE(blk, 22, S, words);
    }
    copyN(pkOut, pkOff, blk, 22, N);
  }
  clean() {
    this.initS.fill(0);
    this.blk.fill(0);
    this.prfBlk.fill(0);
    this.roundClean();
    this.destroy();
  }
};
var genSha = (h1, mkFast512) => (opts) => (pub_seed, sk_seed) => {
  const { N } = opts;
  const fast256 = new FastSHA256(pub_seed, N, sk_seed);
  const fast512 = mkFast512 ? mkFast512(pub_seed, N) : null;
  const h1ps = h1.create().update(pub_seed).update(new Uint8Array(h1.blockLen - N));
  const h1tmp = h1ps.clone();
  const h0out = new Uint8Array(N);
  const h1out = new Uint8Array(h1.outputLen);
  const prfOut = new Uint8Array(N);
  const h1outN = h1out.subarray(0, N);
  const counterB = new Uint8Array(4);
  function mgf1(seed, length, hash) {
    const out = new Uint8Array(Math.ceil(length / hash.outputLen) * hash.outputLen);
    if (length > 2 ** 32)
      throw new Error("mask too long");
    for (let counter = 0, o = out; o.length; counter++) {
      counterB[0] = counter >>> 24;
      counterB[1] = counter >>> 16;
      counterB[2] = counter >>> 8;
      counterB[3] = counter;
      hash.create().update(seed).update(counterB).digestInto(o);
      o = o.subarray(hash.outputLen);
    }
    cleanBytes(out.subarray(length));
    return out.subarray(0, length);
  }
  return {
    PRFaddr: (addr) => {
      fast256.prfInto(prfOut, 0, addr);
      return prfOut;
    },
    prfInto: (out, outOff, addr) => {
      fast256.prfInto(out, outOff, addr);
    },
    PRFmsg: (skPRF, random, msg) => {
      return hmac.create(h1, skPRF).update(random).update(msg).digest().subarray(0, N);
    },
    Hmsg: (R, pk, m, outLen) => {
      const seed = concatBytes(R.subarray(0, N), pk.subarray(0, N), h1.create().update(R.subarray(0, N)).update(pk).update(m).digest());
      return mgf1(seed, outLen, h1);
    },
    thash1: (input, addr) => {
      fast256.thash1Into(h0out, 0, input, 0, addr);
      return h0out;
    },
    thash1Into: (out, outOff, inp, inpOff, addr) => {
      fast256.thash1Into(out, outOff, inp, inpOff, addr);
    },
    thash2Into: fast512 === null ? (out, outOff, inp, addr) => fast256.thash2Into16(out, outOff, inp, addr) : (out, outOff, inp, addr) => fast512.thash2Into(out, outOff, inp, addr),
    forsLeafInto: (out, outOff, addr) => {
      fast256.forsLeafInto(out, outOff, addr);
    },
    wotsChainGen: (pkOut, pkOff, sigOut, sigOff, addr, sigStep) => {
      fast256.wotsChainGen(pkOut, pkOff, sigOut, sigOff, addr, sigStep);
    },
    wotsChainVer: (pkOut, pkOff, sigIn, sigOff, addr, start) => {
      fast256.wotsChainVer(pkOut, pkOff, sigIn, sigOff, addr, start);
    },
    thashN: (blocks, input, addr) => {
      const len = blocks * N;
      h1ps._cloneInto(h1tmp).update(addr).update(input.length === len ? input : input.subarray(0, len)).digestInto(h1out);
      return h1outN;
    },
    clean: () => {
      fast256.clean();
      if (fast512 !== null)
        fast512.clean();
      h1ps.destroy();
      h1tmp.destroy();
      h0out.fill(0);
      h1out.fill(0);
      prfOut.fill(0);
    }
  };
};
var SHA256_SIMPLE = (() => ({
  isCompressed: true,
  getContext: genSha(sha256)
}))();
var slh_dsa_sha2_128s = (() => gen(PARAMS["128s"], SHA256_SIMPLE))();

var STAMP = /^\/\/ Gudget (\d+\.\d+\.\d+) · build (\d+) · ([0-9a-f]{7})$/m;
function readStamp(code) {
  const m = String(code || "").slice(0, 300).match(STAMP);
  return m && { version: m[1], build: Number(m[2]), hash: m[3] };
}
var B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var B64_INDEX = (() => {
  const t = new Int16Array(128).fill(-1);
  for (let i = 0; i < 64; i++) t[B64.charCodeAt(i)] = i;
  return t;
})();
function fromBase64(s) {
  s = String(s).replace(/=+$/, "");
  if (s.length % 4 === 1) throw new Error("bad base64");
  const out = new Uint8Array(s.length * 3 >> 2);
  let bits = 0, n = 0, o = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i), v = c < 128 ? B64_INDEX[c] : -1;
    if (v < 0) throw new Error("bad base64");
    bits = bits << 6 | v;
    n += 6;
    if (n >= 8) {
      n -= 8;
      out[o++] = bits >> n & 255;
    }
  }
  return out;
}
function utf8Text(b) {
  let s = "";
  for (let i = 0; i < b.length; ) {
    const c = b[i];
    const n = c < 128 ? 0 : c >= 194 && c < 224 ? 1 : c >= 224 && c < 240 ? 2 : c >= 240 && c < 245 ? 3 : -1;
    let cp = n === 0 ? c : n === 1 ? c & 31 : n === 2 ? c & 15 : c & 7, k = 1;
    for (; n > 0 && k <= n && i + k < b.length && (b[i + k] & 192) === 128; k++) cp = cp << 6 | b[i + k] & 63;
    if (n < 0 || k <= n || n === 2 && (cp < 2048 || cp >= 55296 && cp < 57344) || n === 3 && (cp < 65536 || cp > 1114111)) {
      s += "�";
      i += Math.max(1, k);
      continue;
    }
    s += String.fromCodePoint(cp);
    i += n + 1;
  }
  return s;
}
function verifyRelease(bytes, sigText, keys) {
  try {
    const sig = JSON.parse(sigText);
    if (!sig || sig.v !== 1 || typeof sig.ed25519 !== "string" || typeof sig.slhdsa !== "string") return false;
    if (!ed25519.verify(fromBase64(sig.ed25519), bytes, fromBase64(keys.ed25519), { zip215: false })) return false;
    return slh_dsa_sha2_128s.verify(fromBase64(sig.slhdsa), bytes, fromBase64(keys.slhdsa)) === true;
  } catch (e) {
    return false;
  }
}

var KEYS = define_RELEASE_KEYS_default;
var fail = (msg, code = "UPDATE") => ({ error_code: code, error_message: msg });
var fetched = null;
async function download(url) {
  const req = new Request(url);
  req.timeoutInterval = 30;
  let data;
  try {
    data = await req.load();
  } catch (e) {
    throw fail("Couldn't reach GitHub.");
  }
  const status = req.response && req.response.statusCode;
  return { data, status: status || 200 };
}
var UPDATE = {
  async handle(op, args2) {
    if (op === "check") {
      fetched = null;
      const { data, status } = await download(APP_URL);
      if (status !== 200) throw fail(status === 404 ? "No release found." : `GitHub answered ${status}.`);
      const bytes = fromBase64(data.toBase64String());
      const s = readStamp(utf8Text(bytes.subarray(0, 400)));
      if (!s) throw fail("The download isn't a Gudget script.");
      const mine = Number(BUILD.split(" ")[0]);
      const newer = !(s.build <= mine);
      if (newer) {
        const sig = await download(sigUrl(s.version));
        if (sig.status !== 200 && sig.status !== 404) throw fail(`GitHub answered ${sig.status}.`);
        if (sig.status === 404 || !verifyRelease(bytes, utf8Text(fromBase64(sig.data.toBase64String())), KEYS))
          throw fail("The update on GitHub isn't signed with Gudget's key, so it can't be installed. Your copy hasn't changed.", "UNSIGNED");
        fetched = { data, ...s };
      }
      return { version: s.version, build: s.build, hash: s.hash, newer };
    }
    if (op === "install") {
      if (!fetched) throw fail("Check for an update first.");
      const path = fm.joinPath(fm.documentsDirectory(), Script.name() + ".js");
      if (!fm.fileExists(path)) throw fail("Couldn't find this script's file.");
      if (fm.isFileStoredIniCloud(path)) await fm.downloadFileFromiCloud(path);
      if (!fm.fileExists(DIR)) fm.createDirectory(DIR, true);
      fm.writeString(fm.joinPath(DIR, "script-backup.js"), fm.readString(path));
      fm.write(path, fetched.data);
      return { version: fetched.version, build: fetched.build };
    }
    throw fail(`Unknown request: ${op}`);
  }
};

var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
var pad = (n) => String(n).padStart(2, "0");
var keyOf = (y, m) => `${y}-${pad(m + 1)}`;
var commas = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
function money(c, whole, cur) {
  const a = Math.abs(c) / 100;
  return (c < 0 ? "-" : "") + cur + commas(whole ? String(Math.round(a)) : a.toFixed(2));
}
function paceFrac(y, m) {
  const n = new Date(), ny = n.getFullYear(), nm = n.getMonth();
  if (y === void 0 || y === ny && m === nm) return n.getDate() / new Date(ny, nm + 1, 0).getDate();
  return y < ny || y === ny && m < nm ? 1 : 0;
}
var isSaving = (e) => !!e.keep;
var paced = (e) => e.pace !== false && !isSaving(e);
var tone = (left, budget, y, m, tracksPace = true) => left < 0 ? "red" : tracksPace && budget > 0 && (budget - left) / budget > paceFrac(y, m) + 1e-9 ? "orange" : "green";
function totalTone(rows, y, m) {
  const sumOf = (list, k) => list.reduce((a, r) => a + r[k], 0);
  if (sumOf(rows, "budget") - sumOf(rows, "spent") < 0) return "red";
  const p = rows.filter((r) => paced(r.e)), pb = sumOf(p, "budget");
  return tone(pb - sumOf(p, "spent"), pb, y, m) === "green" ? "green" : "orange";
}
function netMoved(moves, id, y, m, skipId) {
  let n = 0;
  for (const v of moves || []) {
    if (v.id === skipId) continue;
    const d = new Date(v.ts);
    if (d.getFullYear() !== y || d.getMonth() !== m) continue;
    if (v.to === id) n += v.cents;
    if (v.from === id) n -= v.cents;
  }
  return n;
}
function snapshotBudget(d, env, y, m) {
  const snap = (d.budgets || {})[keyOf(y, m)];
  return snap && env.id in snap ? snap[env.id] : env.budget;
}
var monthBudget = (d, env, y, m) => snapshotBudget(d, env, y, m) + netMoved(d.moves, env.id, y, m);
function carriedIn(d, env, y, m) {
  if (!isSaving(env)) return 0;
  let [Y, M] = String(env.keep).split("-").map(Number);
  M--;
  if (!(Y >= 0 && M >= 0) || Y > y || Y === y && M >= m) return 0;
  const spent = {};
  for (const x of d.expenses || []) {
    if (x.env !== env.id) continue;
    const t = new Date(x.ts), k = keyOf(t.getFullYear(), t.getMonth());
    spent[k] = (spent[k] || 0) + x.cents;
  }
  let n = 0;
  for (; Y < y || Y === y && M < m; M === 11 ? (Y++, M = 0) : M++) n += monthBudget(d, env, Y, M) - (spent[keyOf(Y, M)] || 0);
  return n;
}
var envMoney = (d, env, y, m) => monthBudget(d, env, y, m) + carriedIn(d, env, y, m);
var showsSpent = (d) => (d.settings || {}).bars === "spent";
var showsCents = (d) => (d.settings || {}).cents !== false;
function barFrac(spent, budget, spentMode) {
  const f = spentMode ? budget > 0 ? spent / budget : spent > 0 ? 1 : 0 : budget > 0 ? (budget - spent) / budget : 0;
  return Math.max(0, Math.min(1, f));
}
var PASSING = [
  "NETWORK",
  "PRODUCT_NOT_READY",
  "RATE_LIMIT",
  "RATE_LIMIT_EXCEEDED",
  "INSTITUTION_DOWN",
  "INSTITUTION_NOT_RESPONDING",
  "INSTITUTION_NOT_AVAILABLE",
  "INTERNAL_SERVER_ERROR",
  "PLANNED_MAINTENANCE",
  "INVALID_API_KEYS"
];
var bankBroken = (it) => !!it.error && !PASSING.includes(it.error.error_code);
var bankTrouble = (d) => (d.bank && d.bank.items || []).some(bankBroken);
var CARD_WARN_DEFAULT = 30;
var cardWarnPct = (d) => {
  const v = (d.settings || {}).cardWarn;
  return typeof v === "number" ? v : CARD_WARN_DEFAULT;
};
var cardUsed = (a) => {
  const b = a.bal;
  if (!b || !b.limit || b.limit <= 0 || b.current == null) return null;
  return Math.max(0, b.current) / b.limit;
};
function cardTone(a, warnPct) {
  const u = cardUsed(a);
  if (u == null) return "green";
  if (u >= 1 - 1e-9) return "red";
  return warnPct > 0 && u * 100 >= warnPct - 1e-9 ? "orange" : "green";
}
function cardAlert(d) {
  const pct = cardWarnPct(d), items = d.bank && d.bank.items || [];
  return items.some((it) => Object.values(it.accounts || {}).some((a) => a.type === "credit" && a.total !== false && !a.hidden && cardTone(a, pct) !== "green"));
}

var PALETTE = {
  blue: ["#007AFF", "#0A84FF"],
  green: ["#34C759", "#30D158"],
  orange: ["#FF9500", "#FF9F0A"],
  purple: ["#AF52DE", "#BF5AF2"],
  pink: ["#FF2D55", "#FF375F"],
  teal: ["#30B0C7", "#40CBE0"],
  yellow: ["#FFCC00", "#FFD60A"],
  indigo: ["#5856D6", "#5E5CE6"],
  brown: ["#A2845E", "#AC8E68"],
  mint: ["#00C7BE", "#63E6E2"],
  red: ["#FF3B30", "#FF453A"],
  gray: ["#8E8E93", "#98989D"]
};
var dyn = (l, d) => Color.dynamic(new Color(l), new Color(d));
var WC = {
  bg: dyn("#FFFFFF", "#1C1C1E"),
  label: dyn("#000000", "#FFFFFF"),
  sec: dyn("#8A8A8E", "#98989F"),
  fill: dyn("#E5E5EA", "#3A3A3C"),
  green: dyn("#34C759", "#30D158"),
  orange: dyn("#FF9500", "#FF9F0A"),
  red: dyn("#FF3B30", "#FF453A")
};
var wFmt = (c, whole) => money(c, whole || !wCents, CURRENCY);
var wTone = (left, budget, tracksPace = true) => WC[tone(left, budget, void 0, void 0, tracksPace)];
var wEnvColor = (e) => {
  const p = PALETTE[e.color] || PALETTE.gray;
  return dyn(p[0], p[1]);
};
function monthSummary(d) {
  const now = new Date(), y = now.getFullYear(), m = now.getMonth();
  const mine = (d.expenses || []).filter((x) => {
    const t = new Date(x.ts);
    return t.getFullYear() === y && t.getMonth() === m;
  });
  const all = (d.envelopes || []).filter((e) => !e.deleted).map((e) => {
    const budget2 = envMoney(d, e, y, m);
    const exps = mine.filter((x) => x.env === e.id).sort((a, b) => b.ts - a.ts);
    const spent2 = exps.reduce((t, x) => t + x.cents, 0);
    return { e, budget: budget2, spent: spent2, left: budget2 - spent2, exps };
  });
  const rows = all.filter((r) => !isSaving(r.e)), saves = all.filter((r) => isSaving(r.e));
  const budget = rows.reduce((a, r) => a + r.budget, 0), spent = rows.reduce((a, r) => a + r.spent, 0);
  const daysLeft = new Date(y, m + 1, 0).getDate() - now.getDate() + 1;
  const bank = d.bank ||
  {};
  return {
    rows,
    saves,
    budget,
    spent,
    left: budget - spent,
    month: MONTHS[m],
    days: daysLeft === 1 ? "Last day" : `${daysLeft} days left`,
    toSort: (bank.inbox || []).length,
    signIn: bankTrouble(d),
    card: cardAlert(d)
  };
}
function wText(parent, str, size, color, weight = "regular") {
  const t = parent.addText(str);
  t.font = weight === "bold" ? Font.boldRoundedSystemFont(size) : weight === "semibold" ? Font.semiboldSystemFont(size) : Font.systemFont(size);
  t.textColor = color;
  t.lineLimit = 1;
  t.minimumScaleFactor = 0.5;
  return t;
}
function wMeter(parent, width, frac, color, over) {
  const track = parent.addStack();
  track.size = new Size(width, 6);
  track.cornerRadius = 3;
  track.backgroundColor = over ? new Color("#FF3B30", 0.28) : WC.fill;
  const f = Math.max(0, Math.min(1, frac));
  const barW = f > 0 ? Math.min(width, Math.max(6, Math.round(width * f))) : 0;
  if (barW) {
    const bar = track.addStack();
    bar.size = new Size(barW, 6);
    bar.cornerRadius = 3;
    bar.backgroundColor = color;
  }
  if (width - barW > 0) track.addSpacer(width - barW);
}
var wSpentBars = false;
var wCents = true;
var wFrac = (spent, budget) => barFrac(spent, budget, wSpentBars);
var wBadgeLabel = (n) => n > 99 ? "99+" : String(n);
var wBadgePad = (n) => n < 10 ? 5 : 6;
var wBadgeW = (n) => Math.max(17, Math.ceil(wTextW(wBadgeLabel(n), 11, "semibold")) + 2 * wBadgePad(n));
function wBadge(parent, n) {
  const b = parent.addStack();
  b.size = new Size(0, 17);
  b.cornerRadius = 8.5;
  b.backgroundColor = new Color("#FF3B30");
  b.centerAlignContent();
  b.setPadding(0, wBadgePad(n), 0, wBadgePad(n));
  const t = b.addText(wBadgeLabel(n));
  t.font = Font.semiboldSystemFont(11);
  t.textColor = Color.white();
  t.lineLimit = 1;
}
function wTextW(str, size, weight = "regular") {
  let em = 0;
  for (const c of str) em += c === " " ? 0.28 : /[.,:']/.test(c) ? 0.3 : c === "-" ? 0.42 : /[A-Z]/.test(c) ? 0.7 : /[0-9$]/.test(c) ? 0.64 : c === "…" ? 1 : 0.57;
  return em * size * (weight === "bold" ? 1.08 : weight === "semibold" ? 1.04 : 1) + 2;
}
var wFitSize = (str, room, size, weight) => Math.min(size, Math.floor((room - 2) / (wTextW(str, 1, weight) - 2) * 2) / 2);
function wFit(parent, str, room, size, min, color, weight) {
  const sz = Math.max(min, wFitSize(str, room, size, weight));
  while (str.length > 1 && wTextW(str, sz, weight) > room) str = str.slice(0, -2).trimEnd() + "…";
  return wText(parent, str, sz, color, weight);
}
var W_ALERTS = [["signIn", "wifi.slash", "⚠︎"], ["card", "creditcard.fill", "▭"]];
var wAlertsW = (s) => W_ALERTS.filter(([k]) => s[k]).length * 18 + (s.toSort ? wBadgeW(s.toSort) + 4 : 0);
function wAlerts(row, s) {
  const icons = W_ALERTS.filter(([k]) => s[k]);
  icons.forEach(([, sym, fallback], i) => {
    try {
      const img = row.addImage(SFSymbol.named(sym).image);
      img.imageSize = new Size(14, 14);
      img.tintColor = WC.orange;
    } catch (e) {
      wText(row, fallback, 12, WC.orange, "semibold");
    }
    if (i < icons.length - 1 || s.toSort) row.addSpacer(4);
  });
  if (s.toSort) wBadge(row, s.toSort);
}
function wCaption(parent, caption, width, s, short) {
  const row = parent.addStack();
  row.centerAlignContent();
  row.size = new Size(width, 0);
  const room = width - wAlertsW(s) - 4;
  let text = caption.toUpperCase();
  if (short && wFitSize(text, room, 11, "semibold") < 9.5) text = short.toUpperCase();
  wFit(row, text, room, 11, 9.5, WC.sec, "semibold");
  row.addSpacer();
  wAlerts(row, s);
}
function wHeader(parent, { caption, short, left, budget, spent, t, sub, width, big, s, saving, goal }) {
  wCaption(parent, caption, width, s, short);
  parent.addSpacer(1);
  wFit(parent, wFmt(wSpentBars && !saving ? spent : left), width - 4, big, Math.round(big * 0.6), left < 0 ? WC.red : WC.label, "bold");
  if (sub) wText(parent, sub, 12, WC.sec);
  parent.addSpacer(6);
  if (!saving) wMeter(parent, width, wFrac(spent, budget), WC[t], spent > budget);
  else if (goal) wMeter(parent, width, left / goal, left < 0 ? WC.red : WC.green, left < 0);
  else parent.addSpacer(6);
}
var wAmtW = (str, size) => Math.ceil(str.length * size * 0.62) + 2;
function wEnvRow(parent, r, width, withMeter, whole) {
  const col = parent.addStack();
  col.layoutVertically();
  const line = col.addStack();
  line.centerAlignContent();
  line.size = new Size(width, 0);
  const amt = wFmt(wSpentBars ? r.spent : r.left, whole);
  wText(line, "●", 10, wEnvColor(r.e));
  line.addSpacer(5);
  const nm = line.addStack();
  nm.size = new Size(Math.max(30, width - 15 - 6 - wAmtW(amt, 13)), 0);
  wText(nm, r.e.name, 13, WC.label, "semibold");
  nm.addSpacer();
  line.addSpacer();
  line.addSpacer(6);
  const color = wTone(r.left, r.budget, paced(r.e));
  wText(line, amt, 13, color, "semibold");
  if (withMeter) {
    col.addSpacer(3);
    wMeter(col, width, wFrac(r.spent, r.budget), color, r.spent > r.budget);
  }
}
function wExpRow(parent, x, width) {
  const line = parent.addStack();
  line.centerAlignContent();
  line.size = new Size(width, 0);
  const t = new Date(x.ts), amt = x.cents < 0 ? "+" + wFmt(-x.cents) : wFmt(x.cents);
  const date = `${MONTHS[t.getMonth()].slice(0, 3)} ${t.getDate()}`;
  const dateW = wAmtW(date, 11);
  const nm = line.addStack();
  nm.size = new Size(Math.max(30, width - 6 - 4 - dateW - wAmtW(amt, 12)), 0);
  wText(nm, x.title || (x.cents < 0 ? "Refund" : "Expense"), 12, WC.label);
  nm.addSpacer();
  line.addSpacer(4);
  wText(line, date, 11, WC.sec);
  line.addSpacer();
  line.addSpacer(6);
  wText(line, amt, 12, x.cents < 0 ? WC.green : WC.label, "semibold");
}
function widgetBox(family) {
  const TABLE = {
    932: [170, 364, 382],
    926: [170, 364, 382],
    896: [169, 360, 379],
    852: [158, 338, 354],
    844: [158, 338, 354],
    812: [155, 329, 345],
    736: [159, 348, 357],
    667: [148, 321, 324],
    568: [141, 292, 311]
  };
  let sw = 390, sh = 844;
  try {
    const z = Device.screenSize();
    sw = Math.min(z.width, z.height);
    sh = Math.max(z.width, z.height);
  } catch (e) {
  }
  const [small, medW, largeH] = TABLE[Math.round(sh)] || [158, 338, 354].map((v) => Math.floor(v * sw / 390));
  return family === "small" ? { w: small, h: small } : family === "medium" ? { w: medW, h: small } : { w: medW, h: largeH };
}
function buildWidget(d, family, param) {
  const w = new ListWidget();
  w.url = URLScheme.forRunningScript();
  w.refreshAfterDate = new Date(Date.now() + 15 * 60 * 1e3);
  const s = monthSummary(d);
  wSpentBars = showsSpent(d);
  wCents = showsCents(d);
  const want = (param || "").trim().toLowerCase();
  const one = want ? [...s.rows, ...s.saves].find((r) => r.e.name.toLowerCase() === want) : null;
  const saving = !!one && isSaving(one.e), goal = saving ? one.e.goal || 0 : 0;
  const t = one ? tone(one.left, one.budget, void 0, void 0, paced(one.e)) : totalTone(s.rows);
  const subject = saving ? { caption: one.e.name, left: one.left, budget: one.budget, spent: one.spent, t, saving, goal } : one ? { caption: one.e.name, left: one.left, budget: one.budget, spent: one.spent, t } : wSpentBars ? { caption: "Spent", short: "Spent", left: s.left, budget: s.budget, spent: s.spent, t } : { caption: "Left to spend", short: "Left", left: s.left, budget: s.budget, spent: s.spent, t };
  if (family === "accessoryInline") {
    w.addText(saving ? `${wFmt(one.left, true)} ${one.left < 0 ? "short" : "saved"} · ${one.e.name}` : wSpentBars ? `${wFmt(subject.spent, true)} spent${one ? " · " + one.e.name : ""}` : `${wFmt(subject.left, true)} ${subject.left < 0 ? "over" : "left"}${one ? " · " + one.e.name : ""}`);
    return w;
  }
  if (family === "accessoryCircular") {
    w.addAccessoryWidgetBackground = true;
    const t1 = w.addText(saving ? one.left < 0 ? "SHORT" : "SAVED" : wSpentBars ? "SPENT" : subject.left < 0 ? "OVER" : "LEFT");
    t1.font = Font.semiboldSystemFont(9);
    t1.centerAlignText();
    const t2 = w.addText(wFmt(wSpentBars && !saving ? subject.spent : Math.abs(subject.left), true));
    t2.font = Font.boldRoundedSystemFont(14);
    t2.minimumScaleFactor = 0.4;
    t2.lineLimit = 1;
    t2.centerAlignText();
    return w;
  }
  if (family === "accessoryRectangular") {
    const t1 = w.addText(one ? one.e.name : wSpentBars ? "Spent" : "Left to spend");
    t1.font = Font.semiboldSystemFont(12);
    t1.lineLimit = 1;
    const t2 = w.addText(wFmt(wSpentBars && !saving ? subject.spent : subject.left));
    t2.font = Font.boldRoundedSystemFont(20);
    t2.minimumScaleFactor = 0.5;
    t2.lineLimit = 1;
    const t3 = w.addText(s.days);
    t3.font = Font.systemFont(11);
    t3.lineLimit = 1;
    return w;
  }
  w.backgroundColor = WC.bg;
  w.setPadding(14, 15, 14, 15);
  const box = widgetBox(family), IW = box.w - 30 - 4, IH = box.h - 28;
  if (!s.rows.length && !one) {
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
    const row = w.addStack();
    row.layoutHorizontally();
    const LW = Math.floor((IW - 14) * 0.4), RW = IW - 14 - LW;
    const left = row.addStack();
    left.layoutVertically();
    left.size = new Size(LW, 0);
    wHeader(left, { ...subject, sub: null, width: LW, big: 24, s });
    left.addSpacer();
    wText(left, s.days, 11, WC.sec);
    row.addSpacer(14);
    const right = row.addStack();
    right.layoutVertically();
    right.spacing = 8;
    right.size = new Size(RW, 0);
    if (one) one.exps.slice(0, 5).forEach((x) => wExpRow(right, x, RW));
    else s.rows.slice(0, 3).forEach((r) => wEnvRow(right, r, RW, true));
    if (one && !one.exps.length) wText(right, "No expenses this month.", 12, WC.sec);
    right.addSpacer();
    return w;
  }
  if (family === "large") {
    wHeader(w, { ...subject, sub: s.days, width: IW, big: 32, s });
    w.addSpacer(14);
    const list = w.addStack();
    list.layoutVertically();
    list.spacing = one ? 7 : 9;
    const room = IH - 96;
    if (one) {
      one.exps.slice(0, Math.max(1, Math.floor(room / 22))).forEach((x) => wExpRow(list, x, IW));
      if (!one.exps.length) wText(list, "No expenses this month.", 12, WC.sec);
    } else s.rows.slice(0, Math.max(1, Math.floor(room / 35))).forEach((r) => wEnvRow(list, r, IW, true));
    w.addSpacer();
    return w;
  }
  wHeader(w, { ...subject, sub: s.days, width: IW, big: 26, s });
  w.addSpacer();
  if (one) {
    wText(w, saving ? goal ? `of ${wFmt(goal)}` : `${wFmt(one.e.budget)} a month` : `Spent ${wFmt(one.spent)}`, 12, WC.sec);
    if (one.exps[0]) wText(w, `Last: ${one.exps[0].title || "Expense"} · ${wFmt(one.exps[0].cents)}`, 12, WC.sec);
  } else {
    const list = w.addStack();
    list.layoutVertically();
    list.spacing = 3;
    s.rows.slice(0, 2).forEach((r) => wEnvRow(list, r, IW, false, true));
  }
  return w;
}

var WIDGET_PREVIEW = null;
if (config.runsInWidget || WIDGET_PREVIEW) {
  const data = await loadData(false);
  const family = config.widgetFamily || WIDGET_PREVIEW;
  const widget = buildWidget(data, family, args.widgetParameter);
  if (config.runsInWidget) Script.setWidget(widget);
  else await widget["present" + family[0].toUpperCase() + family.slice(1)]();
  Script.complete();
} else {
  const wv = new WebView();
  await wv.loadHTML(buildHTML(await loadData()));
  let open = true;
  const closed = wv.present(true).then(() => {
    open = false;
  });
  const pause = (ms) => new Promise((r) => Timer.schedule(ms, false, () => r(null)));
  const GONE = {}, SLOW = {};
  async function probe(js, ms) {
    try {
      return await Promise.race([wv.evaluateJavaScript(js, false), pause(ms).then(() => GONE)]);
    } catch (e) {
      return GONE;
    }
  }
  async function untilPainted() {
    await pause(300);
    for (let i = 0; i < 150 && open; i++) {
      const painted = await probe("window.__painted === true", 2e3);
      if (painted === true) return true;
      if (painted === GONE) return false;
      await pause(100);
    }
    return true;
  }
  async function redraw() {
    try {
      await Promise.race([wv.loadHTML(buildHTML(await loadData(false))), pause(1e4)]);
    } catch (e) {
      console.error(e);
    }
    return untilPainted();
  }
  (async () => {
    let failed = 0;
    while (open && !await untilPainted() && ++failed <= 5) await redraw();
    failed = 0;
    let pending = null, slow = 0;
    while (open) {
      if (!pending) pending = wv.evaluateJavaScript("__wait()", true).catch(() => GONE);
      let msg = await Promise.race([pending, pause(6e3).then(() => SLOW)]);
      if (!open) break;
      if (msg === SLOW) {
        if (await probe("typeof __wait", 2e3) !== GONE) {
          if (++slow >= 3) {
            pending = null;
            slow = 0;
          }
          continue;
        }
        msg = GONE;
      }
      pending = null;
      slow = 0;
      if (msg === GONE) {
        if (++failed > 5) break;
        while (open && !await redraw() && ++failed <= 5) ;
        continue;
      }
      failed = 0;
      if (!msg) continue;
      let m;
      try {
        m = JSON.parse(msg);
      } catch (e) {
        console.error(e);
        continue;
      }
      if (m.type === "save") {
        try {
          fm.writeString(PATH, JSON.stringify(m.data));
        } catch (e) {
          console.error(e);
        }
      } else if (m.type === "share") {
        try {
          await ShareSheet.present([m.text]);
        } catch (e) {
          console.error(e);
        }
      } else if (m.type === "copy") {
        try {
          Pasteboard.copy(m.text);
        } catch (e) {
          console.error(e);
        }
      } else if (m.type === "plaid" || m.type === "update") {
        const handler = m.type === "plaid" ? PLAID : UPDATE;
        let reply;
        try {
          reply = { id: m.id, ok: true, result: await handler.handle(m.op, m.args || {}) };
        } catch (e) {
          const err = e && e.error_code ? { error_code: e.error_code, error_message: e.display_message || e.error_message } : { error_code: "SCRIPT", error_message: String(e && e.message || e) };
          reply = { id: m.id, ok: false, error: err };
        }
        try {
          await wv.evaluateJavaScript(`__reply(${JSON.stringify(reply).replace(/</g, "\\u003c")})`, false);
        } catch (e) {
          console.error(e);
        }
      }
    }
  })();
  await closed;
  Script.complete();
}
