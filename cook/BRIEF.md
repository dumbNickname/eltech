# Cook brief: ElTech website build

Started: 2026-11-27 12:00 (Europe/Warsaw, approx.)

## Target
The real website for ElTech Krzysztof Rosochacki (electrician + teletechnika, Wrocław), built on the approved D "50 Hz" brand (`docs/brand/d-50hz/`, stills in `docs/brand/stills/`). Polish copy, SEO-first, fun but serious motion. Small touches from the other directions (`docs/brand/IDEAS.md`).

References (the minimum bar): `docs/brand/stills/d-50hz-hero-full.png` (look and rhythm), `docs/brand/harvested/b-ydyp-page.jpg` (cable-core process section).

## Bar (critic median, 0–10)
- Visual design and brand fit: 8.5
- Clarity for a homeowner and for a developer (who, what, where, how to call): 9
- Copy (Polish, natural, no slop): 8.5
- Motion (purposeful, not generic): 8
- Mobile: 8.5
- Code review: no high-severity findings open

Measured: build passes, typecheck passes, internal link check, no-JS render, reduced motion render, LCP element = H1 (Playwright PerformanceObserver).

## Rules
- Stack as `~/own/m-tynki` (Solid 2, Vite 8 SSG, CSS Modules, JSON data). System fonts only. No cookies, no trackers, no external requests on page load.
- Slop ban list from the cook skill (no eyebrow labels, no mono uppercase, no 01/02/03 counters, no em dashes, no glow, no decorative particles).
- Orange #FF4B1F never for small text on white; text on orange is black.
- Placeholders as `[do uzupełnienia]` only where facts are missing, listed in `questions_owner.md`. Never in a CTA.
- Animation never the LCP element. Everything readable without JS and with reduced motion.

## Time
Capped job: one working session, several look passes plus an independent code review.

## Deliverable and permissions
Local git repo, committed. No push (remotes do not exist yet). Stills in `cook/stills/rNN/` (gitignored).
