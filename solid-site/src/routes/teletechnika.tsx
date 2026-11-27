import CallBand from "~/components/CallBand";
import Checklist, { RelatedLinks } from "~/components/Checklist";
import Faq from "~/components/Faq";
import Icon from "~/components/Icon";
import Layout from "~/components/Layout";
import PageHero from "~/components/PageHero";
import SeoHead, { type FaqItem } from "~/components/SeoHead";
import ServiceList from "~/components/ServiceList";
import services from "~/data/services.json";
import page from "~/styles/page.module.css";
import styles from "./teletechnika.module.css";

const TITLE = "Teletechnika Wrocław: alarmy, monitoring, domofony, LAN | ElTech";
const DESCRIPTION =
  "Instalacje teletechniczne i niskoprądowe we Wrocławiu: systemy alarmowe, monitoring CCTV, domofony i wideodomofony, sieci LAN, smart home. Razem z elektryką, w jednym zleceniu.";

const BREADCRUMBS = [{ name: "Strona główna", href: "/" }, { name: "Teletechnika" }];

const FAQ: FaqItem[] = [
  {
    q: "Czym jest teletechnika w domu?",
    a: "To wszystkie instalacje niskoprądowe: alarm, kamery, domofon albo wideodomofon, sieć komputerowa, antena i telewizja, sterowanie smart home. Przewody są cieńsze niż elektryczne, ale planuje się je tak samo, przed tynkami.",
  },
  {
    q: "Czy Wi-Fi nie wystarczy zamiast skrętki?",
    a: "Do telefonu tak. Do telewizora, komputera, kamer i punktów dostępowych lepszy jest kabel: stabilny i bez zakłóceń od sąsiadów. Najlepiej zrobić jedno i drugie, czyli skrętkę do punktów Wi-Fi na sufitach.",
  },
  {
    q: "Kamery IP czy analogowe?",
    a: "W nowych instalacjach zwykle IP: lepszy obraz, zasilanie tym samym kablem (PoE) i podgląd w telefonie. Analogowe zostawiam tam, gdzie już jest okablowanie i nie chcesz go wymieniać.",
  },
  {
    q: "Czy podepniesz alarm i kamery do telefonu?",
    a: "Tak, konfiguruję aplikację i pokazuję, jak z niej korzystać. Hasła i dostęp zostają u Ciebie.",
  },
];

const PLAN = [
  { icon: "shield", label: "Czujki alarmu", where: "wejścia, okna parteru, garaż" },
  { icon: "camera", label: "Kamery", where: "furtka, wjazd, taras" },
  { icon: "intercom", label: "Wideodomofon", where: "furtka i panel w holu" },
  { icon: "network", label: "Skrętka", where: "salon, biuro, sufit pod Wi-Fi" },
  { icon: "smart", label: "Smart home", where: "rolety, światło, ogrzewanie" },
];

export default function Teletechnika() {
  return (
    <Layout>
      <SeoHead
        title={TITLE}
        description={DESCRIPTION}
        path="/teletechnika"
        breadcrumbs={BREADCRUMBS}
        faq={FAQ}
        service={{ name: "Instalacje teletechniczne", serviceType: "Instalacje teletechniczne i niskoprądowe" }}
      />

      <PageHero
        breadcrumbs={BREADCRUMBS}
        title="Teletechnika: alarmy, kamery, domofony i sieć"
        lead="Instalacje niskoprądowe robię razem z elektryką. Jedne bruzdy, jeden plan, jedna osoba, która wie, gdzie biegnie każdy przewód."
        facts={["Alarmy i CCTV", "Domofony i wideodomofony", "Sieci LAN", "Smart home"]}
        secondary={{ label: "Wyceń teletechnikę", href: "/kontakt" }}
        aside={
          <ul class={styles.plan} aria-label="Przykładowy plan teletechniki w domu">
            {PLAN.map((p) => (
              <li>
                <Icon name={p.icon} />
                <strong>{p.label}</strong>
                <span>{p.where}</span>
              </li>
            ))}
          </ul>
        }
      />

      <section class="section" aria-labelledby="list-title">
        <div class="container">
          <div class="section-head">
            <h2 id="list-title">Co robię w teletechnice</h2>
          </div>
          <ServiceList items={services.teletechnika} linked={false} variant="rows" />
        </div>
      </section>

      <section class="section section-paper" aria-labelledby="why-title">
        <div class={`container ${page.twoCol}`}>
          <div class={page.stack}>
            <h2 id="why-title">Dlaczego razem z elektryką</h2>
            <p class="lead">Teletechnika dokładana po tynkach to listwy po ścianach i przewody po elewacji. Zaplanowana od razu jest niewidoczna.</p>
          </div>
          <Checklist
            items={[
              { title: "Jedno kucie ścian", text: "Skrętka, przewody alarmu i domofonu idą w tych samych bruzdach co elektryka, z zachowaniem odstępów." },
              { title: "Zasilanie tam, gdzie trzeba", text: "Gniazdo przy szafce teletechnicznej, zasilanie centrali alarmu i bramy przewidziane w rozdzielnicy." },
              { title: "Szafka teletechniczna", text: "Wszystkie przewody zbiegają się w jednym miejscu, opisane. Router, rejestrator i switch mają swoje miejsce." },
              { title: "Jeden odbiór", text: "Sprawdzam każde gniazdo sieciowe i każdą kamerę, zanim oddam robotę." },
            ]}
          />
        </div>
      </section>

      <section class="section" aria-label="Najczęstsze pytania">
        <div class="container">
          <Faq items={FAQ} title="Pytania o teletechnikę" />
        </div>
      </section>

      <section class="section section-paper" aria-labelledby="more-title">
        <div class="container">
          <div class="section-head">
            <h2 id="more-title">Zobacz też</h2>
          </div>
          <RelatedLinks
            items={[
              { label: "Instalacje elektryczne", href: "/instalacje-elektryczne" },
              { label: "Dla domu", href: "/dla-domu" },
              { label: "Dla deweloperów", href: "/dla-deweloperow" },
              { label: "Kontakt", href: "/kontakt" },
            ]}
          />
        </div>
      </section>

      <CallBand title="Alarm, kamery albo sieć w domu?" />
    </Layout>
  );
}
