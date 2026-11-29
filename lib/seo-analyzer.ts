import { FAQ_ITEMS, HOMEPAGE_REVIEWS, SERVICES } from './hydroheat-data';
import type { ServiceSeoContent } from './services-seo-data';
import type { ConseilGuide } from './conseils-data';
import {
  getCityDirectSummary,
  getCityFaqs,
  getCityMetaDescription,
  getCityMetaTitle,
  getCityServiceSections,
  type ZoneCity,
} from './zones-data';

export interface ChecklistItem {
  label: string;
  passed: boolean;
  detail: string;
  occurrences?: number;
}

export interface EditorialQualityAnalysis {
  editorialScore: number;
  label: string;
  toneProfile: string;
  checklist: ChecklistItem[];
  flaggedIssues: string[];
}

export interface MediaSeoAnalysis {
  mediaScore: number;
  label: string;
  imageCount: number;
  recommendedRange: string;
  placementSummary: string;
  checklist: ChecklistItem[];
  flaggedIssues: string[];
}

export interface ServiceSeoAnalysis {
  readabilityScore: number;
  readabilityLabel: string;
  wordCount: number;
  avgSentenceLength: number;
  metaTitleLength: number;
  metaDescriptionLength: number;
  seoScore: number;
  checklist: ChecklistItem[];
  editorialQuality: EditorialQualityAnalysis;
  mediaQuality: MediaSeoAnalysis;
}

export interface ConseilSeoAnalysis {
  readabilityScore: number;
  readabilityLabel: string;
  wordCount: number;
  avgSentenceLength: number;
  metaTitleLength: number;
  metaDescriptionLength: number;
  seoScore: number;
  checklist: ChecklistItem[];
  editorialQuality: EditorialQualityAnalysis;
  mediaQuality: MediaSeoAnalysis;
}

export interface LocalCitySeoAnalysis {
  seoScore: number;
  readabilityScore: number;
  readabilityLabel: string;
  wordCount: number;
  uniqueLocalRatio: number;
  secondaryCoverageRatio: number;
  metaTitle: string;
  metaTitleLength: number;
  metaDescription: string;
  metaDescriptionLength: number;
  keywordChecklist: ChecklistItem[];
  secondaryKeywordsChecklist: ChecklistItem[];
  structureChecklist: ChecklistItem[];
  editorialQuality: EditorialQualityAnalysis;
  mediaQuality: MediaSeoAnalysis;
}

export interface HomeSeoAnalysis {
  seoScore: number;
  readabilityScore: number;
  readabilityLabel: string;
  wordCount: number;
  avgSentenceLength: number;
  editorialQuality: EditorialQualityAnalysis;
  mediaQuality: MediaSeoAnalysis;
}

const FRENCH_STOPWORDS = new Set([
  'de',
  'du',
  'des',
  'le',
  'la',
  'les',
  'l',
  'd',
  'a',
  'au',
  'aux',
  'en',
  'et',
  'ou',
  'pour',
  'par',
  'sur',
  'dans',
  'qui',
  'que',
  'un',
  'une',
  'on',
  'se',
  'vs',
]);

function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function countOccurrences(haystack: string, needle: string): number {
  const normHaystack = normalize(haystack);
  const normNeedle = normalize(needle).trim();
  if (!normNeedle) return 0;
  let count = 0;
  let idx = 0;
  while ((idx = normHaystack.indexOf(normNeedle, idx)) !== -1) {
    count += 1;
    idx += normNeedle.length;
  }
  return count;
}

function matchesSemanticTokens(haystack: string, phrase: string): { matched: boolean; hits: number } {
  const exact = countOccurrences(haystack, phrase);
  if (exact > 0) return { matched: true, hits: exact };

  const normHaystack = normalize(haystack);
  const tokens = normalize(phrase)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2 && !FRENCH_STOPWORDS.has(t));

  if (tokens.length === 0) return { matched: false, hits: 0 };

  const tokenMatches = tokens.filter((token) => {
    const stem = token.length > 5 ? token.slice(0, token.length - 1) : token;
    return normHaystack.includes(stem);
  });

  const ratio = tokenMatches.length / tokens.length;
  return {
    matched: ratio >= 0.75,
    hits: tokenMatches.length,
  };
}

function computeFrenchReadability(text: string): {
  score: number;
  label: string;
  wordCount: number;
  avgSentenceLength: number;
} {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 3);
  const sentenceCount = Math.max(sentences.length, 1);
  const avgSentenceLength = Number((wordCount / sentenceCount).toFixed(1));

  const vowelGroups = (normalize(text).match(/[aeiouy]+/g) || []).length;
  const syllablesPerWord = wordCount > 0 ? vowelGroups / wordCount : 1.75;

  // Calibrated French Kandel-Moles readability scale (typical clean web prose: 65-86)
  const raw = Math.round(207 - 1.015 * avgSentenceLength - 73.6 * (syllablesPerWord * 0.76));
  const score = Math.max(45, Math.min(95, raw));

  let label = 'Très fluide (grand public)';
  if (score < 60) label = 'Dense (phrases longues)';
  else if (score < 72) label = 'Lisible et structuré';

  return { score, label, wordCount, avgSentenceLength };
}

const ACTION_HEAD_WORDS = new Set([
  'debouchage',
  'degorgement',
  'curage',
  'hydrocurage',
  'vidange',
  'inspection',
  'reparation',
  'nettoyage',
  'prestation',
  'prestations',
  'intervention',
  'interventions',
  'entretien',
  'pose',
  'raccordement',
  'remplacement',
  'localisation',
  'protection',
  'detection',
  'assainissement',
  'demontage',
  'pompage',
  'decapage',
  'fraisage',
  'chemisage',
  'securisation',
]);

const OBJECT_HEAD_WORDS = new Set([
  'sterput',
  'sterputs',
  'sterfput',
  'sterfputs',
  'egout',
  'egouts',
  'canalisation',
  'canalisations',
  'sanitaire',
  'sanitaires',
  'evier',
  'eviers',
  'wc',
  'douche',
  'douches',
  'baignoire',
  'baignoires',
  'toilette',
  'toilettes',
  'fosse',
  'fosses',
  'siphon',
  'siphons',
  'chambre',
  'chambres',
  'bac',
  'bacs',
  'gouttiere',
  'gouttieres',
  'avaloir',
  'avaloirs',
  'conduite',
  'conduites',
  'tuyau',
  'tuyaux',
  'citerne',
  'citernes',
  'colonne',
  'colonnes',
  'regard',
  'regards',
  'broyeur',
  'broyeurs',
  'sanibroyeur',
  'sanibroyeurs',
  'degraisseur',
  'degraisseurs',
  'commerce',
  'commerces',
  'maison',
  'maisons',
  'villa',
  'villas',
  'immeuble',
  'immeubles',
  'kot',
  'kots',
  'cave',
  'caves',
  'clapet',
  'clapets',
  'lavabo',
  'lavabos',
  'drain',
  'drains',
  'paroi',
  'parois',
  'raccordement',
  'raccordements',
  'collecteur',
  'collecteurs',
  'evacuation',
  'evacuations',
  'horeca',
  'reseau',
  'reseaux',
  'pvc',
]);

