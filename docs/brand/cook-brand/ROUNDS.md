# Cook ledger: ElTech brand directions

Started: 2026-11-16 11:23 UTC
Time: hard cap, about 3 rounds
Bar (critic median, 1-10): logo distinctiveness 8 | logo craft 8 | color 8 | typography 8 | audience fit and trust 8 | animation potential 8
Calibration offset: none yet
Gate: directions approved [no]
Best so far: round [n/a]

Shots (per direction): board (1600 w, full page), hero (1440x900 fold), hero-full (1440 w, full page), mobile (390x844 fold), logos (auto sheet: light, dark, mono, inverted, favicon 16/32/48/96).

## Directions and fit guesses (eyeballed, mine)

| id | name | idea | fit guess |
|---|---|---|---|
| a-przewod | Przewód | one continuous cable stroke draws the E, ends in a terminal dot; graphite + copper | 25% |
| b-ydyp | YDYp 3×2,5 | flat cable cross-section, real wire colours (brown, blue, green-yellow) as the palette | 25% |
| c-rozdzielnica | Rozdzielnica | letters as DIN-rail breaker modules, toggles ON | 20% |
| d-50hz | 50 Hz | sine wave fused with the letters, techno-poster type, black + one electric accent | 18% |
| e-wilk | Wilk | geometric blackwork wolf head with a socket face (mascot) | 12% |
| f-wilk-subtelny | Wilk, subtelnie | hidden second read: nostrils = socket holes, or profile ear = plug prong; explore sheet first | 15% |

## Decisions

- 11:23 Cook skill re-cloned from github.com/Leonxlnx/cook to /tmp/opencode/cook (method followed from SKILL.md).
- 11:25 No references exist, so the bar rests on rubric + critics; round-over-round side by sides instead of ref vs render.
- 11:30 Logos are pure paths; wordmarks may start from OFL glyph outlines (design/shared/text2path.cjs) and get customised. Avoids hand-drawn letters looking amateur and any font dependency.
- 11:30 Boards use OFL webfonts from design/fonts (this machine has no usable system fonts); the site font decision comes per direction later.
- 11:31 Five builders in parallel (one subagent per direction), I integrate and run the critics.

- r01 critics: the "inverted mono" cell on the r01 logo sheets is a harness bug (CSS invert also turned the black bg white). Fixed in render.cjs for r02; ignore that critic point.

## User feedback inbox

- (after G r06) "the logo is nice, the proportions are also nice. What about the bigger, much more detailed picture, the grey wolf? Can we also fix the face front proportion there a bit? Can we also do something there with colours?" | logo r06 accepted; G r07 = illustration only (proportions + colour studies)

- (after G r05) "cable based wolf - very interesting. just feels pretty wide (wolves are usually more skinny). can we get some more depth by using the colors of usual cables?" | open, G round 4 (r06): slimmer head, cable core colours for depth
- "I like few ideas from different designs like the sinus wave on E, like cable 'teasers' - no need to change anything, maybe we will mix ideas after all" | noted, possible mix later (D sine E, cable teasers)
- C: "what if instead of 'ogród, garaż' the breaker labels were the navigation over the web page?" | open, C r05: breaker-module navigation

- (after r02) "please look critical on the wolf designs as some are veeeeeery simple, even too simple and look a bit childish. we want a smooth design and sth clever but looking good. I understand logos needs simpler shapes but on the page we could place some high fidelity design" | open, new direction G (wolf from wires), two tiers: simple mark + hi-fi page illustration
- "the idea with socket reflection does not look as good as I expected. But some profiles look good." | open, catchlight dropped as the main idea (F r02 frozen as reference)
- "maybe we can draw the wolf from the wires. Or maybe wire wolf from profile going to the socket mounted on the wall?" | open, sent to G
- "from the subtle drafts I liked A personally the most" (F sketch A: front view, nose = socket) | open, sent to G as a strong candidate (front-view wire wolf with socket nose)
- (after r03) C: "the similarity between T and the switch is a great observation but the drawing and colors do not feel right. He mostly works on Hager circuit breakers, so maybe colours inspired by that brand. The switch could have a bit more detail. Sth feels a bit weird" | open, C round 04 (light body, dark toggle, Hager-inspired accent, more real MCB detail, 3–4 detail levels)

