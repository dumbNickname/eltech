import Checklist from "~/components/Checklist";
import Icon from "~/components/Icon";
import Layout from "~/components/Layout";
import PageHero from "~/components/PageHero";
import SeoHead from "~/components/SeoHead";
import site from "~/data/site.json";
import page from "~/styles/page.module.css";
import styles from "./kontakt.module.css";

const TITLE = "Kontakt: elektryk Wrocław, tel. 601 374 742 | ElTech";
const DESCRIPTION =
  "Zadzwoń: 601 374 742 albo napisz: eltechrosochacki@gmail.com. ElTech Krzysztof Rosochacki, ul. Sarbinowska 17/17, Wrocław. Pon.–pt. 7:30–18:00, sob. 8:00–18:00.";

const BREADCRUMBS = [{ name: "Strona główna", href: "/" }, { name: "Kontakt" }];

const MAIL_SUBJECT = "Zapytanie o wycenę instalacji";
const MAIL_BODY = [
  "Dzień dobry,",
  "",
  "Rodzaj budynku (dom, mieszkanie, lokal, inwestycja):",
  "Miejscowość:",
  "Metraż:",
  "Co trzeba zrobić (nowa instalacja, wymiana, rozdzielnica, teletechnika, pomiary):",
  "Etap budowy albo remontu:",
  "Czy jest projekt (w załączniku):",
  "Kiedy chcesz zacząć:",
  "",
  "Telefon do mnie:",
].join("\n");

const mailto = `mailto:${site.email}?subject=${encodeURIComponent(MAIL_SUBJECT)}&body=${encodeURIComponent(MAIL_BODY)}`;

export default function Kontakt() {
  return (
    <Layout>
      <SeoHead title={TITLE} description={DESCRIPTION} path="/kontakt" breadcrumbs={BREADCRUMBS} pageType="ContactPage" />

      <PageHero
        breadcrumbs={BREADCRUMBS}
        title="Kontakt i wycena"
        lead="Najszybciej przez telefon. Jeśli nie odbieram, to pewnie stoję przy rozdzielnicy: oddzwonię."
        facts={[site.hoursShort]}
        aside={
          <div class={styles.cards}>
            <a class={styles.card} href={site.phoneHref}>
              <Icon name="phone" />
              <span class={styles.cardLabel}>Telefon</span>
              <strong class="nowrap">{site.phoneDisplay}</strong>
            </a>
            <a class={styles.card} href={mailto}>
              <Icon name="mail" />
              <span class={styles.cardLabel}>E-mail</span>
              <strong class={styles.email}>{site.email}</strong>
            </a>
          </div>
        }
      />

      <section class="section" aria-labelledby="prep-title">
        <div class={`container ${page.twoCol}`}>
          <div class={page.stack}>
            <h2 id="prep-title">Co przygotować do wyceny</h2>
            <p class="lead">Nie mam formularza, bo telefon działa szybciej. Ale te informacje pomogą mi podać cenę już przy pierwszej rozmowie.</p>
            <a class="btn btn-ink" href={mailto}>
              <Icon name="mail" />
              Napisz e-mail z tą listą
            </a>
          </div>
          <Checklist
            items={[
              { title: "Co to za budynek", text: "Dom, mieszkanie, lokal usługowy, kilka lokali w inwestycji." },
              { title: "Gdzie", text: "Miejscowość albo dzielnica Wrocławia." },
              { title: "Metraż i etap", text: "Stan surowy, remont, wykończone mieszkanie." },
              { title: "Zakres", text: "Nowa instalacja, wymiana, rozdzielnica, teletechnika, pomiary." },
              { title: "Projekt albo rzut", text: "Jeśli jest, wyślij go e-mailem. Zdjęcia starej rozdzielnicy też pomagają." },
              { title: "Termin", text: "Kiedy chcesz zacząć i do kiedy trzeba skończyć." },
            ]}
          />
        </div>
      </section>

      <section class="section section-paper" aria-labelledby="where-title">
        <div class={`container ${page.twoCol}`}>
          <div class={page.stack}>
            <h2 id="where-title">Gdzie pracuję</h2>
            <p>
              Wrocław i okolice: {site.areaServed.slice(2).join(", ")}. Przy większym zleceniu dojadę dalej, zapytaj.
            </p>
            <a class="btn btn-outline" href={site.googleMapsUrl} rel="noopener" target="_blank">
              <Icon name="pin" />
              Otwórz w Mapach Google
            </a>
          </div>
          <address class={styles.nap}>
            <strong>{site.legalName}</strong>
            <span>Instalacje elektryczne i teletechniczne</span>
            <span>
              {site.address.street}, {site.address.postalCode} {site.address.city}
            </span>
            <span>
              Tel. <a href={site.phoneHref} class="nowrap">{site.phoneDisplay}</a>
            </span>
            <span>
              E-mail: <a href={`mailto:${site.email}`}>{site.email}</a>
            </span>
            <span>
              NIP {site.nip}, REGON {site.regon}
            </span>
            <span class={styles.hoursTitle}>Godziny pracy</span>
            {site.hours.map((h) => (
              <span>
                {h.label}: {h.opens.replace(/^0/, "")}–{h.closes}
              </span>
            ))}
            <span>Niedziela: nieczynne</span>
          </address>
        </div>
      </section>
    </Layout>
  );
}
