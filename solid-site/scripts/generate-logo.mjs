#!/usr/bin/env node
/**
 * Builds every logo SVG from one geometry source (ported from
 * docs/brand/d-50hz/gen.cjs, with the 2026-11 fixes: no swash on the e, no foot
 * on the l, and an ink stub on the E's middle arm so the E never reads as "C~").
 *
 * Writes public/logo.svg, logo-dark.svg, symbol.svg, favicon.svg and
 * src/data/logo.json (paths for the inline <Logo> and <WaveE> components).
 * Runs as part of `pnpm build`; the outputs are committed.
 */

import { writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const C = { ink: "#0C0D0E", white: "#FFFFFF", signal: "#FF4B1F" };

const f = (n) => {
  const r = Math.round(n * 100) / 100;
  return Object.is(r, -0) ? "0" : String(r);
};

// ---------- the middle arm ----------
// One sine period between x0 and x1 under a half-sine window, so it leaves the
// stub flat on the axis and lands flat on the axis at the bar tips:
// y(x) = cy − A · sin(πu) · sin(2πu),  u = (x − x0) / (x1 − x0)
export function armY(x, a) {
  if (x <= a.x0 || x >= a.x1) return a.cy;
  const u = (x - a.x0) / (a.x1 - a.x0);
  if (a.kind === "hump") return a.cy - (a.A * (1 - Math.cos(2 * Math.PI * u))) / 2;
  return a.cy - a.A * Math.sin(Math.PI * u) * Math.sin(2 * Math.PI * u);
}

function clipX(poly, c, dir) {
  const inside = (p) => (dir > 0 ? p[0] >= c - 1e-9 : p[0] <= c + 1e-9);
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i];
    const q = poly[(i + 1) % poly.length];
    const pi = inside(p);
    const qi = inside(q);
    if (pi) out.push(p);
    if (pi !== qi) {
      const t = (c - p[0]) / (q[0] - p[0]);
      out.push([c, p[1] + t * (q[1] - p[1])]);
    }
  }
  return out;
}

// Constant-width ribbon around a centre line y(x), with vertical cuts at xa and xb.
function ribbon(yf, xa, xb, h, N = 240) {
  const top = [];
  const bot = [];
  const e = 1e-3;
  for (let i = 0; i <= N; i++) {
    const x = xa + ((xb - xa) * i) / N;
    const y = yf(x);
    const dy = (yf(x + e) - yf(x - e)) / (2 * e);
    const l = Math.hypot(1, dy);
    top.push([x + (dy / l) * h, y - h / l]);
    bot.push([x - (dy / l) * h, y + h / l]);
  }
  const poly = clipX(clipX(top.concat(bot.reverse()), xa, +1), xb, -1);
  return "M" + poly.map((p) => f(p[0]) + " " + f(p[1])).join("L") + "Z";
}

// ---------- the E ----------
// Grid: cap 100, bars 16, width 104. Outer corners square, inner turns r 6.
// The middle arm starts as a straight ink stub (16 → STUB) that reads as the
// E's own middle bar, then one windowed period in signal orange to the tips.
const S = 16;
const CAP = 100;
const EW = 104;
const r = 6;
const STUB = 36;
export const ARM = { x0: STUB, x1: EW, cy: 50, A: 13, sw: 18 };
const HUMP = { x0: 34, x1: 98, cy: 56, A: 18, kind: "hump", sw: 16 };

function eFrame(ox = 0, oy = 0) {
  const X = (v) => f(ox + v);
  const Y = (v) => f(oy + v);
  return (
    `M${X(0)} ${Y(0)}H${X(EW)}V${Y(S)}H${X(S + r)}A${r} ${r} 0 0 0 ${X(S)} ${Y(S + r)}` +
    `V${Y(CAP - S - r)}A${r} ${r} 0 0 0 ${X(S + r)} ${Y(CAP - S)}H${X(EW)}V${Y(CAP)}H${X(0)}Z`
  );
}

// The ink stub: a plain bar from inside the stem to where the wave starts.
function eStub(ox = 0, oy = 0, a = ARM) {
  const h = (a.sw || S) / 2;
  return `M${f(ox + S / 2)} ${f(oy + a.cy - h)}H${f(ox + a.x0 + 0.5)}V${f(oy + a.cy + h)}H${f(ox + S / 2)}Z`;
}

function eWave(ox = 0, oy = 0, a = ARM) {
  const A = { ...a, x0: a.x0 + ox, x1: a.x1 + ox, cy: a.cy + oy };
  return ribbon((x) => armY(x, A), ox + a.x0, ox + EW, (a.sw || S) / 2);
}

