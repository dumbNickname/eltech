# ElTech website: maintenance guide

Everything needed to keep the site running and to change it safely. Short rules for coding agents are in `/AGENTS.md`; this file has the background and the procedures.

## 1. Where things live

| What | Where |
| --- | --- |
| Source | GitHub `dumbNickname/eltech`, branch `master`, remote `origin` |
| Hosting | GitHub Pages, source "GitHub Actions" (`.github/workflows/deploy.yml`) |
| Live now | `https://dumbnickname.github.io/eltech/` (sub-path, `noindex`) |
| Final domain | `https://eltech-rosochacki.pl` (`solid-site/public/CNAME`, `site.json` → `url`) |
| Business facts | `solid-site/src/data/site.json` (single source of truth) |
| Owner questions | `questions_owner.md` (Polish, send to Krzysztof) |
| Brand | `docs/brand/d-50hz/NOTES.md`, ideas taken from rejected designs in `docs/brand/IDEAS.md`, gift logo source in `input/ElTech blok-1.jpg` |
| Design loop | `cook/BRIEF.md` (bar), `cook/ROUNDS.md` (ledger); screenshots in `cook/stills/` are not committed |
| Helper scripts | `tools/` (screenshots, static server, deploy checker), see section 6 |

There is no beta site any more (dropped 27.11.2026). Every push to `master` deploys.

## 2. Deploying

1. Make the change, then `pnpm typecheck` and `pnpm build` in `solid-site/`.
2. Check the result locally (section 6): screenshots for visual changes, `tools/check-site.cjs` for links and assets.
3. Commit on `master` and `git push`. Actions builds and deploys in about 40 s.
4. Check the run: there is no `gh` CLI on the dev VM, so use `curl -s 'https://api.github.com/repos/dumbNickname/eltech/actions/runs?per_page=1'` and look at `status` / `conclusion`, or open the Actions tab.
5. Crawl the live site: `node tools/check-site.cjs https://dumbnickname.github.io/eltech/` (or the domain).

### Base path (sub-path) switch

The site works at the domain root and under any sub-path. One build variable controls it:

- `BASE_PATH=/eltech pnpm build` builds for `https://host/eltech/`. Empty or unset builds for the root.
- In CI the workflow does not hard-code it: `actions/configure-pages` reports the path Pages serves the site under (`steps.pages.outputs.base_path`), which is `/eltech` on github.io and empty once the custom domain is active. A future beta repo would get its own sub-path the same way.
- What follows the base path: Vite `base`, `<base href>` in `Document.tsx`, the router `base`, every `NavLink`, the 404 fetch in the prerender crawler and the CSS inliner. Images and other assets use **relative** paths (`images/realizacje/x-960.jpg`) and resolve against `<base href>`.
- Any build with a non-empty base path renders `<meta name="robots" content="noindex, nofollow">`, so a sub-path copy never competes with the real domain. Canonical URLs, sitemap, OG and JSON-LD always use `site.json` → `url`.
- Pitfall from the first deploy: building without the base path for a sub-path host makes every link and image 404 (`/instalacje-elektryczne/` instead of `/eltech/instalacje-elektryczne/`). The crawler check in step 5 catches that.

### Switching to the final domain

1. DNS at the registrar for `eltech-rosochacki.pl`: four `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (optionally the `AAAA` ones), and `www` as `CNAME` to `dumbnickname.github.io`.
2. GitHub → repo Settings → Pages → Custom domain `eltech-rosochacki.pl`, wait for the DNS check, then tick "Enforce HTTPS".
3. Re-run the workflow (or push), so the site is rebuilt for the root and loses `noindex`.
4. Crawl `https://eltech-rosochacki.pl/` with `tools/check-site.cjs`, then add the site to Google Search Console and submit `sitemap.xml`.

## 3. Build pipeline (`pnpm build`)

1. `scripts/check-internal-links.mjs`: fails on plain `<a href="/…">` in source; internal links must use `NavLink`.
2. `scripts/generate-logo.mjs`: writes the logo SVGs and `src/data/logo.json`. Outputs are committed.
3. `scripts/generate-seo.mjs`: `sitemap.xml` (with image entries for `/realizacje`), `robots.txt`, `llms.txt`. Fails if the route files and its `PAGES` list differ.
4. `vite build` + `prerender-crawler`: every route to `dist/client/<slug>/index.html` plus `404.html`. Fails on links to unknown pages or pages answering ≥ 400.
5. `scripts/polish-html.mjs`: Polish typesetting on the HTML (nbsp after one-letter words, between numbers and units, after `ul.`/`tel.`). Rules and unit list in `polish-text.mjs` (includes `V, kV, Hz, A, mA, kW, kWh, W, MΩ, Ω, ms, mm², …`). Add new units there, not in copy. Hydration keeps the nbsp (verified).
6. `scripts/inline-css.mjs`: inlines the CSS into each page.

