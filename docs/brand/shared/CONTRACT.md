# Builder contract: one ElTech brand direction

You build ONE brand direction for "ElTech", a small electrician company in the Wrocław area (Poland).
Owner: cool, tattooed guy (wolves and forest on his arms), 2 old dogs, techno / electronic and pop remixes playing at work.
Work: small homes (domy jednorodzinne) and service for small developers. He pulls cables, wires up distribution boards (rozdzielnice), does the final fit-out of sockets, switches, lights ("biały montaż"), and fixes faults.
Audience: private home owners AND small developers, equally. The brand must feel trustworthy and competent, never cheap or childish.
The name is always written **ElTech** (capital E, capital T).

## Write only inside your folder

`/home/jovyan/own/eltech/design/directions/<your-id>/`. Do not touch other folders, except reading `design/shared/` and `design/fonts/`.

## Files to deliver

| File | What |
|---|---|
| `logo.svg` | Primary lockup (symbol + wordmark "ElTech"), colour, for light backgrounds. Tight viewBox. |
| `logo-dark.svg` | Same lockup for dark backgrounds. |
| `logo-mono.svg` | One colour (#111 only), works when inverted. |
| `symbol.svg` | Symbol / monogram alone, square viewBox. |
| `favicon.svg` | Symbol simplified for 16 to 32 px, square viewBox, must read at 16 px. |
| `board.html` | Brand board, 1600 px wide, any height (about 2000 to 2600 px): logo hero, the idea in 2 or 3 Polish sentences, construction / grid of the symbol, palette with hex + role, type specimen (with Polish diacritics: ąćęłńóśźż), logo on mockups built in HTML/CSS/SVG (van side, work T-shirt or hoodie, business card, a sticker on a distribution board door, Instagram avatar), do and don't, and a storyboard of the three.js animation (4 to 6 frames as static SVG). |
| `hero.html` | Homepage mock in Polish, 1440 px wide: header (logo, nav: Usługi, Realizacje, Dla deweloperów, O mnie, Kontakt, phone button), hero with H1 + lead + 2 CTAs + where the three.js logo animation would sit (show a static frame of it, optionally a light CSS/SVG animation preview), then 2 or 3 more sections (services, "dla domów / dla deweloperów" split, how a job goes, contact strip). Must be responsive: also rendered at 390 px wide (mobile), so use real CSS media queries. |
| `animation.md` | Three.js plan: what the scene is, how the SVG becomes geometry (SVGLoader + ExtrudeGeometry, TubeGeometry along a path, lines, instanced meshes...), the motion beats with timings, interaction (pointer, scroll), fallback (static SVG, prefers-reduced-motion), rough performance budget. Short and concrete. |
| `NOTES.md` | Direction name, one-line pitch, why it fits him, risks, the facts you used as placeholders. |

## Logo craft rules

- Pure SVG paths and shapes. **No `<text>` in any logo file.** Draw on an integer grid, round coordinates, consistent stroke widths and radii.
- For the wordmark you may start from real glyph outlines and then customise them (the custom part is what makes it a logo):
  `node /home/jovyan/own/eltech/design/shared/text2path.cjs <fontsource-slug> <weight> "ElTech" 200 <tracking>`
  prints JSON with path data per glyph (baseline y=0). Any Google/Fontsource OFL font slug works (e.g. archivo, inter, space-grotesk, unbounded, bricolage-grotesque, big-shoulders-display, familjen-grotesk, syne, sora, manrope, outfit, red-hat-display, schibsted-grotesk, instrument-sans, onest, golos-text, rubik, barlow, barlow-condensed, saira, chakra-petch, oxanium, exo-2). Weights 100 to 900 where the font has them. Or draw letters fully by hand from rects and arcs.
- The symbol must be an idea, not decoration. No clip-art lightning bolt as the main idea. Must survive one colour and 16 px.
- The logo should be animatable in three.js later: clean closed shapes for extrusion or one clean centre-line path for tubes.

## Board and page fonts

Link `../../shared/fonts.css` (Inter, Archivo, Space Grotesk, Unbounded, Bricolage Grotesque, Big Shoulders Display, Familjen Grotesk, Syne are available; all variable weight). You may add another OFL font by downloading a woff2 into your own folder (`https://cdn.jsdelivr.net/fontsource/fonts/<slug>:vf@latest/latin-wght-normal.woff2` and `latin-ext-wght-normal.woff2` for Polish). Name the font(s) in NOTES.md. Never rely on system fonts (this machine has none useful).

## Banned (Cook slop list)

Eyebrow labels (small uppercase kicker text above headings), monospace uppercase text, random serif fonts, purple, beige, 01 / 02 / 03 counters, glowing orbs, shockwave rings, decorative particles, long thin decorative lines, em dashes (—). Polish en dash (–) in copy is fine. No stock photos and no external images (everything drawn in SVG/CSS; photo slots may be shown as clearly-marked placeholders "zdjęcie z realizacji").

## Copy

All visible copy in Polish, natural and short, written like a real tradesman talks to a client (not marketing fluff). Unknown facts go in as placeholders `[do uzupełnienia]`: phone, e-mail, NIP, years of experience, SEP licences, measurements (pomiary), smart home, PV, EV chargers, number of jobs. Do not invent numbers or certificates.

## Check your work

Render: `node /home/jovyan/own/eltech/design/shared/render.cjs <round> <your-id>` (round given in your task). Outputs land in `/home/jovyan/own/eltech/cook/stills/<round>/<your-id>-{board,hero,hero-full,mobile,logos}.png`. Look at every PNG (read the image), especially the logo sheet at 16 px and mono, fix what looks weak, re-render. Do at least 2 look-and-fix passes. Make sure nothing overflows at 390 px.

## Return

A short summary: concept, palette, fonts, what you are proud of, what is still weak, paths to the PNGs.

## Round 2 rules (from the r01 critics, apply to every direction)

1. The lowercase "l" must be unmistakably lowercase next to the capital E: ascender clearly above cap height (about +10 to 15%) and/or a foot/tail. Check "ElTech" reads correctly at 24 px tall and in the nav.
2. Make a separate small master (`favicon.svg`, and a `symbol-small.svg` if useful) drawn for 16 to 48 px: pixel-snapped on a 16 or 32 grid, thick strokes, same build and colours as the main symbol (not a different drawing). Show the size ladder on the board.
3. No dev captions on the page ("animacja three.js", "kadr końcowy"...). The hero shows a finished still of the animation's final frame as if it were the real thing.
4. Placeholders stay small and quiet, never set as big display credentials. Add one honest trust block near the hero: a photo slot for him at work (clearly a placeholder "zdjęcie: [imię] przy rozdzielnicy") + name placeholder + short facts line (SEP, area, years as [do uzupełnienia]).
5. Polish typesetting: non-breaking space after single-letter words (w, z, i, a, o, u) and between number and unit (230&nbsp;V).
6. Real icons (phone handset etc.), never empty rectangles.
7. Each direction gets its own H1; avoid "Od rozdzielnicy po ostatnie gniazdko" unless it is yours (C owns it).
8. Logo sheet: the r01 "inverted" cell looked invisible because of a harness bug; it is fixed now, just re-render.
