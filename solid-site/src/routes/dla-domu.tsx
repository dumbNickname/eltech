import AwariaStrip from "~/components/AwariaStrip";
import CallBand from "~/components/CallBand";
import Checklist, { RelatedLinks } from "~/components/Checklist";
import Faq from "~/components/Faq";
import Layout from "~/components/Layout";
import PageHero from "~/components/PageHero";
import Photo from "~/components/Photo";
import ProcessCable from "~/components/ProcessCable";
import SeoHead, { type FaqItem } from "~/components/SeoHead";
import ServiceList from "~/components/ServiceList";
import { HOME_STEPS } from "~/data/steps";
import page from "~/styles/page.module.css";

const TITLE = "Elektryk do domu i mieszkania, Wrocław | ElTech";
const DESCRIPTION =
  "Instalacja elektryczna w nowym domu, wymiana starej instalacji w mieszkaniu, rozdzielnica, oświetlenie, alarm i domofon. Wrocław i okolice, wycena na piśmie. Tel. 601 374 742.";

const BREADCRUMBS = [{ name: "Strona główna", href: "/" }, { name: "Dla domu" }];

const FAQ: FaqItem[] = [
  {
    q: "Kupiłem mieszkanie od dewelopera. Czy warto coś zmieniać w instalacji?",
    a: "Często tak: deweloperski standard to zwykle za mało gniazd w kuchni i przy biurku, brak przewodu pod lampę nad stołem i jedna różnicówka na całość. Najlepiej zrobić to przed gładziami i malowaniem.",
  },
  {
    q: "Mam w bloku starą aluminiową instalację. Czy trzeba ją wymieniać?",
    a: "Jeśli są przewody aluminiowe, dwie żyły bez przewodu ochronnego i bezpieczniki topikowe, to wymiana jest rozsądna, zwłaszcza pod płytę indukcyjną, piekarnik i pralkę. Najpierw mogę zrobić pomiary i powiedzieć, w jakim jest stanie.",
  },
  {
    q: "Czy da się wymienić instalację bez skuwania całego mieszkania?",
    a: "Częściowo tak: wykorzystuję istniejące trasy, listwy i sufity podwieszane. Bruzdy i tak będą, ale tylko tam, gdzie muszą. Najmniej kłopotu jest przy remoncie, kiedy ściany i tak są do poprawki.",
  },
  {
    q: "Czy zrobisz też alarm, kamery i domofon?",
    a: "Tak. Najtaniej wychodzi, gdy przewody pod teletechnikę idą razem z elektryką. Wtedy nie ma drugiej ekipy i drugiego kucia.",
  },
];

const HOME_SERVICES = [
  { icon: "plug", title: "Nowy dom od stanu surowego", text: "Plan gniazd i obwodów, przewody, rozdzielnica, osprzęt i pomiary na koniec." },
  { icon: "refresh", title: "Wymiana instalacji w mieszkaniu", text: "Stare aluminium i korki zamieniam na miedź, różnicówki i opisaną rozdzielnicę." },
  { icon: "board", title: "Nowa rozdzielnica", text: "Zamiast bezpieczników topikowych: wyłączniki, różnicówki i opis każdego obwodu." },
  { icon: "bulb", title: "Oświetlenie", text: "Oczka, szynoprzewody, taśmy LED, lampy nad stołem, oświetlenie ogrodu i wjazdu." },
  { icon: "appliance", title: "Podłączenie AGD", text: "Płyta indukcyjna, piekarnik, zmywarka, pralka. Z osobnym obwodem, gdy trzeba." },
  { icon: "heat", title: "Maty grzewcze", text: "Ogrzewanie podłogowe w łazience i ogrzewanie elektryczne, z termostatem." },
  { icon: "shield", title: "Alarm i monitoring", text: "Czujki, kamery i podgląd w telefonie. Przewody schowane w ścianach." },
  { icon: "intercom", title: "Domofon i wideodomofon", text: "Przy furtce, z otwieraniem bramy, połączony z telefonem, jeśli chcesz." },
  { icon: "network", title: "Sieć w domu", text: "Skrętka do pokoi, punkty pod Wi-Fi i telewizor, mała szafka teletechniczna." },
];

