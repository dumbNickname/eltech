import { onSettled } from "solid-js";
import logo from "~/data/logo.json";
import site from "~/data/site.json";
import { ARM, LOGO_POSE, VIEW, wavePath } from "~/utils/wave";
import styles from "./HeroScope.module.css";

// The hero's right column: the sine E on an oscilloscope screen. The server
// renders the exact logo pose, so without JavaScript or with reduced motion it
// is simply the logo. scope-motion.ts (loaded after first paint) plays the
// intro, lets the wave breathe at 0.5 Hz and makes it pluckable.

function graticule(): string {
  let d = "";
  for (let x = VIEW.x + 4; x <= VIEW.x + VIEW.w; x += 16) d += `M${x} ${VIEW.y}V${VIEW.y + VIEW.h}`;
  for (let y = 50 - 64; y <= 50 + 64; y += 16) if (y > VIEW.y && y < VIEW.y + VIEW.h) d += `M${VIEW.x} ${y}H${VIEW.x + VIEW.w}`;
  return d;
}

const GRID = graticule();
const AXIS = `M${VIEW.x} 50H${VIEW.x + VIEW.w}`;

export default function HeroScope() {
  let root!: HTMLDivElement;

  onSettled(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scope = () => import("~/utils/scope-motion").then((m) => m.startScope(root));
    // three.js experiment, only on the dev server and only when asked for (?v=3d).
    const want3d = import.meta.env.DEV && new URLSearchParams(location.search).get("v") === "3d";
    const start = want3d
      ? () =>
          import("~/utils/hero3d").then(
            (m) => {
              if (!m.startHero3d(root)) scope();
            },
            scope,
          )
      : scope;
    // After first paint and idle, so the H1 stays the first and largest paint.
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: object) => number }).requestIdleCallback;
    const later = () => (idle ? idle(start, { timeout: 1200 }) : setTimeout(start, 300));
    if (document.readyState === "complete") later();
    else addEventListener("load", later, { once: true });
  });

  return (
    <div class={styles.scope} ref={root}>
      <svg
        class={styles.screen}
        viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`}
        role="img"
        aria-label="Litera E z logo ElTech: środkowe ramię to jeden okres sinusoidy 50 Hz"
      >
        <path class={styles.grid} d={GRID} />
        <path class={styles.axis} d={AXIS} />
        <g class={styles.e} data-scope="frame">
          <path d={logo.e.frame} />
          <path d={logo.e.stub} />
        </g>
        <path class={styles.wave} data-scope="wave" d={wavePath(LOGO_POSE)} stroke-width={ARM.sw} />
      </svg>
      <dl class={styles.readout}>
        <div>
          <dt>Napięcie</dt>
          <dd>
            <span data-scope="volts">230</span>&nbsp;V
          </dd>
        </div>
        <div>
          <dt>Częstotliwość</dt>
          <dd>
            <span data-scope="hz">50,00</span>&nbsp;Hz
          </dd>
        </div>
        <div class={styles.who}>
          <dt>Elektryk</dt>
          <dd>{site.owner.name}</dd>
        </div>
      </dl>
      <p class={styles.hint} data-scope="hint" hidden>
        Szarpnij falę kursorem albo palcem.
      </p>
    </div>
  );
}
