import { site } from '../config/site';

/** Builds Schema.org AutoRepair / LocalBusiness JSON-LD from site configuration. */
export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: site.brand.name,
    url: `${site.seo.url}/`,
    description: site.seo.description[site.defaultLanguage],
    image: new URL(site.images.og, site.seo.url).toString(),
    telephone: site.contact.phone,
    email: site.contact.email,
    priceRange: '$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.contact.street,
      addressLocality: site.contact.city,
      addressRegion: site.contact.region,
      postalCode: site.contact.postalCode,
      addressCountry: site.contact.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.contact.latitude,
      longitude: site.contact.longitude,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:30',
        closes: '17:30',
      },
    ],
  };
}
