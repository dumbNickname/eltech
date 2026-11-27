// Converts text in an OFL font (static weight) into SVG path data, so logos never depend on fonts.
// Usage: node design/shared/text2path.cjs <fontsource-slug> <weight> "<text>" [size=200] [tracking=0]
// Example: node design/shared/text2path.cjs archivo 800 "ElTech" 200 -4
// Prints JSON: { d, bbox:{x1,y1,x2,y2}, glyphs:[{char,d,x,advance}] }  (baseline at y=0, y grows down)
// Glyph outlines are a STARTING POINT: edit / redraw parts by hand for a custom wordmark.
const fs = require('fs');
const path = require('path');
const T = '/tmp/opencode/tools/node_modules/';
const opentype = require(T + 'opentype.js');
const wawoff2 = require(T + 'wawoff2');

(async () => {
  const [slug, weight = '700', text = 'ElTech', size = '200', tracking = '0', subset = 'latin'] = process.argv.slice(2);
  if (!slug) { console.error('usage: text2path.cjs <slug> <weight> "<text>" [size] [tracking] [latin|latin-ext]'); process.exit(1); }
  const cacheDir = '/tmp/opencode/tools/cache';
  fs.mkdirSync(cacheDir, { recursive: true });
  const ttf = path.join(cacheDir, `${slug}-${subset}-${weight}.ttf`);
  if (!fs.existsSync(ttf)) {
    const res = await fetch(`https://cdn.jsdelivr.net/fontsource/fonts/${slug}@latest/${subset}-${weight}-normal.woff2`);
    if (!res.ok) { console.error('download failed', res.status); process.exit(1); }
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(ttf, Buffer.from(await wawoff2.decompress(buf)));
  }
  const b = fs.readFileSync(ttf); const font = opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
  const s = Number(size), tr = Number(tracking);
  let x = 0; const glyphs = []; const parts = [];
  const gs = [...text].map((c) => font.charToGlyph(c));
  gs.forEach((g, i) => {
    const p = g.getPath(x, 0, s);
    const d = p.toPathData(2);
    glyphs.push({ char: text[i], d, x: +x.toFixed(2), advance: +(g.advanceWidth * s / font.unitsPerEm).toFixed(2) });
    parts.push(d);
    let adv = g.advanceWidth * s / font.unitsPerEm + tr;
    if (i < gs.length - 1) adv += font.getKerningValue(g, gs[i + 1]) * s / font.unitsPerEm;
    x += adv;
  });
  const full = new opentype.Path();
  glyphs.forEach((g, i) => full.extend(gs[i].getPath(g.x, 0, s)));
  const bb = full.getBoundingBox();
  console.log(JSON.stringify({ d: parts.join(' '), bbox: { x1: +bb.x1.toFixed(2), y1: +bb.y1.toFixed(2), x2: +bb.x2.toFixed(2), y2: +bb.y2.toFixed(2) }, glyphs }, null, 1));
})();
