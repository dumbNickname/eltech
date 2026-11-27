#!/usr/bin/env node
/**
 * Writes public/sitemap.xml, public/robots.txt and public/llms.txt.
 * Runs as part of `pnpm build`. When a page is added, add it to PAGES below.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => JSON.parse(readFileSync(resolve(root, rel), "utf8"));
const site = read("src/data/site.json");
const photos = read("src/data/photos.json");

// The description quotes the phone number; fail if it drifts from site.phone.
const quoted = site.description.match(/\d{3} \d{3} \d{3}/)?.[0];
if (quoted && quoted !== site.phoneDisplay) {
  throw new Error(`site.json description quotes "${quoted}" but phoneDisplay is "${site.phoneDisplay}".`);
}

// Mirror of src/utils/url.ts withTrailingSlash().
const slash = (path) => (path === "/" || path.endsWith("/") ? path : path + "/");
const url = (path) => `${site.url}${slash(path)}`;

const PAGES = [
  { loc: "/", name: "Strona główna", priority: "1.0", note: "elektryk i teletechnik, Wrocław i okolice" },
  { loc: "/instalacje-elektryczne", name: "Instalacje elektryczne", priority: "0.9", note: "nowe instalacje, wymiana starych, oświetlenie, AGD, maty grzewcze" },
  { loc: "/teletechnika", name: "Teletechnika", priority: "0.9", note: "alarmy, monitoring CCTV, domofony i wideodomofony, sieci LAN, smart home" },
  { loc: "/dla-domu", name: "Dla domu i mieszkania", priority: "0.9", note: "dla właścicieli domów i mieszkań" },
  { loc: "/dla-deweloperow", name: "Dla deweloperów", priority: "0.9", note: "dla deweloperów i generalnych wykonawców" },
  { loc: "/rozdzielnice", name: "Rozdzielnice", priority: "0.8", note: "wymiana korków, nowe rozdzielnice z różnicówkami" },
  { loc: "/pomiary-elektryczne", name: "Pomiary elektryczne", priority: "0.8", note: "pomiary instalacji z protokołem" },
  { loc: "/realizacje", name: "Realizacje", priority: "0.7", note: "zdjęcia z budów" },
  { loc: "/o-firmie", name: "O firmie", priority: "0.6", note: `${site.owner.name}, firma od ${site.foundingYear} r.` },
  { loc: "/kontakt", name: "Kontakt", priority: "0.8", note: `tel. ${site.phone}` },
  { loc: "/polityka-prywatnosci", name: "Polityka prywatności", priority: "0.2" },
];

// Every route file must be in the sitemap, and nothing else.
{
  const routes = readdirSync(resolve(root, "src/routes"))
    .filter((f) => f.endsWith(".tsx") && !f.includes("["))
    .map((f) => (f === "index.tsx" ? "/" : "/" + f.replace(/\.tsx$/, "")));
  const listed = PAGES.map((p) => p.loc);
  const missing = routes.filter((r) => !listed.includes(r));
  const extra = listed.filter((r) => !routes.includes(r));
  if (missing.length || extra.length) {
    throw new Error(`generate-seo PAGES out of sync. Missing: ${missing.join(", ") || "none"}. No route: ${extra.join(", ") || "none"}.`);
  }
}

const TODAY = new Date().toISOString().slice(0, 10);
const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

const imagesFor = (loc) =>
  loc === "/realizacje"
    ? photos
        .map(
          (p) =>
            `    <image:image>\n      <image:loc>${site.url}/images/realizacje/${p.slug}-1600.jpg</image:loc>\n      <image:title>${escape(p.title)}</image:title>\n    </image:image>`,
        )
        .join("\n") + "\n"
    : "";

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${PAGES.map((p) => `  <url>\n    <loc>${url(p.loc)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <priority>${p.priority}</priority>\n${imagesFor(p.loc)}  </url>`).join("\n")}
</urlset>
`;
writeFileSync(resolve(root, "public/sitemap.xml"), sitemap);

// Search and AI crawlers are welcome: the site is the business card.
const robots = `User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`;
writeFileSync(resolve(root, "public/robots.txt"), robots);

// https://llmstxt.org/
const llms = `# ${site.name}

> ${site.description}

${site.legalName}: instalacje elektryczne i teletechniczne we Wrocławiu i okolicy (${site.areaServed.slice(2).join(", ")}). Domy jednorodzinne, mieszkania i inwestycje deweloperskie.

- Właściciel: ${site.owner.name}
- Firma od: ${site.foundingDate} (CEIDG), NIP ${site.nip}, REGON ${site.regon}
- Adres: ${site.address.street}, ${site.address.postalCode} ${site.address.city}
- Telefon: ${site.phone}
- E-mail: ${site.email}
- Godziny: ${site.hoursShort}, niedziela nieczynne
- Rzetelna Firma: ${site.rzetelnaFirmaUrl}

## Strony

${PAGES.map((p) => `- [${p.name}](${url(p.loc)})${p.note ? `: ${p.note}` : ""}`).join("\n")}

## Profil

- [Mapy Google](${site.googlePlaceUrl})
`;
writeFileSync(resolve(root, "public/llms.txt"), llms);

console.log(`seo: sitemap (${PAGES.length} URLs), robots.txt, llms.txt`);