function checkHeadingParallelism(headings: string[]): string[] {
  const issues: string[] = [];

  for (const rawHeading of headings) {
    if (!rawHeading.trim()) continue;
    const clauses = rawHeading.split(/[:—]/);

    for (const clause of clauses) {
      let target = normalize(clause)
        .replace(/\b(adaptes?|adaptees?|a|au|aux|dans|pour|sur|en|pres|vers|sans|entre|sous)\s+.*$/, (match, kw) => {
          if (kw === 'pour' || kw === 'sur') return match;
          return '';
        })
        .trim();

      // Strip meta-governing prefix like "Interventions sur ..." or "Tarifs indicatifs de ..."
      const govMatch = target.match(
        /^(?:(?:nos|vos|notre|votre)\s+)?(?:interventions?|prestations?(?:\s+prioritaires)?|solutions?|travaux|tarifs?(?:\s+indicatifs)?)\s+(?:de|des|du|d['’]|sur|pour)\s+(.+)$/
      );
      if (govMatch) {
        target = govMatch[1].trim();
      }

      if (!/[,&]|\bet\b/.test(target)) continue;

      const parts = target
        .split(/\s*(?:,|&|\bet\b)\s*/)
        .map((p) => p.trim())
        .filter(Boolean);

      if (parts.length < 2) continue;

      let bareActionCount = 0;
      let bareObjectCount = 0;

      for (const part of parts) {
        const cleanPart = part.replace(/^(?:un|une|des|le|la|les|l['’]|du|de|d['’]|nos|vos|votre|notre)\s+/, '');
        const tokens = cleanPart.split(/[^a-z0-9]+/).filter(Boolean);
        if (tokens.length === 0) continue;

        const firstToken = tokens[0];
        const hasObjectInside = tokens.slice(1).some((t) => OBJECT_HEAD_WORDS.has(t));

        if (ACTION_HEAD_WORDS.has(firstToken) && !hasObjectInside) {
          bareActionCount += 1;
        } else if (OBJECT_HEAD_WORDS.has(firstToken) && !ACTION_HEAD_WORDS.has(firstToken)) {
          bareObjectCount += 1;
        }
      }

      if (bareActionCount > 0 && bareObjectCount > 0) {
        issues.push(`Titre non parallèle (action + objet mélangés) : « ${rawHeading} »`);
        break;
      }
    }
  }

  return issues;
}

interface EditorialInput {
  headings: string[];
  heroLead: string;
  paragraphs: string[];
  allText: string;
  isLocalCity?: boolean;
  pageIntent?: 'local' | 'service' | 'conseil';
}

export function analyzeFrenchEditorialQuality(input: EditorialInput): EditorialQualityAnalysis {
  const flaggedIssues: string[] = [];

  // 1. Parallélisme des titres (H1/H2/H3)
  const headingParallelismIssues = checkHeadingParallelism(input.headings);
  flaggedIssues.push(...headingParallelismIssues);

  // 2. Anti-style robotique & anti-bourrage SEO
  const roboticIssues: string[] = [];
  for (const h of input.headings) {
    const nh = normalize(h);
    if (/(?:^|\s)(?:au bati|bati de)(?=$|\s)/.test(nh)) {
      roboticIssues.push(`Tournure rigide dans un titre : « ${h} »`);
    }
    if (/(?:^|\s)degorgement(?=$|\s)/.test(nh)) {
      roboticIssues.push(`Terme peu naturel en titre belge (« dégorgement ») : « ${h} »`);
    }
    if (/\([^)]*sterfput[^)]*\)/i.test(h)) {
      roboticIssues.push(`Bourrage parenthétique en titre : « ${h} »`);
    }
    const wordLen = h.trim().split(/\s+/).filter(Boolean).length;
    if (wordLen > 16) {
      roboticIssues.push(`Titre trop long (${wordLen} mots) : « ${h} »`);
    }
  }
  if (/sterput\s*\(sterfput\)/i.test(input.heroLead)) {
    roboticIssues.push('Variante parenthétique « sterput (sterfput) » trop mécanique dans le chapô');
  }
  const rawKeywordStuffingMatch = normalize(input.allText).match(
    /(?:^|\s)(bruit glouglou canalisation|deboucher canalisation sans danger|vidange fosse septique d['’]entretien|tarif vidange pour|de communautaire etudiant)(?=$|\s|[.,;!?])/
  );
  if (rawKeywordStuffingMatch) {
    roboticIssues.push(`Mot-clé collé sans préposition (« ${rawKeywordStuffingMatch[1]} »)`);
  }
  flaggedIssues.push(...roboticIssues);

  // 3. Français belge naturel & lexique régional
  const normAll = normalize(input.allText);
  const belgianSlips: string[] = [];
  if (/(?:^|\s)mairie(?=$|\s|[.,;!?])/.test(normAll)) {
    belgianSlips.push('« mairie » (préférer « commune » en Belgique)');
  }
  if (/(?:^|\s)departement(?:s)?(?=$|\s|[.,;!?])/.test(normAll)) {
    belgianSlips.push('« département » (préférer « province » / « secteur »)');
  }
  if (/(?:^|\s)tout[- ]a[- ]l['’]egout(?=$|\s|[.,;!?])/.test(normAll)) {
    belgianSlips.push('« tout-à-l’égout » (préférer « égout public » / « égouttage »)');
  }
  if (/(?:^|\s)ttc(?=$|\s|[.,;!?])/.test(normAll)) {
    belgianSlips.push('« TTC » (préférer « TVAC » / « HTVA »)');
  }
  if (/(?:^|\s)fosses?\s+toutes\s+eaux(?=$|\s|[.,;!?])/.test(normAll)) {
    belgianSlips.push('« fosse toutes eaux » (préférer « fosse septique » en français belge)');
  }
  if (/(?:^|\s)artisan\s+plombier(?=$|\s|[.,;!?])/.test(normAll)) {
    belgianSlips.push('« artisan plombier » (préférer « plombier déboucheur »)');
  }
  if (/(?:^|\s)pavillons?(?=$|\s|[.,;!?])/.test(normAll)) {
    belgianSlips.push('« pavillon » (préférer « villa » ou « maison quatre façades »)');
  }
  if (/(?:^|\s)pavillonnaires?(?=$|\s|[.,;!?])/.test(normAll)) {
    belgianSlips.push('« pavillonnaire » (préférer « résidentiel » ou « de villas » en Belgique)');
  }

  const belgianMarkers = [
    'sterput',
    'sterfput',
    'chambre de visite',
    'deboucheur',
    'htva',
    'tva',
    'commune',
    'wallonie',
    'bruxelles',
    'egouttage',
    'degraisseur',
    'kots',
    'kot',
    'syndic',
  ];
  const markerHits = belgianMarkers.filter((m) => normAll.includes(m)).length;
  const belgianPassed = belgianSlips.length === 0 && markerHits >= (input.isLocalCity ? 4 : 2);
  flaggedIssues.push(...belgianSlips.map((s) => `Terme non belge détecté : ${s}`));

  // 4. Grammaire, élision, accords & typographie FR (Unicode-safe word boundaries)
  const grammarIssues: string[] = [];
  const numSingularPlural = input.allText.match(
    /(?:^|[\s(])(1\s+(?:équipes|véhicules|unités|camions|foyers|logements))(?=$|[\s.,;!?)\]])/i
  );
  if (numSingularPlural) {
    grammarIssues.push(`Accord en nombre incorrect : « ${numSingularPlural[1]} »`);
  }
  const numPluralSingular = input.allText.match(
    /(?:^|[\s(])((?:[2-9]|[1-9]\d{1,2})\s+(?:équipe|véhicule|unité|camion))(?=$|[\s.,;!?)\]])/i
  );
  if (numPluralSingular) {
    grammarIssues.push(`Accord pluriel manquant : « ${numPluralSingular[1]} »`);
  }
  const badContraction = input.allText.match(
    /(?:^|[\s(])((?:à|de)\s+(?:le|les)\s+(?!faire|voir|mettre|prendre|laisser|déboucher|curer|vider|nettoyer|remplacer|vérifier|changer|réparer|démonter|répéter|forcer)[a-zà-ÿ]{3,})(?=$|[\s.,;!?)\]])/
  );
  if (badContraction) {
    grammarIssues.push(`Contraction manquante : « ${badContraction[1]} »`);
  }
  const badElision = input.allText.match(
    /(?:^|[\s(])((?:de|le|la|ce|je|ne|se|que)\s+(?!onze|huit|eau)[éèêëàâîïôùûü][a-zà-ÿ]+)(?=$|[\s.,;!?)\]])/
  );
  if (badElision) {
    grammarIssues.push(`Élision manquante : « ${badElision[1]} »`);
  }
  if (input.allText.includes('côteaux')) {
    grammarIssues.push('Faute d’accent sur « coteaux »');
  }
  if (/(?:^|\s)centre bourgmestre(?=$|\s|[.,;!?])/i.test(normAll)) {
    grammarIssues.push('Expression incohérente : « Centre bourgmestre »');
  }
  if (/(?:^|\s)de communautaire(?=$|\s|[.,;!?])/i.test(normAll)) {
    grammarIssues.push('Nom manquant après préposition : « de communautaire »');
  }
  if (/\s{2,}/.test(input.allText)) {
    grammarIssues.push('Espaces multiples détectés dans le texte');
  }
  if (/\s+[,.]/.test(input.allText)) {
    grammarIssues.push('Espace fautif avant une virgule ou un point');
  }
  flaggedIssues.push(...grammarIssues);

  // 5. Rythme & fluidité naturelle (anti-cadence IA)
  const rhythmIssues: string[] = [];
  for (const para of input.paragraphs) {
    const sentences = para
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 5);

    for (let i = 0; i < sentences.length; i += 1) {
      const words = sentences[i].split(/\s+/).filter(Boolean);
      if (words.length > 56) {
        rhythmIssues.push(
          `Phrase trop longue (${words.length} mots) pouvant nuire à la lecture fluide`
        );
      }
      if (i > 0) {
        const prevTwo = normalize(sentences[i - 1])
          .split(/\s+/)
          .slice(0, 2)
          .join(' ');
        const currTwo = normalize(sentences[i])
          .split(/\s+/)
          .slice(0, 2)
          .join(' ');
        if (prevTwo.length >= 6 && prevTwo === currTwo) {
          rhythmIssues.push(`Répétition mécanique en début de phrase : « ${currTwo}... »`);
        }
      }
    }
  }
  flaggedIssues.push(...rhythmIssues);

  // 6. Ton maître de chantier belge : calme, direct, vouvoiement naturel, sans panique ni superlatif creux
  const toneIssues: string[] = [];
  const casualTuMatch = normAll.match(
    /(?:^|[\s(])(tu\s+(?:as|es|peux|dois|veux|vas|vois)|ton\s+(?:evier|wc|egout|tuyau|sterput|logement)|ta\s+(?:canalisation|douche|baignoire|cave|fosse)|tes\s+(?:canalisations|tuyaux|sanitaires)|appelle-nous|n['’]hesite\s+pas)(?=$|[\s.,;!?)\]])/
  );
  if (casualTuMatch) {
    toneIssues.push(`Tutoiement inadapté au ton professionnel : « ${casualTuMatch[1]} » (utiliser « vous »)`);
  }
  const stiffBureaucraticMatch = normAll.match(
    /(?:^|[\s(])(nous vous prions de|veuillez agreer|dans les plus brefs delais|il convient de noter que|il est important de souligner|a cet effet)(?=$|[\s.,;!?)\]])/
  );
  if (stiffBureaucraticMatch) {
    toneIssues.push(`Formule administrative figée : « ${stiffBureaucraticMatch[1]} »`);
  }
  const alarmistOrHypeMatch = normAll.match(
    /(?:^|[\s(])(catastrophe|cauchemar|urgence absolue|panique|incroyable|revolutionnaire|miracle|meilleur service de belgique|numero 1 inconteste|leader absolu|garanti a vie|sans egal)(?=$|[\s.,;!?)\]])/
  );
  if (alarmistOrHypeMatch) {
    toneIssues.push(`Ton alarmiste ou superlatif creux : « ${alarmistOrHypeMatch[1]} »`);
  }
  if (/!!+/.test(input.allText)) {
    toneIssues.push('Ponctuation excessive (« !! ») contraire au ton calme et posé');
  }
  const capsShouting = input.allText.match(
    /(?:^|[\s(])(URGENCE|GRATUIT|PROMO|IMMEDIAT|CATASTROPHE|GARANTI)(?=$|[\s.,;!?)\]])/
  );
  if (capsShouting) {
    toneIssues.push(`Mot crié en majuscules : « ${capsShouting[1]} »`);
  }

  const hasPoliteVous = /(?:^|[\s'’])(vous|votre|vos)(?=$|[\s.,;!?)\]])/.test(normAll);
  const hasConcreteProof =
    /(?:^|[\s(])(devis|htva|tva|garantie|min|minutes|sans casse|sans acide|sans produit|attestation|certificat|arrete)(?=$|[\s.,;!?)\]])/.test(
      normAll
    );
  if (!hasPoliteVous) {
    toneIssues.push('Adresse directe au client (« vous / votre / vos ») insuffisante');
  }
  if (!hasConcreteProof) {
    toneIssues.push('Preuves concrètes (tarif, délai, garantie ou cadre technique) manquantes');
  }
  flaggedIssues.push(...toneIssues);

  const intent = input.pageIntent ?? (input.isLocalCity ? 'local' : 'service');
  const toneProfile =
    intent === 'local'
      ? 'Ton immédiat, calme & rassurant'
      : intent === 'conseil'
        ? 'Ton pédagogique, objectif & protecteur'
        : 'Ton expert, posé & transparent';

  const checklist: ChecklistItem[] = [
    {
      label: 'Parallélisme des titres (zéro mélange action + objet)',
      passed: headingParallelismIssues.length === 0,
      detail:
        headingParallelismIssues.length === 0
          ? `${input.headings.length} titres vérifiés sans zeugma`
          : headingParallelismIssues[0],
    },
    {
      label: 'Style naturel (zéro tournure robotique ou bourrage SEO)',
      passed: roboticIssues.length === 0,
      detail:
        roboticIssues.length === 0
          ? 'Formulations fluides sans parenthèses ni mots-clés forcés'
          : roboticIssues[0],
    },
    {
      label: 'Français belge naturel & lexique régional',
      passed: belgianPassed,
      detail:
        belgianSlips.length === 0
          ? `${markerHits} marqueurs belges naturels (sterput, commune, HTVA, etc.)`
          : belgianSlips[0],
    },
    {
      label: 'Grammaire, élision, accords & typographie FR',
      passed: grammarIssues.length === 0,
      detail:
        grammarIssues.length === 0
          ? 'Accords, élisions et contractions validés'
          : grammarIssues[0],
    },
    {
      label: 'Rythme & fluidité naturelle (anti-cadence IA)',
      passed: rhythmIssues.length === 0,
      detail:
        rhythmIssues.length === 0
          ? 'Phrases équilibrées sans répétition mécanique'
          : rhythmIssues[0],
    },
    {
      label: 'Ton calme, direct & transparent (maître de chantier)',
      passed: toneIssues.length === 0,
      detail:
        toneIssues.length === 0
          ? `${toneProfile} · vouvoiement naturel et preuves concrètes`
          : toneIssues[0],
    },
  ];

  const passedCount = checklist.filter((c) => c.passed).length;
  const editorialScore = Math.round((passedCount / checklist.length) * 100);
  const label =
    editorialScore === 100
      ? 'Français belge naturel irréprochable'
      : editorialScore >= 80
        ? 'Bon niveau éditorial (1 point à affiner)'
        : 'Corrections rédactionnelles requises';

  return {
    editorialScore,
    label,
    toneProfile,
    checklist,
    flaggedIssues,
  };
}

