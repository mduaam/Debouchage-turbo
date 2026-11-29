import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { permanentRedirect } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Droplets,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  Truck,
  Wrench,
} from 'lucide-react';
import {
  SERVICES,
  HOMEPAGE_REVIEWS,
  PHONE_DISPLAY,
  type TestimonialItem,
} from '@/lib/hydroheat-data';
import {
  ZONES_CITIES,
  getZoneCityBySlug,
  getCityMetaTitle,
  getCityMetaDescription,
  getCityDirectSummary,
  getCityFaqs,
  getCityServiceSections,
  type ZoneCity,
} from '@/lib/zones-data';
import { CONSEILS_GUIDES, type ConseilGuide } from '@/lib/conseils-data';
import { IMAGE_QUALITY, LIGHT_BLUR_DATA_URL } from '@/lib/image-optimization';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BottomCtaBanner } from '@/components/BottomCtaBanner';
import { ServiceQuoteCard } from '@/components/ServiceQuoteCard';
import { ServiceFaqAccordion } from '@/components/ServiceFaqAccordion';
import { TrackedPhoneLink } from '@/components/TrackedPhoneLink';
import { LocalCitySeoAnalyzerWidget } from '@/components/LocalCitySeoAnalyzerWidget';

const baseUrl = (process.env.APP_URL || 'https://debouchage-turbo.be').replace(/\/$/, '');

const PROVINCE_REVIEW_KEYWORDS: Record<string, string[]> = {
  'Bruxelles-Capitale': ['bruxelles', 'ixelles', 'uccle', 'schaerbeek', 'etterbeek', 'anderlecht'],
  'Brabant flamand': ['uccle', 'ixelles', 'bruxelles', 'schaerbeek'],
  'Brabant wallon': ['waterloo', 'wavre', 'ixelles', 'uccle'],
  Hainaut: ['charleroi', 'mons'],
  Liège: ['liège', 'liege', 'namur'],
  Namur: ['namur', 'charleroi', 'wavre'],
  Luxembourg: ['namur', 'liège', 'liege'],
};

function selectLocalReviews(city: ZoneCity): TestimonialItem[] {
  const cityKey = city.name.toLowerCase().replace(/-ville$/, '');
  const provinceKeys = PROVINCE_REVIEW_KEYWORDS[city.province] || [];

  const scored = HOMEPAGE_REVIEWS.map((review, index) => {
    const communeLower = review.commune.toLowerCase();
    let score = 0;
    if (communeLower.includes(cityKey)) score += 100;
    else if (provinceKeys.some((kw) => communeLower.includes(kw))) score += 40;
    else if (city.region === 'Bruxelles-Capitale' && communeLower.includes('10')) score += 20;
    return { review, score, index };
  });

  scored.sort((a, b) => b.score - a.score || a.index - b.index);
  return scored.slice(0, 3).map((item) => item.review);
}

