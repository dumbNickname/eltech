import type { JSX } from "@solidjs/web";
import site from "~/data/site.json";
import Icon from "./Icon";
import styles from "./CallBand.module.css";

interface CallBandProps {
  title?: JSX.Element;
  text?: JSX.Element;
}

export default function CallBand(props: CallBandProps) {
  return (
    <section class={styles.band} aria-labelledby="call-band-title">
      <div class={`container ${styles.inner}`}>
        <div class={styles.copy}>
          <h2 id="call-band-title">{props.title ?? "Masz budowę, remont albo coś do poprawki?"}</h2>
          <p>
            {props.text ??
              "Zadzwoń i opowiedz w dwóch zdaniach, co trzeba zrobić. Jeśli nie odbiorę, oddzwonię."}
          </p>
        </div>
        <div class={styles.actions}>
          <a class={`btn btn-ink ${styles.big}`} href={site.phoneHref}>
            <Icon name="phone" />
            <span class="nowrap">{site.phoneDisplay}</span>
          </a>
          <a class={`btn ${styles.mail}`} href={`mailto:${site.email}`}>
            <Icon name="mail" />
            {site.email}
          </a>
          <p class={styles.hours}>{site.hoursShort}</p>
        </div>
      </div>
    </section>
  );
}
