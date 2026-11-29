import type { ZoneProvince } from './zones-data';
import {
  BIG_CITY_PROFILES,
  type BigCityDistrictSpot,
  type BigCityFaqItem,
} from './big-cities-seo';

export type { BigCityDistrictSpot, BigCityFaqItem };

export interface CityCoordinates {
  lat: number;
  lng: number;
}

export interface LocalCaseStudy {
  district: string;
  title: string;
  problem: string;
  solution: string;
  duration: string;
  priceRange: string;
}

export interface CityGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface BigCityDeepDiveData {
  deepLocalHeading: string;
  deepLocalParagraphs: [string, string, string];
  districtBreakdown: [
    BigCityDistrictSpot,
    BigCityDistrictSpot,
    BigCityDistrictSpot,
    BigCityDistrictSpot,
  ];
  extraFaqs: [BigCityFaqItem, BigCityFaqItem];
}

export interface CityEnrichmentData {
  tier: 1 | 2;
  isBigCity: boolean;
  parentCitySlug?: string;
  subMunicipalitySlugs?: string[];
  coordinates: CityCoordinates;
  waterAuthority: string;
  waterAuthorityNote: string;
  pipeProfile: string;
  seasonalTrigger: string;
  accessAndPreventionNote: string;
  travelFeeNote: string;
  vatNote: string;
  localCaseStudy: LocalCaseStudy;
  recommendedConseilSlugs: [string, string];
  priorityServiceSlugs: [string, string, string, string];
  galleryImage: CityGalleryImage;
  bigCityDeepDive?: BigCityDeepDiveData;
}

export interface BaseCityInput {
  slug: string;
  name: string;
  region: 'Bruxelles-Capitale' | 'Brabant flamand' | 'Wallonie';
  province: ZoneProvince;
  postalCodes: string[];
  etaRange: string;
  activeTeams: number;
  districts: string[];
  housingProfile: string;
  localChallenge: string;
}

export const TIER_1_SLUGS = new Set<string>([
  // 19 communes de Bruxelles-Capitale
  'bruxelles',
  'ixelles',
  'schaerbeek',
  'jette',
  'anderlecht',
  'uccle',
  'etterbeek',
  'saint-gilles',
  'forest',
  'molenbeek-saint-jean',
  'ganshoren',
  'koekelberg',
  'berchem-sainte-agathe',
  'evere',
  'saint-josse-ten-noode',
  'woluwe-saint-lambert',
  'woluwe-saint-pierre',
  'auderghem',
  'watermael-boitsfort',
  // Périphérie flamande (Brabant flamand ≤ 60 km)
  'zaventem',
  'vilvoorde',
  'dilbeek',
  'grimbergen',
  'halle',
  'tervuren',
  'rhode-saint-genese',
  'leuven',
  // Grands pôles wallons
  'waterloo',
  'wavre',
  'nivelles',
  'ottignies-louvain-la-neuve',
  'braine-l-alleud',
  'charleroi',
  'mons',
  'tournai',
  'la-louviere',
  'mouscron',
  'liege',
  'seraing',
  'verviers',
  'huy',
  'namur',
  'gembloux',
  'dinant',
  'arlon',
  'marche-en-famenne',
  // Entités fusionnées à fort volume
  'laeken',
  'louvain-la-neuve',
  'jambes',
  'wepion',
  'marcinelle',
  'gosselies',
  'gilly',
  'jemappes',
  'angleur',
]);

export const PARENT_TO_SUB_MUNICIPALITIES: Record<string, string[]> = {
  bruxelles: ['laeken'],
  'ottignies-louvain-la-neuve': ['louvain-la-neuve'],
  namur: ['jambes', 'wepion'],
  charleroi: ['marcinelle', 'gosselies', 'gilly'],
  mons: ['jemappes'],
  liege: ['angleur'],
};

