const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://mbgstudios.com';
const INSTAGRAM_URL = 'https://instagram.com/mbgstudios';

const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'MBG Studios',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  sameAs: [INSTAGRAM_URL],
  description:
    'Professional photography and videography in South Africa—studio, events, and construction progress documentation.',
};

const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'MBG Studios',
  url: SITE_URL,
};

const professionalServiceLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'MBG Studios',
  url: SITE_URL,
  image: `${SITE_URL}/logo.png`,
  areaServed: 'South Africa',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Photography and videography services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Studio Photography',
          description:
            'Product, portrait, and brand imagery in controlled studio environments.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Videography',
          description:
            'Commercials, events, and narrative video with a cinematic finish.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Event Coverage',
          description:
            'Weddings, corporate events, and live moments captured with discretion.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Construction Progress Documentation',
          description:
            'Consistent progress photography and video for stakeholders and investors.',
        },
      },
    ],
  },
};

export function JsonLd() {
  const graphs = [organizationLd, websiteLd, professionalServiceLd];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graphs) }}
    />
  );
}
