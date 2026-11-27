#!/usr/bin/env node
/**
 * Builds every logo SVG from the owner's logo (a gift, input/ElTech blok-1.jpg),
 * redrawn as vector parts in scripts/logo/eltech-parts.json.
 *
 * Parts: frame (the two brackets of the socket), bolt, el ("EL"), tech ("Tech"),
 * tagline, dashes (either side of the tagline), swooshTop, swooshBottom (ink
 * fading into orange).
 *
 * Writes to public/:
 *   logo.svg, logo-dark.svg            mark + wordmark (header size; no tagline)
 *   logo-full.svg, logo-full-dark.svg  the complete lockup with tagline and swooshes
 *   symbol.svg                         the mark alone
 *   symbol-tile.svg, favicon.svg       the mark on a dark tile (schema logo, favicon)
 * and src/data/logo.json (paths for the inline <Logo>).
 * Runs as part of `pnpm build`; the outputs are committed.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const P = JSON.parse(readFileSync(resolve(root, "scripts/logo/eltech-parts.json"), "utf8"));

// The logo's own colours: orange sampled from the original, charcoal ink.
const C = { ink: "#1D2224", white: "#FFFFFF", signal: "#FD5D02", tile: "#0C0D0E" };

// Bounding boxes in part coordinates (2 units of padding).
const VB = {
  lockup: "9 51 1180 316",
  full: "9 11 1180 396",
  mark: "9 51 290 316",
};
// The bottom swoosh fades from ink to orange between these x positions (measured).
const FADE = { x1: 420, x2: 590 };

const svg = (vb, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${body}</svg>\n`;
const path = (fill, d) => `<path fill="${fill}" d="${d}"/>`;

const lockup = (ink) => svg(VB.lockup, path(ink, P.frame + P.tech) + path(C.signal, P.bolt + P.el));

const full = (ink, id) =>
  svg(
    VB.full,
    `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${FADE.x1}" y1="0" x2="${FADE.x2}" y2="0">` +
      `<stop offset="0" stop-color="${ink}"/><stop offset="1" stop-color="${C.signal}"/></linearGradient></defs>` +
      path(ink, P.frame + P.tech + P.tagline) +
      path(C.signal, P.bolt + P.el + P.dashes + P.swooshTop) +
      path(`url(#${id})`, P.swooshBottom),
  );

// The mark centred on a square dark tile, frame in white.
const tile = (rx) => {
  const [x, y, w, h] = VB.mark.split(" ").map(Number);
  const side = Math.max(w, h) * 1.18;
  const ox = x - (side - w) / 2;
  const oy = y - (side - h) / 2;
  return svg(
    `${ox} ${oy} ${side} ${side}`,
    `<rect x="${ox}" y="${oy}" width="${side}" height="${side}" rx="${side * rx}" fill="${C.tile}"/>` +
      path(C.white, P.frame) +
      path(C.signal, P.bolt),
  );
};

const pub = (f) => resolve(root, "public", f);
writeFileSync(pub("logo.svg"), lockup(C.ink));
writeFileSync(pub("logo-dark.svg"), lockup(C.white));
writeFileSync(pub("logo-full.svg"), full(C.ink, "eltech-fade"));
writeFileSync(pub("logo-full-dark.svg"), full(C.white, "eltech-fade-dark"));
writeFileSync(pub("symbol.svg"), svg(VB.mark, path(C.ink, P.frame) + path(C.signal, P.bolt)));
writeFileSync(pub("symbol-tile.svg"), tile(0));
writeFileSync(pub("favicon.svg"), tile(0.18));

const data = {
  viewBox: VB.lockup,
  ink: P.frame + P.tech,
  signal: P.bolt + P.el,
  color: C.signal,
};
writeFileSync(resolve(root, "src/data/logo.json"), JSON.stringify(data) + "\n");
console.log("generate-logo: 7 SVGs + src/data/logo.json");
