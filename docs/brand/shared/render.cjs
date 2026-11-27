// Usage: node design/shared/render.cjs r01 [directionId ...]
// Renders per direction: board (1600 wide, full page), hero desktop (1440x900),
// hero mobile (390x844), and an auto logo sheet built from the SVG files.
const path = require('path');
const fs = require('fs');
const { chromium } = require('/home/jovyan/.npm/_npx/e41f203b7505f1fb/node_modules/playwright');

const root = path.resolve(__dirname, '..', '..');
const dirsRoot = path.join(root, 'design', 'directions');
const round = process.argv[2];
if (!round) { console.error('usage: render.cjs rNN [ids]'); process.exit(1); }
const only = process.argv.slice(3);
const out = path.join(root, 'cook', 'stills', round);
fs.mkdirSync(out, { recursive: true });

const url = (p) => 'file://' + p;

function logoSheet(dir) {
  const f = (n) => url(path.join(dir, n));
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  body{margin:0;font:14px/1.3 sans-serif;background:#fff}
  .row{display:flex;align-items:center;gap:40px;padding:40px}
  .light{background:#fff}.dark{background:#111}.mid{background:#7a7a7a}
  .logo{height:140px}.small{height:28px}
  .fav{display:flex;gap:24px;align-items:end}
  .inv{filter:invert(1)}
  </style></head><body>
  <div class="row light"><img class="logo" src="${f('logo.svg')}"><img class="small" src="${f('logo.svg')}"></div>
  <div class="row dark"><img class="logo" src="${f('logo-dark.svg')}"><img class="small" src="${f('logo-dark.svg')}"></div>
  <div class="row light"><img class="logo" src="${f('logo-mono.svg')}"><span style="background:#000;padding:12px;display:inline-flex"><img class="logo inv" src="${f('logo-mono.svg')}"></span></div>
  <div class="row mid"><img style="height:180px" src="${f('symbol.svg')}">
    <div class="fav">
      <img src="${f('favicon.svg')}" width="16" height="16">
      <img src="${f('favicon.svg')}" width="32" height="32">
      <img src="${f('favicon.svg')}" width="48" height="48">
      <img src="${f('favicon.svg')}" width="96" height="96">
    </div></div>
  </body></html>`;
}

(async () => {
  const browser = await chromium.launch();
  const ids = fs.readdirSync(dirsRoot).filter((d) => fs.statSync(path.join(dirsRoot, d)).isDirectory())
    .filter((d) => !only.length || only.includes(d));
  for (const id of ids) {
    const dir = path.join(dirsRoot, id);
    const shots = [
      ['board', 'board.html', { width: 1600, height: 1000 }, true],
      ['hero', 'hero.html', { width: 1440, height: 900 }, false],
      ['hero-full', 'hero.html', { width: 1440, height: 900 }, true],
      ['mobile', 'hero.html', { width: 390, height: 844 }, false],
    ];
    for (const [name, file, vp, full] of shots) {
      const p = path.join(dir, file);
      if (!fs.existsSync(p)) { console.log(`skip ${id}/${file}`); continue; }
      const page = await browser.newPage({ viewport: vp, deviceScaleFactor: name === 'mobile' ? 2 : 1 });
      await page.goto(url(p));
      await page.waitForTimeout(400);
      await page.evaluate(() => document.fonts && document.fonts.ready);
      // Freeze CSS animations at their end state for stills.
      await page.addStyleTag({ content: '*,*::before,*::after{animation-delay:-60s!important;animation-play-state:paused!important;transition:none!important}' });
      await page.waitForTimeout(150);
      await page.screenshot({ path: path.join(out, `${id}-${name}.png`), fullPage: full });
      await page.close();
    }
    if (fs.existsSync(path.join(dir, 'logo.svg'))) {
      const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
      const sheet = path.join(out, `.${id}-logos.html`);
      fs.writeFileSync(sheet, logoSheet(dir));
      await page.goto(url(sheet));
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(out, `${id}-logos.png`), fullPage: true });
      await page.close();
    }
    console.log('rendered', id);
  }
  await browser.close();
})();