- 11:20 "be creative, try many things, give me few options with different probabilities" | open
- 11:20 "sth that could be later nicely animated for the page in three.js" | open
- 11:20 "the page and all will be fully in polish" | open
- 11:20 Name spelled "ElTech" | open
- "the wolf now has the socket on its forehead, maybe we can find sth smarter / more subtle? Maybe the nose (due to holes) or maybe wolf from profile not in front and then some shape next to ear. Try it out! play with it!" | round 1 | open, new builder f-wilk-subtelny (E kept for comparison)
- "or maybe the socket in some anime like way in the eye of the wolf or as reflection" | round 1 | open, sent to f-wilk-subtelny (socket as catchlight in the eye, front + profile)

---

## Round 01

Time: 11:31 to 12:40 UTC | elapsed about 1h15
Focus: first build of all directions (A–E), F started on user request (subtle wolf), extended with the "socket as anime catchlight in the eye" idea.
Stills: `cook/stills/r01/` (no compare, first round)

Scores, eyeballed: mean of 2 fresh-context critics (same model), no calibration yet

| Dir | Distinct | Craft | Color | Type | Fit | Anim |
|---|---|---|---|---|---|---|
| A przewód | 6 | 6 | 6 | 7 | 6.5 | 8 |
| B ydyp | 7 | 5.5 | 7 | 6 | 6.5 | 8 |
| C rozdzielnica | 6.5 | 6 | 7 | 6.5 | 7.5 | 8 |
| D 50hz | 6.5 | 6 | 6.5 | 6.5 | 6.5 | 8 |
| E wilk | 6.5 | 5.5 | 7 | 6.5 | 6 | 7.5 |
| F wilk subtelny | 6 | 4.5 | 7 | 6.5 | 6.5 | 7.5 |

F: both critics independently picked explore sketch K/O (solid profile, socket catchlight, amber power-on) over the developed "Wybór" (reads llama/lizard). r02 restarts the F master from K/O; board adds A and J as alternates.

Common gaps (all critics):
1. "l" next to capital "E" reads as "I" (EITech) in B, C, D, E.
2. Favicons are scaled masters that turn to mush; need a separate pixel-snapped small master in the same build.
3. Dev captions in the hero ("tu żyje animacja three.js"), placeholders set as big credentials, no person/photo slot, so trust is low.
4. Polish typography: single-letter words (w, z, i, a, o, u) left at line ends.
Per direction:
- A: E reads S/2/ε (fold-back middle arm); wordmark only the "l" is cable-like; hero panel looks like a racetrack.
- B: PE dot reads as Chrome logo; 3D cable looks like pencils/matchsticks, blur fade; E feels pasted onto stock Archivo.
- C: symbol reads U/0/USB; T twice in lockup; hero breakers are Π benches not the logo module; 9 px labels.
- D: E reads bracket + "≈" (wave full-width, chopped end); mixed corner radii; music toggle + lime read clubby.
- E: cat/robot not wolf, collar+tie, EITech. Superseded by F (user feedback), frozen as reference.

Decision: E frozen (no r02), F carries the mascot idea. Music: moves out of the hero to a small opt-in easter egg (footer / O mnie) where it fits, because critics flag trust and the user says he loves music. Lime dropped in D.
Stop check: bar no (nothing at 8 except animation) -> round 02.

## Round 02

Focus: apply r01 critic fixes + Round 2 rules (l lowercase, small masters, no dev captions, trust block, nbsp, own H1s). F restarted from sketch K/O. D got an extra owner fix (E read "C~", hero E clipped).
Stills: `cook/stills/r02/` | compare: `cook/compare/r02/<id>-hero.jpg`, `<id>-logos.jpg`

