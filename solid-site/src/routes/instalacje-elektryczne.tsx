import CallBand from "~/components/CallBand";
import Checklist, { RelatedLinks } from "~/components/Checklist";
import Faq from "~/components/Faq";
import Layout from "~/components/Layout";
import PageHero from "~/components/PageHero";
import Photo from "~/components/Photo";
import SeoHead, { type FaqItem } from "~/components/SeoHead";
import ServiceList from "~/components/ServiceList";
import services from "~/data/services.json";
import page from "~/styles/page.module.css";

const TITLE = "Instalacje elektryczne Wrocław: nowe, wymiana, modernizacja | ElTech";
const DESCRIPTION =
  "Nowe instalacje elektryczne w domach i mieszkaniach, wymiana starej instalacji aluminiowej, rozdzielnice, oświetlenie, maty grzewcze i podłączenie AGD. Wrocław i okolice. Tel. 601 374 742.";

const BREADCRUMBS = [{ name: "Strona główna", href: "/" }, { name: "Instalacje elektryczne" }];

const FAQ: FaqItem[] = [
  {
    q: "Kiedy elektryk powinien wejść na budowę domu?",
    a: "Rozprowadzenie przewodów robię po stanie surowym zamkniętym, przed tynkami i wylewkami. Wcześniej, na etapie fundamentów, warto pomyśleć o przepuście pod przyłącze i kabel do bramy.",
  },
  {
    q: "Czy pracujesz z projektu, czy bez?",
    a: "Z projektu, jeśli jest. Jeśli nie ma, rozrysujemy razem punkty i obwody na rzucie, a ja dobiorę przekroje i zabezpieczenia.",
  },
  {
    q: "Jakie materiały montujesz?",
    a: "Przewody miedziane, osprzęt i aparaturę modułową sprawdzonych producentów. Osprzęt (gniazda, łączniki) wybierasz Ty, a ja doradzę, co się sprawdza.",
  },
  {
    q: "Czy wymiana instalacji w bloku wymaga zgody spółdzielni?",
    a: "Instalacja w lokalu, za licznikiem, to Twoja sprawa. Zmiany w linii przed licznikiem albo zwiększenie mocy uzgadnia się ze spółdzielnią lub wspólnotą i z dostawcą prądu. Powiem, co trzeba załatwić.",
  },
];

export default function InstalacjeElektryczne() {
  return (
    <Layout>
      <SeoHead
        title={TITLE}
        description={DESCRIPTION}
        path="/instalacje-elektryczne"
        breadcrumbs={BREADCRUMBS}
        faq={FAQ}
        service={{ name: "Instalacje elektryczne", serviceType: "Instalacje elektryczne" }}
      />

      <PageHero
        breadcrumbs={BREADCRUMBS}
        title="Instalacje elektryczne we Wrocławiu"
        lead="Nowe instalacje w domach i mieszkaniach, wymiana starych, rozdzielnice i oświetlenie. Od planu obwodów do pomiarów i protokołu."
        facts={["Domy i mieszkania", "Nowe i modernizacje", "Pomiary i protokół"]}
        secondary={{ label: "Wyceń instalację", href: "/kontakt" }}
        aside={<Photo slug="rozprowadzenie-silikaty" sizes="(max-width: 900px) 100vw, 500px" eager />}
      />

      <section class="section" aria-labelledby="list-title">
        <div class="container">
          <div class="section-head">
            <h2 id="list-title">Zakres prac</h2>
          </div>
          <ServiceList variant="rows" items={services.elektryka.map((s) => (s.href === "/instalacje-elektryczne" ? { ...s, href: undefined } : s))} />
        </div>
      </section>

      <section class="section section-paper" aria-labelledby="new-title">
        <div class={`container ${page.twoCol}`}>
          <div class={page.stack}>
            <h2 id="new-title">Nowa instalacja w domu</h2>
            <p>
              Zaczynam od planu: gdzie stoją meble, gdzie będzie płyta, pralka, telewizor i biurko. Do tego dobieram obwody, przekroje przewodów i
              zabezpieczenia. Potem bruzdy, puszki na jednej wysokości i przewody prowadzone w pionie i poziomie, żeby za kilka lat dało się
              bezpiecznie wiercić.
            </p>
            <Checklist
              items={[
                { title: "Osobne obwody", text: "Kuchnia, łazienka, pralka, płyta indukcyjna i oświetlenie mają własne zabezpieczenia." },
                { title: "Różnicówki na grupy obwodów", text: "Jedna usterka nie wyłącza całego domu." },
                { title: "Zewnątrz też", text: "Oświetlenie elewacji i wjazdu, gniazda w ogrodzie, zasilanie bramy kablem w ziemi." },
                { title: "Na koniec pomiary", text: "Każdy obwód zmierzony, rozdzielnica opisana, protokół dla Ciebie." },
              ]}
            />
          </div>
          <div>
            <Photo class={`${page.photo} ${page.photo4x3}`} slug="dom-wieczorem" sizes="(max-width: 900px) 100vw, 560px" />
            <p class={page.caption}>Dom jednorodzinny: instalacja od stanu surowego, z oświetleniem elewacji, wiaty i wjazdu.</p>
          </div>
        </div>
      </section>

      <section class="section" aria-labelledby="old-title">
        <div class={`container ${page.twoCol}`}>
          <div>
            <Photo class={`${page.photo} ${page.photo4x3}`} slug="poddasze-rozprowadzenie" sizes="(max-width: 900px) 100vw, 560px" />
          </div>
          <div class={page.stack}>
            <h2 id="old-title">Wymiana starej instalacji</h2>
            <p>
              W wielu blokach i kamienicach we Wrocławiu dalej są przewody aluminiowe, dwie żyły bez przewodu ochronnego i bezpieczniki topikowe.
              Taka instalacja nie była liczona na płytę indukcyjną, piekarnik, zmywarkę i pralkę naraz. Grzeje się na połączeniach i nie chroni
              przed porażeniem.
            </p>
            <p>
              Przy wymianie prowadzę nowe przewody miedziane z żyłą ochronną, montuję nową rozdzielnicę z różnicówkami i robię pomiary. Jeśli nie
              wiesz, czy wymiana jest potrzebna, zacznijmy od pomiarów: powiem, co jest do zrobienia od razu, a co może poczekać.
            </p>
          </div>
        </div>
      </section>

      <section class="section section-paper" aria-label="Najczęstsze pytania">
        <div class="container">
          <Faq items={FAQ} title="Pytania o instalacje elektryczne" />
        </div>
      </section>

      <section class="section" aria-labelledby="more-title">
        <div class="container">
          <div class="section-head">
            <h2 id="more-title">Zobacz też</h2>
          </div>
          <RelatedLinks
            items={[
              { label: "Rozdzielnice", href: "/rozdzielnice" },
              { label: "Pomiary elektryczne", href: "/pomiary-elektryczne" },
              { label: "Teletechnika", href: "/teletechnika" },
              { label: "Dla domu", href: "/dla-domu" },
            ]}
          />
        </div>
      </section>

      <CallBand />
    </Layout>
  );
}
