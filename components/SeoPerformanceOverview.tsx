'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Download,
  Gauge,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import {
  buildSeoPerformanceOverview,
  type SeoOverviewPayload,
  type SeoPageOverviewItem,
} from '@/lib/seo-overview';
import { usePageLoadTracker } from '@/lib/use-page-load-tracker';

interface SeoPerformanceOverviewProps {
  initialData?: SeoOverviewPayload;
}

type TypeFilter = 'all' | 'urgent' | 'service' | 'local' | 'attention';
type SortMode = 'priority' | 'score-desc' | 'load-desc' | 'words-asc' | 'alpha';

function getLoadToneClass(ms: number): string {
  if (ms <= 250) return 'text-emerald-700';
  if (ms <= 600) return 'text-amber-700';
  return 'text-[#dc141b]';
}

function isPageUrgent(item: SeoPageOverviewItem): boolean {
  return item.seoScore < 85 || item.overallScore < 85;
}

interface FailingDiagnostics {
  failingMetadata: { label: string; detail: string }[];
  failingKeywords: { label: string; detail: string }[];
  failingOther: { category: string; label: string; detail: string }[];
}

function getFailingDiagnostics(item: SeoPageOverviewItem): FailingDiagnostics {
  const failingMetadata: { label: string; detail: string }[] = [];
  const failingKeywords: { label: string; detail: string }[] = [];
  const failingOther: { category: string; label: string; detail: string }[] = [];

  if (!item.metaTitleOk) {
    failingMetadata.push({
      label: `Balise Title hors cible (${item.metaTitleLength} car.)`,
      detail: `Longueur requise : ${item.metaTitleRange}`,
    });
  }

  if (!item.metaDescriptionOk) {
    failingMetadata.push({
      label: `Meta Description hors cible (${item.metaDescriptionLength} car.)`,
      detail: `Longueur requise : ${item.metaDescriptionRange}`,
    });
  }

  for (const group of item.checklistGroups) {
    const groupTitleLower = group.title.toLowerCase();
    const isKeywordGroup =
      groupTitleLower.includes('mot') ||
      groupTitleLower.includes('sémantique') ||
      groupTitleLower.includes('signaux locaux');
    const isMetaOrStructureGroup =
      groupTitleLower.includes('média') ||
      groupTitleLower.includes('schema') ||
      groupTitleLower.includes('structure');

    for (const check of group.items) {
      if (check.passed) continue;

      if (isKeywordGroup) {
        failingKeywords.push({ label: check.label, detail: check.detail });
      } else if (
        isMetaOrStructureGroup ||
        /title|meta|h1|schema|alt|slug|canon/i.test(check.label)
      ) {
        failingMetadata.push({ label: check.label, detail: check.detail });
      } else {
        failingOther.push({
          category: group.title,
          label: check.label,
          detail: check.detail,
        });
      }
    }
  }

  const seenLabels = new Set([
    ...failingMetadata.map((f) => f.label),
    ...failingKeywords.map((f) => f.label),
    ...failingOther.map((f) => f.label),
  ]);

  for (const att of item.attentionItems) {
    if (seenLabels.has(att.label)) continue;
    if (
      (!item.metaTitleOk && att.label.startsWith('Longueur Title hors cible')) ||
      (!item.metaDescriptionOk && att.label.startsWith('Longueur Meta Description hors cible'))
    ) {
      continue;
    }

    if (att.category === 'Métadonnées SERP' || att.category === 'Médias & Schema') {
      failingMetadata.push({ label: att.label, detail: att.detail });
    } else if (att.category === 'Mots-clés & sémantique') {
      failingKeywords.push({ label: att.label, detail: att.detail });
    } else {
      failingOther.push({
        category: att.category,
        label: att.label,
        detail: att.detail,
      });
    }
  }

  return { failingMetadata, failingKeywords, failingOther };
}

function formatTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat('fr-BE', {
    dateStyle: 'medium',
    timeStyle: 'medium',
  }).format(date);
}

