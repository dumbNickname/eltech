# AGENTS.md: ElTech website

Website of **ElTech Krzysztof Rosochacki**, an electrician and low-voltage installer (instalacje elektryczne i teletechniczne) in Wrocław, Poland. Background, procedures and lessons learned: `docs/MAINTENANCE.md`.

- Repo `dumbNickname/eltech` (public), branch `master`, remote `origin`. **Every push to `master` deploys** via GitHub Actions to GitHub Pages. There is no beta: build and check locally before pushing.
- Live now at `https://dumbnickname.github.io/eltech/` (sub-path, `noindex`); final domain `https://eltech-rosochacki.pl` once DNS and the Pages custom domain are set.
- All page copy is **Polish (pl-PL)**, first person singular ("ja, Krzysztof"). Docs and code comments are English.
- Only `solid-site/dist/client` is published. `docs/`, `tools/`, `cook/`, `input/`, `photos/` and `questions_owner.md` never go on the site; never copy them into `solid-site/public/`.

## Layout

```
.github/workflows/deploy.yml   build + deploy on push to master; base path from actions/configure-pages
docs/MAINTENANCE.md            maintenance guide: deploy, domain switch, pipeline, content tasks, gotchas, open work
docs/brand/                    brand rules (d-50hz/NOTES.md), animation plan, ideas from rejected designs (IDEAS.md), logo sources
input/                         owner-supplied files (ElTech blok-1.jpg: gift logo, the new main logo, being redrawn)
cook/                          design loop brief and ledger (ROUNDS.md); cook/stills/ is gitignored
photos/process.py              originals (photos/originals/, gitignored) → public/images/realizacje/* + src/data/photo-sizes.json
tools/                         serve.cjs (Pages-like static server), check-site.cjs (crawler), stills.cjs (screenshots)
questions_owner.md             open questions for the owner, in Polish
solid-site/                    the site
```

## Tech stack (same setup as m-tynki)

- pnpm workspace (root `pnpm-workspace.yaml`), Node ≥ 22; CI uses pnpm 9 / Node 22 with `--frozen-lockfile`.
- Solid 2 (`solid-js`, `@solidjs/web`) on plain Vite 8. `@solidjs/vite-plugin` in start mode generates the entries from `src/App.tsx` + `src/Document.tsx` (do not add `src/entry-*.tsx`).
- Routing: `@solidjs/router` 2 via `filesystem-routing` (`src/routes/`, writes the committed `file-routes.d.ts`). Pages are separate prerendered documents; `src/client-setup.ts` makes internal clicks full page loads and keeps `#hash` links on the current page.
- SSG: `prerender-crawler` in `vite.config.ts` → `dist/client/`. Every non-dynamic route is prerendered, plus `404.html`. The crawler fails the build on links to unknown pages or on any page answering ≥ 400.
- Styling: CSS Modules next to components, `src/styles/global.css` (variables, reset, buttons, sections, `.prose`, `.todo`) and `src/styles/page.module.css` (shared subpage blocks: twoCol, stack, checklist, stats, table, links).
- Fonts: system stacks only, no web fonts. No theme toggle (dark hero, light body by design).
- Data: JSON in `src/data/` (`site.json`, `navigation.json`, `services.json`, `photos.json`, `photo-sizes.json`, `reviews.json`, `logo.json`), process steps in `src/data/steps.ts`.

## Commands

```bash
cd solid-site
pnpm dev                    # vite dev server (?v=3d shows the three.js hero experiment)
pnpm typecheck              # tsc --noEmit
pnpm build                  # check-internal-links → generate-logo → generate-seo → vite build → polish-html → inline-css
BASE_PATH=/eltech pnpm build  # build for a sub-path (noindex)
pnpm preview

node ../tools/serve.cjs dist/client 4174 /eltech                     # serve like GitHub Pages
PLAYWRIGHT=… node ../tools/check-site.cjs http://localhost:4174/eltech/  # links, assets, JS errors
PLAYWRIGHT=… node ../tools/stills.cjs http://localhost:4174/eltech/ ../cook/stills/rNN [home,kontakt]
```

No lint or test suite; typecheck + build + `check-site.cjs` are the checks. On the dev VM (4 CPU, ~7.7 GB, restarts on OOM) run every build, typecheck and Playwright job through `~/.config/opencode/skills/memory-watchdog/guard.sh run -m MB -t SEC -n NAME -- cmd`, one at a time (build: `-m 2500 -t 300 -- env NODE_OPTIONS=--max-old-space-size=1536 pnpm build`). Playwright is not a dependency: set `PLAYWRIGHT` to an installed copy (`~/.npm/_npx/e41f203b7505f1fb/node_modules/playwright`). No `gh` CLI: check Actions runs via `https://api.github.com/repos/dumbNickname/eltech/actions/runs?per_page=1`.

## Rules

