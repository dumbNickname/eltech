import styles from "./WaveEdge.module.css";

// One sine period across the full width: the section edge between a dark and
// a light section, with the orange signal ribbon riding on it.
const W = 1440;
const H = 72;
const MID = 36;
const AMP = 20;

function wave(phase: number): string {
  const pts: string[] = [];
  for (let i = 0; i <= 96; i++) {
    const x = (W * i) / 96;
    const y = MID - AMP * Math.sin((2 * Math.PI * x) / W + phase);
    pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return "M" + pts.join("L");
}

const LINE = wave(Math.PI);
const FILL = `${LINE}L${W} ${H}L0 ${H}Z`;

interface WaveEdgeProps {
  /** Colour above the wave and below it, as CSS values. */
  from: string;
  to: string;
  /** Show the orange ribbon (default) or a plain edge. */
  ribbon?: boolean;
  class?: string;
}

export default function WaveEdge(props: WaveEdgeProps) {
  return (
    <div class={`${styles.edge} ${props.class ?? ""}`} style={{ background: props.from }} aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        <path d={FILL} fill={props.to} />
        {props.ribbon !== false && <path class={styles.ribbon} d={LINE} />}
      </svg>
    </div>
  );
}
