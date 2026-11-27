import type { JSX } from "@solidjs/web";
import { For } from "solid-js";
import styles from "./ProcessCable.module.css";

// "Jak wygląda zlecenie" as a 3-core cable: the grey sheath carries the first
// step (the phone call), then it is stripped and each core runs up to one step:
// brown L, blue N and green-yellow PE (the protective earth is the final check).
// Each step draws only its own part of the cable, so the drawing follows the
// real layout without measuring anything. Without JavaScript it is all drawn;
// with it, the cable draws itself in once it scrolls into view.

export interface CableStep {
  title: string;
  text: JSX.Element;
}

type Core = "l" | "n" | "pe";
const CORES: Core[] = ["l", "n", "pe"];
// Lanes: the core that leaves next is on the side it leaves to, so no core crosses another.
const LANE = { l: 14, n: 28, pe: 42 };
const LANE_V = { l: 42, n: 28, pe: 14 };
const LABEL = { l: "L", n: "N", pe: "PE" };
const LONG = 2400;

function corePath(core: Core, turnsHere: boolean, vertical: boolean, fromSheath: boolean): string {
  const lane = vertical ? LANE_V[core] : LANE[core];
  const start = fromSheath ? 14 : 0;
  if (!vertical) {
    if (!turnsHere) return `M${start} ${lane}H${LONG}`;
    return `M${start} ${lane}H26A12 12 0 0 0 38 ${lane - 12}V0`;
  }
  if (!turnsHere) return `M${lane} ${start}V${LONG}`;
  return `M${lane} ${start}V22A12 12 0 0 0 ${lane + 12} 34H66`;
}

function CorePaths(props: { core: Core; d: string }) {
  return (
    <>
      <path class={`${styles.core} ${styles[props.core]}`} d={props.d} />
      {props.core === "pe" && <path class={styles.peStripe} d={props.d} />}
    </>
  );
}

function Lanes(props: { index: number; vertical: boolean }) {
  // Step 0 is the sheath; step i (1..3) is where core i − 1 leaves the cable.
  const turning = () => (props.index === 0 ? null : CORES[props.index - 1]);
  const passing = () => (props.index === 0 ? [] : CORES.slice(props.index));
  // The jacket starts with a rounded end in step 0 and is cut off where the cores leave (step 1).
  const sheath = () => {
    if (props.index > 1) return null;
    if (props.vertical) return props.index === 0 ? `M28 17V${LONG}` : "M28 -4V14";
    return props.index === 0 ? `M17 28H${LONG}` : "M-4 28H14";
  };
  return (
    <svg
      class={props.vertical ? styles.lanesV : styles.lanesH}
      viewBox={props.vertical ? `0 0 72 ${LONG}` : `0 0 ${LONG} 60`}
      preserveAspectRatio="xMinYMin slice"
      aria-hidden="true"
    >
      {sheath() && <path class={[styles.sheath, { [styles.sheathEnd]: props.index === 0 }]} d={sheath()!} />}
      {props.index === 0 && (
        <text class={styles.print} x={props.vertical ? 34 : 36} y={props.vertical ? -24 : 32} transform={props.vertical ? "rotate(90)" : undefined}>
          YDYp 3×2,5 450/750 V
        </text>
      )}
      <For each={passing()}>{(core) => <CorePaths core={core} d={corePath(core, false, props.vertical, props.index === 1)} />}</For>
      {turning() && <CorePaths core={turning()!} d={corePath(turning()!, true, props.vertical, props.index === 1)} />}
      {props.vertical && turning() && <path class={styles.copper} d="M66 34H74" />}
    </svg>
  );
}

export default function ProcessCable(props: { steps: CableStep[] }) {
  return (
    <ol class={styles.cable} data-reveal>
      <For each={props.steps.slice(0, 4)}>
        {(step, i) => (
          <li class={styles.step} style={{ "--i": i() }} data-core={i() === 0 ? "sheath" : CORES[i() - 1]}>
            <div class={styles.text}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              {i() > 0 && (
                <span class={styles.label} aria-hidden="true">
                  {LABEL[CORES[i() - 1]]}
                </span>
              )}
            </div>
            {i() > 0 && <span class={styles.riser} aria-hidden="true" />}
            <Lanes index={i()} vertical={false} />
            <Lanes index={i()} vertical={true} />
          </li>
        )}
      </For>
    </ol>
  );
}
