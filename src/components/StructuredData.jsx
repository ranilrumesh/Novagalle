import { IMAGES, SITE } from "../data/site";
import { CATEGORIES, TREATMENTS, displayName } from "../data/treatments";
import { FAQ } from "../data/faq";

/** schema.org data for search engines: business, opening hours, price catalogue and FAQ. */
export default function StructuredData() {
  const business = {
    "@context": "https://schema.org",
    "@type": ["DaySpa", "HealthAndBeautyBusiness"],
    "@id": `${SITE.url}/#spa`,
    name: SITE.name,
    url: `${SITE.url}/`,
    image: [`${SITE.url}${IMAGES.logoFull}`, `${SITE.url}${IMAGES.oils}`],
    logo: `${SITE.url}${IMAGES.logo}`,
    description:
      "Ayurvedic massage and spa in Galle, Sri Lanka: Surf Zen, deep tissue, Ayurveda Bliss, hot stone, Shirodhara, herbal steam bath, facials and waxing.",
    telephone: SITE.phoneIntl,
    email: SITE.email,
    priceRange: "LKR 3,000 – 15,000",
    currenciesAccepted: "LKR",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      postalCode: SITE.address.postcode,
      addressRegion: "Southern Province",
      addressCountry: "LK",
    },
    geo: { "@type": "GeoCoordinates", latitude: 6.0376718, longitude: 80.2221593 },
    hasMap: SITE.directionsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "09:00",
        closes: "22:00",
      },
    ],
    sameAs: [SITE.social.facebook, SITE.social.instagram],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Treatment menu",
      itemListElement: CATEGORIES.map((c) => ({
        "@type": "OfferCatalog",
        name: c.label,
        itemListElement: TREATMENTS.filter((t) => t.category === c.id).flatMap((t) =>
          t.options.map((o) => ({
            "@type": "Offer",
            price: o.price,
            priceCurrency: "LKR",
            itemOffered: {
              "@type": "Service",
              name: `${displayName(t)}${o.minutes ? ` (${o.minutes} min)` : ""}`,
              ...(t.description ? { description: t.description } : {}),
            },
          })),
        ),
      })),
    },
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const json = (o) => ({ __html: JSON.stringify(o).replace(/</g, "\\u003c") });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={json(business)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={json(faq)} />
    </>
  );
}
