import type { CityGalleryImage, LocalCaseStudy } from './zones-enrichment';

export interface BigCityDistrictSpot {
  zoneName: string;
  postalCode: string;
  typicalIssue: string;
  dispatchTime: string;
}

export interface BigCityFaqItem {
  question: string;
  answer: string;
}

export interface BigCityDeepProfile {
  slug: string;
  parentCitySlug?: string;
  deepLocalHeading: string;
  deepLocalParagraphs: [string, string, string];
  pipeProfile: string;
  seasonalTrigger: string;
  accessAndPreventionNote: string;
  localCaseStudy: LocalCaseStudy;
  districtBreakdown: [
    BigCityDistrictSpot,
    BigCityDistrictSpot,
    BigCityDistrictSpot,
    BigCityDistrictSpot,
  ];
  extraFaqs: [BigCityFaqItem, BigCityFaqItem];
  priorityServiceSlugs: [string, string, string, string];
  recommendedConseilSlugs: [string, string];
  galleryImage: CityGalleryImage;
}

export const BIG_CITY_PROFILES: Record<string, BigCityDeepProfile> = {
  bruxelles: {
    slug: 'bruxelles',
    deepLocalHeading:
      'Assainissement et débouchage dans le Pentagone, à Laeken et dans le Quartier Européen',
    deepLocalParagraphs: [
      'Dans le centre de Bruxelles-Ville (1000) — autour de la Grand-Place, de la Rue Neuve, de Sainte-Catherine et des Marolles — les immeubles mixtes datent souvent de la fin du XIXe siècle ou du début du XXe. Leurs colonnes descendantes en fonte et collecteurs en grès passent fréquemment sous caves voûtées avec peu de pente et de nombreux coudes à 90°, ce qui favorise les amas de tartre, graisses de cuisine et lingettes.',
      'À Laeken (1020), Neder-Over-Heembeek (1120) et Haren (1130), l’habitat combine maisons bel-étage, grands ensembles résidentiels et axes logistiques proches du Canal et de l’Atomium. Les urgences y concernent autant les refoulements de sterputs de cour et d’avaloirs de garage que les colonnes collectives partagées entre plusieurs appartements.',
      'Pour accéder aux zones piétonnes, ruelles étroites et parkings souterrains à hauteur limitée (Quartier Européen, Louise, Dansaert), nos 3 équipes bruxelloises utilisent des fourgons hydrocureurs compacts équipés de 60 mètres de flexible haute pression (200 bars) et de caméras endoscopiques HD avec sonde localisatrice.',
    ],
    pipeProfile:
      'À Bruxelles-Ville (1000, 1020, 1120, 1130), le réseau mêle collecteurs anciens en grès vernissé sous caves voûtées dans le Pentagone, colonnes en fonte multi-étages le long de l’avenue Louise et raccordements PVC récents vers Laeken et Haren.',
    seasonalTrigger:
      'Lors des orages estivaux sur les bassins bas du centre-ville ou en période d’affluence touristique et Horeca autour de Sainte-Catherine et de la Bourse, les bacs à graisse et chambres de visite de façade saturent rapidement sans curage préventif.',
    accessAndPreventionNote:
      'Nos unités mobiles bruxelloises connaissent les créneaux d’accès des zones apaisées et piétonnes du Pentagone comme des axes R0/A12 vers Laeken et NOH. Pour les syndics et restaurants de Bruxelles 1000, nous proposons un contrat de curage annuel avec rapport vidéo horodaté.',
    localCaseStudy: {
      district: 'Quartier Sainte-Catherine (1000)',
      title: 'Débouchage de bac à graisse et colonne Horeca près de Sainte-Catherine',
      problem:
        'Refoulement soudain dans les siphons de sol d’une cuisine professionnelle et des sanitaires clients en plein service du soir, dû à une croûte de graisse figée à 7 mètres en aval.',
      solution:
        'Pompage d’urgence du bac dégraisseur, hydrocurage à buse rotative chauffante jusqu’à la chambre de visite sur voirie et contrôle caméra pour valider la remise au diamètre d’origine.',
      duration: '45 min sur place',
      priceRange: '135 € – 195 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Pentagone, Dansaert & Marolles',
        postalCode: '1000',
        typicalIssue: 'Colonnes en fonte anciennes, caves voûtées et accès rues étroites',
        dispatchTime: '15–22 min',
      },
      {
        zoneName: 'Quartier Européen & Avenue Louise',
        postalCode: '1000',
        typicalIssue: 'Immeubles de bureaux, WC suspendus et parkings souterrains',
        dispatchTime: '15–20 min',
      },
      {
        zoneName: 'Laeken & Heysel',
        postalCode: '1020',
        typicalIssue: 'Maisons bel-étage, sterputs de cour et refoulements pluviaux',
        dispatchTime: '18–25 min',
      },
      {
        zoneName: 'Neder-Over-Heembeek & Haren',
        postalCode: '1120 / 1130',
        typicalIssue: 'Réseaux de maisons, regards enterrés et zones d’activités',
        dispatchTime: '20–25 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Pouvez-vous intervenir dans le piétonnier du centre de Bruxelles (1000) ?',
        answer:
          'Oui. Nos fourgons compacts accèdent aux voiries réglementées du Pentagone en urgence ou stationnent à proximité avec 60 mètres de flexible haute pression pour atteindre votre chambre de visite sans blocage.',
      },
      {
        question: 'Fournissez-vous un rapport pour les syndics et assurances à Bruxelles-Ville ?',
        answer:
          'Oui, chaque intervention en copropriété ou commerce à Bruxelles inclut une facture détaillée BCE (BE 0812.345.678) et, sur demande, la vidéo HD d’inspection caméra pour identifier si le défaut est privatif ou commun.',
      },
    ],
    priorityServiceSlugs: [
      'curage-egouts',
      'debouchage-sterput',
      'debouchage-wc',
      'inspection-camera',
    ],
    recommendedConseilSlugs: [
      'locataire-ou-proprietaire',
      'bruit-glouglou-canalisation-causes-solutions',
    ],
    galleryImage: {
      src: '/assets/aistudio/IMG_20261127_162331_8efbaf07.png',
      alt: 'Curage haute pression de chambre de visite dans le centre de Bruxelles-Ville (1000)',
      caption: 'Curage haute pression d’une chambre de visite raccordée au réseau bruxellois (1000).',
    },
  },

  ixelles: {
    slug: 'ixelles',
    deepLocalHeading:
      'Débouchage pour l’Horeca, les kots étudiants et les maisons de maître à Ixelles (1050)',
    deepLocalParagraphs: [
      'À Ixelles (1050), la densité d’habitations divisées en appartements — du quartier du Châtelain jusqu’à la chaussée d’Ixelles et la place Flagey — génère une sollicitation intense des colonnes d’évacuation communes. Un bouchon sur une descente de cuisine au 3e étage bloque fréquemment l’évier ou le sterput du rez-de-chaussée en quelques heures.',
      'Autour des étangs d’Ixelles, de la rue Bailli et de Matonge, la forte concentration de restaurants et brasseries exige un entretien rigoureux des bacs à graisse et siphons de cour afin d’éviter odeurs d’égout et refoulements dans les caves.',
      'Vers le Cimetière d’Ixelles, la Solbosch et Boondael (proximité ULB/VUB), nos interventions concernent massivement les WC suspendus, douches à l’italienne et sanibroyeurs de studios étudiants, résolus sans démontage ni casse de carrelage.',
    ],
    pipeProfile:
      'Le bâti ixellois (1050) associe maisons de maître bruxelloises transformées en copropriétés (colonnes verticales étroites de 50 à 90 mm pour cuisines et salles d’eau) et rez-de-chaussée Horeca dotés de bacs dégraisseurs.',
    seasonalTrigger:
      'À la rentrée universitaire (septembre-octobre) autour de l’ULB et lors des pics d’activité Horeca à Flagey et au Châtelain, les engorgements par graisses refroidies et lingettes augmentent nettement sur Ixelles.',
    accessAndPreventionNote:
      'Grâce à nos 3 équipes positionnées au cœur de Bruxelles-Sud, l’arrivée sur Ixelles (1050) s’effectue en 15 à 22 minutes via l’avenue Louise, le boulevard Général Jacques ou la chaussée de Wavre, y compris le soir et le dimanche sans frais cachés.',
    localCaseStudy: {
      district: 'Place Flagey & Châtelain (1050)',
      title: 'Débouchage d’une colonne de cuisine partagée à 4 étages près de Flagey',
      problem:
        'Eau stagnante dans trois éviers superposés et glouglous constants dans une maison de maître divisée en 4 lots près de la place Flagey.',
      solution:
        'Passage du flexible haute pression à buse rétro-propulsive par le regard de cave pour décaper 12 mètres de colonne verticale sans éclaboussure dans les appartements.',
      duration: '35 min sur place',
      priceRange: '95 € – 140 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Flagey & Étangs d’Ixelles',
        postalCode: '1050',
        typicalIssue: 'Colonnes partagées, caves en contrebas et Horeca',
        dispatchTime: '15–20 min',
      },
      {
        zoneName: 'Châtelain, Bailli & Louise',
        postalCode: '1050',
        typicalIssue: 'Bacs à graisse restaurants et maisons de maître multi-lots',
        dispatchTime: '15–20 min',
      },
      {
        zoneName: 'Cimetière d’Ixelles & Solbosch (ULB)',
        postalCode: '1050',
        typicalIssue: 'WC suspendus, sanibroyeurs et douches de studios',
        dispatchTime: '16–22 min',
      },
      {
        zoneName: 'Boondael & Matonge',
        postalCode: '1050',
        typicalIssue: 'Sterputs de cour intérieure et évacuations cuisine',
        dispatchTime: '16–22 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Locataire ou propriétaire à Ixelles : qui règle la facture du déboucheur ?',
        answer:
          'Un bouchon dans un siphon ou WC privatif est généralement à charge du locataire, tandis qu’un défaut sur la colonne commune, un entartrage ancien ou des racines relèvent du propriétaire ou du syndic. Notre facture précise l’origine constatée sur place.',
      },
      {
        question: 'Intervenez-vous de nuit pour les restaurants autour de Flagey et Bailli ?',
        answer:
          'Oui, nos équipes travaillent 24h/24 et 7j/7 pour pomper un bac à graisse ou libérer un sterput obstrué après fermeture, afin de ne jamais bloquer votre service du lendemain.',
      },
    ],
    priorityServiceSlugs: [
      'debouchage-sterput',
      'curage-egouts',
      'debouchage-wc',
      'debouchage-evier',
    ],
    recommendedConseilSlugs: [
      'locataire-ou-proprietaire',
      'deboucher-canalisation-naturellement-vs-acide',
    ],
    galleryImage: {
      src: '/assets/aistudio/IMG_20261127_162225_b57b7d31.png',
      alt: 'Pompage et nettoyage de bac à graisse Horeca à Ixelles (1050)',
      caption: 'Pompage de bac à graisse et curage haute pression pour commerce Horeca à Ixelles (1050).',
    },
  },

  schaerbeek: {
    slug: 'schaerbeek',
    deepLocalHeading:
      'Protection des caves, sterputs et conduites Art Nouveau à Schaerbeek (1030)',
    deepLocalParagraphs: [
      'Schaerbeek (1030) possède un patrimoine exceptionnel de maisons bruxelloises et Art Nouveau autour du Parc Josaphat, du square Armand Steurs, de Dailly et de la Cage aux Ours. Ces habitations disposent presque toutes de demi-sous-sols ou caves abritant le sterput principal (siphon de cour) et le raccordement vers l’égout Vivaqua.',
      'Avec les décennies, l’accumulation de calcaire et de dépôts savonneux réduit la section des tuyaux d’évacuation en grès ou en plomb/fonte, provoquant des bruits de glouglou caractéristiques lorsqu’une machine à laver vidange ou qu’on tire la chasse.',
      'Dans les quartiers Meiser, Diamant et Helmet, nos techniciens interviennent en 16 à 22 minutes avec hydrocureur 200 bars et caméra vidéo pour supprimer les bouchons durables et éviter l’inondation de votre sous-sol lors des gros orages.',
    ],
    pipeProfile:
      'Maisons unifamiliales et de rapport à Schaerbeek (1030) équipées de sterputs en cave/cour arrière et de longues conduites traversantes sous dalle vers la façade avant.',
    seasonalTrigger:
      'Lors des pluies d’orage soudaines sur les boulevards Lambermont et Reyers, un sterput partiellement obstrué provoque un refoulement immédiat dans les caves et buanderies de Schaerbeek.',
    accessAndPreventionNote:
      'Deux équipes sont dédiées au secteur nord-est de Bruxelles (axes Meiser, Reyers, Lambermont). Nous recommandons vivement la vérification du clapet anti-retour et le nettoyage du sterput avant les périodes pluvieuses.',
    localCaseStudy: {
      district: 'Parc Josaphat & Dailly (1030)',
      title: 'Nettoyage complet de sterput bouché et curage sous cave à Dailly',
      problem:
        'Eau sale remontant par la grille du sterput de buanderie et mauvaise odeur persistante dans le hall d’entrée d’un immeuble de 3 logements près de Dailly.',
      solution:
        'Aspiration des boues et gravillons au fond du sterput, curage haute pression sur 14 mètres jusqu’au regard de trottoir et test d’étanchéité de la garde d’eau.',
      duration: '40 min sur place',
      priceRange: '95 € – 145 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Parc Josaphat & Louis Bertrand',
        postalCode: '1030',
        typicalIssue: 'Maisons Art Nouveau, sterputs en sous-sol et tartre ancien',
        dispatchTime: '16–20 min',
      },
      {
        zoneName: 'Meiser, Diamant & Plasky',
        postalCode: '1030',
        typicalIssue: 'Colonnes d’immeubles et évacuations buanderie/cuisine',
        dispatchTime: '16–22 min',
      },
      {
        zoneName: 'Dailly & Cage aux Ours',
        postalCode: '1030',
        typicalIssue: 'Refoulements de caves et commerces de quartier',
        dispatchTime: '16–22 min',
      },
      {
        zoneName: 'Helmet & Hamoir',
        postalCode: '1030',
        typicalIssue: 'Conduites mitoyennes et recherches par caméra HD',
        dispatchTime: '18–24 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Pourquoi mon sterput à Schaerbeek sent mauvais ou refoule quand il pleut ?',
        answer:
          'Dans la majorité des maisons schaerbeekoises, le sterput recueille à la fois la cour/toiture et les eaux usées. Si la cloche siphoïde est déplacée ou encrassée de graisses et sédiments, l’odeur d’égout remonte et l’eau déborde dès la première averse.',
      },
      {
        question: 'Les produits chimiques du commerce suffisent-ils sur de vieux tuyaux en grès ?',
        answer:
          'Non : la soude ou l’acide abîment les joints anciens et cristallisent en bloc dur. L’hydrocurage à l’eau claire (jusqu’à 200 bars) nettoie toute la circonférence du tuyau sans corrosion.',
      },
    ],
    priorityServiceSlugs: [
      'debouchage-sterput',
      'curage-egouts',
      'debouchage-wc',
      'reparation-plomberie',
    ],
    recommendedConseilSlugs: [
      'bruit-glouglou-canalisation-causes-solutions',
      'locataire-ou-proprietaire',
    ],
    galleryImage: {
      src: '/assets/aistudio/IMG_20261127_162402_1f9960ee.png',
      alt: 'Débouchage haute pression d’un sterput extérieur à Schaerbeek (1030)',
      caption: 'Remise au propre et débouchage complet d’un sterput extérieur à Schaerbeek (1030).',
    },
  },

  uccle: {
    slug: 'uccle',
    deepLocalHeading:
      'Coupe-racines, inspection caméra et entretien de villas à Uccle (1180)',
    deepLocalParagraphs: [
      'Uccle (1180) se distingue par de nombreuses villas quatre façades et propriétés boisées autour du Fort Jaco, de l’Observatoire, du Vivier d’Oie et de Saint-Job. Contrairement aux maisons de rangée du centre, les conduites d’évacuation parcourent souvent 15 à 40 mètres sous allée pavée ou pelouse avant de rejoindre l’égout public.',
      'Dans ces secteurs très arborés en bordure du Bois de la Cambre et de la Forêt de Soignes, l’intrusion de racines par les joints d’anciens tuyaux en grès constitue la première cause d’engorgements récurrents, accompagnée d’odeurs ou de reflux au niveau du garage.',
      'Vers le Globe, Churchill et Calevoet, nous intervenons également pour les immeubles résidentiels, l’inspection caméra avant achat immobilier et la vidange de fosses septiques ou citernes encore présentes sur certaines parcelles.',
    ],
    pipeProfile:
      'Longs raccordements privatifs enterrés sous allées et jardins à Uccle (1180), avec présence fréquente de plusieurs chambres de visite intermédiaires et d’anciens tronçons en grès exposés aux racines.',
    seasonalTrigger:
      'Entre septembre et novembre puis au printemps (poussée racinaire), feuilles mortes dans les avaloirs de garage et radicelles dans les raccords créent la majorité des appels d’urgence à Uccle.',
    accessAndPreventionNote:
      'Nos équipes arrivent en 18 à 25 minutes à Uccle par la chaussée de Waterloo, l’avenue Brugmann ou le Ring. Nous privilégions la caméra localisatrice et le chemisage sans tranchée pour préserver vos terrasses, pavés et plantations.',
    localCaseStudy: {
      district: 'Fort Jaco & Observatoire (1180)',
      title: 'Sectionnement de racines et contrôle caméra HD sous allée à Fort Jaco',
      problem:
        'Refoulements répétés tous les 3 mois dans le garage et les toilettes du rez-de-chaussée d’une villa près du Fort Jaco malgré plusieurs passages au furet.',
      solution:
        'Inspection vidéo localisant un bouchon racinaire à 11 m de la façade, passage de tête coupe-racines hydraulique 200 bars et remise d’un enregistrement vidéo pour devis de chemisage ciblé.',
      duration: '55 min sur place',
      priceRange: '145 € – 210 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Fort Jaco, Prince d’Orange & Vivier d’Oie',
        postalCode: '1180',
        typicalIssue: 'Racines dans longs raccordements sous jardins et fosses',
        dispatchTime: '18–25 min',
      },
      {
        zoneName: 'Observatoire, Vert Chasseur & Churchill',
        postalCode: '1180',
        typicalIssue: 'Chambres de visite enterrées et inspection caméra pré-achat',
        dispatchTime: '18–24 min',
      },
      {
        zoneName: 'Saint-Job & Homborch',
        postalCode: '1180',
        typicalIssue: 'Avaloirs d’allée en pente et sterputs saturés de feuilles',
        dispatchTime: '18–25 min',
      },
      {
        zoneName: 'Globe, Messidor & Calevoet',
        postalCode: '1180',
        typicalIssue: 'Immeubles résidentiels, WC suspendus et clapets anti-retour',
        dispatchTime: '18–24 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Comment savoir si des racines bouchent ma canalisation à Uccle sans creuser ?',
        answer:
          'Nous introduisons une caméra endoscopique HD depuis la chambre de visite : elle filme l’intérieur du tuyau en direct et sa sonde indique la profondeur exacte et le point précis en surface sans ouvrir votre allée.',
      },
      {
        question: 'Réparez-vous une canalisation fissurée par les racines sans casser le jardin ?',
        answer:
          'Oui, grâce au chemisage structurel sans tranchée : après fraisage des racines, nous polymérisons une gaine en résine à l’intérieur du conduit existant, garantie 10 ans.',
      },
    ],
    priorityServiceSlugs: [
      'inspection-camera',
      'curage-egouts',
      'chemisage-reparation-egouts',
      'debouchage-sterput',
    ],
    recommendedConseilSlugs: [
      'bruit-glouglou-canalisation-causes-solutions',
      'deboucher-canalisation-naturellement-vs-acide',
    ],
    galleryImage: {
      src: '/assets/aistudio/IMG_20261127_162542_296be3a8.png',
      alt: 'Inspection caméra HD d’une canalisation sous jardin à Uccle (1180)',
      caption: 'Inspection vidéo haute définition pour détecter racines et fissures à Uccle (1180).',
    },
  },

  anderlecht: {
    slug: 'anderlecht',
    deepLocalHeading:
      'Interventions rapides sur immeubles, ateliers et maisons à Anderlecht (1070)',
    deepLocalParagraphs: [
      'Anderlecht (1070) couvre des profils très contrastés : des rues denses de Cureghem et Saint-Guidon aux grands ensembles de Veeweyde et Peterbos, jusqu’aux bâtiments artisanaux le long du Canal et aux maisons semi-rurales vers Neerpede.',
      'Avec 3 unités mobiles basées à proximité directe du Ring Ouest et de la chaussée de Mons, nous assurons l’un des temps d’arrivée les plus courts de Bruxelles (15 à 20 minutes) pour tout WC bloqué, colonne collective obstruée ou sterput qui déborde.',
      'Nous intervenons également pour les entreprises alimentaires et ateliers de la zone industrielle (dégraissage, curage haute pression de grands diamètres, pompage de puisards) ainsi que pour les vidanges de fosses septiques en bordure de Neerpede.',
    ],
    pipeProfile:
      'Réseaux mixtes à Anderlecht (1070) : colonnes collectives d’immeubles vers Veeweyde/Moortebeek, conduites commerciales grand diamètre le long du Canal et fosses individuelles vers Neerpede.',
    seasonalTrigger:
      'Les zones basses proches du Canal et de Cureghem subissent des mises en charge rapides lors des fortes pluies, rendant indispensable l’entretien régulier des avaloirs et clapets anti-retour.',
    accessAndPreventionNote:
      'Nos camions hydrocureurs accèdent en 15–20 minutes à tout Anderlecht (sorties Ring 13, 14, 15 et 16). Devis annoncé clairement par téléphone et facturation à 6 % de TVA pour les logements de plus de 10 ans.',
    localCaseStudy: {
      district: 'Saint-Guidon & Veeweyde (1070)',
      title: 'Curage d’une colonne commune d’immeuble à 6 étages près de Saint-Guidon',
      problem:
        'Refoulement d’eaux usées au 1er étage d’une copropriété de 12 appartements suite à un bouchon combinant graisses alimentaires et lingettes.',
      solution:
        'Hydrocurage progressif depuis la chambre de visite du sous-sol avec tête désintégrante 200 bars et remise d’un compte-rendu détaillé au syndic.',
      duration: '45 min sur place',
      priceRange: '120 € – 175 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Saint-Guidon, Veeweyde & La Roue',
        postalCode: '1070',
        typicalIssue: 'Maisons mitoyennes, WC bloqués et sterputs de cour',
        dispatchTime: '15–18 min',
      },
      {
        zoneName: 'Cureghem & Quartier Canal',
        postalCode: '1070',
        typicalIssue: 'Bacs à graisse, entrepôts et collecteurs grand diamètre',
        dispatchTime: '15–20 min',
      },
      {
        zoneName: 'Moortebeek & Westland',
        postalCode: '1070',
        typicalIssue: 'Colonnes d’immeubles à appartements et éviers partagés',
        dispatchTime: '16–20 min',
      },
      {
        zoneName: 'Neerpede & CERIA',
        postalCode: '1070',
        typicalIssue: 'Fosses septiques périphériques et longs raccords jardin',
        dispatchTime: '16–20 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Quel est le tarif moyen pour déboucher un WC ou évier à Anderlecht (1070) ?',
        answer:
          'Le tarif de départ est de 75 € HTVA pour un débouchage sanitaire standard (WC, évier, douche) sans frais de déplacement cachés sur Anderlecht. Le montant exact est validé par téléphone avant notre arrivée.',
      },
      {
        question: 'Intervenez-vous pour les syndics et zones industrielles le long du Canal ?',
        answer:
          'Oui, nos véhicules combinés traitent aussi bien les colonnes d’immeubles résidentiels que les séparateurs à graisses et canalisations industrielles autour de Cureghem et du boulevard Industriel.',
      },
    ],
    priorityServiceSlugs: [
      'debouchage-canalisation',
      'curage-egouts',
      'debouchage-wc',
      'debouchage-sterput',
    ],
    recommendedConseilSlugs: [
      'locataire-ou-proprietaire',
      'bruit-glouglou-canalisation-causes-solutions',
    ],
    galleryImage: {
      src: '/assets/aistudio/IMG_20261127_162300_7980833c.png',
      alt: 'Intervention haute pression de débouchage à Anderlecht (1070)',
      caption: 'Débouchage hydrodynamique et contrôle technique des regards à Anderlecht (1070).',
    },
  },

  liege: {
    slug: 'liege',
    deepLocalHeading:
      'Débouchage en Meuse, coteaux de Cointe et secteur Horeca du Carré à Liège (4000)',
    deepLocalParagraphs: [
      'À Liège (4000, 4020, 4030, 4031, 4032), la topographie crée deux réalités bien distinctes : des immeubles et commerces en cuvette fluviale (Outremeuse, Guillemins, Le Carré, Saint-Léonard) et des habitations en forte pente sur les coteaux (Cointe, Sainte-Walburge, Burenville).',
      'Dans les rues animées du Carré et du centre, la densité de restaurants, bars et kots étudiants sollicite fortement les bacs à graisse, sterputs et colonnes communes. Sur les hauteurs, les écoulements rapides transportent souvent du calcaire et laissent des dépôts solides dès que la pente s’aplatit au pied de la rue.',
      'En coordination avec les normes du réseau AIDE & CILE, nos 3 équipes liégeoises interviennent en 30 à 45 minutes sur toute la Cité Ardente — d’Angleur et Grivegnée à Chênée, Bressoux et Wandre — avec hydrocureur 200 bars et caméra HD.',
    ],
    pipeProfile:
      'Immeubles urbains d’Outremeuse et des Guillemins à colonnes partagées, combinés aux raccordements anciens en forte déclivité sur les coteaux de Cointe et Saint-Léonard (réseau AIDE & CILE).',
    seasonalTrigger:
      'Après les fortes pluies sur les coteaux liégeois, les avaloirs et chambres de visite en bas de pente (Outremeuse, Bressoux, Grivegnée) accumulent graviers, feuilles et boues qu’il faut curer rapidement.',
    accessAndPreventionNote:
      'Nos unités mobiles couvrent toute l’agglomération liégeoise via les quais de Meuse, l’E25 et l’E40. TVA à 6 % appliquée pour les habitations privées de plus de 10 ans et rapport caméra disponible pour syndics ou assurances.',
    localCaseStudy: {
      district: 'Outremeuse & Guillemins (4000 / 4020)',
      title: 'Hydrocurage de collecteur et de sterput engorgé en pied d’immeuble à Outremeuse',
      problem:
        'Remontée d’eaux usées dans un couloir de cave et odeur d’égout persistante dans un immeuble de 5 kots près du boulevard de la Constitution.',
      solution:
        'Ouverture de la chambre de visite de façade, curage haute pression à 190 bars sur 18 mètres jusqu’au raccordement public et vérification vidéo sans aucune casse.',
      duration: '45 min sur place',
      priceRange: '115 € – 165 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Centre, Le Carré & Guillemins',
        postalCode: '4000',
        typicalIssue: 'Bacs à graisse Horeca, WC de kots et colonnes collectives',
        dispatchTime: '30–40 min',
      },
      {
        zoneName: 'Outremeuse, Bressoux & Saint-Léonard',
        postalCode: '4000 / 4020',
        typicalIssue: 'Sterputs en cuvette, caves basses et vieux collecteurs',
        dispatchTime: '30–42 min',
      },
      {
        zoneName: 'Cointe, Sainte-Walburge & Sclessin',
        postalCode: '4000',
        typicalIssue: 'Réseaux en forte pente, calcaire et contrôles caméra',
        dispatchTime: '35–45 min',
      },
      {
        zoneName: 'Angleur, Grivegnée & Chênée',
        postalCode: '4030 / 4031 / 4032',
        typicalIssue: 'Maisons familiales, clapets anti-retour et racines',
        dispatchTime: '35–45 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Intervenez-vous dans tout le Grand Liège (4000 à 4032) sans supplément caché ?',
        answer:
          'Oui, nos équipes desservent Liège Centre, Outremeuse, Grivegnée, Angleur, Chênée, Bressoux et Wandre avec un tarif annoncé par téléphone dès la prise de contact (à partir de 75 € HTVA).',
      },
      {
        question: 'Prenez-vous en charge les kots étudiants et résidences près des Guillemins et du Sart-Tilman ?',
        answer:
          'Oui, nous dépannons rapidement les propriétaires, agences immobilières et étudiants sur WC, douches et colonnes partagées avec facture claire indiquant si l’origine est locative ou structurelle.',
      },
    ],
    priorityServiceSlugs: [
      'curage-egouts',
      'debouchage-sterput',
      'debouchage-wc',
      'inspection-camera',
    ],
    recommendedConseilSlugs: [
      'locataire-ou-proprietaire',
      'bruit-glouglou-canalisation-causes-solutions',
    ],
    galleryImage: {
      src: '/assets/aistudio/Sewer_and_Grease_Trap_Maintenance-3__1__3f6020af.png',
      alt: 'Débouchage de sterput, chambre de visite et bac à graisse à Liège (4000)',
      caption: 'Curage de chambre de visite, sterput et bac à graisse dans l’agglomération liégeoise.',
    },
  },

  charleroi: {
    slug: 'charleroi',
    deepLocalHeading:
      'Hydrocurage haute pression et inspection caméra à Charleroi (6000–6060)',
    deepLocalParagraphs: [
      'Sur le vaste territoire de Charleroi — de Ville-Haute et Ville-Basse jusqu’à Marcinelle, Gilly, Jumet, Gosselies, Marchienne-au-Pont et Couillet — la majorité des maisons mitoyennes en brique reposent sur des raccordements anciens parfois partagés entre deux façades.',
      'Dans le bassin carolorégien, les anciens mouvements de terrain ou affaissements miniers peuvent créer de légères contre-pentes ou des joints déboîtés sur les conduites en grès : l’eau ralentit, le calcaire et les graisses s’accumulent, et le bouchon revient tant que la cause n’est pas localisée.',
      'Nos 3 équipes mobiles en Hainaut disposent d’hydrocureurs 200 bars capables de détartrer intégralement les conduites entartrées et de caméras endoscopiques pour documenter toute cassure ou contre-pente à destination de votre assurance ou pour une réparation ciblée sans tranchée.',
    ],
    pipeProfile:
      'Maisons de rangée traditionnelles de Ville-Haute/Marcinelle/Gilly à conduits en grès anciens (parfois soumis à contre-pentes), complétés par des zones commerciales vers Gosselies.',
    seasonalTrigger:
      'Les épisodes pluvieux chargés et le refroidissement hivernal figent rapidement les graisses dans les conduites à faible pente entre Ville-Basse, Marchienne-au-Pont et Marcinelle.',
    accessAndPreventionNote:
      'Accès rapide sur l’ensemble des 15 sections de Charleroi via le R3, le R9 et la N5. Devis confirmé avant départ, garantie 5 ans et TVA 6 % applicable aux habitations de plus de 10 ans.',
    localCaseStudy: {
      district: 'Marcinelle & Ville-Haute (6000 / 6001)',
      title: 'Détartrage 200 bars et repérage caméra d’un raccordement mitoyen à Marcinelle',
      problem:
        'Évacuations bloquées dans deux maisons mitoyennes à Marcinelle avec remontée dans la cour arrière dès l’utilisation de la douche.',
      solution:
        'Hydrocurage haute pression sur 22 mètres pour désagréger un bouchon de tartre et graisse solidifiée, suivi d’un contrôle caméra confirmant l’intégrité de la pente.',
      duration: '50 min sur place',
      priceRange: '120 € – 175 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Ville-Haute, Ville-Basse & Dampremy',
        postalCode: '6000 / 6020',
        typicalIssue: 'Immeubles urbains, commerces et conduites entartrées',
        dispatchTime: '30–40 min',
      },
      {
        zoneName: 'Marcinelle & Mont-sur-Marchienne',
        postalCode: '6001 / 6032',
        typicalIssue: 'Maisons familiales, racines et chambres de visite enterrées',
        dispatchTime: '30–42 min',
      },
      {
        zoneName: 'Gilly, Montignies & Couillet',
        postalCode: '6060 / 6061',
        typicalIssue: 'Raccordements anciens en grès et contre-pentes',
        dispatchTime: '32–45 min',
      },
      {
        zoneName: 'Jumet, Gosselies & Marchienne-au-Pont',
        postalCode: '6030 / 6040 / 6041',
        typicalIssue: 'Zones d’activité, fosses septiques et sterputs saturés',
        dispatchTime: '32–45 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Pouvez-vous vérifier s’il y a un affaissement de canalisation sous ma maison à Charleroi ?',
        answer:
          'Oui. Après débouchage haute pression, notre caméra HD détecte immédiatement toute contre-pente, fissure ou joint déboîté et localise l’endroit exact depuis la surface.',
      },
      {
        question: 'Couvrez-vous Gosselies, Gilly, Jumet et Marcinelle au même tarif de base ?',
        answer:
          'Oui, toutes les entités de Charleroi (6000 à 6061) bénéficient de la même transparence tarifaire dès 75 € HTVA, avec confirmation ferme avant le départ du technicien.',
      },
    ],
    priorityServiceSlugs: [
      'curage-egouts',
      'inspection-camera',
      'debouchage-canalisation',
      'chemisage-reparation-egouts',
    ],
    recommendedConseilSlugs: [
      'bruit-glouglou-canalisation-causes-solutions',
      'locataire-ou-proprietaire',
    ],
    galleryImage: {
      src: '/images/curage-haute-pression.jpg',
      alt: 'Hydrocurage haute pression d’égout et canalisation à Charleroi (6000)',
      caption: 'Hydrocurage haute pression jusqu’à 200 bars dans l’agglomération de Charleroi.',
    },
  },

  namur: {
    slug: 'namur',
    deepLocalHeading:
      'Débouchage dans la Corbeille, à Jambes et vidange de fosses à Wépion (5000–5100)',
    deepLocalParagraphs: [
      'À Namur, les besoins varient fortement d’un quartier à l’autre : dans la Corbeille et à Salzinnes (5000), les immeubles anciens, commerces et logements étudiants nécessitent des débouchages rapides sur colonnes, WC et sterputs en voirie urbaine.',
      'À Jambes, Bouge et Saint-Servais (5002–5100), les copropriétés modernes côtoient des maisons familiales où le calcaire mosan et les graisses encrassent progressivement les siphons et chambres de visite.',
      'Plus au sud et sur les hauteurs — vers Wépion, Malonne, Dave et Naninne — de nombreuses propriétés individuelles dépendent encore d’une fosse septique ou d’un système d’épuration autonome supervisé avec INASEP : nos camions hydrocureurs combinés assurent à la fois la vidange agréée (1 à 10 m³) et le curage complet des drains.',
    ],
    pipeProfile:
      'Réseau urbain mixte dans la Corbeille et à Jambes (colonnes collectives et grès ancien calcaire) et forte proportion d’assainissement individuel (fosses septiques et dégraisseurs) sur Wépion, Malonne et Naninne.',
    seasonalTrigger:
      'Les crues ou montées de nappe en bord de Meuse et de Sambre sollicitent fortement les clapets anti-retour à Jambes et Salzinnes, tandis que l’automne favorise les bouchons racinaires sur les coteaux boisés de Wépion.',
    accessAndPreventionNote:
      'Nos 3 équipes du secteur namurois rejoignent la Corbeille, Jambes, Bouge ou Wépion en 30 à 45 minutes via l’E411 et la N4. Attestation de vidange agréée remise sur place et TVA 6 % pour bâtiments privés > 10 ans.',
    localCaseStudy: {
      district: 'Jambes & Wépion (5100)',
      title: 'Vidange de fosse septique et curage haute pression des drains à Wépion',
      problem:
        'Odeurs persistantes dans le jardin et évacuation ralentie de tous les sanitaires dans une villa mosane à Wépion après 5 ans sans pompage.',
      solution:
        'Pompage intégral de la fosse (4 m³), nettoyage du préfiltre encrassé et hydrocurage 180 bars de la conduite reliant l’habitation à la fosse.',
      duration: '55 min sur place',
      priceRange: '175 € – 230 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'La Corbeille & Salzinnes',
        postalCode: '5000',
        typicalIssue: 'Immeubles historiques, Horeca et kots étudiants',
        dispatchTime: '30–40 min',
      },
      {
        zoneName: 'Jambes & Erpent',
        postalCode: '5100',
        typicalIssue: 'Copropriétés, clapets anti-retour et curage de colonnes',
        dispatchTime: '30–42 min',
      },
      {
        zoneName: 'Saint-Servais, Bouge & Belgrade',
        postalCode: '5001 / 5002 / 5004',
        typicalIssue: 'Maisons familiales, entartrage calcaire et sterputs',
        dispatchTime: '32–44 min',
      },
      {
        zoneName: 'Wépion, Malonne & Dave',
        postalCode: '5020 / 5100',
        typicalIssue: 'Vidange de fosses septiques agréée et coupe-racines',
        dispatchTime: '35–45 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Fournissez-vous une attestation officielle après vidange de fosse septique à Namur ?',
        answer:
          'Oui. Les boues sont évacuées vers un centre de traitement agréé et nous vous remettons une attestation conforme, souvent exigée en Région wallonne lors d’un contrôle ou d’une vente immobilière.',
      },
      {
        question: 'Intervenez-vous rapidement dans le centre piéton de Namur (Corbeille) ?',
        answer:
          'Oui, nos véhicules adaptés accèdent au centre de Namur et utilisent jusqu’à 60 mètres de flexible haute pression depuis la voirie autorisée.',
      },
    ],
    priorityServiceSlugs: [
      'vidange-fosse-septique',
      'curage-egouts',
      'debouchage-wc',
      'inspection-camera',
    ],
    recommendedConseilSlugs: [
      'comment-savoir-si-fosse-septique-est-pleine',
      'locataire-ou-proprietaire',
    ],
    galleryImage: {
      src: '/images/vidange-fosse-septique.jpg',
      alt: 'Camion hydrocureur pour vidange de fosse septique et curage à Namur (5000)',
      caption: 'Camion hydrocureur Debouchage Turbo en intervention dans le secteur de Namur (5000–5100).',
    },
  },

  mons: {
    slug: 'mons',
    deepLocalHeading:
      'Débouchage intra-muros, détection par caméra et curage à Mons (7000–7033)',
    deepLocalParagraphs: [
      'Dans l’intra-muros de Mons (7000) — autour de la Grand-Place, de la rue d’Havré et du quartier universitaire — les bâtiments historiques et kots étudiants reposent souvent sur des caves profondes et d’anciennes conduites en grès où le tartre et les petits objets provoquent des blocages soudains.',
      'Dans les entités périphériques comme Jemappes, Ghlin, Nimy, Cuesmes et Havré (7011 à 7033), les maisons familiales en brique partagent fréquemment des sterputs extérieurs et des raccordements sensibles aux affaissements ou à l’intrusion racinaire.',
      'Nos 2 équipes du Hainaut-Centre interviennent en 35 à 45 minutes sur Mons avec caméra HD à sonde localisatrice et hydrocurage 200 bars pour résoudre durablement les engorgements sans creuser inutilement.',
    ],
    pipeProfile:
      'Conduites historiques en grès dans l’intra-muros montois (7000) et réseaux familiaux mixtes vers Jemappes, Cuesmes et Nimy raccordés au bassin d’assainissement IDEA.',
    seasonalTrigger:
      'À la rentrée universitaire (UMONS / UCLouvain FUCaM) et lors des épisodes pluvieux automnaux sur la vallée de la Haine, les bouchons de WC, douches et avaloirs de cour se multiplient à Mons.',
    accessAndPreventionNote:
      'Intervention fluide via le R5 et l’E19 sur toutes les entités montoises (Mons, Jemappes, Ghlin, Nimy, Cuesmes, Havré). Tarifs confirmés avant départ dès 75 € HTVA et garantie écrite de 5 ans.',
    localCaseStudy: {
      district: 'Centre historique & Nimy (7000 / 7020)',
      title: 'Localisation par caméra et hydrocurage d’un égout bouché rue de Nimy',
      problem:
        'Eau stagnante dans les toilettes et glouglous généralisés dans une maison rénovée de 3 logements près du centre de Mons.',
      solution:
        'Hydrocurage progressif depuis la cour arrière jusqu’à l’égout public, puis passage caméra HD confirmant la disparition complète d’un amas calcaire.',
      duration: '45 min sur place',
      priceRange: '110 € – 160 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Intra-muros, Grand-Place & Gare',
        postalCode: '7000',
        typicalIssue: 'Kots étudiants, caves anciennes et conduites en grès',
        dispatchTime: '35–42 min',
      },
      {
        zoneName: 'Jemappes & Flénu',
        postalCode: '7012',
        typicalIssue: 'Maisons mitoyennes, sterputs et contre-pentes locales',
        dispatchTime: '35–44 min',
      },
      {
        zoneName: 'Nimy, Maisières & Ghlin',
        postalCode: '7011 / 7020',
        typicalIssue: 'Villas résidentielles, racines et zones d’activité',
        dispatchTime: '35–45 min',
      },
      {
        zoneName: 'Cuesmes, Hyon & Havré',
        postalCode: '7021 / 7033',
        typicalIssue: 'Fosses septiques périphériques et curage préventif',
        dispatchTime: '38–45 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Réalisez-vous une inspection caméra avant achat immobilier à Mons ?',
        answer:
          'Oui, nous inspectons les égouts privatifs avant signature de compromis ou acte à Mons et vous remettons un rapport vidéo complet utile pour votre notaire ou négociation.',
      },
      {
        question: 'Intervenez-vous aussi le dimanche à Jemappes, Nimy et Cuesmes ?',
        answer:
          'Oui, notre service d’urgence fonctionne 24h/24 et 7j/7, dimanches et jours fériés compris, sur toute la commune de Mons.',
      },
    ],
    priorityServiceSlugs: [
      'inspection-camera',
      'curage-egouts',
      'debouchage-wc',
      'debouchage-sterput',
    ],
    recommendedConseilSlugs: [
      'locataire-ou-proprietaire',
      'bruit-glouglou-canalisation-causes-solutions',
    ],
    galleryImage: {
      src: '/images/inspection-camera.jpg',
      alt: 'Inspection caméra HD et recherche d’anomalie de canalisation à Mons (7000)',
      caption: 'Diagnostic endoscopique HD d’un raccordement privatif dans la région de Mons (7000).',
    },
  },

  waterloo: {
    slug: 'waterloo',
    deepLocalHeading:
      'Débouchage de villas, coupe-racines et entretien de fosses à Waterloo (1410)',
    deepLocalParagraphs: [
      'À Waterloo (1410) — de Joli-Bois et du Chenois jusqu’à Mont-Saint-Jean et au Faubourg — la grande majorité des habitations sont des villas quatre façades entourées de jardins arborés. Leurs évacuations privatives comptent souvent plusieurs coudes et regards de visite enterrés sous pelouse ou pavés.',
      'Le long de la chaussée de Bruxelles et dans les rues commerçantes du centre, les restaurants et commerces nécessitent aussi des interventions rapides et discrètes sur bacs à graisse, sterputs et sanitaires.',
      'Nos 2 équipes du Brabant wallon interviennent en 25 à 35 minutes sur tout Waterloo avec matériel non invasif : buse coupe-racines haute pression, caméra avec sonde localisatrice et vidange de fosses septiques ou citernes d’eau de pluie.',
    ],
    pipeProfile:
      'Longs raccordements privatifs sous jardins arborés dans les quartiers résidentiels de Waterloo (1410), associés à des fosses septiques ou dégraisseurs et des commerces en centre-ville.',
    seasonalTrigger:
      'En automne (chute des feuilles dans les avaloirs de garage) et au printemps (poussée des racines vers les joints d’égout), les obstructions extérieures augmentent fortement à Waterloo.',
    accessAndPreventionNote:
      'Nos unités accèdent directement par le Ring Est (R0) et la N5 en 25–35 minutes. Chaque devis est annoncé avant départ avec possibilité de chemisage sans tranchée si une conduite sous allée est fissurée.',
    localCaseStudy: {
      district: 'Chenois & Joli-Bois (1410)',
      title: 'Débouchage sans casse et contrôle vidéo avant vente immobilière au Chenois',
      problem:
        'Ralentissement général des écoulements détecté lors d’un contrôle avant vente dans une villa 4 façades du Chenois avec odeur près du regard central.',
      solution:
        'Fraisage hydraulique de radicelles à 14 m, nettoyage complet du dégraisseur et remise du rapport vidéo HD le jour même pour le dossier notarial.',
      duration: '50 min sur place',
      priceRange: '135 € – 195 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Centre & Chaussée de Bruxelles',
        postalCode: '1410',
        typicalIssue: 'Commerces Horeca, bacs à graisse et sanitaires urgents',
        dispatchTime: '25–30 min',
      },
      {
        zoneName: 'Joli-Bois & Bella Vita',
        postalCode: '1410',
        typicalIssue: 'Résidences modernes, WC suspendus et sterputs',
        dispatchTime: '25–32 min',
      },
      {
        zoneName: 'Chenois & Faubourg',
        postalCode: '1410',
        typicalIssue: 'Racines dans conduites sous allées et inspections caméra',
        dispatchTime: '25–35 min',
      },
      {
        zoneName: 'Mont-Saint-Jean & Champs',
        postalCode: '1410',
        typicalIssue: 'Vidange de fosses septiques et citernes sur grandes parcelles',
        dispatchTime: '28–35 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Proposez-vous des rapports vidéo pour les ventes immobilières à Waterloo (1410) ?',
        answer:
          'Oui, notre inspection caméra HD fournit un enregistrement vidéo clair et localisé pour rassurer acheteur et notaire sur l’état des raccordements à l’égout ou de la fosse.',
      },
      {
        question: 'Comment protégez-vous les allées en pavés ou pelouses lors d’un débouchage ?',
        answer:
          'Nous travaillons exclusivement par les chambres de visite existantes ou les sanitaires grâce à l’hydrocurage et au chemisage sans tranchée, sans jamais creuser vos extérieurs.',
      },
    ],
    priorityServiceSlugs: [
      'inspection-camera',
      'curage-egouts',
      'vidange-fosse-septique',
      'debouchage-sterput',
    ],
    recommendedConseilSlugs: [
      'comment-savoir-si-fosse-septique-est-pleine',
      'bruit-glouglou-canalisation-causes-solutions',
    ],
    galleryImage: {
      src: '/images/debouchage-wc.jpg',
      alt: 'Dépannage sanitaire et débouchage d’urgence à Waterloo (1410)',
      caption: 'Intervention rapide sur sanitaires et raccordements privatifs à Waterloo (1410).',
    },
  },

  wavre: {
    slug: 'wavre',
    deepLocalHeading:
      'Débouchage d’urgence et protection contre les crues de la Dyle à Wavre (1300)',
    deepLocalParagraphs: [
      'Chef-lieu du Brabant wallon, Wavre (1300, 1301) réunit un centre-ville commerçant dense au fond de la vallée de la Dyle, des quartiers résidentiels étendus à Limal et Bierges ainsi que l’important Zoning Nord.',
      'Dans les secteurs proches de la Dyle (Bas-Wavre, centre), les épisodes pluvieux intenses sollicitent durement les collecteurs et sterputs : sans clapet anti-retour entretenu ni curage des regards, les sous-sols et parkings sont exposés aux remontées d’égout.',
      'Grâce à la proximité de l’E411 et de la N4, nos 2 équipes mobiles atteignent Wavre, Bierges et Limal en 25 à 35 minutes pour un débouchage 200 bars, une pose de clapet ou le pompage de séparateurs professionnels.',
    ],
    pipeProfile:
      'Réseaux de fond de vallée sensibles aux mises en charge à Wavre Centre et Bas-Wavre (1300), complétés par des conduites résidentielles à Bierges/Limal et réseaux professionnels au Zoning Nord.',
    seasonalTrigger:
      'Les orages et crues saisonnières de la vallée de la Dyle provoquent régulièrement des engorgements de sterputs, avaloirs et caves dans le centre de Wavre et à Bas-Wavre.',
    accessAndPreventionNote:
      'Nos camions combinés interviennent en 25–35 minutes via l’E411 (sorties 5, 6 et 7). Nous assurons également l’installation de clapets anti-retour certifiés pour sécuriser durablement vos sous-sols.',
    localCaseStudy: {
      district: 'Bas-Wavre & Centre (1300)',
      title: 'Curage d’avaloirs et sécurisation anti-retour après orage à Bas-Wavre',
      problem:
        'Débordement d’eau pluviale et d’égout dans un garage en pente près de Bas-Wavre après un orage estival ayant charrié sable et débris.',
      solution:
        'Pompage du puisard et de la chambre de visite, curage complet de la sortie voirie à 200 bars et vérification du battant du clapet anti-retour.',
      duration: '45 min sur place',
      priceRange: '115 € – 170 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Wavre Centre & Bas-Wavre',
        postalCode: '1300',
        typicalIssue: 'Caves en vallée de Dyle, clapets anti-retour et Horeca',
        dispatchTime: '25–32 min',
      },
      {
        zoneName: 'Limal',
        postalCode: '1300',
        typicalIssue: 'Maisons familiales, racines et sterputs de jardin',
        dispatchTime: '25–35 min',
      },
      {
        zoneName: 'Bierges',
        postalCode: '1301',
        typicalIssue: 'Villas résidentielles, fosses et inspections caméra',
        dispatchTime: '25–34 min',
      },
      {
        zoneName: 'Zoning Nord & Parc d’activités',
        postalCode: '1300',
        typicalIssue: 'Bacs à graisse, séparateurs et collecteurs pros',
        dispatchTime: '25–32 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Installez-vous des clapets anti-retour contre les refoulements à Wavre ?',
        answer:
          'Oui. Après curage haute pression, nous posons et entretenons des clapets anti-retour adaptés aux diamètres 110 à 160 mm pour protéger les caves de Wavre et Bas-Wavre.',
      },
      {
        question: 'Intervenez-vous pour les entreprises du Zoning Nord à Wavre ?',
        answer:
          'Oui, nous effectuons le curage haute pression des réseaux professionnels, le nettoyage des séparateurs et les dépannages sanitaires urgents 7j/7.',
      },
    ],
    priorityServiceSlugs: [
      'curage-egouts',
      'debouchage-sterput',
      'reparation-plomberie',
      'inspection-camera',
    ],
    recommendedConseilSlugs: [
      'bruit-glouglou-canalisation-causes-solutions',
      'locataire-ou-proprietaire',
    ],
    galleryImage: {
      src: '/assets/aistudio/IMG_20261127_162456_6442753f.png',
      alt: 'Écopage et nettoyage de chambre de visite et bac à graisse à Wavre (1300)',
      caption: 'Contrôle technique, écopage et curage haute pression à Wavre (1300).',
    },
  },

  'ottignies-louvain-la-neuve': {
    slug: 'ottignies-louvain-la-neuve',
    deepLocalHeading:
      'Kots étudiants sur dalle à Louvain-la-Neuve et villas à Ottignies / Limelette (1340–1348)',
    deepLocalParagraphs: [
      'Ottignies-Louvain-la-Neuve combine deux environnements techniques opposés : à Louvain-la-Neuve (1348), le cœur universitaire repose sur une immense dalle piétonne avec parkings et galeries techniques en sous-sol où se situent les collecteurs des kots et commerces.',
      'Dans ces résidences étudiantes et immeubles autour de la Grand-Place, de la Place des Sciences ou de l’Hocaille, l’utilisation intensive des sanitaires partagés engendre régulièrement des bouchons de WC, douches et colonnes de cuisine.',
      'À Ottignies Centre (1340), Limelette (1342) et Céroux-Mousty (1341), les maisons familiales et propriétés boisées de la vallée de la Dyle demandent quant à elles du curage de raccordements extérieurs, de la détection de racines par caméra et de la vidange de fosses.',
    ],
    pipeProfile:
      'Collecteurs suspendus en parkings souterrains sous la dalle piétonne de Louvain-la-Neuve (1348) et raccordements résidentiels boisés sur Ottignies, Limelette et Céroux-Mousty.',
    seasonalTrigger:
      'De septembre à juin (année académique UCLouvain), la surcharge des kots et restaurants de Louvain-la-Neuve provoque des pics d’urgences sur WC, éviers et colonnes collectives.',
    accessAndPreventionNote:
      'Nos techniciens maîtrisent les accès aux niveaux sous-dalle de Louvain-la-Neuve (gabarit hauteur limitée) comme aux ruelles de Céroux-Mousty et Limelette, avec arrivée en 25 à 35 minutes via la N4 et l’E411.',
    localCaseStudy: {
      district: 'Louvain-la-Neuve (1348)',
      title: 'Débouchage d’une évacuation de cuisine communautaire étudiante sous dalle à LLN',
      problem:
        'Évier de cuisine commune et douche bouchés dans un immeuble de 8 kots au quartier de l’Hocaille avec remontée dans le bac de douche.',
      solution:
        'Intervention avec fourgon compact compatible parking souterrain, débouchage au furet électrique puis rinçage haute pression jusqu’au collecteur suspendu.',
      duration: '35 min sur place',
      priceRange: '85 € – 130 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Louvain-la-Neuve Centre & Hocaille',
        postalCode: '1348',
        typicalIssue: 'Kots étudiants, accès sous dalle et colonnes collectives',
        dispatchTime: '25–32 min',
      },
      {
        zoneName: 'Ottignies Centre & Stimont',
        postalCode: '1340',
        typicalIssue: 'Maisons mitoyennes, WC bloqués et sterputs en vallée',
        dispatchTime: '25–34 min',
      },
      {
        zoneName: 'Limelette',
        postalCode: '1342',
        typicalIssue: 'Quartiers arborés, racines et inspections vidéo',
        dispatchTime: '26–35 min',
      },
      {
        zoneName: 'Céroux-Mousty',
        postalCode: '1341',
        typicalIssue: 'Habitations rurales, fosses septiques et drains',
        dispatchTime: '28–35 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Vos véhicules passent-ils dans les parkings sous dalle à Louvain-la-Neuve (1348) ?',
        answer:
          'Oui, nous disposons d’unités compactes et de furets/hydrocureurs portatifs permettant d’intervenir dans tous les quartiers piétonniers et sous-sols de Louvain-la-Neuve.',
      },
      {
        question: 'Travaillez-vous avec les agences de gestion locative étudiante à LLN ?',
        answer:
          'Oui, nous établissons une facture claire mentionnant la nature du bouchon (objet, lingette, graisse ou défaut de conduite) pour faciliter la répartition entre locataire et propriétaire.',
      },
    ],
    priorityServiceSlugs: [
      'debouchage-wc',
      'debouchage-evier',
      'curage-egouts',
      'vidange-fosse-septique',
    ],
    recommendedConseilSlugs: [
      'locataire-ou-proprietaire',
      'deboucher-canalisation-naturellement-vs-acide',
    ],
    galleryImage: {
      src: '/images/canalisation-interieur.jpg',
      alt: 'Débouchage de canalisation intérieure et colonne à Ottignies-Louvain-la-Neuve (1348)',
      caption: 'Intervention propre sur canalisation intérieure et colonne collective à Louvain-la-Neuve.',
    },
  },

  // ===================== HAUTES-VOLUMES ENTITÉS FUSIONNÉES =====================
  laeken: {
    slug: 'laeken',
    parentCitySlug: 'bruxelles',
    deepLocalHeading:
      'Débouchage à Laeken (1020) : Bockstael, Heysel, Mutsaard et bord du Canal',
    deepLocalParagraphs: [
      'Ancienne commune rattachée à Bruxelles-Ville sous le code postal 1020, Laeken rassemble une population aussi importante qu’une ville moyenne : des maisons bel-étage et commerces autour du boulevard Émile Bockstael et de la rue Marie-Christine jusqu’aux résidences de l’Atomium, du Heysel et de Mutsaard.',
      'Dans les maisons mitoyennes anciennes de Bockstael et du quartier Notre-Dame, les évacuations traversent de longues caves avec un sterput de cour arrière particulièrement exposé aux bouchons de graisses et de calcaire, provoquant odeurs d’égout et glouglous dès qu’on utilise la machine à laver.',
      'Sur le plateau du Heysel, Pagodes et Gros Tilleul, nos unités mobiles arrivent en 15 à 22 minutes via le Ring (sortie 7A) ou l’avenue Houba de Strooper pour le curage haute pression 200 bars, la recherche caméra et le dégorgement urgent 24h/24.',
    ],
    pipeProfile:
      'À Laeken (1020), maisons bel-étage du début XXe siècle à longs collecteurs sous cave vers Bockstael, combinées aux immeubles collectifs du Heysel/Pagodes et réseaux industriels proches du quai des Usines.',
    seasonalTrigger:
      'Lors des orages d’été sur les bassins bas de Laeken et le long du Canal, les sterputs (sterfputs) et avaloirs de garage mal curés refoulent rapidement dans les buanderies en sous-sol.',
    accessAndPreventionNote:
      'Accès direct depuis le R0, l’A12 et le boulevard de Smet de Naeyer en 15–22 min. Pour les maisons bel-étage de Laeken, un curage préventif du sterput de cour tous les 2 ans évite 80 % des sinistres de cave.',
    localCaseStudy: {
      district: 'Bockstael & Houba de Strooper (1020)',
      title: 'Débouchage d’un sterput en sous-sol et de colonne cuisine à Bockstael',
      problem:
        'Eau sale remontant par la grille du sterput de buanderie et odeur tenace dans le couloir d’une maison bel-étage près de la place Émile Bockstael.',
      solution:
        'Aspiration complète du siphon de cour, hydrocurage 190 bars sur 16 m vers la façade et inspection vidéo validant l’absence de fissure.',
      duration: '40 min sur place',
      priceRange: '95 € – 150 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Bockstael & Marie-Christine',
        postalCode: '1020',
        typicalIssue: 'Maisons bel-étage, sterputs de cour et colonnes partagées',
        dispatchTime: '15–20 min',
      },
      {
        zoneName: 'Heysel, Atomium & Houba de Strooper',
        postalCode: '1020',
        typicalIssue: 'Immeubles résidentiels, WC suspendus et avaloirs parking',
        dispatchTime: '16–22 min',
      },
      {
        zoneName: 'Mutsaard, Pagodes & Gros Tilleul',
        postalCode: '1020',
        typicalIssue: 'Villas, racines sous allée et regards d’égout enterrés',
        dispatchTime: '16–22 min',
      },
      {
        zoneName: 'Quai des Usines & Pont Van Praet',
        postalCode: '1020',
        typicalIssue: 'Commerces Horeca, bacs à graisse et refoulements bas',
        dispatchTime: '15–20 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Le tarif d’un déboucheur à Laeken (1020) inclut-il le déplacement depuis Bruxelles ?',
        answer:
          'Oui. Laeken (1020) fait partie de notre zone bruxelloise sans supplément kilométrique caché : intervention dès 75 € HTVA pour un WC ou évier et TVA 6 % pour les habitations de plus de 10 ans.',
      },
      {
        question: 'Intervenez-vous dans les immeubles autour de Pagodes, Heysel et De Wand ?',
        answer:
          'Oui, nos véhicules compacts entrent dans les allées et parkings de copropriétés autour de De Wand, Pagodes et Bockstael avec facture détaillée pour propriétaire, locataire ou syndic.',
      },
    ],
    priorityServiceSlugs: [
      'debouchage-sterput',
      'curage-egouts',
      'debouchage-wc',
      'inspection-camera',
    ],
    recommendedConseilSlugs: [
      'bruit-glouglou-canalisation-causes-solutions',
      'locataire-ou-proprietaire',
    ],
    galleryImage: {
      src: '/assets/aistudio/IMG_20261127_162153_a8e8f526.png',
      alt: 'Hydrocurage de regard et sterput à Laeken (1020)',
      caption: 'Débouchage haute pression d’une chambre de visite à Laeken (1020).',
    },
  },

  'louvain-la-neuve': {
    slug: 'louvain-la-neuve',
    parentCitySlug: 'ottignies-louvain-la-neuve',
    deepLocalHeading:
      'Débouchage sur dalle piétonne pour kots et commerces à Louvain-la-Neuve (1348)',
    deepLocalParagraphs: [
      'Louvain-la-Neuve (1348) présente une architecture urbaine unique en Belgique : l’ensemble du centre universitaire (Grand-Place, Place des Sciences, Rue des Wallons) repose sur une dalle piétonne, tandis que les conduites d’évacuation et collecteurs courent en plafond des parkings et galeries techniques souterraines.',
      'Dans les quartiers étudiants de l’Hocaille, du Biéreau, des Bruyères et de Lauzelle, la rotation rapide des occupants et l’usage intensif des douches, éviers partagés et sanibroyeurs entraînent de nombreux appels d’urgence tout au long de l’année académique.',
      'Nos fourgons compacts à hauteur réduite accèdent directement aux parkings sous dalle de Louvain-la-Neuve en 25 à 32 minutes via la N4 et l’E411, avec furet électrique silencieux et hydrocurage portatif sans nuisance pour les résidents.',
    ],
    pipeProfile:
      'Collecteurs aériens en fonte/PVC suspendus sous la dalle piétonne de Louvain-la-Neuve (1348), combinés aux évacuations d’immeubles de kots et aux séparateurs à graisses des restaurants du centre.',
    seasonalTrigger:
      'De septembre à juin (rentrée académique et périodes de blocus), les bouchons sur toilettes, siphons de douche et colonnes de cuisines communautaires connaissent un pic marqué à 1348.',
    accessAndPreventionNote:
      'Nos techniciens connaissent les accès sous-dalle (Parking Grand-Place, Sablon, Halles, Hocaille) et fournissent des factures ventilées indiquant clairement si le bouchon relève du kot étudiant ou de la colonne commune.',
    localCaseStudy: {
      district: 'Quartier de l’Hocaille & Place des Sciences (1348)',
      title: 'Débouchage d’une colonne de kots et de bac dégraisseur sous dalle à LLN',
      problem:
        'Trois douches et un évier communautaire bloqués dans un bâtiment étudiant de l’Hocaille avec odeurs remontant par le siphon de sol.',
      solution:
        'Accès par le parking technique sous dalle, passage de furet mécanique puis rinçage haute pression du collecteur sur 15 mètres sans démontage.',
      duration: '35 min sur place',
      priceRange: '85 € – 135 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Centre, Grand-Place & Esplanade',
        postalCode: '1348',
        typicalIssue: 'Horeca sur dalle, bacs à graisse et collecteurs en parking',
        dispatchTime: '25–30 min',
      },
      {
        zoneName: 'Quartier de l’Hocaille',
        postalCode: '1348',
        typicalIssue: 'Kots étudiants, douches obstruées et WC collectifs',
        dispatchTime: '25–32 min',
      },
      {
        zoneName: 'Biéreau & Parc Scientifique Einstein',
        postalCode: '1348',
        typicalIssue: 'Résidences familiales, immeubles et bureaux scientifiques',
        dispatchTime: '25–32 min',
      },
      {
        zoneName: 'Les Bruyères & Lauzelle',
        postalCode: '1348',
        typicalIssue: 'Quartiers résidentiels verts, sterputs et inspections vidéo',
        dispatchTime: '26–34 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Comment intervenez-vous dans le piétonnier sous dalle de Louvain-la-Neuve (1348) ?',
        answer:
          'Nous utilisons des véhicules utilitaires adaptés aux gabarits des parkings sous dalle ainsi que des groupes hydrocureurs portatifs permettant de travailler dans toutes les résidences sans autorisation de voirie longue.',
      },
      {
        question: 'Étudiant ou bailleur à LLN : comment distinguer la prise en charge sur la facture ?',
        answer:
          'Nous indiquons explicitement si l’obstruction vient d’un siphon ou WC privatif (lingettes, cheveux, objet) ou d’un entartrage sur colonne commune relevant du propriétaire.',
      },
    ],
    priorityServiceSlugs: [
      'debouchage-wc',
      'debouchage-evier',
      'debouchage-baignoire-douche',
      'curage-egouts',
    ],
    recommendedConseilSlugs: [
      'locataire-ou-proprietaire',
      'deboucher-canalisation-naturellement-vs-acide',
    ],
    galleryImage: {
      src: '/images/debouchage-douche.jpg',
      alt: 'Débouchage douche et siphon de studio étudiant à Louvain-la-Neuve (1348)',
      caption: 'Débouchage propre de douche et sanitaires en résidence à Louvain-la-Neuve (1348).',
    },
  },

  jambes: {
    slug: 'jambes',
    parentCitySlug: 'namur',
    deepLocalHeading:
      'Débouchage à Jambes (5100) : bord de Meuse, Velaine, Enhaive et copropriétés',
    deepLocalParagraphs: [
      'Située en rive droite de la Meuse face à la Citadelle de Namur, Jambes (5100) concentre à elle seule une grande part de l’activité résidentielle et tertiaire du Grand Namur — le long du boulevard de la Meuse, de l’avenue Jean Materne, d’Amée et jusqu’aux hauteurs d’Enhaive et de Velaine.',
      'En bord de Meuse et vers le quartier de la Gare de Jambes, les immeubles à appartements et caves basses demandent une vigilance particulière sur l’entretien des clapets anti-retour et des chambres de visite pour éviter tout refoulement lors des montées d’eau.',
      'Sur les hauteurs d’Enhaive, Jambes-Haut et Géronsart, nos camions combinés traitent autant les éviers et toilettes bloqués par le calcaire namurois que les regards d’égout enterrés ou fosses septiques en bordure rurale.',
    ],
    pipeProfile:
      'Copropriétés modernes le long de la Meuse (colonnes collectives et parkings souterrains) et maisons familiales d’Enhaive/Velaine fortement exposées au tartre calcaire sur conduites grès et PVC.',
    seasonalTrigger:
      'Lors des épisodes de hautes eaux de la Meuse et des averses d’automne, les clapets anti-retour et sterputs de cour à Jambes (5100) doivent impérativement rester propres pour protéger les caves.',
    accessAndPreventionNote:
      'Accès rapide en 30–40 min via la N4 et l’E411 (sortie 15). Devis gratuit confirmé avant départ, garantie 5 ans et TVA réduite à 6 % sur tout bâtiment privé de plus de 10 ans à Jambes.',
    localCaseStudy: {
      district: 'Avenue Materne & Bord de Meuse (5100)',
      title: 'Détartrage haute pression et entretien de clapet anti-retour à Jambes',
      problem:
        'Glouglous persistants dans une copropriété de 8 lots près de l’avenue Materne suivis d’un début de remontée dans les caves du rez-de-chaussée.',
      solution:
        'Curage complet de la chambre de visite à 190 bars, nettoyage du clapet anti-retour bloqué par du tartre et test d’étanchéité immédiat.',
      duration: '45 min sur place',
      priceRange: '115 € – 170 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Centre, Avenue Materne & Quais de Meuse',
        postalCode: '5100',
        typicalIssue: 'Copropriétés, commerces et clapets anti-retour',
        dispatchTime: '30–38 min',
      },
      {
        zoneName: 'Jambes-Est & Gare de Jambes',
        postalCode: '5100',
        typicalIssue: 'Colonnes d’immeubles, WC suspendus et éviers calcaire',
        dispatchTime: '30–40 min',
      },
      {
        zoneName: 'Amée & Velaine',
        postalCode: '5100',
        typicalIssue: 'Villas résidentielles, coupe-racines et caméra HD',
        dispatchTime: '32–42 min',
      },
      {
        zoneName: 'Enhaive & Géronsart',
        postalCode: '5100',
        typicalIssue: 'Maisons en pente, sterputs et fosses septiques',
        dispatchTime: '32–42 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Posez-vous des clapets anti-retour dans les caves proches de la Meuse à Jambes ?',
        answer:
          'Oui. Nous installons et nettoyons des clapets anti-retour certifiés sur vos raccordements en 110 ou 160 mm afin d’empêcher toute remontée d’égout lors des crues ou orages à Jambes (5100).',
      },
      {
        question: 'Les frais de déplacement à Jambes sont-ils identiques à Namur Centre ?',
        answer:
          'Oui, Jambes (5100) est couverte par nos équipes namuroises aux mêmes tarifs de départ dès 75 € HTVA avec confirmation téléphonique ferme avant départ.',
      },
    ],
    priorityServiceSlugs: [
      'curage-egouts',
      'reparation-plomberie',
      'debouchage-wc',
      'debouchage-sterput',
    ],
    recommendedConseilSlugs: [
      'bruit-glouglou-canalisation-causes-solutions',
      'locataire-ou-proprietaire',
    ],
    galleryImage: {
      src: '/images/service-plomberie.jpg',
      alt: 'Réparation de plomberie et pose de clapet anti-retour à Jambes (5100)',
      caption: 'Sécurisation de conduite et remplacement de clapet anti-retour à Jambes (5100).',
    },
  },

  wepion: {
    slug: 'wepion',
    parentCitySlug: 'namur',
    deepLocalHeading:
      'Vidange de fosses septiques, coupe-racines et villas mosanes à Wépion (5100)',
    deepLocalParagraphs: [
      'Connue pour ses villas en bord de Meuse et ses coteaux très boisés le long du Fond des Chênes, de la Marlagne et du Vierly, l’entité de Wépion (5100) présente des défis d’assainissement bien distincts de ceux de Namur Centre.',
      'Une large proportion des propriétés de Wépion et Fooz fonctionne avec une fosse septique individuelle, un bac dégraisseur ou une mini-station d’épuration supervisée selon les prescriptions INASEP, nécessitant un pompage régulier et un curage soigné des drains.',
      'Par ailleurs, les longs raccordements enterrés sous allées privées et jardins arborés sont fréquemment envahis par les radicelles d’arbres : nos équipes interviennent en 35 à 45 minutes avec camions grande longueur de flexible (jusqu’à 70 m), buse coupe-racines et caméra HD.',
    ],
    pipeProfile:
      'Villas mosanes et maisons quatre façades à Wépion (5100) : fosses septiques individuelles, séparateurs à graisse extérieurs et longs raccordements privatifs exposés aux racines.',
    seasonalTrigger:
      'Au printemps et à l’automne, la pousse racinaire dans les joints anciens et l’engorgement des champs d’épandage génèrent odeurs persistantes et lents écoulements sur Wépion.',
    accessAndPreventionNote:
      'Nos camions hydrocureurs disposent de 70 m de tuyaux d’aspiration et haute pression pour atteindre les propriétés en retrait de la chaussée de Dinant ou en coteau sans abîmer vos allées.',
    localCaseStudy: {
      district: 'Fond des Chênes & Chaussée de Dinant (5100)',
      title: 'Vidange agréée 5 m³ et fraisage de racines sous allée à Wépion',
      problem:
        'Odeurs d’égout sur la terrasse et toilettes du rez-de-chaussée qui glougloutent dans une villa arborée près du Fond des Chênes.',
      solution:
        'Vidange complète de la fosse septique avec nettoyage du préfiltre, puis passage de buse coupe-racines 200 bars et contrôle caméra sur 18 mètres.',
      duration: '60 min sur place',
      priceRange: '175 € – 235 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Chaussée de Dinant & Bord de Meuse',
        postalCode: '5100',
        typicalIssue: 'Villas mosanes, clapets anti-crue et longs raccordements',
        dispatchTime: '35–42 min',
      },
      {
        zoneName: 'Fond des Chênes & Marlagne',
        postalCode: '5100',
        typicalIssue: 'Fosses septiques individuelles et racines en zone boisée',
        dispatchTime: '35–45 min',
      },
      {
        zoneName: 'Vierly & Fooz',
        postalCode: '5100',
        typicalIssue: 'Bacs dégraisseurs saturés et accès allées en pente',
        dispatchTime: '35–45 min',
      },
      {
        zoneName: 'Limite Profondeville / Pairelle',
        postalCode: '5100',
        typicalIssue: 'Inspection vidéo pré-achat et débouchage d’urgence 7j/7',
        dispatchTime: '35–45 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Remettez-vous une attestation officielle INASEP / Wallonie après vidange à Wépion ?',
        answer:
          'Oui. Toutes les boues pompées sont traitées en centre agréé et nous vous remettons immédiatement l’attestation réglementaire pour votre contrôle communal ou notaire.',
      },
      {
        question: 'Pouvez-vous intervenir si ma fosse septique est située à 50 mètres de la route ?',
        answer:
          'Oui, nos camions sont équipés de grande longueur de tuyaux d’aspiration et haute pression permettant d’intervenir proprement même sur les parcelles en retrait de Wépion.',
      },
    ],
    priorityServiceSlugs: [
      'vidange-fosse-septique',
      'inspection-camera',
      'curage-egouts',
      'chemisage-reparation-egouts',
    ],
    recommendedConseilSlugs: [
      'comment-savoir-si-fosse-septique-est-pleine',
      'bruit-glouglou-canalisation-causes-solutions',
    ],
    galleryImage: {
      src: '/images/service-depannage.jpg',
      alt: 'Camion d’intervention assainissement et coupe-racines à Wépion (5100)',
      caption: 'Intervention hydrodynamique et entretien d’assainissement individuel à Wépion (5100).',
    },
  },

  marcinelle: {
    slug: 'marcinelle',
    parentCitySlug: 'charleroi',
    deepLocalHeading:
      'Débouchage à Marcinelle (6001) : Villette, Haies, Bois du Cazier et avenues',
    deepLocalParagraphs: [
      'Première section résidentielle au sud de Charleroi, Marcinelle (6001) regroupe plus de 25 000 habitants répartis entre les artères commerçantes de l’avenue Paul Pastur et de l’avenue Mascaux, les maisons mitoyennes de la Villette et du Centre, et les quartiers plus verts autour du Bois du Cazier et des Haies.',
      'Dans les rangées de maisons ouvrières et familiales en brique du XXe siècle, les évacuations privatives en grès ont souvent subi des tassements du sous-sol ou partagent une chambre de visite mitoyenne, générant bouchons récurrents, odeurs et refoulements dans la cour arrière.',
      'Nos unités mobiles basées dans le Grand Charleroi interviennent en 30 à 40 minutes sur tout Marcinelle (6001) pour détartrer à 200 bars, inspecter la pente par caméra HD et déboucher vos WC, éviers ou sterputs 24h/24.',
    ],
    pipeProfile:
      'Raccordements anciens en grès vernissé sous maisons mitoyennes de la Villette et de Marcinelle Centre (6001), complétés par des réseaux résidentiels boisés vers les Haies et le Bois du Cazier.',
    seasonalTrigger:
      'En automne et hiver, les graisses figées dans les tuyaux à faible pente et les feuilles bloquant les sterputs de cour déclenchent la majorité des urgences à Marcinelle.',
    accessAndPreventionNote:
      'Intervention directe par le R3 (sortie Marcinelle / Hublinbu) et le R9 en 30–40 min. Chaque client reçoit un tarif clair avant départ dès 75 € HTVA avec TVA 6 % (> 10 ans).',
    localCaseStudy: {
      district: 'Avenue Paul Pastur & La Villette (6001)',
      title: 'Détartrage 200 bars et repérage d’affaissement sous cour à Marcinelle',
      problem:
        'Eau stagnante dans le sterput extérieur et blocage simultané du WC et de la douche dans une maison mitoyenne près de l’avenue Paul Pastur.',
      solution:
        'Hydrocurage progressif sur 19 mètres pour désintégrer un bouchon calcaire dur, suivi d’un contrôle caméra validant l’état du raccordement.',
      duration: '45 min sur place',
      priceRange: '110 € – 160 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Marcinelle Centre & Avenue Mascaux',
        postalCode: '6001',
        typicalIssue: 'Maisons mitoyennes, WC bloqués et chambres de visite',
        dispatchTime: '30–38 min',
      },
      {
        zoneName: 'La Villette & Charleroi-Sud',
        postalCode: '6001',
        typicalIssue: 'Réseaux entartrés, contre-pentes et sterputs de cour',
        dispatchTime: '30–38 min',
      },
      {
        zoneName: 'Les Haies & Bois du Cazier',
        postalCode: '6001',
        typicalIssue: 'Villas en lisière de bois, racines et fosses septiques',
        dispatchTime: '32–42 min',
      },
      {
        zoneName: 'Hublinbu & Bruyère',
        postalCode: '6001',
        typicalIssue: 'Avaloirs de garage en pente et inspections pré-achat',
        dispatchTime: '32–42 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Ma maison à Marcinelle (6001) partage son égout avec le voisin : pouvez-vous localiser le bouchon ?',
        answer:
          'Oui. Après débouchage haute pression, notre caméra vidéo détermine exactement à quel mètre se situe le défaut (tronçon privatif ou tronc commun), avec rapport utile pour votre voisin ou assurance.',
      },
      {
        question: 'Les tarifs à Marcinelle sont-ils majorés le soir ou le dimanche ?',
        answer:
          'Nous intervenons 24h/24 et le dimanche à Marcinelle (6001) avec un tarif toujours annoncé et validé par téléphone avant le départ du déboucheur.',
      },
    ],
    priorityServiceSlugs: [
      'curage-egouts',
      'inspection-camera',
      'debouchage-sterput',
      'debouchage-wc',
    ],
    recommendedConseilSlugs: [
      'bruit-glouglou-canalisation-causes-solutions',
      'locataire-ou-proprietaire',
    ],
    galleryImage: {
      src: '/images/faq-tech.jpg',
      alt: 'Technicien déboucheur en intervention urgente à Marcinelle (6001)',
      caption: 'Diagnostic et débouchage mécanique complet à Marcinelle (6001).',
    },
  },

  gosselies: {
    slug: 'gosselies',
    parentCitySlug: 'charleroi',
    deepLocalHeading:
      'Débouchage à Gosselies (6041) : Faubourg, City-Nord, Aéropôle et commerces',
    deepLocalParagraphs: [
      'Pôle économique majeur au nord de Charleroi, Gosselies (6041) associe le centre urbain historique du Faubourg de Bruxelles, les quartiers familiaux vers Sart-les-Moines et Jumet-Gosselies, ainsi que la zone commerciale City-Nord et l’Aéropôle (Brussels South Airport).',
      'Nos 3 équipes du Hainaut rejoignent Gosselies en 30 à 40 minutes par l’autoroute E420/N5 ou l’A54 pour dépanner aussi bien les particuliers (WC bouché, évier, sterput, fosse septique) que les hôtels, restaurants et entreprises de l’Aéropôle.',
      'Grâce à nos véhicules combinés haute pression 200 bars et matériel d’inspection vidéo HD, nous intervenons sur les conduites de grand diamètre, séparateurs à graisses et raccordements anciens sans bloquer votre activité.',
    ],
    pipeProfile:
      'Double profil à Gosselies (6041) : maisons traditionnelles le long du Faubourg de Bruxelles (raccordements grès/PVC) et réseaux tertiaires ou Horeca à fort débit autour de City-Nord et de l’Aéropôle.',
    seasonalTrigger:
      'Les restaurants, hôtels et entreprises autour de l’Aéropôle et du Faubourg exigent un curage régulier des bacs à graisse et avaloirs de parking avant les pics pluviométriques et périodes de forte fréquentation.',
    accessAndPreventionNote:
      'Accès immédiat par l’A54 (sorties Gosselies Nord / Aéropôle) et la N5. Facturation B2B avec TVA 21 % pour entreprises ou 6 % pour habitations privées de plus de 10 ans.',
    localCaseStudy: {
      district: 'Faubourg de Bruxelles & Aéropôle (6041)',
      title: 'Dégraissage haute pression d’un séparateur et collecteur pro à Gosselies',
      problem:
        'Refoulement dans les siphons de sol d’une zone de restauration et sanitaires clients près du Faubourg de Bruxelles.',
      solution:
        'Pompage du bac à graisse saturé, hydrocurage 200 bars jusqu’à la chambre de visite extérieure et test d’écoulement complet en moins d’une heure.',
      duration: '50 min sur place',
      priceRange: '140 € – 210 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Gosselies Centre & Faubourg de Bruxelles',
        postalCode: '6041',
        typicalIssue: 'Maisons mitoyennes, WC, éviers et sterputs anciens',
        dispatchTime: '30–38 min',
      },
      {
        zoneName: 'Aéropôle & Brussels South Airport',
        postalCode: '6041',
        typicalIssue: 'Bacs à graisse Horeca, hôtels et collecteurs pros',
        dispatchTime: '30–38 min',
      },
      {
        zoneName: 'City-Nord & Chaussée de Nivelles',
        postalCode: '6041',
        typicalIssue: 'Avaloirs de parking, séparateurs et curage haute pression',
        dispatchTime: '30–40 min',
      },
      {
        zoneName: 'Sart-les-Moines & Saint-Jean',
        postalCode: '6041',
        typicalIssue: 'Habitations résidentielles, fosses et contrôle caméra',
        dispatchTime: '32–42 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Intervenez-vous pour les entreprises, hôtels et restaurants de l’Aéropôle à Gosselies ?',
        answer:
          'Oui, nos hydrocureurs traitent rapidement les bacs à graisse, séparateurs, colonnes sanitaires et avaloirs de parking sur tout l’Aéropôle et City-Nord, avec intervention possible en horaires décalés.',
      },
      {
        question: 'Quel est le tarif pour un particulier à Gosselies (6041) ?',
        answer:
          'Dès 75 € HTVA pour un débouchage sanitaire (WC, évier, douche) et 95 € HTVA pour un sterput, avec TVA à 6 % applicable aux logements privés de plus de 10 ans.',
      },
    ],
    priorityServiceSlugs: [
      'curage-egouts',
      'debouchage-sterput',
      'depannage-urgent',
      'inspection-camera',
    ],
    recommendedConseilSlugs: [
      'deboucher-canalisation-naturellement-vs-acide',
      'locataire-ou-proprietaire',
    ],
    galleryImage: {
      src: '/images/debouchage-evier.jpg',
      alt: 'Débouchage haute pression évier et conduite cuisine à Gosselies (6041)',
      caption: 'Débouchage d’évacuation cuisine et conduite commerciale à Gosselies (6041).',
    },
  },

  gilly: {
    slug: 'gilly',
    parentCitySlug: 'charleroi',
    deepLocalHeading:
      'Débouchage à Gilly (6060) : Quatre-Bras, Sart-Allet, Haies et chaussée de Lodelinsart',
    deepLocalParagraphs: [
      'Avec plus de 20 000 habitants, Gilly (6060) forme l’un des grands pôles de l’est carolorégien autour des Quatre-Bras, du Rond-Point du Gazomètre, de Sart-Allet, des Haies et de la chaussée de Lodelinsart.',
      'Le bâti gillien compte une forte proportion de maisons mitoyennes anciennes dont les conduites en grès sous cave et cour souffrent fréquemment d’entartrage calcaire, de joints vieillissants ou de légères contre-pentes liées à l’historique minier du secteur.',
      'Nos équipes rejoignent Gilly en 30 à 42 minutes via le R3 (sortie Gilly / Soleilmont) et la N90 pour réaliser un hydrocurage 200 bars sans produit corrosif et, si le bouchon récidive, diagnostiquer le conduit par caméra endoscopique HD.',
    ],
    pipeProfile:
      'Maisons de rangée traditionnelles autour des Quatre-Bras et de Sart-Allet (6060) dotées de conduites en grès anciennes exposées au tartre, aux graisses et aux déformations de pente.',
    seasonalTrigger:
      'En période pluvieuse ou lors des chutes de température hivernales, les conduites à faible pente vers Sart-Allet et la chaussée de Lodelinsart saturent rapidement au niveau du sterput de cour.',
    accessAndPreventionNote:
      'Intervention fluide en 30–42 min par le R3 et la N90. Si une fissure ou contre-pente est repérée à la caméra à Gilly, nous proposons le chemisage sans tranchée garanti 10 ans.',
    localCaseStudy: {
      district: 'Quatre-Bras & Chaussée de Lodelinsart (6060)',
      title: 'Débouchage et inspection caméra d’une conduite entartrée aux Quatre-Bras',
      problem:
        'Écoulements très lents depuis 2 semaines et refoulement dans la buanderie du rez-de-chaussée près du carrefour des Quatre-Bras à Gilly.',
      solution:
        'Détartrage mécanique haute pression à 200 bars sur 17 m de tuyau en grès, suivi d’un contrôle caméra confirmant le rétablissement du flux normal.',
      duration: '45 min sur place',
      priceRange: '110 € – 165 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Gilly Centre & Quatre-Bras',
        postalCode: '6060',
        typicalIssue: 'Commerces, WC bloqués et conduites anciennes en grès',
        dispatchTime: '30–40 min',
      },
      {
        zoneName: 'Sart-Allet & Louvy',
        postalCode: '6060',
        typicalIssue: 'Maisons mitoyennes, sterputs de cour et tartre épais',
        dispatchTime: '32–42 min',
      },
      {
        zoneName: 'Les Haies & Soleilmont',
        postalCode: '6060',
        typicalIssue: 'Quartiers résidentiels, racines et chambres de visite',
        dispatchTime: '32–42 min',
      },
      {
        zoneName: 'Chaussée de Lodelinsart & Gazomètre',
        postalCode: '6060',
        typicalIssue: 'Contre-pentes locales, recherche caméra et chemisage',
        dispatchTime: '30–40 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Pourquoi mes canalisations à Gilly (6060) se rebouchent-elles tous les quelques mois ?',
        answer:
          'Sur d’anciennes conduites en grès de Gilly, un furet manuel perce seulement un trou dans la graisse ou le tartre. Seul l’hydrocurage à buse rotative 200 bars décape toute la paroi, et la caméra vérifie s’il existe une contre-pente.',
      },
      {
        question: 'Puis-je réparer un tuyau cassé sous ma maison à Gilly sans casser le carrelage ?',
        answer:
          'Oui, grâce au chemisage structurel sans tranchée : après nettoyage complet, nous posons une gaine en résine durcie à l’intérieur de l’ancien conduit.',
      },
    ],
    priorityServiceSlugs: [
      'curage-egouts',
      'chemisage-reparation-egouts',
      'inspection-camera',
      'debouchage-sterput',
    ],
    recommendedConseilSlugs: [
      'bruit-glouglou-canalisation-causes-solutions',
      'deboucher-canalisation-naturellement-vs-acide',
    ],
    galleryImage: {
      src: '/images/debouchage-lavabo.jpg',
      alt: 'Débouchage sanitaire et nettoyage canalisation à Gilly (6060)',
      caption: 'Intervention rapide sur évacuation sanitaire et canalisation à Gilly (6060).',
    },
  },

  jemappes: {
    slug: 'jemappes',
    parentCitySlug: 'mons',
    deepLocalHeading:
      'Débouchage à Jemappes (7012) : Grand-Route, Flénu, vallée de la Haine et caves',
    deepLocalParagraphs: [
      'Entité la plus peuplée de la périphérie ouest de Mons, Jemappes (7012) et sa voisine Flénu s’étendent de la vallée de la Haine et des Grands Prés jusqu’à l’avenue du Roi Albert, la Grand-Route et la rue de la Station.',
      'Dans cette zone basse proche de la Haine et du Canal Nimy-Blaton, la faible déclivité des réseaux et la présence de nombreux sterputs extérieurs rendent les caves et cours intérieures vulnérables aux refoulements dès que le raccordement vers le réseau IDEA s’encrasse.',
      'Nos unités mobiles du Hainaut arrivent en 35 à 44 minutes par l’E19/E42 (sortie 25 Jemappes) pour tout débouchage urgent 24/7 de WC, évier, sterput ou colonne d’égout dès 75 € HTVA.',
    ],
    pipeProfile:
      'Maisons familiales en brique du Borinage le long de la Grand-Route et de Flénu (7012), souvent dotées de raccordements à faible pente vers la vallée de la Haine et de sterputs de cour.',
    seasonalTrigger:
      'Lors des fortes pluies sur la vallée de la Haine, les avaloirs et chambres de visite en contrebas saturent rapidement si des dépôts de boues ou graisses réduisent la section du tuyau.',
    accessAndPreventionNote:
      'Arrivée directe en 35–44 min via la sortie 25 Jemappes (E19/E42). Nous conseillons la vérification caméra et la pose de clapet anti-retour dans les rues basses proches de la Haine.',
    localCaseStudy: {
      district: 'Grand-Route & Avenue du Roi Albert (7012)',
      title: 'Hydrocurage de raccordement et pose de clapet anti-retour à Jemappes',
      problem:
        'Remontée d’eau dans le sterput de cour arrière après chaque averse et écoulement ralenti de la cuisine et des toilettes.',
      solution:
        'Curage haute pression à 190 bars sur 16 m vers la voirie, aspiration du regard et vérification de l’étanchéité du raccordement au réseau IDEA.',
      duration: '45 min sur place',
      priceRange: '110 € – 160 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Jemappes Centre & Grand-Route',
        postalCode: '7012',
        typicalIssue: 'Maisons mitoyennes, sterputs de cour et sanitaires',
        dispatchTime: '35–42 min',
      },
      {
        zoneName: 'Zone des Grands Prés & Canal',
        postalCode: '7012 / 7000',
        typicalIssue: 'Caves basses, clapets anti-retour et commerces',
        dispatchTime: '35–42 min',
      },
      {
        zoneName: 'Flénu & Avenue Wilson',
        postalCode: '7012',
        typicalIssue: 'Conduites anciennes, contre-pentes et contrôle caméra',
        dispatchTime: '36–44 min',
      },
      {
        zoneName: 'Pont-de-Bois & Produits',
        postalCode: '7012',
        typicalIssue: 'Débouchage WC urgent, éviers et regards enterrés',
        dispatchTime: '36–44 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Protégez-vous les caves sujettes aux remontées d’eau vers la Haine à Jemappes ?',
        answer:
          'Oui. Après un curage complet de la sortie d’égout, nous installons des clapets anti-retour fiables pour bloquer les reflux provenant du collecteur de rue en cas d’orage.',
      },
      {
        question: 'Couvrez-vous aussi Flénu (7012) au même tarif que Jemappes ?',
        answer:
          'Oui, tout le code postal 7012 (Jemappes et Flénu) bénéficie du même forfait transparent dès 75 € HTVA et de la TVA réduite à 6 % sur les logements de plus de 10 ans.',
      },
    ],
    priorityServiceSlugs: [
      'curage-egouts',
      'debouchage-sterput',
      'reparation-plomberie',
      'debouchage-wc',
    ],
    recommendedConseilSlugs: [
      'bruit-glouglou-canalisation-causes-solutions',
      'locataire-ou-proprietaire',
    ],
    galleryImage: {
      src: '/assets/aistudio/IMG_20261126_161752_d9940569.png',
      alt: 'Curage de canalisation et chambre de visite à Jemappes (7012)',
      caption: 'Hydrocurage haute pression d’un raccordement privatif à Jemappes (7012).',
    },
  },

  angleur: {
    slug: 'angleur',
    parentCitySlug: 'liege',
    deepLocalHeading:
      'Débouchage à Angleur (4031) : Belle-Île, Sart-Tilman, Kinkempois et confluent Ourthe-Meuse',
    deepLocalParagraphs: [
      'Située au confluent de l’Ourthe et de la Meuse au sud de Liège, Angleur (4031) réunit des profils urbains et résidentiels très variés : immeubles et commerces autour de Belle-Île et de la rue Vaudrée, maisons mitoyennes à Kinkempois et grandes villas boisées sur les pentes vers Streupas et le Sart-Tilman.',
      'En fond de vallée vers Belle-Île et les quais, la proximité des cours d’eau et la densité commerciale rendent essentiels l’entretien des bacs à graisse, avaloirs de parking et clapets anti-retour. Sur les hauteurs boisées du Sart-Tilman et de Streupas, les racines et fosses septiques génèrent des appels fréquents.',
      'Nos 3 équipes liégeoises accèdent en 30 à 42 minutes à tout Angleur (4031) via l’E25 (sortie 40 Embourg / Angleur) et les quais avec matériel complet 200 bars et caméra HD.',
    ],
    pipeProfile:
      'Réseau contrasté à Angleur (4031) : collecteurs de vallée et bacs dégraisseurs vers Belle-Île/Kinkempois, et longs raccordements en forte pente ou fosses vers Streupas et le Sart-Tilman.',
    seasonalTrigger:
      'À la rentrée universitaire du Sart-Tilman et lors des crues saisonnières de l’Ourthe, les bouchons dans les kots étudiants et les refoulements en bas de pente augmentent fortement à Angleur.',
    accessAndPreventionNote:
      'Accès rapide par l’E25 et la N633. Coordination facilitée sur le réseau AIDE & CILE, devis gratuit confirmé par téléphone et TVA 6 % pour bâtiments de plus de 10 ans.',
    localCaseStudy: {
      district: 'Kinkempois & Streupas (4031)',
      title: 'Coupe-racines 200 bars et curage de chambre de visite vers Streupas',
      problem:
        'Refoulement répété dans le garage en contrebas et odeur d’égout dans une maison familiale proche de la lisière boisée à Streupas.',
      solution:
        'Localisation caméra d’un paquet de radicelles à 12 m, découpe par tête hydraulique rotative 200 bars et rinçage complet vers le collecteur de voirie.',
      duration: '50 min sur place',
      priceRange: '130 € – 185 € HTVA',
    },
    districtBreakdown: [
      {
        zoneName: 'Angleur Centre & Rue Vaudrée',
        postalCode: '4031',
        typicalIssue: 'Maisons de rangée, WC bouchés et sterputs en cave',
        dispatchTime: '30–40 min',
      },
      {
        zoneName: 'Belle-Île & Quais de l’Ourthe',
        postalCode: '4031',
        typicalIssue: 'Commerces Horeca, bacs à graisse et clapets anti-retour',
        dispatchTime: '30–38 min',
      },
      {
        zoneName: 'Kinkempois & Renory',
        postalCode: '4031',
        typicalIssue: 'Immeubles, dépôts calcaires en bas de pente et caméra',
        dispatchTime: '30–40 min',
      },
      {
        zoneName: 'Streupas & Versants du Sart-Tilman',
        postalCode: '4031',
        typicalIssue: 'Villas boisées, racines, kots étudiants et fosses septiques',
        dispatchTime: '32–42 min',
      },
    ],
    extraFaqs: [
      {
        question: 'Intervenez-vous dans les kots et résidences universitaires entre Angleur et le Sart-Tilman ?',
        answer:
          'Oui, nous dépannons en urgence WC, douches, éviers et colonnes communes pour les étudiants, propriétaires et agences entre Angleur Centre, Kinkempois et le plateau du Sart-Tilman.',
      },
      {
        question: 'Vérifiez-vous les clapets anti-retour près de l’Ourthe et de Belle-Île à Angleur ?',
        answer:
          'Oui, nous nettoyons, contrôlons et remplaçons les clapets anti-retour afin de prévenir toute remontée d’égout en période de hautes eaux.',
      },
    ],
    priorityServiceSlugs: [
      'curage-egouts',
      'inspection-camera',
      'debouchage-sterput',
      'vidange-fosse-septique',
    ],
    recommendedConseilSlugs: [
      'bruit-glouglou-canalisation-causes-solutions',
      'locataire-ou-proprietaire',
    ],
    galleryImage: {
      src: '/images/hero-plumber.jpg',
      alt: 'Intervention urgente de plombier déboucheur à Angleur (4031)',
      caption: 'Dépannage et curage haute pression des canalisations à Angleur (4031).',
    },
  },
};

