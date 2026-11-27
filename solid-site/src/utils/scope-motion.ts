// Hero oscilloscope motion, loaded after first paint (see HeroScope.tsx).
// Intro (about 2.2 s, once per session): the flat trace grows into the sine
// while it runs in from the right and slows down into the resting pose the
// server rendered. Idle: the wave breathes at 0.5 Hz (50 Hz slowed down 100 times).
import { TRACE, wavePath, type WaveState } from "./wave";

const SEEN_KEY = "eltech_scope_intro";
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

export function startScope(root: HTMLElement) {
  const wave = root.querySelector<SVGPathElement>('[data-scope="wave"]')!;
  const volts = root.querySelector<HTMLElement>('[data-scope="volts"]')!;
  const hz = root.querySelector<HTMLElement>('[data-scope="hz"]')!;

  let seen = false;
  try {
    seen = sessionStorage.getItem(SEEN_KEY) === "1";
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* private mode: play the intro every time */
  }

  const INTRO = seen ? 0 : 2.2;
  // Total phase travelled during the intro: whole periods, so it lands on the rest pose.
  const RUN = 2 * Math.PI * 3;

  // ---- readouts: mains is never exactly 230 V / 50 Hz ----
  let nextReadout = 0;
  const readout = (t: number) => {
    if (t < nextReadout) return;
    nextReadout = t + 1.1;
    volts.textContent = String(228 + Math.round(Math.random() * 4));
    hz.textContent = (49.97 + Math.random() * 0.06).toFixed(2).replace(".", ",");
  };

  // ---- loop ----
  let raf = 0;
  let last = 0;
  let clock = 0;
  let running = false;

  const tick = (now: number) => {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    clock += dt;

    const s: WaveState = { amp: TRACE.A, phase: 0 };
    if (clock < INTRO) {
      s.amp = TRACE.A * easeOut(clamp01((clock - 0.2) / 1.1));
      s.phase = RUN * (1 - easeOut(clamp01(clock / INTRO)));
    } else {
      s.amp = TRACE.A + 1.6 * Math.sin(2 * Math.PI * 0.5 * (clock - INTRO));
    }

    wave.setAttribute("d", wavePath(s));
    readout(clock);
    if (running) raf = requestAnimationFrame(tick);
  };

  const play = () => {
    if (running) return;
    running = true;
    last = 0;
    raf = requestAnimationFrame(tick);
  };
  const pause = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  let visible = true;
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !document.hidden) play();
    else pause();
  }).observe(root);
  document.addEventListener("visibilitychange", () => (document.hidden || !visible ? pause() : play()));
  play();
}
