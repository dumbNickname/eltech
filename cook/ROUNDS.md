# Cook ledger: ElTech website

Started: 2026-11-27 ~12:00 Europe/Warsaw
Time: floor none | cap this session
Bar: design 8.5 | clarity 9 | copy 8.5 | motion 8 | mobile 8.5 (0–10, critic median)
Calibration offset: none yet
Gate: stills approved [no]
Best so far: (none)

## Decisions
- Production domain eltech-rosochacki.pl, deployed from dumbNickname/eltech master. Beta dropped by the user (27.11.2026).
- Hero right column is the animated sine E (SVG, not LCP-eligible); the H1 stays the LCP element. No portrait yet, so the person is shown by name and voice, with real job photos lower down.
- Logo fixes: no e swash, no l foot, ink stub on the E's middle arm so it reads E, not "C~".
- Headings use a system DIN-like stack (Bahnschrift, DIN Alternate) for the techno feel without web fonts.
- Polish non-breaking spaces are applied after the build by scripts/polish-html.mjs (the Vite plugin was dropped). Verified in r01: hydration keeps them (0 loose one-letter words in innerText on all pages).
- Stills force Liberation Sans via an init script: this VM maps sans-serif/system-ui to Liberation Mono, real visitors get Segoe/SF/Roboto.

## User feedback inbox
- (none yet)

---
