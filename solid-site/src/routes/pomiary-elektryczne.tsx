import CallBand from "~/components/CallBand";
import Checklist, { RelatedLinks } from "~/components/Checklist";
import Faq from "~/components/Faq";
import Icon from "~/components/Icon";
import Layout from "~/components/Layout";
import PageHero from "~/components/PageHero";
import SeoHead, { type FaqItem } from "~/components/SeoHead";
import page from "~/styles/page.module.css";
import styles from "./pomiary-elektryczne.module.css";

const TITLE = "Pomiary elektryczne Wrocław, protokół z pomiarów | ElTech";
const DESCRIPTION =
  "Pomiary instalacji elektrycznej we Wrocławiu: rezystancja izolacji, impedancja pętli zwarcia, różnicówki, ciągłość przewodów ochronnych. Protokół do odbioru budynku, banku i ubezpieczyciela.";

// Sample values, typical of a new flat on a TN-S supply. Shown as an example of the protocol, not as a real job.
const SAMPLE = [
  { circuit: "Oświetlenie", device: "B10", riso: "> 500 MΩ", zs: "0,84 Ω" },
  { circuit: "Gniazda kuchnia", device: "B16", riso: "> 500 MΩ", zs: "0,61 Ω" },
  { circuit: "Płyta indukcyjna", device: "C20", riso: "> 500 MΩ", zs: "0,48 Ω" },
  { circuit: "Łazienka", device: "B16", riso: "> 500 MΩ", zs: "0,72 Ω" },
];

const BREADCRUMBS = [{ name: "Strona główna", href: "/" }, { name: "Pomiary elektryczne" }];

const FAQ: FaqItem[] = [
  {
    q: "Jak często trzeba robić pomiary instalacji elektrycznej?",
    a: "Prawo budowlane wymaga sprawdzenia instalacji elektrycznej co najmniej raz na 5 lat, a w budynkach wielorodzinnych i lokalach usługowych zarządca robi to w ramach przeglądów okresowych. Do tego pomiary po każdej nowej instalacji i po większej przeróbce.",
  },
  {
    q: "Kiedy potrzebny jest protokół z pomiarów?",
    a: "Przy odbiorze nowego domu, przy kredycie i odbiorze lokalu, często przy ubezpieczeniu i po szkodzie. Przyda się też przy sprzedaży mieszkania albo przed wynajmem.",
  },
  {
    q: "Ile trwają pomiary w mieszkaniu?",
    a: "W typowym mieszkaniu zwykle kilka godzin. Na czas pomiaru izolacji trzeba na chwilę wyłączyć prąd w obwodach i odłączyć wrażliwe urządzenia.",
  },
  {
    q: "Co jeśli pomiar wyjdzie źle?",
    a: "Dostajesz informację, który obwód i dlaczego. Zwykle to luźne połączenie, zawilgocona puszka albo brak przewodu ochronnego. Powiem, co trzeba naprawić i ile to kosztuje.",
  },
];