Scores, eyeballed: mean of 2 fresh-context critics

| Dir | Distinct | Craft | Color | Type | Fit | Anim | vs r01 |
|---|---|---|---|---|---|---|---|
| A przewód | 6 | 6 | 7 | 6.5 | 7 | 8 | colour +1, fit +0.5, type -0.5 |
| B ydyp | 7 | 5.5 | 7.5 | 6 | 7 | 7.5 | colour +0.5, fit +0.5, anim -0.5 |
| C rozdzielnica | 6 | 6 | 7 | 6.5 | 7.5 | 8 | distinct -0.5 |
| D 50hz | 7 | 6 | 6.5 | 6 | 6.5 | 8.5 | distinct +0.5, anim +0.5, type -0.5 |
| F wilk subtelny | 6 | 5 | 7 | 6 | 6 | 7 | craft +0.5, rest flat or -0.5 |

Plateau: ideas and animation hold at 8; craft and type stuck at 6. Shared r02 gaps:
1. Wordmarks still read as a generic rounded/square "techno" face apart from the E; terminal rules mixed; e vs c too similar (B, D); E–l / l–T spacing (A, C, D).
2. Small sizes: the small master is a different drawing from the big symbol (B pills vs dots, C 96 px tile, F crescent eye); detail turns to specks at 16 to 32 px.
3. Hero 3D still does not match the 2D mark exactly (A square middle end + torn groove; B glossy pipes at 3/4).
Per direction:
- A: copper dot reads as a full stop "E.lTech" -> dot on the bottom-arm tip.
- B: one small system (big cores ~70% of arm height, same at all sizes); 3D nearly head-on, matte, shallow depth; open e.
- C: lever reads keyhole/USB; tie bars look like crossed-out modules; add ratings B16/C20/30 mA; wordmark stock Big Shoulders.
- D: wave must run full arm length at small sizes; e/c same; Unbounded clashes with the square wordmark.
- F: still fox/llama; socket catchlight fails small. User agrees ("socket reflection not as good as expected", "too simple, childish") -> F frozen, new direction G "wilk z przewodów" (two tiers: cable-drawn mark + procedural hi-fi wire-strand illustration, wire running to a wall socket).
Stop check: bar no. Round 03 = final polish for A–D (hard cap), G first build.

## Round 03 (final polish, hard cap reached for A–D)

Stills: `cook/stills/r03/`. Owner fix before critics: C (l foot read as L, wide toggle read as a screen).

| Dir | Distinct | Craft | Color | Type | Fit | Anim | vs r02 |
|---|---|---|---|---|---|---|---|
| A przewód | 6 | 5.5 | 7 | 7 | 7 | 8 | type +0.5, craft -0.5 |
| B ydyp | 7 | 6 | 7 | 6 | 7 | 8.5 | craft +0.5, anim +1, colour -0.5 |
| C rozdzielnica | 6.5 | 6 | 7 | 7.5 | 7.5 | 8.5 | distinct +0.5, type +1, anim +0.5 |
| D 50hz | 6.5 | 6 | 6.5 | 7 | 6.5 | 8 | type +1, distinct -0.5, anim -0.5 |

Stop check: bar not met (craft plateau ~6 across 3 rounds, same critics model). Stopping per hard cap; the remaining craft issues are hand-finishing items for the chosen direction:
- A: copper end still reads as a full stop; E (round cable) vs lTech (flat-cut grotesk) mismatch; idea: run the bottom arm under lTech ending in copper after the h.
- B: cores vanish below ~32 px (need bespoke small icon with coloured arm tips); one conductor-end spec; heading voice (Archivo 800) vs rounded wordmark; kerning; open e more.
- C: symbol still reads phone/USB at small sizes (squarer body, deeper DIN clips or rail through the body); hero modules must use exact logo geometry; l–T gap.
- D: wave fills the E, reads C~ / ≈; drop the half-wave small variant; remove the e swash and l foot; hero repeats the logo instead of the person.

