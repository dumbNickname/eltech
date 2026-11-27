import { For } from "solid-js";
import type { FaqItem } from "./SeoHead";
import styles from "./Faq.module.css";

// Native <details>: works without JavaScript, and the answers stay in the
// HTML for search engines. The same items go into SeoHead's FAQPage node.
export default function Faq(props: { items: FaqItem[]; title?: string }) {
  return (
    <div class={styles.faq}>
      <h2 class={styles.title}>{props.title ?? "Pytania, które słyszę najczęściej"}</h2>
      <div class={styles.list}>
        <For each={props.items}>
          {(item) => (
            <details class={styles.item} data-reveal>
              <summary>
                <span>{item.q}</span>
                <svg class={styles.mark} viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </summary>
              <p>{item.a}</p>
            </details>
          )}
        </For>
      </div>
    </div>
  );
}