export const CITY_COORDINATES: Record<string, CityCoordinates> = {
  // Bruxelles-Capitale
  bruxelles: { lat: 50.8503, lng: 4.3517 },
  ixelles: { lat: 50.8274, lng: 4.3725 },
  schaerbeek: { lat: 50.8676, lng: 4.3737 },
  jette: { lat: 50.8758, lng: 4.3247 },
  anderlecht: { lat: 50.8366, lng: 4.3075 },
  uccle: { lat: 50.8035, lng: 4.3338 },
  etterbeek: { lat: 50.8361, lng: 4.3861 },
  'saint-gilles': { lat: 50.8266, lng: 4.3457 },
  forest: { lat: 50.8117, lng: 4.3198 },
  'molenbeek-saint-jean': { lat: 50.8548, lng: 4.3228 },
  ganshoren: { lat: 50.8703, lng: 4.3076 },
  koekelberg: { lat: 50.8606, lng: 4.3315 },
  'berchem-sainte-agathe': { lat: 50.8648, lng: 4.2943 },
  evere: { lat: 50.8722, lng: 4.4036 },
  'saint-josse-ten-noode': { lat: 50.8509, lng: 4.3693 },
  'woluwe-saint-lambert': { lat: 50.8428, lng: 4.4264 },
  'woluwe-saint-pierre': { lat: 50.8286, lng: 4.4426 },
  auderghem: { lat: 50.8168, lng: 4.4272 },
  'watermael-boitsfort': { lat: 50.7985, lng: 4.4165 },
  // Brabant flamand (Rand & axe ≤ 60 km)
  zaventem: { lat: 50.8833, lng: 4.4667 },
  vilvoorde: { lat: 50.9281, lng: 4.4294 },
  dilbeek: { lat: 50.8482, lng: 4.2597 },
  grimbergen: { lat: 50.934, lng: 4.372 },
  halle: { lat: 50.7339, lng: 4.2345 },
  tervuren: { lat: 50.8241, lng: 4.5137 },
  'rhode-saint-genese': { lat: 50.7468, lng: 4.3547 },
  overijse: { lat: 50.7745, lng: 4.5349 },
  kraainem: { lat: 50.8617, lng: 4.4694 },
  'wezembeek-oppem': { lat: 50.8396, lng: 4.4945 },
  beersel: { lat: 50.766, lng: 4.3005 },
  wemmel: { lat: 50.9086, lng: 4.3055 },
  leuven: { lat: 50.8798, lng: 4.7005 },
  // Brabant wallon
  waterloo: { lat: 50.7147, lng: 4.3991 },
  wavre: { lat: 50.7172, lng: 4.6014 },
  nivelles: { lat: 50.5977, lng: 4.3285 },
  'ottignies-louvain-la-neuve': { lat: 50.6683, lng: 4.5681 },
  'braine-l-alleud': { lat: 50.6836, lng: 4.3688 },
  tubize: { lat: 50.6928, lng: 4.2016 },
  rixensart: { lat: 50.7128, lng: 4.5256 },
  jodoigne: { lat: 50.7252, lng: 4.8674 },
  'la-hulpe': { lat: 50.7315, lng: 4.4875 },
  'chaumont-gistoux': { lat: 50.6789, lng: 4.7219 },
  'grez-doiceau': { lat: 50.7385, lng: 4.6963 },
  'mont-saint-guibert': { lat: 50.6352, lng: 4.6119 },
  perwez: { lat: 50.6209, lng: 4.8129 },
  // Hainaut
  charleroi: { lat: 50.4108, lng: 4.4446 },
  mons: { lat: 50.4542, lng: 3.9567 },
  tournai: { lat: 50.6056, lng: 3.3879 },
  'la-louviere': { lat: 50.4778, lng: 4.1879 },
  peruwelz: { lat: 50.5089, lng: 3.5917 },
  ath: { lat: 50.6305, lng: 3.7782 },
  mouscron: { lat: 50.7449, lng: 3.2063 },
  'braine-le-comte': { lat: 50.6105, lng: 4.1369 },
  'pont-a-celles': { lat: 50.5117, lng: 4.3652 },
  fleurus: { lat: 50.4836, lng: 4.5515 },
  enghien: { lat: 50.6939, lng: 4.0369 },
  courcelles: { lat: 50.4647, lng: 4.3746 },
  seneffe: { lat: 50.5289, lng: 4.2591 },
  manage: { lat: 50.4998, lng: 4.2367 },
  binche: { lat: 50.4106, lng: 4.1656 },
  'saint-ghislain': { lat: 50.4483, lng: 3.8189 },
  quaregnon: { lat: 50.4441, lng: 3.8648 },
  colfontaine: { lat: 50.4059, lng: 3.8511 },
  dour: { lat: 50.3965, lng: 3.7788 },
  'frasnes-lez-anvaing': { lat: 50.6673, lng: 3.6197 },
  'leuze-en-hainaut': { lat: 50.5997, lng: 3.6219 },
  // Liège
  liege: { lat: 50.6326, lng: 5.5797 },
  'grace-hollogne': { lat: 50.6401, lng: 5.4979 },
  ans: { lat: 50.6619, lng: 5.5245 },
  huy: { lat: 50.5189, lng: 5.2328 },
  esneux: { lat: 50.5349, lng: 5.5679 },
  seraing: { lat: 50.5836, lng: 5.5015 },
  verviers: { lat: 50.5891, lng: 5.8624 },
  amay: { lat: 50.5484, lng: 5.3168 },
  wanze: { lat: 50.5376, lng: 5.2094 },
  'comblain-au-pont': { lat: 50.4748, lng: 5.5761 },
  hannut: { lat: 50.6725, lng: 5.0778 },
  waremme: { lat: 50.6976, lng: 5.2553 },
  'beyne-heusay': { lat: 50.6226, lng: 5.6542 },
  herve: { lat: 50.6405, lng: 5.7945 },
  // Namur
  namur: { lat: 50.4674, lng: 4.872 },
  sambreville: { lat: 50.4357, lng: 4.6231 },
  ciney: { lat: 50.2961, lng: 5.1003 },
  gembloux: { lat: 50.5619, lng: 4.6961 },
  dinant: { lat: 50.2607, lng: 4.9125 },
  eghezee: { lat: 50.5924, lng: 4.9092 },
  andenne: { lat: 50.4903, lng: 5.0956 },
  sombreffe: { lat: 50.5269, lng: 4.5974 },
  'fosses-la-ville': { lat: 50.3965, lng: 4.6997 },
  philippeville: { lat: 50.1966, lng: 4.5442 },
  beauraing: { lat: 50.1092, lng: 4.9562 },
  // Luxembourg
  arlon: { lat: 49.6833, lng: 5.8167 },
  bastogne: { lat: 50.0035, lng: 5.7186 },
  'marche-en-famenne': { lat: 50.2279, lng: 5.3442 },
  aubange: { lat: 49.5677, lng: 5.8049 },
  virton: { lat: 49.5676, lng: 5.5326 },
  // Entités fusionnées majeures
  laeken: { lat: 50.8825, lng: 4.3519 },
  'louvain-la-neuve': { lat: 50.6696, lng: 4.6114 },
  jambes: { lat: 50.4581, lng: 4.8692 },
  wepion: { lat: 50.4092, lng: 4.8722 },
  marcinelle: { lat: 50.3944, lng: 4.4447 },
  gosselies: { lat: 50.4642, lng: 4.4272 },
  gilly: { lat: 50.4275, lng: 4.4822 },
  jemappes: { lat: 50.4481, lng: 3.8906 },
  angleur: { lat: 50.6108, lng: 5.5961 },
};

