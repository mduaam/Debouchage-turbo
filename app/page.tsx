import type { Metadata } from 'next';
import { HydroHeatHome } from '@/components/HydroHeatHome';

const baseUrl = (process.env.APP_URL || 'https://debouchage-turbo.be').replace(/\/$/, '');

export const metadata: Metadata = {
  title: 'Débouchage Bruxelles et Alentours Dès 75 € | Turbo',
  description:
    'Débouchage de canalisation à Bruxelles et alentours (rayon 60 km) en ≤ 30 min 7j/7 dès 75 € HTVA. WC, évier, sterput, curage, pompage cave, syndic et test Vivaqua.',
  keywords: [
    'débouchage Bruxelles et alentours',
    'débouchage canalisation Bruxelles',
    'déboucheur urgent Bruxelles',
    'débouchage Brabant wallon',
    'débouchage Brabant flamand',
    'curage haute pression Bruxelles',
    'pompage cave inondée Bruxelles',
    'détartrage colonne syndic Bruxelles',
  ],
  alternates: {
    canonical: `${baseUrl}/`,
  },
  openGraph: {
    title: 'Débouchage Bruxelles et Alentours Dès 75 € | Turbo',
    description:
      'Débouchage de canalisation à Bruxelles et alentours (rayon 60 km) en ≤ 30 min 7j/7 dès 75 € HTVA. WC, évier, sterput, curage haute pression et pompage.',
    url: `${baseUrl}/`,
    siteName: 'Debouchage Turbo',
    type: 'website',
    locale: 'fr_BE',
    images: [
      {
        url: `${baseUrl}/assets/aistudio/IMG_20261126_161752_d9940569.png`,
        alt: 'Technicien Debouchage Turbo devant son utilitaire à Bruxelles et alentours',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Débouchage Bruxelles et Alentours Dès 75 € | Turbo',
    description:
      'Débouchage canalisation à Bruxelles et alentours (rayon 60 km) en ≤ 30 min 7j/7 dès 75 € HTVA. Devis gratuit et garantie 5 ans.',
    images: [`${baseUrl}/assets/aistudio/IMG_20261126_161752_d9940569.png`],
  },
};

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Plumber',
    name: 'Debouchage Turbo',
    url: `${baseUrl}/`,
    image: `${baseUrl}/assets/aistudio/IMG_20261126_161752_d9940569.png`,
    description:
      'Spécialiste du débouchage de canalisation à Bruxelles et alentours dans un rayon de 60 km (Brabant wallon, périphérie flamande et axes wallons). Intervention 24h/24, hydrocurage, caméra, pompage et détartrage syndic.',
    telephone: '+3228990417',
    areaServed: [
      {
        '@type': 'GeoCircle',
        geoMidpoint: {
          '@type': 'GeoCoordinates',
          latitude: 50.8503,
          longitude: 4.3517,
        },
        geoRadius: '60000',
      },
      'Bruxelles-Capitale',
      'Brabant wallon',
      'Brabant flamand',
      'Waterloo',
      'Wavre',
      'Zaventem',
      'Dilbeek',
      'Namur',
      'Louvain',
    ],
    openingHours: 'Mo-Su 00:00-23:59',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '2500',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HydroHeatHome />
    </>
  );
}
