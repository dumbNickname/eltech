import CallBand from "~/components/CallBand";
import Gallery from "~/components/Gallery";
import Layout from "~/components/Layout";
import PageHero from "~/components/PageHero";
import Photo from "~/components/Photo";
import SeoHead from "~/components/SeoHead";
import photos from "~/data/photos.json";
import site from "~/data/site.json";

const TITLE = "Realizacje: instalacje elektryczne we Wrocławiu i okolicy | ElTech";
const DESCRIPTION =
  "Zdjęcia z moich realizacji: rozprowadzenie przewodów w stanie surowym, rozdzielnice, kable ziemne i gotowe oświetlenie w domach jednorodzinnych pod Wrocławiem.";

const BREADCRUMBS = [{ name: "Strona główna", href: "/" }, { name: "Realizacje" }];

// Ordered so the 3-column grid (tall photos take two rows) ends flat: 15 cells, 5 rows.
const ORDER = [
  "kuchnia-oswietlenie",
  "rozdzielnica-duza",
  "dom-wieczorem",
  "salon-antresola",
  "korytarz-trasy-kablowe",
  "antresola-oswietlenie",
  "rozdzielnica-mieszkaniowa",
  "poddasze-rozprowadzenie",
  "wykop-kabel-ziemny",
  "rozprowadzenie-silikaty",
  "rozprowadzenie-ceramika",
];

export default function Realizacje() {
  return (
    <Layout>
      <SeoHead title={TITLE} description={DESCRIPTION} path="/realizacje" breadcrumbs={BREADCRUMBS} pageType="CollectionPage" />

      <PageHero
        breadcrumbs={BREADCRUMBS}
        title="Realizacje"
        lead="Zdjęcia z moich budów pod Wrocławiem: od bruzd w stanie surowym po gotowe oświetlenie. Kliknij zdjęcie, żeby je powiększyć."
        secondary={{ label: "Zapytaj o termin", href: "/kontakt" }}
        aside={<Photo slug="salon-antresola" sizes="(max-width: 900px) 100vw, 500px" eager />}
      />

      <section class="section" aria-labelledby="gallery-title">
        <div class="container">
          <div class="section-head">
            <h2 id="gallery-title">Od bruzd do gotowego światła</h2>
            <p class="lead">
              Gotowe wnętrza i oświetlenie, rozdzielnice, przewody w stanie surowym i kable w ziemi. Więcej zdjęć i opinii znajdziesz na moim{" "}
              <a class="link" href={site.googlePlaceUrl} rel="noopener" target="_blank">
                profilu w Mapach Google
              </a>
              .
            </p>
          </div>
          <Gallery photos={ORDER.map((slug) => photos.find((p) => p.slug === slug)!)} />
        </div>
      </section>

      <CallBand title="Chcesz, żeby Twoja budowa też tu trafiła?" />
    </Layout>
  );
}
