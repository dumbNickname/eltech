import CallBand from "~/components/CallBand";
import Checklist from "~/components/Checklist";
import Layout from "~/components/Layout";
import PageHero from "~/components/PageHero";
import Photo from "~/components/Photo";
import SeoHead from "~/components/SeoHead";
import site from "~/data/site.json";
import page from "~/styles/page.module.css";
import styles from "./o-firmie.module.css";

const TITLE = "O firmie: Krzysztof Rosochacki, elektryk z Wrocławia | ElTech";
const DESCRIPTION =
  "ElTech to firma Krzysztofa Rosochackiego: instalacje elektryczne i teletechniczne we Wrocławiu od 2021 roku. Uprawnienia SEP, członek programu Rzetelna Firma.";

const BREADCRUMBS = [{ name: "Strona główna", href: "/" }, { name: "O firmie" }];

export default function OFirmie() {
  return (
    <Layout>
      <SeoHead title={TITLE} description={DESCRIPTION} path="/o-firmie" breadcrumbs={BREADCRUMBS} pageType="AboutPage" />

      <PageHero
        breadcrumbs={BREADCRUMBS}
        title="Cześć, jestem Krzysztof"
        lead="Prowadzę ElTech, firmę od instalacji elektrycznych i teletechnicznych we Wrocławiu. Kiedy dzwonisz, rozmawiasz ze mną, a nie z biurem."
        facts={[`Firma od ${site.foundingYear} r.`, "Uprawnienia SEP", "Rzetelna Firma"]}
        secondary={{ label: "Kontakt", href: "/kontakt" }}
        aside={
          <div class={styles.portrait}>
            <span class="todo">[do uzupełnienia: zdjęcie Krzysztofa, najlepiej przy rozdzielnicy albo z psami]</span>
          </div>
        }
      />

      <section class="section" aria-labelledby="story-title">
        <div class={`container ${page.twoCol}`}>
          <div class={page.stack}>
            <h2 id="story-title">Jak pracuję</h2>
            <p>
              W zawodzie jestem od <span class="todo">[do uzupełnienia: rok albo liczba lat]</span>. Własną firmę założyłem w październiku{" "}
              {site.foundingYear} roku. Robię domy jednorodzinne, mieszkania i inwestycje deweloperskie, głównie we Wrocławiu i w powiecie
              wrocławskim.
            </p>
            <p>
              Sam przyjeżdżam na wycenę, prowadzę robotę od pierwszej bruzdy i sam robię pomiary. Dzięki temu wiem, co jest w każdej ścianie,
              którą zamykam, i nie muszę nikomu tłumaczyć, co miało być.
            </p>
            <p>
              Najbardziej lubię moment, kiedy rozdzielnica jest złożona, każdy obwód opisany, a pomiary wychodzą czysto. Porządek w rozdzielnicy
              mówi więcej o elektryku niż jakakolwiek reklama.
            </p>
          </div>
          <div>
            <Photo class={`${page.photo} ${page.photo4x3}`} slug="rozdzielnica-duza" sizes="(max-width: 900px) 100vw, 560px" />
          </div>
        </div>
      </section>

      <section class="section section-paper" aria-labelledby="promise-title">
        <div class={`container ${page.twoCol}`}>
          <div class={page.stack}>
            <h2 id="promise-title">Na co możesz liczyć</h2>
            <p class="lead">Kilka zasad, których się trzymam na każdej budowie.</p>
          </div>
          <Checklist
            items={[
              { title: "Odbieram telefon", text: `${site.hoursShort}. Jeśli nie odbiorę, oddzwonię.` },
              { title: "Cena na piśmie", text: "Rozpisana na pozycje, zanim zacznę. Dodatkowe prace tylko po uzgodnieniu." },
              { title: "Porządek", text: "Opisane obwody, przewody w pionie i poziomie, posprzątane po robocie." },
              { title: "Dokumenty", text: `Faktura, protokół z pomiarów, firma w CEIDG pod NIP ${site.nip}.` },
            ]}
          />
        </div>
      </section>

      <section class={`section section-dark ${styles.after}`} aria-labelledby="after-title">
        <div class={`container ${styles.afterGrid}`}>
          <h2 id="after-title">Po robocie</h2>
          <p>
            Na rękach mam wilki i las, więc jeśli zobaczysz elektryka z tatuażami, to pewnie ja. W domu czekają dwa stare psy, które pilnują, żebym
            wracał na czas. Na budowie leci techno: rytm równy jak sinusoida w gniazdku.
          </p>
        </div>
      </section>

      <section class="section" aria-labelledby="facts-title">
        <div class="container">
          <div class="section-head">
            <h2 id="facts-title">Dane firmy</h2>
          </div>
          <table class={page.table}>
            <tbody>
              <tr>
                <th scope="row">Nazwa</th>
                <td>{site.legalName}, instalacje elektryczne i teletechniczne</td>
              </tr>
              <tr>
                <th scope="row">Adres</th>
                <td>
                  {site.address.street}, {site.address.postalCode} {site.address.city}
                </td>
              </tr>
              <tr>
                <th scope="row">NIP / REGON</th>
                <td>
                  {site.nip} / {site.regon}
                </td>
              </tr>
              <tr>
                <th scope="row">Działalność od</th>
                <td>15 października {site.foundingYear} r., wpis w CEIDG</td>
              </tr>
              <tr>
                <th scope="row">Rzetelna Firma</th>
                <td>
                  W programie od 12 lutego 2025 r.{" "}
                  <a class="link" href={site.rzetelnaFirmaUrl} rel="noopener" target="_blank">
                    Zobacz certyfikat
                  </a>
                </td>
              </tr>
              <tr>
                <th scope="row">Uprawnienia</th>
                <td>
                  <span class="todo">[do uzupełnienia: świadectwa kwalifikacyjne SEP, rodzaj i zakres]</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <CallBand title="Porozmawiajmy o Twojej budowie" />
    </Layout>
  );
}
