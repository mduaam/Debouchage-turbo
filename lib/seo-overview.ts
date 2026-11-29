import { SERVICES } from './hydroheat-data';
import { SERVICE_SEO_CONTENT } from './services-seo-data';
import { ZONES_CITIES, getCityDirectSummary } from './zones-data';
import {
  analyzeLocalCityPage,
  analyzeServiceSeo,
  type ChecklistItem,
} from './seo-analyzer';

export type SeoPageType = 'service' | 'local';

export interface SeoAttentionItem {
  category:
    | 'Mots-clés & sémantique'
    | 'Métadonnées SERP'
    | 'Volume & lisibilité'
    | 'Structure & maillage'
    | 'Qualité éditoriale BE'
    | 'Médias & Schema';
  severity: 'critical' | 'warning';
  label: string;
  detail: string;
}

export interface SeoChecklistGroup {
  title: string;
  items: ChecklistItem[];
}

export interface SeoPageOverviewItem {
  id: string;
  type: SeoPageType;
  title: string;
  slug: string;
  route: string;
  category: string;
  province?: string;
  tier?: 1 | 2;
  postalCodes?: string[];
  primaryKeyword: string;
  keywordsCount: number;
  metaTitle: string;
  metaDescription: string;
  metaTitleLength: number;
  metaTitleRange: string;
  metaTitleOk: boolean;
  metaDescriptionLength: number;
  metaDescriptionRange: string;
  metaDescriptionOk: boolean;
  seoScore: number;
  editorialScore: number;
  mediaScore: number;
  overallScore: number;
  gapTo100: number;
  readabilityScore: number;
  readabilityLabel: string;
  wordCount: number;
  wordCountTarget: number;
  uniqueLocalRatio?: number;
  secondaryCoverageRatio?: number;
  passedChecksCount: number;
  totalChecksCount: number;
  attentionItems: SeoAttentionItem[];
  checklistGroups: SeoChecklistGroup[];
}

export interface SeoOverviewSummary {
  totalPages: number;
  servicePagesCount: number;
  localPagesCount: number;
  perfectPagesCount: number;
  attentionPagesCount: number;
  totalAttentionIssues: number;
  avgSeoScore: number;
  avgEditorialScore: number;
  avgMediaScore: number;
  avgWordCount: number;
  passedChecklistCount: number;
  totalChecklistCount: number;
}

export interface SeoOverviewPayload {
  generatedAt: string;
  summary: SeoOverviewSummary;
  items: SeoPageOverviewItem[];
}

function mapFailedChecksToAttention(
  checks: ChecklistItem[],
  category: SeoAttentionItem['category'],
  severity: SeoAttentionItem['severity'] = 'critical'
): SeoAttentionItem[] {
  return checks
    .filter((item) => !item.passed)
    .map((item) => ({
      category,
      severity,
      label: item.label,
      detail: item.detail,
    }));
}

