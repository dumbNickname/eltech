// Generator for direction d-50hz ("50 Hz"). Builds every SVG from one geometry source,
// then src/build.cjs writes board.html and hero.html.
// Run: node gen.cjs
const fs = require('fs');
const path = require('path');
const D = __dirname;

const C = {
  ink: '#0C0D0E', white: '#FFFFFF', paper: '#F3F4F4', signal: '#FF4B1F',
  graphite: '#26292C', grey: '#8B9096', line: '#D9DBDD', mono: '#111111',
};

const f = (n) => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? '0' : String(r); };
const polyD = (pts) => 'M' + pts.map((p) => f(p[0]) + ' ' + f(p[1])).join('L');

// ---------- plain sine (section edges, icons) ----------
function sineY(x, o) { return o.cy - o.A * Math.sin((2 * Math.PI * (x - o.x0)) / o.lambda + (o.phase || 0)); }
function sinePts(o, N = 200) {
  const pts = [];
  for (let i = 0; i <= N; i++) { const x = o.xa + ((o.xb - o.xa) * i) / N; pts.push([x, sineY(x, o)]); }
  return pts;
}

// ---------- the middle arm ----------
// One period of a sine between x0 and x1 under a half-sine window, so it leaves the stem
// flat on the axis and lands flat on the axis: one 50 Hz cycle as a clean burst.
// y(x) = cy − A · sin(πu) · sin(2πu),  u = (x − x0) / (x1 − x0)
function tukey(u, t) {
  if (t <= 0) return 1;
  if (u < t / 2) return 0.5 * (1 - Math.cos((2 * Math.PI * u) / t));
  if (u > 1 - t / 2) return 0.5 * (1 - Math.cos((2 * Math.PI * (1 - u)) / t));
  return 1;
}
function armY(x, a) {
  if (x <= a.x0 || x >= a.x1) return a.cy;
  const u = (x - a.x0) / (a.x1 - a.x0);
  const kind = a.kind || 'win';
  if (kind === 'hump') return a.cy - a.A * (1 - Math.cos(2 * Math.PI * u)) / 2;
  const w = kind === 'pure' ? 1 : kind === 'tukey' ? tukey(u, a.t) : Math.sin(Math.PI * u);
  return a.cy - a.A * w * Math.sin(2 * Math.PI * (a.n || 1) * u);
}
// Constant-width ribbon around any centre line y(x); vertical cuts at xa and xb.
function ribbonFn(yf, xa, xb, h, N = 240) {
  const top = [], bot = [], e = 1e-3;
  for (let i = 0; i <= N; i++) {
    const x = xa + ((xb - xa) * i) / N, y = yf(x);
    const dy = (yf(x + e) - yf(x - e)) / (2 * e), l = Math.hypot(1, dy);
    top.push([x + (dy / l) * h, y - h / l]);
    bot.push([x - (dy / l) * h, y + h / l]);
  }
  let poly = top.concat(bot.reverse());
  poly = clipX(clipX(poly, xa, +1), xb, -1);
  return 'M' + poly.map((p) => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z';
}
function clipX(poly, c, dir) {
  const inside = (p) => (dir > 0 ? p[0] >= c - 1e-9 : p[0] <= c + 1e-9);
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length];
    const pi = inside(p), qi = inside(q);
    if (pi) out.push(p);
    if (pi !== qi) { const t = (c - p[0]) / (q[0] - p[0]); out.push([c, p[1] + t * (q[1] - p[1])]); }
  }
  return out;
}
// legacy helper used by build for section edges
function ribbon(o) { return ribbonFn((x) => sineY(x, o), o.xa, o.xb, o.h, o.N || 200); }