function escapeCsvField(value: string | number): string {
  const str = String(value);
  if (/[",\n;]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function SeoPerformanceOverview({ initialData }: SeoPerformanceOverviewProps) {
  const [payload, setPayload] = useState<SeoOverviewPayload>(
    () => initialData ?? buildSeoPerformanceOverview()
  );
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshError, setRefreshError] = useState<string | null>(null);

  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [provinceFilter, setProvinceFilter] = useState<string>('all');
  const [sortMode, setSortMode] = useState<SortMode>('priority');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [visibleLimit, setVisibleLimit] = useState(24);

  const provinces = useMemo(() => {
    const set = new Set<string>();
    for (const item of payload.items) {
      if (item.province) set.add(item.province);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'fr'));
  }, [payload.items]);

  const attentionQueue = useMemo(() => {
    return payload.items
      .filter(
        (item) =>
          item.seoScore < 100 ||
          item.editorialScore < 100 ||
          item.mediaScore < 100 ||
          item.attentionItems.length > 0
      )
      .sort((a, b) => b.gapTo100 - a.gapTo100 || b.attentionItems.length - a.attentionItems.length);
  }, [payload.items]);

  const urgentQueue = useMemo(
    () => attentionQueue.filter((item) => isPageUrgent(item)),
    [attentionQueue]
  );

  const baseFilteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return payload.items.filter((item) => {
      if (typeFilter === 'urgent' && !isPageUrgent(item)) return false;
      if (typeFilter === 'service' && item.type !== 'service') return false;
      if (typeFilter === 'local' && item.type !== 'local') return false;
      if (
        typeFilter === 'attention' &&
        item.seoScore === 100 &&
        item.editorialScore === 100 &&
        item.mediaScore === 100 &&
        item.attentionItems.length === 0
      ) {
        return false;
      }

      if (provinceFilter !== 'all') {
        if (item.type !== 'local' || item.province !== provinceFilter) return false;
      }

      if (!query) return true;

      const searchable = [
        item.title,
        item.slug,
        item.route,
        item.category,
        item.primaryKeyword,
        item.metaTitle,
        ...(item.postalCodes ?? []),
      ]
        .join(' ')
        .toLowerCase();

      return searchable.includes(query);
    });
  }, [payload.items, provinceFilter, searchQuery, typeFilter]);

  const autoProbeRoutesKey = useMemo(
    () =>
      baseFilteredItems
        .slice(0, visibleLimit)
        .map((item) => item.route)
        .join('|'),
    [baseFilteredItems, visibleLimit]
  );

  const { timings, isProbing, probeProgress, probeRoutes, clearTimings } =
    usePageLoadTracker(autoProbeRoutesKey);

  const filteredItems = useMemo(() => {
    const sorted = [...baseFilteredItems];
    if (sortMode === 'priority') {
      sorted.sort((a, b) => {
        if (b.gapTo100 !== a.gapTo100) return b.gapTo100 - a.gapTo100;
        if (b.attentionItems.length !== a.attentionItems.length) {
          return b.attentionItems.length - a.attentionItems.length;
        }
        if (a.type !== b.type) return a.type === 'service' ? -1 : 1;
        return a.title.localeCompare(b.title, 'fr');
      });
    } else if (sortMode === 'score-desc') {
      sorted.sort((a, b) => {
        if (b.overallScore !== a.overallScore) return b.overallScore - a.overallScore;
        return b.wordCount - a.wordCount;
      });
    } else if (sortMode === 'load-desc') {
      sorted.sort((a, b) => {
        const loadA = timings[a.route]?.avgMs ?? -1;
        const loadB = timings[b.route]?.avgMs ?? -1;
        if (loadB !== loadA) return loadB - loadA;
        return a.title.localeCompare(b.title, 'fr');
      });
    } else if (sortMode === 'words-asc') {
      sorted.sort((a, b) => a.wordCount - b.wordCount);
    } else {
      sorted.sort((a, b) => a.title.localeCompare(b.title, 'fr'));
    }

    return sorted;
  }, [baseFilteredItems, sortMode, timings]);

  const visibleItems = useMemo(
    () => filteredItems.slice(0, visibleLimit),
    [filteredItems, visibleLimit]
  );

  const loadStats = useMemo(() => {
    let measuredCount = 0;
    let totalAvgMs = 0;

    for (const item of payload.items) {
      const record = timings[item.route];
      if (record) {
        measuredCount += 1;
        totalAvgMs += record.avgMs;
      }
    }

    return {
      measuredCount,
      avgLoadMs: measuredCount > 0 ? Math.round(totalAvgMs / measuredCount) : null,
    };
  }, [payload.items, timings]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    setRefreshError(null);
    try {
      const response = await fetch('/api/admin/seo-overview', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const nextPayload = (await response.json()) as SeoOverviewPayload;
      setPayload(nextPayload);
    } catch {
      // Fallback to synchronous local evaluation if offline/preview fails
      setPayload(buildSeoPerformanceOverview());
      setRefreshError('Actualisation serveur indisponible : calcul local exécuté.');
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Type',
      'Page',
      'Route',
      'Statut',
      'Score SEO',
      'Qualite Editoriale BE',
      'Qualite Medias',
      'Ecart 100',
      'Mots',
      'Title Car.',
      'Meta Desc. Car.',
      'Controles Valides',
      'Dernier chargement (ms)',
      'Chargement moyen (ms)',
      'Mesures',
      'Points Attention',
    ];

    const rows = filteredItems.map((item) => {
      const timing = timings[item.route];
      const statusLabel = isPageUrgent(item)
        ? 'Urgent (< 85)'
        : item.seoScore < 100 || item.editorialScore < 100 || item.mediaScore < 100
          ? 'A optimiser'
          : 'Optimal (100/100)';

      return [
        item.type === 'service' ? 'Service' : 'Zone locale',
        item.title,
        item.route,
        statusLabel,
        item.seoScore,
        item.editorialScore,
        item.mediaScore,
        item.gapTo100,
        item.wordCount,
        item.metaTitleLength,
        item.metaDescriptionLength,
        `${item.passedChecksCount}/${item.totalChecksCount}`,
        timing ? timing.lastMs : 'Non mesure',
        timing ? timing.avgMs : 'Non mesure',
        timing ? timing.samples : 0,
        item.attentionItems.map((a) => `${a.category}: ${a.label}`).join(' | ') || 'Aucun',
      ];
    });

    const csvContent = [
      headers.map(escapeCsvField).join(','),
      ...rows.map((r) => r.map(escapeCsvField).join(',')),
    ].join('\n');

    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `seo-performance-overview-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const resetFilters = () => {
    setTypeFilter('all');
    setProvinceFilter('all');
    setSortMode('priority');
    setSearchQuery('');
    setVisibleLimit(24);
  };

  const { summary } = payload;

  return (
    <section
      aria-label="SEO Performance Overview"
      className="py-8 sm:py-10 bg-[#f8fafd] min-h-[70vh]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
        {/* Console Header Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#041e4d]">
              SEO Performance Overview
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5 tabular-nums">
              {summary.totalPages} pages auditées ({summary.servicePagesCount} services ·{' '}
              {summary.localPagesCount} zones locales) ·{' '}
              {isProbing
                ? `Mesure des temps (${probeProgress.completed}/${probeProgress.total})...`
                : loadStats.measuredCount > 0 && loadStats.avgLoadMs !== null
                  ? `Chargement moyen : ${loadStats.avgLoadMs} ms (${loadStats.measuredCount}/${summary.totalPages} mesurées)`
                  : 'Temps de chargement : en attente'}{' '}
              · Dernier calcul : {formatTimestamp(payload.generatedAt)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void probeRoutes(payload.items.map((item) => item.route))}
              disabled={isProbing}
              className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-[#041e4d] inline-flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0 tabular-nums"
            >
              <Gauge className="w-3.5 h-3.5" />
              <span>
                {isProbing
                  ? `Mesure ${probeProgress.completed}/${probeProgress.total}...`
                  : `Mesurer tout (${summary.totalPages})`}
              </span>
            </button>

            {loadStats.measuredCount > 0 && (
              <button
                type="button"
                onClick={clearTimings}
                className="px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-600 hover:text-[#dc141b] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Effacer mesures</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-[#041e4d] inline-flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Analyse...' : 'Actualiser l’audit'}</span>
            </button>

            <button
              type="button"
              onClick={handleExportCsv}
              className="px-3.5 py-2 rounded-lg bg-[#041e4d] hover:bg-[#062a6b] text-xs font-bold text-white inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Exporter CSV</span>
            </button>
          </div>
        </div>

        {refreshError && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
            <span>{refreshError}</span>
          </div>
        )}

        {/* 4-Column Executive KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <p className="text-xs font-medium text-slate-500">Pages à 100/100</p>
            <p className="font-display text-2xl sm:text-[28px] font-extrabold text-emerald-700 mt-1 tabular-nums">
              {summary.perfectPagesCount}/{summary.totalPages}
            </p>
            <p className="text-xs text-slate-600 mt-1 tabular-nums">
              {Math.round((summary.perfectPagesCount / Math.max(summary.totalPages, 1)) * 100)} % du
              parc optimal
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <p className="text-xs font-medium text-slate-500">Score SEO moyen</p>
            <p className="font-display text-2xl sm:text-[28px] font-extrabold text-[#041e4d] mt-1 tabular-nums">
              {summary.avgSeoScore}/100
            </p>
            <p className="text-xs text-slate-600 mt-1 tabular-nums">
              {summary.passedChecklistCount}/{summary.totalChecklistCount} contrôles validés
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <p className="text-xs font-medium text-slate-500">Rédaction BE &amp; Médias</p>
            <p className="font-display text-2xl sm:text-[28px] font-extrabold text-[#041e4d] mt-1 tabular-nums">
              {summary.avgEditorialScore} / {summary.avgMediaScore}
            </p>
            <p className="text-xs text-slate-600 mt-1 tabular-nums">
              Volume moyen : {summary.avgWordCount} mots/page
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            <p className="text-xs font-medium text-slate-500">Attention immédiate (&lt; 100)</p>
            <p
              className={`font-display text-2xl sm:text-[28px] font-extrabold mt-1 tabular-nums ${
                summary.attentionPagesCount > 0 ? 'text-[#dc141b]' : 'text-emerald-700'
              }`}
            >
              {summary.attentionPagesCount} {summary.attentionPagesCount > 1 ? 'pages' : 'page'}
            </p>
            <p className="text-xs text-slate-600 mt-1 tabular-nums">
              {urgentQueue.length > 0
                ? `${urgentQueue.length} urgente${urgentQueue.length > 1 ? 's' : ''} (< 85) · `
                : '0 urgente (< 85) · '}
              {summary.totalAttentionIssues}{' '}
              {summary.totalAttentionIssues > 1 ? 'actions détectées' : 'action détectée'}
            </p>
          </div>
        </div>

        {/* Immediate Attention Priority Callout */}
        {attentionQueue.length > 0 ? (
          <div
            className={`rounded-xl border p-4 sm:p-5 ${
              urgentQueue.length > 0
                ? 'border-[#dc141b]/35 bg-red-50/50'
                : 'border-amber-200 bg-amber-50/70'
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <AlertTriangle
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    urgentQueue.length > 0 ? 'text-[#dc141b]' : 'text-amber-700'
                  }`}
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-bold text-slate-900">
                      Actions prioritaires pour atteindre 100/100 ({attentionQueue.length}{' '}
                      {attentionQueue.length > 1 ? 'pages concernées' : 'page concernée'})
                    </h3>
                    {urgentQueue.length > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-[#dc141b]/30 bg-[#dc141b]/10 px-2 py-0.5 text-[11px] font-bold text-[#dc141b] whitespace-nowrap shrink-0 tabular-nums">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>
                          Urgent : {urgentQueue.length}{' '}
                          {urgentQueue.length > 1 ? 'pages < 85/100' : 'page < 85/100'}
                        </span>
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-700 mt-1">
                    {urgentQueue.length > 0
                      ? 'Des pages sont passées sous le seuil critique de 85/100 et nécessitent une correction prioritaire de leurs métadonnées ou mots-clés.'
                      : 'Les pages ci-dessous présentent au moins un indicateur SEO, éditorial ou média inférieur à 100/100.'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {urgentQueue.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setTypeFilter('urgent');
                      setVisibleLimit(50);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#dc141b] text-white hover:bg-[#b80f16] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
                  >
                    Filtrer Urgent ({urgentQueue.length})
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setTypeFilter('attention');
                    setVisibleLimit(50);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-amber-900 text-white hover:bg-amber-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
                >
                  Filtrer &lt; 100 ({attentionQueue.length})
                </button>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-amber-200/80 divide-y divide-amber-200/60">
              {attentionQueue.slice(0, 6).map((item) => {
                const urgent = isPageUrgent(item);
                const diag = getFailingDiagnostics(item);
                const topFailure =
                  diag.failingMetadata[0]?.label ??
                  diag.failingKeywords[0]?.label ??
                  item.attentionItems[0]?.label ??
                  'Score partiel à optimiser';

                return (
                  <div
                    key={item.id}
                    className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        {urgent && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-[#dc141b]/30 bg-[#dc141b]/10 px-1.5 py-0.5 text-[11px] font-bold text-[#dc141b] whitespace-nowrap shrink-0">
                            <AlertCircle className="w-3 h-3 shrink-0" />
                            <span>Urgent</span>
                          </span>
                        )}
                        <span className="font-bold text-slate-900">{item.title}</span>
                        <span className="text-slate-500" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-slate-600">{item.route}</span>
                      </div>
                      <p className="text-slate-700 mt-0.5 truncate tabular-nums">
                        {diag.failingMetadata.length > 0 && (
                          <span className="font-semibold text-[#dc141b]">
                            Métadonnées : {diag.failingMetadata.length} échec
                            {diag.failingMetadata.length > 1 ? 's' : ''} ·{' '}
                          </span>
                        )}
                        {diag.failingKeywords.length > 0 && (
                          <span className="font-semibold text-[#dc141b]">
                            Mots-clés : {diag.failingKeywords.length} manquant
                            {diag.failingKeywords.length > 1 ? 's' : ''} ·{' '}
                          </span>
                        )}
                        <span>{topFailure}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 tabular-nums">
                      <span className="font-bold text-[#dc141b]">
                        SEO {item.seoScore}/100 · Éd. {item.editorialScore}/100 · Méd.{' '}
                        {item.mediaScore}/100
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setTypeFilter(urgent ? 'urgent' : 'attention');
                          setExpandedIds((prev) => ({ ...prev, [item.id]: true }));
                        }}
                        className="text-xs font-bold text-[#041e4d] underline underline-offset-2 hover:text-[#dc141b] cursor-pointer whitespace-nowrap"
                      >
                        Inspecter
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Parc optimal : {summary.totalPages}/{summary.totalPages} pages atteignent 100/100
                </h3>
                <p className="text-xs text-slate-700 mt-0.5">
                  Tous les titres, méta-descriptions, checklists sémantiques, critères rédactionnels
                  belges et contrôles médias des services et communes sont conformes.
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-800 tabular-nums whitespace-nowrap">
              0 alerte critique · {summary.passedChecklistCount} contrôles validés
            </span>
          </div>
        )}

        {/* Filter & Search Toolbar */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setTypeFilter('all');
                setVisibleLimit(24);
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                typeFilter === 'all'
                  ? 'bg-white text-[#041e4d] shadow-xs'
                  : 'text-slate-600 hover:text-[#041e4d]'
              }`}
            >
              Toutes ({summary.totalPages})
            </button>
            <button
              type="button"
              onClick={() => {
                setTypeFilter('service');
                setProvinceFilter('all');
                setVisibleLimit(24);
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                typeFilter === 'service'
                  ? 'bg-white text-[#041e4d] shadow-xs'
                  : 'text-slate-600 hover:text-[#041e4d]'
              }`}
            >
              Services ({summary.servicePagesCount})
            </button>
            <button
              type="button"
              onClick={() => {
                setTypeFilter('local');
                setVisibleLimit(24);
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                typeFilter === 'local'
                  ? 'bg-white text-[#041e4d] shadow-xs'
                  : 'text-slate-600 hover:text-[#041e4d]'
              }`}
            >
              Zones locales ({summary.localPagesCount})
            </button>
            <button
              type="button"
              onClick={() => {
                setTypeFilter('urgent');
                setVisibleLimit(50);
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                typeFilter === 'urgent'
                  ? 'bg-white text-[#dc141b] shadow-xs'
                  : urgentQueue.length > 0
                    ? 'text-[#dc141b] hover:bg-white/60'
                    : 'text-slate-600 hover:text-[#dc141b]'
              }`}
            >
              Urgent &lt; 85 ({urgentQueue.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setTypeFilter('attention');
                setVisibleLimit(50);
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                typeFilter === 'attention'
                  ? 'bg-white text-[#dc141b] shadow-xs'
                  : 'text-slate-600 hover:text-[#dc141b]'
              }`}
            >
              À corriger ({attentionQueue.length})
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 lg:max-w-xl justify-end">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <label htmlFor="seo-overview-search" className="sr-only">
                Rechercher une page service ou commune
              </label>
              <input
                id="seo-overview-search"
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleLimit(24);
                }}
                placeholder="Page, commune, code postal, mot-clé..."
                className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 bg-[#f8fafd] text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#041e4d]/25"
              />
            </div>

            {typeFilter !== 'service' && (
              <div className="shrink-0">
                <label htmlFor="seo-province-filter" className="sr-only">
                  Filtrer par province
                </label>
                <select
                  id="seo-province-filter"
                  value={provinceFilter}
                  onChange={(e) => {
                    setProvinceFilter(e.target.value);
                    setVisibleLimit(24);
                  }}
                  className="h-9 px-3 rounded-lg border border-slate-200 bg-[#f8fafd] text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#041e4d]/25"
                >
                  <option value="all">Toutes provinces</option>
                  {provinces.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="flex items-center gap-1.5 shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
              <label htmlFor="seo-sort-mode" className="sr-only">
                Trier les pages
              </label>
              <select
                id="seo-sort-mode"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="h-9 px-3 rounded-lg border border-slate-200 bg-[#f8fafd] text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#041e4d]/25"
              >
                <option value="priority">Priorité (&lt; 100 d&apos;abord)</option>
                <option value="score-desc">Score décroissant</option>
                <option value="load-desc">Temps de chargement décroissant</option>
                <option value="words-asc">Mots croissant</option>
                <option value="alpha">Ordre alphabétique</option>
              </select>
            </div>
          </div>
        </div>

        {/* Status Cards List / Empty State */}
        {filteredItems.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <h3 className="font-display text-base font-bold text-[#041e4d] mt-3">
              {typeFilter === 'urgent'
                ? 'Aucune page urgente (< 85/100)'
                : typeFilter === 'attention'
                  ? 'Aucune page en dessous de 100/100'
                  : 'Aucune page ne correspond aux filtres actuels'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-md mx-auto">
              {typeFilter === 'urgent'
                ? 'Aucune page service ou locale ne présente un score d’optimisation inférieur à 85/100.'
                : typeFilter === 'attention'
                  ? 'Toutes les pages service et locales respectent l’ensemble des critères SEO, éditoriaux et médias.'
                  : 'Modifiez votre recherche ou réinitialisez les filtres pour afficher toutes les pages.'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 px-4 py-2 rounded-lg bg-[#041e4d] hover:bg-[#062a6b] text-xs font-bold text-white transition-colors cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
              <span>
                Affichage de {visibleItems.length} sur {filteredItems.length}{' '}
                {filteredItems.length > 1 ? 'pages' : 'page'}
              </span>
              {filteredItems.length > visibleLimit && (
                <button
                  type="button"
                  onClick={() => setVisibleLimit(filteredItems.length)}
                  className="font-bold text-[#041e4d] hover:text-[#dc141b] underline underline-offset-2 cursor-pointer"
                >
                  Tout afficher ({filteredItems.length})
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {visibleItems.map((item) => {
                const isExpanded = Boolean(expandedIds[item.id]);
                const loadTiming = timings[item.route];
                const isUrgent = isPageUrgent(item);
                const diagnostics = getFailingDiagnostics(item);
                const hasFailures =
                  diagnostics.failingMetadata.length > 0 ||
                  diagnostics.failingKeywords.length > 0 ||
                  diagnostics.failingOther.length > 0 ||
                  item.attentionItems.length > 0;
                const isPerfect =
                  item.seoScore === 100 &&
                  item.editorialScore === 100 &&
                  item.mediaScore === 100 &&
                  !hasFailures;

                return (
                  <article
                    key={item.id}
                    className={`rounded-xl border bg-white p-5 flex flex-col justify-between ${
                      isUrgent ? 'border-[#dc141b]/45' : 'border-slate-200'
                    }`}
                  >
                    <div>
                      {/* Card Header */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-slate-500">
                            <span>{item.type === 'service' ? 'Page Service' : 'Zone locale'}</span>
                            <span className="mx-1.5" aria-hidden="true">
                              ·
                            </span>
                            <span>{item.category}</span>
                            {item.postalCodes && item.postalCodes.length > 0 && (
                              <>
                                <span className="mx-1.5" aria-hidden="true">
                                  ·
                                </span>
                                <span className="tabular-nums">{item.postalCodes[0]}</span>
                              </>
                            )}
                          </p>
                          <h3 className="font-display text-base sm:text-lg font-extrabold text-[#041e4d] mt-1 leading-snug">
                            {item.title}
                          </h3>
                          <Link
                            href={item.route}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#dc141b] mt-0.5 transition-colors"
                          >
                            <span>{item.route}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                          </Link>
                        </div>

                        <div className="text-right shrink-0 tabular-nums">
                          <div className="inline-flex items-center justify-end gap-2">
                            {isUrgent && (
                              <span className="inline-flex items-center gap-1 rounded-md border border-[#dc141b]/30 bg-[#dc141b]/10 px-2 py-0.5 text-[11px] font-bold text-[#dc141b] whitespace-nowrap shrink-0">
                                <AlertCircle className="w-3 h-3 shrink-0" />
                                <span>Urgent</span>
                              </span>
                            )}
                            <div className="inline-flex items-center gap-1.5">
                              {isPerfect ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                              ) : isUrgent ? (
                                <AlertCircle className="w-4 h-4 text-[#dc141b] shrink-0" />
                              ) : (
                                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                              )}
                              <span
                                className={`font-display text-lg font-extrabold ${
                                  isPerfect
                                    ? 'text-emerald-700'
                                    : isUrgent
                                      ? 'text-[#dc141b]'
                                      : 'text-amber-700'
                                }`}
                              >
                                {item.seoScore}/100
                              </span>
                            </div>
                          </div>
                          <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                            {isPerfect
                              ? 'Optimal · 100/100'
                              : isUrgent
                                ? `Score global ${item.overallScore}/100 · -${item.gapTo100} pts`
                                : `-${item.gapTo100} pts · ${item.attentionItems.length} alerte${item.attentionItems.length > 1 ? 's' : ''}`}
                          </p>
                        </div>
                      </div>

                      {/* Unboxed Metadata & Metrics Summary */}
                      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-600 tabular-nums">
                        <span>
                          Éditorial BE :{' '}
                          <strong
                            className={
                              item.editorialScore === 100 ? 'text-emerald-700' : 'text-amber-700'
                            }
                          >
                            {item.editorialScore}/100
                          </strong>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          Médias :{' '}
                          <strong
                            className={item.mediaScore === 100 ? 'text-emerald-700' : 'text-amber-700'}
                          >
                            {item.mediaScore}/100
                          </strong>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          Volume : <strong className="text-slate-900">{item.wordCount} mots</strong>
                        </span>
                        {typeof item.uniqueLocalRatio === 'number' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>
                              Unicité locale :{' '}
                              <strong
                                className={
                                  item.uniqueLocalRatio >= 30 ? 'text-slate-900' : 'text-[#dc141b]'
                                }
                              >
                                {item.uniqueLocalRatio} %
                              </strong>
                            </span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span>
                          Chargement :{' '}
                          {loadTiming ? (
                            <strong className={getLoadToneClass(loadTiming.lastMs)}>
                              {loadTiming.lastMs} ms
                            </strong>
                          ) : (
                            <strong className="text-slate-500">Non mesuré</strong>
                          )}
                          {loadTiming && (
                            <span className="text-slate-500">
                              {' '}
                              (moy. {loadTiming.avgMs} ms · {loadTiming.samples}× ·{' '}
                              {loadTiming.source === 'navigation' ? 'visite' : 'sonde'})
                            </span>
                          )}
                        </span>
                      </div>

                      {/* Live SERP Metadata Readout */}
                      <div className="mt-3 pt-3 border-t border-slate-100 space-y-1">
                        <div className="flex items-baseline justify-between gap-2 text-xs">
                          <p className="font-bold text-[#1a0dab] truncate">{item.metaTitle}</p>
                          <span
                            className={`text-[11px] font-semibold shrink-0 tabular-nums ${
                              item.metaTitleOk ? 'text-slate-500' : 'text-[#dc141b]'
                            }`}
                          >
                            Title {item.metaTitleLength} car. ({item.metaTitleRange}) ·{' '}
                            {item.metaTitleOk ? 'OK' : 'Échec'}
                          </span>
                        </div>
                        <div className="flex items-baseline justify-between gap-2 text-xs">
                          <p className="text-slate-600 truncate">{item.metaDescription}</p>
                          <span
                            className={`text-[11px] font-semibold shrink-0 tabular-nums ${
                              item.metaDescriptionOk ? 'text-slate-500' : 'text-[#dc141b]'
                            }`}
                          >
                            Meta {item.metaDescriptionLength} car. ({item.metaDescriptionRange}) ·{' '}
                            {item.metaDescriptionOk ? 'OK' : 'Échec'}
                          </span>
                        </div>
                      </div>

                      {/* Areas Needing Immediate Attention OR Validated Summary */}
                      <div className="mt-3 pt-3 border-t border-slate-100">
                        {hasFailures ? (
                          <div className="space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="text-xs font-bold text-[#dc141b]">
                                {isUrgent
                                  ? 'Diagnostic immédiat — Éléments critiques (< 85/100) :'
                                  : 'Points à corriger pour atteindre 100/100 :'}
                              </p>
                              <span className="text-[11px] font-semibold text-slate-600 tabular-nums">
                                {diagnostics.failingMetadata.length} métadonnée
                                {diagnostics.failingMetadata.length > 1 ? 's' : ''} ·{' '}
                                {diagnostics.failingKeywords.length} mot
                                {diagnostics.failingKeywords.length > 1 ? 's-clés' : '-clé'}
                              </span>
                            </div>

                            {diagnostics.failingMetadata.length > 0 && (
                              <div>
                                <p className="text-[11px] font-bold text-[#041e4d] mb-1">
                                  Métadonnées &amp; balises en échec :
                                </p>
                                <ul className="space-y-1">
                                  {diagnostics.failingMetadata.map((metaFail, idx) => (
                                    <li
                                      key={`meta-${metaFail.label}-${idx}`}
                                      className="text-xs text-slate-800 flex items-start gap-2"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 text-[#dc141b] shrink-0 mt-0.5" />
                                      <span>
                                        <strong className="text-[#dc141b]">{metaFail.label}</strong> —{' '}
                                        <span className="text-slate-600">{metaFail.detail}</span>
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {diagnostics.failingKeywords.length > 0 && (
                              <div>
                                <p className="text-[11px] font-bold text-[#041e4d] mb-1">
                                  Mots-clés &amp; signaux sémantiques en échec :
                                </p>
                                <ul className="space-y-1">
                                  {diagnostics.failingKeywords.map((kwFail, idx) => (
                                    <li
                                      key={`kw-${kwFail.label}-${idx}`}
                                      className="text-xs text-slate-800 flex items-start gap-2"
                                    >
                                      <AlertCircle className="w-3.5 h-3.5 text-[#dc141b] shrink-0 mt-0.5" />
                                      <span>
                                        <strong className="text-[#dc141b]">{kwFail.label}</strong> —{' '}
                                        <span className="text-slate-600">{kwFail.detail}</span>
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {diagnostics.failingOther.length > 0 && (
                              <div>
                                <p className="text-[11px] font-bold text-[#041e4d] mb-1">
                                  Autres critères à optimiser :
                                </p>
                                <ul className="space-y-1">
                                  {diagnostics.failingOther.map((otherFail, idx) => (
                                    <li
                                      key={`other-${otherFail.label}-${idx}`}
                                      className="text-xs text-slate-800 flex items-start gap-2"
                                    >
                                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                                      <span>
                                        <strong>{otherFail.category} :</strong> {otherFail.label} —{' '}
                                        <span className="text-slate-600">{otherFail.detail}</span>
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        ) : (
                          <p className="text-xs text-slate-600 flex items-center gap-2 tabular-nums">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>
                              Checklist complète validée ({item.passedChecksCount}/
                              {item.totalChecksCount}) · Mot-clé principal :{' '}
                              <strong className="text-slate-900">{item.primaryKeyword}</strong>
                            </span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Expandable Full Checklist Drawer */}
                    <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
                      <span className="text-[11px] text-slate-500 tabular-nums">
                        Lisibilité : {item.readabilityScore}/100 ({item.readabilityLabel})
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => void probeRoutes([item.route])}
                          disabled={isProbing}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 hover:text-[#041e4d] inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
                        >
                          <Gauge className="w-3.5 h-3.5" />
                          <span>Mesurer</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleExpanded(item.id)}
                          aria-expanded={isExpanded}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-bold text-[#041e4d] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
                        >
                          <span>
                            {isExpanded
                              ? 'Masquer la checklist'
                              : `Voir checklist (${item.passedChecksCount}/${item.totalChecksCount})`}
                          </span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                          />
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-slate-200 space-y-4">
                        {item.checklistGroups.map((group) => (
                          <div key={group.title}>
                            <p className="text-xs font-bold text-[#041e4d] mb-2">{group.title}</p>
                            <ul className="space-y-1.5">
                              {group.items.map((check) => (
                                <li
                                  key={check.label}
                                  className="text-xs flex items-start justify-between gap-2 py-1 border-b border-slate-100 last:border-b-0"
                                >
                                  <div className="flex items-start gap-2 min-w-0">
                                    {check.passed ? (
                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                    ) : (
                                      <AlertCircle className="w-3.5 h-3.5 text-[#dc141b] shrink-0 mt-0.5" />
                                    )}
                                    <div className="min-w-0">
                                      <p
                                        className={`font-semibold ${
                                          check.passed ? 'text-slate-800' : 'text-[#dc141b]'
                                        }`}
                                      >
                                        {check.label}
                                      </p>
                                      <p className="text-[11px] text-slate-500">{check.detail}</p>
                                    </div>
                                  </div>
                                  {typeof check.occurrences === 'number' && (
                                    <span className="text-[11px] font-semibold text-slate-500 shrink-0 tabular-nums">
                                      {check.occurrences}x
                                    </span>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {filteredItems.length > visibleLimit && (
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setVisibleLimit((prev) => prev + 24)}
                  className="px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-[#041e4d] transition-colors cursor-pointer"
                >
                  Afficher 24 pages de plus
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleLimit(filteredItems.length)}
                  className="px-4 py-2 rounded-lg bg-[#041e4d] hover:bg-[#062a6b] text-xs font-bold text-white transition-colors cursor-pointer"
                >
                  Tout afficher ({filteredItems.length})
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
