import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SeoPerformanceOverview } from '@/components/SeoPerformanceOverview';
import { buildSeoPerformanceOverview } from '@/lib/seo-overview';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin SEO · Performance Overview | Debouchage Turbo',
  description:
    'Console interne de pilotage SEO : scores en temps réel, métadonnées SERP et checklists sémantiques de toutes les pages services et zones locales.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminSeoPage() {
  const initialData = buildSeoPerformanceOverview();

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafd] text-slate-900 overflow-x-hidden">
      <Navbar />

      <main className="flex-1">
        <header className="bg-[#031d4f] text-white py-8 sm:py-10 border-b border-white/10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <nav
              aria-label="Fil d'Ariane"
              className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-300"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Accueil
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="text-slate-300">Admin</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="text-white font-semibold" aria-current="page">
                SEO Performance Overview
              </span>
            </nav>

            <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#ef232a]">
                  Outil interne d&apos;audit SEO · Services &amp; Zones locales
                </p>
                <h1 className="font-display text-[26px] sm:text-[34px] font-extrabold leading-tight tracking-tight text-white mt-1 text-balance">
                  Pilotage SEO &amp; Qualité Éditoriale en Temps Réel
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-200 shrink-0">
                <Link
                  href="/services"
                  className="px-3 py-1.5 rounded-lg border border-white/20 hover:bg-white/10 font-semibold transition-colors whitespace-nowrap"
                >
                  Catalogue services
                </Link>
                <Link
                  href="/zones-d-intervention"
                  className="px-3 py-1.5 rounded-lg border border-white/20 hover:bg-white/10 font-semibold transition-colors whitespace-nowrap"
                >
                  Hub zones locales
                </Link>
              </div>
            </div>
          </div>
        </header>

        <SeoPerformanceOverview initialData={initialData} />
      </main>

      <Footer />
    </div>
  );
}