// ---------- the E ----------
// Grid: cap 100, stroke 16, width 104. One corner system for every letter:
// outer corners square, inner turns rounded r 6. Junctions and terminals square.
const S = 16, CAP = 100, EW = 104, R = 0, r = 6;
// Middle arm: a straight stub leaves the stem (16 → 26), then one windowed period 26 → 104
// that lands flat on the axis exactly at the bar tips (100 % of the arm length).
// The wave is drawn 18 thick (bars 16): orange is optically lighter, so it gets +2 to match.
const ARM = { x0: 26, x1: EW, end: EW, cy: 50, A: 14.5, n: 1, kind: 'win', sw: 18 };
// Simplified E for 16 – 31 px (nav, footer, favicon): one half-period hump at full weight.
const HUMP = { x0: 28, x1: 96, end: EW, cy: 60, A: 24, kind: 'hump', sw: 16 };
function eFrame(ox = 0, oy = 0, s = S, w = EW, h = CAP, Ro = R, ri = r) {
  const X = (v) => ox + v, Y = (v) => oy + v;
  const inner = ri > 0
    ? `H${X(s + ri)}A${ri} ${ri} 0 0 0 ${X(s)} ${Y(s + ri)}V${Y(h - s - ri)}A${ri} ${ri} 0 0 0 ${X(s + ri)} ${Y(h - s)}`
    : `H${X(s)}V${Y(h - s)}`;
  return `M${X(0)} ${Y(0)}H${X(w)}V${Y(s)}${inner}H${X(w)}V${Y(h)}H${X(0)}Z`;
}
function eArm(ox = 0, oy = 0, a = ARM, s = S) {
  const A = { ...a, x0: a.x0 + ox, x1: a.x1 + ox, cy: a.cy + oy };
  // starts inside the stem (hidden under it) so the join is solid
  return ribbonFn((x) => armY(x, A), ox + s / 2, ox + a.end, (a.sw || s) / 2);
}
function eParts(ox = 0, oy = 0, a = ARM) { return { frame: eFrame(ox, oy), wave: eArm(ox, oy, a) }; }
function hs(a) { return (a.sw || S) / 2; }

// minimum radius of curvature of the arm centre line (must stay > half stroke)
function minRadius(a) {
  let m = Infinity, e = 0.01;
  for (let x = a.x0 + 0.05; x < a.x1; x += 0.05) {
    const y0 = armY(x - e, a), y1 = armY(x, a), y2 = armY(x + e, a);
    const d1 = (y2 - y0) / (2 * e), d2 = (y2 - 2 * y1 + y0) / (e * e);
    if (Math.abs(d2) > 1e-9) m = Math.min(m, Math.pow(1 + d1 * d1, 1.5) / Math.abs(d2));
  }
  return m;
}

// ---------- the rest of the wordmark (same stroke and radii) ----------
const ASC = -5; // lowercase ascenders overshoot cap height by 5 %
const RI = r;
const TAIL = { from: 56, to: 96, A: 6 };
function eTail(u) { // centre line of the e's bottom stroke, local x
  if (u <= TAIL.from) return 92;
  const k = Math.min(1, (u - TAIL.from) / (TAIL.to - TAIL.from));
  return 92 - TAIL.A * (1 - Math.cos(Math.PI * k)) / 2;
}
const G = {
  l: { w: 32, d: (x) => `M${x} ${ASC}H${x + 16}V${84 - RI}A${RI} ${RI} 0 0 0 ${x + 16 + RI} 84H${x + 32}V100H${x}Z` },
  T: { w: 88, d: (x) => `M${x} 0H${x + 88}V16H${x + 52}V100H${x + 36}V16H${x}Z` },
  // e: counter 20 (more than a stroke), crossbar 14, aperture 14, bottom stroke ends in a flat sine tail
  e: { w: 88, d: (x) => `M${x} 20H${x + 88}V70H${x + 16}V${84 - RI}A${RI} ${RI} 0 0 0 ${x + 16 + RI} 84H${x + 56}V100H${x}Z` +
    `M${x + 16 + RI} 36A${RI} ${RI} 0 0 0 ${x + 16} ${36 + RI}V${56 - RI}A${RI} ${RI} 0 0 0 ${x + 16 + RI} 56H${x + 72 - RI}A${RI} ${RI} 0 0 0 ${x + 72} ${56 - RI}V${36 + RI}A${RI} ${RI} 0 0 0 ${x + 72 - RI} 36Z` +
    ribbonFn((t) => eTail(t - x), x + 48, x + 96, 8, 80) },
  c: { w: 80, d: (x) => `M${x} 20H${x + 80}V36H${x + 16 + RI}A${RI} ${RI} 0 0 0 ${x + 16} ${36 + RI}V${84 - RI}A${RI} ${RI} 0 0 0 ${x + 16 + RI} 84H${x + 80}V100H${x}Z` },
  h: { w: 80, d: (x) => `M${x} ${ASC}H${x + 16}V20H${x + 80}V100H${x + 64}V${36 + RI}A${RI} ${RI} 0 0 0 ${x + 64 - RI} 36H${x + 16}V100H${x}Z` },
};
const GAP = { E: 16, l: -6, T: 6, e: 18, c: 12 }; // l foot tucks under the T bar
function wordmark(arm = ARM) {
  const out = { e: eParts(0, 0, arm) };
  let x = EW + GAP.E;
  const rest = [];
  for (const ch of ['l', 'T', 'e', 'c', 'h']) { rest.push(G[ch].d(x)); x += G[ch].w + (GAP[ch] || 0); }
  out.rest = rest.join('');
  out.width = x;
  return out;
}
const WM = wordmark();
const WMS = wordmark(HUMP);
const WM_TOP = ASC, WM_H = CAP - ASC;

