import CallBand from "~/components/CallBand";
import { RelatedLinks } from "~/components/Checklist";
import Faq from "~/components/Faq";
import Layout from "~/components/Layout";
import PageHero from "~/components/PageHero";
import Photo from "~/components/Photo";
import ProcessCable from "~/components/ProcessCable";
import SeoHead, { type FaqItem } from "~/components/SeoHead";
import { DEV_STEPS } from "~/data/steps";
import site from "~/data/site.json";
import page from "~/styles/page.module.css";

const TITLE = "Instalacje elektryczne dla deweloperów, Wrocław | ElTech";
const DESCRIPTION =
  "Instalacje elektryczne i teletechniczne w inwestycjach deweloperskich: domy szeregowe, bliźniaki, małe budynki wielorodzinne. Wycena z projektu, praca etapami, pomiary i dokumentacja. Wrocław i okolice.";

const BREADCRUMBS = [{ name: "Strona główna", href: "/" }, { name: "Dla deweloperów" }];

const FAQ: FaqItem[] = [
  {
    q: "Jakiej wielkości inwestycje bierzesz?",
    a: "Domy jednorodzinne w zabudowie szeregowej i bliźniaczej, osiedla kilku domów i małe budynki wielorodzinne. Przy większym zleceniu od razu powiem, ile lokali mogę zrobić w Twoim terminie.",
  },
  {
    q: "Czy wyceniasz na podstawie projektu?",
    a: "Tak. Przyślij projekt branżowy elektryki i teletechniki albo rzuty z zestawieniem punktów. Wycenę rozpisuję na etapy i na lokal, żeby łatwo było ją porównać i rozliczać.",
  },
  {
    q: "Co dostaję przy odbiorze?",
    a: "Protokoły pomiarów dla każdego lokalu, opisane rozdzielnice i schematy, a przy zmianach względem projektu także dokumentację powykonawczą.",
  },
  {
    q: "Czy robisz też teletechnikę w budynku?",
    a: "Tak: domofony i wideodomofony, okablowanie strukturalne, przygotowanie pod telewizję i internet, monitoring części wspólnych. Jedna firma na obie branże to mniej koordynacji na budowie.",
  },
];

export default function DlaDeweloperow() {
  return (
    <Layout>
      <SeoHead
        title={TITLE}
        description={DESCRIPTION}
        path="/dla-deweloperow"
        breadcrumbs={BREADCRUMBS}
        faq={FAQ}
        service={{ name: "Instalacje elektryczne i teletechniczne dla deweloperów", serviceType: "Instalacje elektryczne" }}
      />

      <PageHero
        breadcrumbs={BREADCRUMBS}
        title={"Instalacje elektryczne dla\u00a0deweloperów"}
        lead="Kilka domów, segmentów albo lokali naraz. Elektryka i teletechnika z jednej ręki, w Twoim harmonogramie i w tym samym standardzie w każdym lokalu."
        facts={["Wycena z projektu", "Praca etapami", "Elektryka i teletechnika", "Protokoły dla każdego lokalu"]}
        secondary={{ label: "Wyślij projekt do wyceny", href: "/kontakt" }}
        aside={<Photo slug="rozdzielnica-duza" sizes="(max-width: 900px) 100vw, 500px" eager />}
      />

      <section class="section" aria-labelledby="why-title">
        <div class="container">
          <div class="section-head">
            <h2 id="why-title">Co zyskujesz</h2>
            <p class="lead">
              Generalny wykonawca potrzebuje elektryka, który odbiera telefon, przychodzi wtedy, kiedy obiecał, i nie zostawia poprawek na koniec.
            </p>
          </div>
          <ul class={page.stats}>
            <li>
              <strong>1 osoba</strong>
              <span>do kontaktu. Dzwonisz pod {site.phoneDisplay} i rozmawiasz z tym, kto robi instalację.</span>
            </li>
            <li>
              <strong>2 branże</strong>
              <span>elektryka i teletechnika w jednym zleceniu, bez koordynowania dwóch ekip.</span>
            </li>
            <li>
              <strong>1 standard</strong>
              <span>ta sama wysokość puszek, te same trasy i opisy w każdym lokalu.</span>
            </li>
            <li>
              <strong>Protokół</strong>
              <span>z pomiarów dla każdego lokalu, opisane rozdzielnice, zmiany naniesione na projekt.</span>
            </li>
          </ul>
          <p class={page.note}>
            Terminy układam pod Twój harmonogram: rozprowadzenie przed tynkarzami, rozdzielnice po tynkach, osprzęt po malarzach.
          </p>
        </div>
      </section>

      <section class="section section-paper" aria-labelledby="process-title">
        <div class="container">
          <div class="section-head">
            <h2 id="process-title">Jak wygląda współpraca</h2>
            <p class="lead">Od projektu do odbioru, w czterech krokach.</p>
          </div>
          <ProcessCable steps={DEV_STEPS} />
        </div>
      </section>

      <section class="section" aria-labelledby="scope-title">
        <div class={`container ${page.twoCol} ${page.twoColWide}`}>
          <div>
          <div class="section-head">
            <h2 id="scope-title">Zakres w inwestycji</h2>
          </div>
          <table class={page.table}>
            <tbody>
              <tr>
                <th scope="row">Elektryka</th>
                <td>Wewnętrzne linie zasilające, instalacje w lokalach, rozdzielnice mieszkaniowe, oświetlenie części wspólnych i terenu, zasilanie kablem ziemnym.</td>
              </tr>
              <tr>
                <th scope="row">Teletechnika</th>
                <td>Domofony i wideodomofony, okablowanie strukturalne, przygotowanie pod telewizję i internet, monitoring części wspólnych.</td>
              </tr>
              <tr>
                <th scope="row">Pomiary</th>
                <td>Rezystancja izolacji, impedancja pętli zwarcia, ciągłość przewodów ochronnych, test różnicówek. Protokół dla każdego lokalu.</td>
              </tr>
              <tr>
                <th scope="row">Referencje</th>
                <td>
                  <span class="todo">[do uzupełnienia: inwestycje i firmy, dla których pracowałem]</span>
                </td>
              </tr>
            </tbody>
          </table>
          </div>
          <div>
            <Photo class={`${page.photo} ${page.photoTall}`} slug="korytarz-trasy-kablowe" sizes="(max-width: 900px) 100vw, 480px" />
            <p class={page.caption}>Trasy kablowe w korytarzu budynku: równo, w pionie i poziomie, zanim wejdą tynkarze.</p>
          </div>
        </div>
      </section>

      <section class="section section-paper" aria-label="Najczęstsze pytania">
        <div class="container">
          <Faq items={FAQ} title="Pytania od deweloperów i wykonawców" />
        </div>
      </section>

      <section class="section" aria-labelledby="more-title">
        <div class="container">
          <div class="section-head">
            <h2 id="more-title">Zobacz też</h2>
          </div>
          <RelatedLinks
            items={[
              { label: "Instalacje elektryczne", href: "/instalacje-elektryczne" },
              { label: "Teletechnika", href: "/teletechnika" },
              { label: "Pomiary elektryczne", href: "/pomiary-elektryczne" },
              { label: "Realizacje", href: "/realizacje" },
            ]}
          />
        </div>
      </section>

      <CallBand
        title="Masz inwestycję we Wrocławiu albo okolicy?"
        text="Przyślij projekt albo zadzwoń. Powiem, ile lokali zrobię w Twoim terminie, i przygotuję wycenę rozpisaną na etapy."
      />
    </Layout>
  );
}