// ---------- the rest of the wordmark (same stroke and radii) ----------
const ASC = -5; // ascenders overshoot cap height by 5 %
const RI = r;
const G = {
  l: { w: 16, d: (x) => `M${x} ${ASC}H${x + 16}V100H${x}Z` },
  T: { w: 88, d: (x) => `M${x} 0H${x + 88}V16H${x + 52}V100H${x + 36}V16H${x}Z` },
  e: {
    w: 88,
    d: (x) =>
      `M${x} 20H${x + 88}V70H${x + 16}V${84 - RI}A${RI} ${RI} 0 0 0 ${x + 16 + RI} 84H${x + 84}V100H${x}Z` +
      `M${x + 16 + RI} 36A${RI} ${RI} 0 0 0 ${x + 16} ${36 + RI}V${56 - RI}A${RI} ${RI} 0 0 0 ${x + 16 + RI} 56` +
      `H${x + 72 - RI}A${RI} ${RI} 0 0 0 ${x + 72} ${56 - RI}V${36 + RI}A${RI} ${RI} 0 0 0 ${x + 72 - RI} 36Z`,
  },
  c: {
    w: 80,
    d: (x) =>
      `M${x} 20H${x + 80}V36H${x + 16 + RI}A${RI} ${RI} 0 0 0 ${x + 16} ${36 + RI}V${84 - RI}` +
      `A${RI} ${RI} 0 0 0 ${x + 16 + RI} 84H${x + 80}V100H${x}Z`,
  },
  h: {
    w: 80,
    d: (x) =>
      `M${x} ${ASC}H${x + 16}V20H${x + 80}V100H${x + 64}V${36 + RI}A${RI} ${RI} 0 0 0 ${x + 64 - RI} 36H${x + 16}V100H${x}Z`,
  },
};
const GAP = { E: 18, l: 14, T: 10, e: 16, c: 12 };

function wordmark(arm) {
  let x = EW + GAP.E;
  const rest = [];
  for (const ch of ["l", "T", "e", "c", "h"]) {
    rest.push(G[ch].d(x));
    x += G[ch].w + (GAP[ch] || 0);
  }
  return { frame: eFrame() + eStub(0, 0, arm), wave: eWave(0, 0, arm), rest: rest.join(""), width: x };
}

const WM = wordmark(ARM);
const WMS = wordmark(HUMP);
const VB = (w) => `0 ${ASC} ${w} ${CAP - ASC}`;
const svg = (vb, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${body}</svg>\n`;

function lockup(ink, W = WM) {
  return svg(VB(W.width), `<path fill="${C.signal}" d="${W.wave}"/><path fill="${ink}" d="${W.frame}${W.rest}"/>`);
}

function symbol(ink, bg) {
  const s = 128;
  const ox = (s - EW) / 2;
  const oy = (s - CAP) / 2;
  const tile = bg ? `<rect width="${s}" height="${s}" fill="${bg}"/>` : "";
  return svg(
    `0 0 ${s} ${s}`,
    `${tile}<path fill="${C.signal}" d="${eWave(ox, oy)}"/><path fill="${ink}" d="${eFrame(ox, oy)}${eStub(ox, oy)}"/>`,
  );
}

// 16 grid favicon: dark rounded tile, white E with 3 px bars and an orange hump.
function favicon() {
  const FAV = { cy: 9.5, x0: 6, x1: 14, A: 2.5, kind: "hump" };
  const wave = ribbon((x) => armY(x, FAV), 6, 14, 1.5, 80);
  return svg(
    "0 0 16 16",
    `<rect width="16" height="16" rx="3" fill="${C.ink}"/><path fill="${C.white}" d="M2 1H14V4H5V8H6.2V11H5V12H14V15H2Z"/><path fill="${C.signal}" d="${wave}"/>`,
  );
}

const pub = (name) => resolve(root, "public", name);
writeFileSync(pub("logo.svg"), lockup(C.ink));
writeFileSync(pub("logo-dark.svg"), lockup(C.white));
writeFileSync(pub("symbol.svg"), symbol(C.ink));
writeFileSync(pub("symbol-tile.svg"), symbol(C.white, C.ink));
writeFileSync(pub("favicon.svg"), favicon());

// The hero animates the wave from the formula, so it gets the arm parameters too.
const data = {
  viewBox: VB(WM.width),
  width: WM.width,
  wave: WM.wave,
  ink: WM.frame + WM.rest,
  small: { viewBox: VB(WMS.width), wave: WMS.wave, ink: WMS.frame + WMS.rest },
  e: { frame: eFrame(), stub: eStub(), wave: eWave(), arm: ARM, width: EW, cap: CAP, bar: S },
};
writeFileSync(resolve(root, "src/data/logo.json"), JSON.stringify(data) + "\n");
console.log(`✓ logo (wordmark width ${WM.width})`);
