// The hero oscilloscope trace: a plain sine across the whole screen.
/** viewBox of the screen. */
export const VIEW = { x: 0, y: 0, w: 192, h: 144 };
/** Axis, amplitude, period (three periods across the screen) and stroke width, in screen units. */
export const TRACE = { cy: 72, A: 34, period: 64, sw: 3.5 };

export interface WaveState {
  /** Amplitude in screen units. */
  amp: number;
  /** Phase in radians; 0 is the resting pose the server renders. */
  phase: number;
}

export const REST: WaveState = { amp: TRACE.A, phase: 0 };

export function yAt(x: number, s: WaveState): number {
  return TRACE.cy - s.amp * Math.sin((2 * Math.PI * x) / TRACE.period + s.phase);
}

/** The trace as an SVG path from the left to the right edge of the screen. */
export function wavePath(s: WaveState, steps = 120): string {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const x = VIEW.x + (VIEW.w * i) / steps;
    d += `${i ? "L" : "M"}${x.toFixed(2)} ${yAt(x, s).toFixed(2)}`;
  }
  return d;
}