type CityArchetype =
  | 'brussels-dense'
  | 'brussels-wooded'
  | 'urban-wallonia'
  | 'valley-flood'
  | 'limestone-rural';

function resolveArchetype(city: BaseCityInput): CityArchetype {
  const challenge = city.localChallenge.toLowerCase();
  const housing = city.housingProfile.toLowerCase();

  if (city.region === 'Bruxelles-Capitale') {
    if (
      challenge.includes('racine') ||
      challenge.includes('fosse') ||
      housing.includes('villas') ||
      housing.includes('forêt de soignes')
    ) {
      return 'brussels-wooded';
    }
    return 'brussels-dense';
  }

  if (
    challenge.includes('vallée') ||
    challenge.includes('pluie') ||
    challenge.includes('crue') ||
    challenge.includes('fleuve') ||
    challenge.includes('vesdre') ||
    housing.includes('meuse')
  ) {
    return 'valley-flood';
  }

  if (
    challenge.includes('fosse') ||
    challenge.includes('calcaire') ||
    housing.includes('village') ||
    housing.includes('ruraux') ||
    housing.includes('rural')
  ) {
    return 'limestone-rural';
  }

  return 'urban-wallonia';
}

function getWaterAuthority(city: BaseCityInput): { name: string; note: string } {
  if (city.province === 'Bruxelles-Capitale') {
    return {
      name: 'Vivaqua & Hydria',
      note: `À ${city.name}, la voirie publique dépend de Vivaqua, mais toute canalisation entre votre bâtiment et la chambre de visite de façade reste sous responsabilité privée.`,
    };
  }
  if (city.province === 'Brabant flamand') {
    return {
      name: 'De Watergroep & Aquafin',
      note: `Sur le territoire de ${city.name} (${city.postalCodes[0]}), l’alimentation et les collecteurs d’égouttage relèvent de De Watergroep, Farys ou Aquafin selon la commune ; toute conduite privative, sterput et chambre de visite avant la voirie reste à charge du propriétaire ou de l’occupant.`,
    };
  }
  if (city.province === 'Brabant wallon') {
    return {
      name: 'in BW & SWDE',
      note: `Sur le territoire de ${city.name} (${city.postalCodes[0]}), l’assainissement public est géré avec in BW ; en amont du raccordement à l’égout ou pour les fosses, un déboucheur privé agréé intervient directement.`,
    };
  }
  if (city.province === 'Hainaut') {
    const ipalleSlugs = new Set([
      'tournai',
      'peruwelz',
      'ath',
      'mouscron',
      'frasnes-lez-anvaing',
      'leuze-en-hainaut',
      'enghien',
    ]);
    const igretecSlugs = new Set([
      'charleroi',
      'marcinelle',
      'gosselies',
      'gilly',
      'pont-a-celles',
      'fleurus',
      'courcelles',
    ]);
    if (ipalleSlugs.has(city.slug)) {
      return {
        name: 'Ipalle & SWDE',
        note: `En Wallonie picarde (${city.name}), Ipalle supervise les égouts communaux et stations d’épuration ; votre installation privative, sterput et fosse septique relèvent de l’occupant ou du propriétaire.`,
      };
    }
    if (igretecSlugs.has(city.slug)) {
      return {
        name: 'Igretec & SWDE',
        note: `Dans le bassin de ${city.name}, Igretec assure la gestion du réseau public ; nos camions hydrocureurs interviennent sur toute votre partie privative jusqu’au raccordement voirie.`,
      };
    }
    return {
      name: 'IDEA & SWDE',
      note: `Dans le secteur ${city.name} (${city.postalCodes[0]}), IDEA coordonne l’assainissement collectif ; nous prenons en charge vos évacuations intérieures, chambres de visite et fosses sans attente administrative.`,
    };
  }
  if (city.province === 'Liège') {
    const cileSlugs = new Set([
      'liege',
      'angleur',
      'grace-hollogne',
      'ans',
      'esneux',
      'seraing',
      'beyne-heusay',
    ]);
    const org = cileSlugs.has(city.slug) ? 'AIDE & CILE' : 'AIDE & SWDE';
    return {
      name: org,
      note: `En province de Liège (${city.name}), l’AIDE gère les collecteurs publics ; dès que le bouchon se situe dans vos sanitaires, sterputs ou raccordements privés, Debouchage Turbo agit sous ${city.etaRange}.`,
    };
  }
  if (city.province === 'Namur') {
    return {
      name: 'INASEP & SWDE',
      note: `À ${city.name}, INASEP encadre l’assainissement communal ; en zones autonomes ou égouttées, nos équipes réalisent débouchage 200 bars, caméra HD et vidange agréée.`,
    };
  }
  return {
    name: 'Idelux Eau & SWDE',
    note: `En province de Luxembourg (${city.name}), Idelux Eau veille aux réseaux collectifs et aux zones d’épuration individuelle ; nous intervenons avec attestation officielle de vidange et débouchage complet.`,
  };
}