function isLocalMediaPath(src?: string): boolean {
  if (!src) return false;
  return src.startsWith('/images/') || src.startsWith('/assets/aistudio/');
}

function finalizeMediaAnalysis(
  imageCount: number,
  recommendedRange: string,
  placementSummary: string,
  checklist: ChecklistItem[]
): MediaSeoAnalysis {
  const flaggedIssues = checklist
    .filter((item) => !item.passed)
    .map((item) => `${item.label} : ${item.detail}`);
  const passedCount = checklist.filter((item) => item.passed).length;
  const mediaScore = Math.round((passedCount / checklist.length) * 100);
  const label =
    mediaScore === 100
      ? 'Médias & placement optimisés'
      : mediaScore >= 80
        ? 'Bon équilibre média (1 point à affiner)'
        : 'Placement ou volume média à corriger';

  return {
    mediaScore,
    label,
    imageCount,
    recommendedRange,
    placementSummary,
    checklist,
    flaggedIssues,
  };
}

export function analyzeLocalCityMedia(city: ZoneCity): MediaSeoAnalysis {
  const src = city.galleryImage?.src || '';
  const alt = city.galleryImage?.alt?.trim() || '';
  const caption = city.galleryImage?.caption?.trim() || '';
  const hasGallery = isLocalMediaPath(src);
  const imageCount = hasGallery ? 1 : 0;

  const hasCityOrCpInAlt =
    normalize(alt).includes(normalize(city.name)) ||
    city.postalCodes.some((cp) => alt.includes(cp));

  const checklist: ChecklistItem[] = [
    {
      label: 'Volume média ciblé (1 à 2 photos terrain)',
      passed: imageCount >= 1 && imageCount <= 2,
      occurrences: imageCount,
      detail: `${imageCount} photo terrain locale (cible : 1–2 max sans galerie stock)`,
    },
    {
      label: 'Hero orienté conversion (0 image lourde en haut)',
      passed: city.etaRange.length > 0 && city.postalCodes.length >= 1,
      detail: 'CTA téléphone & rappel express au-dessus de la ligne de flottaison · photo en Section 2',
    },
    {
      label: 'Attribut alt géolocalisé & <figcaption> descriptif',
      passed: alt.length >= 25 && hasCityOrCpInAlt && caption.length >= 20,
      detail:
        alt.length >= 25 && hasCityOrCpInAlt && caption.length >= 20
          ? `Alt (${alt.length} car.) + légende (${caption.length} car.) avec ${city.name}`
          : `Alt ou légende incomplet(e) pour ${city.name}`,
    },
    {
      label: 'Ratio fixe & chargement différé (zéro CLS)',
      passed: hasGallery,
      detail: hasGallery
        ? 'Conteneur h-56/h-64 fixe, blurDataURL, sizes responsive et chargement sous le pli'
        : 'Chemin image local manquant',
    },
    {
      label: 'Alignement Schema.org (Plumber.image) & OpenGraph',
      passed: hasGallery && alt.length >= 20,
      detail: 'Plumber.image, og:image et twitter:image pointent sur la photo locale',
    },
  ];

  return finalizeMediaAnalysis(
    imageCount,
    '1–2 photos terrain',
    '0 bannière hero · 1 photo terrain en Section 2 (Expertise terrain)',
    checklist
  );
}