export default function Pomiary() {
  return (
    <Layout>
      <SeoHead
        title={TITLE}
        description={DESCRIPTION}
        path="/pomiary-elektryczne"
        breadcrumbs={BREADCRUMBS}
        faq={FAQ}
        service={{ name: "Pomiary elektryczne", serviceType: "Pomiary instalacji elektrycznej" }}
      />

      <PageHero
        breadcrumbs={BREADCRUMBS}
        title="Pomiary elektryczne z protokołem"
        lead="Sprawdzam, czy instalacja jest bezpieczna: izolacja, pętla zwarcia, różnicówki i przewody ochronne. Wynik dostajesz na piśmie."
        facts={["Domy i mieszkania", "Lokale i budynki", "Protokół z wynikami"]}
        secondary={{ label: "Umów pomiary", href: "/kontakt" }}
        aside={
          <figure class={styles.protocol}>
            <figcaption>
              <strong>Protokół z pomiarów</strong>
              <span>Przykład, mieszkanie 3-pokojowe</span>
            </figcaption>
            <table>
              <thead>
                <tr>
                  <th scope="col">Obwód</th>
                  <th scope="col">Izolacja</th>
                  <th scope="col">Pętla Zs</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE.map((row) => (
                  <tr>
                    <th scope="row">
                      {row.circuit} <span>{row.device}</span>
                    </th>
                    <td>{row.riso}</td>
                    <td>{row.zs}</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row">
                    Różnicówka <span>30 mA</span>
                  </th>
                  <td colspan={2}>zadziałała przy 21 mA, w 18 ms</td>
                </tr>
              </tbody>
            </table>
            <p class={styles.verdict}>
              <Icon name="check" size={18} />
              Instalacja nadaje się do eksploatacji
            </p>
          </figure>
        }
      />

      <section class="section" aria-labelledby="what-title">
        <div class={`container ${page.twoCol}`}>
          <div class={page.stack}>
            <h2 id="what-title">Co mierzę</h2>
            <p class="lead">Instalacja może działać latami i dalej być niebezpieczna. Pomiar pokazuje to, czego nie widać.</p>
            <p>
              Uprawnienia: <span class="todo">[do uzupełnienia: rodzaj świadectwa SEP, E i D, grupa 1]</span>
            </p>
          </div>
          <Checklist
            items={[
              { title: "Rezystancja izolacji", text: "Czy przewody nie przebijają do siebie i do ziemi. Zawilgocone puszki i stare izolacje wychodzą tu od razu." },
              { title: "Impedancja pętli zwarcia", text: "Czy przy zwarciu wyłącznik zadziała na czas. Od tego zależy ochrona przed porażeniem." },
              { title: "Wyłączniki różnicowoprądowe", text: "Czy różnicówka wyłącza przy właściwym prądzie i w odpowiednim czasie, a nie tylko po przycisku T." },
              { title: "Ciągłość przewodów ochronnych", text: "Czy żyła ochronna dochodzi do każdego gniazda i do każdej metalowej obudowy." },
              { title: "Uziemienie", text: "Rezystancja uziomu w domach jednorodzinnych." },
            ]}
          />
        </div>
      </section>

      <section class="section section-paper" aria-labelledby="when-title">
        <div class="container">
          <div class="section-head">
            <h2 id="when-title">Kiedy warto zamówić pomiary</h2>
          </div>
          <ul class={page.stats}>
            <li>
              <strong>Co 5 lat</strong>
              <span>okresowe sprawdzenie instalacji, wymagane przez prawo budowlane</span>
            </li>
            <li>
              <strong>Po budowie</strong>
              <span>do odbioru domu i dla banku przy kredycie</span>
            </li>
            <li>
              <strong>Przed zakupem</strong>
              <span>mieszkania z rynku wtórnego, zanim podpiszesz akt</span>
            </li>
            <li>
              <strong>Gdy coś wybija</strong>
              <span>różnicówka bez powodu, grzejące się gniazdo, zapach spalenizny</span>
            </li>
          </ul>
        </div>
      </section>

      <section class="section" aria-label="Najczęstsze pytania">
        <div class="container">
          <Faq items={FAQ} title="Pytania o pomiary" />
        </div>
      </section>

      <section class="section section-paper" aria-labelledby="more-title">
        <div class="container">
          <div class="section-head">
            <h2 id="more-title">Zobacz też</h2>
          </div>
          <RelatedLinks
            items={[
              { label: "Rozdzielnice", href: "/rozdzielnice" },
              { label: "Instalacje elektryczne", href: "/instalacje-elektryczne" },
              { label: "Dla deweloperów", href: "/dla-deweloperow" },
            ]}
          />
        </div>
      </section>

      <CallBand title="Potrzebujesz protokołu z pomiarów?" />
    </Layout>
  );
}
