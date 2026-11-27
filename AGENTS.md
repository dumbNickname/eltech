# AGENTS.md: ElTech website

Website of **ElTech Krzysztof Rosochacki**, an electrician and low-voltage installer (instalacje elektryczne i teletechniczne) in Wrocław, Poland.

- Production: `https://eltech-rosochacki.pl` (repo `dumbNickname/eltech`)
- Hosting: GitHub Pages via GitHub Actions, every push to `master` deploys to production (remote `origin`). There is no beta site; check changes locally (`pnpm build && pnpm preview`) before pushing.
- All page copy is **Polish (pl-PL)**, first person singular ("ja, Krzysztof").

## Layout

```
.github/workflows/deploy.yml   build + deploy to GitHub Pages on push to master
docs/brand/                    brand rules (d-50hz/NOTES.md), animation plan, harvested ideas (IDEAS.md), logo sources
cook/                          design loop brief and ledger (ROUNDS.md); stills are gitignored
photos/process.py              job photos: originals (gitignored) → public/images/realizacje/* + src/data/photo-sizes.json
questions_owner.md             open questions for the owner, in Polish
solid-site/                    the site
```

## Tech stack (same setup as m-tynki)

- pnpm workspace (root `pnpm-workspace.yaml`), Node ≥ 22.
- Solid 2 (`solid-js`, `@solidjs/web`) on plain Vite 8. `@solidjs/vite-plugin` in start mode generates the entries from `src/App.tsx` + `src/Document.tsx` (do not add `src/entry-*.tsx`).
- Routing: `@solidjs/router` 2 via `filesystem-routing` (`src/routes/`, writes the committed `file-routes.d.ts`).
- SSG: `prerender-crawler` in `vite.config.ts` → `dist/client/`. Every non-dynamic route file is prerendered, plus `404.html`. The crawler fails the build on links to unknown pages or on any page answering ≥ 400.
- Styling: CSS Modules next to components, `src/styles/global.css` (variables, reset, buttons, sections) and `src/styles/page.module.css` (shared subpage blocks).
- Fonts: system stacks only, no web fonts. No theme toggle (the site is dark hero / light body by design).
- Data: JSON in `src/data/` (`site.json`, `navigation.json`, `services.json`, `photos.json`, `reviews.json`, `logo.json`), process steps in `src/data/steps.ts`.

## Commands

```bash
cd solid-site
pnpm dev          # vite dev server
pnpm build        # check-internal-links → generate-logo → generate-seo → vite build → polish-html → inline-css
pnpm typecheck    # tsc --noEmit
pnpm preview
```

No lint or test suite. On the shared VM, run builds through `~/.config/opencode/skills/memory-watchdog/guard.sh run`.

## Rules

- **Internal links use `NavLink`** (`src/components/NavLink.tsx`), never `<a href="/…">`. `check-internal-links.mjs` fails the build otherwise. NavLink adds the base path and the trailing slash.
- **Assets use relative paths** (`images/realizacje/x-800.jpg`), resolved against `<base href>` so they also work in a test build under a sub-path (`BASE_PATH=/x pnpm build`, such builds are `noindex`).
- **New page:** add `src/routes/<slug>.tsx` with `SeoHead` (title, description, path, breadcrumbs), and add the URL to `PAGES` in `scripts/generate-seo.mjs` (the script fails if route files and `PAGES` drift). Add it to `navigation.json` if it belongs in the menu or footer.
- **Polish typesetting:** non-breaking spaces after one-letter words, between numbers and units (`230 V`, `30 mA`) and after `ul.`/`tel.` are added after the build by `scripts/polish-html.mjs` (rules in `polish-text.mjs`). Write normal spaces in source.
- **Copy:** no invented facts or promises (arrival times, free quotes, "I work alone", licence types, years in the trade). Missing facts go in `<span class="todo">[do uzupełnienia: …]</span>` and into `questions_owner.md`, never into a button or CTA.
- **Reviews:** `reviews.json` holds real Google reviews only (first name + initial). The section and `aggregateRating` render only when it is non-empty.
- **Brand:** see `docs/brand/d-50hz/NOTES.md`. Palette `#0C0D0E`, `#FFFFFF`, `#F3F4F4`, `#8B9096`, `#26292C`, orange `#FF4B1F`. Text on orange is always black; orange is never small text on white. Cable colours: brown `#7A4A2A`, blue `#1F5FA8`, PE green `#2f9a4c` / yellow `#f2c230`. Breakers take inspiration from Hager devices but never use the name or logo.
- **Style bans:** no eyebrow labels, no monospace uppercase, no 01/02/03 counters, no em dashes, no glows or particles, no long thin decorative lines.
- **Motion:** the hero E (`HeroScope`) is server-rendered in its logo pose; `scope-motion.ts` loads after load/idle. Respect `prefers-reduced-motion`. The H1 must stay the LCP element.
- **three.js** (`src/utils/hero3d.ts`) loads only on the dev server with `?v=3d`, never on production.
- **Images:** `photos/process.py` writes `-480/-960/-1600` JPEG + AVIF and `photo-sizes.json`; `Photo.tsx` builds `<picture>` from it. Number plates and faces must be blurred before publishing.
- **Icons/OG:** `scripts/generate-icons.cjs` (one-off, needs Playwright) rasterises `favicon-32.png`, `apple-touch-icon.png`, `symbol-tile.png` and `images/og-eltech.png` (convert to JPEG).

## Business facts (source of truth: `src/data/site.json`)

ElTech Krzysztof Rosochacki, ul. Sarbinowska 17/17, 54-320 Wrocław. NIP 8871569285, REGON 891467156, CEIDG since 15.10.2021, PKD 43.21.Z. Tel. +48 601 374 742, eltechrosochacki@gmail.com. Hours Mon–Fri 7:30–18:00, Sat 8:00–18:00. Rzetelna Firma member since 12.02.2025.
