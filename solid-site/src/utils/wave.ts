import logo from "~/data/logo.json";

// Geometry of the E's middle arm (logo grid: cap 100, bars 16, E width 104).
// Logo pose: y = cy − A · sin(πu) · sin(2πu), u = (x − x0) / (x1 − x0).
export const ARM = logo.e.arm;
export const E_WIDTH = logo.e.width;
/** viewBox of the hero oscilloscope screen; the E sits at 0..104 × 0..100. */
export const VIEW = { x: -44, y: -22, w: 192, h: 144 };
/** Centre line of the arm may move this far from the axis before the ribbon touches a bar. */

export interface WaveState {
  /** Amplitude in logo units. */
  amp: number;
  /** Phase of the carrier (travels left as it grows). */
  phase: number;
  /** 0 = free sine across [xa, xb] with period `period`, 1 = one windowed period on the arm. */
  settle: number;
  /** Left and right end of the drawn line. */
  xa: number;
  xb: number;
  /** Period of the free sine in logo units. */
  period: number;
}

export const LOGO_POSE: WaveState = { amp: ARM.A, phase: 0, settle: 1, xa: ARM.x0, xb: E_WIDTH, period: E_WIDTH - ARM.x0 };

export function yAt(x: number, s: WaveState): number {
  const span = ARM.x1 - ARM.x0;
  const u = (x - ARM.x0) / span;
  // Free carrier: plain sine with its own period; settled: the logo's single windowed period.
  const free = Math.sin((2 * Math.PI * (x - ARM.x0)) / s.period + s.phase);
  const inArm = u > 0 && u < 1;
  const windowed = inArm ? Math.sin(Math.PI * u) * Math.sin(2 * Math.PI * u + s.phase) : 0;
  return ARM.cy - s.amp * ((1 - s.settle) * free + s.settle * windowed);
}

/** Centre line of the wave as an SVG path (drawn with a stroke of ARM.sw). */
export function wavePath(s: WaveState, steps = 96): string {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const x = s.xa + ((s.xb - s.xa) * i) / steps;
    d += `${i ? "L" : "M"}${x.toFixed(2)} ${yAt(x, s).toFixed(2)}`;
  }
  return d;
}