Not part of the build (run by hand when the source changes):

- `photos/process.py`: originals in `photos/originals/` (not in git) → `public/images/realizacje/<slug>-480/-960/-1600.{jpg,avif}` and `src/data/photo-sizes.json`. Needs Pillow. It also blurs listed boxes (the van's number plate). New photo: add it to `PHOTOS` in the script, run it, add the entry to `src/data/photos.json`.
- `scripts/generate-icons.cjs`: rasterises `favicon-32.png`, `apple-touch-icon.png`, `symbol-tile.png` and the OG image from the SVGs. Needs Playwright: `PLAYWRIGHT=/path/to/node_modules/playwright node scripts/generate-icons.cjs`, then convert the OG PNG to JPEG (`images/og-eltech.jpg`).

## 4. Content tasks

- **Facts** (phone, hours, NIP, address, year): edit `site.json` only; pages, footer, JSON-LD and the mailto read from it.
- **Missing facts:** `<span class="todo">[do uzupełnienia: …]</span>` (yellow on purpose) plus a question in `questions_owner.md`. Never inside a button or CTA. Search for `do uzupełnienia` before calling the site finished.
- **No invented promises:** no arrival times, "free quote", "I work alone", licence types or years in the trade unless the owner confirmed them.
- **Reviews:** `reviews.json`, real Google reviews only (first name + initial). Empty array hides the section and `aggregateRating`.
- **Services:** `services.json` (`elektryka`, `teletechnika`), process steps in `src/data/steps.ts` (4 steps each: jacket, L, N, PE).
- **New page:** `src/routes/<slug>.tsx` with `SeoHead` (title, description, path, breadcrumbs), add the URL to `PAGES` in `generate-seo.mjs`, and to `navigation.json` if it belongs in the menu or footer.
- **Voice:** Polish, first person singular, plain tradesman language. Typeset normally; nbsp is automatic.
- **Photos:** blur number plates and faces before publishing. Portrait photos take two rows in the gallery; `Gallery.tsx` makes the last wide photo span both columns when the 2-column layout would leave a hole, and `/realizacje` keeps an `ORDER` list arranged so the 3-column grid ends flat.

## 5. Things learned the hard way

**Solid 2 / JSX**
- `classList` does not exist; `class` takes a string, an array or an object: `class={[styles.a, { [styles.b]: cond }]}`.
- ARIA booleans must be strings: `aria-pressed={on ? "true" : "false"}`. Attributes are HTML names (`colspan`, not `colSpan`; no `focusable`).
- `For` children receive the item as a value (not an accessor); the index is an accessor `i()`.
- JSX attribute strings do not process escapes: `title="a\u00a0b"` renders a literal backslash. Use `title={"a\u00a0b"}`.
- Do not add `src/entry-*.tsx`; the Solid Vite plugin generates the entries from `App.tsx` + `Document.tsx`. `file-routes.d.ts` is generated and committed.
- Every page is its own prerendered document; `client-setup.ts` turns internal clicks into full page loads and keeps `#hash` links on the current page (with `<base href>` they would otherwise go to the homepage).

**CSS**
- `class="container prose"` breaks alignment: `.prose` max-width overrides the container. Nest `<div class="container"><div class="prose">`.
- On `section-paper` (grey) sections cards must be white or they disappear; shared rules for this are in `page.module.css`.
- Body text colour inside `page.stack` is `--muted` (dark sections `--muted-dark`); the `.lead` stays darker. Keep one body colour.
- Orange `#FF4B1F` on white is about 3.2 : 1: only for big shapes, buttons and the wave, never small text. Text on orange is always black.

**Motion and performance**
- The H1 must stay the LCP element. HeroScope is server-rendered in its final pose; `scope-motion.ts` loads after `load` + idle and only plays the intro and the 0.5 Hz breathing (the pointer "pluck" was dropped on 27.11.2026; new motion ideas are open). `motion.ts` only hides `[data-reveal]` elements that start below the fold, and only when JS runs and reduced motion is off, so the page is complete without JS.
- three.js (`hero3d.ts`, about 560 KB) only loads on the dev server with `?v=3d` (`import.meta.env.DEV`); it is tree-shaken out of production builds.

**Screenshots and checks (Playwright)**
- On the dev VM `sans-serif` / `system-ui` resolve to Liberation Mono. `tools/stills.cjs` injects Liberation Sans so screenshots look like a real sans. Real visitors get Segoe UI / SF / Roboto.
- Full-page screenshots miss lazy images and scroll reveals unless the page is scrolled slowly first and images are decoded (`img.decode()`). Blank tiles or faded steps in stills are usually this, not a bug; confirm in a probe before "fixing".
- `page.evaluate(fn, arg)` takes one argument; pass a string or an object.

**Dev VM (small: 4 CPU, ~7.7 GB)**
- Run builds, typecheck and Playwright through `~/.config/opencode/skills/memory-watchdog/guard.sh run -m MB -t SEC -n NAME -- cmd`, one at a time. Logs in `~/.cache/agent-guard/NAME.log`. Build: `guard.sh run -m 2500 -t 300 -n eltech-build -- env NODE_OPTIONS=--max-old-space-size=1536 pnpm build`.
- No `gh`, no numpy/potrace system-wide. Pillow lives in `~/own/simaxmeble/scraper/.venv/bin/python`; for anything else make a throwaway venv in `/tmp/opencode/`.
- Playwright is not a project dependency: point `PLAYWRIGHT` at an installed copy, e.g. `~/.npm/_npx/e41f203b7505f1fb/node_modules/playwright`.

## 6. Helper scripts (`tools/`)

```bash
# Serve a build like GitHub Pages (dir/index.html, 404.html fallback), optionally under a prefix
node tools/serve.cjs solid-site/dist/client 4174 /eltech

# Crawl all pages: failed requests, broken links/assets, links escaping the base path, JS errors
PLAYWRIGHT=… node tools/check-site.cjs http://localhost:4174/eltech/

# Desktop (1440) + mobile (390) screenshots of every page, top and full, plus a JSON report
# (status, H1 count, horizontal overflow, loose one-letter words, console errors)
PLAYWRIGHT=… node tools/stills.cjs http://localhost:4174/eltech/ cook/stills/r02 [home,kontakt,…]
```

## 7. Design loop

Visual work follows the cook loop: build, take stills, ask at least two fresh critics with no prior context (art director / product designer, scores 0–10 for design, clarity, copy, motion, mobile, issues per page, top 5), fix, and log each round in `cook/ROUNDS.md`. The bar (`cook/BRIEF.md`): design 8.5, clarity 9, copy 8.5, motion 8, mobile 8.5. Round 1 scored design 6.5, clarity 7.5, copy 7.5–8, mobile 6.5–7.

Style bans: no eyebrow labels, no monospace uppercase, no 01/02/03 counters, no em dashes, no glow or particles, no long thin decorative lines.

## 8. Current state and open work (27.11.2026)

Live: the full site with most round-1 fixes, still with the sine-E logo.

In progress, not pushed:
1. **Gift logo becomes the main logo** (owner's choice). The mark (bolt in a socket frame) and the ElTech wordmark (orange "EL", black "Tech") go in the header, favicon and app icon; the tagline "INSTALACJE ELEKTRYCZNE I TELETECHNICZNE" only in larger lockups (footer, OG image); the name/phone line is print only. The source is a low-res JPEG with artefacts and has to be redrawn as SVG (on dark backgrounds the black parts turn white). The site orange moves to his (about `#F85800`, sample exactly from the redrawn file). The 50 Hz system (wave section edges, cable timeline, scope) stays as the supporting look; the hero scope will show the sine instead of the E. Then update `generate-logo.mjs`, `Logo.tsx`, icons, OG, the brand notes and this file.
2. **"Jak wygląda zlecenie" cable** (`ProcessCable`): redesign after the old B design: a white jacket with a cut end showing the three cores and their copper, cores packed tight, smooth bends up to each step, copper tips, PE drawn as green with a yellow stripe along its length (no seams between steps). TSX rewritten, CSS still to do.

Remaining round-1 items: switchboard demo (empty top rail, add SPD; label overflow; mobile T button), Rozdzielnice duplicate switchboard photos, Pomiary "Uprawnienia" placeholder and left column, O firmie hero box width and "Na co możesz liczyć" layout, Kontakt mobile email wrap and area chips, 404 flatline across the width and footer spacing, Teletechnika photos (none yet), "Co wpływa na cenę" block on Instalacje elektryczne, a unique block per service page. After that: round 2 stills and critics, a no-JS and reduced-motion check, an independent code review, and the owner's answers to `questions_owner.md`.
