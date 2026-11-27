import { For } from "solid-js";
import AwariaStrip from "~/components/AwariaStrip";
import CallBand from "~/components/CallBand";
import Faq from "~/components/Faq";
import Gallery from "~/components/Gallery";
import HeroScope from "~/components/HeroScope";
import Icon from "~/components/Icon";
import Layout from "~/components/Layout";
import NavLink from "~/components/NavLink";
import Photo from "~/components/Photo";
import ProcessCable from "~/components/ProcessCable";
import Reviews from "~/components/Reviews";
import SeoHead, { type FaqItem } from "~/components/SeoHead";
import ServiceList from "~/components/ServiceList";
import WaveEdge from "~/components/WaveEdge";
import photos from "~/data/photos.json";
import services from "~/data/services.json";
import site from "~/data/site.json";
import { HOME_STEPS } from "~/data/steps";
import styles from "./index.module.css";

const FAQ: FaqItem[] = [
  {
    q: "Robisz tylko prąd, czy też alarmy, monitoring i sieć?",
    a: "Jedno i drugie. Instalacje elektryczne i teletechnika to u mnie jedna robota: przewody pod gniazda, skrętkę, kamery i domofon prowadzę za jednym razem, więc nie ma drugiej ekipy i drugiego kucia ścian.",
  },
  {
    q: "Ile kosztuje instalacja elektryczna w domu albo mieszkaniu?",
    a: "Zależy od metrażu, liczby punktów, rozdzielnicy i tego, co ma być w teletechnice. Po oględzinach albo na podstawie projektu podaję cenę na piśmie, rozpisaną na pozycje, żeby było wiadomo, za co się płaci.",
  },
  {
    q: "Ile trwa wykonanie instalacji?",
    a: "Mieszkanie to zwykle kilka dni pracy. Dom jednorodzinny rozkłada się na etapy: rozprowadzenie przed tynkami, rozdzielnica, a osprzęt i lampy po malowaniu. Termin każdego etapu ustalamy na starcie.",
  },
  {
    q: "Czy dostanę protokół z pomiarów?",
    a: "Tak. Po skończonej instalacji mierzę każdy obwód i różnicówki, opisuję rozdzielnicę i zostawiam protokół. Przyda się do odbioru budynku, do banku i do ubezpieczyciela.",
  },
  {
    q: "Gdzie pracujesz?",
    a: "We Wrocławiu i okolicy: Długołęka, Kobierzyce, Siechnice, Czernica, Kąty Wrocławskie, Miękinia, Oleśnica, Oława, Trzebnica. Dalej też, przy większym zleceniu.",
  },
];

const PREVIEW = ["kuchnia-oswietlenie", "rozdzielnica-duza", "dom-wieczorem", "korytarz-trasy-kablowe", "salon-antresola", "rozprowadzenie-silikaty", "antresola-oswietlenie"];