export default function DlaDomu() {
  return (
    <Layout>
      <SeoHead
        title={TITLE}
        description={DESCRIPTION}
        path="/dla-domu"
        breadcrumbs={BREADCRUMBS}
        faq={FAQ}
        service={{ name: "Instalacje elektryczne w domach i mieszkaniach", serviceType: "Instalacje elektryczne" }}
      />

      <PageHero
        breadcrumbs={BREADCRUMBS}
        title="Elektryk do domu i mieszkania"
        lead="Budujesz dom, kupiłeś mieszkanie albo remontujesz stare. Przyjadę, zobaczę, powiem po ludzku, co warto zrobić, i dam cenę na piśmie."
        facts={["Wycena na piśmie", "Plan gniazd przed kuciem", "Sprzątam po sobie", "Protokół z pomiarów"]}
        secondary={{ label: "Jak się przygotować do wyceny", href: "/kontakt" }}
        aside={<Photo slug="kuchnia-oswietlenie" sizes="(max-width: 900px) 100vw, 500px" eager />}
      />

      <section class="section" aria-labelledby="what-title">
        <div class="container">
          <div class="section-head">
            <h2 id="what-title">Co mogę zrobić w Twoim domu</h2>
            <p class="lead">Prąd i teletechnika w jednych rękach. Nie musisz szukać osobno elektryka, alarmowca i kogoś od sieci.</p>
          </div>
          <ServiceList items={HOME_SERVICES} variant="rows" />
        </div>
      </section>

      <section class="section section-paper" aria-labelledby="plan-title">
        <div class={`container ${page.twoCol}`}>
          <div class={page.stack}>
            <h2 id="plan-title">Gniazdka tam, gdzie staną meble</h2>
            <p class="lead">Najwięcej nerwów w nowym domu kosztuje gniazdko za szafą i brak przewodu nad stołem. Dlatego zaczynamy od planu.</p>
            <Checklist
              items={[
                { title: "Przejdziemy razem przez pomieszczenia", text: "Z projektem wnętrz albo z kartką, na której narysujesz, gdzie stanie łóżko, biurko i telewizor." },
                { title: "Obwody z głową", text: "Kuchnia, łazienka, pralka i płyta osobno. Światło na innych obwodach niż gniazda, żeby awaria nie gasiła całego domu." },
                { title: "Zapas na przyszłość", text: "Wolne miejsce w rozdzielnicy i przewód tam, gdzie kiedyś może stanąć ładowarka albo pompa ciepła." },
                { title: "Zdjęcia ścian przed tynkiem", text: "Zanim tynkarze zakryją przewody, robię zdjęcia tras. Wiercisz potem bez zgadywania." },
              ]}
            />
          </div>
          <div>
            <Photo class={`${page.photo} ${page.photo4x3}`} slug="rozprowadzenie-ceramika" sizes="(max-width: 900px) 100vw, 560px" />
            <p class={page.caption}>Puszki przy podłodze, tam, gdzie stanie szafka RTV. Ustalone przed bruzdowaniem, nie po.</p>
          </div>
        </div>
      </section>

      <section class="section" aria-labelledby="process-title">
        <div class="container">
          <div class="section-head">
            <h2 id="process-title">Jak to wygląda krok po kroku</h2>
            <p class="lead">Od telefonu do protokołu. Bez niespodzianek na fakturze.</p>
          </div>
          <ProcessCable steps={HOME_STEPS} />
        </div>
      </section>

      <AwariaStrip />

      <section class="section" aria-label="Najczęstsze pytania">
        <div class="container">
          <Faq items={FAQ} title="Pytania od właścicieli domów i mieszkań" />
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
              { label: "Rozdzielnice", href: "/rozdzielnice" },
              { label: "Teletechnika", href: "/teletechnika" },
              { label: "Realizacje", href: "/realizacje" },
            ]}
          />
        </div>
      </section>

      <CallBand title="Budujesz albo remontujesz?" />
    </Layout>
  );
}
