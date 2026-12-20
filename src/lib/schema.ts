import { SITE } from '../data/site';
import type { Tour, Faq } from '../data/tours';

const ORG_ID = `${SITE.url}/#organization`;

export const organization = () => ({
  '@type': ['TravelAgency', 'LocalBusiness'],
  '@id': ORG_ID,
  name: SITE.name,
  url: SITE.url + '/',
  logo: `${SITE.url}/logo.png`,
  image: `${SITE.url}/og-default.jpg`,
  description: SITE.description,
  email: SITE.email,
  telephone: SITE.phones[0],
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    addressCountry: SITE.address.country,
  },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.address.geo.lat, longitude: SITE.address.geo.lng },
  hasMap: `https://www.google.com/maps?q=${SITE.address.geo.lat},${SITE.address.geo.lng}`,
  hasCredential: SITE.licences.map((l) => ({
    '@type': 'EducationalOccupationalCredential',
    name: l.name,
    identifier: l.number,
    credentialCategory: 'license',
    validUntil: l.validUntil,
    recognizedBy: { '@type': 'Organization', name: l.issuer },
  })),
  areaServed: ['Uganda', 'Kenya', 'Tanzania', 'Rwanda'],
  knowsLanguage: SITE.languages,
  sameAs: Object.values(SITE.social),
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: SITE.phones[0],
      contactType: 'reservations',
      availableLanguage: SITE.languages,
    },
  ],
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: SITE.url + '/',
  name: SITE.name,
  publisher: { '@id': ORG_ID },
  inLanguage: 'en',
});

export const breadcrumbs = (items: { name: string; url: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: new URL(it.url, SITE.url).href,
  })),
});

export const faqPage = (faqs: Faq[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const touristTrip = (t: Tour) => ({
  '@type': ['TouristTrip', 'Product'],
  '@id': `${SITE.url}/${t.slug}/#trip`,
  name: t.title,
  description: t.metaDescription,
  url: `${SITE.url}/${t.slug}/`,
  touristType: t.types,
  provider: { '@id': ORG_ID },
  brand: { '@id': ORG_ID },
  itinerary: {
    '@type': 'ItemList',
    numberOfItems: t.itinerary.length || t.parks.length,
    itemListElement: (t.itinerary.length
      ? t.itinerary.map((d) => ({ name: `${d.day}: ${d.title}`, description: d.body }))
      : t.parks.map((p) => ({ name: p }))
    ).map((x, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'TouristAttraction', ...x } })),
  },
  ...(t.priceFrom && {
    offers: {
      '@type': 'Offer',
      price: t.priceFrom,
      priceCurrency: SITE.currency,
      availability: 'https://schema.org/InStock',
      url: `${SITE.url}/${t.slug}/`,
      seller: { '@id': ORG_ID },
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: t.priceFrom,
        priceCurrency: SITE.currency,
        referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitText: 'person' },
      },
    },
  }),
  // Reviews: only add aggregateRating/review from REAL, verifiable reviews
  // (e.g. TripAdvisor/Google). Fake or self-written ratings break Google policy.
});

export const graph = (...nodes: object[]) => ({
  '@context': 'https://schema.org',
  '@graph': [organization(), website(), ...nodes],
});