function svgWrap(vb, body) { return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${body}</svg>`; }
// one-colour versions put frame + arm in ONE path: identical outline to the colour version
function lockup(ink, accent, small) {
  const W = small ? WMS : WM;
  const vb = `0 ${WM_TOP} ${W.width} ${WM_H}`;
  if (ink === accent) return svgWrap(vb, `<path fill="${ink}" d="${W.e.wave}${W.e.frame}${W.rest}"/>`);
  return svgWrap(vb, `<path fill="${accent}" d="${W.e.wave}"/><path fill="${ink}" d="${W.e.frame}${W.rest}"/>`);
}
function symbol(ink, accent, bg) {
  const s = 128, ox = (s - EW) / 2, oy = (s - CAP) / 2;
  const e = eParts(ox, oy);
  const tile = bg ? `<rect width="${s}" height="${s}" fill="${bg}"/>` : '';
  if (ink === accent) return svgWrap(`0 0 ${s} ${s}`, `${tile}<path fill="${ink}" d="${e.wave}${e.frame}"/>`);
  return svgWrap(`0 0 ${s} ${s}`, `${tile}<path fill="${accent}" d="${e.wave}"/><path fill="${ink}" d="${e.frame}"/>`);
}

// ---------- small masters, same build, pixel-snapped ----------
// 32 grid (32 – 48 px): bars 6, square outer corners, inner r 2, stub 6 → 9, one period 9 → 32,
// wave 7 thick and running to the bar tips.
const SM32 = { s: 6, w: 32, h: 32, Ro: 0, ri: 2, arm: { x0: 9, x1: 32, end: 32, cy: 16, A: 5.6, n: 1, sw: 7 } };
function smallE(m, ink, accent, dark) {
  const frame = eFrame(0, 0, m.s, m.w, m.h, m.Ro, m.ri);
  const wave = ribbonFn((x) => armY(x, m.arm), m.s / 2, m.arm.end, (m.arm.sw || m.s) / 2, 120);
  const style = dark ? `<style>.k{fill:${ink}}@media (prefers-color-scheme:dark){.k{fill:${dark}}}</style>` : '';
  return svgWrap(`0 0 ${m.w} ${m.h}`, `${style}<path fill="${accent}" d="${wave}"/><path class="k" fill="${ink}" d="${frame}"/>`);
}
// 16 grid (16 – 24 px): always on a #0C0D0E rounded tile, white E (bars 3 px, x 2 – 14, y 1 – 15),
// orange half-period hump 3 px thick: straight rows 8 – 11, crest rows 5 – 8, 1 px air to each bar.
const FAV = { cy: 9.5, x0: 6, x1: 13, end: 14, A: 3, kind: 'hump' };
function favicon() {
  const wave = ribbonFn((x) => armY(x, FAV), 3.5, FAV.end, 1.5, 80);
  return svgWrap('0 0 16 16', `<rect width="16" height="16" rx="3" fill="${C.ink}"/><path fill="${C.white}" d="M2 1H14V4H5V12H14V15H2Z"/><path fill="${C.signal}" d="${wave}"/>`);
}

const files = {
  'logo.svg': lockup(C.ink, C.signal),
  'logo-dark.svg': lockup(C.white, C.signal),
  'logo-mono.svg': lockup(C.mono, C.mono),
  'symbol.svg': symbol(C.ink, C.signal),
  'symbol-small.svg': smallE(SM32, C.ink, C.signal, C.white),
  'favicon.svg': favicon(),
  'logo-small.svg': lockup(C.ink, C.signal, true),
  'logo-small-dark.svg': lockup(C.white, C.signal, true),
};
for (const [n, s] of Object.entries(files)) fs.writeFileSync(path.join(D, n), s + '\n');

module.exports = { C, f, ribbon, ribbonFn, armY, tukey, sinePts, polyD, eParts, eFrame, eArm, ARM, WM, WM_TOP, WM_H, CAP, EW, S, lockup, symbol, smallE, SM32, favicon, HUMP, WMS, sineY, minRadius, hs };

if (require.main === module) {
  console.log('arm min radius', minRadius(ARM).toFixed(2), '(half stroke', hs(ARM), ') hump', minRadius(HUMP).toFixed(2), 'sm32', minRadius(SM32.arm).toFixed(2));
  require('./src/build.cjs')(module.exports);
  console.log('ok, wordmark width', WM.width);
}
