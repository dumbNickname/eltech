import BoardDemo from "~/components/BoardDemo";
import CallBand from "~/components/CallBand";
import Checklist, { RelatedLinks } from "~/components/Checklist";
import Faq from "~/components/Faq";
import Layout from "~/components/Layout";
import PageHero from "~/components/PageHero";
import Photo from "~/components/Photo";
import SeoHead, { type FaqItem } from "~/components/SeoHead";
import page from "~/styles/page.module.css";

const TITLE = "Rozdzielnice elektryczne Wrocław: wymiana i montaż | ElTech";
const DESCRIPTION =
  "Wymiana starej rozdzielnicy (korków) na nową z wyłącznikami różnicowoprądowymi, montaż rozdzielnic w nowych domach i lokalach. Każdy obwód opisany. Wrocław i okolice.";

const BREADCRUMBS = [{ name: "Strona główna", href: "/" }, { name: "Rozdzielnice" }];

const FAQ: FaqItem[] = [
  {
    q: "Czy trzeba wymieniać stare korki na nowe wyłączniki?",
    a: "Bezpieczniki topikowe (korki) chronią przewody, ale nie ludzi. Nowa rozdzielnica z różnicówką wyłącza prąd, gdy płynie on tam, gdzie nie powinien, na przykład przez człowieka. To najtańsza poprawa bezpieczeństwa w starym mieszkaniu.",
  },
  {
    q: "Ile trwa wymiana rozdzielnicy w mieszkaniu?",
    a: "Zwykle jeden dzień, razem z pomiarami. Prąd jest wyłączony tylko na czas przepinania obwodów.",
  },
  {
    q: "Co to jest różnicówka i ile ich potrzeba?",
    a: "Wyłącznik różnicowoprądowy wyłącza obwód przy prądzie upływu, typowo 30 mA. W domu dzielę obwody na kilka różnicówek, żeby jedna usterka nie gasiła wszystkiego.",
  },
  {
    q: "Mam często wybijającą różnicówkę. Co z tym zrobić?",
    a: "Zwykle winne jest jedno urządzenie albo zawilgocony obwód, na przykład gniazdo na zewnątrz. Odłączam obwody po kolei i mierzę izolację, aż znajdę przyczynę.",
  },
];

export default function Rozdzielnice() {
  return (
    <Layout>
      <SeoHead
        title={TITLE}
        description={DESCRIPTION}
        path="/rozdzielnice"
        breadcrumbs={BREADCRUMBS}
        faq={FAQ}
        service={{ name: "Rozdzielnice elektryczne", serviceType: "Montaż i wymiana rozdzielnic elektrycznych" }}
      />

      <PageHero
        breadcrumbs={BREADCRUMBS}
        title="Rozdzielnice: porządek, który widać"
        lead="Wymieniam stare tablice z korkami na rozdzielnice z różnicówkami i składam nowe w domach i lokalach. Każdy obwód ma opis, każdy przewód swoje miejsce."
        facts={["Wymiana korków", "Różnicówki na grupy obwodów", "Opis każdego obwodu"]}
        secondary={{ label: "Wyceń rozdzielnicę", href: "/kontakt" }}
        aside={<Photo slug="rozdzielnica-duza" sizes="(max-width: 900px) 100vw, 500px" eager />}
      />

      <section class="section section-paper" aria-labelledby="demo-title">
        <div class="container">
          <div class="section-head">
            <h2 id="demo-title">Pstryknij i zobacz, po co są opisy</h2>
            <p class="lead">
              Tak wygląda uproszczona rozdzielnica w domu. Wyłącz obwód, wybij różnicówkę przyciskiem T albo zgaś wszystko wyłącznikiem głównym.
            </p>
          </div>
          <BoardDemo />
        </div>
      </section>

      <section class="section" aria-labelledby="how-title">
        <div class={`container ${page.twoCol}`}>
          <div class={page.stack}>
            <h2 id="how-title">Jak składam rozdzielnicę</h2>
            <Checklist
              items={[
                { title: "Obudowa z zapasem", text: "Wolne miejsca na przyszłe obwody: ładowarkę, pompę ciepła, fotowoltaikę." },
                { title: "Różnicówki na grupy", text: "Kuchnia, łazienka i zewnętrzne gniazda nie siedzą na jednej różnicówce z całym domem." },
                { title: "Ochrona przepięciowa", text: "Ogranicznik przepięć w rozdzielnicy, bo burza potrafi zabrać elektronikę z całego domu." },
                { title: "Opis i schemat", text: "Każdy wyłącznik podpisany, schemat w drzwiczkach. Wiadomo, co wyłączyć przed wierceniem." },
              ]}
            />
          </div>
          <div>
            <Photo class={`${page.photo} ${page.photo4x3}`} slug="rozdzielnica-mieszkaniowa" sizes="(max-width: 900px) 100vw, 560px" />
            <p class={page.caption}>Obudowa na miejscu, korytka do podłogi, przewody czekają na podłączenie.</p>
          </div>
        </div>
      </section>

      <section class="section section-paper" aria-label="Najczęstsze pytania">
        <div class="container">
          <Faq items={FAQ} title="Pytania o rozdzielnice" />
        </div>
      </section>

      <section class="section" aria-labelledby="more-title">
        <div class="container">
          <div class="section-head">
            <h2 id="more-title">Zobacz też</h2>
          </div>
          <RelatedLinks
            items={[
              { label: "Pomiary elektryczne", href: "/pomiary-elektryczne" },
              { label: "Instalacje elektryczne", href: "/instalacje-elektryczne" },
              { label: "Dla domu", href: "/dla-domu" },
            ]}
          />
        </div>
      </section>

      <CallBand title="Masz jeszcze korki w przedpokoju?" />
    </Layout>
  );
}
