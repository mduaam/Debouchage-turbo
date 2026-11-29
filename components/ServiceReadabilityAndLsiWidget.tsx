'use client';

import { useState } from 'react';
import { BarChart3, CheckCircle2, AlertCircle, ChevronDown } from 'lucide-react';
import type { ServiceSeoContent } from '@/lib/services-seo-data';
import { analyzeServiceSeo } from '@/lib/seo-analyzer';
import { useRecordPageLoad } from '@/lib/use-page-load-tracker';

interface ServiceReadabilityAndLsiWidgetProps {
  seo: ServiceSeoContent;
}

export function ServiceReadabilityAndLsiWidget({ seo }: ServiceReadabilityAndLsiWidgetProps) {
  const [expanded, setExpanded] = useState(true);
  const analysis = analyzeServiceSeo(seo);
  useRecordPageLoad(`/services/${seo.slug}`);

  return (
    <section
      id="audit-semantique"
      className="py-10 bg-slate-50 border-t border-slate-200"
      aria-label="Indicateurs SEO et lisibilité de la page service"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="rounded-xl bg-white border border-slate-200 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#041e4d]/10 text-[#041e4d] flex items-center justify-center shrink-0">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#dc141b]">
                  Indicateur SEO · Page Service
                </p>
                <h2 className="font-display text-lg font-extrabold text-[#041e4d]">
                  Score de lisibilité &amp; checklist sémantique ({seo.slug})
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right tabular-nums">
                <p className="text-xs text-slate-500">SEO · Rédaction BE · Médias</p>
                <p className="text-base font-extrabold text-[#041e4d]">
                  {analysis.seoScore}/100 · {analysis.editorialQuality.editorialScore}/100 ·{' '}
                  {analysis.mediaQuality.mediaScore}/100
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-[#041e4d] hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{expanded ? 'Masquer' : 'Afficher'}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`}
                />
              </button>
            </div>
          </div>

          {expanded && (
            <div className="mt-5 pt-5 border-t border-slate-100 space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-xs">
                <div className="rounded-lg bg-[#f8fafd] border border-slate-200 p-3.5">
                  <p className="text-slate-500">Français belge</p>
                  <p className="font-display text-lg font-extrabold text-emerald-700 mt-0.5 tabular-nums">
                    {analysis.editorialQuality.editorialScore}/100
                  </p>
                  <p className="text-slate-600 mt-0.5 truncate">
                    {analysis.editorialQuality.label}
                  </p>
                </div>
                <div className="rounded-lg bg-[#f8fafd] border border-slate-200 p-3.5">
                  <p className="text-slate-500">Lisibilité (Kandel)</p>
                  <p className="font-display text-lg font-extrabold text-[#041e4d] mt-0.5 tabular-nums">
                    {analysis.readabilityScore}/100
                  </p>
                  <p className="text-slate-600 mt-0.5">{analysis.readabilityLabel}</p>
                </div>
                <div className="rounded-lg bg-[#f8fafd] border border-slate-200 p-3.5">
                  <p className="text-slate-500">Volume éditorial</p>
                  <p className="font-display text-lg font-extrabold text-[#041e4d] mt-0.5 tabular-nums">
                    {analysis.wordCount} mots
                  </p>
                  <p className="text-slate-600 mt-0.5 tabular-nums">
                    {analysis.avgSentenceLength} mots/phrase
                  </p>
                </div>
                <div className="rounded-lg bg-[#f8fafd] border border-slate-200 p-3.5">
                  <p className="text-slate-500">Longueur Title</p>
                  <p className="font-display text-lg font-extrabold text-[#041e4d] mt-0.5 tabular-nums">
                    {analysis.metaTitleLength} car.
                  </p>
                  <p className="text-slate-600 mt-0.5">Cible : 35–65 car.</p>
                </div>
                <div className="rounded-lg bg-[#f8fafd] border border-slate-200 p-3.5 col-span-2 sm:col-span-1">
                  <p className="text-slate-500">Longueur Meta Desc.</p>
                  <p className="font-display text-lg font-extrabold text-[#041e4d] mt-0.5 tabular-nums">
                    {analysis.metaDescriptionLength} car.
                  </p>
                  <p className="text-slate-600 mt-0.5">Cible : 120–165 car.</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-[#041e4d] mb-3">
                  Checklist mots-clés &amp; entités sémantiques
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {analysis.checklist.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 flex items-start gap-2.5 text-xs"
                    >
                      {item.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0">
                        <p className="font-bold text-[#041e4d] truncate">{item.label}</p>
                        <p className="text-slate-500 tabular-nums mt-0.5">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-[#041e4d] mb-3">
                  Qualité rédactionnelle, ton &amp; français belge naturel ({analysis.editorialQuality.editorialScore}/100 · {analysis.editorialQuality.toneProfile})
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {analysis.editorialQuality.checklist.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 flex items-start gap-2.5 text-xs"
                    >
                      {item.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0">
                        <p className="font-bold text-[#041e4d]">{item.label}</p>
                        <p className="text-slate-500 tabular-nums mt-0.5">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <p className="text-xs font-bold text-[#041e4d] tabular-nums">
                    Médias, volume &amp; placement SEO ({analysis.mediaQuality.mediaScore}/100 · {analysis.mediaQuality.imageCount} images · cible {analysis.mediaQuality.recommendedRange})
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {analysis.mediaQuality.placementSummary}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {analysis.mediaQuality.checklist.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 flex items-start gap-2.5 text-xs"
                    >
                      {item.passed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0">
                        <p className="font-bold text-[#041e4d]">{item.label}</p>
                        <p className="text-slate-500 tabular-nums mt-0.5">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
