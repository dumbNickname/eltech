// One-off: rasterises the favicons, the schema logo tile and the OG image from
// the SVGs in public/. Needs Playwright (not a project dependency):
//   PLAYWRIGHT=/path/to/node_modules/playwright node scripts/generate-icons.cjs
// The OG PNG is converted to JPEG afterwards (see AGENTS.md).
const { chromium } = require(process.env.PLAYWRIGHT || "playwright");
const fs = require("fs");
const path = require("path");

const pub = path.resolve(__dirname, "../public");
const svg = (f) => fs.readFileSync(path.join(pub, f), "utf8");

const tile = (file, size) => ({
  out: file,
  w: size,
  h: size,
  html: `<style>html,body{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${svg("symbol-tile.svg")}`,
});

const JOBS = [
  { out: "favicon-32.png", w: 32, h: 32, html: `<style>html,body{margin:0;background:transparent}svg{display:block;width:32px;height:32px}</style>${svg("favicon.svg")}` },
  tile("apple-touch-icon.png", 180),
  tile("symbol-tile.png", 512),
  {
    out: "images/og-eltech.png",
    w: 1200,
    h: 630,
    html: `<style>
      html,body{margin:0}
      body{width:1200px;height:630px;background:#0C0D0E;color:#fff;font-family:"Liberation Sans",Arial,sans-serif;box-sizing:border-box;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between}
      .logo svg{height:132px;width:auto;display:block;margin:-12px 0 0 -6px}
      h1{margin:0;font-size:92px;line-height:1.02;letter-spacing:-0.035em;font-weight:700}
      h1 span{color:#FD5D02;display:block}
      p{margin:0;font-size:34px;color:#c9cdd1;display:flex;justify-content:space-between}
      p b{color:#fff}
      .bar{position:absolute;left:0;right:0;bottom:0;height:14px;background:#FD5D02}
    </style>
    <div class="logo">${svg("logo-full-dark.svg")}</div>
    <h1><span>230 V, 50 Hz.</span>Reszta to moja robota.</h1>
    <p><span>Elektryk i teletechnik, Wrocław</span><b>601 374 742</b></p>
    <div class="bar"></div>`,
  },
];

(async () => {
  const browser = await chromium.launch();
  for (const job of JOBS) {
    const page = await browser.newPage({ viewport: { width: job.w, height: job.h } });
    await page.setContent(job.html);
    await page.screenshot({ path: path.join(pub, job.out), omitBackground: job.out.startsWith("favicon") });
    await page.close();
    console.log("icons:", job.out);
  }
  await browser.close();
})();