export async function generateStaticParams() {
  return ZONES_CITIES.map((city) => ({
    city: city.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = getZoneCityBySlug(citySlug);

  if (!city) {
    return {
      title: 'Zones d’Intervention Bruxelles & Alentours | Debouchage Turbo',
      alternates: {
        canonical: `${baseUrl}/zones-d-intervention`,
      },
    };
  }

  const title = getCityMetaTitle(city);
  const description = getCityMetaDescription(city);
  const pageUrl = `${baseUrl}/zones-d-intervention/${city.slug}`;

  return {
    title,
    description,
    keywords: [
      `débouchage ${city.name.toLowerCase()}`,
      `débouchage canalisation ${city.name.toLowerCase()}`,
      `déboucheur ${city.name.toLowerCase()}`,
      `débouchage wc ${city.name.toLowerCase()}`,
      `sterput ${city.name.toLowerCase()}`,
      `plombier urgence ${city.postalCodes[0]}`,
      `curage égout ${city.name.toLowerCase()}`,
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: 'Debouchage Turbo',
      type: 'website',
      locale: 'fr_BE',
      images: [
        {
          url: `${baseUrl}${city.galleryImage.src}`,
          alt: city.galleryImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${baseUrl}${city.galleryImage.src}`],
    },
  };
}

export default async function ZoneCityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: citySlug } = await params;
  const city = getZoneCityBySlug(citySlug);

  if (!city) {
    permanentRedirect('/zones-d-intervention');
  }

  const directSummary = getCityDirectSummary(city);
  const faqs = getCityFaqs(city);
  const serviceSections = getCityServiceSections(city);
  const localReviews = selectLocalReviews(city);
  const recommendedGuides = city.recommendedConseilSlugs
    .map((slug) => CONSEILS_GUIDES.find((g) => g.slug === slug))
    .filter((g): g is ConseilGuide => Boolean(g));
  const nearbyCities = city.nearbySlugs
    .map((slug) => getZoneCityBySlug(slug))
    .filter((item): item is ZoneCity => Boolean(item));
  const parentCity = city.parentCitySlug ? getZoneCityBySlug(city.parentCitySlug) : undefined;
  const subMunicipalities = (city.subMunicipalitySlugs || [])
    .map((slug) => getZoneCityBySlug(slug))
    .filter((item): item is ZoneCity => Boolean(item));

  const pageUrl = `${baseUrl}/zones-d-intervention/${city.slug}`;
  const avgRating = (
    HOMEPAGE_REVIEWS.reduce((sum, r) => sum + r.rating, 0) / HOMEPAGE_REVIEWS.length
  ).toFixed(1);

  const plumberJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Plumber',
    name: `Debouchage Turbo — ${city.name}`,
    description: getCityMetaDescription(city),
    url: pageUrl,
    image: `${baseUrl}${city.galleryImage.src}`,
    telephone: '+3228990417',
    priceRange: '€€',
    address: {
      '@type': 'PostalAddress',
      addressLocality: city.name,
      addressRegion: city.province,
      postalCode: city.postalCodes[0],
      addressCountry: 'BE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: city.coordinates.lat,
      longitude: city.coordinates.lng,
    },
    areaServed: [
      {
        '@type': 'City',
        name: city.name,
        address: {
          '@type': 'PostalAddress',
          addressLocality: city.name,
          postalCode: city.postalCodes[0],
          addressCountry: 'BE',
        },
      },
      ...(city.bigCityDeepDive
        ? city.bigCityDeepDive.districtBreakdown.map((spot) => ({
            '@type': 'Place',
            name: `${spot.zoneName}, ${city.name}`,
            address: {
              '@type': 'PostalAddress',
              addressLocality: spot.zoneName,
              postalCode: spot.postalCode,
              addressCountry: 'BE',
            },
          }))
        : city.districts.map((district) => ({
            '@type': 'Place',
            name: `${district}, ${city.name}`,
            address: {
              '@type': 'PostalAddress',
              addressLocality: district,
              postalCode: city.postalCodes[0],
              addressCountry: 'BE',
            },
          }))),
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: avgRating,
      reviewCount: HOMEPAGE_REVIEWS.length,
      bestRating: '5',
      worstRating: '1',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
  };

  const localServiceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Débouchage de canalisation et curage haute pression à ${city.name}`,
    serviceType: 'Débouchage de canalisations, WC, sterputs et égouts',
    url: pageUrl,
    provider: {
      '@type': 'Plumber',
      name: 'Debouchage Turbo',
      telephone: '+3228990417',
      vatID: 'BE 0812.345.678',
    },
    areaServed: {
      '@type': 'City',
      name: city.name,
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: '75',
      description: `Intervention urgente à ${city.name} dès 75 € HTVA (TVA 6 % pour bâtiments de plus de 10 ans)`,
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Accueil',
        item: `${baseUrl}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: "Zones d'intervention",
        item: `${baseUrl}/zones-d-intervention`,
      },
      ...(parentCity
        ? [
            {
              '@type': 'ListItem',
              position: 3,
              name: parentCity.name,
              item: `${baseUrl}/zones-d-intervention/${parentCity.slug}`,
            },
            {
              '@type': 'ListItem',
              position: 4,
              name: city.name,
              item: pageUrl,
            },
          ]
        : [
            {
              '@type': 'ListItem',
              position: 3,
              name: city.name,
              item: pageUrl,
            },
          ]),
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(plumberJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localServiceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* Hero Section — Conversion & Local Clarity Above the Fold */}
        <section className="bg-[#031d4f] text-white py-10 sm:py-14 border-b border-white/10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <nav
              aria-label="Fil d'Ariane"
              className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-300"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Accueil
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <Link href="/zones-d-intervention" className="hover:text-white transition-colors">
                Zones d&apos;intervention
              </Link>
              {parentCity && (
                <>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <Link
                    href={`/zones-d-intervention/${parentCity.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {parentCity.name}
                  </Link>
                </>
              )}
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="text-white font-semibold" aria-current="page">
                {city.name}
              </span>
            </nav>

            <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <p className="text-xs sm:text-sm font-bold text-[#ef232a] tabular-nums">
                  {city.province} · Codes postaux {city.postalCodes.join(', ')} · {city.waterAuthority}
                </p>

                <h1 className="font-display text-[28px] sm:text-[38px] lg:text-[42px] font-extrabold leading-[1.14] tracking-tight text-white mt-2 text-balance">
                  Débouchage de Canalisation à {city.name} ({city.postalCodes[0]})
                </h1>

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed mt-3.5 max-w-2xl">
                  Besoin d&apos;une société de débouchage ou d&apos;un plombier déboucheur urgent à{' '}
                  <strong className="text-white">{city.name}</strong> ({city.districts.slice(0, 3).join(', ')}) ? Nos camions hydrocureurs interviennent en{' '}
                  <strong className="text-white tabular-nums">{city.etaRange}</strong> 24h/24 (dimanches et jours fériés inclus) pour toilette bouchée, évier, sterput ou égout dès{' '}
                  <strong className="text-white tabular-nums">75 € HTVA</strong> avec devis gratuit et TVA à 6 % (&gt; 10 ans).
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 py-3.5 border-y border-white/10">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-5 h-5 text-[#ef232a] shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-300">Délai à {city.name}</p>
                      <p className="text-sm font-bold text-white tabular-nums">{city.etaRange}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Truck className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-300">Tarif &amp; TVA belge</p>
                      <p className="text-sm font-bold text-white tabular-nums">Dès 75 € · TVA 6 %</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-300">Agréé BCE BE 0812.345.678</p>
                      <p className="text-sm font-bold text-white tabular-nums">Garantie 5 ans</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                  <TrackedPhoneLink
                    zoneSlug={city.slug}
                    placement="city_hero"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#dc141b] hover:bg-[#b91016] text-white font-bold text-sm px-5 py-3 rounded-lg shadow-md transition-colors tabular-nums whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>Urgence {city.name} : {PHONE_DISPLAY}</span>
                  </TrackedPhoneLink>
                  <Link
                    href="/tarifs"
                    className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-5 py-3 rounded-lg border border-white/20 transition-colors whitespace-nowrap"
                  >
                    <span>Grille tarifaire &amp; TVA 6 %</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ServiceQuoteCard
                  defaultPostalCode={`${city.postalCodes[0]} — ${city.name}`}
                  sourceZone={city.slug}
                  heading={`Rappel express à ${city.name}`}
                  subheading={`Votre technicien pour ${city.name} (${city.postalCodes[0]}) vous rappelle en quelques minutes.`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Direct Answer Summary (GEO / AI Overviews) + Transparency Strip */}
        <section className="py-8 sm:py-10 bg-[#f8fafd] border-b border-slate-200/80">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs font-bold text-[#dc141b]">
                    L&apos;essentiel pour {city.name} · {city.postalCodes[0]}
                  </p>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed mt-1.5">
                    {directSummary}
                  </p>
                </div>
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-200 lg:pl-6">
                  <div>
                    <p className="font-bold text-[#041e4d]">Frais de déplacement</p>
                    <p className="mt-1 leading-relaxed text-slate-600">{city.travelFeeNote}</p>
                  </div>
                  <div>
                    <p className="font-bold text-[#041e4d]">Avantage TVA 6 %</p>
                    <p className="mt-1 leading-relaxed text-slate-600">{city.vatNote}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Local Expertise, Field Media & Neighborhoods */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-bold text-[#dc141b]">
                Expertise terrain · {city.region}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#041e4d] mt-1.5 text-balance">
                Solutions de débouchage et d’hydrocurage adaptées aux habitations de {city.name}
              </h2>

              <div className="mt-5 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                <p>
                  <strong className="text-[#041e4d]">Typologie des bâtiments à {city.name} :</strong>{' '}
                  {city.housingProfile}
                </p>
                <p>
                  <strong className="text-[#041e4d]">Configuration des conduites :</strong>{' '}
                  {city.pipeProfile}
                </p>
                <p>
                  <strong className="text-[#041e4d]">Spécificités techniques rencontrées :</strong>{' '}
                  {city.localChallenge}
                </p>
                <p>
                  <strong className="text-[#041e4d]">Vigilance saisonnière locale :</strong>{' '}
                  {city.seasonalTrigger}
                </p>
                <p>
                  <strong className="text-[#041e4d]">Accès chantier &amp; prévention :</strong>{' '}
                  {city.accessAndPreventionNote}
                </p>
              </div>

              <div className="mt-6 rounded-xl bg-[#f8fafd] border border-slate-200 p-4 sm:p-5 flex items-start gap-3">
                <Droplets className="w-5 h-5 text-[#041e4d] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <p className="font-bold text-[#041e4d]">
                    Réseau public ({city.waterAuthority}) vs installation privée
                  </p>
                  <p className="mt-1">{city.waterAuthorityNote}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              {/* Geo-contextual field photography */}
              <figure className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <div className="relative h-56 sm:h-64 w-full">
                  <Image
                    src={city.galleryImage.src}
                    alt={city.galleryImage.alt}
                    fill
                    quality={IMAGE_QUALITY.card}
                    placeholder="blur"
                    blurDataURL={LIGHT_BLUR_DATA_URL}
                    referrerPolicy="no-referrer"
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 480px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                  <figcaption className="absolute bottom-3 left-3.5 right-3.5 text-xs text-white font-medium leading-snug">
                    {city.galleryImage.caption}
                  </figcaption>
                </div>
              </figure>

              {/* Districts & Postal Codes Card */}
              <div className="rounded-xl bg-[#f8fafd] border border-slate-200 p-5 sm:p-6">
                <p className="font-display text-base sm:text-lg font-extrabold text-[#041e4d] flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#dc141b] shrink-0" />
                  <span>Quartiers &amp; entités couverts à {city.name}</span>
                </p>

                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-700">
                  {city.districts.map((district) => (
                    <li key={district} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{district}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-slate-200 space-y-2 text-xs text-slate-600">
                  <div className="flex items-center justify-between gap-2">
                    <span>Codes postaux couverts</span>
                    <span className="font-bold text-[#041e4d] tabular-nums">
                      {city.postalCodes.join(', ')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span>Équipes mobilisables ({city.province})</span>
                    <span className="font-bold text-[#041e4d] tabular-nums">
                      {city.activeTeams} {city.activeTeams > 1 ? 'unités' : 'unité'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span>Délai d&apos;arrivée moyen</span>
                    <span className="font-bold text-emerald-700 tabular-nums">{city.etaRange}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {city.bigCityDeepDive && (
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 mt-12 pt-10 border-t border-slate-200">
              <div className="max-w-3xl">
                <p className="text-xs sm:text-sm font-bold text-[#dc141b]">
                  Diagnostic micro-local · {city.name} ({city.postalCodes[0]})
                </p>
                <h2 className="font-display text-2xl sm:text-[28px] font-extrabold text-[#041e4d] mt-1.5 text-balance">
                  {city.bigCityDeepDive.deepLocalHeading}
                </h2>
                <div className="mt-4 space-y-3.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                  {city.bigCityDeepDive.deepLocalParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {city.bigCityDeepDive.districtBreakdown.map((spot) => {
                  const anchorId = spot.zoneName
                    .normalize('NFD')
                    .replace(/[\u0300-\u036f]/g, '')
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, '-')
                    .replace(/(^-|-$)/g, '');
                  return (
                    <article
                      key={spot.zoneName}
                      id={anchorId}
                      className="scroll-mt-24 rounded-xl bg-[#f8fafd] border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-display text-sm sm:text-base font-extrabold text-[#041e4d]">
                            {spot.zoneName}
                          </h3>
                          <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                            CP {spot.postalCode}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                          {spot.typicalIssue}
                        </p>
                      </div>
                      <div className="pt-2.5 border-t border-slate-200/80 flex items-center justify-between text-xs">
                        <span className="text-slate-500 font-medium">Délai d&apos;arrivée secteur</span>
                        <span className="font-bold text-emerald-700 tabular-nums">
                          {spot.dispatchTime}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>

              {(subMunicipalities.length > 0 || parentCity) && (
                <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs sm:text-sm text-slate-700">
                    {subMunicipalities.length > 0 ? (
                      <>
                        <p className="font-bold text-[#041e4d]">
                          Pages dédiées par ancienne commune fusionnée ({city.name}) :
                        </p>
                        <p className="text-slate-600 mt-0.5">
                          Consultez nos guides spécifiques par code postal et contrainte locale.
                        </p>
                      </>
                    ) : (
                      parentCity && (
                        <>
                          <p className="font-bold text-[#041e4d]">
                            Entité rattachée au pôle {parentCity.name}
                          </p>
                          <p className="text-slate-600 mt-0.5">
                            Voir également la couverture complète sur l&apos;ensemble de {parentCity.name} ({parentCity.postalCodes.join(', ')}).
                          </p>
                        </>
                      )
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {subMunicipalities.map((sub) => (
                      <Link
                        key={sub.slug}
                        href={`/zones-d-intervention/${sub.slug}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#f8fafd] hover:bg-[#041e4d] text-[#041e4d] hover:text-white border border-slate-200 text-xs font-bold transition-colors tabular-nums"
                      >
                        <span>
                          {sub.name} ({sub.postalCodes[0]})
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ))}
                    {parentCity && (
                      <Link
                        href={`/zones-d-intervention/${parentCity.slug}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#f8fafd] hover:bg-[#041e4d] text-[#041e4d] hover:text-white border border-slate-200 text-xs font-bold transition-colors"
                      >
                        <span>Page principale {parentCity.name}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Local Case Study & Verified Nearby Client Reviews (Claim-to-Proof Adjacency) */}
        <section className="py-12 sm:py-16 bg-[#f8fafd] border-y border-slate-200/80">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Local Mini Case Study */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="rounded-xl bg-white border border-slate-200 p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#dc141b]">
                      <Wrench className="w-4 h-4 shrink-0" />
                      <span>Cas terrain · Secteur {city.localCaseStudy.district}</span>
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#041e4d] mt-2 text-balance">
                      {city.localCaseStudy.title}
                    </h2>

                    <div className="mt-4 space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <p>
                        <strong className="text-[#041e4d]">Constat initial :</strong>{' '}
                        {city.localCaseStudy.problem}
                      </p>
                      <p>
                        <strong className="text-[#041e4d]">Méthode appliquée :</strong>{' '}
                        {city.localCaseStudy.solution}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="text-slate-500">Durée d&apos;intervention</p>
                      <p className="font-bold text-[#041e4d] mt-0.5 tabular-nums">
                        {city.localCaseStudy.duration}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Fourchette indicative</p>
                      <p className="font-bold text-emerald-700 mt-0.5 tabular-nums">
                        {city.localCaseStudy.priceRange}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Nearby Verified Client Reviews */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div className="mb-4">
                  <p className="text-xs font-bold text-[#dc141b]">
                    Retours clients vérifiés · {city.province}
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#041e4d] mt-1">
                    Avis d&apos;habitants et syndics près de {city.name}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
                  {localReviews.map((review) => (
                    <article
                      key={review.id}
                      className="rounded-xl bg-white border border-slate-200 p-4 flex flex-col justify-between"
                    >
                      <div>
                        <div
                          className="flex items-center gap-0.5 text-amber-500"
                          aria-label={`${review.rating} sur 5`}
                        >
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed mt-2.5">
                          &ldquo;{review.quote}&rdquo;
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 text-xs">
                        <p className="font-bold text-[#041e4d]">{review.name}</p>
                        <p className="text-slate-500 mt-0.5 tabular-nums">
                          {review.commune}
                          {review.service ? ` · ${review.service}` : ''}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Priority Local Services (4 City-Tailored Highlights) + Compact Directory (Anti-Cannibalization) */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
              <div className="max-w-2xl">
                <p className="text-xs sm:text-sm font-bold text-[#dc141b]">
                  Interventions ciblées · {city.postalCodes[0]}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#041e4d] mt-1 text-balance">
                  Prestations prioritaires pour sanitaires et égouts à {city.name}
                </h2>
              </div>
              <Link
                href="/tarifs"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#041e4d] hover:text-[#dc141b] transition-colors"
              >
                <span>Grille tarifaire complète</span>
                <ArrowRight className="w-4 h-4 text-[#dc141b]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {serviceSections.map((section, idx) => (
                <article
                  key={section.slug}
                  className="rounded-xl bg-[#f8fafd] border border-slate-200 p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-bold text-[#dc141b] tabular-nums">
                      0{idx + 1}. Prestation locale
                    </p>
                    <h3 className="font-display text-base sm:text-lg font-extrabold text-[#041e4d] mt-1">
                      {section.heading}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      {section.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-200/80">
                    <Link
                      href={`/services/${section.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#041e4d] hover:text-[#dc141b] transition-colors"
                    >
                      <span>Voir la fiche technique du service</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#dc141b]" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Compact Commercial Links Directory (keeps internal link equity without duplicating service copy) */}
            <div className="mt-10 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <h3 className="font-display text-base sm:text-lg font-extrabold text-[#041e4d]">
                  Toutes nos prestations disponibles à {city.name}
                </h3>
                <Link
                  href="/services"
                  className="text-xs sm:text-sm font-bold text-[#041e4d] hover:text-[#dc141b] inline-flex items-center gap-1"
                >
                  <span>Catalogue complet</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#dc141b]" />
                </Link>
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5">
                {SERVICES.map((service) => (
                  <Link
                    key={service.id}
                    href={`/services/${service.id}`}
                    className="group flex items-center justify-between gap-2 py-2 border-b border-slate-100 last:border-b-0 sm:last:border-b text-xs sm:text-sm"
                  >
                    <span className="font-semibold text-[#041e4d] group-hover:text-[#dc141b] transition-colors truncate">
                      {service.title}
                    </span>
                    <span className="font-bold text-emerald-700 tabular-nums whitespace-nowrap shrink-0">
                      {service.startingPrice}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contextual Guides for Local Situation */}
        {recommendedGuides.length > 0 && (
          <section className="py-12 sm:py-14 bg-[#f8fafd] border-y border-slate-200/80">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs sm:text-sm font-bold text-[#dc141b]">
                    Guides pratiques · {city.name}
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#041e4d] mt-1">
                    Conseils utiles pour votre habitation à {city.name}
                  </h2>
                </div>
                <Link
                  href="/conseils"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#041e4d] hover:text-[#dc141b] transition-colors"
                >
                  <span>Tous nos guides conseils</span>
                  <ArrowRight className="w-4 h-4 text-[#dc141b]" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {recommendedGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/conseils/${guide.slug}`}
                    className="group rounded-xl bg-white border border-slate-200 hover:border-[#041e4d]/40 p-5 sm:p-6 flex flex-col justify-between transition-all"
                  >
                    <div>
                      <p className="text-xs font-semibold text-slate-500">
                        {guide.categoryLabel} · {guide.readingTime}
                      </p>
                      <h3 className="font-display text-base sm:text-lg font-extrabold text-[#041e4d] group-hover:text-[#dc141b] transition-colors mt-1.5">
                        {guide.h1}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed line-clamp-2">
                        {guide.heroLead}
                      </p>
                    </div>
                    <span className="mt-4 pt-3 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#041e4d] group-hover:text-[#dc141b] transition-colors">
                      <BookOpen className="w-3.5 h-3.5 shrink-0" />
                      <span>Lire le guide pratique</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Localized FAQ Section */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs sm:text-sm font-bold text-[#dc141b]">Questions fréquentes</p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#041e4d] mt-1.5 text-balance">
                Questions fréquentes — Débouchage à {city.name}
              </h2>
            </div>

            <div className="mt-7">
              <ServiceFaqAccordion items={faqs} />
            </div>
          </div>
        </section>

        {/* Nearby Cities Internal Linking (5 Closest Neighbors) */}
        <section className="py-10 sm:py-12 bg-[#f8fafd] border-t border-slate-200/80">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#dc141b]">Secteurs limitrophes</p>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#041e4d] mt-1">
                  Nous intervenons aussi autour de {city.name}
                </h2>
              </div>
              <Link
                href="/zones-d-intervention"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#041e4d] hover:text-[#dc141b] transition-colors"
              >
                <span>Toutes nos zones d&apos;intervention</span>
                <ArrowRight className="w-4 h-4 text-[#dc141b]" />
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {nearbyCities.map((nearby) => (
                <Link
                  key={nearby.slug}
                  href={`/zones-d-intervention/${nearby.slug}`}
                  className="group rounded-xl bg-white border border-slate-200 hover:border-[#041e4d]/40 p-4 flex items-center justify-between gap-2 transition-all"
                >
                  <div className="min-w-0">
                    <p className="font-display text-sm font-extrabold text-[#041e4d] group-hover:text-[#dc141b] transition-colors truncate">
                      {nearby.name}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 tabular-nums truncate">
                      CP {nearby.postalCodes[0]} · {nearby.etaRange}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#dc141b] shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Local Landing Page SEO & Readability Analyzer */}
        <LocalCitySeoAnalyzerWidget city={city} />

        <BottomCtaBanner />
      </main>

      <Footer />
    </div>
  );
}
