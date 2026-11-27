import { httpStatus } from "@solidjs/web";
import Icon from "~/components/Icon";
import Layout from "~/components/Layout";
import NavLink from "~/components/NavLink";
import SeoHead from "~/components/SeoHead";
import site from "~/data/site.json";
import styles from "./[...404].module.css";

export default function NotFound() {
  httpStatus(404);
  return (
    <Layout>
      <SeoHead title="Nie ma takiej strony | ElTech" noindex description="Nie ma takiej strony. Wróć na stronę główną ElTech albo zadzwoń: 601 374 742." />

      <section class={`${styles.page} on-dark`}>
        <div class={`container ${styles.inner}`}>
          <svg class={styles.flat} viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true">
            <path class={styles.trace} d="M0 60C50 20 100 20 150 60L600 60" />
          </svg>
          <p class={styles.readout}>
            0&nbsp;V, 0&nbsp;Hz
          </p>
          <h1>Tu nie ma napięcia</h1>
          <p class={styles.lead}>
            Strona, której szukasz, nie istnieje albo została przeniesiona. Bezpiecznik jest na miejscu, to tylko adres się nie zgadza.
          </p>
          <div class="btn-row">
            <NavLink href="/" class="btn btn-signal">
              Strona główna
            </NavLink>
            <a class="btn btn-outline" href={site.phoneHref}>
              <Icon name="phone" />
              <span class="nowrap">{site.phoneDisplay}</span>
            </a>
          </div>
          <ul class={styles.links}>
            <li>
              <NavLink href="/instalacje-elektryczne">Instalacje elektryczne</NavLink>
            </li>
            <li>
              <NavLink href="/teletechnika">Teletechnika</NavLink>
            </li>
            <li>
              <NavLink href="/realizacje">Realizacje</NavLink>
            </li>
            <li>
              <NavLink href="/kontakt">Kontakt</NavLink>
            </li>
          </ul>
        </div>
      </section>
    </Layout>
  );
}
