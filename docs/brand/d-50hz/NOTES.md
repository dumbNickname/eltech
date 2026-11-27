# Kierunek D: „50 Hz”

## Logo now (since 27.11.2026): the owner's gift logo

The sine-E below is retired. The main logo is the one Krzysztof was given as a thank-you for his charity work (`input/ElTech blok-1.jpg`): an orange bolt through a charcoal socket frame, orange "EL" + charcoal "Tech", the tagline „INSTALACJE ELEKTRYCZNE I TELETECHNICZNE” between orange dashes, an orange swoosh on top and one fading from ink to orange below.

- Vector redraw: `solid-site/scripts/logo/eltech-parts.json` (potrace trace of the JPEG; bolt, E, L and T refitted as straight polygons). `scripts/generate-logo.mjs` builds all files from it. Change the parts there, never the generated SVGs.
- Lockups: header and favicon use the mark + wordmark only (`logo.svg`, `logo-dark.svg`, inline `<Logo>`); the tagline and swooshes appear only in large lockups (`logo-full*.svg`: footer, OG image). The name/phone line under his original is print only. Mark alone: `symbol.svg`; on a dark tile: `favicon.svg`, `symbol-tile.svg`.
- On dark backgrounds the charcoal parts turn white; orange stays.
- Colours: orange `#FD5D02` (median of the original's orange pixels; the site's `--signal`), charcoal `#1D2224`.
- The 50 Hz system stays as the supporting look: wave section edges, the cable timeline and the hero oscilloscope (a plain full-width sine since the E is gone).

## History: the sine-E (retired)

**Pitch:** The middle arm of the E is one exact period of the 50 Hz sine that he actually delivers to every socket. Techno attitude, switchboard discipline.

## Pomysł
- Symbol = the E of ElTech. A square, upright stem and two bars, and a middle arm that is one real sine period under a half-sine window: `y = 50 − 14,5 · sin(πu) · sin(2πu)`, u = (x − 26) / 78. The arm leaves the stem as a short straight stub (16 → 26) and lands flat on the axis exactly at the bar tips (100 % of the arm length), so all three arms end on one line. The wave is 18 thick against 16 for the bars (orange is optically lighter); minimum curvature radius 9,1, no kinks. Computed in `gen.cjs`.
- Four arm variants on the board; C (stub + windowed period to the bar tips) is the main one, B (one half-period hump) is the simplified E for 16 – 31 px.
- One corner system: outer corners square, inner turns r 6, junctions and terminals square. l and h overshoot cap height by 5 %; the l foot tucks under the T bar (l–T about 44 % tighter). The e has a 20-unit counter, a 14-unit crossbar and a bottom stroke ending in a flat sine tail (rises 6 units), so it is clearly not a c.
- Mono and one-colour versions use a single path, identical outline to the colour version.
- Sizes: full mark from 64 px; `symbol-small.svg` (32 grid, bars 6, wave 7 running to the bar tips) for 32 – 48 px; `favicon.svg` for 16 – 24 px is a separate glyph, always on a #0C0D0E rounded tile: white E with 3 px bars and one orange 3 px hump, 1 px of air to each bar. `logo-small.svg` / `logo-small-dark.svg` use the hump E and are used for the wordmark below 32 px tall (mobile nav, footer). Board shows the size ladder plus a browser-tab test on white and dark.
- On the site the wave turns into the section edge between dark and light (solid edge with an 18 px ribbon).

## Strona (r03)
- Hero: H1 „230 V, 50 Hz. Reszta to moja robota.”, lead, two CTAs, big phone line with a handset icon. Right column: the E still and the photo slot „zdjęcie: [imię] przy rozdzielnicy” as two equal squares side by side, then name and three readable facts (SEP, years, area) in white/light grey at 15 – 19 px.
- Cable grey #8B9096 is now a real surface: all photo slots (hero, realizacje, O mnie), with black text.
- Music is a small opt-in easter egg in O mnie: „Na budowie leci: [playlista]”.
- Polish nbsp applied automatically (one-letter words, number + unit).

## Dlaczego pasuje
- He loves techno and electronic music; a waveform is the most basic shape of that world. It is also literally what he installs: 230 V / 50 Hz.
- Under the attitude it stays serious: black, white, one signal colour, calm Inter body copy, plain tradesman language, a trust block next to the H1. Developers get a „Dla deweloperów” block with schedule, repeatable standard and one contact person.

## Paleta
Czerń sieci #0C0D0E, Biel #FFFFFF, Jasny szary #F3F4F4, Szary kabla #8B9096 (surface for photo slots and cards, black text 6,4 : 1), Grafit #26292C (cards and frames on black), Sygnał #FD5D02 (was #FF4B1F until the logo switch; the wave, buttons, status dot; text on it is always black, 6,7 : 1). No lime, no gradients, no glow.

## Fonty
- Saira (OFL, Omnibus-Type), variable weight and width, used at 125 % width 700 / 500: headings, numbers. Squared sides with rounded insides, like the wordmark. Files in `fonts/` (`saira.css`, from Google Fonts).
- Inter (variable, shared): body, UI.
- The logo uses no font: all paths.

## Ryzyka
- May still feel a bit „club” to a conservative developer; mitigated by the light sections, the trust block and sparing use of orange.
- The wordmark is geometric and squared, close to the Eurostile/techno genre; ownability rests on the sine E.
- Below 32 px the sine becomes a single hump; the exact period only reads from 32 px up. The hump E in the nav reads more like an arch than a wave.
- The e tail is subtle; at small sizes it disappears, which is intended.
- Signal orange on white is about 3,1 : 1: fine for the logo and big shapes, never for small text.

## Placeholdery (do uzupełnienia)
Phone, opening hours, e-mail, NIP, owner's name, photo at the switchboard, photo with the dogs, SEP licences, years of experience, measurements (pomiary), PV, EV chargers, smart home, Instagram handle (`eltech.wroclaw` is a suggestion), playlist link and licence for the opt-in sound, photos from jobs.

## Pliki
`gen.cjs` + `src/build.cjs` generate every SVG and both HTML files (`node gen.cjs`). Edit there, not in the outputs.