export function getCityEnrichment(city: BaseCityInput): CityEnrichmentData {
  const archetype = resolveArchetype(city);
  const tier: 1 | 2 = TIER_1_SLUGS.has(city.slug) ? 1 : 2;
  const coordinates = CITY_COORDINATES[city.slug] || { lat: 50.8503, lng: 4.3517 };
  const authority = getWaterAuthority(city);
  const mainDistrict = city.districts[0] || city.name;
  const secondaryDistrict = city.districts[1] || mainDistrict;
  const mainCp = city.postalCodes[0];

  const travelFeeNote =
    city.region === 'Bruxelles-Capitale'
      ? `Déplacement inclus dans le forfait annoncé pour les 19 communes bruxelloises (${city.name} ${mainCp}), sans supplément kilométrique.`
      : city.region === 'Brabant flamand'
        ? `Déplacement inclus depuis notre pôle bruxellois vers ${city.name} (${mainCp}) via le Ring R0, sans supplément kilométrique imprévu.`
        : `Déplacement transparent annoncé par téléphone avant le départ de notre unité mobile ${city.province} vers ${city.name} (${mainCp}).`;

  const vatNote =
    'TVA réduite à 6 % applicable pour toute habitation privée de plus de 10 ans en Belgique (21 % pour commerces/Horeca et bâti récent).';

  const thirdDistrict = city.districts[2] || secondaryDistrict;
  const districtList = city.districts.slice(0, 4).join(', ');
  const teamLabel =
    city.activeTeams > 1
      ? `${city.activeTeams} équipes mobiles réparties dans le secteur ${city.province}`
      : `une unité d’intervention rapide mobilisable dans le secteur ${city.province}`;

  const bigProfile = BIG_CITY_PROFILES[city.slug];
  const subMunicipalitySlugs = PARENT_TO_SUB_MUNICIPALITIES[city.slug];
  if (bigProfile) {
    return {
      tier: 1,
      isBigCity: !bigProfile.parentCitySlug,
      parentCitySlug: bigProfile.parentCitySlug,
      subMunicipalitySlugs,
      coordinates,
      waterAuthority: authority.name,
      waterAuthorityNote: authority.note,
      pipeProfile: bigProfile.pipeProfile,
      seasonalTrigger: bigProfile.seasonalTrigger,
      accessAndPreventionNote: bigProfile.accessAndPreventionNote,
      travelFeeNote,
      vatNote,
      localCaseStudy: bigProfile.localCaseStudy,
      recommendedConseilSlugs: bigProfile.recommendedConseilSlugs,
      priorityServiceSlugs: bigProfile.priorityServiceSlugs,
      galleryImage: bigProfile.galleryImage,
      bigCityDeepDive: {
        deepLocalHeading: bigProfile.deepLocalHeading,
        deepLocalParagraphs: bigProfile.deepLocalParagraphs,
        districtBreakdown: bigProfile.districtBreakdown,
        extraFaqs: bigProfile.extraFaqs,
      },
    };
  }

  if (archetype === 'brussels-dense') {
    return {
      tier,
      isBigCity: false,
      coordinates,
      waterAuthority: authority.name,
      waterAuthorityNote: authority.note,
      pipeProfile: `À ${city.name} (${districtList}), les immeubles mitoyens et maisons de maître combinent souvent d’anciennes colonnes verticales en fonte ou grès (DN 90 à 110) et des raccordements PVC rénovés sous cave ou souplex.`,
      seasonalTrigger: `Lors des fortes pluies d’orage à ${city.name} ou aux heures de pointe des cuisines Horeca autour de ${mainDistrict} et ${thirdDistrict}, les sterputs et chambres de visite de façade saturent rapidement si la garde d’eau est encrassée.`,
      accessAndPreventionNote: `Pour intervenir efficacement dans les rues commerçantes et artères résidentielles de ${city.name} (${mainDistrict}, ${secondaryDistrict}, ${thirdDistrict}), ${teamLabel} déploie des véhicules compacts à flexible haute pression jusqu’à 60 mètres. Nous recommandons un curage préventif annuel des colonnes et bacs dégraisseurs en copropriété afin d’éviter tout refoulement en sous-sol.`,
      travelFeeNote,
      vatNote,
      localCaseStudy: {
        district: mainDistrict,
        title: `Débouchage de colonne et de sterput en urgence à ${mainDistrict}`,
        problem: `Refoulement d’eaux grises dans une cave aménagée et un rez-de-chaussée commercial près de ${mainDistrict} (${mainCp}) suite à un amas de graisses figées et lingettes.`,
        solution: `Curage hydrodynamique à 180 bars depuis la chambre de visite de façade, aspiration des boues du sterput et contrôle vidéo HD sans démontage.`,
        duration: '40 min sur place',
        priceRange: '95 € – 145 € HTVA',
      },
      recommendedConseilSlugs: [
        'locataire-ou-proprietaire',
        'bruit-glouglou-canalisation-causes-solutions',
      ],
      priorityServiceSlugs: [
        'curage-egouts',
        'debouchage-sterput',
        'debouchage-wc',
        'inspection-camera',
      ],
      galleryImage: {
        src: '/assets/aistudio/IMG_20261127_162331_8efbaf07.png',
        alt: `Curage haute pression de chambre de visite à ${city.name} (${mainCp})`,
        caption: `Intervention sur chambre de visite et collecteur principal dans le secteur ${mainDistrict} à ${city.name}.`,
      },
    };
  }

  if (archetype === 'brussels-wooded') {
    return {
      tier,
      isBigCity: false,
      coordinates,
      waterAuthority: authority.name,
      waterAuthorityNote: authority.note,
      pipeProfile: `Les villas et habitations arborées de ${city.name} (${districtList}) disposent fréquemment de longs raccordements privatifs enterrés sous allées vers le collecteur communal de la voirie. Ces conduites anciennes en grès ou fonte requièrent un diagnostic régulier avant engorgement.`,
      seasonalTrigger: `De septembre à novembre puis au printemps, la chute des feuilles et la poussée des racines d’arbres créent des bouchons tenaces dans les regards extérieurs et conduites en grès entre ${mainDistrict}, ${secondaryDistrict} et ${thirdDistrict}.`,
      accessAndPreventionNote: `Dans les quartiers résidentiels verts de ${city.name} (${mainCp} : ${districtList}), ${teamLabel} accède aux allées privatives avec buses coupe-racines et caméra localisatrice sans abîmer vos revêtements extérieurs. Un passage vidéo préventif tous les 2 à 3 ans sécurise les raccordements anciens entre votre parcelle et le réseau ${authority.name} avant toute fissure structurelle.`,
      travelFeeNote,
      vatNote,
      localCaseStudy: {
        district: secondaryDistrict,
        title: `Coupe-racines hydraulique et inspection caméra à ${secondaryDistrict}`,
        problem: `Écoulement très lent et glouglous généralisés dans une maison quatre façades près de ${secondaryDistrict} (${mainCp}) avec remontée au niveau du sterput de garage.`,
        solution: `Passage caméra avec sonde localisatrice à 9 mètres de la façade, découpe des radicelles par buse rotative haute pression et rinçage complet.`,
        duration: '50 min sur place',
        priceRange: '120 € – 185 € HTVA',
      },
      recommendedConseilSlugs: [
        'bruit-glouglou-canalisation-causes-solutions',
        'deboucher-canalisation-naturellement-vs-acide',
      ],
      priorityServiceSlugs: [
        'curage-egouts',
        'inspection-camera',
        'debouchage-sterput',
        'vidange-fosse-septique',
      ],
      galleryImage: {
        src: '/assets/aistudio/IMG_20261127_162542_296be3a8.png',
        alt: `Inspection caméra HD de canalisation enterrée à ${city.name} (${mainCp})`,
        caption: `Contrôle endoscopique HD pour localiser racines et fissures sous allée à ${city.name}.`,
      },
    };
  }

  if (archetype === 'valley-flood') {
    return {
      tier,
      isBigCity: false,
      coordinates,
      waterAuthority: authority.name,
      waterAuthorityNote: authority.note,
      pipeProfile: `En zone de vallée et sur les coteaux autour de ${city.name} (${districtList}), les réseaux alternent fortes pentes et paliers plats propices au dépôt de sédiments, boues et calcaire vers les collecteurs de voirie.`,
      seasonalTrigger: `Les épisodes pluvieux intenses sollicitent fortement les avaloirs, sterputs et conduites entre ${mainDistrict}, ${secondaryDistrict} et ${thirdDistrict} (${mainCp}) ; sans clapet anti-retour entretenu, les caves et rez-de-chaussée bas risquent le refoulement.`,
      accessAndPreventionNote: `Nos camions hydrocureurs desservent rapidement les rues en pente comme les fonds de vallée de ${city.name} (${mainCp} : ${districtList}) grâce à ${teamLabel}. Après chaque épisode d’orage ou curage d’urgence, nous contrôlons la pente d’écoulement et la jonction avec le réseau ${authority.name} depuis vos chambres de visite.`,
      travelFeeNote,
      vatNote,
      localCaseStudy: {
        district: mainDistrict,
        title: `Débouchage d’égout après orage et sécurisation à ${mainDistrict}`,
        problem: `Engorgement complet de l’évacuation principale après des pluies soutenues à ${mainDistrict} (${mainCp}), provoquant un débordement dans la cour intérieure.`,
        solution: `Pompage du regard saturé, curage haute pression 200 bars jusqu’au raccordement public et vérification de l’étanchéité du clapet anti-retour.`,
        duration: '45 min sur place',
        priceRange: '110 € – 165 € HTVA',
      },
      recommendedConseilSlugs: [
        'bruit-glouglou-canalisation-causes-solutions',
        'locataire-ou-proprietaire',
      ],
      priorityServiceSlugs: [
        'curage-egouts',
        'debouchage-sterput',
        'reparation-plomberie',
        'inspection-camera',
      ],
      galleryImage: {
        src: '/assets/aistudio/IMG_20261127_162402_1f9960ee.png',
        alt: `Débouchage haute pression de sterput et avaloir à ${city.name} (${mainCp})`,
        caption: `Remise en service d’un sterput extérieur et d’une chambre de visite à ${city.name}.`,
      },
    };
  }

  if (archetype === 'limestone-rural') {
    return {
      tier,
      isBigCity: false,
      coordinates,
      waterAuthority: authority.name,
      waterAuthorityNote: authority.note,
      pipeProfile: `À ${city.name} et dans les entités de ${districtList}, une part importante du parc immobilier associe réseaux en pierre ou grès soumis à l’eau calcaire et systèmes d’épuration individuelle raccordés en façade.`,
      seasonalTrigger: `En période hivernale, les graisses figent plus vite dans les longs raccordements enterrés autour de ${mainDistrict} et ${secondaryDistrict} (${mainCp}), tandis que les fosses septiques saturées révèlent des odeurs dès les redoux humides.`,
      accessAndPreventionNote: `Pour couvrir les habitations isolées, fermettes et lotissements de ${city.name} (${mainCp} : ${districtList}), ${teamLabel} intervient avec flexibles grande longueur jusqu’à 70 mètres. Une vidange planifiée tous les 3 à 4 ans préserve votre champ d’épandage, garantit la conformité ${authority.name} et évite le colmatage du préfiltre.`,
      travelFeeNote,
      vatNote,
      localCaseStudy: {
        district: secondaryDistrict,
        title: `Vidange de fosse septique et curage des drains à ${secondaryDistrict}`,
        problem: `WC lents à évacuer et odeurs persistantes autour d’une maison familiale à ${secondaryDistrict} (${mainCp}) après 4 ans sans entretien de fosse.`,
        solution: `Vidange complète de la fosse (3 m³) avec nettoyage du préfiltre, rinçage haute pression de la conduite d’entrée et remise de l’attestation agréée.`,
        duration: '55 min sur place',
        priceRange: '165 € – 220 € HTVA',
      },
      recommendedConseilSlugs: [
        'comment-savoir-si-fosse-septique-est-pleine',
        'bruit-glouglou-canalisation-causes-solutions',
      ],
      priorityServiceSlugs: [
        'vidange-fosse-septique',
        'curage-egouts',
        'inspection-camera',
        'debouchage-sterput',
      ],
      galleryImage: {
        src: '/images/vidange-fosse-septique.jpg',
        alt: `Camion hydrocureur pour vidange de fosse septique à ${city.name} (${mainCp})`,
        caption: `Intervention d’entretien et pompage agréé dans le secteur ${secondaryDistrict} (${city.name}).`,
      },
    };
  }

  // urban-wallonia default
  return {
    tier,
    isBigCity: false,
    coordinates,
    waterAuthority: authority.name,
    waterAuthorityNote: authority.note,
    pipeProfile: `Dans les quartiers urbains et mitoyens de ${city.name} (${districtList} · ${mainCp}), de nombreuses maisons partagent des évacuations anciennes raccordées au réseau ${authority.name} où le tartre et les résidus domestiques réduisent progressivement le diamètre utile.`,
    seasonalTrigger: `Tout au long de l’année à ${city.name} (${mainCp}), l’accumulation combinée de calcaire, savon et huiles culinaires dans les conduites entre ${mainDistrict}, ${secondaryDistrict} et ${thirdDistrict} finit par créer un bouchon franc nécessitant une intervention maîtrisée.`,
    accessAndPreventionNote: `Depuis nos axes d’intervention en ${city.province}, ${teamLabel} rejoint ${city.name} (${mainCp}) en ${city.etaRange} avec équipement complet de détartrage, furet électrique et caméra HD. En cas de mitoyenneté entre ${mainDistrict}, ${secondaryDistrict} et le collecteur ${authority.name}, notre rapport technique localise avec précision l’origine exacte de l’engorgement.`,
    travelFeeNote,
    vatNote,
    localCaseStudy: {
      district: mainDistrict,
      title: `Détartrage haute pression et débouchage sanitaire à ${mainDistrict}`,
      problem: `WC et évier bloqués simultanément dans une habitation mitoyenne de ${city.name} près de ${mainDistrict} (${mainCp}) suite à un colmatage calcaire et graisseux sur la conduite commune vers la rue.`,
      solution: `Hydrocurage progressif jusqu’au collecteur principal, contrôle complet du bon écoulement des sanitaires à ${mainDistrict} et nettoyage complet de la chambre de visite extérieure avec garantie 5 ans sur ${city.name} (${mainCp}).`,
      duration: '35 min sur place',
      priceRange: '85 € – 135 € HTVA',
    },
    recommendedConseilSlugs: [
      'locataire-ou-proprietaire',
      'deboucher-canalisation-naturellement-vs-acide',
    ],
    priorityServiceSlugs: [
      'debouchage-canalisation',
      'curage-egouts',
      'debouchage-wc',
      'debouchage-sterput',
    ],
    galleryImage: {
      src: '/images/curage-haute-pression.jpg',
      alt: `Hydrocurage haute pression de canalisation à ${city.name} (${mainCp})`,
      caption: `Curage mécanique et haute pression jusqu’à 200 bars réalisé à ${city.name}.`,
    },
  };
}

export function haversineDistanceKm(a: CityCoordinates, b: CityCoordinates): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  return 2 * R * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}
