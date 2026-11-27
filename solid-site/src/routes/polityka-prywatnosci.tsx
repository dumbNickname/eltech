import Layout from "~/components/Layout";
import PageHero from "~/components/PageHero";
import SeoHead from "~/components/SeoHead";
import site from "~/data/site.json";

const BREADCRUMBS = [{ name: "Strona główna", href: "/" }, { name: "Polityka prywatności" }];

export default function PolitykaPrywatnosci() {
  return (
    <Layout>
      <SeoHead
        title="Polityka prywatności | ElTech"
        description="Polityka prywatności strony ElTech Krzysztof Rosochacki: bez plików cookies, bez analityki i bez formularzy. Kto przetwarza dane, gdy dzwonisz albo piszesz."
        path="/polityka-prywatnosci"
        breadcrumbs={BREADCRUMBS}
      />

      <PageHero
        breadcrumbs={BREADCRUMBS}
        title="Polityka prywatności"
        lead="W skrócie: ta strona nie używa ciasteczek, nie ma analityki ani formularzy i nie wysyła Twoich danych nikomu."
      />

      <section class="section">
        <div class="container">
          <div class="prose">
          <h2>Kto jest administratorem danych</h2>
          <p>
            Administratorem danych jest {site.legalName}, {site.address.street}, {site.address.postalCode} {site.address.city}, NIP {site.nip}, REGON{" "}
            {site.regon}. Kontakt w sprawie danych: <a href={`mailto:${site.email}`}>{site.email}</a>, tel.{" "}
            <a href={site.phoneHref}>{site.phoneDisplay}</a>.
          </p>

          <h2>Pliki cookies i pamięć przeglądarki</h2>
          <ul>
            <li>Strona nie zapisuje plików cookies.</li>
            <li>Nie ma na niej Google Analytics, pikseli reklamowych, map ani innych narzędzi, które łączą się z zewnętrznymi serwisami.</li>
            <li>
              Strona zapisuje w pamięci sesji przeglądarki (sessionStorage) jedną informację: że animacja na stronie głównej została już pokazana. Ta
              informacja nie opuszcza Twojego urządzenia i znika po zamknięciu karty.
            </li>
          </ul>

          <h2>Hosting i logi serwera</h2>
          <p>
            Strona jest statyczna i działa na serwerach GitHub Pages (GitHub, Inc.). Jak każdy serwer, zapisuje on techniczne logi zapytań, w tym
            adres IP, datę i godzinę, adres strony i dane przeglądarki. Służą one do utrzymania i zabezpieczenia usługi. Nie łączę ich z konkretnymi
            osobami i nie mam do nich wglądu. Szczegóły są w{" "}
            <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener" target="_blank">
              polityce prywatności GitHub
            </a>
            .
          </p>

          <h2>Gdy dzwonisz albo piszesz</h2>
          <p>
            Jeśli zadzwonisz albo napiszesz e-mail, przetwarzam Twój numer telefonu, adres e-mail i to, co mi przekażesz, żeby odpowiedzieć, przygotować
            wycenę i wykonać zlecenie (art. 6 ust. 1 lit. b RODO), a po jego wykonaniu tak długo, jak wymagają tego przepisy podatkowe i okres
            rękojmi (art. 6 ust. 1 lit. c i f RODO). Danych nie sprzedaję i nie przekazuję innym firmom poza tymi, które obsługują moją pocztę i
            księgowość.
          </p>

          <h2>Twoje prawa</h2>
          <p>
            Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i sprzeciwu, a także prawo skargi do Prezesa
            Urzędu Ochrony Danych Osobowych. Wystarczy napisać na <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>

          <h2>Linki do innych stron</h2>
          <p>
            Strona zawiera linki do Map Google i serwisu Rzetelna Firma. Po kliknięciu obowiązują zasady prywatności tych serwisów.
          </p>

          <p>Ostatnia zmiana: 27 listopada 2026 r.</p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
