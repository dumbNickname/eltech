import { createSignal, For } from "solid-js";
import styles from "./BoardDemo.module.css";

// A small, clickable distribution board: one main switch, one RCD (with its
// test button) and the circuits behind it, each one labelled the way I label
// them on site. It shows why the labels and the split into circuits matter.

interface Circuit {
  id: string;
  rating: string;
  name: string;
}

const CIRCUITS: Circuit[] = [
  { id: "l1", rating: "B10", name: "Światło parter" },
  { id: "l2", rating: "B10", name: "Światło piętro" },
  { id: "k", rating: "B16", name: "Gniazda kuchnia" },
  { id: "s", rating: "B16", name: "Gniazda salon" },
  { id: "l", rating: "B16", name: "Łazienka" },
  { id: "p", rating: "B16", name: "Pralka" },
  { id: "i", rating: "C20", name: "Płyta indukcyjna" },
  { id: "t", rating: "B10", name: "Teletechnika" },
];

export default function BoardDemo() {
  const [main, setMain] = createSignal(true);
  const [rcd, setRcd] = createSignal(true);
  const [off, setOff] = createSignal<Record<string, boolean>>({});

  const live = (id: string) => main() && rcd() && !off()[id];
  const toggle = (id: string) => setOff((o) => ({ ...o, [id]: !o[id] }));
  const status = () => {
    if (!main()) return "Brak zasilania. Wyłącznik główny jest wyłączony.";
    if (!rcd()) return "Zadziałała różnicówka. Wszystkie obwody za nią są bez napięcia: tak ma być, gdy płynie prąd upływu.";
    const down = CIRCUITS.filter((c) => off()[c.id]);
    if (!down.length) return "Wszystko pod napięciem.";
    return `Bez napięcia: ${down.map((c) => c.name.toLowerCase()).join(", ")}. Reszta domu działa.`;
  };

  return (
    <div class={styles.demo}>
      <div class={styles.board} role="group" aria-label="Rozdzielnica do klikania">
        <div class={styles.rail}>
          <Breaker
            rating="40 A"
            name="Wyłącznik główny"
            on={main()}
            wide
            onToggle={() => setMain(!main())}
          />
          <div class={styles.rcd}>
            <Breaker rating="40 A 30 mA" name="Różnicówka" on={rcd()} wide onToggle={() => setRcd(!rcd())} />
            <button type="button" class={styles.test} onClick={() => setRcd(false)} disabled={!rcd()}>
              T<span class="visually-hidden"> (test różnicówki)</span>
            </button>
          </div>
        </div>
        <div class={styles.rail}>
          <For each={CIRCUITS}>
            {(c) => <Breaker rating={c.rating} name={c.name} on={!off()[c.id]} powered={live(c.id)} onToggle={() => toggle(c.id)} />}
          </For>
        </div>
      </div>

      <div class={styles.panel}>
        <p class={styles.status} aria-live="polite">
          {status()}
        </p>
        <ul class={styles.lamps}>
          <For each={CIRCUITS}>
            {(c) => (
              <li data-live={live(c.id) ? "" : undefined}>
                <span class={styles.lamp} aria-hidden="true" />
                {c.name}
                <span class="visually-hidden">{live(c.id) ? ": działa" : ": bez napięcia"}</span>
              </li>
            )}
          </For>
        </ul>
        <p class={styles.note}>
          Kliknij dowolny wyłącznik albo przycisk T na różnicówce. Każdy obwód ma swój opis, więc wiadomo, co wyłączyć, zanim zacznie się wiercić.
        </p>
      </div>
    </div>
  );
}

function Breaker(props: { rating: string; name: string; on: boolean; powered?: boolean; wide?: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      class={[styles.breaker, { [styles.wide]: !!props.wide }]}
      aria-pressed={props.on ? "true" : "false"}
      onClick={props.onToggle}
    >
      <span class={styles.rating}>{props.rating}</span>
      <span class={styles.lever} data-on={props.on ? "" : undefined} aria-hidden="true">
        <span />
      </span>
      <span class={styles.name}>{props.name}</span>
    </button>
  );
}