export function buildSeoPerformanceOverview(): SeoOverviewPayload {
  const serviceItems: SeoPageOverviewItem[] = Object.values(SERVICE_SEO_CONTENT).map((seo) => {
    const baseService = SERVICES.find((s) => s.id === seo.slug);
    const analysis = analyzeServiceSeo(seo);

    const metaTitleOk = analysis.metaTitleLength >= 35 && analysis.metaTitleLength <= 65;
    const metaDescriptionOk =
      analysis.metaDescriptionLength >= 120 && analysis.metaDescriptionLength <= 165;

    const checklistGroups: SeoChecklistGroup[] = [
      { title: 'Mots-clés & entités sémantiques', items: analysis.checklist },
      { title: 'Qualité éditoriale & français belge', items: analysis.editorialQuality.checklist },
      { title: 'Médias, alt & Schema.org', items: analysis.mediaQuality.checklist },
    ];

    const allChecks = checklistGroups.flatMap((g) => g.items);
    const passedChecksCount = allChecks.filter((c) => c.passed).length;

    const attentionItems: SeoAttentionItem[] = [
      ...mapFailedChecksToAttention(analysis.checklist, 'Mots-clés & sémantique', 'critical'),
      ...mapFailedChecksToAttention(
        analysis.editorialQuality.checklist,
        'Qualité éditoriale BE',
        'critical'
      ),
      ...mapFailedChecksToAttention(analysis.mediaQuality.checklist, 'Médias & Schema', 'warning'),
    ];

    if (!metaTitleOk) {
      attentionItems.push({
        category: 'Métadonnées SERP',
        severity: 'critical',
        label: `Longueur Title hors cible (${analysis.metaTitleLength} car.)`,
        detail: 'Ajuster le metaTitle entre 35 et 65 caractères.',
      });
    }

    if (!metaDescriptionOk) {
      attentionItems.push({
        category: 'Métadonnées SERP',
        severity: 'critical',
        label: `Longueur Meta Description hors cible (${analysis.metaDescriptionLength} car.)`,
        detail: 'Ajuster la metaDescription entre 120 et 165 caractères.',
      });
    }

    if (analysis.wordCount < 600) {
      attentionItems.push({
        category: 'Volume & lisibilité',
        severity: 'warning',
        label: `Volume éditorial insuffisant (${analysis.wordCount}/600 mots)`,
        detail: `Ajouter au moins ${600 - analysis.wordCount} mots utiles pour atteindre 100/100.`,
      });
    }

    for (const issue of analysis.editorialQuality.flaggedIssues) {
      if (!attentionItems.some((a) => a.detail.includes(issue) || a.label.includes(issue))) {
        attentionItems.push({
          category: 'Qualité éditoriale BE',
          severity: 'critical',
          label: 'Signalement rédactionnel',
          detail: issue,
        });
      }
    }

    const overallScore = Math.round(
      (analysis.seoScore +
        analysis.editorialQuality.editorialScore +
        analysis.mediaQuality.mediaScore) /
        3
    );

    const minScore = Math.min(
      analysis.seoScore,
      analysis.editorialQuality.editorialScore,
      analysis.mediaQuality.mediaScore
    );

    return {
      id: `service:${seo.slug}`,
      type: 'service',
      title: baseService?.title || seo.h1,
      slug: seo.slug,
      route: `/services/${seo.slug}`,
      category: seo.searchIntent,
      primaryKeyword: seo.primaryKeyword,
      keywordsCount: 1 + seo.secondaryKeywords.length,
      metaTitle: seo.metaTitle,
      metaDescription: seo.metaDescription,
      metaTitleLength: analysis.metaTitleLength,
      metaTitleRange: '35–65 car.',
      metaTitleOk,
      metaDescriptionLength: analysis.metaDescriptionLength,
      metaDescriptionRange: '120–165 car.',
      metaDescriptionOk,
      seoScore: analysis.seoScore,
      editorialScore: analysis.editorialQuality.editorialScore,
      mediaScore: analysis.mediaQuality.mediaScore,
      overallScore,
      gapTo100: Math.max(0, 100 - minScore),
      readabilityScore: analysis.readabilityScore,
      readabilityLabel: analysis.readabilityLabel,
      wordCount: analysis.wordCount,
      wordCountTarget: 600,
      passedChecksCount,
      totalChecksCount: allChecks.length,
      attentionItems,
      checklistGroups,
    };
  });

  const localItems: SeoPageOverviewItem[] = ZONES_CITIES.map((city) => {
    const analysis = analyzeLocalCityPage(city);
    const directSummaryWords = getCityDirectSummary(city).trim().split(/\s+/).filter(Boolean).length;

    const metaTitleOk = analysis.metaTitleLength >= 25 && analysis.metaTitleLength <= 60;
    const metaDescriptionOk =
      analysis.metaDescriptionLength >= 120 && analysis.metaDescriptionLength <= 160;

    const checklistGroups: SeoChecklistGroup[] = [
      { title: 'Signaux locaux & entités', items: analysis.keywordChecklist },
      { title: 'Mots-clés secondaires & variantes BE', items: analysis.secondaryKeywordsChecklist },
      { title: 'Structure, Schema.org & maillage', items: analysis.structureChecklist },
      { title: 'Qualité éditoriale & français belge', items: analysis.editorialQuality.checklist },
      { title: 'Médias, alt & placement', items: analysis.mediaQuality.checklist },
    ];

    const allChecks = checklistGroups.flatMap((g) => g.items);
    const passedChecksCount = allChecks.filter((c) => c.passed).length;

    const attentionItems: SeoAttentionItem[] = [
      ...mapFailedChecksToAttention(analysis.keywordChecklist, 'Mots-clés & sémantique', 'critical'),
      ...mapFailedChecksToAttention(
        analysis.secondaryKeywordsChecklist,
        'Mots-clés & sémantique',
        'warning'
      ),
      ...mapFailedChecksToAttention(
        analysis.structureChecklist,
        'Structure & maillage',
        'critical'
      ),
      ...mapFailedChecksToAttention(
        analysis.editorialQuality.checklist,
        'Qualité éditoriale BE',
        'critical'
      ),
      ...mapFailedChecksToAttention(analysis.mediaQuality.checklist, 'Médias & Schema', 'warning'),
    ];

    if (directSummaryWords > 70) {
      attentionItems.push({
        category: 'Volume & lisibilité',
        severity: 'warning',
        label: `Résumé GEO trop long (${directSummaryWords}/70 mots)`,
        detail: 'Réduire getCityDirectSummary à 70 mots maximum.',
      });
    }

    for (const issue of analysis.editorialQuality.flaggedIssues) {
      if (!attentionItems.some((a) => a.detail.includes(issue) || a.label.includes(issue))) {
        attentionItems.push({
          category: 'Qualité éditoriale BE',
          severity: 'critical',
          label: 'Signalement rédactionnel',
          detail: issue,
        });
      }
    }

    const overallScore = Math.round(
      (analysis.seoScore +
        analysis.editorialQuality.editorialScore +
        analysis.mediaQuality.mediaScore) /
        3
    );

    const minScore = Math.min(
      analysis.seoScore,
      analysis.editorialQuality.editorialScore,
      analysis.mediaQuality.mediaScore
    );

    return {
      id: `local:${city.slug}`,
      type: 'local',
      title: `Débouchage ${city.name}`,
      slug: city.slug,
      route: `/zones-d-intervention/${city.slug}`,
      category: `${city.province} · Tier ${city.tier}`,
      province: city.province,
      tier: city.tier,
      postalCodes: city.postalCodes,
      primaryKeyword: `débouchage ${city.name.toLowerCase()}`,
      keywordsCount: analysis.keywordChecklist.length + analysis.secondaryKeywordsChecklist.length,
      metaTitle: analysis.metaTitle,
      metaDescription: analysis.metaDescription,
      metaTitleLength: analysis.metaTitleLength,
      metaTitleRange: '≤ 60 car.',
      metaTitleOk,
      metaDescriptionLength: analysis.metaDescriptionLength,
      metaDescriptionRange: '120–160 car.',
      metaDescriptionOk,
      seoScore: analysis.seoScore,
      editorialScore: analysis.editorialQuality.editorialScore,
      mediaScore: analysis.mediaQuality.mediaScore,
      overallScore,
      gapTo100: Math.max(0, 100 - minScore),
      readabilityScore: analysis.readabilityScore,
      readabilityLabel: analysis.readabilityLabel,
      wordCount: analysis.wordCount,
      wordCountTarget: 650,
      uniqueLocalRatio: analysis.uniqueLocalRatio,
      secondaryCoverageRatio: analysis.secondaryCoverageRatio,
      passedChecksCount,
      totalChecksCount: allChecks.length,
      attentionItems,
      checklistGroups,
    };
  });

  const items = [...serviceItems, ...localItems];
  const totalPages = items.length;
  const perfectPagesCount = items.filter(
    (item) =>
      item.seoScore === 100 &&
      item.editorialScore === 100 &&
      item.mediaScore === 100 &&
      item.attentionItems.length === 0
  ).length;
  const attentionPagesCount = totalPages - perfectPagesCount;
  const totalAttentionIssues = items.reduce((sum, item) => sum + item.attentionItems.length, 0);

  const avgSeoScore = Math.round(
    items.reduce((sum, item) => sum + item.seoScore, 0) / Math.max(totalPages, 1)
  );
  const avgEditorialScore = Math.round(
    items.reduce((sum, item) => sum + item.editorialScore, 0) / Math.max(totalPages, 1)
  );
  const avgMediaScore = Math.round(
    items.reduce((sum, item) => sum + item.mediaScore, 0) / Math.max(totalPages, 1)
  );
  const avgWordCount = Math.round(
    items.reduce((sum, item) => sum + item.wordCount, 0) / Math.max(totalPages, 1)
  );
  const passedChecklistCount = items.reduce((sum, item) => sum + item.passedChecksCount, 0);
  const totalChecklistCount = items.reduce((sum, item) => sum + item.totalChecksCount, 0);

  return {
    generatedAt: new Date().toISOString(),
    summary: {
      totalPages,
      servicePagesCount: serviceItems.length,
      localPagesCount: localItems.length,
      perfectPagesCount,
      attentionPagesCount,
      totalAttentionIssues,
      avgSeoScore,
      avgEditorialScore,
      avgMediaScore,
      avgWordCount,
      passedChecklistCount,
      totalChecklistCount,
    },
    items,
  };
}
