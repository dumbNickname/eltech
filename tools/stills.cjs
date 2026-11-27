const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const fs = require('fs');
const [base, outDir, only] = process.argv.slice(2);
const PAGES = ['', 'dla-domu', 'dla-deweloperow', 'instalacje-elektryczne', 'teletechnika', 'pomiary-elektryczne', 'rozdzielnice', 'realizacje', 'o-firmie', 'kontakt', 'polityka-prywatnosci', 'nie-ma-takiej'];
(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch();
  const report = [];
  for (const [vw, vh, tag] of [[1440, 900, 'd'], [390, 844, 'm']]) {
    const ctx = await b.newContext({ viewport: { width: vw, height: vh }, deviceScaleFactor: 1, reducedMotion: 'no-preference' });
    // This VM maps sans-serif/system-ui to Liberation Mono; stand in a real sans for the stills.
    await ctx.addInitScript(() => document.addEventListener('DOMContentLoaded', () => {
      const s = document.createElement('style');
      s.textContent = ':root{--font-body:"Liberation Sans",Arial;--font-head:"Liberation Sans",Arial}';
      document.head.append(s);
    }));
    const p = await ctx.newPage();
    const errs = [];
    p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    p.on('pageerror', (e) => errs.push(String(e)));
    for (const pg of PAGES) {
      if (only && !only.split(',').includes(pg || 'home')) continue;
      errs.length = 0;
      const res = await p.goto(base + pg + (pg ? '/' : ''), { waitUntil: 'load' });
      await p.waitForTimeout(1800);
      // scroll through to trigger reveals
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 140)); } await Promise.all([...document.images].map(i => i.decode().catch(() => {}))); scrollTo(0, 0); });
      await p.waitForTimeout(1200);
      const info = await p.evaluate(() => {
        const t = document.body.innerText;
        const lone = (t.match(/(^|\s)[wziouaWZIOUA] (?=\S)/g) || []).length;
        const over = document.documentElement.scrollWidth > innerWidth ? ['scrollWidth ' + document.documentElement.scrollWidth] : [];
        return { lone, nbsp: (t.match(/\u00a0/g) || []).length, over, h1: document.querySelectorAll('h1').length };
      });
      const name = `${tag}-${pg || 'home'}`;
      await p.screenshot({ path: `${outDir}/${name}-top.png` });
      await p.screenshot({ path: `${outDir}/${name}-full.png`, fullPage: true });
      report.push({ name, status: res.status(), ...info, errs: [...errs] });
    }
    await ctx.close();
  }
  await b.close();
  console.log(JSON.stringify(report, null, 1));
})();
