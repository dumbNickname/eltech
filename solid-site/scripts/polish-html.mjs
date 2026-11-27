#!/usr/bin/env node
/**
 * Post-build: Polish typesetting in every prerendered page. A non-breaking
 * space binds one-letter words and units to the next word ("w domu",
 * "230 V"), see polish-text.mjs. Only text between tags is touched, never
 * <script>, <style>, attributes or URLs, so the copy in the source stays plain.
 * Hydration keeps the server's text nodes, so the spaces survive in the browser.
 *
 * Run after `vite build`: node scripts/polish-html.mjs
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { polishText } from "./polish-text.mjs";

const outputDir = resolve(fileURLToPath(new URL("..", import.meta.url)), "dist", "client");

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) return entry === "assets" || entry === "images" ? [] : htmlFiles(full);
    return entry.endsWith(".html") ? [full] : [];
  });
}

let pages = 0;
for (const file of htmlFiles(outputDir)) {
  const html = readFileSync(file, "utf8");
  // Split into raw-text elements (left as they are) and everything else.
  const parts = html.split(/(<(script|style|title)\b[^>]*>[\s\S]*?<\/\2>)/i);
  let out = "";
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (i % 3 === 2) continue; // the captured tag name
    if (i % 3 === 1) {
      out += part.startsWith("<title") ? part.replace(/>([^<]*)</, (_, t) => ">" + polishText(t) + "<") : part;
      continue;
    }
    out += part.replace(/>([^<]+)</g, (m, text) => (/\p{L}/u.test(text) ? ">" + polishText(text) + "<" : m));
  }
  if (out !== html) {
    writeFileSync(file, out);
    pages++;
  }
}
console.log(`polish-html: ${pages} pages`);
