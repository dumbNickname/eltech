import { Link, Meta, Title } from "@solidjs/meta";
import site from "~/data/site.json";
import reviews from "~/data/reviews.json";
import { basePath } from "~/utils/base";
import { withTrailingSlash } from "~/utils/url";

const OG_IMAGE = { path: "images/og-eltech.jpg", width: 1200, height: 630 };

export interface FaqItem {
  q: string;
  a: string;
}

interface BreadcrumbItem {
  name: string;
  href?: string;
}

interface SeoHeadProps {
  title?: string;
  description: string;
  /** Path of the page, e.g. "/teletechnika". Omit only for the 404 page. */
  path?: string;
  breadcrumbs?: BreadcrumbItem[];
  faq?: FaqItem[];
  /** Adds a Service node (service and audience pages). */
  service?: { name: string; serviceType: string };
  pageType?: "AboutPage" | "ContactPage" | "CollectionPage";
  /** 404: noindex and no JSON-LD. */
  noindex?: boolean;
}

const orgId = `${site.url}/#business`;
const ownerId = `${site.url}/#owner`;

function businessNode() {
  return {
    "@type": ["Electrician", "LocalBusiness"],
    "@id": orgId,
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: `${site.url}/`,
    logo: `${site.url}/${site.logo}`,
    image: [`${site.url}/${OG_IMAGE.path}`, `${site.url}/images/realizacje/dom-wieczorem-1600.jpg`],
    telephone: site.phone,
    email: site.email,
    priceRange: "$$",
    taxID: site.nip,
    foundingDate: site.foundingDate,
    founder: { "@id": ownerId },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street.replace(/^ul\.\s*/, "ul. "),
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressRegion: "dolnośląskie",
      addressCountry: "PL",
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.googlePlaceUrl,
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: site.areaServed.map((name) => ({ "@type": name.startsWith("Powiat") ? "AdministrativeArea" : "City", name })),
    sameAs: [site.googlePlaceUrl, site.rzetelnaFirmaUrl],
    knowsAbout: site.owner.knowsAbout,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Usługi elektryczne i teletechniczne",
      itemListElement: [
        "Instalacje elektryczne w domach i mieszkaniach",
        "Wymiana i modernizacja instalacji elektrycznej",
        "Rozdzielnice elektryczne",
        "Pomiary elektryczne",
        "Systemy alarmowe",
        "Monitoring CCTV",
        "Domofony i wideodomofony",
        "Sieci LAN i okablowanie strukturalne",
        "Smart home",
        "Oświetlenie wewnętrzne i zewnętrzne",
        "Ogrzewanie elektryczne i maty grzewcze",
      ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
    ...(reviews.length
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: (reviews.reduce((s: number, r: { rating: number }) => s + r.rating, 0) / reviews.length).toFixed(1),
            reviewCount: reviews.length,
          },
        }
      : {}),
  };
}

export default function SeoHead(props: SeoHeadProps) {
  const title = () => props.title ?? site.title;
  const canonical = () => (props.path ? `${site.url}${withTrailingSlash(props.path)}` : undefined);
  // A test build served under a sub-path must never be indexed.
  const robots = () =>
    basePath ? "noindex, nofollow"
    : props.noindex ? "noindex, follow"
    : "index, follow, max-image-preview:large, max-snippet:-1";
  const ogImage = `${site.url}/${OG_IMAGE.path}`;

  const jsonLd = () => {
    const url = canonical() ?? `${site.url}/`;
    const graph: object[] = [
      businessNode(),
      {
        "@type": "Person",
        "@id": ownerId,
        name: site.owner.name,
        jobTitle: site.owner.jobTitle,
        worksFor: { "@id": orgId },
        knowsAbout: site.owner.knowsAbout,
        url: `${site.url}/o-firmie/`,
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: `${site.url}/`,
        name: site.name,
        inLanguage: "pl-PL",
        publisher: { "@id": orgId },
      },
      {
        "@type": props.pageType ? ["WebPage", props.pageType] : "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title(),
        description: props.description,
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": props.pageType === "AboutPage" ? ownerId : orgId },
        inLanguage: "pl-PL",
        ...(props.breadcrumbs ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
      },
    ];
    if (props.breadcrumbs) {
      graph.push({
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: props.breadcrumbs.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          ...(item.href ? { item: `${site.url}${withTrailingSlash(item.href)}` } : {}),
        })),
      });
    }
    if (props.faq?.length) {
      graph.push({
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: props.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      });
    }
    if (props.service) {
      graph.push({
        "@type": "Service",
        "@id": `${url}#service`,
        name: props.service.name,
        serviceType: props.service.serviceType,
        description: props.description,
        provider: { "@id": orgId },
        areaServed: { "@type": "City", name: "Wrocław" },
        url,
      });
    }
    return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  };

  return (
    <>
      <Title>{title()}</Title>
      <Meta name="description" content={props.description} />
      <Meta name="robots" content={robots()} />
      <Meta property="og:locale" content="pl_PL" />
      <Meta property="og:type" content="website" />
      <Meta property="og:site_name" content={site.name} />
      <Meta property="og:title" content={title()} />
      <Meta property="og:description" content={props.description} />
      <Meta property="og:image" content={ogImage} />
      <Meta property="og:image:width" content={String(OG_IMAGE.width)} />
      <Meta property="og:image:height" content={String(OG_IMAGE.height)} />
      <Meta property="og:image:alt" content="ElTech, instalacje elektryczne i teletechniczne, Wrocław" />
      <Meta name="twitter:card" content="summary_large_image" />
      {canonical() && (
        <>
          <Link rel="canonical" href={canonical()!} />
          <Meta property="og:url" content={canonical()!} />
        </>
      )}
      {!props.noindex && <script type="application/ld+json" innerHTML={jsonLd()} />}
    </>
  );
}
