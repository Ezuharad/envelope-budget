// icon-color: green; icon-glyph: envelope;
// Gudget 2.12.1 · build 22 · 6bab1f4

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
.icon{color:var(--blue);width:44px;height:44px;display:grid;place-items:center;margin-right:-10px}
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
.amt{text-align:right;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
.amt small{display:block;font-size:12px;font-weight:400;color:var(--sec)}
#envList .amt{flex:none;width:calc(var(--amt) + 2px)}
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
.cal-d .dots i{border-radius:50%;flex:none}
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
.acct{display:flex;align-items:center;gap:10px;width:100%;padding:6px 16px 6px 58px;min-height:48px;text-align:left;position:relative;font-size:15px}
.acct::before{content:"";position:absolute;left:58px;right:16px;top:0;height:.5px;background:var(--sep)}
.acct-ico{width:20px;height:20px;color:var(--sec);flex:none;display:flex}.acct-ico svg{width:20px;height:20px}
.acct .main{flex:1;min-width:0}
.acct-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pickenv .tick{display:flex;visibility:hidden}.pickenv .tick svg{color:var(--blue)}
.pickenv button.on .tick{visibility:visible}
.tm{position:relative;border-radius:10px;overflow:hidden}
.exp-seg{margin:12px 0 14px}.exp-seg[hidden]{display:none}
.exp-seg button{display:flex;align-items:center;justify-content:center;gap:5px;font-variant-numeric:tabular-nums}.exp-seg svg{width:20px;height:20px;display:block}.exp-seg button:first-child svg{width:24px;height:24px;margin:-2px 0}
.mi{display:inline-flex;width:13px;height:13px;margin-right:5px;vertical-align:-2px;color:var(--sec)}.mi svg{width:13px;height:13px}
/* Banks: account flags (not importing, hidden) after its type and number */
.bank-card .acct .meta .mi:first-of-type,.acct-show .flags .mi:first-child{margin-left:7px}
.pend .name,.pend .amt{font-style:italic}
.swipe-del.restore{background:var(--blue)}
.trash-ico{display:flex;width:18px;margin-right:8px;flex:none;font-style:normal}.trash-ico svg{width:18px;height:18px;color:var(--sec)!important}
.meta .trash-ico{display:inline-flex;width:12px;margin-right:5px;vertical-align:-1px}.meta .trash-ico svg{width:12px;height:12px}
.set-row .val.accent{color:var(--blue)}
#version{font-variant-numeric:tabular-nums}
.tm-cell{position:absolute;border-radius:5px;padding:5px 6px;text-align:left;color:#fff;overflow:hidden;display:flex;flex-direction:column;
justify-content:flex-start;gap:1px;transition:opacity .2s,filter .2s;text-shadow:0 1px 2px rgba(0,0,0,.25)}
.tm-cell span{font-size:12px;font-weight:600;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.tm-cell small{font-size:11px;opacity:.9;font-variant-numeric:tabular-nums}
.tm-cell.dim{filter:saturate(.35);opacity:.35!important}
.tm-cell.sel{box-shadow:inset 0 0 0 2px var(--card)}

/* Accounts tab */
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
.acct-facts{margin-top:18px}
.toggle.roomy{min-height:52px;font-size:17px}
.acct-facts .conn{min-height:46px}.acct-facts .val{color:var(--sec);font-variant-numeric:tabular-nums}
.amount.orange{color:var(--orange)}.amount.red{color:var(--red)}
.acct-show input{display:none}
.acct-show i{width:51px;height:31px;border-radius:16px;background:var(--fill);position:relative;flex:none;transition:background .2s}
.acct-show i::after{content:"";position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 2px 4px rgba(0,0,0,.2);transition:transform .2s}
.acct-show input:checked+i{background:var(--green)}.acct-show input:checked+i::after{transform:translateX(20px)}
.hidden-acct .main{opacity:.5}
`;

var CURRENCY = "$";
var VERSION = "2.12.1";
var BUILD = "22 · 6bab1f4";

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
${'(() => {\n  var boot = window.__boot;\n  var CUR = boot.cur;\n  var VER = boot.ver;\n  var BUILD = boot.build;\n  var data = (\n    boot.data\n  );\n  data.envelopes = data.envelopes || [];\n  data.expenses = data.expenses || [];\n  data.budgets = data.budgets || {};\n  data.moves = data.moves || [];\n  data.bank = data.bank || {};\n  data.bank.items = data.bank.items || [];\n  data.bank.inbox = data.bank.inbox || [];\n  data.bank.ignored = data.bank.ignored || [];\n  data.trash = data.trash || [];\n  var trashMoved = !!data.bank.trash;\n  if (trashMoved) {\n    for (const { trashedAt, ...item } of data.bank.trash) data.trash.push({ type: "charge", item, trashedAt });\n    delete data.bank.trash;\n  }\n  for (const it of data.bank.items) {\n    const accts = Object.values(it.accounts || {});\n    if (it.disabled && accts.length) {\n      for (const a of accts) a.noImport = true;\n      delete it.disabled;\n    }\n  }\n  data.bank.rules = data.bank.rules || {};\n  data.bank.ruleNames = data.bank.ruleNames || {};\n  data.bank.logos = data.bank.logos || {};\n  data.settings = data.settings || {};\n\n  var waiter = null;\n  var outq = [];\n  window.__wait = function() {\n    if (outq.length) {\n      completion(outq.shift());\n      return;\n    }\n    const done = completion;\n    waiter = done;\n    setTimeout(() => {\n      if (waiter === done) {\n        waiter = null;\n        done("");\n      }\n    }, 2e3);\n  };\n  function post(obj, isSave) {\n    const m = JSON.stringify(obj);\n    if (waiter) {\n      const w = waiter;\n      waiter = null;\n      w(m);\n      return;\n    }\n    if (isSave) {\n      const k = outq.findIndex((x) => x.startsWith(\'{"type":"save"\'));\n      if (k >= 0) {\n        outq[k] = m;\n        return;\n      }\n    }\n    outq.push(m);\n  }\n  function save() {\n    post({ type: "save", data }, true);\n  }\n  var calls = {};\n  var callSeq = 0;\n  function ask(type, op, args) {\n    return new Promise((resolve, reject) => {\n      const id = ++callSeq;\n      calls[id] = { resolve, reject };\n      post({ type, id, op, args });\n    });\n  }\n  var plaid = (op, args) => ask("plaid", op, args);\n  window.__reply = (r) => {\n    const c = calls[r.id];\n    if (!c) return;\n    delete calls[r.id];\n    r.ok ? c.resolve(r.result) : c.reject(r.error);\n  };\n\n  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];\n  var pad = (n) => String(n).padStart(2, "0");\n  var keyOf = (y, m) => `${y}-${pad(m + 1)}`;\n  var commas = (s) => s.replace(/\\B(?=(\\d{3})+(?!\\d))/g, ",");\n  function money(c, whole, cur) {\n    const a = Math.abs(c) / 100;\n    return (c < 0 ? "-" : "") + cur + commas(whole ? String(Math.round(a)) : a.toFixed(2));\n  }\n  function paceFrac(y, m) {\n    const n = new Date(), ny = n.getFullYear(), nm = n.getMonth();\n    if (y === void 0 || y === ny && m === nm) return n.getDate() / new Date(ny, nm + 1, 0).getDate();\n    return y < ny || y === ny && m < nm ? 1 : 0;\n  }\n  var paced = (e) => e.pace !== false;\n  var tone = (left, budget, y, m, tracksPace = true) => left < 0 ? "red" : tracksPace && budget > 0 && (budget - left) / budget > paceFrac(y, m) + 1e-9 ? "orange" : "green";\n  function totalTone(rows, y, m) {\n    const sumOf = (list, k) => list.reduce((a, r) => a + r[k], 0);\n    if (sumOf(rows, "budget") - sumOf(rows, "spent") < 0) return "red";\n    const p = rows.filter((r) => paced(r.e)), pb = sumOf(p, "budget");\n    return tone(pb - sumOf(p, "spent"), pb, y, m) === "green" ? "green" : "orange";\n  }\n  function netMoved(moves, id, y, m, skipId) {\n    let n = 0;\n    for (const v of moves || []) {\n      if (v.id === skipId) continue;\n      const d = new Date(v.ts);\n      if (d.getFullYear() !== y || d.getMonth() !== m) continue;\n      if (v.to === id) n += v.cents;\n      if (v.from === id) n -= v.cents;\n    }\n    return n;\n  }\n  function snapshotBudget(d, env, y, m) {\n    const snap = (d.budgets || {})[keyOf(y, m)];\n    return snap && env.id in snap ? snap[env.id] : env.budget;\n  }\n  var monthBudget = (d, env, y, m) => snapshotBudget(d, env, y, m) + netMoved(d.moves, env.id, y, m);\n  var showsSpent = (d) => (d.settings || {}).bars === "spent";\n  function barFrac(spent, budget, spentMode) {\n    const f = spentMode ? budget > 0 ? spent / budget : spent > 0 ? 1 : 0 : budget > 0 ? (budget - spent) / budget : 0;\n    return Math.max(0, Math.min(1, f));\n  }\n  var needsLogin = (code) => [\n    "ITEM_LOGIN_REQUIRED",\n    "PENDING_EXPIRATION",\n    "PENDING_DISCONNECT",\n    "NO_TOKEN",\n    "OAUTH_INVALID_TOKEN",\n    "OAUTH_CONSENT_EXPIRED",\n    "INVALID_ACCESS_TOKEN"\n  ].includes(code);\n  var signInNeeded = (d) => (d.bank && d.bank.items || []).some((it) => !!it.error && needsLogin(it.error.error_code));\n  var CARD_WARN_DEFAULT = 30;\n  var cardWarnPct = (d) => {\n    const v = (d.settings || {}).cardWarn;\n    return typeof v === "number" ? v : CARD_WARN_DEFAULT;\n  };\n  var cardUsed = (a) => {\n    const b = a.bal;\n    if (!b || !b.limit || b.limit <= 0 || b.current == null) return null;\n    return Math.max(0, b.current) / b.limit;\n  };\n  function cardTone(a, warnPct) {\n    const u = cardUsed(a);\n    if (u == null) return "green";\n    if (u >= 1 - 1e-9) return "red";\n    return warnPct > 0 && u * 100 >= warnPct - 1e-9 ? "orange" : "green";\n  }\n\n  var uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);\n  var nowYM = () => {\n    const d = new Date();\n    return { y: d.getFullYear(), m: d.getMonth() };\n  };\n  var daysIn = (y, m) => new Date(y, m + 1, 0).getDate();\n  var isCur = (y, m) => {\n    const n = nowYM();\n    return n.y === y && n.m === m;\n  };\n  var todayStr = () => {\n    const d = new Date();\n    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;\n  };\n  var esc = (s) => String(s).replace(/[&<>"\']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", \'"\': "&quot;", "\'": "&#39;" })[c]);\n  var targetOf = (e) => (\n    e.target\n  );\n  var sum = (a) => a.reduce((t, x) => t + x.cents, 0);\n  var $ = (s, r = document) => r.querySelector(s);\n  var fmt = (c, whole) => money(c, whole, CUR);\n  function parseCents(s) {\n    s = String(s || "").replace(/[^0-9.,]/g, "");\n    const dec = s.match(/[.,](\\d{1,2})$/);\n    s = dec ? s.slice(0, -dec[0].length).replace(/[.,]/g, "") + "." + dec[1] : s.replace(/[.,]/g, "");\n    const n = parseFloat(s);\n    return isNaN(n) ? null : Math.round(n * 100);\n  }\n\n  var I = {\n    grip: \'<svg viewBox="0 0 22 22" width="22" height="22"><path d="M4 7h14M4 11h14M4 15h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>\',\n    env: \'<svg viewBox="0 0 28 28"><rect x="3.5" y="6.5" width="21" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M4.5 8.5l9.5 6.5 9.5-6.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>\',\n    wallet: \'<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="M7 8.5l11.5-3.3a1.5 1.5 0 0 1 1.9 1.1l.5 2.2"/><rect x="4.5" y="8.5" width="19" height="14" rx="2.5"/><path d="M23.5 13h-4.2a2.5 2.5 0 0 0 0 5h4.2"/><circle cx="19.6" cy="15.5" r=".4" fill="currentColor"/></svg>\',\n    chart: \'<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="4.5" y="13" width="5" height="10.5" rx="1.3"/><rect x="11.5" y="5" width="5" height="18.5" rx="1.3"/><rect x="18.5" y="9.5" width="5" height="14" rx="1.3"/></svg>\',\n    list: \'<svg viewBox="0 0 28 28"><path d="M10 8h13M10 14h13M10 20h13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="5.5" cy="8" r="1.4" fill="currentColor"/><circle cx="5.5" cy="14" r="1.4" fill="currentColor"/><circle cx="5.5" cy="20" r="1.4" fill="currentColor"/></svg>\',\n    inbox: \'<svg viewBox="0 0 28 28"><path d="M4.5 15.5l3-9.5h13l3 9.5v6a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M4.5 15.5h5.5a4 4 0 0 0 8 0h5.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>\',\n    gear: \'<svg viewBox="0 0 24 24"><path d="M12 1.8L12.4 1.81L12.8 1.83L13.2 1.87L13.53 2.36L13.7 3.43L13.82 4.43L14.04 4.78L14.32 4.87L14.6 4.96L14.87 5.07L15.14 5.19L15.4 5.32L15.66 5.46L16.07 5.36L16.85 4.73L17.74 4.1L18.31 3.99L18.62 4.24L18.92 4.51L19.21 4.79L19.49 5.08L19.76 5.38L20.01 5.69L19.9 6.26L19.27 7.15L18.64 7.93L18.54 8.34L18.68 8.6L18.81 8.86L18.93 9.13L19.04 9.4L19.13 9.68L19.22 9.96L19.57 10.18L20.57 10.3L21.64 10.47L22.13 10.8L22.17 11.2L22.19 11.6L22.2 12L22.19 12.4L22.17 12.8L22.13 13.2L21.64 13.53L20.57 13.7L19.57 13.82L19.22 14.04L19.13 14.32L19.04 14.6L18.93 14.87L18.81 15.14L18.68 15.4L18.54 15.66L18.64 16.07L19.27 16.85L19.9 17.74L20.01 18.31L19.76 18.62L19.49 18.92L19.21 19.21L18.92 19.49L18.62 19.76L18.31 20.01L17.74 19.9L16.85 19.27L16.07 18.64L15.66 18.54L15.4 18.68L15.14 18.81L14.87 18.93L14.6 19.04L14.32 19.13L14.04 19.22L13.82 19.57L13.7 20.57L13.53 21.64L13.2 22.13L12.8 22.17L12.4 22.19L12 22.2L11.6 22.19L11.2 22.17L10.8 22.13L10.47 21.64L10.3 20.57L10.18 19.57L9.96 19.22L9.68 19.13L9.4 19.04L9.13 18.93L8.86 18.81L8.6 18.68L8.34 18.54L7.93 18.64L7.15 19.27L6.26 19.9L5.69 20.01L5.38 19.76L5.08 19.49L4.79 19.21L4.51 18.92L4.24 18.62L3.99 18.31L4.1 17.74L4.73 16.85L5.36 16.07L5.46 15.66L5.32 15.4L5.19 15.14L5.07 14.87L4.96 14.6L4.87 14.32L4.78 14.04L4.43 13.82L3.43 13.7L2.36 13.53L1.87 13.2L1.83 12.8L1.81 12.4L1.8 12L1.81 11.6L1.83 11.2L1.87 10.8L2.36 10.47L3.43 10.3L4.43 10.18L4.78 9.96L4.87 9.68L4.96 9.4L5.07 9.13L5.19 8.86L5.32 8.6L5.46 8.34L5.36 7.93L4.73 7.15L4.1 6.26L3.99 5.69L4.24 5.38L4.51 5.08L4.79 4.79L5.08 4.51L5.38 4.24L5.69 3.99L6.26 4.1L7.15 4.73L7.93 5.36L8.34 5.46L8.6 5.32L8.86 5.19L9.13 5.07L9.4 4.96L9.68 4.87L9.96 4.78L10.18 4.43L10.3 3.43L10.47 2.36L10.8 1.87L11.2 1.83L11.6 1.81Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.3" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>\',\n    trash: \'<svg viewBox="0 0 24 24"><path d="M4.5 6.5h15M9.5 6.5V4.8c0-.7.5-1.3 1.2-1.3h2.6c.7 0 1.2.6 1.2 1.3v1.7M6.5 6.5l.9 12.6c.1 1 .9 1.9 2 1.9h5.2c1 0 1.9-.8 2-1.9l.9-12.6M10.2 10.5v6.5M13.8 10.5v6.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>\',\n    eyeOff: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 3.5l16 17" stroke-width="2"/></svg>\',\n    noImport: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 13.5l2.6-8h11.8l2.6 8v5a1.5 1.5 0 0 1-1.5 1.5h-14a1.5 1.5 0 0 1-1.5-1.5z"/><path d="M3.5 13.5h4.8a3.7 3.7 0 0 0 7.4 0h4.8"/><path d="M3.5 3l17 18" stroke-width="2"/></svg>\',\n    card: \'<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12.5" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 10.2h18" stroke="currentColor" stroke-width="2.2"/></svg>\',\n    binLid: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><g class="lid"><path d="M4.5 6.5h15M9.5 6.5V4.8c0-.7.5-1.3 1.2-1.3h2.6c.7 0 1.2.6 1.2 1.3v1.7"/></g><path d="M6.5 6.5l.9 12.6c.1 1 .9 1.9 2 1.9h5.2c1 0 1.9-.8 2-1.9l.9-12.6M10.2 10.5v6.5M13.8 10.5v6.5"/></svg>\',\n    undo: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g class="arr"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></g></svg>\',\n    hLine: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4v16h16"/><path d="M7.3 7.3l4.3 5.1 3.4-2.6 4.7 6"/></svg>\',\n    hCal: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path d="M7.8 13.2h.4M11.8 13.2h.4M15.8 13.2h.4M7.8 16.6h.4M11.8 16.6h.4" stroke-width="2.2"/></svg>\',\n    hArea: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M11.5 4v16M11.5 12.5h9M16 12.5V20"/></svg>\',\n    archive: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="4.5" width="18" height="4.5" rx="1.2"/><path d="M4.7 9v9.3c0 .9.7 1.7 1.7 1.7h11.2c1 0 1.7-.8 1.7-1.7V9M10 12.6h4"/></svg>\',\n    pencil: \'<svg viewBox="0 0 24 24"><path d="M4.5 19.5l1-4.2L16 4.8a2.1 2.1 0 0 1 3 3L8.7 18.5zM14.2 6.6l3.2 3.2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>\',\n    refund: \'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><g class="rot"><path d="M4 12A8 8 0 1 0 7.1 5.6"/><path d="M4.2 8l1.8-3.8 2.2 2.8z" fill="currentColor" stroke-width="1.4"/></g><path d="M14.2 9.4c-.4-.8-1.2-1.2-2.2-1.2-1.3 0-2.3.7-2.3 1.7 0 2.4 4.7 1.4 4.7 3.9 0 1.1-1 1.9-2.4 1.9-1.1 0-2-.5-2.5-1.3M12 6.9v1.3M12 15.7v1.4"/></svg>\',\n    tickW: \'<svg viewBox="0 0 16 16"><path d="M3.5 8.3l3 3 6-6.6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>\',\n    tick: \'<svg viewBox="0 0 16 16" width="16" height="16"><path d="M2.5 8.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>\',\n    spinner: \'<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>\',\n    bank: \'<svg viewBox="0 0 28 28"><path d="M4 11L14 5l10 6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"/><path d="M7 12v8M11.5 12v8M16.5 12v8M21 12v8M4 23h20" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>\',\n    check: \'<svg viewBox="0 0 28 28"><circle cx="14" cy="14" r="10" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M9.5 14.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>\',\n    search: \'<svg viewBox="0 0 20 20"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M13 13l4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>\',\n    xcircle: \'<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.5" fill="currentColor"/><path d="M7 7l6 6M13 7l-6 6" style="stroke:var(--bg)" stroke-width="1.8" stroke-linecap="round"/></svg>\',\n    left: \'<svg viewBox="0 0 11 19"><path d="M9.5 1.5l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>\',\n    right: \'<svg viewBox="0 0 11 19"><path d="M1.5 1.5l8 8-8 8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>\',\n    disc: \'<svg viewBox="0 0 8 14" width="8" height="14"><path d="M1 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>\'\n  };\n\n  var COLORS = ["blue", "green", "orange", "purple", "pink", "teal", "yellow", "indigo", "brown", "mint", "red", "gray"];\n  var col = (e) => `var(--c-${COLORS.includes(e.color) ? e.color : "gray"})`;\n  var dot = (e) => `<span class="dot" style="background:${col(e)}"></span>`;\n  var active = () => data.envelopes.filter((e) => !e.deleted);\n  var nextColor = () => {\n    const used = new Set(active().map((e) => e.color));\n    return COLORS.slice(0, 10).find((c) => !used.has(c)) || COLORS[active().length % 10];\n  };\n  var colored = false;\n  data.envelopes.forEach((e, i) => {\n    if (!COLORS.includes(e.color)) {\n      e.color = COLORS[i % 10];\n      colored = true;\n    }\n  });\n  if (colored) save();\n  var envById = (id) => data.envelopes.find((e) => e.id === id);\n  function ensureSnapshot() {\n    const { y, m } = nowYM();\n    const k = keyOf(y, m);\n    const snap = data.budgets[k] || (data.budgets[k] = {});\n    let changed = false;\n    for (const e of active()) if (!(e.id in snap)) {\n      snap[e.id] = e.budget;\n      changed = true;\n    }\n    if (changed) save();\n  }\n  function setCurrentBudget(id, cents) {\n    const { y, m } = nowYM();\n    (data.budgets[keyOf(y, m)] || (data.budgets[keyOf(y, m)] = {}))[id] = cents;\n  }\n  var budgetFor = (env, y, m) => monthBudget(data, env, y, m);\n  function expensesFor(id, y, m) {\n    return data.expenses.filter((x) => {\n      const d = new Date(x.ts);\n      return x.env === id && d.getFullYear() === y && d.getMonth() === m;\n    });\n  }\n  function envelopesForMonth(y, m) {\n    const snap = data.budgets[keyOf(y, m)] || {};\n    return data.envelopes.filter((e) => e.id in snap || expensesFor(e.id, y, m).length || isCur(y, m) && !e.deleted);\n  }\n  function savedThrough(y, m) {\n    const n = nowYM();\n    let end = { y, m };\n    if (y > n.y || y === n.y && m >= n.m) end = n.m ? { y: n.y, m: n.m - 1 } : { y: n.y - 1, m: 11 };\n    let start = null;\n    const seen = (Y, M) => {\n      if (!start || Y < start.y || Y === start.y && M < start.m) start = { y: Y, m: M };\n    };\n    for (const x of [...data.expenses, ...data.moves]) {\n      const d = new Date(x.ts);\n      seen(d.getFullYear(), d.getMonth());\n    }\n    for (const k of Object.keys(data.budgets)) {\n      const [Y, Mo] = k.split("-").map(Number);\n      seen(Y, Mo - 1);\n    }\n    let cents = 0, months = 0;\n    let first = null;\n    for (let Y = start ? start.y : 0, Mo = start ? start.m : 0; start && (Y < end.y || Y === end.y && Mo <= end.m); ) {\n      const envs = envelopesForMonth(Y, Mo);\n      if (envs.length) {\n        cents += envs.reduce((a, e) => a + budgetFor(e, Y, Mo) - sum(expensesFor(e.id, Y, Mo)), 0);\n        months++;\n        if (!first) first = { y: Y, m: Mo };\n      }\n      if (Mo === 11) {\n        Y++;\n        Mo = 0;\n      } else Mo++;\n    }\n    return { cents, months, first };\n  }\n\n  var PAY = {\n    venmo: {\n      name: "Venmo",\n      color: "#008CFF",\n      mark: "V",\n      hint: "@username",\n      link: (u, c, note) => `https://venmo.com/${encodeURIComponent(u.replace(/^@/, ""))}?txn=pay&amount=${(c / 100).toFixed(2)}&note=${encodeURIComponent(note).replace(/%20/g, "+")}`\n    },\n    cashapp: {\n      name: "Cash App",\n      color: "#00C244",\n      mark: "$",\n      hint: "$Cashtag",\n      link: (u, c) => `https://cash.app/$${encodeURIComponent(u.replace(/^\\$/, ""))}/${(c / 100).toFixed(2)}`\n    },\n    paypal: {\n      name: "PayPal",\n      color: "#003087",\n      mark: "P",\n      hint: "paypal.me name",\n      link: (u, c) => `https://paypal.me/${encodeURIComponent(u.replace(/^.*paypal\\.me\\//i, "").replace(/\\/.*$/, ""))}/${(c / 100).toFixed(2)}`\n    }\n  };\n  var payMark = (k) => `<svg viewBox="0 0 24 24"><text x="12" y="${k === "cashapp" ? 18 : 17.5}" text-anchor="middle" font-size="${k === "cashapp" ? 18 : 17}" font-weight="800" font-family="-apple-system,system-ui,sans-serif" fill="currentColor">${PAY[k].mark}</text></svg>`;\n  var payCfg = () => {\n    const p = data.settings.pay;\n    return p && PAY[p.use] && (p.names || {})[p.use] ? { key: p.use, svc: PAY[p.use], user: p.names[p.use] } : null;\n  };\n\n  var acctType = (t) => ({ credit: "Credit card", depository: "Bank account", loan: "Loan", investment: "Investment" })[t] || "Account";\n  var flag = (svg, label) => `<span class="mi" role="img" aria-label="${label}">${svg}</span>`;\n  var flags = (a) => (a.noImport ? flag(I.noImport, "Not importing") : "") + (a.hidden ? flag(I.eyeOff, "Hidden") : "");\n  function bankStatus(it) {\n    if (it.error && needsLogin(it.error.error_code)) return { text: "Needs you to sign in again", bad: true };\n    if (it.error) return { text: needsLogin(it.error.error_code) ? "Needs you to sign in again" : it.error.error_message || "Sync failed", bad: true };\n    return { text: `Synced ${ago(it.lastSync)}`, bad: false };\n  }\n  function groupStatus(g) {\n    const sts = g.map(bankStatus);\n    return sts.find((x) => x.bad) || sts[0];\n  }\n  var groupAccounts = (g) => g.flatMap((it) => Object.entries(it.accounts).map(([id, a]) => ({ it, id, a })));\n  function banksHTML() {\n    return bankGroups().map((g) => {\n      const st = groupStatus(g), head = g[0];\n      return `<div class="group bank-card">\n        <button class="conn" data-act="bank" data-id="${head.item_id}"><span class="bank-ico">${I.bank}</span>\n          <div class="main"><div class="name">${esc(head.name)}</div><div class="meta ${st.bad ? "neg" : ""}">${esc(st.text)}</div></div>\n          <span class="disclosure">${I.disc}</span></button>\n        ${groupAccounts(g).map(({ it, id, a }) => `<button class="acct${a.hidden ? " hidden-acct" : ""}" data-act="acct" data-id="${esc(it.item_id + ":" + id)}">\n          <span class="acct-ico">${I.card}</span><div class="main"><div class="acct-name">${esc(acctName(a))}</div><div class="meta">${acctType(a.type)}${a.mask ? " ••" + esc(a.mask) : ""}${flags(a)}</div></div>\n          <span class="disclosure">${I.disc}</span></button>`).join("")}\n      </div>`;\n    }).join("") + `<button class="add-btn" data-act="bankconnect">Connect Another</button>`;\n  }\n  function bankSheet(id) {\n    const g = bankGroupOf(id);\n    if (!g.length) return;\n    const head = g[0], st = groupStatus(g);\n    const broken = g.find((it) => it.error && needsLogin(it.error.error_code));\n    const since = g.map((it) => it.since).filter(Boolean).sort()[0] || "";\n    const [, sm, sd] = since.split("-").map(Number);\n    const waiting = (it, acc) => bank.inbox.filter((x) => x.item_id === it.item_id && x.account_id === acc).length;\n    const key = (it, acc) => esc(it.item_id + ":" + acc);\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><span></span><div class="sheet-title">${esc(head.name)}</div><button class="link bold" id="done">Done</button></div>\n      <div class="group"><div class="conn"><span class="bank-ico">${I.bank}</span><div class="main">\n        <div class="name">${esc(head.name)}</div><div class="meta ${st.bad ? "neg" : ""}">${esc(st.text)}</div>\n        ${sm ? `<div class="meta">Charges from ${MONTHS[sm - 1].slice(0, 3)} ${sd} on</div>` : ""}</div></div></div>\n      <div class="form-title">Show on Accounts Tab</div>\n      <div class="group">${groupAccounts(g).map(({ it, id: acc, a }) => `<label class="conn acct-show"><div class="main">\n        <div class="acct-name">${esc(acctName(a))}</div>\n        <div class="meta">${acctType(a.type)}${a.mask ? " ••" + esc(a.mask) : ""}${waiting(it, acc) ? ` · ${waiting(it, acc)} to sort` : ""}<span class="flags">${flags(a)}</span></div></div>\n        <input type="checkbox" data-show="${key(it, acc)}" aria-label="Show ${esc(acctName(a))}" ${a.hidden ? "" : "checked"}><i></i></label>`).join("") || `<div class="conn"><div class="meta">None yet</div></div>`}</div>\n      <button class="add-btn" id="addacc" style="margin-top:12px">Add Accounts</button>\n      ${broken ? `<button class="add-btn" id="reconnect">Reconnect</button>` : ""}\n      <button class="danger-btn" id="unlink" style="margin-top:14px">Disconnect</button>`);\n    $("#done", sheet).onclick = close;\n    sheet.addEventListener("change", (e) => {\n      const k = e.target.dataset && e.target.dataset.show;\n      if (!k) return;\n      const [itemId, acc] = k.split(":"), it = bankItem(itemId), a = it && it.accounts[acc];\n      if (!a) return;\n      if (e.target.checked) delete a.hidden;\n      else a.hidden = true;\n      e.target.closest(".acct-show").querySelector(".flags").innerHTML = flags(a);\n      save();\n      render();\n    });\n    if (broken) $("#reconnect", sheet).onclick = () => {\n      close();\n      connectBank(broken.item_id);\n    };\n    $("#addacc", sheet).onclick = () => {\n      close();\n      connectBank(head.item_id, true);\n    };\n    $("#unlink", sheet).onclick = () => {\n      close();\n      setTimeout(() => confirmUnlink(id), 250);\n    };\n  }\n  function confirmUnlink(id) {\n    const g = bankGroupOf(id);\n    if (!g.length) return;\n    const { sheet, close } = openSheet(`\n      <div class="as-group"><div class="as-msg"><b>Disconnect ${esc(g[0].name)}?</b>Charges already sorted stay in your envelopes. Plaid\'s free plan won\'t give this connection slot back.</div>\n      <button class="as-btn danger" id="yes">Disconnect</button></div>\n      <button class="as-btn cancel" id="no">Cancel</button>`, "as");\n    $("#no", sheet).onclick = close;\n    $("#yes", sheet).onclick = async () => {\n      close();\n      const ids = g.map((it) => it.item_id);\n      for (const itemId of ids) {\n        try {\n          await plaid("remove", { itemId });\n        } catch (e) {\n        }\n      }\n      bank.items = bank.items.filter((i) => !ids.includes(i.item_id));\n      bank.inbox = bank.inbox.filter((x) => !ids.includes(x.item_id));\n      save();\n      render();\n      toast("Disconnected");\n    };\n  }\n\n  var ico = (svg, label) => `<i class="mi" role="img" aria-label="${label}">${svg}</i>`;\n  function metaLine({ env, imported, ts, where }) {\n    const d = new Date(ts);\n    return (env ? `${dot(env)}${esc(env.name)} · ` : "") + (where === "inbox" ? ico(I.inbox, "In Inbox") : where === "trash" ? ico(I.trash, "In Trash") : "") + (imported === void 0 ? "" : imported ? ico(I.card, "Imported") : ico(I.pencil, "Added by hand")) + `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`;\n  }\n  function rightActs(kind, cents) {\n    if (kind === "trash" || !(cents > 0)) return "";\n    const pay = !!payCfg();\n    return kind === "inbox" ? pay ? "pay" : "" : pay ? "refund pay" : "refund";\n  }\n  function front(acts, id) {\n    if (!acts) return "";\n    const pc = payCfg(), first = acts.split(" ")[0];\n    return `<button class="swipe-right" data-act="${first === "refund" ? "refund" : "payreq"}" data-id="${esc(id)}" aria-label="${first === "refund" ? "Refund" : "Request with " + pc.svc.name}">\n      <span class="sr"><i class="sr-refund">${I.refund}</i>${pc ? `<i class="sr-pay">${payMark(pc.key)}</i>` : ""}</span></button>`;\n  }\n  var behind = (kind, act, id) => kind === "trash" ? `<button class="swipe-del restore" data-act="restore" data-id="${esc(id)}" aria-label="Restore"><span class="sd">${I.undo}</span></button>` : `<button class="swipe-del" data-act="${act}" data-id="${esc(id)}" aria-label="Delete"><span class="sd">${I.binLid}</span></button>`;\n  function expRow(x, withEnv, kind = "", where) {\n    const env = withEnv && envById(x.env), trash = kind === "trash", acts = rightActs(kind, x.cents);\n    return `<div class="swipe" data-id="${x.id}"${trash ? \' data-kind="trash"\' : ""}${acts ? ` data-right="${acts}"` : ""}>${front(acts, x.id)}${behind(kind, "expdel", x.id)}\n      <div class="swipe-body${x.pending ? " pend" : ""}" data-act="${trash ? "trashitem" : "expedit"}" data-id="${x.id}">\n        <div class="main"><div class="name" style="font-weight:400">${esc(x.title || (x.cents < 0 ? "Refund" : "Expense"))}</div>\n        <div class="meta">${metaLine({ env, imported: !!x.plaidId, ts: x.ts, where })}</div></div>\n        <div class="amt ${x.cents < 0 ? "green" : ""}">${x.cents < 0 ? "+" + fmt(-x.cents) : fmt(x.cents)}</div>\n      </div></div>`;\n  }\n  function moveRow(v, kind = "", where) {\n    const a = envById(v.from), b = envById(v.to), trash = kind === "trash";\n    return `<div class="swipe" data-id="${v.id}"${trash ? \' data-kind="trash"\' : ""}>${behind(kind, "expdel", v.id)}\n      <div class="swipe-body" data-act="${trash ? "trashitem" : "moveedit"}" data-id="${v.id}">\n        <div class="main"><div class="name" style="font-weight:400">${dot(a)}${esc(a.name)} → ${dot(b)}${esc(b.name)}</div>\n        <div class="meta">${metaLine({ ts: v.ts, where })}</div></div>\n        <div class="amt moved">${fmt(v.cents)}</div>\n      </div></div>`;\n  }\n\n  function drawChart(box, { y, m, budget, rem, bands = [], color, onDay, upfront = 0 }) {\n    const W = box.clientWidth || 315, H = 190;\n    const days = daysIn(y, m), last = rem.length - 1;\n    const tops = bands.length ? bands[bands.length - 1].top : [];\n    const top = Math.max(budget, ...rem, ...tops, 100), bottom = Math.min(0, ...rem);\n    let best = null;\n    for (let mag = 1; mag <= 1e9; mag *= 10) for (const k of [1, 2, 2.5, 5]) {\n      const step = k * mag * 100, lo = Math.floor(bottom / step) * step, n = Math.floor((top - lo) / step + 1e-9);\n      if (n < 3 || n > 6) continue;\n      const waste = bottom - lo, score = waste * 10 + Math.abs(n - 5) * step * 0.01;\n      if (!best || score < best.score) best = { step, lo, score };\n    }\n    if (!best) best = { step: (top - bottom) / 4, lo: bottom };\n    const minV = best.lo, maxV = top + (top - minV) * 0.04;\n    const L = 46, R = 8, T = 10, B = 22, pw = W - L - R, ph = H - T - B;\n    const X = (d) => L + d / days * pw, Y = (v) => T + (maxV - v) / (maxV - minV) * ph;\n    const f = (n) => n.toFixed(1);\n    const line = (arr) => arr.map((v, d) => `${f(X(d))},${f(Y(v))}`);\n    let s = "";\n    const ticks = [];\n    for (let v = minV; v <= top + 1e-6; v += best.step) ticks.push(Math.round(v));\n    for (const v of ticks) {\n      s += `<line class="${v === 0 && minV < 0 ? "c-zero" : "c-grid"}" x1="${L}" x2="${W - R}" y1="${f(Y(v))}" y2="${f(Y(v))}"/>`;\n      s += `<text class="c-lbl" x="${L - 6}" y="${f(Y(v) + 3.5)}" text-anchor="end">${fmt(v, true)}</text>`;\n    }\n    for (const d of [1, 8, 15, 22, days]) s += `<text class="c-lbl" x="${f(X(d))}" y="${H - 6}" text-anchor="middle">${d}</text>`;\n    for (const b of bands)\n      s += `<polygon class="c-band" style="fill:${b.color}" points="${line(b.top).join(" ")} ${line(b.bottom).reverse().join(" ")}"/>`;\n    if (upfront > 0) s += `<polyline class="c-ideal" points="${f(X(0))},${f(Y(budget))} ${f(X(1))},${f(Y((budget - upfront) * (1 - 1 / days)))} ${f(X(days))},${f(Y(0))}"/>`;\n    else s += `<line class="c-ideal" x1="${f(X(0))}" y1="${f(Y(budget))}" x2="${f(X(days))}" y2="${f(Y(0))}"/>`;\n    const pts = line(rem).join(" ");\n    if (!bands.length) s += `<polygon class="c-area" points="${f(X(0))},${f(Y(0))} ${pts} ${f(X(last))},${f(Y(0))}"/>`;\n    s += `<polyline class="c-line" points="${pts}"/>`;\n    s += `<g id="scrub" style="display:none"><rect class="c-dim" id="sdim" y="${T - 2}" height="${ph + 4}" x="${W - R}" width="0"/><line class="c-scrub" id="sl" y1="${T}" y2="${T + ph}"/><circle class="c-dot" id="sd" r="5"/></g>`;\n    s += `<circle class="c-dot" id="end" r="4.5" cx="${f(X(last))}" cy="${f(Y(rem[last]))}"/>`;\n    const neg = rem[last] < 0;\n    box.innerHTML = `<svg class="${neg ? "neg" : ""}" style="--line:${color}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;\n    onDay(null);\n    const svg = $("svg", box), g = $("#scrub", box), sl = $("#sl", box), sd = $("#sd", box), end = $("#end", box), dim = $("#sdim", box);\n    const scrub = (e) => {\n      const t = e.touches ? e.touches[0] : e;\n      const x = t.clientX - svg.getBoundingClientRect().left;\n      const d = Math.max(0, Math.min(last, Math.round((x - L) / pw * days)));\n      g.style.display = "";\n      end.style.display = "none";\n      sl.setAttribute("x1", X(d));\n      sl.setAttribute("x2", X(d));\n      sd.setAttribute("cx", X(d));\n      sd.setAttribute("cy", Y(rem[d]));\n      dim.setAttribute("x", X(d));\n      dim.setAttribute("width", Math.max(0, W - R - X(d)));\n      onDay(d);\n    };\n    const stop = () => {\n      g.style.display = "none";\n      end.style.display = "";\n      onDay(null);\n    };\n    svg.addEventListener("touchstart", scrub, { passive: true });\n    svg.addEventListener("touchmove", scrub, { passive: true });\n    svg.addEventListener("touchend", stop);\n    svg.addEventListener("touchcancel", stop);\n  }\n  var lastDay = (y, m) => isCur(y, m) ? ( new Date()).getDate() : daysIn(y, m);\n  function dailyTotals(id, y, m) {\n    const byDay = new Array(daysIn(y, m) + 1).fill(0), cnt = byDay.slice();\n    for (const x of expensesFor(id, y, m)) {\n      const d = new Date(x.ts).getDate();\n      byDay[d] += x.cents;\n      cnt[d]++;\n    }\n    return { byDay, cnt };\n  }\n  function mountAllChart() {\n    const box = $("#chart");\n    if (!box) return;\n    const { y, m } = state.hist, last = lastDay(y, m), mon = MONTHS[m].slice(0, 3);\n    const all = envelopesForMonth(y, m).map((e) => {\n      const { byDay } = dailyTotals(e.id, y, m), cum = [0];\n      for (let d = 1; d <= last; d++) cum.push(cum[d - 1] + byDay[d]);\n      return { e, cum, byDay };\n    });\n    const series = all.filter((s) => shown(s.e.id));\n    const budget = series.reduce((a, s) => a + budgetFor(s.e, y, m), 0);\n    const upfront = series.filter((s) => !paced(s.e)).reduce((a, s) => a + budgetFor(s.e, y, m), 0);\n    const rem = [];\n    for (let d = 0; d <= last; d++) rem.push(budget - series.reduce((a, s) => a + s.cum[d], 0));\n    let base = rem.slice();\n    const bands = series.map((s) => {\n      const top = base.map((v, d) => v + Math.max(0, s.cum[d]));\n      const b = { color: col(s.e), bottom: base, top };\n      base = top;\n      return b;\n    });\n    const readout = $("#readout"), chips = $("#chips");\n    drawChart(box, {\n      y,\n      m,\n      budget,\n      rem,\n      bands,\n      upfront,\n      color: "var(--label)",\n      onDay: (d) => {\n        const k = d === null ? last : d;\n        readout.innerHTML = d === null ? `${isCur(y, m) ? "Today" : `${mon} ${last}`} · <b>${fmt(rem[last])}</b>` : d === 0 ? `Start · <b>${fmt(rem[0])}</b>` : `${mon} ${d} · <b>${fmt(rem[d])}</b>`;\n        chips.innerHTML = all.map((s) => legendRow(s.e, s.cum[k])).join("");\n      }\n    });\n  }\n  function pickedNow() {\n    if (state.only) return state.only;\n    const { y, m } = state.hist, envs = envelopesForMonth(y, m), p = envs.filter(paced);\n    return new Set(p.length && p.length < envs.length ? p.map((e) => e.id) : []);\n  }\n  var shown = (id) => {\n    const s = pickedNow();\n    return !s.size || s.has(id);\n  };\n  var legendRow = (e, cents) => {\n    const off = !shown(e.id);\n    return `<button class="${off ? "off" : ""}" data-act="legend" data-id="${e.id}" aria-pressed="${!off}">\n      <span class="chk" style="--c:${col(e)}">${off ? "" : I.tickW}</span><em>${esc(e.name)}</em><b>${fmt(cents)}</b></button>`;\n  };\n  function mountCalendar() {\n    const box = $("#chart");\n    if (!box) return;\n    const { y, m } = state.hist, days = daysIn(y, m), mon = MONTHS[m].slice(0, 3);\n    const today = isCur(y, m) ? ( new Date()).getDate() : 0;\n    const future = (d) => isCur(y, m) && d > today;\n    const all = envelopesForMonth(y, m).map((e) => ({ e, byDay: dailyTotals(e.id, y, m).byDay }));\n    const series = all.filter((s) => shown(s.e.id));\n    const dayTotal = (d) => series.reduce((a, s) => a + s.byDay[d], 0);\n    const sel = state.calDay && state.calDay <= days && !future(state.calDay) ? state.calDay : null;\n    const cellW = ((box.clientWidth || 330) - 6 * 4) / 7;\n    const BOX_W = Math.max(20, Math.floor(cellW - 8)), BOX_H = 30, GAP = 2, MIN_D = 4, MAX_D = Math.min(18, BOX_W);\n    const amounts = [];\n    for (const s of series) for (let d = 1; d <= days; d++) if (s.byDay[d]) amounts.push(Math.abs(s.byDay[d]));\n    amounts.sort((a, b) => a - b);\n    const peak = Math.max(1, amounts.length ? amounts[Math.floor((amounts.length - 1) * 0.9)] : 1);\n    const diam = (c) => MIN_D + (MAX_D - MIN_D) * Math.sqrt(Math.min(1, Math.abs(c) / peak));\n    function fit(ds) {\n      for (let k = 1; k > 0.05; k *= 0.92) {\n        const sz = ds.map((d) => d * k), rows = [];\n        let row = [], w = 0;\n        for (const d of sz) {\n          if (row.length && w + GAP + d > BOX_W) {\n            rows.push(row);\n            row = [];\n            w = 0;\n          }\n          w += (row.length ? GAP : 0) + d;\n          row.push(d);\n        }\n        rows.push(row);\n        const h = rows.reduce((a, r) => a + Math.max(...r), 0) + GAP * (rows.length - 1);\n        const wMax = Math.max(...rows.map((r) => r.reduce((a, b) => a + b, 0) + GAP * (r.length - 1)));\n        if (h <= BOX_H && wMax <= BOX_W) return sz;\n      }\n      return ds.map(() => 2);\n    }\n    const dotsFor = (d) => {\n      const hits = series.filter((s) => s.byDay[d]);\n      const sz = fit(hits.map((s) => diam(s.byDay[d])));\n      return hits.map((s, i) => {\n        const px = sz[i].toFixed(1), c = col(s.e);\n        return s.byDay[d] > 0 ? `<i style="width:${px}px;height:${px}px;background:${c}"></i>` : `<i style="width:${px}px;height:${px}px;box-shadow:inset 0 0 0 1.5px ${c}"></i>`;\n      }).join("");\n    };\n    let g = ["S", "M", "T", "W", "T", "F", "S"].map((h) => `<div class="cal-h">${h}</div>`).join("");\n    for (let i = new Date(y, m, 1).getDay(); i > 0; i--) g += "<div></div>";\n    for (let d = 1; d <= days; d++) {\n      const hits = series.filter((s) => s.byDay[d]), t = dayTotal(d);\n      g += `<button class="cal-d${d === today ? " today" : ""}${d === sel ? " sel" : ""}${future(d) ? " future" : ""}" ${future(d) ? "disabled" : `data-act="calday" data-id="${d}"`}>\n        <span class="n">${d}</span>\n        <span class="dots" style="width:${BOX_W + 0.5}px;height:${BOX_H}px">${dotsFor(d)}</span>\n        <span class="t">${hits.length ? fmt(t, true) : ""}</span></button>`;\n    }\n    box.innerHTML = `<div class="cal">${g}</div>`;\n    const readout = $("#readout"), chips = $("#chips");\n    if (sel) {\n      const hits = all.filter((s) => s.byDay[sel]);\n      readout.innerHTML = `${mon} ${sel} · <b>${fmt(dayTotal(sel))}</b>`;\n      chips.innerHTML = hits.length ? hits.map((s) => legendRow(s.e, s.byDay[sel])).join("") : `<span class="none">No spending on ${mon} ${sel}.</span>`;\n    } else {\n      const monthTotal = (s) => s.byDay.reduce((a, v) => a + v, 0);\n      readout.innerHTML = `${MONTHS[m]} · <b>${fmt(series.reduce((a, s) => a + monthTotal(s), 0))}</b>`;\n      chips.innerHTML = all.map((s) => legendRow(s.e, monthTotal(s))).join("");\n    }\n    const dl = $("#daylist");\n    if (dl) {\n      const exps = !sel ? [] : data.expenses.filter((x) => {\n        const d = new Date(x.ts);\n        return d.getFullYear() === y && d.getMonth() === m && d.getDate() === sel && shown(x.env);\n      }).sort((a, b) => b.ts - a.ts);\n      dl.innerHTML = !sel ? "" : `<div class="section-title">${MONTHS[m]} ${sel}</div>` + (exps.length ? `<div class="group">${exps.map((x) => expRow(x, true)).join("")}</div>` : `<div class="empty" style="padding:16px 20px">No expenses</div>`);\n    }\n  }\n  function mountHist() {\n    if (state.histView === "cal") mountCalendar();\n    else if (state.histView === "area") mountBreakdown();\n    else mountAllChart();\n  }\n  function treemap(vals, x, y, w, h) {\n    const total = vals.reduce((a, b) => a + b, 0), out = [];\n    if (!total) return out;\n    const areas = vals.map((v) => v * w * h / total);\n    const worst = (row, side) => {\n      const s = row.reduce((a, b) => a + b, 0), mx = Math.max(...row), mn = Math.min(...row);\n      return Math.max(side * side * mx / (s * s), s * s / (side * side * mn));\n    };\n    let i = 0;\n    while (i < areas.length) {\n      const side = Math.min(w, h), row = [areas[i]];\n      let j = i + 1;\n      while (j < areas.length && worst([...row, areas[j]], side) <= worst(row, side)) row.push(areas[j++]);\n      const s = row.reduce((a, b) => a + b, 0);\n      if (w >= h) {\n        const cw = s / h;\n        let yy = y;\n        for (const a of row) {\n          out.push({ x, y: yy, w: cw, h: a / cw });\n          yy += a / cw;\n        }\n        x += cw;\n        w -= cw;\n      } else {\n        const rh = s / w;\n        let xx = x;\n        for (const a of row) {\n          out.push({ x: xx, y, w: a / rh, h: rh });\n          xx += a / rh;\n        }\n        y += rh;\n        h -= rh;\n      }\n      i = j;\n    }\n    return out;\n  }\n  function mountBreakdown() {\n    const box = $("#chart");\n    if (!box) return;\n    const { y, m } = state.hist, W = box.clientWidth || 315, H = 260;\n    const MISC = "~misc";\n    const merchantOf = (x, e) => {\n      const k = merchantKey(x.title);\n      return !k || k === "expense" || k === "refund" || k === merchantKey(e.name) ? MISC : k;\n    };\n    const all = envelopesForMonth(y, m).map((e) => {\n      const by = new Map();\n      for (const x of expensesFor(e.id, y, m)) {\n        const k = merchantOf(x, e);\n        if (!by.has(k)) by.set(k, { k, name: k === MISC ? "Misc." : x.title, cents: 0, keys: new Set([k]) });\n        by.get(k).cents += x.cents;\n      }\n      const groups = [...by.values()];\n      return { e, merchants: groups.filter((g2) => g2.cents > 0), net: groups.reduce((a, g2) => a + g2.cents, 0), cents: 0 };\n    });\n    const monthTotal = all.reduce((a, s) => a + s.merchants.reduce((b, g2) => b + g2.cents, 0), 0);\n    for (const s of all) {\n      const tiny = s.merchants.filter((g2) => g2.k !== MISC && g2.cents < monthTotal * 0.015);\n      const misc = s.merchants.find((g2) => g2.k === MISC);\n      if (tiny.length >= 2 || tiny.length && misc) {\n        const into = misc || { k: MISC, name: "Misc.", cents: 0, keys: new Set([MISC]) };\n        for (const g2 of tiny) {\n          into.cents += g2.cents;\n          g2.keys.forEach((k) => into.keys.add(k));\n        }\n        s.merchants = s.merchants.filter((g2) => !tiny.includes(g2) && g2 !== misc).concat(into);\n      }\n      s.merchants.sort((a, b) => b.cents - a.cents);\n      s.cents = s.merchants.reduce((a, g2) => a + g2.cents, 0);\n    }\n    const series = all.filter((s) => shown(s.e.id) && s.cents > 0).sort((a, b) => b.cents - a.cents);\n    const total = series.reduce((a, s) => a + s.cents, 0);\n    const sel = state.areaSel;\n    let cells = "";\n    treemap(series.map((s) => s.cents), 0, 0, W, H).forEach((r, i) => {\n      const s = series[i], G = 1.5, g2 = 0.75;\n      treemap(s.merchants.map((g3) => g3.cents), r.x + G, r.y + G, Math.max(0, r.w - 2 * G), Math.max(0, r.h - 2 * G)).forEach((c, j) => {\n        const g3 = s.merchants[j], id = `${s.e.id}|${g3.k}`;\n        const w = Math.max(0, c.w - 2 * g2), h = Math.max(0, c.h - 2 * g2), label = w >= 46 && h >= 26, amt = label && h >= 42;\n        cells += `<button class="tm-cell${sel && sel !== id ? " dim" : ""}${sel === id ? " sel" : ""}" data-act="area" data-id="${esc(id)}"\n          style="left:${(c.x + g2).toFixed(1)}px;top:${(c.y + g2).toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;background:${col(s.e)};opacity:${(1 - Math.min(j, 4) * 0.12).toFixed(2)}"\n          aria-label="${esc(g3.name)} ${fmt(g3.cents)}">${label ? `<span>${esc(g3.name)}</span>${amt ? `<small>${fmt(g3.cents, true)}</small>` : ""}` : ""}</button>`;\n      });\n    });\n    box.innerHTML = total ? `<div class="tm" style="height:${H}px">${cells}</div>` : `<div class="empty" style="padding:28px 20px">No spending in ${MONTHS[m]}.</div>`;\n    const readout = $("#readout"), chips = $("#chips"), dl = $("#daylist");\n    const [envId, key] = sel ? sel.split("|") : [];\n    const pick = sel && series.find((s) => s.e.id === envId), g = pick && pick.merchants.find((x) => x.k === key);\n    if (!g) state.areaSel = null;\n    readout.innerHTML = g ? `${esc(g.name)} · <b>${fmt(g.cents)}</b>` : `${MONTHS[m]} · <b>${fmt(total)}</b>`;\n    chips.innerHTML = g ? legendRow(pick.e, g.cents) : all.map((s) => legendRow(s.e, s.net)).join("");\n    if (dl) {\n      const exps = !g ? [] : expensesFor(envId, y, m).filter((x) => g.keys.has(merchantOf(x, pick.e))).sort((a, b) => b.ts - a.ts);\n      dl.innerHTML = !g ? "" : `<div class="section-title">${dot(pick.e)}${esc(g.name)}</div><div class="group">${exps.map((x) => expRow(x, false)).join("")}</div>`;\n    }\n  }\n\n  function envelopeSheet(id) {\n    const env = id ? envById(id) : null;\n    let color = env ? env.color : nextColor();\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>\n        <div class="sheet-title">${env ? "Edit Envelope" : "New Envelope"}</div>\n        <button class="link bold" id="ok" ${env ? "" : "disabled"}>${env ? "Save" : "Create"}</button></div>\n      <div class="form">\n        <label><span>Name</span><input id="nm" value="${env ? esc(env.name) : ""}" placeholder="Groceries" maxlength="40" autocomplete="off"></label>\n        <label><span>Monthly budget</span><input id="bd" inputmode="decimal" value="${env ? (env.budget / 100).toFixed(2) : ""}" placeholder="${CUR}0.00" autocomplete="off"></label>\n      </div>\n      <label class="toggle"><span>Track Pace</span><input type="checkbox" id="pace" ${!env || paced(env) ? "checked" : ""}><i></i></label>\n      <div class="form-title">Color</div>\n      <div class="form"><div class="swatches">${COLORS.map((c) => `<button class="swatch${c === color ? " on" : ""}" data-color="${c}" style="background:var(--c-${c})" aria-label="${c}"></button>`).join("")}</div></div>`);\n    const nm = $("#nm", sheet), bd = $("#bd", sheet), ok = $("#ok", sheet);\n    const valid = () => nm.value.trim() && parseCents(bd.value) !== null && parseCents(bd.value) >= 0;\n    const check = () => ok.disabled = !valid();\n    nm.addEventListener("input", check);\n    bd.addEventListener("input", check);\n    sheet.addEventListener("click", (e) => {\n      const sw2 = e.target.closest("[data-color]");\n      if (!sw2) return;\n      color =\n      sw2.dataset.color;\n      sheet.querySelectorAll("[data-color]").forEach((b) => b.classList.toggle("on", b === sw2));\n    });\n    if (!env) nm.focus();\n    $("#cancel", sheet).onclick = close;\n    ok.onclick = () => {\n      if (!valid()) return;\n      const name = nm.value.trim(), budget = parseCents(bd.value), pace = $("#pace", sheet).checked;\n      if (env) {\n        env.name = name;\n        env.budget = budget;\n        env.color = color;\n        if (pace) delete env.pace;\n        else env.pace = false;\n        setCurrentBudget(env.id, budget);\n      } else {\n        const e = { id: uid(), name, budget, color, ...pace ? {} : { pace: false } };\n        data.envelopes.push(e);\n        setCurrentBudget(e.id, budget);\n      }\n      save();\n      close();\n      render();\n    };\n  }\n  function confirmDelete(id) {\n    const env = envById(id);\n    const has = data.expenses.some((x) => x.env === id);\n    const { sheet, close } = openSheet(`\n      <div class="as-group"><div class="as-msg"><b>Delete “${esc(env.name)}”?</b>${has ? "Its past expenses will stay in History." : "This envelope has no expenses."}</div>\n      <button class="as-btn danger" id="yes">Delete Envelope</button></div>\n      <button class="as-btn cancel" id="no">Cancel</button>`, "as");\n    $("#no", sheet).onclick = close;\n    $("#yes", sheet).onclick = () => {\n      if (has) env.deleted = true;\n      else {\n        data.envelopes = data.envelopes.filter((e) => e.id !== id);\n        for (const k in data.budgets) delete data.budgets[k][id];\n      }\n      if (!active().length) state.edit = false;\n      save();\n      close();\n      render();\n    };\n  }\n\n  function expenseSheet(id, ex, mv, preset) {\n    const editing = !!(ex || mv), rec = ex || mv;\n    let kind = mv ? "move" : ex && ex.cents < 0 ? "refund" : preset ? preset.kind : "expense";\n    let envId = ex ? ex.env : id;\n    let from = mv ? mv.from : id, to = mv ? mv.to : null;\n    const today = todayStr();\n    const dstr = (ts) => {\n      const d = new Date(ts);\n      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;\n    };\n    const origDate = editing ? dstr(rec.ts) : today;\n    let amt = "";\n    const amtOf = (c) => {\n      const a = Math.abs(c);\n      return a % 100 ? (a / 100).toFixed(2) : String(a / 100);\n    };\n    if (editing) amt = amtOf(rec.cents);\n    else if (preset) amt = amtOf(preset.cents);\n    const livePick = data.envelopes.filter((e) => !e.deleted || e.id === envId || e.id === from || e.id === to);\n    if (!to) to = (livePick.find((e) => !e.deleted && e.id !== from) || {}).id || null;\n    const leftFor = (eid) => {\n      const env = envById(eid);\n      if (!env) return 0;\n      const [Y, M] = ($("#date", sheet)?.value || origDate).split("-").map(Number);\n      return snapshotBudget(data, env, Y, M - 1) + netMoved(data.moves, eid, Y, M - 1, mv && mv.id) - sum(expensesFor(eid, Y, M - 1).filter((x) => !ex || x.id !== ex.id));\n    };\n    const opts = (sel) => livePick.map((e) => `<option value="${e.id}"${e.id === sel ? " selected" : ""}>${esc(e.name)}${e.deleted ? " (deleted)" : ""}</option>`).join("");\n    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", "⌫"];\n    const okLabel = () => editing ? "Save" : kind === "refund" ? "Add Refund" : kind === "move" ? "Move" : "Add";\n    const segs = mv ? [] : editing ? ["expense", "refund"] : ["expense", "refund", "move"];\n    const segName = { expense: "Expense", refund: "Refund", move: "Move" };\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>\n        <div class="sheet-title">${mv ? "Edit Move" : ex ? "Edit Expense" : esc(envById(id).name)}</div>\n        <button class="link bold" id="ok" disabled>${okLabel()}</button></div>\n      ${segs.length ? `<div class="seg">${segs.map((k) => `<button class="${k === kind ? "on" : ""}" data-seg="${k}">${segName[k]}</button>`).join("")}</div>` : ""}\n      <div class="amount zero" id="amt">${CUR}0</div>\n      <div class="after" id="after"></div>\n      <div class="fields only-move"><label class="pick"><span class="dot" id="fdot"></span><select id="fromsel">${opts(from)}</select></label>\n        <span class="arrow">→</span>\n        <label class="pick"><span class="dot" id="tdot"></span><select id="tosel">${opts(to)}</select></label></div>\n      ${ex ? `<div class="fields only-exp"><label class="pick"><span class="dot" id="pdot"></span>\n        <select id="envsel">${opts(envId)}</select><span class="chevdown">${I.disc}</span></label></div>` : ""}\n      <div class="fields only-exp"><input id="title" placeholder="Title" maxlength="40" autocomplete="off" enterkeyhint="next" value="${ex ? esc(ex.title || "") : preset ? esc(preset.title || "") : ""}"></div>\n      <div class="fields"><input id="note" placeholder="Note (optional)" maxlength="60" autocomplete="off" enterkeyhint="done" value="${editing ? esc(rec.note || "") : ""}">\n        <input id="date" type="date" value="${origDate}" max="${today}"></div>\n      <div class="keypad">${keys.map((k) => `<button data-k="${k}" aria-label="${k === "⌫" ? "Delete" : k}">${k}</button>`).join("")}</div>`);\n    const ok = $("#ok", sheet);\n    const cents = () => Math.round(parseFloat(amt || "0") * 100);\n    const leftSpan = (v, label) => `<span class="${v < 0 ? "neg" : ""}">${label}${fmt(Math.abs(v))} ${v < 0 ? "over" : "left"}</span>`;\n    const update = () => {\n      sheet.classList.toggle("mode-move", kind === "move");\n      const [ip, dp] = amt.split(".");\n      const a = $("#amt", sheet);\n      a.textContent = (kind === "refund" ? "+" : "") + CUR + commas(ip ? String(Number(ip)) : "0") + (dp !== void 0 ? "." + dp : "");\n      a.classList.toggle("zero", !cents());\n      const c = cents();\n      if (kind === "move") {\n        $("#fdot", sheet).style.background = col(envById(from));\n        $("#tdot", sheet).style.background = to ? col(envById(to)) : "var(--ter)";\n        $("#after", sheet).innerHTML = !to || from === to ? "Pick two different envelopes" : leftSpan(leftFor(from) - c, esc(envById(from).name) + " ") + " · " + leftSpan(leftFor(to) + c, esc(envById(to).name) + " ");\n        ok.disabled = !c || !to || from === to;\n      } else {\n        const left0 = leftFor(envId), after = left0 + (kind === "refund" ? c : -c);\n        $("#after", sheet).innerHTML = c ? `${leftSpan(after, "")} ${editing ? "with this" : "after this"}` : `${fmt(left0)} left`;\n        if (ex) $("#pdot", sheet).style.background = col(envById(envId));\n        ok.disabled = !c;\n      }\n    };\n    sheet.addEventListener("click", (e) => {\n      const k = e.target.closest("[data-k]"), sg = e.target.closest("[data-seg]");\n      if (k) {\n        const v = k.dataset.k;\n        if (v === "⌫") amt = amt.slice(0, -1);\n        else if (v === ".") {\n          if (!amt.includes(".")) amt = (amt || "0") + ".";\n        } else {\n          if (amt.includes(".") && amt.split(".")[1].length >= 2) return;\n          if (amt.replace(".", "").length >= 8) return;\n          amt = amt === "0" ? v : amt + v;\n        }\n        update();\n      } else if (sg) {\n        kind = sg.dataset.seg;\n        sheet.querySelectorAll("[data-seg]").forEach((b) => b.classList.toggle("on", b === sg));\n        ok.textContent = okLabel();\n        update();\n      }\n    });\n    if (ex) $("#envsel", sheet).addEventListener("change", (e) => {\n      envId = e.target.value;\n      update();\n    });\n    $("#fromsel", sheet).addEventListener("change", (e) => {\n      from = e.target.value;\n      update();\n    });\n    $("#tosel", sheet).addEventListener("change", (e) => {\n      to = e.target.value;\n      update();\n    });\n    $("#date", sheet).addEventListener("change", update);\n    $("#title", sheet).addEventListener("keydown", (e) => {\n      if (e.key === "Enter") {\n        e.preventDefault();\n        $("#note", sheet).focus();\n      }\n    });\n    $("#note", sheet).addEventListener("keydown", (e) => {\n      if (e.key === "Enter") e.target.blur();\n    });\n    $("#cancel", sheet).onclick = close;\n    update();\n    ok.onclick = () => {\n      const c = cents();\n      if (ok.disabled || !c) return;\n      const dv = $("#date", sheet).value;\n      let ts;\n      if (editing) ts = !dv || dv === origDate ? rec.ts : (() => {\n        const [Y, M, D] = dv.split("-").map(Number);\n        return new Date(Y, M - 1, D, 12).getTime();\n      })();\n      else if (!dv || dv === today) ts = Date.now();\n      else {\n        const [Y, M, D] = dv.split("-").map(Number);\n        ts = new Date(Y, M - 1, D, 12).getTime();\n      }\n      const note = $("#note", sheet).value.trim();\n      if (kind === "move") {\n        if (mv) Object.assign(mv, { from, to, cents: c, note, ts });\n        else data.moves.push({ id: uid(), from, to, cents: c, note, ts });\n        save();\n        close();\n        render();\n        toast(mv ? "Saved" : `Moved ${fmt(c)} · ${envById(from).name} → ${envById(to).name}`);\n        return;\n      }\n      const title2 = $("#title", sheet).value.trim(), signed = kind === "refund" ? -c : c;\n      if (ex) Object.assign(ex, { env: envId, cents: signed, title: title2, note, ts });\n      else data.expenses.push({ id: uid(), env: envId, cents: signed, title: title2, note, ts });\n      save();\n      close();\n      render();\n      toast(ex ? "Saved" : `${kind === "refund" ? "Refunded" : "Spent"} ${fmt(c)} · ${title2 || envById(envId).name}`);\n    };\n  }\n\n  function savedCard(y, m) {\n    const s = savedThrough(y, m);\n    const since = s.first ? `${MONTHS[s.first.m].slice(0, 3)} ${s.first.y}` : "";\n    return `<section class="hero">\n        <div class="hero-label">Saved</div>\n        <div class="hero-amt ${s.cents < 0 ? "neg" : ""}">${fmt(s.cents)}</div>\n        <div class="hero-sub">${s.months ? `${s.months} month${s.months === 1 ? "" : "s"} since ${esc(since)}` : "No finished months yet"}</div>\n      </section>`;\n  }\n  function mountCards() {\n    const box = $("#histCards");\n    if (!box) return;\n    const at = (i) => box.children[i].offsetLeft - box.children[0].offsetLeft;\n    box.scrollLeft = at(state.histCard || 0);\n    box.addEventListener("scroll", () => {\n      const i = Math.round(box.scrollLeft / Math.max(1, at(1)));\n      if (i === (state.histCard || 0)) return;\n      state.histCard = i;\n      document.querySelectorAll("#histDots button").forEach((b, k) => b.classList.toggle("on", k === i));\n    }, { passive: true });\n  }\n  function showCard(i) {\n    const box = $("#histCards");\n    if (!box) return;\n    box.scrollTo({ left: box.children[i].offsetLeft - box.children[0].offsetLeft, behavior: "smooth" });\n  }\n  function histHTML() {\n    const { y, m } = state.hist;\n    const n = nowYM(), atNow = y === n.y && m === n.m;\n    const rows = envelopesForMonth(y, m).map((e) => {\n      const budget = budgetFor(e, y, m), spent = sum(expensesFor(e.id, y, m));\n      return { e, budget, spent, left: budget - spent };\n    });\n    const tb = rows.reduce((a, r) => a + r.budget, 0), ts = rows.reduce((a, r) => a + r.spent, 0);\n    const month = `<div class="month">\n        <button class="chev" data-act="prev" aria-label="Previous month">${I.left}</button>\n        <div>${MONTHS[m]} ${y}</div>\n        <button class="chev" data-act="next" aria-label="Next month" ${atNow ? "disabled" : ""}>${I.right}</button>\n      </div>`;\n    const seg = `<div class="seg hist-seg">\n          <button data-act="hview" data-id="burn" class="${state.histView === "burn" ? "on" : ""}" aria-label="Line">${I.hLine}</button>\n          <button data-act="hview" data-id="cal" class="${state.histView === "cal" ? "on" : ""}" aria-label="Calendar">${I.hCal}</button>\n          <button data-act="hview" data-id="area" class="${state.histView === "area" ? "on" : ""}" aria-label="Breakdown">${I.hArea}</button>\n        </div>`;\n    return `${title("History")}${month}\n      ${rows.length ? `\n      <div class="cards" id="histCards">\n      <section class="hero">\n        <div class="hero-label">Spent</div>\n        <div class="hero-amt">${fmt(ts)}</div>\n        <div class="hero-sub">of ${fmt(tb)} · ${fmt(Math.abs(tb - ts))} ${tb - ts < 0 ? "over" : "left"}</div>\n        ${meter(ts, tb, totalTone(rows, y, m))}\n      </section>\n      ${savedCard(y, m)}\n      </div>\n      <div class="dots" id="histDots">${["Spent", "Saved"].map((k, i) => `<button data-act="hcard" data-id="${i}" class="${(state.histCard || 0) === i ? "on" : ""}" aria-label="${k}"></button>`).join("")}</div>\n      ${seg}\n      <div class="card" style="margin-top:10px">\n        <div id="chart"></div>\n        ${state.histView !== "burn" ? "" : `<div class="legend" style="--line:var(--label)"><span><i></i>Left overall</span><span><i class="ideal"></i>Even pace</span></div>`}\n        <div class="readout" id="readout"></div>\n        <div class="chips" id="chips"></div>\n      </div>\n      <div id="daylist"></div>` : `<div class="empty"><b>Nothing here</b>No envelopes or expenses in ${MONTHS[m]} ${y}.</div>`}`;\n  }\n\n  var expView = () => state.expView || (bank.inbox.length ? "inbox" : "archive");\n  function expensesHTML() {\n    const v = expView(), n = bank.inbox.length, q = state.archQuery.trim();\n    return title("Expenses") + `<div class="search">${I.search}\n        <input id="q" type="search" placeholder="Search" value="${esc(state.archQuery)}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">\n        <button class="clear" data-act="qclear" aria-label="Clear search"${q ? "" : " hidden"}>${I.xcircle}</button></div>\n      <div class="seg exp-seg" id="expSeg"${q ? " hidden" : ""}>\n        <button data-act="expview" data-id="inbox" class="${v === "inbox" ? "on" : ""}" aria-label="Inbox${n ? `, ${n} to sort` : ""}">${I.inbox}${n ? `<span>${n > 99 ? "99+" : n}</span>` : ""}</button>\n        <button data-act="expview" data-id="archive" class="${v === "archive" ? "on" : ""}" aria-label="Archive">${I.archive}</button>\n        <button data-act="expview" data-id="trash" class="${v === "trash" ? "on" : ""}" aria-label="Trash">${I.trash}</button></div>\n      <div id="archList"${q ? \' style="margin-top:14px"\' : ""}>${expListHTML()}</div>`;\n  }\n  function expListHTML() {\n    if (state.archQuery.trim()) return searchHTML();\n    const v = expView();\n    return v === "inbox" ? inboxListHTML() : v === "trash" ? trashListHTML() : archiveListHTML();\n  }\n  function archiveListHTML() {\n    if (!data.expenses.length && !data.moves.length)\n      return `<div class="empty">${I.list}<b>No expenses yet</b>Expenses you add to any envelope show up here.</div>`;\n    return byMonth(\n      [...data.expenses.map((x) => ({ k: "x", x })), ...data.moves.map((x) => ({ k: "m", x }))],\n      (i) => i.k === "x" ? expRow(i.x, true) : moveRow(i.x),\n      (i) => i.x.ts\n    );\n  }\n  function searchHTML() {\n    const q = state.archQuery.trim(), now = Date.now();\n    const charge = (r) => ({ title: r.merchant, note: "", env: null, cents: r.cents, ts: dateTs(r.date), plaidId: r.id, pending: r.pending });\n    const items = [\n      ...data.expenses.map((x) => ({ k: "x", x, where: "archive" })),\n      ...data.moves.map((x) => ({ k: "m", x, where: "archive" })),\n      ...bank.inbox.map((r) => ({ k: "c", x: charge(r), r, where: "inbox" })),\n      ...data.trash.map((t) => t.type === "charge" ? { k: "c", x: charge(t.item), r: t.item, t, where: "trash" } : { k: t.type === "move" ? "m" : "x", x: t.item, t, where: "trash" })\n    ];\n    const hits = [];\n    for (const it of items) {\n      const score = searchScore(it, q);\n      if (score) hits.push({ it, rank: score / (1 + Math.max(0, now - it.x.ts) / (60 * 864e5)) });\n    }\n    if (!hits.length) return `<div class="empty" style="padding:28px 20px"><b>No matches</b></div>`;\n    hits.sort((a, b) => b.rank - a.rank || b.it.x.ts - a.it.x.ts);\n    return `<div class="group">${hits.map(({ it }) => it.k === "c" ? chargeRow(it.r, it.where === "trash" ? "trash" : "inbox", it.where) : it.k === "m" ? moveRow(it.x, it.where === "trash" ? "trash" : "", it.where === "trash" ? "trash" : void 0) : expRow(it.x, true, it.where === "trash" ? "trash" : "", it.where === "trash" ? "trash" : void 0)).join("")}</div>`;\n  }\n\n  function lev(a, b) {\n    const m = a.length, n = b.length;\n    let prev = Array.from({ length: n + 1 }, (_, j) => j);\n    for (let i = 1; i <= m; i++) {\n      const cur = [i];\n      for (let j = 1; j <= n; j++)\n        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));\n      prev = cur;\n    }\n    return prev[n];\n  }\n  function searchFields(it) {\n    const x = it.x, d = new Date(x.ts), mi = d.getMonth(), D = d.getDate(), Y = d.getFullYear();\n    const name = (id) => (envById(id) || {}).name || "";\n    const text = (it.k === "m" ? [name(x.from), name(x.to), x.note, "move moved transfer"] : [x.title, x.note, name(x.env), x.cents < 0 ? "refund" : "expense", x.plaidId ? "imported" : "", x.pending ? "pending" : ""]).concat(it.where === "trash" ? "trash deleted" : it.where === "inbox" ? "inbox" : "").join(" ").toLowerCase().replace(/[’\']/g, "");\n    const words = text.split(/[^a-z0-9&]+/).filter(Boolean);\n    const months = [MONTHS[mi].toLowerCase(), MONTHS[mi].slice(0, 3).toLowerCase()];\n    const dates = [\n      String(D),\n      String(Y),\n      `${mi + 1}/${D}`,\n      `${pad(mi + 1)}/${pad(D)}`,\n      `${mi + 1}/${D}/${Y}`,\n      `${mi + 1}/${D}/${String(Y).slice(2)}`,\n      `${mi + 1}/${Y}`,\n      `${Y}-${pad(mi + 1)}`,\n      `${Y}-${pad(mi + 1)}-${pad(D)}`\n    ];\n    const a = Math.abs(x.cents) / 100;\n    return { words, months, day: String(D), dates, amt: a.toFixed(2), whole: String(Math.floor(a)) };\n  }\n  function tokenScore(t, f, dayOnly) {\n    t = t.replace(/[’\']/g, "").replace(/^\\$/, "").replace(/,/g, "");\n    if (!t) return 1;\n    if (/^\\d+$/.test(t)) return (dayOnly ? f.day === t || f.dates.includes(t) && t.length === 4 : f.dates.includes(t) || f.whole === t || f.words.includes(t)) ? 3 : 0;\n    if (/^\\d*\\.\\d*$/.test(t)) return f.amt.startsWith(t.startsWith(".") ? f.whole + t : t) ? 3 : 0;\n    if (/\\d[\\/-]/.test(t)) return f.dates.some((x) => x === t || x.startsWith(t)) ? 3 : 0;\n    let best = 0;\n    for (const w of f.words) best = Math.max(best, w === t ? 3 : w.startsWith(t) ? 2 : t.length >= 3 && w.includes(t) ? 1.5 : 0);\n    if (best) return best;\n    if (t.length >= 3 && f.months.some((w) => w.startsWith(t))) return 2;\n    if (t.length >= 5) {\n      const tol = t.length >= 8 ? 2 : 1;\n      for (const w of f.words) if (lev(t, w) <= tol || w.length > t.length && lev(t, w.slice(0, t.length)) <= tol) return 1;\n    }\n    return 0;\n  }\n  var isMonth = (t) => t.length >= 3 && MONTHS.some((m) => m.toLowerCase().startsWith(t));\n  function searchScore(it, q) {\n    const f = searchFields(it), toks = q.toLowerCase().split(/\\s+/).filter(Boolean);\n    const dayOnly = toks.some(isMonth);\n    let total = 0;\n    for (const t of toks) {\n      const v = tokenScore(t, f, dayOnly);\n      if (!v) return 0;\n      total += v;\n    }\n    return total;\n  }\n  function initSearchKeys() {\n    document.addEventListener("input", (e) => {\n      if (targetOf(e).id !== "q") return;\n      state.archQuery = targetOf(e).value;\n      const c = $(".search .clear");\n      if (c) c.hidden = !state.archQuery;\n      const searching = !!state.archQuery.trim();\n      $("#expSeg").hidden = searching;\n      $("#archList").style.marginTop = searching ? "14px" : "";\n      $("#archList").innerHTML = expListHTML();\n    });\n    document.addEventListener("keydown", (e) => {\n      if (targetOf(e).id === "q" && e.key === "Enter") targetOf(e).blur();\n    });\n  }\n\n  var ruleName = (k) => bank.ruleNames[k] || k;\n  var ruleDest = (k) => bank.rules[k] === "trash" ? "trash" : envById(bank.rules[k]);\n  var ruleOrder = (k) => {\n    if (bank.rules[k] === "trash") return 1e6;\n    const i = active().findIndex((e) => e.id === bank.rules[k]);\n    return i < 0 ? 2e6 : i;\n  };\n  function ruleFields(k) {\n    const env = envById(bank.rules[k]);\n    const words = [ruleName(k), bank.rules[k] === "trash" ? "trash" : env ? env.name : ""].join(" ").toLowerCase().replace(/[’\']/g, "").split(/[^a-z0-9&]+/).filter(Boolean);\n    return { words, months: [], day: "", dates: [], amt: "", whole: "" };\n  }\n  var rulesChanged = null;\n  var logoHTML = (k) => {\n    const letter = esc((ruleName(k).match(/[A-Za-z0-9]/) || ["?"])[0].toUpperCase()), url = bank.logos[k];\n    return `<span class="m-logo" data-letter="${letter}">${url ? `<img src="${esc(url)}" alt="" loading="lazy" onerror="this.remove()">` : ""}</span>`;\n  };\n  function forgetRule(k) {\n    delete bank.rules[k];\n    delete bank.ruleNames[k];\n    save();\n    const el = document.querySelector(`.swipe[data-kind="rule"][data-id="${CSS.escape(k)}"]`);\n    removeRow(el, () => {\n      if (rulesChanged) rulesChanged();\n    });\n  }\n  function merchantsSheet(onChange) {\n    let q = "";\n    const listHTML = () => {\n      const all = Object.keys(bank.rules);\n      if (!all.length) return `<div class="empty" style="padding:28px 20px"><b>No remembered merchants</b></div>`;\n      const toks = q.toLowerCase().split(/\\s+/).filter(Boolean);\n      const keys = all.filter((k) => !toks.length || toks.every((t) => tokenScore(t, ruleFields(k), false))).sort((a, b) => ruleOrder(a) - ruleOrder(b) || ruleName(a).localeCompare(ruleName(b)));\n      if (!keys.length) return `<div class="empty" style="padding:28px 20px"><b>No matches</b></div>`;\n      const sections = [];\n      for (const k of keys) {\n        const dest = ruleDest(k), sk = dest === "trash" ? "trash" : dest && !dest.deleted ? dest.id : "none";\n        if (!sections.length || sections[sections.length - 1].sk !== sk) sections.push({\n          sk,\n          head: dest === "trash" ? `<i class="trash-ico">${I.trash}</i>Trash` : !dest || sk === "none" ? "No envelope" : dot(dest) + esc(dest.name),\n          keys: []\n        });\n        sections[sections.length - 1].keys.push(k);\n      }\n      return sections.map((sec, i) => `<div class="section-title" style="display:flex;align-items:center${i ? "" : ";margin-top:4px"}">${sec.head}</div>\n        <div class="group">${sec.keys.map((k) => `<div class="swipe" data-id="${esc(k)}" data-kind="rule">\n          <button class="swipe-del" data-forget="${esc(k)}" aria-label="Delete"><span class="sd">${I.binLid}</span></button>\n          <div class="swipe-body" data-rule="${esc(k)}" data-act="">${logoHTML(k)}<div class="main"><div class="name" style="font-weight:400">${esc(ruleName(k))}</div></div>\n          <span class="disclosure">${I.disc}</span></div></div>`).join("")}</div>`).join("");\n    };\n    const { sheet, close, live } = openSheet(`\n      <div class="sheet-head"><span></span><div class="sheet-title">Merchants</div><button class="link bold" id="done">Done</button></div>\n      <div class="search">${I.search}\n        <input id="mq" type="search" placeholder="Search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search">\n        <button class="clear" id="mqclear" aria-label="Clear search" hidden>${I.xcircle}</button></div>\n      <div id="ruleList">${listHTML()}</div>\n      <button class="add-btn" id="addrule">Add Merchant</button>`);\n    sheet.classList.add("full");\n    const refresh = () => {\n      $("#ruleList", sheet).innerHTML = listHTML();\n      if (onChange) onChange();\n    };\n    rulesChanged = refresh;\n    live(() => {\n      $("#ruleList", sheet).innerHTML = listHTML();\n    });\n    const mq = $("#mq", sheet), clear = $("#mqclear", sheet);\n    mq.addEventListener("input", () => {\n      q = mq.value;\n      clear.hidden = !q;\n      $("#ruleList", sheet).innerHTML = listHTML();\n    });\n    mq.addEventListener("keydown", (e) => {\n      if (e.key === "Enter") mq.blur();\n    });\n    clear.onclick = () => {\n      q = "";\n      mq.value = "";\n      clear.hidden = true;\n      $("#ruleList", sheet).innerHTML = listHTML();\n    };\n    $("#done", sheet).onclick = () => {\n      rulesChanged = null;\n      close();\n    };\n    $("#addrule", sheet).onclick = () => ruleSheet(null, refresh);\n    sheet.addEventListener("click", (e) => {\n      if (openSwipe && sheet.contains(openSwipe) && !e.target.closest(".swipe-del")) {\n        closeSwipe(openSwipe);\n        return;\n      }\n      const del = e.target.closest("[data-forget]");\n      if (del) {\n        forgetRule(del.dataset.forget);\n        return;\n      }\n      const row = e.target.closest("[data-rule]");\n      if (row) ruleSheet(row.dataset.rule, refresh);\n    });\n  }\n  function ruleSheet(k, onSaved) {\n    const editing = k != null && k in bank.rules;\n    let envId = editing ? bank.rules[k] : null;\n    const envs = active();\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>\n        <div class="sheet-title">${editing ? "Edit Merchant" : "New Merchant"}</div>\n        <button class="link bold" id="ok" disabled>${editing ? "Save" : "Add"}</button></div>\n      <div class="form"><label><span>Merchant</span><input id="mn" value="${editing ? esc(ruleName(k)) : ""}" placeholder="Trader Joe\'s" maxlength="60" autocomplete="off" autocorrect="off" spellcheck="false"></label></div>\n      <div class="form-title">Put it in</div>\n      ${envs.length ? `<div class="group pickenv">${envs.map((e) => `<button data-env="${e.id}" class="${e.id === envId ? "on" : ""}">${dot(e)}<span>${esc(e.name)}</span><i class="tick">${I.tick}</i></button>`).join("")}</div>` : `<div class="empty" style="padding:16px">Create an envelope first.</div>`}\n      <div class="group pickenv" style="margin-top:10px"><button data-env="trash" class="${envId === "trash" ? "on" : ""}"><i class="trash-ico">${I.trash}</i><span>Trash</span><i class="tick">${I.tick}</i></button></div>`);\n    const mn = $("#mn", sheet), ok = $("#ok", sheet);\n    const valid = () => mn.value.trim() && (envId === "trash" || envId && envById(envId) && !envById(envId).deleted);\n    const check = () => {\n      ok.disabled = !valid();\n    };\n    check();\n    mn.addEventListener("input", check);\n    if (!editing) mn.focus();\n    $("#cancel", sheet).onclick = close;\n    sheet.addEventListener("click", (e) => {\n      const b = e.target.closest("[data-env]");\n      if (!b) return;\n      envId = b.dataset.env;\n      sheet.querySelectorAll("[data-env]").forEach((x) => x.classList.toggle("on", x === b));\n      check();\n    });\n    ok.onclick = () => {\n      if (!valid()) return;\n      const name = mn.value.trim(), nk = merchantKey(name), toTrash = envId === "trash";\n      if (editing && nk !== k) {\n        delete bank.rules[k];\n        delete bank.ruleNames[k];\n      }\n      bank.rules[nk] = envId;\n      bank.ruleNames[nk] = name;\n      const waiting = bank.inbox.filter((x) => merchantKey(x.merchant) === nk);\n      waiting.forEach((o) => toTrash ? trashCharge(o.id) : addFromBank(o, envId));\n      bank.inbox = bank.inbox.filter((x) => merchantKey(x.merchant) !== nk);\n      save();\n      close();\n      render();\n      if (onSaved) onSaved();\n      toast(`${name} → ${toTrash ? "Trash" : envById(envId).name}${waiting.length ? ` (${waiting.length} ${toTrash ? "moved" : "sorted"})` : ""}`);\n    };\n  }\n\n  var upd = { state: "idle" };\n  var statusText = () => ({\n    idle: "",\n    checking: "Checking…",\n    current: "Up to date",\n    error: "Couldn\'t check",\n    available: upd.found ? `${upd.found.version} available` : "",\n    installed: "Reopen to finish"\n  })[upd.state];\n  var aboutHTML = () => `\n      <div class="form-title">About</div>\n      <div class="group">\n        <div class="set-row"><span>Version</span><span class="val" id="version">${esc(VER)} (${esc(BUILD)})</span></div>\n        <button class="set-row" id="update"><span>Software Update</span><span class="val" id="updval">${statusText()}</span>${I.disc}</button>\n      </div>`;\n  function mountAbout(sheet) {\n    const show = () => {\n      const v = $("#updval", sheet);\n      if (!v) return;\n      v.textContent = statusText();\n      v.classList.toggle("accent", upd.state === "available");\n    };\n    async function check() {\n      upd.state = "checking";\n      show();\n      try {\n        upd.found = await ask("update", "check");\n        upd.state = upd.found.newer ? "available" : "current";\n      } catch (e) {\n        upd.state = "error";\n        upd.msg = e && e.error_message || "";\n      }\n      show();\n    }\n    $("#update", sheet).onclick = () => {\n      if (upd.state === "checking" || upd.state === "installed") return;\n      if (upd.state === "available") confirmUpdate(show);\n      else check();\n    };\n    show();\n    if (upd.state === "idle") check();\n  }\n  function confirmUpdate(show) {\n    const f = upd.found;\n    const { sheet, close } = openSheet(`\n      <div class="as-group"><div class="as-msg"><b>Update to Gudget ${esc(f.version)}?</b>Build ${esc(f.build)} · ${esc(f.hash)}</div>\n      <button class="as-btn" id="yes">Update</button></div>\n      <button class="as-btn cancel" id="no">Cancel</button>`, "as");\n    $("#no", sheet).onclick = close;\n    $("#yes", sheet).onclick = async () => {\n      close();\n      try {\n        await ask("update", "install");\n        upd.state = "installed";\n        show();\n        setTimeout(() => installedSheet(f.version), 300);\n      } catch (e) {\n        upd.state = "error";\n        show();\n        setTimeout(() => failedSheet(e && e.error_message || "Something went wrong."), 300);\n      }\n    };\n  }\n  function installedSheet(version) {\n    const { sheet, close } = openSheet(`\n      <div class="as-group"><div class="as-msg"><b>Gudget ${esc(version)} is installed</b>Close Gudget and open it again to use it.</div></div>\n      <button class="as-btn cancel" id="ok">OK</button>`, "as");\n    $("#ok", sheet).onclick = close;\n  }\n  function failedSheet(msg) {\n    const { sheet, close } = openSheet(`\n      <div class="as-group"><div class="as-msg"><b>Couldn\'t update</b>${esc(msg)}</div></div>\n      <button class="as-btn cancel" id="ok">OK</button>`, "as");\n    $("#ok", sheet).onclick = close;\n  }\n\n  function settingsSheet() {\n    const nRules = () => Object.keys(bank.rules).length || "";\n    const { sheet, close, live } = openSheet(`\n      <div class="sheet-head"><span></span><div class="sheet-title">Settings</div><button class="link bold" id="done">Done</button></div>\n      <div class="form-title" style="margin-top:6px">Envelopes and widgets show</div>\n      <div class="seg" style="margin:0"><button data-bars="left" class="${barsSpent() ? "" : "on"}">Money Left</button><button data-bars="spent" class="${barsSpent() ? "on" : ""}">Money Spent</button></div>\n      <div class="form-title">Credit cards turn orange at</div>\n      <div class="seg" style="margin:0">${CARD_WARN.map((p) => `<button data-warn="${p}" class="${cardWarnPct(data) === p ? "on" : ""}">${p ? p + "%" : "Off"}</button>`).join("")}</div>\n      <div class="form-title">Bank</div>\n      <div class="group">\n        <button class="set-row" id="keys"><span>Plaid Keys</span><span class="val" id="keysval">${bankState.configured ? "Saved" : "Not set"}</span>${I.disc}</button>\n        <button class="set-row" id="rules"><span>Remembered Merchants</span><span class="val" id="nrules">${nRules()}</span>${I.disc}</button>\n      </div>\n      <div class="form-title">Payment requests</div>\n      <div class="group"><button class="set-row" id="pay"><span>Request With</span><span class="val" id="payval">${payName()}</span>${I.disc}</button></div>\n      ${aboutHTML()}`);\n    const refresh = () => {\n      $("#payval", sheet).textContent = payName();\n      $("#keysval", sheet).textContent = bankState.configured ? "Saved" : "Not set";\n      $("#nrules", sheet).textContent = nRules();\n    };\n    live(refresh);\n    mountAbout(sheet);\n    $("#done", sheet).onclick = close;\n    $("#pay", sheet).onclick = () => paymentsSheet();\n    $("#keys", sheet).onclick = () => plaidKeysSheet(refresh);\n    $("#rules", sheet).onclick = () => merchantsSheet(refresh);\n    sheet.addEventListener("click", (e) => {\n      const w = e.target.closest("[data-warn]");\n      if (!w) return;\n      const p = Number(w.dataset.warn);\n      if (p === CARD_WARN_DEFAULT) delete data.settings.cardWarn;\n      else data.settings.cardWarn = p;\n      sheet.querySelectorAll("[data-warn]").forEach((x) => x.classList.toggle("on", x === w));\n      save();\n      render();\n    });\n    sheet.addEventListener("click", (e) => {\n      const b = e.target.closest("[data-bars]");\n      if (!b) return;\n      if (b.dataset.bars === "spent") data.settings.bars = "spent";\n      else delete data.settings.bars;\n      sheet.querySelectorAll("[data-bars]").forEach((x) => x.classList.toggle("on", x === b));\n      save();\n      render();\n    });\n  }\n  var CARD_WARN = [0, 30, 50, 75, 90];\n  var payName = () => {\n    const c = payCfg();\n    return c ? c.svc.name : "Off";\n  };\n  function paymentsSheet() {\n    const p = data.settings.pay || (data.settings.pay = { use: null, names: {} });\n    p.names = p.names || {};\n    const { sheet, dismiss, guard } = openSheet(`\n      <div class="sheet-head"><span></span><div class="sheet-title">Request With</div><button class="link bold" id="done">Done</button></div>\n      <div class="group" style="margin-top:6px">\n        ${Object.entries(PAY).map(([k, v]) => `<div class="pay-row" data-use="${k}" role="button">\n          <span class="pay-chip" style="background:${v.color}">${payMark(k)}</span><span class="pay-name">${v.name}</span>\n          <input data-name="${k}" value="${esc(p.names[k] || "")}" placeholder="${v.hint}" aria-label="${v.name} ${v.hint}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done">\n          <i class="tick"></i></div>`).join("")}\n        <div class="pay-row" data-use="" role="button"><span class="pay-off">Off</span><i class="tick"></i></div>\n      </div>`);\n    const ok = () => !p.use || !!p.names[p.use];\n    const ticks = () => {\n      sheet.querySelectorAll("[data-use]").forEach((b) => {\n        $(".tick", b).innerHTML = (p.use || "") === b.dataset.use ? I.tick : "";\n      });\n      sheet.querySelectorAll("[data-name]").forEach((i) => i.classList.toggle("need", i.dataset.name === p.use && !i.value.trim()));\n      $("#done", sheet).disabled = !ok();\n    };\n    ticks();\n    guard(ok, () => {\n      const i = $(`[data-name="${p.use}"]`, sheet);\n      if (i) i.focus();\n    });\n    $("#done", sheet).onclick = dismiss;\n    sheet.addEventListener("click", (e) => {\n      const b = e.target.closest("[data-use]");\n      if (!b || e.target.closest("input")) return;\n      p.use = b.dataset.use || null;\n      ticks();\n      save();\n      render();\n      const input = p.use && $(`[data-name="${p.use}"]`, sheet);\n      if (input && !input.value.trim()) input.focus();\n    });\n    sheet.addEventListener("input", (e) => {\n      const k = e.target.dataset.name;\n      if (!k) return;\n      const v = e.target.value.trim();\n      if (v) p.names[k] = v;\n      else delete p.names[k];\n      ticks();\n      save();\n      render();\n    });\n    sheet.addEventListener("keydown", (e) => {\n      if (e.key === "Enter" && e.target.dataset.name) e.target.blur();\n    });\n  }\n  function requestSheet({ cents, title: title2 }) {\n    const c0 = payCfg();\n    if (!c0) return;\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><button class="link" id="cancel">Cancel</button><div class="sheet-title">Request</div><span></span></div>\n      <div class="pay-mark" style="background:${c0.svc.color}">${payMark(c0.key)}</div>\n      <div class="amount" id="ramtshow" style="font-size:40px"></div>\n      <div class="after">${c0.svc.name} · ${esc(c0.user)}</div>\n      <div class="seg" style="margin:4px 0 0"><button data-part="1" class="on">All</button><button data-part="2">Half</button><button data-part="3">A Third</button></div>\n      <div class="form">\n        <label><span>Amount</span><input id="ramt" inputmode="decimal" autocomplete="off"></label>\n        <label><span>For</span><input id="rnote" value="${esc(title2)}" maxlength="60" autocomplete="off" enterkeyhint="done"></label>\n      </div>\n      <div class="link-preview" id="rlink"></div>\n      <button class="add-btn" id="share">Share Request</button>\n      <button class="add-btn" id="copy" style="margin-top:10px">Copy Link</button>`);\n    const amt = $("#ramt", sheet), note = $("#rnote", sheet);\n    const setAmt = (c) => {\n      amt.value = (c / 100).toFixed(2);\n    };\n    const cur = () => parseCents(amt.value) || 0;\n    const link = () => c0.svc.link(c0.user, cur(), note.value.trim());\n    const message = () => `${note.value.trim() ? note.value.trim() + " · " : ""}${fmt(cur())}\n${link()}`;\n    const update = () => {\n      $("#ramtshow", sheet).textContent = fmt(cur());\n      $("#rlink", sheet).textContent = link();\n      $("#share", sheet).disabled = $("#copy", sheet).disabled = !cur();\n    };\n    setAmt(cents);\n    update();\n    sheet.addEventListener("click", (e) => {\n      const b = e.target.closest("[data-part]");\n      if (!b) return;\n      sheet.querySelectorAll("[data-part]").forEach((x) => x.classList.toggle("on", x === b));\n      setAmt(Math.round(cents / Number(b.dataset.part)));\n      update();\n    });\n    amt.addEventListener("input", () => {\n      sheet.querySelectorAll("[data-part]").forEach((x) => x.classList.remove("on"));\n      update();\n    });\n    note.addEventListener("input", update);\n    $("#cancel", sheet).onclick = close;\n    $("#share", sheet).onclick = () => {\n      post({ type: "share", text: message() });\n      close();\n    };\n    $("#copy", sheet).onclick = () => {\n      post({ type: "copy", text: link() });\n      close();\n      toast("Link copied");\n    };\n  }\n  function plaidKeysSheet(onChange) {\n    const was = bankState.configured;\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>\n        <div class="sheet-title">Plaid Keys</div><button class="link bold" id="savekeys">Save</button></div>\n      <div class="form">\n        <label><span>Client ID</span><input id="cid" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${was ? "Saved" : "From Plaid dashboard"}"></label>\n        <label><span>Secret</span><input id="sec" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${was ? "Saved" : "Production secret"}"></label>\n      </div>\n      ${was ? `<button class="danger-btn" id="clearkeys" style="margin-top:16px">Remove Plaid Keys</button>` : ""}`);\n    $("#cancel", sheet).onclick = close;\n    if (was) $("#clearkeys", sheet).onclick = async () => {\n      await plaid("clearKeys", {});\n      bankState.configured = false;\n      bank.items = [];\n      save();\n      close();\n      render();\n      toast("Keys removed");\n      if (onChange) onChange();\n    };\n    const saveBtn = $("#savekeys", sheet);\n    saveBtn.onclick = async () => {\n      const cid = $("#cid", sheet).value.trim(), sec = $("#sec", sheet).value.trim();\n      if (!cid && !sec && was) {\n        close();\n        return;\n      }\n      saveBtn.disabled = true;\n      saveBtn.textContent = "Checking…";\n      try {\n        const r = await plaid("saveKeys", { client_id: cid, secret: sec });\n        bankState.configured = true;\n        if (r.reset) {\n          bank.items = [];\n          bank.inbox = [];\n        }\n        save();\n        close();\n        if (!was) {\n          state.tab = "arch";\n          state.expView = "inbox";\n        }\n        render();\n        toast("Plaid keys saved");\n        if (onChange) onChange();\n      } catch (err) {\n        toast(plaidMsg(err));\n        saveBtn.disabled = false;\n        saveBtn.textContent = "Save";\n      }\n    };\n  }\n\n  var sw = null;\n  var openSwipe = null;\n  var SW_OPEN = -88;\n  function swipeIcon(el, x) {\n    const del = $(".swipe-del", el);\n    if (!del) return;\n    const w = Math.max(0, -x), p = Math.min(1, w / -SW_OPEN), full = w > el.offsetWidth * 0.6;\n    del.style.setProperty("--w", w + "px");\n    const svg = $("svg", del), lid = $(".lid", del), arr = $(".arr", del);\n    svg.style.transform = `scale(${((0.55 + 0.45 * p) * (full ? 1.18 : 1)).toFixed(3)})`;\n    if (lid) lid.style.transform = `rotate(${full ? 32 : (12 * p).toFixed(1)}deg)`;\n    if (arr) arr.style.transform = `rotate(${full ? -25 : ((1 - p) * 110).toFixed(1)}deg)`;\n  }\n  function removeRow(el, then) {\n    openSwipe = null;\n    if (!el) return then();\n    const del = $(".swipe-del", el), lid = del && $(".lid", del), arr = del && $(".arr", del), svg = del && $("svg", del);\n    if (svg) svg.style.transform = "scale(.9)";\n    if (lid) lid.style.transform = "rotate(0deg)";\n    if (arr) arr.style.transform = "rotate(-360deg)";\n    setTimeout(() => {\n      el.style.height = el.offsetHeight + "px";\n      requestAnimationFrame(() => {\n        el.style.height = "0px";\n        el.style.opacity = "0";\n      });\n      setTimeout(then, 260);\n    }, svg && el.classList.contains("swiping") ? 230 : 0);\n  }\n  var FAR = 0.66;\n  var REFUND_FULL = 0.38;\n  var PAY_MAX = 1.5;\n  function swipeRightIcon(el, x) {\n    const r = $(".swipe-right", el);\n    if (!r) return;\n    const w = Math.max(0, x), p = Math.min(1, w / -SW_OPEN), W = el.offsetWidth || 375;\n    const acts = (el.dataset.right || "").split(" "), two = acts.length > 1;\n    const far = two && w > W * FAR, full = two ? far || w > W * REFUND_FULL : w > W * 0.6;\n    el.classList.toggle("far", far);\n    r.style.setProperty("--wr", w + "px");\n    const base = (0.55 + 0.45 * p) * (full ? 1.18 : 1);\n    const grow = far ? 1 + (PAY_MAX - 1) * Math.min(1, (w - W * FAR) / (W * (1 - FAR) * 0.8)) : 1;\n    r.querySelectorAll(".sr > i > svg").forEach((svg) => {\n      const pay = svg.parentElement.classList.contains("sr-pay");\n      svg.style.transform = `scale(${(base * (pay ? grow : 1)).toFixed(3)})`;\n    });\n    const rot = $(".rot", r);\n    if (rot) rot.style.transform = `rotate(${(-150 * p).toFixed(1)}deg)`;\n  }\n  function runRight(act, id, isCharge) {\n    if (act === "refund") {\n      const x = data.expenses.find((e) => e.id === id);\n      if (!x) return;\n      expenseSheet(x.env, null, null, { kind: "refund", cents: x.cents, title: x.title || "" });\n    } else {\n      const src = isCharge ? bank.inbox.find((r) => r.id === id) : data.expenses.find((e) => e.id === id);\n      if (!src) return;\n      requestSheet({ cents: src.cents, title: isCharge ? src.merchant : src.title || "" });\n    }\n  }\n  function closeSwipe(el) {\n    swipeIcon(el, 0);\n    swipeRightIcon(el, 0);\n    el.classList.remove("open-r", "far");\n    const b = $(".swipe-body", el);\n    b.style.transform = "";\n    el.classList.remove("open");\n    if (openSwipe === el) openSwipe = null;\n    setTimeout(() => {\n      if (!el.classList.contains("open") && !el.classList.contains("open-r")) el.classList.remove("swiping", "swiping-r");\n    }, 260);\n  }\n  function initSwipe() {\n    document.addEventListener("touchstart", (e) => {\n      const el = targetOf(e).closest(".swipe");\n      if (!el || targetOf(e).closest(".swipe-del")) return;\n      const t = e.touches[0];\n      sw = { el, body: $(".swipe-body", el), sx: t.clientX, sy: t.clientY, base: el.classList.contains("open") ? SW_OPEN : el.classList.contains("open-r") ? -SW_OPEN : 0, x: 0, mode: null };\n      sw.x = sw.base;\n    }, { passive: true });\n    document.addEventListener("touchmove", (e) => {\n      if (!sw) return;\n      const t = e.touches[0], dx = t.clientX - sw.sx, dy = t.clientY - sw.sy;\n      if (!sw.mode && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {\n        sw.mode = Math.abs(dx) > Math.abs(dy) ? "h" : "v";\n        if (sw.mode === "h" && openSwipe && openSwipe !== sw.el) closeSwipe(openSwipe);\n      }\n      if (sw.mode !== "h") return;\n      e.preventDefault();\n      sw.el.classList.add("dragging");\n      sw.x = sw.base + dx;\n      if (!sw.el.dataset.right) sw.x = Math.min(0, sw.x);\n      const right = sw.x > 0;\n      sw.el.classList.toggle("swiping-r", right);\n      sw.el.classList.toggle("swiping", !right);\n      sw.body.style.transition = "none";\n      sw.body.style.transform = `translateX(${sw.x}px)`;\n      if (right) {\n        swipeRightIcon(sw.el, sw.x);\n        swipeIcon(sw.el, 0);\n      } else {\n        swipeIcon(sw.el, sw.x);\n        swipeRightIcon(sw.el, 0);\n      }\n    }, { passive: false });\n    document.addEventListener("touchend", () => {\n      if (!sw) return;\n      const s = sw;\n      sw = null;\n      if (s.mode !== "h") return;\n      s.body.style.transition = "";\n      s.el.classList.remove("dragging");\n      suppressTaps(Date.now() + 350);\n      if (s.x > 0) {\n        const W = s.el.offsetWidth, acts = s.el.dataset.right.split(" "), two = acts.length > 1;\n        const act = two ? s.x > W * FAR ? "pay" : s.x > W * REFUND_FULL ? "refund" : null : s.x > W * 0.6 ? acts[0] : null;\n        if (act) {\n          const el = s.el;\n          closeSwipe(el);\n          runRight(act, el.dataset.id, el.dataset.kind === "inbox");\n        } else if (s.x > -SW_OPEN / 2) {\n          s.body.style.transform = `translateX(${-SW_OPEN}px)`;\n          swipeRightIcon(s.el, -SW_OPEN);\n          s.el.classList.add("open-r");\n          openSwipe = s.el;\n        } else closeSwipe(s.el);\n        return;\n      }\n      if (s.x < -s.el.offsetWidth * 0.6) {\n        s.body.style.transform = `translateX(${-s.el.offsetWidth}px)`;\n        swipeIcon(s.el, -s.el.offsetWidth);\n        swipeDelete(s.el);\n      } else if (s.x < SW_OPEN / 2) {\n        s.body.style.transform = `translateX(${SW_OPEN}px)`;\n        swipeIcon(s.el, SW_OPEN);\n        s.el.classList.add("open");\n        openSwipe = s.el;\n      } else closeSwipe(s.el);\n    });\n  }\n  function swipeDelete(el) {\n    const k = el.dataset.kind, id = el.dataset.id;\n    if (k === "inbox") deleteCharge(id);\n    else if (k === "trash") restoreFromTrash(id);\n    else if (k === "rule") forgetRule(id);\n    else deleteExpense(id);\n  }\n\n  function collapseRow(kind, id, then) {\n    removeRow(document.querySelector(`.swipe[data-kind="${kind}"][data-id="${CSS.escape(id)}"]`), then);\n  }\n  function trashCharge(id) {\n    const r = bank.inbox.find((x) => x.id === id);\n    if (!bank.ignored.includes(id)) bank.ignored.push(id);\n    bank.inbox = bank.inbox.filter((x) => x.id !== id);\n    if (r && !trashEntry(id)) data.trash.push({ type: "charge", item: r, trashedAt: Date.now() });\n  }\n  function trashExpense(id) {\n    const x = data.expenses.find((e) => e.id === id), v = !x && data.moves.find((e) => e.id === id);\n    if (x) {\n      if (x.plaidId && !bank.ignored.includes(x.plaidId)) bank.ignored.push(x.plaidId);\n      data.expenses = data.expenses.filter((e) => e !== x);\n      data.trash.push({ type: "expense", item: x, trashedAt: Date.now() });\n    } else if (v) {\n      data.moves = data.moves.filter((e) => e !== v);\n      data.trash.push({ type: "move", item: v, trashedAt: Date.now() });\n    }\n  }\n  function untrash(id) {\n    const t = trashEntry(id);\n    if (!t) return null;\n    data.trash = data.trash.filter((x) => x !== t);\n    const pid = t.type === "charge" ? id : t.item.plaidId;\n    if (pid) bank.ignored = bank.ignored.filter((x) => x !== pid);\n    return t;\n  }\n  function putBack(t) {\n    if (t.type === "charge") bank.inbox.push(t.item);\n    else if (t.type === "expense") data.expenses.push(t.item);\n    else data.moves.push(t.item);\n  }\n  function deleteCharge(id) {\n    trashCharge(id);\n    save();\n    collapseRow("inbox", id, render);\n  }\n  function restoreFromTrash(id) {\n    const t = untrash(id);\n    if (!t) return;\n    putBack(t);\n    save();\n    collapseRow("trash", id, render);\n  }\n  function deleteExpense(id) {\n    const el = document.querySelector(`.swipe:not([data-kind])[data-id="${CSS.escape(id)}"]`);\n    trashExpense(id);\n    save();\n    removeRow(el, render);\n  }\n  function trashSheet(id) {\n    const t = trashEntry(id);\n    if (!t) return;\n    const gone = new Date((t.trashedAt || Date.now()) + TRASH_DAYS * 864e5);\n    const x = t.item, charge = t.type === "charge", move = t.type === "move";\n    const envs = active(), when = new Date(charge ? dateTs(x.date) : x.ts);\n    const name = charge ? x.merchant : move ? "Move" : x.title || (x.cents < 0 ? "Refund" : "Expense");\n    const env = !charge && !move && envById(x.env), acct = charge && acctLabel(bankItem(x.item_id), x.account_id);\n    const where = move ? `${esc(envById(x.from).name)} → ${esc(envById(x.to).name)}` : env ? esc(env.name) : acct ? esc(acct) : "";\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>\n        <div class="sheet-title">${esc(name)}</div><span></span></div>\n      <div class="amount" style="font-size:44px">${x.cents < 0 && !move ? "+" + fmt(-x.cents) : fmt(Math.abs(x.cents))}</div>\n      <div class="after">${MONTHS[when.getMonth()]} ${when.getDate()}${x.pending ? " · Pending" : ""}${where ? " · " + where : ""}</div>\n      ${charge ? `<div class="form-title" style="margin-top:4px">Put it in</div>\n      ${envs.length ? `<div class="group pickenv">${envs.map((e) => `<button data-env="${e.id}">${dot(e)}<span>${esc(e.name)}</span>${I.disc}</button>`).join("")}</div>` : `<div class="empty" style="padding:16px">Create an envelope first.</div>`}` : ""}\n      <button class="danger-btn" id="purge" style="margin-top:14px">Delete Permanently</button>\n      <div class="note" style="text-align:center">Deleted for good on ${MONTHS[gone.getMonth()].slice(0, 3)} ${gone.getDate()}</div>`);\n    $("#cancel", sheet).onclick = close;\n    sheet.addEventListener("click", (e) => {\n      const b = e.target.closest("[data-env]");\n      if (!b) return;\n      const env2 = envById(b.dataset.env);\n      addFromBank(untrash(id).item, env2.id);\n      save();\n      close();\n      render();\n      toast(`${x.merchant} → ${env2.name}`);\n    });\n    $("#purge", sheet).onclick = () => {\n      close();\n      setTimeout(() => {\n        const a = openSheet(`\n          <div class="as-group"><div class="as-msg"><b>Delete “${esc(name)}” permanently?</b>This can\'t be undone.</div>\n          <button class="as-btn danger" id="yes">Delete Permanently</button></div>\n          <button class="as-btn cancel" id="no">Cancel</button>`, "as");\n        $("#no", a.sheet).onclick = a.close;\n        $("#yes", a.sheet).onclick = () => {\n          a.close();\n          data.trash = data.trash.filter((e) => e !== t);\n          save();\n          render();\n          toast("Deleted");\n        };\n      }, 250);\n    };\n  }\n\n  function inboxListHTML() {\n    if (!bankState.ready) return `<div class="empty">Loading…</div>`;\n    if (!bankState.configured) return `<div class="empty">${I.bank}<b>Import from your bank</b>\n      Connect your card through Plaid and new charges will show up here to sort into envelopes.<br>\n      <button class="pill" data-act="plaidkeys">Set Up Plaid</button></div>`;\n    if (!bank.items.length) return pendingBanner() + `<div class="empty">${I.bank}<b>Connect your card</b>\n      <button class="pill" data-act="bankconnect">Connect a Card</button></div>`;\n    return pendingBanner() + sortListHTML();\n  }\n  var pendingBanner = () => bankState.pending ? `<div class="banner">\n      <div><b>Finished signing in?</b>Plaid didn\'t report back yet.</div>\n      <button class="pill small" data-act="bankfinish">Check Again</button></div>` : "";\n  function byMonth(rows, rowHTML, tsOf) {\n    const groups = [];\n    for (const r of rows.slice().sort((a, b) => tsOf(b) - tsOf(a))) {\n      const d = new Date(tsOf(r)), k = keyOf(d.getFullYear(), d.getMonth());\n      if (!groups.length || groups[groups.length - 1].k !== k) groups.push({ k, d, rows: [] });\n      groups[groups.length - 1].rows.push(r);\n    }\n    return groups.map((g, i) => `<div class="section-title"${i ? "" : \' style="margin-top:4px"\'}>${MONTHS[g.d.getMonth()]} ${g.d.getFullYear()}</div>\n      <div class="group">${g.rows.map(rowHTML).join("")}</div>`).join("");\n  }\n  function chargeRow(r, kind, where) {\n    const acts = rightActs(kind, r.cents);\n    return `<div class="swipe" data-id="${esc(r.id)}" data-kind="${kind}"${acts ? ` data-right="${acts}"` : ""}>${front(acts, r.id)}${behind(kind, "inboxdel", r.id)}\n      <div class="swipe-body${r.pending ? " pend" : ""}" data-act="${kind === "trash" ? "trashitem" : "sort"}" data-id="${esc(r.id)}">\n        <div class="main"><div class="name" style="font-weight:400">${esc(r.merchant)}</div>\n        <div class="meta">${metaLine({ imported: true, ts: dateTs(r.date), where })}</div></div>\n        <div class="amt ${r.cents < 0 ? "green" : ""}">${r.cents < 0 ? "+" + fmt(-r.cents) : fmt(r.cents)}</div>\n        <span class="disclosure">${I.disc}</span></div></div>`;\n  }\n  var trashTs = (t) => t.type === "charge" ? dateTs(t.item.date) : t.item.ts;\n  function trashListHTML() {\n    if (!data.trash.length) return `<div class="empty" style="padding:28px 20px">${I.trash}<b>Trash is empty</b></div>`;\n    return byMonth(data.trash, (t) => t.type === "charge" ? chargeRow(t.item, "trash") : t.type === "move" ? moveRow(t.item, "trash") : expRow(t.item, true, "trash"), trashTs);\n  }\n  function sortListHTML() {\n    const broken = bank.items.filter((it) => imports(it) && it.error && needsLogin(it.error.error_code));\n    const warn = broken.length ? `<div class="banner">\n        <div><b>${esc(broken[0].name)}</b>${broken.length > 1 ? `and ${broken.length - 1} more need` : "Needs"} you to sign in again.</div>\n        <button class="pill small" data-act="bankreconnect" data-id="${broken[0].item_id}">Reconnect</button></div>` : "";\n    if (!bank.inbox.length) return warn + `<div class="empty" style="padding:28px 20px">${I.check}<b>All caught up</b></div>`;\n    return warn + byMonth(bank.inbox, (r) => chargeRow(r, "inbox"), (r) => dateTs(r.date));\n  }\n  function initPullToRefresh() {\n    const ind = document.createElement("div");\n    ind.id = "ptr";\n    ind.innerHTML = I.spinner;\n    document.body.appendChild(ind);\n    let p = null;\n    const can = () => (state.tab === "arch" || state.tab === "acct") && bankState.configured && bank.items.length && !bankState.syncing;\n    const show = (d, spin) => {\n      ind.style.transform = `translate(-50%, ${Math.min(d, 90) * 0.6 - 40}px) rotate(${spin ? 0 : d * 3}deg)`;\n      ind.style.opacity = String(Math.min(1, d / 70));\n      ind.classList.toggle("spin", !!spin);\n    };\n    const hide = () => {\n      ind.style.transition = "transform .25s, opacity .25s";\n      show(0);\n      view.style.transition = "transform .25s";\n      view.style.transform = "";\n    };\n    window.__ptrDone = hide;\n    document.addEventListener("touchstart", (e) => {\n      if (!can() || scrollY > 0 || targetOf(e).closest(".layer:not(.closing)")) return;\n      p = { x: e.touches[0].clientX, y: e.touches[0].clientY, d: 0, dir: null };\n      ind.style.transition = "none";\n      view.style.transition = "none";\n    }, { passive: true });\n    document.addEventListener("touchmove", (e) => {\n      if (!p) return;\n      const d = e.touches[0].clientY - p.y, dx = e.touches[0].clientX - p.x;\n      if (!p.dir && (Math.abs(dx) > 8 || Math.abs(d) > 8)) p.dir = Math.abs(dx) > Math.abs(d) ? "h" : "v";\n      if (p.dir === "h") {\n        p = null;\n        hide();\n        return;\n      }\n      if (d <= 0) {\n        p.d = 0;\n        show(0);\n        view.style.transform = "";\n        return;\n      }\n      p.d = d;\n      if (e.cancelable) e.preventDefault();\n      view.style.transform = `translateY(${Math.min(d, 120) * 0.45}px)`;\n      show(d);\n    }, { passive: false });\n    const end = () => {\n      if (!p) return;\n      const go = p.d > 70;\n      p = null;\n      if (!go) {\n        hide();\n        return;\n      }\n      suppressTaps(Date.now() + 350);\n      ind.style.transition = "transform .2s";\n      show(90, true);\n      view.style.transition = "transform .2s";\n      view.style.transform = "translateY(40px)";\n      syncBank(true).finally(hide);\n    };\n    document.addEventListener("touchend", end);\n    document.addEventListener("touchcancel", end);\n  }\n  function sortSheet(id) {\n    const r = bank.inbox.find((x) => x.id === id);\n    if (!r) return;\n    const envs = active();\n    const key = merchantKey(r.merchant);\n    let remember = false;\n    const [Y, M, D] = r.date.split("-").map(Number);\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><button class="link" id="cancel">Cancel</button>\n        <div class="sheet-title">${esc(r.merchant)}</div><span></span></div>\n      <div class="amount" style="font-size:44px">${r.cents < 0 ? "+" + fmt(-r.cents) : fmt(r.cents)}</div>\n      <div class="after">${MONTHS[M - 1]} ${D}${r.pending ? " · Pending" : ""}${acctLabel(bankItem(r.item_id), r.account_id) ? " · " + esc(acctLabel(bankItem(r.item_id), r.account_id)) : ""}</div>\n      <div class="form-title" style="margin-top:4px">Put it in</div>\n      ${envs.length ? `<div class="group pickenv">${envs.map((e) => `<button data-env="${e.id}">${dot(e)}<span>${esc(e.name)}</span>${I.disc}</button>`).join("")}</div>` : `<div class="empty" style="padding:16px">Create an envelope first.</div>`}\n      <label class="toggle"><span>Always do this for “${esc(r.merchant)}”</span><input type="checkbox" id="remember"><i></i></label>\n      <button class="danger-btn" id="totrash" style="margin-top:14px">Move to Trash</button>`);\n    $("#cancel", sheet).onclick = close;\n    $("#remember", sheet).onchange = (e) => {\n      remember = targetOf(e).checked;\n    };\n    sheet.addEventListener("click", (e) => {\n      const b = targetOf(e).closest("[data-env]");\n      if (!b) return;\n      const env = envById(b.dataset.env);\n      addFromBank(r, env.id);\n      bank.inbox = bank.inbox.filter((x) => x.id !== id);\n      let extra = 0;\n      if (remember) {\n        bank.rules[key] = env.id;\n        bank.ruleNames[key] = r.merchant;\n        for (const o of bank.inbox.filter((x) => merchantKey(x.merchant) === key)) {\n          addFromBank(o, env.id);\n          extra++;\n        }\n        bank.inbox = bank.inbox.filter((x) => merchantKey(x.merchant) !== key);\n      }\n      save();\n      close();\n      render();\n      toast(`${r.merchant} → ${env.name}${extra ? ` (+${extra} more)` : ""}`);\n    });\n    $("#totrash", sheet).onclick = () => {\n      trashCharge(id);\n      let extra = 0;\n      if (remember) {\n        bank.rules[key] = "trash";\n        bank.ruleNames[key] = r.merchant;\n        for (const o of bank.inbox.filter((x) => merchantKey(x.merchant) === key)) {\n          trashCharge(o.id);\n          extra++;\n        }\n      }\n      save();\n      close();\n      render();\n      toast(`Moved to Trash${extra ? ` (+${extra} more)` : ""}`);\n    };\n  }\n\n  function setEdit(on) {\n    if (state.edit === on) return;\n    state.edit = on;\n    document.body.classList.toggle("edit", on);\n    const b = $("#editBtn");\n    if (b) b.style.visibility = on ? "" : "hidden";\n  }\n  var suppressUntil = 0;\n  var suppressTaps = (until) => {\n    suppressUntil = until;\n  };\n  function inPlace(fn) {\n    const y = scrollY;\n    view.style.minHeight = `${y + innerHeight}px`;\n    fn();\n    scrollTo(0, y);\n  }\n  var actions = {\n    tab: (id) => {\n      state.tab = id;\n      state.edit = false;\n      view.style.minHeight = "";\n      render();\n      scrollTo(0, 0);\n    },\n    edit: () => setEdit(false),\n    add: () => envelopeSheet(null),\n    env: (id) => state.edit ? envelopeSheet(id) : expenseSheet(id),\n    del: (id) => confirmDelete(id),\n    prev: () => inPlace(() => {\n      const { y, m } = state.hist;\n      state.hist = m ? { y, m: m - 1 } : { y: y - 1, m: 11 };\n      state.calDay = state.areaSel = null;\n      state.only = null;\n      render();\n    }),\n    next: () => inPlace(() => {\n      const { y, m } = state.hist;\n      state.hist = m === 11 ? { y: y + 1, m: 0 } : { y, m: m + 1 };\n      state.calDay = state.areaSel = null;\n      state.only = null;\n      render();\n    }),\n    hcard: (id) => showCard(Number(id)),\n    hview: (id) => inPlace(() => {\n      state.histView = id;\n      state.calDay = state.areaSel = null;\n      render();\n    }),\n    area: (id) => {\n      state.areaSel = state.areaSel === id ? null : id;\n      mountBreakdown();\n    },\n    calday: (id) => {\n      const d = Number(id), n = new Date(), { y, m } = state.hist;\n      if (y === n.getFullYear() && m === n.getMonth() && d > n.getDate()) return;\n      state.calDay = state.calDay === d ? null : d;\n      mountCalendar();\n    },\n    expdel: (id) => deleteExpense(id),\n    settings: () => settingsSheet(),\n    plaidkeys: () => plaidKeysSheet(),\n    bank: (id) => bankSheet(id),\n    inboxdel: (id) => deleteCharge(id),\n    restore: (id) => restoreFromTrash(id),\n    refund: (id, el) => {\n      const row = el.closest(".swipe");\n      closeSwipe(row);\n      runRight("refund", id);\n    },\n    payreq: (id, el) => {\n      const row = el.closest(".swipe");\n      closeSwipe(row);\n      runRight("pay", id, row.dataset.kind === "inbox");\n    },\n    trashitem: (id) => trashSheet(id),\n    bankconnect: () => connectBank(),\n    bankreconnect: (id) => connectBank(id),\n    bankfinish: () => finishPending(),\n    expview: (id) => inPlace(() => {\n      state.expView = id;\n      render();\n    }),\n    acctview: (id) => inPlace(() => {\n      state.acctView = id;\n      state.edit = false;\n      render();\n    }),\n    acct: (id) => {\n      if (!state.edit) accountSheet(id);\n    },\n    accthide: (id) => confirmHide(id),\n    sort: (id) => sortSheet(id),\n    expedit: (id) => {\n      const x = data.expenses.find((e) => e.id === id);\n      if (x) expenseSheet(x.env, x);\n    },\n    qclear: () => {\n      state.archQuery = "";\n      render();\n    },\n    moveedit: (id) => {\n      const v = data.moves.find((e) => e.id === id);\n      if (v) expenseSheet(v.from, null, v);\n    },\n    legend: (id) => {\n      const only = state.only = new Set(pickedNow());\n      if (!only.size) only.add(id);\n      else if (only.has(id)) only.delete(id);\n      else {\n        only.add(id);\n        const { y, m } = state.hist;\n        if (envelopesForMonth(y, m).every((e) => only.has(e.id))) only.clear();\n      }\n      mountHist();\n    }\n  };\n  function initTaps() {\n    document.addEventListener("click", (e) => {\n      if (Date.now() < suppressUntil) {\n        e.preventDefault();\n        e.stopPropagation();\n        return;\n      }\n      if (targetOf(e).closest(".layer")) return;\n      const sw2 = targetOf(e).closest(".swipe");\n      if (openSwipe && (!sw2 || sw2 !== openSwipe || !targetOf(e).closest(".swipe-del,.swipe-right"))) {\n        closeSwipe(openSwipe);\n        return;\n      }\n      const el = targetOf(e).closest("[data-act]");\n      if (!el) {\n        if (state.edit) setEdit(false);\n        return;\n      }\n      actions[el.dataset.act] && actions[el.dataset.act](el.dataset.id, el);\n    }, true);\n  }\n  function initTabDrag() {\n    const bar = $("#tabbar");\n    bar.addEventListener("touchstart", (e) => {\n      const t = targetOf(e);\n      if (!t.closest(\'[data-act="tab"]\')) return;\n      let moved = false;\n      const under = (x) => [...bar.querySelectorAll(\'[data-act="tab"]\')].find((b) => {\n        const r = b.getBoundingClientRect();\n        return x >= r.left && x < r.right;\n      });\n      const move = (ev) => {\n        const b = under(ev.touches[0].clientX);\n        if (b && b.dataset.id !== state.tab) {\n          moved = true;\n          actions.tab(b.dataset.id);\n        }\n      };\n      const end = () => {\n        t.removeEventListener("touchmove", move);\n        t.removeEventListener("touchend", end);\n        t.removeEventListener("touchcancel", end);\n        if (moved) suppressTaps(Date.now() + 350);\n      };\n      t.addEventListener("touchmove", move, { passive: true });\n      t.addEventListener("touchend", end);\n      t.addEventListener("touchcancel", end);\n    }, { passive: true });\n  }\n\n  var lockY = 0;\n  var lockPage = () => {\n    if (document.querySelectorAll(".layer:not(.closing)").length) return;\n    lockY = scrollY;\n    document.body.style.top = `-${lockY}px`;\n    document.body.classList.add("locked");\n  };\n  var unlockPage = () => {\n    if (document.querySelectorAll(".layer:not(.closing)").length) return;\n    document.body.classList.remove("locked");\n    document.body.style.top = "";\n    scrollTo(0, lockY);\n  };\n  function openSheet(inner, cls = "") {\n    lockPage();\n    const layer = document.createElement("div");\n    layer.className = "layer " + cls;\n    layer.innerHTML = `<div class="backdrop"></div><div class="sheet">${cls ? "" : \'<div class="grabber"></div>\'}${inner}</div>`;\n    document.body.appendChild(layer);\n    const sheet = $(".sheet", layer);\n    requestAnimationFrame(() => requestAnimationFrame(() => layer.classList.add("open")));\n    const vv = window.visualViewport;\n    const fit = () => {\n      if (!vv) return;\n      layer.style.top = vv.offsetTop + "px";\n      layer.style.height = vv.height + "px";\n      layer.classList.toggle("kb", vv.height < innerHeight * 0.8);\n    };\n    if (vv) {\n      vv.addEventListener("resize", fit);\n      vv.addEventListener("scroll", fit);\n    }\n    const hooks = [];\n    const close = () => {\n      hooks.splice(0).forEach((f) => f());\n      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();\n      layer.classList.remove("open");\n      layer.classList.add("closing");\n      unlockPage();\n      if (vv) {\n        vv.removeEventListener("resize", fit);\n        vv.removeEventListener("scroll", fit);\n      }\n      setTimeout(() => layer.remove(), 320);\n    };\n    let guard = null, onRefuse = null;\n    const dismiss = () => {\n      if (guard && !guard()) {\n        if (onRefuse) onRefuse();\n        return;\n      }\n      close();\n    };\n    $(".backdrop", layer).addEventListener("click", dismiss);\n    $(".backdrop", layer).addEventListener("touchmove", (e) => {\n      if (e.cancelable) e.preventDefault();\n    }, { passive: false });\n    let drag2 = null;\n    sheet.addEventListener("touchstart", (e) => {\n      if (cls || e.touches.length > 1) return;\n      drag2 = { x: e.touches[0].clientX, y: e.touches[0].clientY, on: false, dy: 0 };\n    }, { passive: true });\n    sheet.addEventListener("touchmove", (e) => {\n      if (!drag2) return;\n      const t = e.touches[0], dx = t.clientX - drag2.x, dy = t.clientY - drag2.y;\n      if (!drag2.on) {\n        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;\n        if (Math.abs(dx) > Math.abs(dy) || dy < 0 || sheet.scrollTop > 0) {\n          drag2 = null;\n          return;\n        }\n        drag2.on = true;\n        drag2.y = t.clientY;\n        sheet.style.transition = "none";\n        if (document.activeElement instanceof HTMLElement && sheet.contains(document.activeElement)) document.activeElement.blur();\n      }\n      drag2.dy = Math.max(0, t.clientY - drag2.y);\n      sheet.style.transform = `translateY(${drag2.dy}px)`;\n      if (e.cancelable) e.preventDefault();\n    }, { passive: false });\n    const endDrag = () => {\n      if (!drag2) return;\n      const d = drag2;\n      drag2 = null;\n      if (!d.on) return;\n      sheet.style.transition = "";\n      sheet.style.transform = "";\n      suppressTaps(Date.now() + 300);\n      if (d.dy > 110) dismiss();\n    };\n    sheet.addEventListener("touchend", endDrag);\n    sheet.addEventListener("touchcancel", endDrag);\n    const live = (fn) => {\n      liveSheets.add(fn);\n      hooks.push(() => liveSheets.delete(fn));\n    };\n    return { sheet, close, live, dismiss, guard: (fn, refused) => {\n      guard = fn;\n      onRefuse = refused;\n    } };\n  }\n  function toast(msg) {\n    document.querySelectorAll(".toast").forEach((t2) => t2.remove());\n    const t = document.createElement("div");\n    t.className = "toast";\n    t.textContent = msg;\n    document.body.appendChild(t);\n    requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add("show")));\n    setTimeout(() => {\n      t.classList.remove("show");\n      setTimeout(() => t.remove(), 300);\n    }, 1600);\n  }\n\n  var bank = data.bank;\n  var TRASH_DAYS = 30;\n  {\n    const keep = data.trash.filter((t) => (t.trashedAt || 0) > Date.now() - TRASH_DAYS * 864e5);\n    if (keep.length !== data.trash.length || trashMoved) {\n      data.trash = keep;\n      save();\n    }\n  }\n  var trashEntry = (id) => data.trash.find((t) => t.item.id === id);\n  var trashedFrom = (plaidId) => data.trash.find((t) => t.type === "charge" ? t.item.id === plaidId : t.item.plaidId === plaidId);\n  var bankState = { configured: false, syncing: false, ready: false, pending: null };\n  var merchantKey = (s) => String(s || "").toLowerCase().replace(/\\s+/g, " ").trim();\n  var monthStart = () => {\n    const { y, m } = nowYM();\n    return `${y}-${pad(m + 1)}-01`;\n  };\n  var dateTs = (s) => {\n    const [Y, M, D] = s.split("-").map(Number);\n    return new Date(Y, M - 1, D, 12).getTime();\n  };\n  var bankItem = (id) => bank.items.find((i) => i.item_id === id);\n  var imports = (it) => {\n    const a = Object.values(it.accounts);\n    return a.length ? a.some((x) => !x.noImport) : !it.disabled;\n  };\n  var sameBank = (a, b) => a.institution_id && b.institution_id ? a.institution_id === b.institution_id : a.name === b.name;\n  function bankGroups() {\n    const groups = [];\n    for (const it of bank.items) {\n      const g = groups.find((g2) => sameBank(g2[0], it));\n      if (g) g.push(it);\n      else groups.push([it]);\n    }\n    return groups;\n  }\n  var bankGroupOf = (id) => bankGroups().find((g) => g.some((it) => it.item_id === id)) || [];\n  var plaidMsg = (e) => e && e.error_message || "Something went wrong talking to Plaid.";\n  var ago = (ts) => {\n    if (!ts) return "never";\n    const s = Math.round((Date.now() - ts) / 1e3);\n    return s < 60 ? "just now" : s < 3600 ? `${Math.round(s / 60)} min ago` : s < 86400 ? `${Math.round(s / 3600)} hr ago` : `${Math.round(s / 86400)} d ago`;\n  };\n  var acctName = (a) => a.nick || a.name;\n  var acctLabel = (it, id) => {\n    const a = it && it.accounts[id];\n    return a ? `${acctName(a)}${a.mask ? " ••" + a.mask : ""}` : "";\n  };\n  var isCardPayment = (it, t) => {\n    const a = it.accounts[t.account_id];\n    return a && a.type === "credit" && t.cents < 0 && /^(LOAN_PAYMENTS|TRANSFER_IN)\\//.test(t.pfc || "");\n  };\n  function mergeSync(it, res) {\n    const n = { inbox: 0, auto: 0, trashed: 0, removed: 0, skipped: 0 };\n    updateAccounts(it, res.accounts);\n    if (res.balancesOnly) {\n      it.error = null;\n      return n;\n    }\n    const upsert = (t, modified) => {\n      if (t.logo && /^https:\\/\\//.test(t.logo)) bank.logos[merchantKey(t.merchant)] = t.logo;\n      if (t.date < it.since) {\n        n.skipped++;\n        return;\n      }\n      if (isCardPayment(it, t)) {\n        n.skipped++;\n        return;\n      }\n      if (t.pending_id) {\n        const ex2 = data.expenses.find((x) => x.plaidId === t.pending_id);\n        if (ex2) {\n          if (ex2.cents === ex2.plaidCents) ex2.cents = t.cents;\n          ex2.plaidId = t.id;\n          ex2.plaidCents = t.cents;\n          if (t.pending) ex2.pending = true;\n          else delete ex2.pending;\n          return;\n        }\n        const k2 = bank.inbox.findIndex((x) => x.id === t.pending_id);\n        if (k2 >= 0) bank.inbox.splice(k2, 1);\n        if (bank.ignored.includes(t.pending_id)) {\n          bank.ignored.push(t.id);\n          const tr = trashedFrom(t.pending_id);\n          if (tr && tr.type === "charge") Object.assign(tr.item, { id: t.id, cents: t.cents, date: t.date, pending: t.pending });\n          else if (tr) {\n            tr.item.plaidId = t.id;\n            delete tr.item.pending;\n          }\n          return;\n        }\n      }\n      if (bank.ignored.includes(t.id)) {\n        const tr = trashedFrom(t.id);\n        if (tr && tr.type === "charge") Object.assign(tr.item, { merchant: t.merchant, cents: t.cents, date: t.date, pending: t.pending });\n        return;\n      }\n      const ex = data.expenses.find((x) => x.plaidId === t.id);\n      if (ex) {\n        if (modified && ex.cents === ex.plaidCents) ex.cents = t.cents;\n        ex.plaidCents = t.cents;\n        if (t.pending) ex.pending = true;\n        else delete ex.pending;\n        return;\n      }\n      const row = { id: t.id, item_id: it.item_id, account_id: t.account_id, merchant: t.merchant, cents: t.cents, date: t.date, pending: t.pending };\n      const k = bank.inbox.findIndex((x) => x.id === t.id);\n      if (k >= 0) {\n        bank.inbox[k] = row;\n        return;\n      }\n      const acct = it.accounts[t.account_id];\n      if (acct && acct.noImport) {\n        n.skipped++;\n        return;\n      }\n      const ruled = bank.rules[merchantKey(t.merchant)], env = ruled && envById(ruled);\n      if (ruled === "trash") {\n        bank.ignored.push(t.id);\n        data.trash.push({ type: "charge", item: row, trashedAt: Date.now() });\n        n.trashed++;\n      } else if (env && !env.deleted) {\n        addFromBank(row, env.id);\n        n.auto++;\n      } else {\n        bank.inbox.push(row);\n        n.inbox++;\n      }\n    };\n    (res.added || []).forEach((t) => upsert(t, false));\n    (res.modified || []).forEach((t) => upsert(t, true));\n    for (const id of res.removed || []) {\n      const k = bank.inbox.findIndex((x) => x.id === id);\n      if (k >= 0) bank.inbox.splice(k, 1);\n      data.trash = data.trash.filter((x) => x !== trashedFrom(id));\n      const before = data.expenses.length;\n      data.expenses = data.expenses.filter((x) => x.plaidId !== id);\n      n.removed += before - data.expenses.length;\n    }\n    if (res.next_cursor) it.cursor = res.next_cursor;\n    it.lastSync = Date.now();\n    it.error = null;\n    return n;\n  }\n  function updateAccounts(it, list) {\n    const off = it.disabled || Object.keys(it.accounts).length > 0 && !imports(it);\n    for (const a of list || []) {\n      const old = it.accounts[a.account_id] ||\n      {};\n      it.accounts[a.account_id] = {\n        name: a.name,\n        mask: a.mask,\n        type: a.type,\n        ...a.bal ? { bal: a.bal } : old.bal ? { bal: old.bal } : {},\n        ...old.total === false ? { total: false } : {},\n        ...old.nick ? { nick: old.nick } : {},\n        ...old.hidden ? { hidden: true } : {},\n        ...old.noImport || !it.accounts[a.account_id] && off ? { noImport: true } : {}\n      };\n    }\n  }\n  function addFromBank(row, envId) {\n    data.expenses.push({\n      id: uid(),\n      env: envId,\n      cents: row.cents,\n      title: row.merchant,\n      note: "",\n      ts: dateTs(row.date),\n      plaidId: row.id,\n      plaidCents: row.cents,\n      ...row.pending ? { pending: true } : {}\n    });\n  }\n  async function syncBank(manual) {\n    if (!bankState.configured || bankState.syncing) return;\n    const items = bank.items.filter((i) => !i.error || !needsLogin(i.error.error_code) || manual);\n    if (!items.length) {\n      if (manual) toast("Nothing to sync");\n      return;\n    }\n    bankState.syncing = true;\n    if (state.tab === "arch" || state.tab === "acct") render();\n    try {\n      const results = await plaid("sync", { items: items.map((i) => ({\n        item_id: i.item_id,\n        ...!imports(i) ? { balancesOnly: true } : { cursor: i.cursor },\n        ...i.institution_id ? {} : { needInstitution: true }\n      })) });\n      const total = { inbox: 0, auto: 0, trashed: 0, removed: 0 };\n      let notReady = false;\n      for (const r of results) {\n        const it = bankItem(r.item_id);\n        if (!it) continue;\n        if (r.institution_id) it.institution_id = r.institution_id;\n        if (r.error) {\n          it.error = r.error;\n          continue;\n        }\n        const c = mergeSync(it, r);\n        total.inbox += c.inbox;\n        total.auto += c.auto;\n        total.trashed += c.trashed;\n        total.removed += c.removed;\n        if (!r.balancesOnly && !r.next_cursor && !(r.added || []).length) notReady = true;\n      }\n      save();\n      const parts = [];\n      if (total.inbox) parts.push(`${total.inbox} new to sort`);\n      if (total.auto) parts.push(`${total.auto} sorted automatically`);\n      if (total.trashed) parts.push(`${total.trashed} sent to Trash`);\n      if (total.removed) parts.push(`${total.removed} cancelled charge${total.removed > 1 ? "s" : ""} removed`);\n      if (parts.length) toast(parts.join(" · "));\n      else if (manual) toast(notReady ? "Plaid is still fetching — try again in a minute" : "Up to date");\n    } catch (e) {\n      if (manual) toast(plaidMsg(e));\n    } finally {\n      bankState.syncing = false;\n      render();\n    }\n  }\n  async function connectBank(itemId, addAccounts) {\n    toast(itemId ? "Opening sign-in…" : "Opening Plaid…");\n    try {\n      const r = await plaid("connect", { itemId, addAccounts: !!addAccounts });\n      afterConnect(r, itemId, !!addAccounts);\n    } catch (e) {\n      toast(plaidMsg(e));\n    }\n  }\n  function afterConnect(r, itemId, addAccounts) {\n    if (r.pending) {\n      bankState.pending = { ...r, addAccounts };\n      render();\n      return;\n    }\n    bankState.pending = null;\n    if (r.cancelled) {\n      toast("Connection cancelled");\n      render();\n      return;\n    }\n    if (r.updated) {\n      const it = bankItem(itemId);\n      if (it) it.error = null;\n      save();\n      toast(addAccounts ? "Accounts updated" : "Reconnected");\n      syncBank();\n      return;\n    }\n    if (r.item_id) {\n      const dup = !bankItem(r.item_id) && alreadyConnected(r);\n      if (dup) {\n        plaid("remove", { itemId: r.item_id }).catch(() => {\n        });\n        state.tab = "acct";\n        state.acctView = "banks";\n        render();\n        alreadyConnectedSheet(dup);\n        return;\n      }\n      if (!bankItem(r.item_id)) {\n        const accounts = {};\n        for (const a of r.accounts || []) accounts[a.account_id] = { name: a.name, mask: a.mask, type: a.type };\n        bank.items.push({\n          item_id: r.item_id,\n          name: r.name,\n          ...r.institution_id ? { institution_id: r.institution_id } : {},\n          since: monthStart(),\n          cursor: "",\n          accounts,\n          lastSync: 0,\n          error: null\n        });\n      }\n      save();\n      const it = bankItem(r.item_id), other = it && bank.items.find((x) => x !== it && sameBank(x, it));\n      if (other) {\n        if (!imports(other)) setImport(it, false);\n        save();\n        toast(`Added to ${other.name}`);\n        state.tab = "acct";\n        state.acctView = "accounts";\n        render();\n        setTimeout(() => syncBank(true), 1500);\n        return;\n      }\n      askImport(r.item_id);\n    }\n  }\n  function setImport(it, on) {\n    for (const a of Object.values(it.accounts)) {\n      if (on) delete a.noImport;\n      else a.noImport = true;\n    }\n    if (on || Object.keys(it.accounts).length) delete it.disabled;\n    else it.disabled = true;\n  }\n  function alreadyConnected(r) {\n    const same = (x, y) => x.type === y.type && (x.mask && y.mask ? x.mask === y.mask : x.name === y.name);\n    return bank.items.find((it) => (it.institution_id && r.institution_id ? it.institution_id === r.institution_id : it.name === r.name) && (r.accounts || []).some((a) => Object.values(it.accounts).some((b) => same(a, b)))) || null;\n  }\n  function alreadyConnectedSheet(it) {\n    const { sheet, close } = openSheet(`\n      <div class="as-group"><div class="as-msg"><b>${esc(it.name)} is already connected</b>Connecting it again would bring in every charge twice.</div>\n      <button class="as-btn" id="add">Add Accounts to ${esc(it.name)}</button></div>\n      <button class="as-btn cancel" id="no">Cancel</button>`, "as");\n    $("#no", sheet).onclick = close;\n    $("#add", sheet).onclick = () => {\n      close();\n      connectBank(it.item_id, true);\n    };\n  }\n  function askImport(itemId) {\n    const it = bankItem(itemId);\n    if (!it) return;\n    const { sheet, close, guard } = openSheet(`\n      <div class="as-group"><div class="as-msg"><b>Import charges from ${esc(it.name)}?</b>New charges go to your Inbox to sort into envelopes.</div>\n      <button class="as-btn" id="imp">Import Charges</button>\n      <button class="as-btn" id="bal">Only Show Balances</button></div>`, "as");\n    guard(() => false);\n    const go = (importing) => {\n      setImport(it, importing);\n      save();\n      close();\n      if (importing) {\n        state.tab = "arch";\n        state.expView = "inbox";\n      } else {\n        state.tab = "acct";\n        state.acctView = "accounts";\n      }\n      render();\n      setTimeout(() => syncBank(true), 1500);\n    };\n    $("#imp", sheet).onclick = () => go(true);\n    $("#bal", sheet).onclick = () => go(false);\n  }\n  async function finishPending() {\n    const p = bankState.pending;\n    if (!p) return;\n    try {\n      afterConnect(await plaid("finish", { linkToken: p.linkToken, itemId: p.itemId }), p.itemId, !!p.addAccounts);\n    } catch (e) {\n      toast(plaidMsg(e));\n    }\n  }\n  async function initBank() {\n    try {\n      const s = await plaid("status", {});\n      bankState.configured = s.configured;\n      for (const it of bank.items) if (!s.items.includes(it.item_id)) it.error = { error_code: "NO_TOKEN", error_message: "Reconnect on this phone." };\n    } catch (e) {\n    }\n    bankState.ready = true;\n    if (state.tab === "arch" || state.tab === "acct") render();\n    else renderTabbar();\n    syncBank(false);\n  }\n\n  var kindOf = (a) => a.type === "depository" ? "cash" : a.type === "credit" ? "card" : "other";\n  function allAccounts() {\n    const out = [];\n    for (const it of bank.items) for (const [id, a] of Object.entries(it.accounts)) if (!a.hidden) out.push({ it, id, a, kind: kindOf(a) });\n    const order = bank.acctOrder || [], pos = (x) => {\n      const k = order.indexOf(acctKey(x.it.item_id, x.id));\n      return k < 0 ? order.length : k;\n    };\n    return out.map((x, i) => ({ x, i })).sort((p, q) => pos(p.x) - pos(q.x) || p.i - q.i).map((p) => p.x);\n  }\n  function saveAcctOrder(keys) {\n    bank.acctOrder = keys;\n    save();\n  }\n  var amountOf = (a, kind) => {\n    const b = a.bal;\n    if (!b) return null;\n    return kind === "cash" && b.available != null ? b.available : b.current;\n  };\n  var counted = (a) => a.total !== false;\n  var acctKey = (itemId, id) => `${itemId}:${id}`;\n  var findAcct = (key) => {\n    const [itemId, id] = key.split(":");\n    const it = bankItem(itemId);\n    return it && it.accounts[id] ? { it, id, a: it.accounts[id] } : null;\n  };\n  var acctView = () => state.acctView || "accounts";\n  function accountsTabHTML() {\n    const v = acctView();\n    const done = `<button class="link bold" data-act="edit" id="editBtn" ${state.edit ? "" : \'style="visibility:hidden"\'}>Done</button>`;\n    return title("Accounts", v === "accounts" ? done : "") + `<div class="seg exp-seg" id="acctSeg">\n        <button data-act="acctview" data-id="accounts" class="${v === "accounts" ? "on" : ""}" aria-label="Accounts">${I.card}</button>\n        <button data-act="acctview" data-id="banks" class="${v === "banks" ? "on" : ""}" aria-label="Banks">${I.bank}${signInNeeded(data) ? `<i class="alert-dot"></i>` : ""}</button></div>\n      ${v === "banks" ? banksBody() : accountsBody()}`;\n  }\n  function noBanks() {\n    if (!bankState.configured) return `<div class="empty">${I.bank}<b>No banks connected</b>Add your Plaid keys first.<br>\n        <button class="pill" data-act="plaidkeys">Set Up Plaid</button></div>`;\n    if (!bank.items.length) return pendingBanner() + `<div class="empty">${I.bank}<b>No banks connected</b>\n        <button class="pill" data-act="bankconnect">Connect a Card</button></div>`;\n    return "";\n  }\n  function banksBody() {\n    return noBanks() || pendingBanner() + banksHTML();\n  }\n  function accountsBody() {\n    const none = noBanks();\n    if (none) return none;\n    const list = allAccounts();\n    if (!list.length) return pendingBanner() + `<div class="empty">${I.card}<b>No accounts yet</b>${bank.items.some((it) => Object.keys(it.accounts).length) ? "All hidden" : "They show up after the next sync."}</div>`;\n    const sumOf = (kind) => list.filter((x) => x.kind === kind && counted(x.a)).reduce((t, x) => t + (amountOf(x.a, kind) || 0), 0);\n    const cash = sumOf("cash"), owed = sumOf("card"), net = cash - owed, pct = cardWarnPct(data);\n    const amtWidth = Math.max(4, ...list.map((x) => {\n      const v = amountOf(x.a, x.kind);\n      return v == null ? 1 : fmt(v).length;\n    }));\n    const row = ({ it, id, a, kind }) => {\n      const v = amountOf(a, kind), out = !counted(a), lim = a.bal && a.bal.limit;\n      const tone2 = kind === "card" ? cardTone(a, pct) : "", t = tone2 === "green" ? "" : tone2, used = kind === "card" ? cardUsed(a) : null;\n      const rest = [kind === "card" && lim ? `${fmt(lim, true)} limit` : "", out ? "Not in totals" : ""].filter(Boolean).map((x) => " · " + x).join("");\n      const meta = `<span class="bn">${esc(it.name)}</span>${rest ? `<span class="rest">${rest}</span>` : ""}`;\n      const key = esc(acctKey(it.item_id, id));\n      return `<div class="row acct-row${out ? " out" : ""}" data-act="acct" data-id="${key}">\n          <button class="del" data-act="accthide" data-id="${key}" aria-label="Hide ${esc(acctName(a))}"><span></span></button>\n          <div class="main">\n            <div class="name">${esc(acctName(a))}${a.mask ? `<span class="mask"> ••${esc(a.mask)}</span>` : ""}</div>\n            ${used != null ? `<div class="meter card-meter"><i class="${t || "grey"}" style="width:${Math.min(100, used * 100)}%"></i></div>` : ""}\n            <div class="meta acct-meta">${meta}</div>\n          </div>\n          <div class="amt ${out ? "" : t}">${v == null ? "—" : fmt(v)}${kind === "card" ? "<small>owed</small>" : ""}</div>\n          <div class="grip">${I.grip}</div>\n        </div>`;\n    };\n    const group = (kind, name) => {\n      const rows = list.filter((x) => x.kind === kind);\n      if (!rows.length) return "";\n      return `<div class="section-title">${name}</div><div class="list acct-list" style="--amt:${amtWidth}ch;margin-top:0">${rows.map(row).join("")}</div>`;\n    };\n    return pendingBanner() + `\n      <section class="hero">\n        <div class="hero-label">After Cards</div>\n        <div class="hero-amt ${net < 0 ? "neg" : ""}">${fmt(net)}</div>\n        <div class="hero-lines"><div><span>Cash</span><b>${fmt(cash)}</b></div><div><span>Owed</span><b>${fmt(owed)}</b></div></div>\n      </section>\n      ${group("cash", "Cash")}${group("card", "Credit Cards")}${group("other", "Other")}`;\n  }\n  function confirmHide(key) {\n    const f = findAcct(key);\n    if (!f) return;\n    const { sheet, close } = openSheet(`\n      <div class="as-group"><div class="as-msg"><b>Hide “${esc(acctName(f.a))}”?</b>It leaves this list and its totals. Its bank\'s page in Banks can show it again.</div>\n      <button class="as-btn danger" id="yes">Hide Account</button></div>\n      <button class="as-btn cancel" id="no">Cancel</button>`, "as");\n    $("#no", sheet).onclick = close;\n    $("#yes", sheet).onclick = () => {\n      f.a.hidden = true;\n      if (!allAccounts().length) state.edit = false;\n      save();\n      close();\n      render();\n    };\n  }\n  function accountSheet(key) {\n    const f = findAcct(key);\n    if (!f) return;\n    const { it, a } = f;\n    const kind = kindOf(a);\n    const b = a.bal || { current: null, available: null, limit: null };\n    const used = cardUsed(a), tone2 = kind === "card" ? cardTone(a, cardWarnPct(data)) : "", t = tone2 === "green" ? "" : tone2;\n    const line = (label, v) => v == null ? "" : `<div class="conn"><div class="main">${label}</div><div class="val">${v}</div></div>`;\n    const { sheet, close } = openSheet(`\n      <div class="sheet-head"><span></span><div class="sheet-title" id="atitle">${esc(acctName(a))}</div><button class="link bold" id="done">Done</button></div>\n      <div class="amount ${t}" style="font-size:44px">${amountOf(a, kind) == null ? "—" : fmt(amountOf(a, kind))}</div>\n      <div class="after">${kind === "card" ? "Owed · " : ""}${esc(it.name)}${a.mask ? " ••" + esc(a.mask) : ""}</div>\n      <div class="form"><label><span>Nickname</span><input id="nick" value="${esc(a.nick || "")}" placeholder="${esc(a.name)}" maxlength="40" autocomplete="off" enterkeyhint="done"></label></div>\n      <div class="group acct-facts">\n        ${kind === "card" ? line("Owed", b.current == null ? null : fmt(b.current)) + line("Available", b.available == null ? null : fmt(b.available)) + line("Limit", b.limit == null ? null : fmt(b.limit)) + line("Used", used == null ? null : `${Math.round(used * 100)}%`) : line("Balance", b.current == null ? null : fmt(b.current)) + line("Available", b.available == null ? null : fmt(b.available))}\n        ${line("Updated", !it.lastSync && a.noImport ? null : esc(it.lastSync ? `Synced ${ago(it.lastSync)}` : "Not synced yet"))}\n      </div>\n      <label class="toggle roomy" style="margin-top:22px"><span>Import Charges</span><input type="checkbox" id="imp" ${a.noImport ? "" : "checked"}><i></i></label>\n      ${kind === "other" ? "" : `<label class="toggle roomy"><span>Count in Totals</span><input type="checkbox" id="tot" ${counted(a) ? "checked" : ""}><i></i></label>`}\n      <div class="group" style="margin-top:22px"><button class="set-row" id="bank"><span>${esc(it.name)}</span><span class="val">Bank</span>${I.disc}</button></div>`);\n    $("#done", sheet).onclick = close;\n    const nick = $("#nick", sheet);\n    nick.addEventListener("input", () => {\n      const v = nick.value.trim();\n      if (v) a.nick = v;\n      else delete a.nick;\n      $("#atitle", sheet).textContent = acctName(a);\n      save();\n      render();\n    });\n    nick.addEventListener("keydown", (e) => {\n      if (e.key === "Enter") nick.blur();\n    });\n    $("#imp", sheet).onchange = (e) => {\n      if (e.target.checked) {\n        delete a.noImport;\n        delete it.disabled;\n      } else a.noImport = true;\n      save();\n      render();\n      syncBank(false);\n    };\n    const tot = $("#tot", sheet);\n    if (tot) tot.onchange = () => {\n      if (tot.checked) delete a.total;\n      else a.total = false;\n      save();\n      render();\n    };\n    $("#bank", sheet).onclick = () => bankSheet(it.item_id);\n  }\n\n  function envHTML() {\n    const { y, m } = nowYM();\n    const rows = active().map((e) => {\n      const budget = budgetFor(e, y, m), spent = sum(expensesFor(e.id, y, m));\n      return { e, budget, spent, left: budget - spent };\n    });\n    const tb = rows.reduce((a, r) => a + r.budget, 0), ts = rows.reduce((a, r) => a + r.spent, 0), tl = tb - ts;\n    const nav = title("Envelopes", `<button class="link bold" data-act="edit" id="editBtn" ${state.edit ? "" : \'style="visibility:hidden"\'}>Done</button>`);\n    if (!rows.length) return nav + `<div class="empty">${I.env}<b>No envelopes yet</b>Create one for each thing you budget for, like groceries or rent.<br><button class="pill" data-act="add">Create Envelope</button></div>`;\n    const sp = barsSpent();\n    const amtWidth = Math.max(...rows.map((r) => fmt(sp ? r.spent : r.left).length));\n    return nav + `\n      <section class="hero">\n        <div class="hero-label">${sp ? "Spent" : "Left to spend"}</div>\n        <div class="hero-amt ${tl < 0 ? "neg" : ""}">${fmt(sp ? ts : tl)}</div>\n        <div class="hero-sub">of ${fmt(tb)} · ${MONTHS[m]}</div>\n        ${meter(ts, tb, totalTone(rows))}\n      </section>\n      <div class="list" id="envList" style="--amt:${amtWidth}ch">${rows.map(({ e, budget, spent, left }, i) => `\n        <div class="row env" data-act="env" data-id="${e.id}" style="animation-delay:-${i % 3 * 0.08}s">\n          <button class="del" data-act="del" data-id="${e.id}" aria-label="Delete ${esc(e.name)}"><span></span></button>\n          <div class="main">\n            <div class="name">${dot(e)}${esc(e.name)}</div>\n            ${meter(spent, budget, tone(left, budget, y, m, paced(e)))}\n            <div class="meta">${sp ? `${fmt(Math.abs(left))} ${left < 0 ? "over" : "left"} of ${fmt(budget)}` : `${fmt(spent)} spent of ${fmt(budget)}`}</div>\n          </div>\n          <div class="amt ${tone(left, budget, y, m, paced(e))}">${sp ? fmt(spent) : fmt(left)}<small>${sp ? "spent" : left < 0 ? "over" : "left"}</small></div>\n          <div class="grip">${I.grip}</div>\n        </div>`).join("")}\n      </div>\n      <button class="add-btn" data-act="add">New Envelope</button>\n`;\n  }\n\n  var gearBtn = () => `<button class="icon" data-act="settings" aria-label="Settings">${I.gear}</button>`;\n  var title = (name, extra = "") => `<div class="title-row"><h1 class="large">${name}</h1><span class="title-acts">${extra}${gearBtn()}</span></div>`;\n  var state = { tab: "env", edit: false, hist: nowYM(), histView: "burn", calDay: null, areaSel: null, only: null, expView: null, archQuery: "" };\n  var view = $("#view");\n  var liveSheets = new Set();\n  function render() {\n    ensureSnapshot();\n    const pc = payCfg();\n    document.documentElement.style.setProperty("--pay", pc ? pc.svc.color : "var(--blue)");\n    liveSheets.forEach((f) => f());\n    document.body.classList.toggle("edit", state.edit);\n    if (state.tab === "env") view.innerHTML = envHTML();\n    else if (state.tab === "arch") view.innerHTML = expensesHTML();\n    else if (state.tab === "acct") view.innerHTML = accountsTabHTML();\n    else {\n      view.innerHTML = histHTML();\n      mountCards();\n      mountHist();\n    }\n    renderTabbar();\n  }\n  function renderTabbar() {\n    const n = bank.inbox.length;\n    $("#tabbar").innerHTML = `<button data-act="tab" data-id="env" class="${state.tab === "env" ? "on" : ""}">${I.env}<span>Envelopes</span></button><button data-act="tab" data-id="hist" class="${state.tab === "hist" ? "on" : ""}">${I.chart}<span>History</span></button><button data-act="tab" data-id="arch" class="${state.tab === "arch" ? "on" : ""}"><span class="ico">${I.list}${n ? `<em class="badge">${n > 99 ? "99+" : n}</em>` : ""}</span><span>Expenses</span></button><button data-act="tab" data-id="acct" class="${state.tab === "acct" ? "on" : ""}"><span class="ico">${I.wallet}${signInNeeded(data) ? `<em class="badge dot" aria-label="A bank needs you to sign in again"></em>` : ""}</span><span>Accounts</span></button>`;\n  }\n  var barsSpent = () => showsSpent(data);\n  function meter(spent, budget, t) {\n    const pct = barFrac(spent, budget, barsSpent()) * 100;\n    return `<div class="meter${!barsSpent() && spent > budget ? " over" : ""}"><i class="${t}" style="width:${pct}%"></i></div>`;\n  }\n\n  var drag = null;\n  var ROWS = "#envList .env, .acct-list .acct-row";\n  function initDrag() {\n    document.addEventListener("touchstart", (e) => {\n      if (e.touches.length > 1) {\n        cancelPress();\n        return;\n      }\n      const row = targetOf(e).closest(ROWS);\n      if (!row || targetOf(e).closest(".del")) return;\n      const t = e.touches[0];\n      drag = { row, sx: t.clientX, sy: t.clientY, cy: t.clientY, scroll0: scrollY, active: false, timer: 0 };\n      if (state.edit && targetOf(e).closest(".grip")) startDrag();\n      else drag.timer = setTimeout(() => {\n        if (!state.edit) setEdit(true);\n        startDrag();\n      }, 420);\n    }, { passive: true });\n    document.addEventListener("touchmove", (e) => {\n      if (!drag) return;\n      const t = e.touches[0];\n      if (!drag.active) {\n        if (Math.hypot(t.clientX - drag.sx, t.clientY - drag.sy) > 10) cancelPress();\n        return;\n      }\n      e.preventDefault();\n      drag.cy = t.clientY;\n      updateDrag();\n    }, { passive: false });\n    document.addEventListener("touchend", endPress);\n    document.addEventListener("touchcancel", endPress);\n  }\n  function cancelPress() {\n    if (drag && !drag.active) {\n      clearTimeout(drag.timer);\n      drag = null;\n    }\n  }\n  function startDrag() {\n    const rows = (\n      [...drag.row.parentElement.children].filter((r) => r.matches(ROWS))\n    );\n    drag.rows = rows;\n    drag.index = drag.target = rows.indexOf(drag.row);\n    drag.mids = rows.map((r) => {\n      const b = r.getBoundingClientRect();\n      return b.top + scrollY + b.height / 2;\n    });\n    drag.pitch = rows.length > 1 ? drag.mids[1] - drag.mids[0] : drag.row.offsetHeight;\n    drag.active = true;\n    document.body.classList.add("dragging");\n    drag.row.classList.add("lifted");\n    drag.row.style.transform = "scale(1.03)";\n    suppressTaps(Infinity);\n    autoScroll();\n  }\n  function updateDrag() {\n    const dy = drag.cy + scrollY - (drag.sy + drag.scroll0);\n    drag.row.style.transform = `translateY(${dy}px) scale(1.03)`;\n    const c = drag.mids[drag.index] + dy;\n    let t = 0;\n    const half = drag.pitch / 2;\n    drag.mids.forEach((mid, j) => {\n      if (j < drag.index ? c > mid + half : j > drag.index && c > mid - half) t++;\n    });\n    drag.target = t;\n    drag.rows.forEach((r, j) => {\n      if (j === drag.index) return;\n      let shift = 0;\n      if (drag.index < t && j > drag.index && j <= t) shift = -drag.pitch;\n      if (t < drag.index && j >= t && j < drag.index) shift = drag.pitch;\n      r.style.transform = shift ? `translateY(${shift}px)` : "";\n    });\n  }\n  function autoScroll() {\n    if (!drag || !drag.active) return;\n    const top = 90, bottom = innerHeight - 140;\n    let v = 0;\n    if (drag.cy < top) v = -Math.ceil((top - drag.cy) / 8);\n    else if (drag.cy > bottom) v = Math.ceil((drag.cy - bottom) / 8);\n    if (v) {\n      scrollBy(0, v);\n      updateDrag();\n    }\n    drag.raf = requestAnimationFrame(autoScroll);\n  }\n  function endPress() {\n    if (!drag) return;\n    clearTimeout(drag.timer);\n    if (drag.active) {\n      const { row, index, target, pitch, rows } = drag;\n      cancelAnimationFrame(drag.raf);\n      row.style.transition = "transform .2s cubic-bezier(.2,.8,.2,1), box-shadow .2s";\n      row.style.transform = `translateY(${(target - index) * pitch}px)`;\n      row.classList.remove("lifted");\n      setTimeout(() => {\n        document.body.classList.remove("dragging");\n        if (target !== index && row.classList.contains("acct-row")) {\n          const all = [...document.querySelectorAll(".acct-list .acct-row")].map((r) => (\n            r.dataset.id\n          ));\n          const group = rows.map((r) => r.dataset.id), moved = group.splice(index, 1)[0];\n          group.splice(target, 0, moved);\n          const start = all.indexOf(rows[0].dataset.id);\n          all.splice(start, group.length, ...group);\n          saveAcctOrder(all);\n        } else if (target !== index) {\n          const list = active();\n          const [moved] = list.splice(index, 1);\n          list.splice(target, 0, moved);\n          data.envelopes = [...list, ...data.envelopes.filter((e) => e.deleted)];\n          save();\n        }\n        render();\n      }, 200);\n      suppressTaps(Date.now() + 450);\n    }\n    drag = null;\n  }\n\n  initSearchKeys();\n  initPullToRefresh();\n  initTaps();\n  initTabDrag();\n  initDrag();\n  initSwipe();\n  render();\n  initBank();\n  requestAnimationFrame(() => requestAnimationFrame(() => {\n    window.__painted = true;\n  }));\n})();\n'}<\/script>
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
          out.push({ item_id: it.item_id, ...inst, balancesOnly: true, accounts: ((await this.call("/accounts/get", { access_token: token })).accounts || []).map(slimAcct) });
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

var UPDATE_URL = "https://github.com/Ezuharad/envelope-budget/releases/latest/download/Envelope.Budget.js";
var STAMP = /^\/\/ Gudget (\d+\.\d+\.\d+) · build (\d+) · ([0-9a-f]{7})$/m;
function readStamp(code) {
  const m = String(code || "").slice(0, 300).match(STAMP);
  return m && { version: m[1], build: Number(m[2]), hash: m[3] };
}
var fail = (msg) => ({ error_code: "UPDATE", error_message: msg });
var fetched = null;
var UPDATE = {
  async handle(op, args2) {
    if (op === "check") {
      const req = new Request(UPDATE_URL);
      req.timeoutInterval = 30;
      let code;
      try {
        code = await req.loadString();
      } catch (e) {
        throw fail("Couldn't reach GitHub.");
      }
      const status = req.response && req.response.statusCode;
      if (status && status !== 200) throw fail(status === 404 ? "No release found." : `GitHub answered ${status}.`);
      const s = readStamp(code);
      if (!s) throw fail("The download isn't a Gudget script.");
      fetched = { code, ...s };
      const mine = Number(BUILD.split(" ")[0]);
      return { version: s.version, build: s.build, hash: s.hash, newer: !(s.build <= mine) };
    }
    if (op === "install") {
      if (!fetched) throw fail("Check for an update first.");
      const path = fm.joinPath(fm.documentsDirectory(), Script.name() + ".js");
      if (!fm.fileExists(path)) throw fail("Couldn't find this script's file.");
      if (fm.isFileStoredIniCloud(path)) await fm.downloadFileFromiCloud(path);
      if (!fm.fileExists(DIR)) fm.createDirectory(DIR, true);
      fm.writeString(fm.joinPath(DIR, "script-backup.js"), fm.readString(path));
      fm.writeString(path, fetched.code);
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
var paced = (e) => e.pace !== false;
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
var showsSpent = (d) => (d.settings || {}).bars === "spent";
function barFrac(spent, budget, spentMode) {
  const f = spentMode ? budget > 0 ? spent / budget : spent > 0 ? 1 : 0 : budget > 0 ? (budget - spent) / budget : 0;
  return Math.max(0, Math.min(1, f));
}
var needsLogin = (code) => [
  "ITEM_LOGIN_REQUIRED",
  "PENDING_EXPIRATION",
  "PENDING_DISCONNECT",
  "NO_TOKEN",
  "OAUTH_INVALID_TOKEN",
  "OAUTH_CONSENT_EXPIRED",
  "INVALID_ACCESS_TOKEN"
].includes(code);
var signInNeeded = (d) => (d.bank && d.bank.items || []).some((it) => !!it.error && needsLogin(it.error.error_code));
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
var wFmt = (c, whole) => money(c, whole, CURRENCY);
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
  const rows = (d.envelopes || []).filter((e) => !e.deleted).map((e) => {
    const budget2 = monthBudget(d, e, y, m);
    const exps = mine.filter((x) => x.env === e.id).sort((a, b) => b.ts - a.ts);
    const spent2 = exps.reduce((t, x) => t + x.cents, 0);
    return { e, budget: budget2, spent: spent2, left: budget2 - spent2, exps };
  });
  const budget = rows.reduce((a, r) => a + r.budget, 0), spent = rows.reduce((a, r) => a + r.spent, 0);
  const daysLeft = new Date(y, m + 1, 0).getDate() - now.getDate() + 1;
  const bank = d.bank ||
  {};
  return {
    rows,
    budget,
    spent,
    left: budget - spent,
    month: MONTHS[m],
    days: daysLeft === 1 ? "Last day" : `${daysLeft} days left`,
    toSort: (bank.inbox || []).length,
    signIn: signInNeeded(d),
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
function wHeader(parent, { caption, short, left, budget, spent, t, sub, width, big, s }) {
  wCaption(parent, caption, width, s, short);
  parent.addSpacer(1);
  wFit(parent, wFmt(wSpentBars ? spent : left), width - 4, big, Math.round(big * 0.6), left < 0 ? WC.red : WC.label, "bold");
  if (sub) wText(parent, sub, 12, WC.sec);
  parent.addSpacer(6);
  wMeter(parent, width, wFrac(spent, budget), WC[t], spent > budget);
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
  const want = (param || "").trim().toLowerCase();
  const one = want ? s.rows.find((r) => r.e.name.toLowerCase() === want) : null;
  const t = one ? tone(one.left, one.budget, void 0, void 0, paced(one.e)) : totalTone(s.rows);
  const subject = one ? { caption: one.e.name, left: one.left, budget: one.budget, spent: one.spent, t } : wSpentBars ? { caption: "Spent", short: "Spent", left: s.left, budget: s.budget, spent: s.spent, t } : { caption: "Left to spend", short: "Left", left: s.left, budget: s.budget, spent: s.spent, t };
  if (family === "accessoryInline") {
    w.addText(wSpentBars ? `${wFmt(subject.spent, true)} spent${one ? " · " + one.e.name : ""}` : `${wFmt(subject.left, true)} ${subject.left < 0 ? "over" : "left"}${one ? " · " + one.e.name : ""}`);
    return w;
  }
  if (family === "accessoryCircular") {
    w.addAccessoryWidgetBackground = true;
    const t1 = w.addText(wSpentBars ? "SPENT" : subject.left < 0 ? "OVER" : "LEFT");
    t1.font = Font.semiboldSystemFont(9);
    t1.centerAlignText();
    const t2 = w.addText(wFmt(wSpentBars ? subject.spent : Math.abs(subject.left), true));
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
    const t2 = w.addText(wFmt(wSpentBars ? subject.spent : subject.left));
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
  if (!s.rows.length) {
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
    wText(w, `Spent ${wFmt(one.spent)}`, 12, WC.sec);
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
