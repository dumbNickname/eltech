// Loads every page under a base URL, scrolls, and reports failed requests and broken link/asset URLs.
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const base = process.argv[2]; // e.g. http://localhost:4174/eltech/
const pages = ['', 'dla-domu/', 'dla-deweloperow/', 'instalacje-elektryczne/', 'teletechnika/', 'pomiary-elektryczne/', 'rozdzielnice/', 'realizacje/', 'o-firmie/', 'kontakt/', 'polityka-prywatnosci/', 'nie-ma/'];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const bad = new Set();
  const errors = [];
  p.on('response', (r) => { if (r.status() >= 400 && !r.url().endsWith('/nie-ma/')) bad.add(r.status() + ' ' + r.url()); });
  p.on('requestfailed', (r) => bad.add('FAIL ' + r.url()));
  p.on('pageerror', (e) => errors.push(e.message));
  const origin = new URL(base).origin;
  const urls = new Set();
  for (const pg of pages) {
    await p.goto(base + pg, { waitUntil: 'load' });
    await p.evaluate(`(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); } })()`);
    await p.waitForTimeout(400);
    const found = await p.evaluate(`[...document.querySelectorAll('a[href], link[href], img, source')].flatMap(e => e.href ? [e.href] : (e.srcset || e.src || '').split(',').map(s => s.trim().split(' ')[0]).filter(Boolean).map(s => new URL(s, document.baseURI).href))`);
    found.filter((u) => u.startsWith(origin)).forEach((u) => urls.add(u.split('#')[0]));
  }
  for (const u of urls) {
    const r = await p.request.get(u);
    if (r.status() >= 400) bad.add('LINK ' + r.status() + ' ' + u);
  }
  console.log(JSON.stringify({ checked: urls.size, outsideBase: [...urls].filter((u) => !u.startsWith(base)), bad: [...bad], errors }, null, 1));
  await b.close();
})();
