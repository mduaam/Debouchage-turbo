import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/hydroheat-data';
import { ZONES_CITIES } from '@/lib/zones-data';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BottomCtaBanner } from '@/components/BottomCtaBanner';
import { ServiceQuoteCard } from '@/components/ServiceQuoteCard';
import { ZonesHubClient } from '@/components/ZonesHubClient';
import { BrusselsCoverageMap } from '@/components/BrusselsCoverageMap';

const baseUrl = (process.env.APP_URL || 'https://debouchage-turbo.be').replace(/\/$/, '');

export const metadata: Metadata = {
  title: 'Zones d’Intervention Bruxelles & Alentours (60 km) | Turbo',
  description:
    'Débouchage de canalisation dans les 19 communes de Bruxelles et un rayon de 60 km : Brabant wallon, Brabant flamand (Zaventem, Dilbeek, Vilvorde) et axes proches 24/7.',
  keywords: [
    'zones intervention débouchage bruxelles',
    'débouchage canalisation brabant wallon',
    'débouchage canalisation brabant flamand',
    'déboucheur zaventem dilbeek waterloo wavre',
    'dépannage plomberie 19 communes bruxelles',
  ],
  alternates: {
    canonical: `${baseUrl}/zones-d-intervention`,
  },
  openGraph: {
    title: 'Zones d’Intervention Bruxelles & Alentours (60 km) | Turbo',
    description:
      `Camions hydrocureurs 24/7 dans les 19 communes de Bruxelles et ${ZONES_CITIES.length} localités desservies dans un rayon de 60 km. Intervention rapide dès 75 € HTVA.`,
    url: `${baseUrl}/zones-d-intervention`,
    siteName: 'Debouchage Turbo',
    type: 'website',
    locale: 'fr_BE',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zones d’Intervention Bruxelles & Alentours (60 km) | Turbo',
    description:
      'Consultez nos secteurs couverts à Bruxelles, en périphérie flamande, dans le Brabant wallon et sur les axes proches avec délai estimé.',
  },
};

export default function ZonesHubPage() {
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
    ],
  };

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Communes et villes desservies par Debouchage Turbo',
    numberOfItems: ZONES_CITIES.length,
    itemListElement: ZONES_CITIES.map((city, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: `Débouchage à ${city.name}`,
      url: `${baseUrl}/zones-d-intervention/${city.slug}`,
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-[#031d4f] text-white py-10 sm:py-14 border-b border-white/10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-300">
              <Link href="/" className="hover:text-white transition-colors">
                Accueil
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="text-white font-semibold" aria-current="page">
                Zones d&apos;intervention
              </span>
            </nav>

            <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <p className="text-xs sm:text-sm font-bold text-[#ef232a]">
                  Flotte mobile 24/7 · Bruxelles &amp; Alentours (60 km)
                </p>

                <h1 className="font-display text-[28px] sm:text-[38px] lg:text-[42px] font-extrabold leading-[1.14] tracking-tight text-white mt-2 text-balance">
                  Nos Zones d&apos;Intervention à Bruxelles et Alentours
                </h1>

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed mt-3.5 max-w-2xl">
                  Nos camions hydrocureurs sillonnent en permanence les{' '}
                  <strong className="text-white">19 communes de Bruxelles-Capitale</strong> et rayonnent dans un périmètre de{' '}
                  <strong className="text-white">60 km alentour</strong> (Brabant wallon, périphérie flamande et axes wallons) sans frais de déplacement cachés.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 py-3.5 border-y border-white/10">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-5 h-5 text-[#ef232a] shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-300">Arrivée Bruxelles</p>
                      <p className="text-sm font-bold text-white tabular-nums">15–30 min</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-300">Rayon 60 km</p>
                      <p className="text-sm font-bold text-white tabular-nums">Brabant &amp; axes proches</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
                    <div>
                      <p className="text-[11px] text-slate-300">Tarif transparent</p>
                      <p className="text-sm font-bold text-white tabular-nums">Dès 75 € HTVA</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center justify-center gap-2.5 bg-[#dc141b] hover:bg-[#b91016] text-white font-bold text-sm px-5 py-3 rounded-lg shadow-md transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span>Urgence : {PHONE_DISPLAY}</span>
                  </a>
                  <Link
                    href="/tarifs"
                    className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-5 py-3 rounded-lg border border-white/20 transition-colors"
                  >
                    <span>Voir nos tarifs dès 75 €</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ServiceQuoteCard
                  sourceZone="zones-hub"
                  heading="Vérifiez notre disponibilité locale"
                  subheading="Indiquez votre code postal pour connaître le délai exact du camion le plus proche."
                />
              </div>
            </div>
          </div>
        </section>

        {/* Searchable Directory Section */}
        <section className="py-12 sm:py-16 bg-[#f8fafd]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-7">
              <p className="text-xs sm:text-sm font-bold text-[#dc141b]">Annuaire des secteurs</p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#041e4d] mt-1.5 text-balance">
                Trouvez votre commune à Bruxelles, en périphérie ou en Wallonie
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                Sélectionnez une province ou saisissez votre code postal pour consulter les délais d&apos;intervention, les spécificités locales du réseau et les coordonnées d&apos;urgence.
              </p>
            </div>

            {/* Priority Tier-1 Hubs Quick Access */}
            <div className="mb-8 rounded-xl bg-white border border-slate-200 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <h3 className="font-display text-sm sm:text-base font-extrabold text-[#041e4d]">
                  Pôles d&apos;intervention prioritaires (Bruxelles &amp; Grandes Villes)
                </h3>
                <span className="text-xs text-slate-500 tabular-nums">
                  {ZONES_CITIES.filter((c) => c.tier === 1).length} secteurs principaux
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
                {ZONES_CITIES.filter((c) => c.tier === 1)
                  .sort(
                    (a, b) =>
                      Number(b.isBigCity) - Number(a.isBigCity) ||
                      Number(Boolean(b.parentCitySlug)) - Number(Boolean(a.parentCitySlug))
                  )
                  .slice(0, 24)
                  .map((hub) => (
                  <Link
                    key={hub.slug}
                    href={`/zones-d-intervention/${hub.slug}`}
                    className="group rounded-lg border border-slate-200 hover:border-[#041e4d]/40 bg-[#f8fafd] px-3 py-2 text-xs transition-colors flex items-center justify-between gap-1.5"
                  >
                    <span className="font-bold text-[#041e4d] group-hover:text-[#dc141b] truncate">
                      {hub.name}
                    </span>
                    <span className="text-[11px] text-slate-500 tabular-nums shrink-0">
                      {hub.postalCodes[0]}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <ZonesHubClient />

            <div className="mt-8 rounded-xl bg-white border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong className="text-[#041e4d]">Votre commune ne figure pas dans la liste ?</strong>{' '}
                  Nos équipes basées à Bruxelles rayonnent dans un rayon de 60 km (Zaventem, Dilbeek, Waterloo, Wavre, Nivelles, Namur, Charleroi…) ainsi que vers nos autres pôles belges sans surcoût caché.
                </p>
              </div>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 bg-[#041e4d] hover:bg-[#06296b] text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-lg whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>{PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Interactive 19 Brussels Communes Map */}
        <BrusselsCoverageMap variant="services" />

        <BottomCtaBanner />
      </main>

      <Footer />
    </div>
  );
}
