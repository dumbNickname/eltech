// Hero oscilloscope motion, loaded after first paint (see HeroScope.tsx).
// Intro (about 2.4 s, once per session): a flat trace across the screen grows
// into a travelling sine, then narrows into the E's one windowed period while
// the frame of the E wipes in. Idle: the wave breathes at 0.5 Hz (50 Hz slowed
// down 100 times). The arm is a string fixed at both ends: drag it with the
// mouse or tap it and it springs back.
import { ARM, E_WIDTH, MAX_DEFLECTION, VIEW, wavePath, type WaveState } from "./wave";

const SEEN_KEY = "eltech_scope_intro";
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function startScope(root: HTMLElement) {
  const svg = root.querySelector("svg")!;
  const wave = root.querySelector<SVGPathElement>('[data-scope="wave"]')!;
  const frame = root.querySelector<SVGGElement>('[data-scope="frame"]')!;
  const volts = root.querySelector<HTMLElement>('[data-scope="volts"]')!;
  const hz = root.querySelector<HTMLElement>('[data-scope="hz"]')!;
  const hint = root.querySelector<HTMLElement>('[data-scope="hint"]')!;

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

  // ---- pluck: a damped spring on one displacement, shaped by a Gaussian around the grab point ----
  let grabX = (ARM.x0 + E_WIDTH) / 2;
  let disp = 0;
  let vel = 0;
  let target: number | null = null;
  let touched = false;
  const span = E_WIDTH - ARM.x0;

  const pluck = (x: number) => {
    if (Math.abs(disp) < 0.01) return 0;
    const u = (x - ARM.x0) / span;
    if (u <= 0 || u >= 1) return 0;
    // Fixed at both ends (the stub and the bar tips), so the E never breaks.
    const ends = Math.sin(Math.PI * u);
    const g = Math.exp(-((x - grabX) ** 2) / (2 * 16 ** 2));
    return disp * g * ends;
  };

  const toLocal = (e: PointerEvent) => {
    const m = svg.getScreenCTM();
    if (!m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  };

  const done = () => {
    if (!touched) {
      touched = true;
      hint.dataset.done = "";
    }
  };

  svg.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" && e.buttons === 0) return;
    const p = toLocal(e);
    if (!p || p.x < ARM.x0 || p.x > E_WIDTH) {
      target = null;
      return;
    }
    const dy = p.y - ARM.cy;
    if (target === null && Math.abs(dy) > MAX_DEFLECTION + 6) return;
    grabX = p.x;
    target = Math.max(-1.5 * MAX_DEFLECTION, Math.min(1.5 * MAX_DEFLECTION, dy));
    done();
  });
  svg.addEventListener("pointerleave", () => (target = null));
  svg.addEventListener("pointerup", () => (target = null));
  svg.addEventListener("pointerdown", (e) => {
    const p = toLocal(e);
    if (!p || p.x < ARM.x0 || p.x > E_WIDTH) return;
    grabX = p.x;
    // A tap flicks the string.
    vel += (p.y < ARM.cy ? -1 : 1) * 260;
    done();
  });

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

    const s: WaveState = { amp: ARM.A, phase: 0, settle: 1, xa: ARM.x0, xb: E_WIDTH, period: 68, pluck };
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
      if (hint.hidden && clock > INTRO + 0.6 && matchMedia("(hover: hover)").matches) hint.hidden = false;
    }

    // Spring toward the pointer (or back to rest).
    const goal = target ?? 0;
    const k = target === null ? 60 : 220;
    const c = target === null ? 5 : 26;
    vel += (-k * (disp - goal) - c * vel) * dt;
    disp += vel * dt;
    disp = Math.max(-1.8 * MAX_DEFLECTION, Math.min(1.8 * MAX_DEFLECTION, disp));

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
