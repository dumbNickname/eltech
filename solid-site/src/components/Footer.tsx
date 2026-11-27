import { For } from "solid-js";
import navigation from "~/data/navigation.json";
import site from "~/data/site.json";
import Icon from "./Icon";
import NavLink from "./NavLink";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer class={styles.footer}>
      <div class={`container ${styles.grid}`}>
        <div class={styles.about}>
          <img class={styles.logo} src="logo-full-dark.svg" width="226" height="76" alt="ElTech, instalacje elektryczne i teletechniczne" loading="lazy" />
          <p>
            Wrocław i okolice. Dzwonisz prosto do mnie, nie do biura.
          </p>
          <a class={styles.phone} href={site.phoneHref}>
            <Icon name="phone" />
            {site.phoneDisplay}
          </a>
        </div>

        <div>
          <h2 class={styles.title}>Usługi</h2>
          <ul class={styles.list}>
            <For each={navigation.services}>
              {(item) => (
                <li>
                  <NavLink href={item.href}>{item.label}</NavLink>
                </li>
              )}
            </For>
          </ul>
        </div>

        <div>
          <h2 class={styles.title}>Firma</h2>
          <ul class={styles.list}>
            <For each={navigation.footer}>
              {(item) => (
                <li>
                  <NavLink href={item.href}>{item.label}</NavLink>
                </li>
              )}
            </For>
          </ul>
        </div>

        <div>
          <h2 class={styles.title}>Kontakt</h2>
          <address class={styles.address}>
            <strong>{site.legalName}</strong>
            <br />
            {site.address.street}
            <br />
            {site.address.postalCode} {site.address.city}
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </address>
          <p class={styles.hours}>{site.hoursShort}</p>
          <p class={styles.links}>
            <a href={site.googleMapsUrl} rel="noopener" target="_blank">
              Profil w Mapach Google
            </a>
            <a href={site.rzetelnaFirmaUrl} rel="noopener" target="_blank">
              Rzetelna Firma
            </a>
          </p>
        </div>
      </div>

      <div class={`container ${styles.legal}`}>
        <p>
          © {year} {site.legalName}. NIP {site.nip}, REGON {site.regon}.
        </p>
        <p>Bez ciasteczek i bez śledzenia.</p>
      </div>
    </footer>
  );
}
