import { For, Show } from "solid-js";
import reviews from "~/data/reviews.json";
import site from "~/data/site.json";
import styles from "./Reviews.module.css";

interface Review {
  author: string;
  rating: number;
  text: string;
  date: string;
}

// Real Google reviews, copied by hand into reviews.json (no widget, no
// external request). While the file is empty the section does not render.
export default function Reviews() {
  const items = reviews as Review[];
  return (
    <Show when={items.length > 0}>
      <section class="section section-paper" aria-labelledby="reviews-title">
        <div class="container">
          <div class="section-head">
            <h2 id="reviews-title">Co piszą klienci</h2>
            <p class="lead">
              Opinie z mojego profilu w Mapach Google.{" "}
              <a class="link" href={site.googlePlaceUrl} rel="noopener" target="_blank">
                Zobacz wszystkie
              </a>
            </p>
          </div>
          <ul class={styles.list}>
            <For each={items}>
              {(r) => (
                <li class={styles.card} data-reveal>
                  <p class={styles.stars} aria-label={`Ocena ${r.rating} na 5`}>
                    {"★".repeat(r.rating)}
                  </p>
                  <blockquote>{r.text}</blockquote>
                  <p class={styles.author}>
                    {r.author}, {r.date}
                  </p>
                </li>
              )}
            </For>
          </ul>
        </div>
      </section>
    </Show>
  );
}