export default function Home() {
  const preview = PREVIEW.map((slug) => photos.find((p) => p.slug === slug)!);
  return (
    <Layout>
      <SeoHead description={site.description} path="/" faq={FAQ} />

      <section class={`${styles.hero} on-dark`}>
        <div class={`container ${styles.heroGrid}`}>
          <div class={styles.heroText}>
            <h1 class={styles.h1}>
              <span class={styles.h1Main}>
                <span class={styles.signal}>230 V, 50 Hz.</span> Reszta to moja robota.
              </span>
              <span class={styles.h1Sub}>Elektryk i teletechnik, Wrocław</span>
            </h1>
            <p class={styles.lead}>
              Instalacje elektryczne, rozdzielnice i pomiary, a do tego alarmy, monitoring, domofony i sieć w domu. Dla Ciebie, gdy budujesz albo
              remontujesz, i dla deweloperów, którzy potrzebują tego samego standardu w każdym lokalu.
            </p>
            <div class="btn-row">
              <a class="btn btn-signal" href={site.phoneHref}>
                <Icon name="phone" />
                Zadzwoń: <span class="nowrap">{site.phoneDisplay}</span>
              </a>
              <NavLink class="btn btn-outline" href="/kontakt">
                Wyceń instalację
                <Icon name="arrow" />
              </NavLink>
            </div>
            <p class={styles.hours}>
              <Icon name="clock" size={18} />
              Odbieram {site.hoursShort}
            </p>
            <ul class={styles.chips}>
              <li>Firma od {site.foundingYear} r.</li>
              <li>Uprawnienia SEP</li>
              <li>
                <a href={site.rzetelnaFirmaUrl} rel="noopener" target="_blank">
                  Rzetelna Firma
                </a>
              </li>
              <li>Wrocław i okolice</li>
            </ul>
          </div>
          <HeroScope />
        </div>
      </section>
      <WaveEdge from="var(--ink)" to="var(--white)" />

      <section class="section" aria-labelledby="who-title">
        <div class="container">
          <div class="section-head">
            <h2 id="who-title">Dla kogo pracuję</h2>
            <p class="lead">Ta sama staranność, inna rozmowa. Wybierz, co bardziej pasuje do Twojej budowy.</p>
          </div>
          <div class={styles.audiences}>
            <NavLink href="/dla-domu" class={styles.audience} data-reveal>
              <Photo slug="kuchnia-oswietlenie" sizes="(max-width: 860px) 100vw, 580px" alt="" />
              <div class={styles.audienceText}>
                <span class={styles.audienceIcon}>
                  <Icon name="house" />
                </span>
                <h3>Dom i mieszkanie</h3>
                <p>Budujesz, kupiłeś mieszkanie od dewelopera albo remontujesz stare. Rozplanujemy gniazda pod meble, zanim ktoś zacznie kuć.</p>
                <span class={styles.more}>
                  Dla domu <Icon name="arrow" size={20} />
                </span>
              </div>
            </NavLink>
            <NavLink href="/dla-deweloperow" class={`${styles.audience} ${styles.audienceDark}`} data-reveal>
              <Photo slug="korytarz-trasy-kablowe" sizes="(max-width: 860px) 100vw, 580px" alt="" />
              <div class={styles.audienceText}>
                <span class={styles.audienceIcon}>
                  <Icon name="building" />
                </span>
                <h3>Deweloperzy i generalni wykonawcy</h3>
                <p>Kilka domów, segmentów albo lokali naraz. Harmonogram pod Twoją budowę, powtarzalny standard i dokumentacja do odbioru.</p>
                <span class={styles.more}>
                  Dla deweloperów <Icon name="arrow" size={20} />
                </span>
              </div>
            </NavLink>
          </div>
        </div>
      </section>

      <section class="section section-paper" aria-labelledby="el-title">
        <div class="container">
          <div class={styles.split}>
            <div class="section-head">
              <h2 id="el-title">Instalacje elektryczne</h2>
              <p class="lead">Wszystko od przyłącza do ostatniego gniazdka. Jedna osoba odpowiada za całość, więc nie ma przerzucania winy.</p>
            </div>
            <NavLink class="link" href="/instalacje-elektryczne">
              Więcej o instalacjach
            </NavLink>
          </div>
          <ServiceList items={services.elektryka} />
        </div>
      </section>

      <WaveEdge from="var(--paper)" to="var(--ink)" ribbon={false} />
      <section class="section section-dark" aria-labelledby="tt-title">
        <div class="container">
          <div class={styles.split}>
            <div class="section-head">
              <h2 id="tt-title">Teletechnika</h2>
              <p class="lead">
                Alarmy, kamery, domofony, sieć i smart home. Przewody niskoprądowe idą razem z elektryką, w tych samych bruzdach i z tym samym planem.
              </p>
            </div>
            <NavLink class="link" href="/teletechnika">
              Więcej o teletechnice
            </NavLink>
          </div>
          <ServiceList
            items={services.teletechnika}
            dark
            cta={{ title: "Nie ma tu Twojej sprawy?", text: "Opowiedz, co trzeba zrobić. Od razu powiem, czy to moja robota.", label: "Zapytaj", href: "/kontakt" }}
          />
        </div>
      </section>
      <WaveEdge from="var(--ink)" to="var(--white)" />

      <section class="section" aria-labelledby="process-title">
        <div class="container">
          <div class="section-head">
            <h2 id="process-title">Jak wygląda zlecenie</h2>
            <p class="lead">Jeden przewód, cztery kroki. Na każdym etapie wiesz, co będzie dalej.</p>
          </div>
          <ProcessCable steps={HOME_STEPS} />
        </div>
      </section>

      <AwariaStrip />

      <section class="section" aria-labelledby="work-title">
        <div class="container">
          <div class={styles.split}>
            <div class="section-head">
              <h2 id="work-title">Z ostatnich budów</h2>
              <p class="lead">Od bruzd w stanie surowym po gotowe oświetlenie. Zdjęcia z moich realizacji, bez stockowych kuchni.</p>
            </div>
            <NavLink class="link" href="/realizacje">
              Wszystkie realizacje
            </NavLink>
          </div>
          <Gallery photos={preview} />
        </div>
      </section>

      <section class="section section-paper" aria-labelledby="me-title">
        <div class={`container ${styles.me}`}>
          <div class={styles.meText}>
            <h2 id="me-title">Krzysztof, właściciel ElTech</h2>
            <p class="lead">
              Firmę prowadzę od {site.foundingYear} roku. Przyjeżdżam na wycenę, kładę przewody, składam rozdzielnicę i robię pomiary, więc wiem, co
              jest w każdej ścianie, którą zamykam.
            </p>
            <p>
              Lubię, gdy w rozdzielnicy jest porządek, a każdy obwód ma opis.
            </p>
            <NavLink class="link" href="/o-firmie">
              Więcej o mnie i firmie
            </NavLink>
          </div>
          <ul class={styles.facts}>
            <For
              each={[
                { k: "Od " + site.foundingYear + " r.", v: "własna firma, wpis w CEIDG" },
                { k: "SEP", v: "uprawnienia elektryczne" },
                { k: "Rzetelna Firma", v: "w programie od lutego 2025" },
                { k: "Pon.–sob.", v: "odbieram telefon od 7:30" },
              ]}
            >
              {(f) => (
                <li data-reveal>
                  <strong>{f.k}</strong>
                  <span>{f.v}</span>
                </li>
              )}
            </For>
          </ul>
        </div>
      </section>

      <Reviews />

      <section class="section" aria-label="Najczęstsze pytania">
        <div class="container">
          <Faq items={FAQ} />
        </div>
      </section>

      <CallBand />
    </Layout>
  );
}
