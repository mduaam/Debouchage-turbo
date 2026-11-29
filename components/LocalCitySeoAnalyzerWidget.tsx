'use client';

import { useState } from 'react';
import { BarChart3, CheckCircle2, AlertCircle, ChevronDown } from 'lucide-react';
import type { ZoneCity } from '@/lib/zones-data';
import { analyzeLocalCityPage } from '@/lib/seo-analyzer';
import { useRecordPageLoad } from '@/lib/use-page-load-tracker';

interface LocalCitySeoAnalyzerWidgetProps {
  city: ZoneCity;
}

export function LocalCitySeoAnalyzerWidget({ city }: LocalCitySeoAnalyzerWidgetProps) {
  const [expanded, setExpanded] = useState(true);
  const analysis = analyzeLocalCityPage(city);
  useRecordPageLoad(`/zones-d-intervention/${city.slug}`);

  return (
    <section
      id="audit-seo-local"
      className="py-10 bg-slate-50 border-t border-slate-200"
      aria-label="Analyseur SEO local de la page ville"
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
                  Analyseur SEO Local · Tier {city.tier} · {city.province}
                </p>
                <h2 className="font-display text-lg font-extrabold text-[#041e4d]">
                  Indicateurs SEO, lisibilité &amp; unicité locale — {city.name}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right tabular-nums">
                <p className="text-xs text-slate-500">SEO Local · Rédaction BE · Médias</p>
                <p className="text-base font-extrabold text-emerald-700">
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
            <div className="mt-5 pt-5 border-t border-slate-100 space-y-6">
              {/* Top Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 text-xs">
                <div className="rounded-lg bg-[#f8fafd] border border-slate-200 p-3.5">
                  <p className="text-slate-500">Score SEO Local</p>
                  <p className="font-display text-lg font-extrabold text-emerald-700 mt-0.5 tabular-nums">
                    {analysis.seoScore}/100
                  </p>
                  <p className="text-slate-600 mt-0.5">
                    Variantes BE : {analysis.secondaryCoverageRatio} %
                  </p>
                </div>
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
                  <p className="text-slate-500">Unicité locale</p>
                  <p className="font-display text-lg font-extrabold text-[#041e4d] mt-0.5 tabular-nums">
                    {analysis.uniqueLocalRatio} %
                  </p>
                  <p className="text-slate-600 mt-0.5">Cible ≥ 30 %</p>
                </div>
                <div className="rounded-lg bg-[#f8fafd] border border-slate-200 p-3.5">
                  <p className="text-slate-500">Lisibilité</p>
                  <p className="font-display text-lg font-extrabold text-[#041e4d] mt-0.5 tabular-nums">
                    {analysis.readabilityScore}/100
                  </p>
                  <p className="text-slate-600 mt-0.5 truncate">{analysis.readabilityLabel}</p>
                </div>
                <div className="rounded-lg bg-[#f8fafd] border border-slate-200 p-3.5">
                  <p className="text-slate-500">Volume total</p>
                  <p className="font-display text-lg font-extrabold text-[#041e4d] mt-0.5 tabular-nums">
                    {analysis.wordCount} mots
                  </p>
                  <p className="text-slate-600 mt-0.5">Contenu indexable</p>
                </div>
                <div className="rounded-lg bg-[#f8fafd] border border-slate-200 p-3.5">
                  <p className="text-slate-500">Title / Meta Desc.</p>
                  <p className="font-display text-lg font-extrabold text-[#041e4d] mt-0.5 tabular-nums">
                    {analysis.metaTitleLength} / {analysis.metaDescriptionLength}
                  </p>
                  <p className="text-slate-600 mt-0.5">caractères</p>
                </div>
              </div>

              {/* SERP Snippet Preview */}
              <div className="rounded-lg border border-slate-200 bg-[#f8fafd] p-4">
                <p className="text-[11px] font-bold text-slate-500 mb-1.5">
                  Aperçu SERP Google ({city.slug})
                </p>
                <p className="text-sm sm:text-base font-bold text-[#1a0dab] leading-snug">
                  {analysis.metaTitle}
                </p>
                <p className="text-xs text-emerald-800 mt-0.5 tabular-nums">
                  https://debouchage-turbo.be/zones-d-intervention/{city.slug}
                </p>
                <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                  {analysis.metaDescription}
                </p>
              </div>

              {/* Dual Checklists: Keywords/Entities & Structure/Technical */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-bold text-[#041e4d] mb-2.5">
                    Checklist mots-clés &amp; signaux locaux
                  </p>
                  <div className="space-y-2">
                    {analysis.keywordChecklist.map((item) => (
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
                  <p className="text-xs font-bold text-[#041e4d] mb-2.5">
                    Checklist structure, Schema.org &amp; maillage interne
                  </p>
                  <div className="space-y-2">
                    {analysis.structureChecklist.map((item) => (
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

              {/* Secondary Keywords & Belgian Semantic Variants */}
              <div>
                <p className="text-xs font-bold text-[#041e4d] mb-2.5">
                  Mots-clés secondaires, synonymes &amp; variantes belges ({analysis.secondaryCoverageRatio} %)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {analysis.secondaryKeywordsChecklist.map((item) => (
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

              {/* Natural Belgian French & Editorial Quality Checklist */}
              <div>
                <p className="text-xs font-bold text-[#041e4d] mb-2.5">
                  Qualité rédactionnelle, ton &amp; français belge naturel ({analysis.editorialQuality.editorialScore}/100 · {analysis.editorialQuality.toneProfile})
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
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

              {/* Media Volume, Placement & Schema Alignment Checklist */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                  <p className="text-xs font-bold text-[#041e4d] tabular-nums">
                    Médias, volume &amp; placement SEO ({analysis.mediaQuality.mediaScore}/100 · {analysis.mediaQuality.imageCount} image · cible {analysis.mediaQuality.recommendedRange})
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {analysis.mediaQuality.placementSummary}
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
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