## Round 04 (C only, driven by client feedback)

Light Hager-inspired breaker: body #ECEFF0, anthracite toggle #2B3136, own blue #0B68A0, red/green status window. Four detail levels. Stills: `cook/stills/r04/`.

| Dir | Distinct | Craft | Color | Type | Fit | Anim | vs r03 |
|---|---|---|---|---|---|---|---|
| C rozdzielnica | 6.5 | 6 | 6.5 | 6.5 | 7.5 | 8 | fit flat, colour -0.5, type -1, anim -0.5 |

Both critics agree:
1. Symbol 1:3.3 is too slim; it becomes a grey sliver in the nav and the 16 px favicon a blob. Needs a compact glyph (~1:1.6–1:2): body + thick T toggle + green ON dot, no screws/window, for everything under 48 px; favicon = big T on blue.
2. Wordmark reads as stock Big Shoulders, same face as headings; the wordmark T does not visibly echo the toggle (needs the grip grooves / same stem); symbol taller than the word, clip below the baseline.
3. Mobile: labels rotated 90°, board below the fold; placeholder inside the header CTA.
Keep: the labelled board hero + switch-on sequence. Client reaction to r04 still open.

## G wilk z przewodów, first build (rendered as r03)

Chosen sketch I "Dwa przewody i gniazdko" (client's favourite: front view, socket nose). Hi-fi wire-strand illustration as the hero.

| Dir | Distinct | Craft | Color | Type | Fit | Anim |
|---|---|---|---|---|---|---|
| G wilk z przewodów | 6.5 | 5 | 8 | 6 | 6.5 | 8 |

Both critics: the hero illustration is the strongest asset ("ownable, on-topic, ready for three.js"), no childish read there. The line mark fails:
1. Round nose + two holes + tiny dot = pig snout; with the twin forehead lines the face reads as a fox-pig (first glance: fox / wolf-fox, pig nose). Fix: real wolf nose shape (inverted rounded triangle / wider rounded square) with a socket rim inside, holes horizontal, bigger earthing pin, ~70% size; one centre wire; wider, shorter face, broader jaw, calmer cheek points; take proportions from the illustration.
2. Wordmark is Comfortaa-like, too thin and soft, clashes with Familjen headings; El reads EI. Fix: ~1.6x weight, squarer terminals in Familjen's construction, l with a small foot.
3. Small sizes: a real 16–32 px mark (ears, outline, centre wire, socket nose, no eyes); stroke matched to the wordmark stem; close the chin gap.
Next: G round 2 (render r04).

## G round 2 (rendered as r04)

| Dir | Distinct | Craft | Color | Type | Fit | Anim | vs G r03 |
|---|---|---|---|---|---|---|---|
| G wilk z przewodów | 6 | 5.5 | 7.5 | 6.5 | 6.5 | 7.5 | type +0.5, craft +0.5, distinct/colour/anim -0.5 |

Pig snout mostly fixed at large size; still reads pig/skull at ≤64 px. First glance: fox first (narrow tall ears), wolf second. Both critics agree:
1. Logo and illustration feel like two brands: thick single outline = stock esports/outdoor icon. Draw the outline as parallel conductors (2 lines with a hairline gap, or 3 cores), carrying the illustration's "made of cable" logic.
2. Socket nose ~1.5x larger with a clear ring + two separate holes + pin notch; centre wire gets a cable-end cap/gap so it is a wire, not a forehead stripe; drop the leaf eyes or calm them; wider ears/jaw (less fox).
3. Small master: no eyes, no cheek notches, no centre line, pixel snapped.
4. Wordmark needs one ownable detail (l ending in a cable tail with copper tip).
5. Page below the hero is a generic card template: one wire running down the page as section connector, icons in the logo's stroke. Illustration eyes slightly menacing: soften glow.
Next: G round 3 (r05), final for G.

## G round 3 (rendered as r05, final for G)

| Dir | Distinct | Craft | Color | Type | Fit | Anim | vs G r04 |
|---|---|---|---|---|---|---|---|
| G wilk z przewodów | 6.5 | 5.5 | 8 | 6.5 | 6.5 | 8.5 | distinct +0.5, colour +0.5, anim +1 |

The double-conductor outline links mark and illustration better (anim 9 from one critic). Stopping G loops; hand-finishing items (both critics agree):
1. Socket nose: dark blob placed low reads as pig snout / screaming mouth. Fix: ~25% smaller, higher, at the tip of a clear triangular muzzle; drop the blob; forehead cable shorter (reads scar/zipper).
2. Pixel favicons 32–96 px read as a cat / 8-bit sprite, and the mobile header uses it. Fix: pixel version only at 16 px; a 24 px single-stroke line mark for headers; same ear angle and jaw taper as the master.
3. Copper tick on the l reads as an underscore "El_Tech". Fix: drop it or make a stroke-width bent stripped end; symbol ~1.5x cap height; tighter lockup.
Keep: wire-strand illustration (premium, no childish read), forest + copper, the "nos dostaje prąd" storyboard.

## C round 05 (client idea: breaker board = site navigation)

Stills `cook/stills/r05/c-rozdzielnica-*` (+ hero-active, board-active, mobile-menu). Working nav in hero.html (real links, aria-current, scroll-spy, Test button replays power-on, mobile menu opens like the board cover). r04 fixes: compact symbol <48 px, favicon T on blue, wordmark T = toggle with grip grooves, headings Familjen Grotesk, CTA "Zadzwoń".
My look: idea works and is very ownable. Risks: 6 red OFF windows read as faults (try grey/white OFF, green ON); "I–0" label on the main switch is cryptic; label "Dla deweloperów" wraps; toggles a bit chunky. Not critic-scored (client exploration).

## G round 5 (r07, illustration only; logo r06 approved by client)

Illustration silhouette = logo outline scaled (0.78 w/h, overlay check on explore). 5 colour studies: 0 r06 palette, A natural grey wolf in wire colours (picked: copper/tan cheeks, cream muzzle, cool grey centre), B logo cores around the head, C cable colour zones, D green + copper, E light print of A. SVG ~600 kB (was 1.9 MB). Profile illustration not synced yet.
My look: slim, believable grey wolf, warm sides give real depth. Watch: hatching is scratchier/busier than r06's smooth flow; heavy dark brows make the stare a bit hard again (r05 critic called it menacing).

---

# RENUMBERED (client request)

All older stills deleted (client has the zip). `cook/stills/r01/` is the new baseline = latest of each direction:
- A przewód (old r03), B ydyp (old r03), D 50hz (old r03), C rozdzielnica (old r05, breaker nav), G wilk z przewodów (old r07, logo from old r06).
- E, F dropped. Everything above this line refers to old round numbers.
Next new round: r02.

## New r02 in progress
- C2 "rozdzielnica jest stroną" (`design/directions/c2-rozdzielnica-strona/`): the whole page is the board; breakers control what content is shown.
- C2 rendered `cook/stills/r02/c2-rozdzielnica-strona-*` (hero, hero-active, hero-off, mobile, mobile-open, mobile-off, board, logos). Desktop: cabinet with 3 rails = nav (left), door with "Dokumentacja rozdzielnicy" sheets = content (right), main switch OFF = "Brak zasilania". Mobile: tall enclosure, one row per circuit, tap opens the row.
  My look: concept reads instantly; the door sheet is plain white with a lot of empty space (could look more like real documentation: grid, stamps, schematic); breakers big but labels tiny (9.5–12.5 px); the cabinet is only ~30% of the width, so the "page is the board" feeling is weaker than it could be; mobile open state is close to a normal page.