- **Base path:** never hard-code `/` for internal URLs. Internal links use `NavLink` (`src/components/NavLink.tsx`), never `<a href="/…">` (`check-internal-links.mjs` fails the build); NavLink adds the base path and the trailing slash. Assets use relative paths (`images/realizacje/x-960.jpg`) that resolve against `<base href>`. `BASE_PATH` drives Vite `base`, `<base href>`, the router and the prerender crawler; in CI it comes from `actions/configure-pages`. Any sub-path build is `noindex`; canonical/OG/JSON-LD always use `site.json` → `url`.
- **New page:** add `src/routes/<slug>.tsx` with `SeoHead` (title, description, path, breadcrumbs), and add the URL to `PAGES` in `scripts/generate-seo.mjs` (the script fails if route files and `PAGES` drift). Add it to `navigation.json` if it belongs in the menu or footer.
- **Polish typesetting:** nbsp after one-letter words, between numbers and units (`230 V`, `30 mA`, `500 MΩ`) and after `ul.`/`tel.` is added after the build by `scripts/polish-html.mjs` (rules and unit list in `polish-text.mjs`). Write normal spaces in source; add new units to the list.
- **Copy:** no invented facts or promises (arrival times, free quotes, "I work alone", licence types, years in the trade). Missing facts go in `<span class="todo">[do uzupełnienia: …]</span>` and into `questions_owner.md`, never into a button or CTA.
- **Facts** come from `site.json` only; never repeat a phone number, NIP or hours as a literal in a page.
- **Reviews:** `reviews.json` holds real Google reviews only (first name + initial). The section and `aggregateRating` render only when it is non-empty.
- **Brand:** see `docs/brand/d-50hz/NOTES.md`. Palette `#0C0D0E`, `#FFFFFF`, `#F3F4F4`, `#8B9096`, `#26292C`, orange `#FF4B1F` (moving to the gift logo's orange, about `#F85800`, with the logo switch). Text on orange is always black; orange is never small text on white. Cable colours only inside cable drawings: brown `#7A4A2A`, blue `#1F5FA8`, PE green `#2f9a4c` / yellow `#f2c230`. Breakers take inspiration from Hager devices but never use the name or logo.
- **Logo (in transition):** the owner's gift logo (`input/ElTech blok-1.jpg`) becomes the main logo: mark + wordmark in the header and favicon, tagline only in large lockups (footer, OG), name/phone line print only. Until the SVG redraw lands, `generate-logo.mjs` still builds the sine-E logo. See `docs/MAINTENANCE.md` § 8.
- **Style bans:** no eyebrow labels, no monospace uppercase, no 01/02/03 counters, no em dashes, no glows or particles, no long thin decorative lines.
- **Layout:** on `section-paper` sections cards are white; one body text colour (`--muted`); nest `.prose` inside `.container` (never both classes on one element); avoid empty grid cells and orphan gallery tiles (use `ServiceList` `cta`, `Gallery` fill logic, ordered photo lists).
- **Motion:** HeroScope is server-rendered in its final pose; `scope-motion.ts` loads after load/idle. `motion.ts` reveals only below-the-fold `[data-reveal]` elements and only with JS and without reduced motion, so every page is complete without JS. The H1 must stay the LCP element.
- **three.js** (`src/utils/hero3d.ts`) loads only on the dev server with `?v=3d` (`import.meta.env.DEV`), never in a production build.
- **Images:** `photos/process.py` writes `-480/-960/-1600` JPEG + AVIF and `photo-sizes.json`; `Photo.tsx` builds `<picture>` from it. Number plates and faces must be blurred before publishing.
- **Icons/OG:** `scripts/generate-icons.cjs` (one-off, needs Playwright) rasterises `favicon-32.png`, `apple-touch-icon.png`, `symbol-tile.png` and `images/og-eltech.png` (convert to JPEG `og-eltech.jpg`).
- **Visual changes:** check them in stills (desktop + mobile) before pushing; for bigger changes follow the cook loop in `cook/` (fresh critics, log in `ROUNDS.md`).

## Gotchas (Solid 2, CSS, Playwright)

- No `classList`: `class` takes a string, array or object (`class={[styles.a, { [styles.b]: on }]}`).
- ARIA booleans are strings (`aria-pressed={on ? "true" : "false"}`); attributes use HTML names (`colspan`, not `colSpan`).
- `For` children get the item as a value; the index is an accessor `i()`.
- JSX attribute strings do not process escapes: write `title={"dla\u00a0deweloperów"}`, not `title="dla\u00a0deweloperów"`.
- Stills: the dev VM maps `sans-serif`/`system-ui` to Liberation Mono, so `tools/stills.cjs` injects Liberation Sans. Lazy images and scroll reveals need a slow scroll plus `img.decode()` before full-page screenshots; blank tiles in stills are usually capture timing, so verify before fixing.
- Playwright `page.evaluate(fn, arg)` takes one argument.

## Business facts (source of truth: `src/data/site.json`)

ElTech Krzysztof Rosochacki, ul. Sarbinowska 17/17, 54-320 Wrocław. NIP 8871569285, REGON 891467156, CEIDG since 15.10.2021, PKD 43.21.Z. Tel. +48 601 374 742, eltechrosochacki@gmail.com. Hours Mon–Fri 7:30–18:00, Sat 8:00–18:00. Rzetelna Firma member since 12.02.2025. Google Business Profile place_id `ChIJl_OWSZDrD0cRr3P4ycHiLyg`.
