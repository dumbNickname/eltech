import site from "~/data/site.json";
import Icon from "./Icon";
import styles from "./AwariaStrip.module.css";

// Not an emergency service: just an honest note on what to do when something
// trips or smells burnt, and that a call is the fastest way to me.
export default function AwariaStrip() {
  return (
    <aside class={styles.strip} aria-label="Awaria">
      <div class={`container ${styles.inner}`}>
        <Icon name="bolt" class={styles.icon} />
        <p>
          <strong>Awaria?</strong> Wyłącz obwód w rozdzielnicy i zadzwoń. Powiem od razu, kiedy mogę przyjechać i czy da się coś zrobić
          bezpiecznie do tego czasu.
        </p>
        <a class={styles.call} href={site.phoneHref}>
          <Icon name="phone" size={20} />
          <span class="nowrap">{site.phoneDisplay}</span>
        </a>
      </div>
    </aside>
  );
}
