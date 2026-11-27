// Hero oscilloscope motion, loaded after first paint (see HeroScope.tsx).
// Intro (about 2.4 s, once per session): a flat trace across the screen grows
// into a travelling sine, then narrows into the E's one windowed period while
// the frame of the E wipes in. Idle: the wave breathes at 0.5 Hz (50 Hz slowed
// down 100 times).
import { ARM, E_WIDTH, VIEW, wavePath, type WaveState } from "./wave";

const SEEN_KEY = "eltech_scope_intro";
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function startScope(root: HTMLElement) {
  const wave = root.querySelector<SVGPathElement>('[data-scope="wave"]')!;
  const frame = root.querySelector<SVGGElement>('[data-scope="frame"]')!;
  const volts = root.querySelector<HTMLElement>('[data-scope="volts"]')!;
  const hz = root.querySelector<HTMLElement>('[data-scope="hz"]')!;

  let seen = false;
  try {
    seen = sessionStorage.getItem(SEEN_KEY) === "1";
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* private mode: play the intro every time */
  }

  const INTRO = seen ? 0 : 2.4;
  const left = VIEW.x;
  const right = VIEW.x + VIEW.w;
  if (INTRO) frame.dataset.state = "hidden";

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
  let carrier = 0;

  const tick = (now: number) => {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    clock += dt;

    const s: WaveState = { amp: ARM.A, phase: 0, settle: 1, xa: ARM.x0, xb: E_WIDTH, period: 68 };
    if (clock < INTRO) {
      const grow = easeOut(clamp01((clock - 0.35) / 0.9));
      const shrink = easeInOut(clamp01((clock - 1.25) / 1.05));
      carrier += dt * 7;
      s.amp = ARM.A * grow;
      s.settle = shrink;
      s.phase = carrier * (1 - shrink);
      s.xa = lerp(left, ARM.x0, shrink);
      s.xb = lerp(right, E_WIDTH, shrink);
      s.period = lerp(56, 68, shrink);
      if (clock > 1.45 && frame.dataset.state === "hidden") frame.dataset.state = "in";
    } else {
      if (frame.dataset.state === "hidden") frame.dataset.state = "in";
      s.amp = ARM.A + 1.2 * Math.sin(2 * Math.PI * 0.5 * (clock - INTRO));
    }

    wave.setAttribute("d", wavePath(s, clock < INTRO ? 140 : 96));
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
