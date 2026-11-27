# ElTech brand work: handoff (state at 2026-11-16)

Read this first in a fresh session. Detailed history: `cook/ROUNDS.md` (round numbers above the "RENUMBERED" line are OLD numbers).

## Goal
Brand directions for **ElTech** (always written exactly so), a one-man electrician near Wrocław run by a friend of the user. Each direction has an SVG logo, palette, type, brand board, Polish homepage mock and a three.js animation plan. The owner picks one (or a mix) **before** any technical build. After approval: hand-finish the chosen logo and wordmark, then build the site on the `~/own/m-tynki` stack (pnpm, SolidJS + SolidStart SSG, CSS Modules, JSON data; read `~/own/m-tynki/AGENTS.md`). The user creates the git repo later.

## Fixed rules
- Page copy in Polish (nbsp after w/z/i/a/o/u, `230&nbsp;V`); chat with the user in English.
- Unknown facts are `[do uzupełnienia]` placeholders, listed in `cook/NOTES.md` (name, photo, phone, SEP licence, years in the trade, real jobs). Never put a placeholder in a CTA label ("Zadzwoń" alone).
- Owner persona: tattooed (wolves and forest), 2 old dogs, techno music (music stays out of the hero). Work: small homes and small developers; cables, distribution boards, biały montaż. Mostly works on Hager breakers: inspired by, never copied (no Hager name, logo or blue name bar).
- Logos are pure SVG paths; OFL fonts. Method: Cook loop (build → stills → 2 fresh zero-context critics using `cook/CRITIC_PROMPT.md` → fix). The bar is a mean ≥8; craft plateaued at about 6, so the remaining fixes are hand-finishing work.
- Stills can't be shown in chat: save to `cook/stills/rNN/` and give the paths.

## Current state (stills renumbered on client request; old rounds deleted, client has the zip)
`cook/stills/r01/` = latest of each direction; `r02/` = C2. Overview page: `design/index.html` (lists C, C2, G, B, A, D with fit %).

| Dir | Folder (`design/directions/`) | Stills | Idea | Status / open issues |
|---|---|---|---|---|
| C Rozdzielnica (25%) | `c-rozdzielnica` | r01 | Light Hager-like MCB (body #ECEFF0, toggle #2B3136, own blue #0B68A0, green ON window); the toggle forms the T; **breakers are the site nav** (working in hero.html: click = toggle ON + scroll, scroll-spy, mobile menu like the board cover, Test button replays power-on). H1 "Od rozdzielnicy po ostatnie gniazdko." | OFF windows still red here (C2 uses grey); "I–0" label is cryptic; "Dla deweloperów" wraps; toggles chunky. |
| C2 Rozdzielnica jest stroną | `c2-rozdzielnica-strona` | r02 (hero, hero-active, hero-off, mobile, mobile-open, mobile-off, board, logos) | The whole viewport is the open cabinet: left = 3 DIN rails, breakers = nav; right = inside of the door with "Dokumentacja rozdzielnicy" sheets as content; main switch OFF → "Brak zasilania". Mobile: tall enclosure, tap a row to open it. No-JS fallback = normal sections. | My suggested next pass: door sheet too plain/empty (make it real documentation: drawing grid, stamp, title block, fuller schematic); cabinet only ~30% wide (make it wider); breaker labels 9.5–12.5 px too small; mobile open state is close to a normal page. Not critic-scored. |
| G Wilk z przewodów (25%) | `g-wilk-przewody` | r01 | Front-view wolf, outline = twisted brown/blue/green-yellow cores, nose = Polish socket (L/N to holes, PE to pin). **Client approved the logo and proportions** (slim, 0.78 w/h). Hi-fi procedural wire-strand illustration (`src/front.cjs`, palette "A natural grey wolf": copper/tan cheeks, cream muzzle; `WOLF_PAL=base` = old grey palette). Line mark for 24–32 px headers, pixel favicon only at 16 px. H1 "Kable równo, rozdzielnica opisana, światło działa." | Illustration: hatching a bit busier than before; heavy dark brows make the stare hard (soften). Profile illustration (`wolf-wires`) not yet synced to the new style. Line mark looks cat-like above ~100 px (headers only). |
| B YDYp (20%) | `b-ydyp` | r01 | The cut end of a YDYp 3×2.5 flat cable turned into the E; core colours = palette. | Cores vanish below ~32 px; Archivo heading voice vs rounded wordmark; kerning. |
| A Przewód (15%) | `a-przewod` | r01 | One cable laid in a wall groove as the E, bare copper end. | Copper end reads as a full stop; cable E vs grotesk "lTech" mismatch (idea: run the bottom arm under the word, copper after the h). |
| D 50 Hz (10%) | `d-50hz` | r01 | The E's middle arm is one sine period; black + orange. "230 V, 50 Hz. Reszta to moja robota." | E reads "C~"; drop the e swash and l foot; hero repeats the logo instead of the person. |

The client likes some cross-direction ideas (the D sine-wave E, cable "teasers"); **mixing is possible** once a base is chosen.

## Waiting on the client / owner
1. Pick a direction (or a mix). The C vs C2 vs G decision is the main one.
2. For C: does the light Hager-style look feel right?
3. Real facts for `cook/NOTES.md`.
Then: hand-finish the chosen direction (fixes listed above and in ROUNDS.md), then the site build.

## Tools and how-to
- Render: `node design/shared/render.cjs rNN <dir-id>` from `/home/jovyan/own/eltech` (board, hero 1440, mobile 390, logo sheet). Next round number: **r03**.
- Builder contract: `design/shared/CONTRACT.md`. Critic rubric: `cook/CRITIC_PROMPT.md`.
- Playwright (CJS): `/home/jovyan/.npm/_npx/e41f203b7505f1fb/node_modules/playwright`. opentype.js, wawoff2: `/tmp/opencode/tools/node_modules`. No `zip` binary: use `python3 -m zipfile -c out.zip dir/`.
- Old builder sessions (may be gone in a new context): C/C2 `ses_e1be4e054ffeqxkRZ2zyWjlSaK`, G `ses_e1bbe649fffeRYVW3CiWYcO9R6`, A `ses_e1be52b3effeSzZVfpr69vbQdc`, B `ses_e1be50371ffe5i2Pmicezl8Erp`, D `ses_e1be4bcbaffe5ryDZQu8vOJqfK`. If they're gone, start new builders with CONTRACT.md + the direction's NOTES.md + this file.