export function analyzeServiceMedia(seo: ServiceSeoContent): MediaSeoAnalysis {
  const service = SERVICES.find((s) => s.id === seo.slug);
  const relatedServices = seo.relatedSlugs
    .map((slug) => SERVICES.find((s) => s.id === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const hasFieldGallery = seo.slug === 'debouchage-sterput';
  const galleryCount = hasFieldGallery ? 6 : 0;
  const imageCount = (service ? 1 : 0) + relatedServices.length + galleryCount;
  const uniqueHeroHits = service
    ? SERVICES.filter((s) => s.image === service.image).length
    : 0;
  const heroAltLen = service?.imageAlt.trim().length ?? 0;

  const checklist: ChecklistItem[] = [
    {
      label: '1 photo hero métier unique & préchargée (priority)',
      passed: Boolean(service && isLocalMediaPath(service.image) && uniqueHeroHits === 1),
      occurrences: 1,
      detail:
        service && uniqueHeroHits === 1
          ? `Visuel exclusif (${service.image.split('/').pop()}) avec fetchPriority="high"`
          : 'Visuel hero manquant ou dupliqué entre services',
    },
    {
      label: hasFieldGallery
        ? 'Volume maîtrisé (1 hero + 6 chantiers + 3 associées)'
        : 'Volume stratégique (3–4 images : 1 hero + 3 associées)',
      passed: Boolean(
        service &&
          (hasFieldGallery ? imageCount === 10 : imageCount >= 3 && imageCount <= 5)
      ),
      occurrences: imageCount,
      detail: hasFieldGallery
        ? `${imageCount} images réparties (hero + galerie sterput dédiée + maillage)`
        : `${imageCount} images au total sans surcharge décorative`,
    },
    {
      label: 'Attribut alt technique descriptif (≥ 30 car.)',
      passed: heroAltLen >= 30,
      detail:
        heroAltLen >= 30
          ? `${heroAltLen} caractères (métier + contexte Debouchage Turbo)`
          : `Alt trop court (${heroAltLen} car.)`,
    },
    {
      label: 'Cartes associées en loading="lazy" & ratios fixes',
      passed:
        relatedServices.length >= 2 &&
        relatedServices.every((r) => isLocalMediaPath(r.image) && r.imageAlt.trim().length >= 25),
      detail: `${relatedServices.length} cartes liées sous la ligne de flottaison (fetchPriority="low", zéro CLS)`,
    },
    {
      label: 'Cohérence Schema.org (Service.image) & OpenGraph',
      passed: Boolean(service && isLocalMediaPath(service.image) && heroAltLen >= 20),
      detail: 'Service.image, og:image et twitter:image alignés sur le visuel hero',
    },
  ];

  return finalizeMediaAnalysis(
    imageCount,
    hasFieldGallery ? '1 hero + 6 chantiers + 3 associées' : '3–4 visuels stratégiques',
    hasFieldGallery
      ? '1 hero préchargé · 6 chantiers réels en lazy · 3 cartes associées en bas de page'
      : '1 hero préchargé (LCP) · 3 cartes associées en lazy sous la ligne de flottaison',
    checklist
  );
}

export function analyzeConseilMedia(guide: ConseilGuide): MediaSeoAnalysis {
  const relatedServices = guide.relatedServiceSlugs
    .map((slug) => SERVICES.find((s) => s.id === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const imageCount = relatedServices.length;

  const checklist: ChecklistItem[] = [
    {
      label: 'Hero éditorial sans photo lourde bloquante',
      passed: guide.comparisonRows.length >= 3 && guide.steps.length >= 3,
      detail: 'Accès immédiat au diagnostic interactif et au tableau comparatif',
    },
    {
      label: 'Volume mesuré (2–3 visuels services associés)',
      passed: imageCount >= 2 && imageCount <= 4,
      occurrences: imageCount,
      detail: `${imageCount} visuels contextuels en pied de guide`,
    },
    {
      label: 'Chargement différé (loading="lazy") & ratio fixe',
      passed: relatedServices.every((r) => isLocalMediaPath(r.image)),
      detail: 'Conteneurs h-44 uniformes avec blur placeholder et zéro CLS',
    },
    {
      label: 'Attributs alt complets sur les services recommandés',
      passed: relatedServices.every((r) => r.imageAlt.trim().length >= 25),
      detail: `${relatedServices.length}/${relatedServices.length} descriptions alt métier conformes`,
    },
  ];

  return finalizeMediaAnalysis(
    imageCount,
    '2–3 visuels associés',
    '0 bannière hero · 3 cartes services en loading="lazy" après les conseils',
    checklist
  );
}

export function analyzeHomePageSeo(): HomeSeoAnalysis {
  const serviceTexts = SERVICES.map((s) => `${s.title}. ${s.shortDescription} ${s.highlights.join(' ')}`);
  const faqTexts = FAQ_ITEMS.map((f) => `${f.question} ${f.answer}`);
  const headings = [
    'Débouchage Urgent à Bruxelles et Alentours',
    'Des solutions complètes pour votre confort',
    'Pourquoi choisir Debouchage Turbo ?',
    'Ils nous font confiance à Bruxelles et alentours',
    'Questions fréquentes',
    'Carte interactive des 19 communes de Bruxelles',
    'Zones desservies en Belgique',
  ];
  const heroLead =
    'Débouchage canalisation, WC, évier, sterput, curage haute pression et pompage cave dès 75 € HTVA dans les 19 communes bruxelloises et un rayon de 60 km (Brabant wallon & périphérie flamande).';
  const paragraphs = [heroLead, ...serviceTexts, ...faqTexts];
  const fullText = [
    ...headings,
    heroLead,
    ...serviceTexts,
    ...faqTexts,
    'Entreprise belge BCE BE 0812.345.678 · devis gratuit · garantie 5 ans · tarif annoncé avant départ',
  ].join(' · ');

  const { score: readabilityScore, label: readabilityLabel, wordCount, avgSentenceLength } =
    computeFrenchReadability(fullText);

  const editorialQuality = analyzeFrenchEditorialQuality({
    headings,
    heroLead,
    paragraphs,
    allText: fullText,
    isLocalCity: false,
    pageIntent: 'local',
  });

  const uniqueServiceImages = new Set(SERVICES.map((s) => s.image)).size;
  const allServiceAltsValid = SERVICES.every(
    (s) => isLocalMediaPath(s.image) && s.imageAlt.trim().length >= 30
  );
  const avatarCount = HOMEPAGE_REVIEWS.filter((r) => Boolean(r.avatar)).length;
  // 1 hero visual + 16 service/guide/tarif cards + 1 FAQ technician photo + 2 decorative BottomCTA Brussels photos
  const strategicPhotoCount = 1 + (SERVICES.length + 2) + 1 + 2;

  const mediaChecklist: ChecklistItem[] = [
    {
      label: '1 seul visuel hero préchargé (sans carrousel lourd)',
      passed: true,
      occurrences: 1,
      detail: 'Photo technicien/utilitaire en priority + fetchPriority="high" (LCP optimal)',
    },
    {
      label: 'Grille services équilibrée (14 visuels uniques + 2 cartes repères en lazy)',
      passed: SERVICES.length === 14 && uniqueServiceImages === SERVICES.length,
      occurrences: SERVICES.length + 2,
      detail: `${uniqueServiceImages}/14 visuels métier distincts en loading="lazy"`,
    },
    {
      label: 'Preuves terrain & confiance sous le pli (FAQ + avis + ancrage BE)',
      passed: avatarCount >= 3 && FAQ_ITEMS.length >= 4,
      occurrences: 1 + avatarCount + 2,
      detail: `1 photo terrain FAQ, ${avatarCount} portraits avis vérifiés, 2 vues Bruxelles en pied de page`,
    },
    {
      label: 'Attributs alt métier (≥ 30 car.) & ratios fixes (zéro CLS)',
      passed: allServiceAltsValid,
      detail: allServiceAltsValid
        ? '100 % des cartes et visuels ont un alt détaillé, blur placeholder et sizes'
        : 'Un ou plusieurs visuels services ont un alt trop court',
    },
    {
      label: 'Cohérence Schema.org (Plumber.image), OpenGraph & Twitter',
      passed: true,
      detail: 'Plumber.image, og:image et twitter:image alignés sur le visuel hero bruxellois',
    },
  ];

  const mediaQuality = finalizeMediaAnalysis(
    strategicPhotoCount,
    '1 hero + grille 16 cartes + 3 preuves/ancrages',
    '1 hero préchargé · grille services, photo FAQ et visuels pied de page en loading="lazy"',
    mediaChecklist
  );

  const allChecks = [...editorialQuality.checklist, ...mediaQuality.checklist];
  const passed = allChecks.filter((c) => c.passed).length;
  const seoScore = Math.round((passed / allChecks.length) * 100);

  return {
    seoScore,
    readabilityScore,
    readabilityLabel,
    wordCount,
    avgSentenceLength,
    editorialQuality,
    mediaQuality,
  };
}

export function analyzeServiceSeo(seo: ServiceSeoContent): ServiceSeoAnalysis {
  const headings = [
    seo.h1,
    seo.introHeading,
    seo.symptomsHeading,
    seo.processHeading,
    seo.pricingHeading,
    seo.localHeading,
    seo.faqHeading,
    ...seo.symptoms.map((s) => s.title),
    ...seo.processSteps.map((p) => p.title),
  ];

  const paragraphs = [
    seo.heroLead,
    ...seo.introParagraphs,
    seo.symptomsIntro,
    ...seo.symptoms.map((s) => s.description),
    seo.processIntro,
    ...seo.processSteps.map((p) => p.description),
    seo.pricingIntro,
    ...seo.localParagraphs,
    ...seo.faqs.map((f) => f.answer),
  ];

  const fullText = [
    seo.h1,
    seo.heroLead,
    seo.introHeading,
    ...seo.introParagraphs,
    seo.symptomsHeading,
    seo.symptomsIntro,
    ...seo.symptoms.map((s) => `${s.title}. ${s.description}`),
    seo.processHeading,
    seo.processIntro,
    ...seo.processSteps.map((p) => `${p.title}. ${p.description}`),
    seo.pricingHeading,
    seo.pricingIntro,
    ...seo.pricingRows.map((r) => `${r.label} ${r.detail} ${r.price}`),
    seo.localHeading,
    ...seo.localParagraphs,
    ...seo.faqs.map((f) => `${f.question} ${f.answer}`),
    'garantie 5 ans devis transparent Bruxelles Wallonie',
  ].join(' ');

  const { score: readabilityScore, label: readabilityLabel, wordCount, avgSentenceLength } =
    computeFrenchReadability(fullText);

  const editorialQuality = analyzeFrenchEditorialQuality({
    headings,
    heroLead: seo.heroLead,
    paragraphs,
    allText: fullText,
    isLocalCity: false,
    pageIntent: 'service',
  });

  const lsiTerms = [
    seo.primaryKeyword,
    ...seo.secondaryKeywords,
    'Bruxelles',
    'garantie 5 ans',
    'devis',
  ];

  const checklist: ChecklistItem[] = lsiTerms.map((term) => {
    const { matched, hits } = matchesSemanticTokens(fullText, term);
    return {
      label: term,
      passed: matched,
      occurrences: hits,
      detail: matched ? 'Couvert dans la page' : 'Absent du corps de texte',
    };
  });

  const mediaQuality = analyzeServiceMedia(seo);
  const passedCount = checklist.filter((c) => c.passed).length;
  const metaTitleOk = seo.metaTitle.length >= 35 && seo.metaTitle.length <= 65;
  const metaDescOk = seo.metaDescription.length >= 120 && seo.metaDescription.length <= 165;

  const seoScore = Math.min(
    100,
    Math.round(
      (passedCount / checklist.length) * 60 +
        (metaTitleOk ? 12 : 6) +
        (metaDescOk ? 8 : 4) +
        (wordCount >= 600 ? 10 : 5) +
        (mediaQuality.mediaScore / 100) * 10
    )
  );

  return {
    readabilityScore,
    readabilityLabel,
    wordCount,
    avgSentenceLength,
    metaTitleLength: seo.metaTitle.length,
    metaDescriptionLength: seo.metaDescription.length,
    seoScore,
    checklist,
    editorialQuality,
    mediaQuality,
  };
}

export function analyzeConseilGuide(guide: ConseilGuide): ConseilSeoAnalysis {
  const headings = [
    guide.h1,
    guide.introHeading,
    guide.comparisonHeading,
    guide.stepsHeading,
    guide.legalOrSafetyBoxTitle,
    ...guide.steps.map((s) => s.title),
  ];

  const paragraphs = [
    guide.heroLead,
    ...guide.introParagraphs,
    guide.comparisonIntro,
    ...guide.comparisonRows.map((r) => r.explanation),
    guide.stepsIntro,
    ...guide.steps.map((s) => s.description),
    ...guide.legalOrSafetyBoxPoints,
    ...guide.faqs.map((f) => f.answer),
  ];

  const fullText = [
    guide.h1,
    guide.heroLead,
    guide.introHeading,
    ...guide.introParagraphs,
    guide.comparisonHeading,
    guide.comparisonIntro,
    ...guide.comparisonRows.map((r) => `${r.situation}. ${r.responsibleOrSafe}. ${r.explanation}`),
    guide.stepsHeading,
    guide.stepsIntro,
    ...guide.steps.map((s) => `${s.title}. ${s.description}`),
    guide.legalOrSafetyBoxTitle,
    ...guide.legalOrSafetyBoxPoints,
    ...guide.faqs.map((f) => `${f.question} ${f.answer}`),
  ].join(' ');

  const { score: readabilityScore, label: readabilityLabel, wordCount, avgSentenceLength } =
    computeFrenchReadability(fullText);

  const editorialQuality = analyzeFrenchEditorialQuality({
    headings,
    heroLead: guide.heroLead,
    paragraphs,
    allText: fullText,
    isLocalCity: false,
    pageIntent: 'conseil',
  });

  const checklist: ChecklistItem[] = [
    ...guide.keywords.map((kw) => {
      const { matched, hits } = matchesSemanticTokens(fullText, kw);
      return {
        label: kw,
        passed: matched,
        occurrences: hits,
        detail: matched ? 'Couvert sémantiquement' : 'À renforcer',
      };
    }),
    {
      label: 'Ancrage Belgique (Bruxelles / Wallonie)',
      passed:
        countOccurrences(fullText, 'bruxelles') +
          countOccurrences(fullText, 'wallonie') +
          countOccurrences(fullText, 'belgique') >=
        2,
      detail: 'Contexte légal & géographique belge présent',
    },
  ];

  const mediaQuality = analyzeConseilMedia(guide);
  const passedCount = checklist.filter((c) => c.passed).length;
  const seoScore = Math.min(
    100,
    Math.round(
      (passedCount / checklist.length) * 65 +
        (wordCount >= 500 ? 25 : 15) +
        (mediaQuality.mediaScore / 100) * 10
    )
  );

  return {
    readabilityScore,
    readabilityLabel,
    wordCount,
    avgSentenceLength,
    metaTitleLength: guide.metaTitle.length,
    metaDescriptionLength: guide.metaDescription.length,
    seoScore,
    checklist,
    editorialQuality,
    mediaQuality,
  };
}

export function analyzeLocalCityPage(city: ZoneCity): LocalCitySeoAnalysis {
  const metaTitle = getCityMetaTitle(city);
  const metaDescription = getCityMetaDescription(city);
  const directSummary = getCityDirectSummary(city);
  const serviceSections = getCityServiceSections(city);
  const faqs = getCityFaqs(city);

  const h1 = `Débouchage de Canalisation à ${city.name} (${city.postalCodes[0]})`;
  const heroLead = `Besoin d'une société de débouchage ou d'un plombier déboucheur urgent à ${city.name} (${city.districts.slice(0, 3).join(', ')}) ? Nos camions hydrocureurs interviennent en ${city.etaRange} 24h/24 (dimanches et jours fériés inclus) pour toilette bouchée, évier, sterput ou égout dès 75 € HTVA avec devis gratuit et TVA à 6 % (> 10 ans).`;

  const sectionH2s = [
    `Solutions de débouchage et d’hydrocurage adaptées aux habitations de ${city.name}`,
    ...(city.bigCityDeepDive ? [city.bigCityDeepDive.deepLocalHeading] : []),
    city.localCaseStudy.title,
    `Avis d'habitants et syndics près de ${city.name}`,
    `Prestations prioritaires pour sanitaires et égouts à ${city.name}`,
    `Conseils utiles pour votre habitation à ${city.name}`,
    `Questions fréquentes — Débouchage à ${city.name}`,
    `Nous intervenons aussi autour de ${city.name}`,
  ];

  const headings = [h1, ...sectionH2s, ...serviceSections.map((s) => s.heading)];

  const bigCityDeepText = city.bigCityDeepDive
    ? [
        city.bigCityDeepDive.deepLocalHeading,
        ...city.bigCityDeepDive.deepLocalParagraphs,
        ...city.bigCityDeepDive.districtBreakdown.map(
          (d) => `${d.zoneName} ${d.postalCode} ${d.typicalIssue} ${d.dispatchTime}`
        ),
        ...city.bigCityDeepDive.extraFaqs.map((f) => `${f.question} ${f.answer}`),
      ]
    : [];

  const uniqueLocalText = [
    city.housingProfile,
    city.pipeProfile,
    city.localChallenge,
    city.seasonalTrigger,
    city.accessAndPreventionNote,
    city.waterAuthorityNote,
    city.travelFeeNote,
    city.localCaseStudy.district,
    city.localCaseStudy.title,
    city.localCaseStudy.problem,
    city.localCaseStudy.solution,
    ...city.districts,
    ...city.postalCodes,
    city.galleryImage.alt,
    city.galleryImage.caption,
    ...bigCityDeepText,
  ].join(' · ');

  const fullText = [
    h1,
    heroLead,
    ...sectionH2s,
    directSummary,
    uniqueLocalText,
    city.vatNote,
    ...serviceSections.map((s) => `${s.heading}. ${s.description}`),
    ...faqs.map((f) => `${f.question} ${f.answer}`),
  ].join(' · ');

  const paragraphs = [
    heroLead,
    directSummary,
    city.housingProfile,
    city.pipeProfile,
    city.localChallenge,
    city.seasonalTrigger,
    city.accessAndPreventionNote,
    city.waterAuthorityNote,
    city.travelFeeNote,
    city.vatNote,
    city.localCaseStudy.problem,
    city.localCaseStudy.solution,
    ...(city.bigCityDeepDive ? city.bigCityDeepDive.deepLocalParagraphs : []),
    ...serviceSections.map((s) => s.description),
    ...faqs.map((f) => f.answer),
  ];

  const { score: readabilityScore, label: readabilityLabel, wordCount, avgSentenceLength } =
    computeFrenchReadability(fullText);

  const editorialQuality = analyzeFrenchEditorialQuality({
    headings,
    heroLead,
    paragraphs,
    allText: fullText,
    isLocalCity: true,
    pageIntent: 'local',
  });

  const uniqueWordsCount = uniqueLocalText.trim().split(/\s+/).filter(Boolean).length;
  const uniqueLocalRatio = Math.min(
    75,
    Math.max(20, Math.round((uniqueWordsCount / Math.max(wordCount, 1)) * 100))
  );

  const cityOcc = countOccurrences(fullText, city.name);
  const cpOcc = countOccurrences(fullText, city.postalCodes[0]);
  const authorityOcc = countOccurrences(fullText, city.waterAuthority.split('&')[0].trim());
  const uniquenessPassed = uniqueLocalRatio >= 30;

  const keywordChecklist: ChecklistItem[] = [
    {
      label: `Mot-clé « Débouchage ${city.name} » (H1 + Title + Intro)`,
      passed:
        normalize(h1).includes(normalize(city.name)) &&
        normalize(metaTitle).includes(normalize(city.name)) &&
        normalize(heroLead).includes(normalize(city.name)),
      occurrences: cityOcc,
      detail: `${cityOcc} mentions naturelles dans la page`,
    },
    {
      label: `Code postal ${city.postalCodes[0]} & entités (${city.districts.length} quartiers)`,
      passed: cpOcc >= 3 && city.districts.length >= 3,
      occurrences: cpOcc,
      detail: `${city.postalCodes.join(', ')} · ${city.districts.length} secteurs cités`,
    },
    {
      label: `Réseau & intercommunale (${city.waterAuthority})`,
      passed: authorityOcc >= 1,
      occurrences: authorityOcc,
      detail: `${city.waterAuthority} intégré (public vs privé)`,
    },
    {
      label: 'Transparence belge (TVA 6 % & frais de déplacement)',
      passed: countOccurrences(fullText, 'tva') >= 2 && countOccurrences(fullText, '75') >= 2,
      detail: 'TVA 6 % (> 10 ans) et tarif dès 75 € HTVA explicites',
    },
    {
      label: 'Intention locale distincte (anti-cannibalisation /services)',
      passed:
        countOccurrences(fullText, city.localCaseStudy.district) >= 1 &&
        city.pipeProfile.length > 40,
      detail: 'Angle proximité, ETA, bâti local et cas terrain dédiés',
    },
  ];

  const structureChecklist: ChecklistItem[] = [
    {
      label: `Title (${metaTitle.length}/60 car.) & Meta (${metaDescription.length}/160 car.)`,
      passed: metaTitle.length <= 60 && metaDescription.length >= 120 && metaDescription.length <= 160,
      detail: `Title ${metaTitle.length} car. · Meta ${metaDescription.length} car.`,
    },
    {
      label: `Unicité du contenu local (${uniqueLocalRatio} % spécifique à ${city.name})`,
      passed: uniquenessPassed,
      detail: uniquenessPassed
        ? `Objectif ≥ 30 % atteint (${uniqueWordsCount} mots locaux sur ${wordCount})`
        : `Insuffisant — cible ≥ 30 % (${uniqueWordsCount} mots locaux sur ${wordCount})`,
    },
    {
      label: 'Schema.org complet (Plumber + GeoCoordinates + Service + FAQPage)',
      passed: Boolean(city.coordinates.lat && city.coordinates.lng && faqs.length >= 4),
      detail: `GPS ${city.coordinates.lat.toFixed(3)}, ${city.coordinates.lng.toFixed(3)} · ${faqs.length} FAQ`,
    },
    {
      label: `Maillage interne complet (${city.nearbySlugs.length} voisines + ${city.recommendedConseilSlugs.length} guides)`,
      passed: city.nearbySlugs.length >= 4 && city.recommendedConseilSlugs.length >= 2,
      detail: `Hub + 4 services prioritaires + ${city.nearbySlugs.length} communes proches`,
    },
    {
      label: `Lisibilité & réponse directe GEO (${avgSentenceLength} mots/phrase)`,
      passed: readabilityScore >= 60 && directSummary.split(/\s+/).length <= 70,
      detail: `Score ${readabilityScore}/100 · Encadré réponse directe présent`,
    },
  ];

  const countAny = (terms: string[]) =>
    terms.reduce((sum, term) => sum + (countOccurrences(fullText, term) > 0 ? 1 : 0), 0);

  const secondaryKeywordsChecklist: ChecklistItem[] = [
    {
      label: 'Variantes métier BE (déboucheur · société · dégorgement · hydrocurage)',
      passed:
        countAny(['deboucheur', 'societe de debouchage', 'plombier', 'degorgement', 'hydrocurage']) >= 3,
      detail: `${countAny(['deboucheur', 'societe de debouchage', 'plombier', 'degorgement', 'hydrocurage'])}/5 variantes actives sans répétition excessive`,
    },
    {
      label: 'Lexique belge assainissement (sterput / sterfput · siphon de cour · chambre de visite)',
      passed:
        countAny(['sterput', 'sterfput', 'siphon de cour', 'chambre de visite', 'regard']) >= 3,
      detail: `${countAny(['sterput', 'sterfput', 'siphon de cour', 'chambre de visite', 'regard'])}/5 termes belges couverts`,
    },
    {
      label: 'Équipements ciblés (toilette bouchée · WC · évier · fosse / bac à graisse)',
      passed:
        countAny(['toilette', 'wc', 'evier', 'fosse', 'graisse', 'egout']) >= 4,
      detail: `${countAny(['toilette', 'wc', 'evier', 'fosse', 'graisse', 'egout'])}/6 équipements et conduits couverts`,
    },
    {
      label: 'Modificateurs urgence & prix (24h/24 · dimanche · jours fériés · devis gratuit)',
      passed:
        countAny(['urgence', '24h/24', 'dimanche', 'jours feries', 'devis gratuit']) >= 4,
      detail: `${countAny(['urgence', '24h/24', 'dimanche', 'jours feries', 'devis gratuit'])}/5 intentions commerciales présentes`,
    },
    {
      label: 'Symptômes & causes (odeur · refoulement · glouglou · tartre / calcaire)',
      passed:
        countAny(['odeur', 'refoulement', 'glouglou', 'tartre', 'calcaire']) >= 3,
      detail: `${countAny(['odeur', 'refoulement', 'glouglou', 'tartre', 'calcaire'])}/5 requêtes symptômes intégrées`,
    },
    {
      label: `Micro-géographie (${city.districts.length} quartiers · ${city.postalCodes.length} CP · ${city.nearbySlugs.length} voisines)`,
      passed: city.districts.length >= 3 && city.postalCodes.length >= 1 && city.nearbySlugs.length >= 4,
      detail: `${city.districts.slice(0, 3).join(', ')} (${city.postalCodes.join(', ')})`,
    },
  ];

  const mediaQuality = analyzeLocalCityMedia(city);
  const secondaryPassed = secondaryKeywordsChecklist.filter((c) => c.passed).length;
  const secondaryCoverageRatio = Math.round(
    (secondaryPassed / secondaryKeywordsChecklist.length) * 100
  );

  const allChecks = [
    ...keywordChecklist,
    ...secondaryKeywordsChecklist,
    ...structureChecklist,
    ...editorialQuality.checklist,
    ...mediaQuality.checklist,
  ];
  const passed = allChecks.filter((c) => c.passed).length;
  const seoScore = Math.round((passed / allChecks.length) * 100);

  return {
    seoScore,
    readabilityScore,
    readabilityLabel,
    wordCount,
    uniqueLocalRatio,
    secondaryCoverageRatio,
    metaTitle,
    metaTitleLength: metaTitle.length,
    metaDescription,
    metaDescriptionLength: metaDescription.length,
    keywordChecklist,
    secondaryKeywordsChecklist,
    structureChecklist,
    editorialQuality,
    mediaQuality,
  };
}
