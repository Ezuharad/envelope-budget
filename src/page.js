// The web page the app runs in: styles, data and the app() code.
function buildHTML(d) {
  const json = JSON.stringify(d).replace(/</g, "\\u003c");
  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<style>${CSS}</style></head>
<body><main id="view"></main>
<nav class="tabbar" id="tabbar"></nav>
<script>(${app.toString()})(${json}, ${JSON.stringify(CURRENCY)}, ${JSON.stringify(VERSION)});</script>
</body></html>`;
}
