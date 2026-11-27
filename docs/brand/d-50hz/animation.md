# ElTech „50 Hz”: plan animacji three.js

## Scena

Lives in the hero's right column (a square slot about 220 px wide, next to the same-size photo slot of him at the switchboard, fully inside the container; under 900 px the static SVG shows instead). Before the scene is ready, and as the final frame, the slot shows the static E (tight viewBox, white frame, orange arm), so there is never a caption or empty box. One orthographic camera, a near-black background (`#0C0D0E`), no lights apart from one flat `AmbientLight` plus a soft `DirectionalLight` so the extrusion edges read. Two objects:

1. **Frame of the E** (stem + top bar + bottom bar). Taken from `symbol.svg` (colour version), path 2 (`frame`: square stem and bars, inner turns r 6, E width 104), using `SVGLoader` → `ExtrudeGeometry` (`depth: 12`, `bevelEnabled: false`, units = logo grid, cap height 100). Material `MeshStandardMaterial`, white `#FFFFFF`, `roughness 0.9` (matte, no glow).
2. **The wave**. Not taken from the SVG outline. It is rebuilt live from the formula, so it can move:
   `y(x, t) = 50 − A(t) · sin(πu) · sin(2πu + φ(t))`, u = (x − 26) / 78, straight stub 16 → 26, landing flat on the axis exactly at the bar tips (x = 104); the ribbon starts at x = 8, hidden under the stem, so the join is solid. Logo pose: A = 14,5, φ = 0.
   Build it as a **flat ribbon**: a `BufferGeometry` strip of 2 × 128 vertices, offset ±9 along the normal (same math as `ribbonFn()` in `gen.cjs`, constant width 18: two units heavier than the bars so the orange weighs as much as the black), extruded 12 deep by duplicating the strip (front, back, two side walls). Update the `position` attribute every frame (128 points, CPU, cheap). Material `MeshBasicMaterial` `#FF4B1F`. Clip the end at x = 104 with a `clippingPlane`, so the terminal is flat, vertical and flush with the bar tips exactly like the logo.

## Kolejność (intro, 2,6 s, raz na sesję)

| t | co się dzieje |
|---|---|
| 0,0 – 0,6 s | Wave ribbon is a flat line (A = 0) across the whole viewport, centred on the E's axis. |
| 0,6 – 1,6 s | A eases 0 → 14,5 (plain sine, no window yet) (`easeOutCubic`), φ runs so the wave travels left. The ribbon is still wider than the E (several periods). |
| 1,6 – 2,6 s | x range shrinks to one period [26, 104] plus the straight stub and the sin(πu) window fades in (0 → 1), so both ends settle flat on the axis; the E frame comes in from z = −60 → 0 with a tiny stagger (stem, top bar, bottom bar, 80 ms apart). Ends with the exact logo pose. |
| idle | A(t) = 14,5 + 1,2 · sin(2π · 0,5 · t), the wave "breathes" at 0,5 Hz (50 Hz slowed down 100×). φ stays 0; the window keeps both ends on the axis. |

## Interakcja

- **Dropped 27.11.2026 (owner decision, other motion ideas later):** ~~Pointer = string pluck.~~ Raycast against a plane at z = 0. While the pointer is over the wave, add a local bump: `A_local(x) = A · (1 + 0,6 · e^(−(x − px)² / 200))`, spring back with a damped oscillator (k = 40, damping 6) after the pointer leaves. Clamp so the ribbon never touches the bars (max |y − 50| + 9 ≤ 28). No cursor dot or glow, the wave itself is the feedback.
- **Easter egg, not in the hero.** There is no music button in the fold. The link „Na budowie leci: [playlista]” in the O mnie section is the only trigger: on click it scrolls the hero back into view and, only then, creates `AudioContext`, play a short loop the owner chooses [do uzupełnienia, licencja], `AnalyserNode` with `fftSize 256`. Map low-band energy (bins 1 – 6) to A (14,5 → 17) and mid-band to a tiny φ wobble. The link text toggles to „Wyłącz”; it also stops after 60 s or when the tab is hidden. Nothing is ever loaded or played before the click.
- **Scroll.** Between 0 and 1 viewport of scroll: the E frame scales down and fades (the header logo takes over), the wave's x range expands to the full viewport width with λ = viewport width (one period), amplitude 28 px, stroke 18 px, and it docks onto the section edge of the next section (the same edge drawn in HTML as SVG). At dock, hide the canvas and show the static SVG edge, so the rest of the page has no WebGL cost.

## Fallback

- No WebGL, or `prefers-reduced-motion: reduce`: show the static E (same as the poster frame) in the same slot. No intro, no breathing, no pointer effect. With reduced motion the easter-egg link just opens the playlist.
- Canvas is `aria-hidden`; the H1 and CTAs are plain HTML and never wait for the scene.
- Pause the render loop when the hero is off-screen (`IntersectionObserver`) and on `visibilitychange`.

## Budżet

- three.js core + `SVGLoader` only, tree-shaken: ≈ 160 kB min / 45 kB gzip. Lazy-load after first paint.
- 2 meshes, 2 draw calls, < 2 k triangles. Pixel ratio capped at 2.
- Per frame: 128-point ribbon update on CPU, < 0,3 ms. Target 60 fps on a mid phone; drop to 30 fps if frame time > 20 ms for 1 s.
- Audio file (opt-in only) ≤ 400 kB, loaded on click.
