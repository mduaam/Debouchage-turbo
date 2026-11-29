import { SERVICES, ServiceItem } from './hydroheat-data';

export interface ServiceSymptom {
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface PricingRow {
  label: string;
  detail: string;
  price: string;
}

export interface ServiceSeoContent {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: 'Transactionnelle & Urgence' | 'Commerciale & Locale' | 'Diagnostic & Technique';
  h1: string;
  heroBadge: string;
  heroLead: string;
  introHeading: string;
  introParagraphs: string[];
  symptomsHeading: string;
  symptomsIntro: string;
  symptoms: ServiceSymptom[];
  processHeading: string;
  processIntro: string;
  processSteps: ProcessStep[];
  pricingHeading: string;
  pricingIntro: string;
  pricingRows: PricingRow[];
  localHeading: string;
  localParagraphs: string[];
  faqHeading: string;
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
}

export const SERVICE_SEO_CONTENT: Record<string, ServiceSeoContent> = {
  'debouchage-canalisation': {
    slug: 'debouchage-canalisation',
    metaTitle: 'Débouchage Canalisation Haute Pression 24/7 | Turbo',
    metaDescription:
      'Débouchage de canalisation par hydrocurage haute pression 200 bars 7j/7. Intervention rapide à Bruxelles et alentours sans casse ni acide, garantie 5 ans.',
    primaryKeyword: 'débouchage de canalisation',
    secondaryKeywords: [
      'débouchage canalisation sans acide',
      'hydrocurage haute pression',
      'canalisation bouchée urgence',
      'curage conduite évacuation',
    ],
    searchIntent: 'Transactionnelle & Urgence',
    h1: 'Débouchage de Canalisation par Hydrocurage Haute Pression',
    heroBadge: 'Intervention urgence ≤ 30 min · 7j/7 – 24h/24',
    heroLead:
      'Eau stagnante, refoulement ou mauvaise odeur ? Nos camions hydrocureurs interviennent jour et nuit pour tout débouchage de canalisation sans casse ni produit corrosif.',
    introHeading: 'Pourquoi faire appel à un spécialiste du débouchage de canalisation ?',
    introParagraphs: [
      'Lorsqu’une conduite d’évacuation se bouche, les solutions chimiques vendues dans le commerce attaquent les joints en caoutchouc, fragilisent le PVC ou la fonte ancienne et ne dissolvent que partiellement le bouchon. Avec le temps, les dépôts de graisse figée, de calcaire, de savon ou de lingettes forment un amas compact qui bloque l’écoulement de l’ensemble du logement ou de l’immeuble.',
      'Chez Debouchage Turbo, chaque débouchage de canalisation sans acide est exécuté avec du matériel professionnel adapté au diamètre et à la nature de vos tuyaux. Nous combinons le furet mécanique à tête rotative pour les conduites intérieures et l’hydrocurage haute pression jusqu’à 200 bars pour les colonnes principales et raccordements extérieurs.',
      'Notre objectif ne se limite pas à percer un passage temporaire dans l’obstruction : nous nettoyons intégralement la paroi interne de la conduite afin de restaurer son diamètre utile et de prévenir toute récidive. Chaque intervention est couverte par une garantie écrite de 5 ans.',
    ],
    symptomsHeading: 'Signes qu’un débouchage de canalisation devient urgent',
    symptomsIntro:
      'Repérer les premiers symptômes d’engorgement permet d’intervenir avant le débordement complet ou le dégât des eaux.',
    symptoms: [
      {
        title: 'Écoulement lent dans plusieurs sanitaires',
        description:
          'Lorsque l’eau met de longues secondes à s’évacuer simultanément dans l’évier, la douche et les toilettes, le bouchon se situe généralement sur la conduite collectrice principale.',
      },
      {
        title: 'Bruits de glouglou dans les siphons',
        description:
          'Des gargouillements audibles lorsqu’une machine à laver vidange ou qu’une chasse d’eau est tirée indiquent une poche d’air comprimée par une obstruction partielle.',
      },
      {
        title: 'Remontées d’odeurs d’égout tenaces',
        description:
          'La stagnation de matières organiques derrière un bouchon libère des gaz qui remontent par les bondes de douche, lavabos ou avaloirs de cave.',
      },
      {
        title: 'Refoulement d’eaux usées au point bas',
        description:
          'En cas de blocage total, l’eau tirée à l’étage remonte dans la douche du rez-de-chaussée ou par le regard de visite : une intervention d’urgence s’impose.',
      },
    ],
    processHeading: 'Notre méthode d’intervention en 4 étapes',
    processIntro:
      'Nos techniciens suivent un protocole rigoureux pour garantir un curage de conduite d’évacuation propre, rapide et durable.',
    processSteps: [
      {
        step: '01',
        title: 'Diagnostic précis du réseau',
        description:
          'Repérage des regards de visite, vérification de l’écoulement par point d’eau et localisation exacte de la zone obstruée.',
      },
      {
        step: '02',
        title: 'Annonce claire du tarif avant travaux',
        description:
          'Validation transparente du forfait d’intervention adapté à la longueur et à la difficulté d’accès avant de démarrer l’équipement.',
      },
      {
        step: '03',
        title: 'Débouchage haute pression ou mécanique',
        description:
          'Passage de buse hydrodynamique rotative ou de furet électrique pour fragmenter et évacuer le bouchon sans endommager la conduite.',
      },
      {
        step: '04',
        title: 'Test d’écoulement et contrôle final',
        description:
          'Rinçage abondant à plein débit, vérification de l’étanchéité des raccords et conseils d’entretien préventif.',
      },
    ],
    pricingHeading: 'Tarifs transparents pour un débouchage de canalisation',
    pricingIntro:
      'Aucun frais caché : vous connaissez le montant de l’intervention avant le démarrage des travaux.',
    pricingRows: [
      {
        label: 'Débouchage canalisation intérieure (furet mécanique)',
        detail: 'Évier, lavabo, douche ou baignoire jusqu’à 10 mètres',
        price: 'À partir de 85 € HTVA',
      },
      {
        label: 'Débouchage haute pression (hydrocurage)',
        detail: 'Colonne montante, conduite principale ou raccordement extérieur',
        price: 'À partir de 135 € HTVA',
      },
      {
        label: 'Passage caméra post-débouchage',
        detail: 'Vérification visuelle de l’état interne de la conduite',
        price: 'À partir de 95 € HTVA',
      },
      {
        label: 'Déplacement d’urgence Bruxelles & périphérie',
        detail: 'Arrivée ≤ 30 min avec véhicule hydrocureur équipé',
        price: 'Inclus dans le forfait annoncé',
      },
    ],
    localHeading: 'Rayon d’intervention autour de Bruxelles (60 km)',
    localParagraphs: [
      'Au départ de notre base centrale, nos camions hydrocureurs compacts interviennent en urgence dans les 19 communes de Bruxelles-Capitale où les maisons de maître et copropriétés combinent souvent fonte, grès et PVC.',
      'Nous couvrons également un rayon naturel de 60 km via le Ring R0 et les axes E19, E40 et E411, englobant le Brabant wallon (Waterloo, Wavre, Nivelles, Braine-l’Alleud) et la périphérie flamande (Zaventem, Vilvoorde, Dilbeek, Grimbergen, Rhode-Saint-Genèse, Halle, Tervuren).',
    ],
    faqHeading: 'Questions fréquentes sur le débouchage de canalisation',
    faqs: [
      {
        question: 'Utilisez-vous des produits chimiques lors d’un débouchage ?',
        answer:
          'Non. Nous privilégions exclusivement les procédés mécaniques et l’hydrocurage à l’eau claire sous pression, sans danger pour vos canalisations, vos fosses septiques et l’environnement.',
      },
      {
        question: 'Combien de temps dure un débouchage de canalisation ?',
        answer:
          'La grande majorité des obstructions domestiques sont éliminées en 30 à 60 minutes. Pour un réseau collectif fortement entartré, l’hydrocurage complet prend entre 60 et 90 minutes.',
      },
      {
        question: 'Que faire si le bouchon revient rapidement ?',
        answer:
          'Une récidive révèle parfois une cassure, un contre-pente ou une intrusion de racines. Nous proposons alors une inspection caméra immédiate pour identifier l’origine structurelle exacte.',
      },
    ],
    relatedSlugs: ['curage-egouts', 'inspection-camera', 'depannage-urgent'],
  },

  'debouchage-wc': {
    slug: 'debouchage-wc',
    metaTitle: 'Débouchage WC & Sanibroyeur Urgent ≤ 30 min | Turbo',
    metaDescription:
      'WC bouché ou toilette qui déborde ? Débouchage toilettes classiques, WC suspendus et sanibroyeurs sans rayure à Bruxelles et alentours dès 75 €, garantie 5 ans.',
    primaryKeyword: 'débouchage WC',
    secondaryKeywords: [
      'WC bouché urgent',
      'débouchage toilette suspendue',
      'débouchage sanibroyeur',
      'toilette qui déborde urgence',
      'impossible de déboucher les toilettes',
      'eau qui remonte WC',
    ],
    searchIntent: 'Transactionnelle & Urgence',
    h1: 'Débouchage WC : toilettes, WC suspendus et sanibroyeurs',
    heroBadge: 'WC bouché ? Arrivée ≤ 30 min · 7j/7',
    heroLead:
      'Cuvette qui menace de déborder, eau qui remonte ou chasse bloquée ? Nos techniciens assurent un débouchage WC urgent propre, rapide et sans rayure de la porcelaine, 24h/24.',
    introHeading: 'Un débouchage WC maîtrisé sans démontage ni dégâts',
    introParagraphs: [
      'Des toilettes bouchées paralysent rapidement le quotidien d’un foyer, d’un bureau ou d’un restaurant. Lorsqu’il devient impossible de déboucher les toilettes avec une simple ventouse, forcer l’évacuation avec un cintre métallique ou verser de l’acide chlorhydrique risque de rayer l’émail de la cuvette, de brûler les joints du bâti-support ou de bloquer la turbine d’un sanibroyeur.',
      'Debouchage Turbo réalise votre débouchage WC à l’aide de pompes à pression manuelles calibrées, de cannes flexibles gainées anti-rayures et, si le bouchon est logé plus loin dans la colonne de chute, d’un furet électrique ou d’un hydrocureur compact.',
      'Que vous disposiez d’un WC classique au sol, d’un WC suspendu Geberit encastré ou d’un broyeur sanitaire, nous intervenons sans démolition inutile du coffrage et rétablissons une chasse fluide dès le premier passage.',
    ],
    symptomsHeading: 'Pourquoi vos toilettes se bouchent-elles ?',
    symptomsIntro:
      'Identifier la cause du blocage permet d’appliquer la technique la plus sûre dès l’arrivée sur place.',
    symptoms: [
      {
        title: 'Accumulation de papier, excréments et lingettes',
        description:
          'Lorsque les selles ne s’évacuent pas ou que le niveau monte dès la première chasse, un amas de papier, de lingettes ou de tartre obstrue le col de cygne ou le premier coude à 90°.',
      },
      {
        title: 'Eau qui remonte ou toilette qui fait glouglou',
        description:
          'Une eau qui remonte dans la cuvette ou des gargouillements lorsque le lavabo ou la douche se vide signalent une poche d’air bloquée dans la colonne de chute ou un début d’engorgement général.',
      },
      {
        title: 'Chute accidentelle d’objet dans la cuvette',
        description:
          'Bloc désodorisant en plastique, brosse ou jouet coincé dans le siphon : une extraction mécanique évite de pousser l’objet plus loin dans la conduite.',
      },
      {
        title: 'WC suspendu, sanibroyeur ou fosse saturée',
        description:
          'Blocage de la turbine d’un sanibroyeur, chasse faible sur bâti Geberit ou fosse septique pleine empêchant l’évacuation vers la rue.',
      },
    ],
    processHeading: 'Comment nous débouchons vos toilettes en 4 étapes',
    processIntro:
      'Une méthode hygiénique et protégée pour préserver vos sols et vos sanitaires.',
    processSteps: [
      {
        step: '01',
        title: 'Protection de la zone et sécurisation',
        description:
          'Mise en place de protections au sol et arrêt de l’arrivée d’eau si la cuvette est pleine afin d’éviter tout débordement.',
      },
      {
        step: '02',
        title: 'Pompage ou extraction mécanique douce',
        description:
          'Utilisation d’une pompe à vide haute dépression ou d’une canne télescopique gainée pour déloger ou retirer le bouchon sans abîmer la céramique.',
      },
      {
        step: '03',
        title: 'Curage de la conduite d’évacuation',
        description:
          'Si le bouchon se situe dans le tuyau DN90/DN110 derrière le WC, passage de furet rotatif ou buse haute pression.',
      },
      {
        step: '04',
        title: 'Tests de chasse successifs',
        description:
          'Vérification de la vitesse d’absorption sur plusieurs chasses avec papier et contrôle de l’absence totale de fuite au pied ou au bâti.',
      },
    ],
    pricingHeading: 'Tarifs pour un débouchage WC à Bruxelles et en Wallonie',
    pricingIntro:
      'Forfaits clairs communiqués par téléphone avant le départ de notre dépanneur.',
    pricingRows: [
      {
        label: 'Débouchage WC classique (pompe / canne gainée)',
        detail: 'Bouchon localisé dans le siphon ou le premier raccordement',
        price: 'À partir de 75 € HTVA',
      },
      {
        label: 'Débouchage WC suspendu ou colonne',
        detail: 'Intervention sur conduite d’évacuation encastrée ou chute commune',
        price: 'À partir de 95 € HTVA',
      },
      {
        label: 'Débouchage & déblocage sanibroyeur',
        detail: 'Retrait de corps étranger et contrôle de l’hélice moteur',
        price: 'À partir de 110 € HTVA',
      },
      {
        label: 'Dépannage WC urgence dimanche / nuit / férié',
        detail: 'Intervention 24h/24 à Bruxelles et dans un rayon de 60 km',
        price: 'Devis annoncé avant départ',
      },
    ],
    localHeading: 'Intervention WC en urgence à Bruxelles et alentours',
    localParagraphs: [
      'Un WC bouché un dimanche ou en pleine nuit ne peut pas attendre le lundi, surtout dans un logement ne comportant qu’une seule toilette ou dans un commerce Horeca. Nos dépanneurs partent de Bruxelles pour intervenir rapidement dans les 19 communes ainsi qu’en Brabant wallon et périphérie flamande (rayon de 60 km).',
      'Nous intervenons aussi bien pour les particuliers (locataires et propriétaires) que pour les syndics d’immeubles, restaurants, bureaux et écoles.',
    ],
    faqHeading: 'Questions fréquentes sur le débouchage WC',
    faqs: [
      {
        question: 'Que faire si des toilettes sont bouchées par des excréments ou du papier ?',
        answer:
          'Ne tirez plus la chasse d’eau pour éviter le débordement. Évitez l’acide chlorhydrique qui attaque les joints et peut provoquer des projections dangereuses : une pompe à pression ou un furet gainé libère le siphon en quelques minutes.',
      },
      {
        question: 'Pourquoi ma toilette fait-elle glouglou quand je vide le lavabo ou la douche ?',
        answer:
          'Un bruit de glouglou indique qu’un bouchon partiel ralentit l’évacuation dans la colonne principale et aspire la garde d’eau des siphons. Un curage préventif évite le blocage total imminent.',
      },
      {
        question: 'Intervenez-vous pour un WC bouché un dimanche ou un jour férié ?',
        answer:
          'Oui, nos dépanneurs sont d’astreinte 7j/7 et 24h/24, dimanches et jours fériés inclus, avec annonce transparente du tarif avant départ.',
      },
      {
        question: 'Faut-il démonter mon WC suspendu pour le déboucher ?',
        answer:
          'Dans 90 % des cas, non. Nos outils flexibles gainés passent directement par le siphon de la cuvette ou par un raccord de visite sans toucher au carrelage ni au bâti-support.',
      },
      {
        question: 'Que faire quand il est impossible de déboucher les toilettes soi-même ?',
        answer:
          'Si malgré la ventouse il reste impossible de déboucher les toilettes et que l’eau qui remonte menace de déborder, le bouchon est bloqué plus loin dans la colonne de chute ou dans le sterput extérieur. Stoppez les chasses d’eau et demandez un hydrocurage haute pression.',
      },
    ],
    relatedSlugs: ['debouchage-canalisation', 'debouchage-baignoire-douche', 'depannage-urgent'],
  },

  'debouchage-evier': {
    slug: 'debouchage-evier',
    metaTitle: 'Débouchage Évier & Lavabo Sans Produit Corrosif | Turbo',
    metaDescription:
      'Évier de cuisine ou lavabo bouché ? Élimination rapide des graisses, savon et bouchons de siphon par furet ou hydrocurage à Bruxelles et alentours dès 75 €.',
    primaryKeyword: 'débouchage évier',
    secondaryKeywords: [
      'évier bouché cuisine',
      'débouchage lavabo',
      'débouchage siphon cuisine',
      'évacuation cuisine bouchée graisse',
    ],
    searchIntent: 'Transactionnelle & Urgence',
    h1: 'Débouchage Évier et Lavabo : cuisine et salle de bain',
    heroBadge: 'Intervention propre sans odeur · 7j/7',
    heroLead:
      'Eau qui stagne dans le bac, lave-vaisselle qui refoule ou évier bouché en cuisine ? Nous assurons le débouchage évier et lavabo en profondeur jusqu’à la colonne.',
    introHeading: 'Pourquoi un évier de cuisine se bouche-t-il si fréquemment ?',
    introParagraphs: [
      'Les canalisations d’évier et de lavabo ont un diamètre réduit (généralement 40 mm ou 50 mm) et subissent quotidiennement l’accumulation de graisses de cuisson, marc de café, restes alimentaires, dentifrice et cheveux. En refroidissant dans la conduite horizontale après le siphon, les huiles se solidifient contre la paroi comme de la cire.',
      'Un simple démontage du siphon sous l’évier ne suffit souvent pas lorsque le bouchon s’est formé plusieurs mètres plus loin dans le mur ou sous le plancher. Pire, les produits déboucheurs en gel à base de soude caustique restent bloqués dans l’eau stagnante, dégagent des vapeurs toxiques et peuvent souder les graisses en une masse dure.',
      'Nos techniciens réalisent un débouchage évier complet à l’aide d’un furet électrique à câble souple muni de têtes racleuses ou d’une micro-buse haute pression qui décape la graisse sur toute la longueur du tuyau.',
    ],
    symptomsHeading: 'Problèmes traités sur éviers, lavabos et appareils raccordés',
    symptomsIntro:
      'Nous intervenons sur toutes les configurations de cuisine et de salle de bain.',
    symptoms: [
      {
        title: 'Bouchon de graisse dans la conduite de cuisine',
        description:
          'L’eau met plusieurs minutes à descendre et laisse un dépôt gras au fond de la cuve en inox ou en céramique.',
      },
      {
        title: 'Refoulement du lave-vaisselle ou lave-linge',
        description:
          'Lors de la vidange de l’appareil, l’eau mousseuse remonte directement dans le bac d’évier par le siphon commun.',
      },
      {
        title: 'Lavabo et trop-plein obstrués par cheveux et savon',
        description:
          'Formation d’un bouchon compact dans le mécanisme de bonde clic-clac, le siphon ou la sortie murale de salle de bain.',
      },
      {
        title: 'Bouchon cristallisé par déboucheur chimique',
        description:
          'Dissolution mécanique sécurisée après utilisation infructueuse d’un produit du commerce qui a durci dans la tuyauterie.',
      },
    ],
    processHeading: 'Notre protocole de débouchage évier en 4 étapes',
    processIntro:
      'Un chantier propre sous votre meuble de cuisine, sans éclaboussure ni odeur résiduelle.',
    processSteps: [
      {
        step: '01',
        title: 'Démontage et nettoyage du siphon',
        description:
          'Vidange sécurisée du bac, démontage complet du siphon et des raccords de machine pour éliminer les dépôts accessibles.',
      },
      {
        step: '02',
        title: 'Curage de la canalisation horizontale',
        description:
          'Introduction d’un furet électrique rotatif ou d’une buse haute pression spéciale petit diamètre jusqu’au raccordement à la colonne.',
      },
      {
        step: '03',
        title: 'Décapage des graisses et résidus',
        description:
          'Allers-retours contrôlés avec rinçage à l’eau chaude pour décoller le biofilm et les graisses figées sur la paroi.',
      },
      {
        step: '04',
        title: 'Remontage et test d’étanchéité',
        description:
          'Remplacement des joints usés si nécessaire, test de vidange simultanée des bacs et contrôle de l’absence de suintement.',
      },
    ],
    pricingHeading: 'Tarifs pour un débouchage évier ou lavabo',
    pricingIntro:
      'Des tarifs transparents adaptés aux particuliers, colocations et cuisines professionnelles.',
    pricingRows: [
      {
        label: 'Débouchage lavabo ou petit siphon',
        detail: 'Nettoyage bonde, siphon et conduite murale proche',
        price: 'À partir de 75 € HTVA',
      },
      {
        label: 'Débouchage évier de cuisine (furet rotatif)',
        detail: 'Curage mécanique complet jusqu’à la colonne principale',
        price: 'À partir de 85 € HTVA',
      },
      {
        label: 'Hydrocurage conduite cuisine fortement graissée',
        detail: 'Décapage haute pression spécial restaurateurs & grands réseaux',
        price: 'À partir de 125 € HTVA',
      },
    ],
    localHeading: 'Intervention rapide à Bruxelles, Brabant wallon et périphérie flamande',
    localParagraphs: [
      'Nos véhicules d’intervention sillonnent en permanence les 19 communes de Bruxelles ainsi que la périphérie proche (Dilbeek, Zaventem, Waterloo, Wavre, Rhode-Saint-Genèse) pour dépanner votre évier ou lavabo sans délai.',
      'Nous travaillons également auprès des restaurants, boulangeries et cuisines collectives bruxelloises pour l’entretien régulier des évacuations et bacs à graisse.',
    ],
    faqHeading: 'Questions fréquentes sur le débouchage d’évier',
    faqs: [
      {
        question: 'Dois-je préciser si j’ai déjà versé du déboucheur chimique ?',
        answer:
          'Oui, impérativement. Signalez-le dès votre appel et au technicien à son arrivée afin qu’il porte des équipements de protection adaptés contre les projections acides ou alcalines.',
      },
      {
        question: 'Pourquoi le bouchon revient-il toujours dans ma cuisine ?',
        answer:
          'Dans les immeubles anciens, une pente trop faible ou un long tuyau de 40 mm favorise le dépôt des graisses. Un curage haute pression suivi d’un entretien à l’eau très chaude règle durablement le souci.',
      },
    ],
    relatedSlugs: ['debouchage-wc', 'debouchage-canalisation', 'reparation-plomberie'],
  },

  'depannage-urgent': {
    slug: 'depannage-urgent',
    metaTitle: 'Dépannage Débouchage Urgent 24/7 ≤ 30 min | Turbo',
    metaDescription:
      'Urgence canalisation, fuite ou WC bouché 24h/24 et 7j/7 à Bruxelles et alentours ? Arrivée en ≤ 30 min dimanches et jours fériés inclus. Appelez le 02 899 04 17.',
    primaryKeyword: 'dépannage urgent',
    secondaryKeywords: [
      'plombier déboucheur urgence',
      'débouchage 24h/24 7j/7',
      'urgence fuite canalisation nuit',
      'débouchage dimanche jour férié',
    ],
    searchIntent: 'Transactionnelle & Urgence',
    h1: 'Dépannage Urgent 24/7 : intervention en moins de 30 min',
    heroBadge: 'Astreinte réelle 24h/24 · Dimanches & Jours fériés',
    heroLead:
      'Débordement en pleine nuit, cave inondée ou égout bloqué le week-end ? Notre plombier déboucheur d’urgence démarre immédiatement vers votre adresse.',
    introHeading: 'Une vraie garde d’urgence disponible à toute heure',
    introParagraphs: [
      'Un dégât des eaux ou un refoulement d’égout ne prévient jamais et survient bien souvent en soirée, le week-end ou un jour férié. Chaque minute d’attente augmente le risque de dégradation des parquets, plinthes, plafonds voisins et installations électriques.',
      'Contrairement aux plateformes qui transfèrent vos appels vers des répondeurs, Debouchage Turbo dispose de ses propres techniciens d’astreinte basés directement dans la région bruxelloise. Dès votre appel au 02 899 04 17, vous parlez à un spécialiste capable d’évaluer l’urgence, de vous donner les premiers gestes de mise en sécurité et d’annoncer le tarif transparent avant le départ.',
      'Nos fourgons et camions hydrocureurs embarquent l’ensemble de l’outillage nécessaire pour résoudre l’urgence dès la première visite, sans devoir revenir le lendemain.',
    ],
    symptomsHeading: 'Situations prises en charge en urgence immédiate',
    symptomsIntro:
      'Appelez-nous sans attendre si vous constatez l’un des scénarios critiques suivants.',
    symptoms: [
      {
        title: 'Refoulement d’eaux noires dans l’habitation',
        description:
          'Remontée d’eau souillée par une douche, un WC ou un avaloir : arrêt du flux et rétablissement immédiat de l’évacuation.',
      },
      {
        title: 'Canalisation principale d’immeuble bloquée',
        description:
          'Intervention rapide pour les copropriétés et syndics lorsque plusieurs appartements ne peuvent plus utiliser leurs sanitaires.',
      },
      {
        title: 'Inondation de cave ou garage après orage',
        description:
          'Pompage rapide de l’eau accumulée et débouchage du clapet anti-retour ou du réseau d’évacuation pluviale.',
      },
      {
        title: 'Fuite active sur conduite d’évacuation ou raccord',
        description:
          'Colmatage provisoire ou remplacement immédiat du tronçon fissuré, siphon cassé ou joint défectueux.',
      },
    ],
    processHeading: 'Déroulement d’une intervention d’urgence 24/7',
    processIntro:
      'Réactivité maximale de votre appel téléphonique jusqu’à la remise en service.',
    processSteps: [
      {
        step: '01',
        title: 'Prise en charge immédiate au 02 899 04 17',
        description:
          'Qualification rapide du problème, conseils de coupure d’eau et confirmation immédiate du tarif applicable.',
      },
      {
        step: '02',
        title: 'Arrivée sur place en ≤ 30 minutes',
        description:
          'Déplacement du technicien le plus proche de votre commune bruxelloise avec stock complet de matériel.',
      },
      {
        step: '03',
        title: 'Résolution technique sur-le-champ',
        description:
          'Débouchage haute pression, furet mécanique, pompage ou réparation de conduite pour stopper l’urgence.',
      },
      {
        step: '04',
        title: 'Attestation et garantie 5 ans',
        description:
          'Remise d’une facture détaillée exploitable auprès de votre assurance habitation si des dégâts matériels ont eu lieu.',
      },
    ],
    pricingHeading: 'Transparence tarifaire même en urgence',
    pricingIntro:
      'Pas de mauvaise surprise sur la facture : les majorations éventuelles de nuit ou jour férié sont toujours annoncées avant notre départ.',
    pricingRows: [
      {
        label: 'Diagnostic téléphonique & conseils de mise en sécurité',
        detail: 'Disponible 24h/24 et 7j/7 sans attente',
        price: 'Gratuit',
      },
      {
        label: 'Dépannage urgence sanitaire en journée',
        detail: 'Débouchage rapide évier, WC, douche ou fuite simple',
        price: 'À partir de 75 € HTVA',
      },
      {
        label: 'Intervention urgente hydrocurage / égout',
        detail: 'Déplacement véhicule haute pression inclus dans le forfait',
        price: 'Devis clair avant départ',
      },
    ],
    localHeading: 'Dépannage urgent à Bruxelles et dans un rayon de 60 km',
    localParagraphs: [
      'Nos équipes d’astreinte couvrent les 19 communes bruxelloises en ≤ 30 min ainsi que le Brabant flamand (Zaventem, Vilvoorde, Dilbeek, Grimbergen, Halle, Tervuren) et le Brabant wallon (Waterloo, Wavre, Nivelles, Braine-l’Alleud).',
      'Depuis Bruxelles, nous rejoignons également rapidement les axes Namur, Gembloux, Charleroi, La Louvière et Leuven dans un rayon de 60 km. Chaque intervention en logement privé de plus de 10 ans bénéficie de la TVA réduite à 6 % et d’une garantie de 5 ans.',
    ],
    faqHeading: 'Questions fréquentes sur le dépannage urgent',
    faqs: [
      {
        question: 'Intervenez-vous réellement à 2h du matin ou le dimanche ?',
        answer:
          'Oui, nos équipes tournent par roulement 24 heures sur 24 et 365 jours par an, y compris le dimanche, la nuit et les jours fériés belges.',
      },
      {
        question: 'Quel délai moyen prévoir jusqu’à mon domicile à Bruxelles ?',
        answer:
          'En situation d’urgence, notre délai moyen d’arrivée est inférieur ou égal à 30 minutes dans les 19 communes bruxelloises.',
      },
      {
        question: 'Comment connaître le prix d’un dépannage urgent avant votre arrivée ?',
        answer:
          'Dès votre appel au 02 899 04 17, notre technicien établit un diagnostic rapide et vous annonce le forfait applicable par téléphone avant tout départ de camion.',
      },
    ],
    relatedSlugs: ['debouchage-canalisation', 'debouchage-wc', 'vidange-fosse-septique'],
  },

  'curage-egouts': {
    slug: 'curage-egouts',
    metaTitle: 'Curage d’Égouts Haute Pression 200 Bars | Turbo',
    metaDescription:
      'Curage d’égouts et hydrocurage haute pression 200 bars à Bruxelles et alentours. Élimination du calcaire, graisses et racines dans vos canalisations. Devis gratuit.',
    primaryKeyword: 'curage et débouchage d’égouts',
    secondaryKeywords: [
      'hydrocurage haute pression',
      'nettoyage égout haute pression',
      'curage préventif canalisation',
      'chambre de visite bouchée',
      'travaux d’égouttage',
      'nettoyage gouttières et descente pluviale',
      'curage canalisations immeuble copropriété',
    ],
    searchIntent: 'Commerciale & Locale',
    h1: 'Curage d’égouts : hydrocurage haute pression durable',
    heroBadge: 'Hydrocurage jusqu’à 200 bars · Particuliers & Syndics',
    heroLead:
      'Chambre de visite engorgée, racines dans les conduits ou entretien préventif d’immeuble ? Notre curage haute pression remet vos égouts à neuf.',
    introHeading: 'La différence entre un simple débouchage et un curage d’égouts complet',
    introParagraphs: [
      'Un débouchage ponctuel libère le passage de l’eau, mais laisse souvent des croûtes de tartre, des sédiments sablonneux ou des plaques de graisse collées sur les parois de la conduite. Au bout de quelques mois, les résidus s’y accrochent à nouveau et reforment un bouchon.',
      'Le curage d’égouts par hydrocurage haute pression propulse de l’eau claire à très haute vélocité grâce à des buses arrière orientées à 35°. La buse avance d’elle-même dans la canalisation jusqu’à 60 mètres tout en décapant à 360° la totalité du conduit en PVC, grès vitrifié ou béton.',
      'Chez Debouchage Turbo, nous assurons aussi bien le curage des canalisations d’immeuble en copropriété, le nettoyage des gouttières et de chaque descente pluviale que la préparation de vos travaux d’égouttage préventifs ou curatifs.',
    ],
    symptomsHeading: 'Quand programmer un curage haute pression des égouts ?',
    symptomsIntro:
      'Le curage est indispensable en curatif après un engorgement majeur comme en entretien préventif.',
    symptoms: [
      {
        title: 'Chambre de visite pleine ou qui déborde',
        description:
          'Le regard extérieur devant la façade ou dans le jardin retient les eaux usées avant le raccordement au collecteur communal.',
      },
      {
        title: 'Présence de racines ou d’amas de calcaire',
        description:
          'Des buses coupe-racines hydrauliques sectionnent les radicelles infiltrées par les joints sans ouvrir la tranchée.',
      },
      {
        title: 'Gouttières et descentes d’eaux pluviales obstruées',
        description:
          'Nettoyage des gouttières encombrées de feuilles et curage de chaque descente pluviale raccordée au réseau d’égouttage pour éviter l’infiltration en façade.',
      },
      {
        title: 'Curage canalisations immeuble pour copropriété et syndic',
        description:
          'Entretien périodique des collecteurs communs, colonnes de chute et regards de cave afin de prévenir tout sinistre collectif en copropriété.',
      },
    ],
    processHeading: 'Notre procédure d’hydrocurage en 4 étapes',
    processIntro:
      'Une remise en état complète de votre réseau d’égouttage privé jusqu’à la voirie.',
    processSteps: [
      {
        step: '01',
        title: 'Ouverture et inspection des regards de visite',
        description:
          'Vérification du sens d’écoulement, du niveau d’eau dans le sterput et du diamètre des conduites.',
      },
      {
        step: '02',
        title: 'Sélection de la buse hydrodynamique adaptée',
        description:
          'Choix entre buse de curage rotative, buse perceuse ou coupe-racines selon le type de dépôt constaté.',
      },
      {
        step: '03',
        title: 'Hydrocurage haute pression 150 à 200 bars',
        description:
          'Décapage complet de la paroi interne et évacuation des sédiments vers le collecteur ou aspiration par camion.',
      },
      {
        step: '04',
        title: 'Contrôle du débit et rapport d’entretien',
        description:
          'Vérification de la fluidité de l’égouttage et remise d’une attestation pour copropriétés ou assurances.',
      },
    ],
    pricingHeading: 'Tarifs indicatifs pour le curage d’égouts et de gouttières',
    pricingIntro:
      'Devis personnalisé gratuit pour les syndics, copropriétés et professionnels.',
    pricingRows: [
      {
        label: 'Curage haute pression maison unifamiliale',
        detail: 'Nettoyage conduite principale et chambre de visite jusqu’à 20 m',
        price: 'À partir de 120 € HTVA',
      },
      {
        label: 'Nettoyage & débouchage gouttières / descentes pluviales',
        detail: 'Retrait des feuilles, mousses et curage du pied de descente',
        price: 'À partir de 95 € HTVA',
      },
      {
        label: 'Curage colonne & contrat copropriété / syndic',
        detail: 'Hydrocurage des collecteurs communs avec rapport annuel ACP',
        price: 'Sur devis gratuit',
      },
      {
        label: 'Coupe-racines hydraulique haute pression',
        detail: 'Élimination de racines infiltrées avec contrôle visuel',
        price: 'À partir de 160 € HTVA',
      },
    ],
    localHeading: 'Curage d’égouts à Bruxelles et dans un rayon de 60 km',
    localParagraphs: [
      'À Bruxelles et dans les localités voisines du Brabant wallon et du Brabant flamand, de nombreux quartiers disposent de canalisations en grès raccordées à des chambres de visite en brique ou béton. Nos techniciens adaptent la pression de travail pour décaper efficacement ces réseaux sans fragiliser les joints anciens.',
      'Nous intervenons le jour même sur Bruxelles-Capitale et dans un rayon de 60 km pour les particuliers, syndics de copropriétés, gérants d’immeubles et commerces.',
    ],
    faqHeading: 'Questions fréquentes sur le curage d’égouts',
    faqs: [
      {
        question: 'L’hydrocurage risque-t-il d’abîmer mes vieux tuyaux ?',
        answer:
          'Non, nos opérateurs règlent la pression en bars selon l’état et le matériau de la canalisation (grès, fonte ou PVC) afin d’assurer un nettoyage sûr et efficace.',
      },
      {
        question: 'Assurez-vous le nettoyage des gouttières et descentes pluviales bouchées ?',
        answer:
          'Oui, nous nettoyons les gouttières obstruées et hydrocurons les tuyaux de descente d’eau de pluie jusqu’au raccordement d’égout ou à la citerne.',
      },
      {
        question: 'Proposez-vous des contrats d’entretien pour copropriétés et syndics ?',
        answer:
          'Oui, nous établissons des contrats annuels ou semestriels pour les syndics et restaurants à Bruxelles et alentours, incluant curage préventif et intervention prioritaire.',
      },
    ],
    relatedSlugs: ['debouchage-sterput', 'inspection-camera', 'chemisage-reparation-egouts'],
  },

  'inspection-camera': {
    slug: 'inspection-camera',
    metaTitle: 'Inspection Caméra Canalisation Bruxelles | Debouchage Turbo',
    metaDescription:
      'Inspection caméra de canalisation à Bruxelles. Localisez fissures, bouchons récurrents, racines et contre-pentes sans casser vos sols. Rapport vidéo complet.',
    primaryKeyword: 'inspection caméra de canalisation',
    secondaryKeywords: [
      'caméra égout Bruxelles',
      'passage caméra canalisation prix',
      'recherche fuite canalisation encastrée',
      'détection de fuites canalisation enterrée',
      'détection racines égout',
    ],
    searchIntent: 'Diagnostic & Technique',
    h1: 'Inspection Caméra de Canalisation à Bruxelles : diagnostic vidéo HD',
    heroBadge: 'Caméra endoscopique HD + Sonde de repérage',
    heroLead:
      'Bouchons à répétition, humidité suspecte ou achat immobilier ? Visualisez l’intérieur exact de chaque canalisation enterrée sans démolir ni creuser inutilement.',
    introHeading: 'Pourquoi réaliser une inspection caméra de vos canalisations ?',
    introParagraphs: [
      'Lorsqu’une canalisation se bouche régulièrement malgré plusieurs passages de furet, ou lorsqu’une trace d’humidité apparaît le long d’un mur porteur, casser le carrelage ou creuser le jardin à l’aveugle coûte cher et génère des travaux lourds.',
      'L’inspection caméra endoscopique permet d’explorer jusqu’à 60 mètres de canalisation enterrée (diamètres de 40 mm à 300 mm) en direct sur écran haute définition. La tête de caméra orientable, dotée d’un éclairage LED puissant et d’un compteur métrique, assure la détection de fuites, d’écrasement de tuyau, de joint déboîté, de racines, de contre-pente ou d’amas de calcaire.',
      'Grâce à l’émetteur radio intégré dans la tête de la caméra, notre technicien localise depuis la surface l’endroit exact et la profondeur à laquelle se trouve l’anomalie, vous faisant économiser des milliers d’euros en terrassement.',
    ],
    symptomsHeading: 'Dans quels cas demander un passage caméra ?',
    symptomsIntro:
      'Un diagnostic vidéo s’impose aussi bien en dépannage qu’en prévention immobilière.',
    symptoms: [
      {
        title: 'Engorgements récurrents sans raison apparente',
        description:
          'Vérification de la pente d’écoulement et détection d’un affaissement de conduite ou d’un raccord mal emboîté.',
      },
      {
        title: 'Dossier sinistre pour votre assurance habitation',
        description:
          'Preuve vidéo objective et rapport illustré démontrant une cassure souterraine, un affaissement ou une fuite sur canalisation encastrée.',
      },
      {
        title: 'Diagnostic assainissement avant achat immobilier',
        description:
          'Contrôle complet de l’état du réseau d’égouttage d’une maison à Bruxelles ou en Wallonie avant signature du compromis ou pose d’une terrasse.',
      },
      {
        title: 'Détection de fuites sur canalisation enterrée',
        description:
          'Repérage par sonde de détection de fuites sur canalisation enterrée, d’un raccord déboîté ou d’un regard caché sous une dalle sans sondage destructif.',
      },
    ],
    processHeading: 'Déroulement de notre inspection caméra en 4 étapes',
    processIntro:
      'Une prestation technique précise livrée avec support vidéo exploitable.',
    processSteps: [
      {
        step: '01',
        title: 'Préparation de l’accès au conduit',
        description:
          'Si la conduite est encore obstruée, un curage préalable garantit une visibilité parfaite de la paroi par l’objectif.',
      },
      {
        step: '02',
        title: 'Exploration vidéo haute définition',
        description:
          'Introduction de la caméra poussée avec visualisation en direct sur moniteur HD et mesure précise de la distance parcourue.',
      },
      {
        step: '03',
        title: 'Repérage au sol par sonde radio',
        description:
          'Marquage en surface de la position exacte et de la profondeur de toute cassure, fuite, jonction ou regard dissimulé.',
      },
      {
        step: '04',
        title: 'Remise du rapport et vidéo complète',
        description:
          'Transfert de l’enregistrement vidéo et recommandations techniques claires pour assurance, propriétaire ou chemisage.',
      },
    ],
    pricingHeading: 'Tarifs pour une inspection caméra à Bruxelles et en Wallonie',
    pricingIntro:
      'Tarification claire incluant la mise à disposition du fichier vidéo.',
    pricingRows: [
      {
        label: 'Inspection caméra canalisation domestique',
        detail: 'Exploration jusqu’à 20 mètres avec visionnage en direct',
        price: 'À partir de 110 € HTVA',
      },
      {
        label: 'Inspection caméra + localisation sonde / détection fuite',
        detail: 'Traçage complet du réseau enterré et marquage au sol sans casse',
        price: 'À partir de 145 € HTVA',
      },
      {
        label: 'Rapport écrit détaillé pour assurance (sinistre) ou achat',
        detail: 'Document illustré avec photos horodatées et fichier vidéo HD',
        price: 'Inclus ou option 35 € HTVA',
      },
    ],
    localHeading: 'Diagnostic vidéo des réseaux à Bruxelles et alentours',
    localParagraphs: [
      'Debouchage Turbo réalise des inspections caméra pour particuliers, acheteurs immobiliers, architectes, experts en sinistres et syndics à Bruxelles et dans un rayon de 60 km (Brabant wallon, Brabant flamand et axes proches).',
      'Nos rapports détaillés sont reconnus par les compagnies d’assurances belges dans le cadre de déclarations de sinistre et de recherches de fuites sur canalisations encastrées.',
    ],
    faqHeading: 'Questions fréquentes sur l’inspection caméra',
    faqs: [
      {
        question: 'Le rapport d’inspection caméra est-il accepté par mon assurance en cas de sinistre ?',
        answer:
          'Oui. Nous fournissons un rapport technique illustré accompagné de l’enregistrement vidéo horodaté localisant la cassure ou la fuite au centimètre près, conforme aux exigences des experts en assurance belges.',
      },
      {
        question: 'Proposez-vous un diagnostic d’égout avant l’achat d’une maison ?',
        answer:
          'Oui, un passage caméra pré-achat permet de vérifier l’absence de tuyau en grès effondré, de contre-pente ou d’intrusion de racines avant de vous engager.',
      },
      {
        question: 'Faut-il que la canalisation soit débouchée avant le passage caméra ?',
        answer:
          'Oui, dans une conduite pleine d’eau boueuse la caméra ne voit que la surface du bouchon. Nous effectuons d’abord le débouchage pour obtenir une image nette de la paroi.',
      },
    ],
    relatedSlugs: ['chemisage-reparation-egouts', 'curage-egouts', 'debouchage-canalisation'],
  },

  'reparation-plomberie': {
    slug: 'reparation-plomberie',
    metaTitle: 'Réparation Plomberie Générale Garantie 5 Ans | Turbo',
    metaDescription:
      'Réparation de canalisations, remplacement de siphons, pose de clapet anti-retour et plomberie générale à Bruxelles et alentours (rayon 60 km). Garantie 5 ans.',
    primaryKeyword: 'réparation plomberie générale',
    secondaryKeywords: [
      'réparation plomberie garantie 5 ans',
      'remplacement tuyau évacuation',
      'pose clapet anti-retour',
      'réparation fuite siphon',
    ],
    searchIntent: 'Commerciale & Locale',
    h1: 'Réparation Plomberie Générale : siphons, conduites & clapets',
    heroBadge: 'Travail garanti 5 ans · Pièces certifiées',
    heroLead:
      'Tuyau fissuré, siphon qui fuit, douche à l’italienne mal évacuée ou besoin d’un clapet anti-retour ? Nos techniciens réparent et sécurisent vos évacuations.',
    introHeading: 'Des réparations sanitaires durables après diagnostic',
    introParagraphs: [
      'Un débouchage réussi met parfois en évidence un défaut matériel sous-jacent : siphon fendu, raccord PVC décollé, conduite en plomb ou fonte percée par la corrosion, ou absence de clapet anti-retour exposant votre sous-sol aux remontées d’égouts lors de fortes pluies.',
      'Plutôt que de faire appel à deux prestataires différents, Debouchage Turbo prend directement en charge le remplacement des tronçons défectueux, la réfection des pentes d’évacuation, la pose de nouvelles bondes de douche et l’installation de clapets anti-retour homologués.',
      'Nous utilisons exclusivement des matériaux conformes aux normes belges et européennes (PVC épais, multicouche, laiton et joints haute tenue) pour garantir une étanchéité parfaite durant au moins 5 ans.',
    ],
    symptomsHeading: 'Interventions de réparation et prévention réalisées',
    symptomsIntro:
      'Des solutions ciblées pour fiabiliser vos installations sanitaires sur le long terme.',
    symptoms: [
      {
        title: 'Remplacement de siphon, bonde et vidage',
        description:
          'Changement rapide de siphons d’évier, douche ou baignoire fuyards, fissurés ou devenus inaccessibles.',
      },
      {
        title: 'Pose de clapet anti-retour sur égout',
        description:
          'Protection efficace de vos caves, souplex et rez-de-chaussée contre les refoulements lors des orages.',
      },
      {
        title: 'Réfection de tronçon d’évacuation percé',
        description:
          'Découpe et remplacement propre de tuyaux cassés, affaissés ou corrodés en PVC ou fonte.',
      },
      {
        title: 'Réparation de fuite d’eau sur raccord et vanne',
        description:
          'Remplacement de robinets d’arrêt, flexibles tressés, joints de bride et mécanismes de chasse.',
      },
    ],
    processHeading: 'Notre démarche de réparation en 4 étapes',
    processIntro:
      'Un chantier soigné, conforme et accompagné d’une garantie de 5 ans.',
    processSteps: [
      {
        step: '01',
        title: 'Inspection et devis détaillé',
        description:
          'Évaluation précise de la fuite ou de l’élément endommagé avec proposition de la solution la plus durable.',
      },
      {
        step: '02',
        title: 'Remplacement aux normes',
        description:
          'Dépose de la pièce usée et pose de conduits ou raccords neufs en respectant la pente réglementaire d’écoulement.',
      },
      {
        step: '03',
        title: 'Mise en eau sous pression et contrôle',
        description:
          'Tests prolongés de débit et d’étanchéité sur chaque soudure, manchon ou joint.',
      },
      {
        step: '04',
        title: 'Nettoyage et garantie 5 ans',
        description:
          'Remise en propreté immédiate des lieux et couverture de 5 ans sur pièces et main-d’œuvre.',
      },
    ],
    pricingHeading: 'Transparence des prix pour vos réparations sanitaires',
    pricingIntro:
      'Devis gratuit et détaillé pour tout remplacement de conduite ou installation de clapet.',
    pricingRows: [
      {
        label: 'Remplacement de siphon ou flexible avec joints',
        detail: 'Évier, lavabo ou raccordement machine à laver',
        price: 'À partir de 85 € HTVA',
      },
      {
        label: 'Remplacement tronçon de conduite d’évacuation',
        detail: 'Selon diamètre, accessibilité et longueur à remplacer',
        price: 'Sur devis gratuit',
      },
      {
        label: 'Installation de clapet anti-retour certifié',
        detail: 'Pose en regard ou sur conduite principale DN110/DN125',
        price: 'Sur devis gratuit',
      },
    ],
    localHeading: 'Plomberie et réparation de conduites à Bruxelles et alentours',
    localParagraphs: [
      'Nos équipes interviennent à Bruxelles-Capitale et dans un rayon de 60 km (Brabant wallon, périphérie flamande) aussi bien pour une petite réparation de siphon en urgence que pour la remise en conformité complète des évacuations d’une salle de bain ou d’une cave.',
      'Avant chaque remplacement de tronçon ou pose de clapet anti-retour certifié, nous vérifions la pente d’écoulement et l’étanchéité de la jonction jusqu’à la chambre de visite avec garantie de 5 ans pièces et main-d’œuvre.',
    ],
    faqHeading: 'Questions fréquentes sur la réparation de plomberie',
    faqs: [
      {
        question: 'Un clapet anti-retour empêche-t-il vraiment l’inondation de ma cave ?',
        answer:
          'Oui, un clapet anti-retour correctement dimensionné et entretenu se ferme automatiquement dès que le niveau de l’égout public monte, bloquant tout refoulement vers vos sanitaires bas.',
      },
      {
        question: 'Vos réparations sont-elles garanties ?',
        answer:
          'Oui, toutes nos interventions de réparation de conduites et de plomberie bénéficient de notre garantie de 5 ans pièces et main-d’œuvre.',
      },
      {
        question: 'La TVA réduite à 6 % s’applique-t-elle sur vos réparations sanitaires en Belgique ?',
        answer:
          'Oui. Pour toute habitation privée de plus de 10 ans en Belgique, nos réparations de conduites, remplacements de siphons et poses de clapets anti-retour bénéficient directement du taux de TVA réduit à 6 % sur simple attestation.',
      },
    ],
    relatedSlugs: ['inspection-camera', 'debouchage-evier', 'debouchage-canalisation'],
  },

  'vidange-fosse-septique': {
    slug: 'vidange-fosse-septique',
    metaTitle: 'Vidange & Pose Fosse Septique Bruxelles & Alentours | Turbo',
    metaDescription:
      'Vidange de fosse septique (1 à 10 m³), vidange dégraisseur, pose et raccordement dans un rayon de 60 km autour de Bruxelles. Certificat agréé.',
    primaryKeyword: 'vidange fosse septique',
    secondaryKeywords: [
      'vidange fosse septique prix m3',
      'pose fosse septique wallonie',
      'raccordement fosse septique',
      'vidange de dégraisseurs et bac à graisse',
    ],
    searchIntent: 'Commerciale & Locale',
    h1: 'Vidange, Pose & Raccordement de Fosse Septique à Bruxelles et Alentours',
    heroBadge: 'Camion hydrocureur · Vidange agréée 1 à 10 m³',
    heroLead:
      'Fosse septique saturée, dégraisseur obstrué ou projet de pose et raccordement de fosse septique ? Pompage intégral, vidange de dégraisseurs et évacuation en centre agréé.',
    introHeading: 'Vidange, entretien du dégraisseur et pose conforme en Wallonie et à Bruxelles',
    introParagraphs: [
      'Avec les années, les matières solides et les graisses s’accumulent au fond et en surface de votre fosse septique jusqu’à dépasser 50 % du volume utile. Lorsque la couche de boue atteint la conduite de sortie ou le préfiltre, elle colmate le dégraisseur ou l’égouttage, provoquant des refoulements dans la maison et de fortes nuisances olfactives.',
      'Une vidange fosse septique effectuée tous les 3 à 4 ans prolonge la durée de vie de votre installation. Debouchage Turbo intervient avec des camions hydrocureurs combinés pour aspirer les boues (de 1 m³ à plus de 10 m³), assurer la vidange de dégraisseurs et nettoyer sous haute pression les parois, le préfiltre et les tuyaux d’entrée/sortie.',
      'Nous accompagnons également les propriétaires en Wallonie et en périphérie bruxelloise pour la pose, le remplacement et le raccordement de fosse septique ou de micro-station d’épuration, avec remise systématique du certificat officiel de vidange et de traitement.',
    ],
    symptomsHeading: 'Interventions sur fosse septique, dégraisseur et égouttage',
    symptomsIntro:
      'Des solutions complètes du pompage d’urgence jusqu’à l’installation et au raccordement.',
    symptoms: [
      {
        title: 'Vidange de fosse septique et de dégraisseurs saturés',
        description:
          'Pompage complet des boues et croûtes flottantes dans votre fosse septique et vidange de dégraisseurs avec nettoyage haute pression du préfiltre.',
      },
      {
        title: 'Pose et remplacement de fosse septique',
        description:
          'Installation de cuve en béton ou polyéthylène dimensionnée selon la taille du foyer et conforme aux normes environnementales wallonnes.',
      },
      {
        title: 'Raccordement fosse septique et égouttage',
        description:
          'Raccordement étanche de la conduite d’amenée maison, ventilation haute, dégraisseur et évacuation vers le champ d’épandage ou l’égout communal.',
      },
      {
        title: 'Certificat officiel pour vente ou contrôle communal',
        description:
          'Remise d’une attestation agréée précisant le volume extrait en m³ et l’élimination en station d’épuration.',
      },
    ],
    processHeading: 'Notre intervention de vidange en 4 étapes',
    processIntro:
      'Une opération propre, maîtrisée et respectueuse des normes environnementales belges.',
    processSteps: [
      {
        step: '01',
        title: 'Localisation et ouverture des trappes',
        description:
          'Accès sécurisé au regard de la fosse septique ou du dégraisseur et contrôle de l’état du préfiltre.',
      },
      {
        step: '02',
        title: 'Pompage complet des boues et croûtes',
        description:
          'Aspiration puissante des boues de fond, liquides et graisses flottantes par flexible étanche jusqu’à 50 mètres du camion.',
      },
      {
        step: '03',
        title: 'Curage des parois et des canalisations reliées',
        description:
          'Rinçage haute pression des parois, du té de sortie et débouchage préventif des tuyaux d’entrée et de trop-plein.',
      },
      {
        step: '04',
        title: 'Remise en eau & certificat de traitement',
        description:
          'Apport d’eau claire pour relancer l’équilibre biologique et délivrance du bordereau officiel de dépôt en centre agréé.',
      },
    ],
    pricingHeading: 'Tarifs vidange fosse septique par volume (m³) et dégraisseur',
    pricingIntro:
      'Tarifs transparents incluant pompage, curage et frais de traitement en centre agréé.',
    pricingRows: [
      {
        label: 'Vidange fosse septique jusqu’à 3 m³ (3 000 L)',
        detail: 'Pompage complet, rinçage haute pression et certificat agréé',
        price: 'À partir de 165 € HTVA',
      },
      {
        label: 'Vidange fosse grande capacité (3 à 6 m³)',
        detail: 'Maisons multifamiliales ou fosses septiques grand volume',
        price: 'À partir de 210 € HTVA',
      },
      {
        label: 'Forfait vidange fosse septique + dégraisseur / bac à graisse',
        detail: 'Pompage combiné et dégraissage haute pression des conduites',
        price: 'À partir de 245 € HTVA',
      },
      {
        label: 'Nettoyage citerne eau de pluie',
        detail: 'Vidange des dépôts, brossage haute pression et désinfection',
        price: 'À partir de 155 € HTVA',
      },
      {
        label: 'Pose & raccordement de fosse septique',
        detail: 'Étude sur site, terrassement, pose cuve et raccordement complet',
        price: 'Sur devis gratuit',
      },
    ],
    localHeading: 'Vidange et pose de fosse septique autour de Bruxelles (60 km)',
    localParagraphs: [
      'Nos camions hydrocureurs sillonnent quotidiennement le Brabant wallon (Wavre, Waterloo, Nivelles, Grez-Doiceau, Chaumont-Gistoux), la périphérie flamande (Dilbeek, Rhode-Saint-Genèse, Overijse, Tervuren, Grimbergen, Beersel), les axes proches de Wallonie et les communes vertes de Bruxelles (Uccle, Watermael-Boitsfort, Auderghem, Anderlecht).',
      'Nos tuyaux d’aspiration grande longueur atteignent sans difficulté les fosses et dégraisseurs situés à l’arrière d’une maison mitoyenne ou au fond d’un jardin sans abîmer vos allées.',
    ],
    faqHeading: 'Questions fréquentes sur la fosse septique et le dégraisseur',
    faqs: [
      {
        question: 'Quel est le prix d’une vidange de fosse septique et bac à graisse en Belgique ?',
        answer:
          'Pour une fosse standard jusqu’à 3 m³, le tarif démarre à 165 € HTVA. Le forfait combiné vidange fosse septique + dégraisseur ou bac à graisse démarre à 245 € HTVA, attestation agréée incluse.',
      },
      {
        question: 'Réalisez-vous aussi la pose et le raccordement d’une nouvelle fosse septique ?',
        answer:
          'Oui, nos équipes assurent le remplacement, la pose et le raccordement complet de fosses septiques et dégraisseurs en Wallonie et en périphérie bruxelloise sur devis gratuit.',
      },
      {
        question: 'À quelle fréquence faut-il vidanger une fosse septique et un dégraisseur ?',
        answer:
          'Il est conseillé de vidanger une fosse septique tous les 3 à 4 ans et de nettoyer le dégraisseur tous les 12 à 24 mois pour éviter le colmatage des conduites.',
      },
    ],
    relatedSlugs: ['debouchage-sterput', 'curage-egouts', 'chemisage-reparation-egouts'],
  },

  'debouchage-sterput': {
    slug: 'debouchage-sterput',
    metaTitle: 'Débouchage Sterput, Chambre de Visite & Bac à Graisse | Turbo',
    metaDescription:
      'Sterput bouché, odeur d’égout ou bac à graisse saturé à Bruxelles et en Wallonie ? Nettoyage haute pression de sterput, avaloir et chambre de visite dès 95 €.',
    primaryKeyword: 'débouchage sterput',
    secondaryKeywords: [
      'nettoyer sterput extérieur',
      'débouchage chambre de visite',
      'nettoyage et débouchage bac à graisse bruxelles',
      'curage avaloir',
      'sterput extérieur ou sterpute',
    ],
    searchIntent: 'Commerciale & Locale',
    h1: 'Débouchage de Sterput, Chambre de Visite et Bac à Graisse',
    heroBadge: 'Nettoyage complet siphon de cour, avaloir & Horeca',
    heroLead:
      'Eau qui déborde par le sterput extérieur de la cour, mauvaise odeur persistante en cave ou bac à graisse saturé ? Nettoyage haute pression et pompage sur place dès 95 € HTVA.',
    introHeading: 'Qu’est-ce qu’un sterput et pourquoi faut-il le curer régulièrement ?',
    introParagraphs: [
      'En Belgique, un sterput extérieur ou de cave — parfois orthographié sterpute ou sterfput dans le langage courant — joue le rôle essentiel de coupe-odeur entre les évacuations de votre maison et le réseau d’égouttage public. Grâce à sa cloche immergée, l’eau retenue au fond bloque la remontée des gaz d’égout tout en retenant les boues, feuilles, graisses et sédiments.',
      'Lorsque le sterput, le curage d’avaloir de garage ou le débouchage d’une chambre de visite bouchée tarde trop, la cloche se colmate ou se désamorce : l’eau de pluie ou des sanitaires refoule dans la cour, le sous-sol ou la buanderie, et des odeurs nauséabondes envahissent l’habitation.',
      'Debouchage Turbo réalise le nettoyage et le débouchage du bac à graisse à Bruxelles, du sterput extérieur, de l’avaloir et de la chambre de visite par aspiration des boues et hydrocurage haute pression à 200 bars jusqu’au collecteur de rue.',
    ],
    symptomsHeading: 'Signes qu’un nettoyage de sterput ou bac à graisse est nécessaire',
    symptomsIntro:
      'Intervenir dès les premiers symptômes évite le refoulement d’eaux usées en sous-sol et la fermeture sanitaire d’une cuisine professionnelle.',
    symptoms: [
      {
        title: 'Sterput qui déborde dans la cour ou la cave',
        description:
          'Lorsqu’une machine à laver vidange ou en cas d’averse, le niveau monte par la grille du sterput : la sortie vers l’égout ou la cloche est obstruée.',
      },
      {
        title: 'Remontées d’odeurs d’égout tenaces',
        description:
          'Un sterput encrassé ou dont la cloche est déplacée/asséchée laisse passer les gaz malodorants dans la maison ou le hall d’immeuble.',
      },
      {
        title: 'Chambre de visite ou avaloir rempli de boues et graisses',
        description:
          'Accumulation de sédiments, feuilles mortes ou graisses figées bloquant la circulation vers l’égout communal.',
      },
      {
        title: 'Bac à graisse Horeca saturé (restaurants, friteries)',
        description:
          'Formation d’une croûte épaisse de graisses alimentaires menaçant d’obstruer toute la colonne cuisine et nécessitant une vidange avec attestation.',
      },
    ],
    processHeading: 'Notre protocole de nettoyage de sterput en 4 étapes',
    processIntro:
      'Une remise à neuf complète du regard, de la cloche anti-odeurs et de la conduite aval.',
    processSteps: [
      {
        step: '01',
        title: 'Ouverture de la trappe et retrait de la cloche',
        description:
          'Démontage de la grille du sterput ou du tampon de chambre de visite et vérification de l’intégrité du siphon coupe-odeur.',
      },
      {
        step: '02',
        title: 'Pompage des boues, graisses et sédiments',
        description:
          'Extraction complète des dépôts accumulés au fond du regard ou du bac à graisse pour retrouver la capacité utile.',
      },
      {
        step: '03',
        title: 'Hydrocurage haute pression vers l’égout',
        description:
          'Passage de buse rotative jusqu’à 200 bars dans la conduite reliant le sterput ou la chambre de visite au collecteur de voirie.',
      },
      {
        step: '04',
        title: 'Remise en eau et test d’étanchéité anti-odeur',
        description:
          'Nettoyage de la cloche, remplissage en eau claire pour rétablir la garde hydraulique et test d’écoulement à plein débit.',
      },
    ],
    pricingHeading: 'Tarifs pour débouchage sterput, chambre de visite & bac à graisse',
    pricingIntro:
      'Forfaits transparents pour particuliers, copropriétés et établissements Horeca.',
    pricingRows: [
      {
        label: 'Débouchage & nettoyage complet d’un sterput',
        detail: 'Curage de la cuve, cloche coupe-odeur et évacuation aval',
        price: 'À partir de 95 € HTVA',
      },
      {
        label: 'Curage chambre de visite ou avaloir de garage',
        detail: 'Hydrocurage haute pression du regard jusqu’à l’égout public',
        price: 'À partir de 120 € HTVA',
      },
      {
        label: 'Vidange & nettoyage bac à graisse (particulier / Horeca)',
        detail: 'Pompage des graisses figées, rinçage haute pression et attestation',
        price: 'À partir de 145 € HTVA',
      },
    ],
    localHeading: 'Intervention sterput et bac à graisse à Bruxelles et alentours',
    localParagraphs: [
      'À Bruxelles, presque toutes les maisons mitoyennes anciennes disposent d’un sterput en cour arrière ou en cave. Nos camions compacts interviennent dans les 19 communes pour nettoyer rapidement vos regards et supprimer définitivement les odeurs d’égout.',
      'Nous assurons également l’entretien périodique des bacs à graisse pour restaurants, hôtels, cantines et commerces alimentaires dans un rayon de 60 km autour de Bruxelles (Brabant wallon, Brabant flamand et grands axes).',
    ],
    faqHeading: 'Questions fréquentes sur le sterput et le bac à graisse',
    faqs: [
      {
        question: 'Comment nettoyer un sterput et supprimer les odeurs d’égout ?',
        answer:
          'Retirez la grille, vérifiez que la cloche coupe-odeur est bien en place et remplie d’eau propre. Si l’eau reste noire ou ne s’écoule plus vers la rue, un hydrocurage haute pression de la conduite aval est indispensable.',
      },
      {
        question: 'À quelle fréquence faut-il vidanger un bac à graisse à Bruxelles ?',
        answer:
          'Pour un particulier, un nettoyage tous les 1 à 2 ans suffit. Dans un restaurant ou un commerce Horeca, la vidange et le curage du bac à graisse sont recommandés tous les 3 à 6 mois.',
      },
      {
        question: 'Quelle est la différence entre un sterput et une chambre de visite ?',
        answer:
          'Le sterput est équipé d’un siphon (cloche) destiné à stopper les odeurs tout en recueillant l’eau de sol ou de cour, tandis que la chambre de visite offre un accès direct aux canalisations d’égouttage pour inspection et curage.',
      },
    ],
    relatedSlugs: ['curage-egouts', 'vidange-fosse-septique', 'inspection-camera'],
  },

  'debouchage-baignoire-douche': {
    slug: 'debouchage-baignoire-douche',
    metaTitle: 'Débouchage Baignoire & Douche Italienne Dès 75 € | Turbo',
    metaDescription:
      'Baignoire ou douche bouchée ? Débouchage rapide de bonde, siphon encastré et douche à l’italienne à Bruxelles et alentours sans produit corrosif. Dès 75 € HTVA.',
    primaryKeyword: 'débouchage baignoire et douche',
    secondaryKeywords: [
      'déboucher baignoire',
      'débouchage baignoire douche',
      'débouchage douche italienne bouchée',
      'comment déboucher une baignoire rapidement sans trappe',
    ],
    searchIntent: 'Transactionnelle & Urgence',
    h1: 'Débouchage Baignoire et Douche à l’Italienne dès 75 €',
    heroBadge: 'Sans casse · Respect total du PVC et des receveurs',
    heroLead:
      'Eau qui stagne aux chevilles sous la douche ou baignoire impossible à vider sans trappe de visite ? Nous libérons la bonde et la conduite dès 75 € HTVA.',
    introHeading: 'Pourquoi les évacuations de baignoire et de douche sont-elles si délicates ?',
    introParagraphs: [
      'Les canalisations de baignoire et de douche à l’italienne comptent parmi les plus difficiles à dégorger soi-même : la bonde est souvent dépourvue de trappe d’accès, le siphon extra-plat est scellé sous le receveur et le tuyau d’évacuation (diamètre 40 mm) court à l’horizontale sous la chape.',
      'À l’intérieur, le mélange de cheveux, résidus de savon gras, gels douche et calcaire forme rapidement un bouchon feutré très dense. Verser de la soude caustique ou de l’acide chlorhydrique dans cette eau stagnante risque de brûler les joints du siphon encastré et de provoquer une fuite invisible chez le voisin du dessous.',
      'Debouchage Turbo intervient avec des pompes à dépression calibrées et des furets rotatifs à tête souple gainée qui franchissent les coudes serrés sans déboîter le siphon et évacuent intégralement l’amas de cheveux et de savon.',
    ],
    symptomsHeading: 'Problèmes traités sur baignoires et douches',
    symptomsIntro:
      'Intervention sans démontage de tablier carrelé ni abîmer l’émail ou l’acrylique.',
    symptoms: [
      {
        title: 'Baignoire sans trappe d’accès complètement bloquée',
        description:
          'Extraction mécanique par l’orifice de bonde ou le trop-plein grâce à des cannes flexibles spéciales petit diamètre.',
      },
      {
        title: 'Douche à l’italienne et caniveau qui débordent',
        description:
          'Nettoyage complet de la rigole, du siphon extra-plat et curage du tuyau encastré dans la chape sans soulever le carrelage.',
      },
      {
        title: 'Eau de douche qui remonte par l’évier ou le WC voisin',
        description:
          'Signe que le bouchon se trouve à la jonction avec la colonne principale : hydrocurage basse section jusqu’au collecteur.',
      },
      {
        title: 'Odeurs d’égout persistantes par la bonde de douche',
        description:
          'Élimination des dépôts organiques collés sur les parois et rétablissement d’une garde d’eau propre dans le siphon.',
      },
    ],
    processHeading: 'Notre méthode de débouchage baignoire & douche en 4 étapes',
    processIntro:
      'Une intervention rapide, propre et sans aucun produit chimique corrosif.',
    processSteps: [
      {
        step: '01',
        title: 'Démontage soigneux de la grille ou bonde siphoïde',
        description:
          'Retrait manuel des cheveux et résidus accessibles autour du panier de bonde sans rayer la robinetterie ni l’émail.',
      },
      {
        step: '02',
        title: 'Débouchage mécanique ou par dépression contrôlée',
        description:
          'Obturation du trop-plein et utilisation d’une pompe haute dépression ou d’un furet souple adapté aux siphons extra-plats.',
      },
      {
        step: '03',
        title: 'Curage complet de la conduite DN40/50',
        description:
          'Passage rotatif jusqu’à la colonne de chute pour éliminer le film de savon et empêcher toute récidive rapide.',
      },
      {
        step: '04',
        title: 'Test de vidange plein bac et contrôle d’étanchéité',
        description:
          'Remplissage complet de la baignoire ou du receveur et test d’absorption à plein débit avec vérification des joints.',
      },
    ],
    pricingHeading: 'Tarifs pour un débouchage baignoire ou douche',
    pricingIntro:
      'Forfaits transparents sans surprise, même pour les douches à l’italienne encastrées.',
    pricingRows: [
      {
        label: 'Débouchage douche ou baignoire (siphon & bonde)',
        detail: 'Extraction cheveux/savon par pompe à pression ou furet manuel',
        price: 'À partir de 75 € HTVA',
      },
      {
        label: 'Débouchage douche à l’italienne ou conduite encastrée',
        detail: 'Curage rotatif ou micro-buse haute pression jusqu’à la colonne',
        price: 'À partir de 95 € HTVA',
      },
      {
        label: 'Remplacement de bonde ou siphon accessible défectueux',
        detail: 'Pièce neuve étanche et test de mise en eau garanti 5 ans',
        price: 'À partir de 85 € HTVA',
      },
    ],
    localHeading: 'Débouchage baignoire & douche à Bruxelles et alentours',
    localParagraphs: [
      'Nos dépanneurs interviennent tous les jours en moins de 30 minutes à Bruxelles et dans un rayon de 60 km (Brabant wallon et périphérie flamande) pour libérer votre douche ou baignoire sans endommager votre salle de bain.',
      'Chaque intervention est couverte par notre garantie de 5 ans et n’utilise jamais d’acide nocif pour vos tuyaux PVC.',
    ],
    faqHeading: 'Questions fréquentes sur le débouchage de baignoire et douche',
    faqs: [
      {
        question: 'Comment déboucher une baignoire rapidement sans trappe de visite ?',
        answer:
          'Évitez de dévisser la vis centrale de la bonde si vous n’avez pas d’accès par dessous (le siphon pourrait tomber sous la baignoire). Testez rapidement la ventouse en bouchant le trop-plein avec un chiffon humide, ou faites appel à notre furet professionnel souple.',
      },
      {
        question: 'Puis-je utiliser du bicarbonate et du vinaigre dans une douche à l’italienne ?',
        answer:
          'Pour un entretien léger, oui, sans danger pour les joints. En revanche, dès que l’eau stagne complètement, un amas compact de cheveux bloque le siphon et nécessite une extraction mécanique.',
      },
      {
        question: 'Quel est le prix pour déboucher une baignoire ou une douche à Bruxelles ?',
        answer:
          'Nos interventions de débouchage de baignoire ou douche démarrent à 75 € HTVA, avec tarif confirmé par téléphone avant notre déplacement.',
      },
    ],
    relatedSlugs: ['debouchage-evier', 'debouchage-wc', 'reparation-plomberie'],
  },

  'chemisage-reparation-egouts': {
    slug: 'chemisage-reparation-egouts',
    metaTitle: 'Chemisage Canalisation & Réparation Égouts Belgique | Turbo',
    metaDescription:
      'Canalisation fissurée, racines ou raccordement égout à Bruxelles et en Wallonie ? Chemisage sans tranchée et réparation durable d’égouts. Devis gratuit.',
    primaryKeyword: 'chemisage canalisation et réparation égouts',
    secondaryKeywords: [
      'chemisage canalisation bruxelles',
      'chemisage canalisation prix',
      'réparation canalisations sans tranchée',
      'raccordement égout belgique',
      'travaux d’égouttage',
    ],
    searchIntent: 'Commerciale & Locale',
    h1: 'Chemisage de Canalisation, Réparation et Raccordement d’Égouts',
    heroBadge: 'Réhabilitation sans tranchée · Garantie 10 ans sur gaine',
    heroLead:
      'Tuyau d’égout fissuré sous votre carrelage, joints déboîtés par des racines ou raccordement à réaliser ? Réparez vos canalisations sans casser ni creuser grâce au chemisage.',
    introHeading: 'Le chemisage de canalisation : réparer l’égout sans détruire vos sols',
    introParagraphs: [
      'Lorsqu’une inspection caméra révèle une fissure longitudinale, un joint ouvert laissant pénétrer des racines ou une corrosion sur une conduite en grès ou fonte passant sous un hall d’immeuble, un salon carrelé ou une terrasse, ouvrir une tranchée représente un chantier lourd, long et très onéreux.',
      'Le chemisage de canalisation (réhabilitation sans tranchée) permet de recréer un tuyau neuf, parfaitement étanche et lisse directement à l’intérieur de l’ancienne conduite. Une gaine souple imprégnée de résine époxy est introduite depuis une chambre de visite puis polymérisée sur place, épousant la forme exacte du conduit existant.',
      'Debouchage Turbo prend également en charge vos travaux d’égouttage complets, la réparation ponctuelle par manchette (patch), le remplacement de tronçons effondrés et le raccordement conforme au réseau d’égout public à Bruxelles et en Wallonie.',
    ],
    symptomsHeading: 'Quand recourir au chemisage ou au raccordement d’égouts ?',
    symptomsIntro:
      'Des solutions structurelles durables validées après inspection vidéo HD.',
    symptoms: [
      {
        title: 'Canalisation fissurée sous dalle ou parquet',
        description:
          'Étanchéification immédiate par chemisage continu ou manchette époxy sans aucune démolition intérieure.',
      },
      {
        title: 'Infiltration répétée de racines d’arbres',
        description:
          'Après fraisage/coupe-racines hydraulique, la gaine résine scelle définitivement les joints ouverts pour bloquer toute repousse.',
      },
      {
        title: 'Bouchons et odeurs liés à un tuyau en grès poreux',
        description:
          'La paroi lisse de la résine améliore l’écoulement hydraulique et empêche l’accroche du tartre et du papier.',
      },
      {
        title: 'Mise en conformité et raccordement à l’égout communal',
        description:
          'Suppression d’ancienne fosse obsolète, pose de chambre de visite et raccordement réglementaire vers le collecteur de voirie.',
      },
    ],
    processHeading: 'Les 4 étapes d’un chemisage de canalisation sans tranchée',
    processIntro:
      'Une intervention réalisée en 1 à 2 jours sans poussière ni gravats dans votre habitation.',
    processSteps: [
      {
        step: '01',
        title: 'Hydrocurage & fraisage préparatoire',
        description:
          'Nettoyage complet à 200 bars et élimination des racines ou concrétions calcaires pour obtenir une paroi propre.',
      },
      {
        step: '02',
        title: 'Inspection caméra et prise de cotes',
        description:
          'Validation des longueurs, diamètres (DN100 à DN250) et repérage des éventuels piquages latéraux.',
      },
      {
        step: '03',
        title: 'Mise en place et polymérisation de la gaine',
        description:
          'Insertion de la gaine imprégnée de résine époxy ou pose de manchette localisée, gonflage et durcissement haute résistance.',
      },
      {
        step: '04',
        title: 'Contrôle caméra final & attestation',
        description:
          'Réouverture robotisée des piquages si besoin, contrôle vidéo HD final et remise du dossier complet pour assurance ou garantie.',
      },
    ],
    pricingHeading: 'Indications de prix : chemisage, manchette et réparation d’égout',
    pricingIntro:
      'Chaque chantier fait l’objet d’une étude caméra précise et d’un devis gratuit détaillé.',
    pricingRows: [
      {
        label: 'Chemisage ponctuel par manchette (patch 1 mètre)',
        detail: 'Réparation ciblée d’une fissure ou d’un joint déboîté sans tranchée',
        price: 'À partir de 490 € HTVA',
      },
      {
        label: 'Chemisage continu de canalisation',
        detail: 'Réhabilitation intégrale au mètre linéaire (hors fraisage préparatoire)',
        price: 'À partir de 350 € / ml HTVA',
      },
      {
        label: 'Raccordement à l’égout ou réparation avec ouverture ciblée',
        detail: 'Selon profondeur, longueur et réfection de surface',
        price: 'Sur devis gratuit',
      },
    ],
    localHeading: 'Chemisage et réparation d’égouts à Bruxelles et alentours (60 km)',
    localParagraphs: [
      'À Bruxelles comme en Brabant wallon et périphérie flamande (Wavre, Waterloo, Zaventem, Dilbeek, Vilvoorde, Namur), de nombreuses maisons mitoyennes ont leur égouttage qui traverse directement le rez-de-chaussée sous carrelage. Le chemisage vous évite d’ouvrir votre maison tout en offrant une durée de vie supérieure à 50 ans.',
      'Nous fournissons des devis comparatifs clairs pour votre copropriété ou votre compagnie d’assurance en cas de sinistre.',
    ],
    faqHeading: 'Questions fréquentes sur le chemisage et la réparation d’égouts',
    faqs: [
      {
        question: 'Quel est le prix d’un chemisage de canalisation en Belgique ?',
        answer:
          'Un chemisage continu démarre généralement autour de 350 € à 450 € HTVA par mètre linéaire selon le diamètre, la longueur et les coudes. Pour un défaut localisé, une manchette ponctuelle démarre à 490 € HTVA — soit beaucoup moins cher qu’une démolition de dalle.',
      },
      {
        question: 'Le chemisage réduit-il fortement le diamètre du tuyau ?',
        answer:
          'Non, l’épaisseur de la gaine est de seulement 3 à 5 mm et sa surface intérieure ultra-lisse compense largement par un meilleur coefficient d’écoulement que l’ancien grès rugueux.',
      },
      {
        question: 'Quand faut-il préférer un remplacement traditionnel au chemisage ?',
        answer:
          'Si le tuyau est totalement écrasé à plat ou présente un fort contre-pente affaissé, l’ouverture ciblée du tronçon s’impose. L’inspection caméra préalable permet de choisir en toute transparence.',
      },
    ],
    relatedSlugs: ['inspection-camera', 'curage-egouts', 'reparation-plomberie'],
  },

  'pompage-eau-inondation-cave': {
    slug: 'pompage-eau-inondation-cave',
    metaTitle: 'Pompage d’Eau & Inondation Cave Bruxelles 24/7 | Turbo',
    metaDescription:
      'Cave ou garage inondé à Bruxelles et alentours ? Pompage d’eau d’urgence 24/7 dès 135 € HTVA, assèchement technique, curage du sterput et rapport assurance.',
    primaryKeyword: 'pompage eau inondation cave',
    secondaryKeywords: [
      'pompage cave inondée Bruxelles',
      'inondation sous-sol urgence',
      'assèchement cave garage',
      'refoulement égout cave',
    ],
    searchIntent: 'Transactionnelle & Urgence',
    h1: 'Pompage d’Eau et Inondation de Cave à Bruxelles 24/7',
    heroBadge: 'Pompage sous-sol 24/7 · Arrivée ≤ 30 min',
    heroLead:
      'Sous-sol submergé après un orage, refoulement d’égout en cave ou fuite de chaufferie ? Nos équipes réalisent le pompage d’eau en urgence et le curage du sterput dès 135 € HTVA.',
    introHeading: 'Pourquoi agir immédiatement lors d’une inondation de cave ?',
    introParagraphs: [
      'Lorsqu’une cave, un souplex ou un parking souterrain se remplit d’eau suite à une averse intense, à une nappe phréatique haute ou à un refoulement d’égout, chaque heure d’attente aggrave les dégâts sur les chaudières, tableaux électriques, maçonneries et biens entreposés.',
      'Un simple vide-cave domestique ne suffit pas lorsque l’eau contient des boues, des sédiments ou des eaux usées : il se colmate rapidement et laisse la cause du blocage intacte. Debouchage Turbo déploie des pompes submersibles à grand débit ainsi que des camions hydrocureurs aspirateurs capables d’évacuer plusieurs mètres cubes à la minute.',
      'Au-delà du pompage eau inondation cave, notre plombier déboucheur inspecte systématiquement votre sterput, votre chambre de visite et votre clapet anti-retour afin que le sinistre ne se reproduise pas dès la prochaine pluie. Chaque intervention inclut un devis clair avant départ et une garantie 5 ans sur les réparations d’évacuation.',
    ],
    symptomsHeading: 'Situations d’inondation prises en charge en urgence',
    symptomsIntro:
      'Nos unités mobiles interviennent pour évacuer aussi bien l’eau claire que les eaux chargées ou boueuses.',
    symptoms: [
      {
        title: 'Refoulement d’égout par le sterput de cave',
        description:
          'Lorsqu’un collecteur sature ou qu’un bouchon obstrue la sortie vers la rue, les eaux usées remontent par le point bas du sous-sol.',
      },
      {
        title: 'Cave ou garage inondé après orage',
        description:
          'Accumulation rapide d’eau de ruissellement par une rampe de garage, un avaloir bouché ou une cour anglaise mal évacuée.',
      },
      {
        title: 'Fosse d’ascenseur ou local chaufferie submergé',
        description:
          'Pompage sécurisé et assèchement de locaux techniques en copropriété ou bâtiment commercial sans abîmer les équipements.',
      },
      {
        title: 'Rupture de conduite ou fuite sur raccord principal',
        description:
          'Évacuation de l’eau stagnante, mise en sécurité immédiate du réseau et réparation durable du tronçon endommagé.',
      },
    ],
    processHeading: 'Notre protocole de pompage et sécurisation en 4 étapes',
    processIntro:
      'Une prise en charge complète : évacuer l’eau, supprimer la cause et documenter le dossier assurance.',
    processSteps: [
      {
        step: '01',
        title: 'Mise en sécurité et évaluation du niveau d’eau',
        description:
          'Vérification des risques électriques, repérage de l’origine de l’eau (pluviale, nappe ou égout) et confirmation du devis.',
      },
      {
        step: '02',
        title: 'Pompage grand débit des eaux et boues',
        description:
          'Mise en œuvre de motopompes et flexibles d’aspiration camion jusqu’à évacuation complète des eaux stagnantes.',
      },
      {
        step: '03',
        title: 'Curage du sterput et contrôle du clapet',
        description:
          'Hydrocurage à 200 bars du sterput, de l’avaloir de garage et de la conduite vers la chambre de visite publique.',
      },
      {
        step: '04',
        title: 'Rinçage, assèchement et rapport assurance',
        description:
          'Nettoyage haute pression du sol souillé et remise d’une facture détaillée conforme pour votre compagnie d’assurance.',
      },
    ],
    pricingHeading: 'Tarifs pour pompage de cave inondée à Bruxelles et alentours',
    pricingIntro:
      'Forfaits transparents communiqués par téléphone avant le départ de notre camion pompeur.',
    pricingRows: [
      {
        label: 'Pompage d’urgence cave / sous-sol (jusqu’à 20 cm d’eau)',
        detail: 'Motopompe grand débit et dégagement du sterput ou avaloir',
        price: 'À partir de 135 € HTVA',
      },
      {
        label: 'Pompage camion aspirateur + hydrocurage égout',
        detail: 'Refoulement d’eaux chargées, curage 200 bars et désinfection',
        price: 'À partir de 210 € HTVA',
      },
      {
        label: 'Pose ou remplacement de clapet anti-retour en cave',
        detail: 'Protection préventive certifiée garantie 5 ans (TVA 6 % > 10 ans)',
        price: 'Sur devis gratuit',
      },
    ],
    localHeading: 'Pompage de cave inondée à Bruxelles et dans un rayon de 60 km',
    localParagraphs: [
      'Dans plusieurs secteurs bas de Bruxelles-Capitale (Molenbeek, Forest, Saint-Gilles, Anderlecht, Schaerbeek, Uccle, Laeken), les souplex et caves anciennes subissent de plein fouet les orages estivaux et les saturations du réseau d’égouttage.',
      'Nos équipes d’astreinte basées à Bruxelles rejoignent votre commune en ≤ 30 min ainsi que le Brabant wallon et la périphérie flamande (Halle, Beersel, Vilvoorde, Zaventem, Waterloo, Wavre) dans un rayon de 60 km.',
    ],
    faqHeading: 'Questions fréquentes sur le pompage de cave inondée',
    faqs: [
      {
        question: 'L’assurance habitation rembourse-t-elle le pompage d’une cave inondée ?',
        answer:
          'Dans la majorité des contrats incendie / dégât des eaux belges, les frais d’intervention d’urgence (pompage et recherche de cause) sont pris en charge selon votre franchise. Nous vous remettons une facture détaillée BCE.',
      },
      {
        question: 'Faut-il installer un clapet anti-retour après un refoulement en sous-sol ?',
        answer:
          'Oui, lorsque l’inondation provient d’une montée de l’égout public lors de fortes pluies, un clapet anti-retour entretenu bloque mécaniquement tout retour vers votre cave.',
      },
      {
        question: 'Combien de temps dure le pompage complet d’une cave ou d’un garage ?',
        answer:
          'Selon la surface et la hauteur d’eau, un pompage suivi du curage du sterput prend généralement entre 45 et 90 minutes.',
      },
    ],
    relatedSlugs: ['depannage-urgent', 'debouchage-sterput', 'reparation-plomberie'],
  },

  'detartrage-colonne-syndic': {
    slug: 'detartrage-colonne-syndic',
    metaTitle: 'Détartrage Colonne Immeuble & Syndic Bruxelles | Turbo',
    metaDescription:
      'Détartrage de colonne d’immeuble à Bruxelles dès 190 € HTVA. Fraisage chaînes rotatives, hydrocurage ACP et contrat syndic avec rapport vidéo HD et TVA 6 %.',
    primaryKeyword: 'détartrage colonne immeuble',
    secondaryKeywords: [
      'détartrage colonne syndic Bruxelles',
      'curage colonne copropriété',
      'colonne chute fonte calcaire',
      'contrat entretien syndic ACP',
    ],
    searchIntent: 'Commerciale & Locale',
    h1: 'Détartrage de Colonne d’Immeuble pour Syndic à Bruxelles',
    heroBadge: 'Spécial ACP, Syndics & Immeubles de rapport',
    heroLead:
      'Écoulements ralentis sur plusieurs étages, colonne en fonte entartrée ou refoulement récurrent au rez-de-chaussée ? Fraisage rotatif, curage haute pression et rapport syndic dès 190 € HTVA.',
    introHeading: 'Pourquoi les colonnes verticales d’immeubles s’entartrent-elles à Bruxelles ?',
    introParagraphs: [
      'Dans les immeubles bruxellois à plusieurs étages et les maisons de maître divisées en appartements, les colonnes de chute verticales en fonte, en grès ou en PVC subissent quotidiennement l’accumulation de calcaire très dur, de graisses de cuisine et de résidus savonneux. Progressivement, une croûte minérale réduit le diamètre interne de la conduite de 100 mm à moins de 40 mm.',
      'Un simple furet ou un débouchage depuis un appartement ne fait que percer un passage provisoire dans ce tartre compact. Pour retrouver un débit durable sans devoir remplacer les colonnes encastrées dans les gaines techniques, un détartrage de colonne d’immeuble par chaînes rotatives suivi d’un hydrocurage à 200 bars est indispensable.',
      'Debouchage Turbo accompagne votre association de copropriétaires (ACP), votre régie immobilière ou votre syndic à Bruxelles et dans sa couronne pour des interventions curatives d’urgence ou un contrat entretien syndic annuel avec devis clair et garantie 5 ans.',
    ],
    symptomsHeading: 'Signes qu’une colonne commune doit être détartrée',
    symptomsIntro:
      'Des signaux répétés chez plusieurs copropriétaires annoncent une colonne de chute proche de la saturation.',
    symptoms: [
      {
        title: 'Refoulement au rez-de-chaussée ou au premier étage',
        description:
          'Lorsqu’un occupant des étages supérieurs tire sa chasse ou vide son évier, l’eau souillée remonte par la douche ou le WC du lot inférieur.',
      },
      {
        title: 'Bruits de glouglou sur toute la hauteur de l’immeuble',
        description:
          'Le rétrécissement par le tartre crée des dépressions d’air qui désamorcent les siphons de plusieurs appartements en cascade.',
      },
      {
        title: 'Odeurs d’égout dans les communs et caves',
        description:
          'Une colonne encrassée ou un collecteur horizontal de sous-sol saturé provoque des émanations persistantes dans la cage d’escalier et les caves.',
      },
      {
        title: 'Engorgements fréquents malgré des passages individuels',
        description:
          'Lorsque deux ou trois débouchages ponctuels par an deviennent nécessaires, seul un détartrage mécanique complet rétablit la situation.',
      },
    ],
    processHeading: 'Notre intervention en copropriété en 4 étapes',
    processIntro:
      'Organisation fluide avec le concierge ou le syndic, information des occupants et chantier propre.',
    processSteps: [
      {
        step: '01',
        title: 'Inspection des colonnes et collecteurs de cave',
        description:
          'Repérage des tés de visite en cave, identification des colonnes en fonte ou PVC concernées et validation du devis syndic.',
      },
      {
        step: '02',
        title: 'Détartrage mécanique par chaînes rotatives',
        description:
          'Passage de têtes désintégratrices adaptées au matériau (fonte, grès ou PVC) pour pulvériser les concrétions de calcaire à 360°.',
      },
      {
        step: '03',
        title: 'Rinçage haute pression à 200 bars',
        description:
          'Hydrocurage à haute vélocité vers la chambre de visite et récupération des débris calcaires pour éviter tout bouchon en pied de colonne.',
      },
      {
        step: '04',
        title: 'Contrôle caméra et rapport écrit pour l’ACP',
        description:
          'Vérification visuelle post-détartrage et transmission à votre syndic d’un procès-verbal technique avec photos pour votre assemblée générale.',
      },
    ],
    pricingHeading: 'Tarifs indicatifs pour syndics et copropriétés (ACP)',
    pricingIntro:
      'Facturation claire au nom de la copropriété avec application du taux de TVA réduit (6 % si immeuble résidentiel > 10 ans).',
    pricingRows: [
      {
        label: 'Détartrage & curage d’une colonne verticale + pied de chute',
        detail: 'Fraisage rotatif du tartre, hydrocurage 200 bars et nettoyage du regard',
        price: 'À partir de 190 € HTVA',
      },
      {
        label: 'Curage complet des collecteurs communs en cave + sterputs',
        detail: 'Remise au diamètre d’origine jusqu’à la chambre de visite voirie',
        price: 'À partir de 260 € HTVA',
      },
      {
        label: 'Contrat entretien syndic annuel (préventif ACP)',
        detail: 'Passage planifié annuel + priorité d’intervention 24/7 + vidéo',
        price: 'Sur devis gratuit',
      },
    ],
    localHeading: 'Entretien et détartrage de colonnes à Bruxelles et alentours',
    localParagraphs: [
      'Nos camions hydrocureurs compacts accèdent aisément aux cours intérieures, entrées cochères et parkings souterrains des copropriétés à Bruxelles-Ville, Ixelles, Uccle, Schaerbeek, Etterbeek, Saint-Gilles et Woluwe.',
      'Nous assurons également le curage de colonnes et collecteurs d’immeubles dans un rayon de 60 km (Waterloo, Wavre, Ottignies-LLN, Zaventem, Vilvoorde, Dilbeek, Leuven) pour les syndics multi-sites.',
    ],
    faqHeading: 'Questions fréquentes des syndics et copropriétaires',
    faqs: [
      {
        question: 'Le détartrage par chaînes risque-t-il de percer une vieille colonne en fonte ?',
        answer:
          'Avant tout fraisage agressif, nous évaluons l’épaisseur et l’état de la fonte par caméra. En cas de fonte fragilisée, nous privilégions des chaînes souples calibrées ou un hydrocurage modulé sans choc brutal.',
      },
      {
        question: 'Faut-il couper l’eau de tout l’immeuble pendant le détartrage ?',
        answer:
          'Nous demandons uniquement aux occupants raccordés à la colonne traitée de ne pas utiliser leurs sanitaires durant 45 à 90 minutes. Un avis de passage peut être transmis au syndic pour affichage dans le hall.',
      },
      {
        question: 'À qui revient la facture : au syndic (ACP) ou au copropriétaire ?',
        answer:
          'Le détartrage d’une colonne commune verticale ou d’un collecteur de cave relève des charges communes de la copropriété (ACP). Notre facture précise clairement la localisation commune ou privative constatée.',
      },
    ],
    relatedSlugs: ['curage-egouts', 'inspection-camera', 'debouchage-canalisation'],
  },

  'test-etancheite-vivaqua': {
    slug: 'test-etancheite-vivaqua',
    metaTitle: 'Test Étanchéité & Certificat Égout Vivaqua Bruxelles',
    metaDescription:
      'Test d’étanchéité de canalisation et certificat raccordement égout Vivaqua à Bruxelles dès 165 € HTVA. Épreuve pression, fumigène et contrôle séparation eaux.',
    primaryKeyword: 'test étanchéité raccordement égout',
    secondaryKeywords: [
      'certificat raccordement Vivaqua Bruxelles',
      'test fumigène canalisation',
      'contrôle séparation eaux usées pluviales',
      'épreuve pression égouttage',
    ],
    searchIntent: 'Diagnostic & Technique',
    h1: 'Test d’Étanchéité et Certificat Raccordement Égout Vivaqua à Bruxelles',
    heroBadge: 'Conformité Vivaqua & Permis d’urbanisme',
    heroLead:
      'Besoin d’un contrôle de conformité avant raccordement Vivaqua, permis d’urbanisme ou réception de travaux ? Tests fumigène, épreuve à l’eau/air et rapport certifié dès 165 € HTVA.',
    introHeading: 'Pourquoi réaliser un test d’étanchéité et un contrôle de raccordement Vivaqua ?',
    introParagraphs: [
      'Lors d’une construction neuve, d’une rénovation lourde ou d’une division d’immeuble à Bruxelles, la réglementation impose un réseau d’égouttage privatif parfaitement étanche et conforme, distinguant clairement les eaux usées des eaux pluviales selon le permis et les exigences du gestionnaire public.',
      'De même, en cas d’odeurs persistantes d’égout dans une maison sans fuite d’eau visible, seul un test fumigène canalisation (injection de fumée blanche alimentaire non toxique sous légère pression) permet de localiser une micro-fissure, un joint sec ou un mauvais raccordement sans démolir les cloisons.',
      'Debouchage Turbo effectue votre test étanchéité raccordement égout et remet un procès-verbal technique complet avec relevés de pression, traçage couleur/fumigène et vidéo HD. Chaque intervention est précédée d’un devis transparent et couverte par notre garantie 5 ans si des réparations ou chemisages sont exécutés par nos équipes.',
    ],
    symptomsHeading: 'Types de contrôles et certifications réalisés sur votre réseau',
    symptomsIntro:
      'Des épreuves normées pour entrepreneurs, architectes, notaires, syndics et particuliers.',
    symptoms: [
      {
        title: 'Test fumigène pour localisation d’odeurs ou mauvais branchement',
        description:
          'Injection de fumée dense inodore et inoffensive révélant instantanément fissures, siphons désamorcés ou erreurs de raccordement entre logements.',
      },
      {
        title: 'Épreuve d’étanchéité à l’air ou à l’eau sous pression',
        description:
          'Obturation des regards par ballons gonflables et mesure manométrique de la tenue de pression sur les conduites neuves ou chemisées.',
      },
      {
        title: 'Contrôle séparation eaux usées et eaux pluviales',
        description:
          'Tests aux colorants fluorescents (fluorescéine) et caméra HD pour vérifier le raccordement conforme des descentes de toiture et sanitaires.',
      },
      {
        title: 'Dossier technique préalable au raccordement Vivaqua',
        description:
          'Vérification de la chambre de visite de façade, du clapet anti-retour et de la pente avant passage des services communaux.',
      },
    ],
    processHeading: 'Déroulement du test d’étanchéité en 4 étapes',
    processIntro:
      'Une méthode normalisée fournissant des preuves mesurées et exploitables administrativement.',
    processSteps: [
      {
        step: '01',
        title: 'Relevé du schéma d’égouttage et accès aux regards',
        description:
          'Ouverture des chambres de visite, sterputs et points de contrôle pour isoler les tronçons à tester.',
      },
      {
        step: '02',
        title: 'Tests au colorant, fumigène ou mise en pression',
        description:
          'Application de l’épreuve adaptée (fumée blanche, fluorescéine ou ballons obturateurs avec manomètre calibré).',
      },
      {
        step: '03',
        title: 'Validation caméra des jonctions et pentes',
        description:
          'Si un défaut apparaît, inspection endoscopique immédiate pour situer et mesurer l’anomalie au centimètre près.',
      },
      {
        step: '04',
        title: 'Rédaction du rapport et attestation technique',
        description:
          'Remise du dossier PDF illustré (mesures, schémas, photos et vidéos HD) pour votre architecte, entrepreneur ou dossier Vivaqua.',
      },
    ],
    pricingHeading: 'Tarifs pour tests d’étanchéité et contrôles de conformité',
    pricingIntro:
      'Forfaits clairs adaptés aux maisons unifamiliales, immeubles à appartements et chantiers neufs.',
    pricingRows: [
      {
        label: 'Test fumigène ou traçage colorant (odeur / séparation EU-EP)',
        detail: 'Contrôle complet du bâtiment avec rapport photo',
        price: 'À partir de 165 € HTVA',
      },
      {
        label: 'Épreuve d’étanchéité par mise en pression + rapport',
        detail: 'Obturation par ballons, test pression eau/air et procès-verbal',
        price: 'À partir de 220 € HTVA',
      },
      {
        label: 'Pack complet conformité (Caméra HD + Test étanchéité)',
        detail: 'Idéal dossier raccordement Vivaqua, réception chantier ou vente',
        price: 'À partir de 275 € HTVA',
      },
    ],
    localHeading: 'Contrôles Vivaqua et étanchéité à Bruxelles et alentours (60 km)',
    localParagraphs: [
      'Nous réalisons nos tests de conformité dans les 19 communes de Bruxelles-Capitale pour des immeubles en cours de réception, des transformations de maisons en copropriétés et des commerces Horeca soumis aux contrôles Vivaqua ou communaux.',
      'Nos équipes interviennent également dans un rayon de 60 km (Brabant wallon : in BW, Waterloo, Wavre, Nivelles ; Brabant flamand : De Watergroep, Zaventem, Dilbeek, Vilvoorde, Rhode-Saint-Genèse) pour les mêmes épreuves d’étanchéité avant raccordement.',
    ],
    faqHeading: 'Questions fréquentes sur le test d’étanchéité et Vivaqua',
    faqs: [
      {
        question: 'Le test à la fumée présente-t-il un danger pour les occupants ?',
        answer:
          'Non, la fumée utilisée est purement alimentaire, non toxique, sans résidu sur les murs ou meubles et s’évacue en quelques minutes par simple aération.',
      },
      {
        question: 'Que se passe-t-il si une fuite ou non-conformité est détectée pendant le test ?',
        answer:
          'Nous marquons immédiatement le point exact de la fuite ou de l’inversion eaux usées / eaux pluviales et vous proposons sur place un devis de réparation ciblée ou de chemisage sans tranchée.',
      },
      {
        question: 'Quand faut-il commander le test avant l’inspection Vivaqua ?',
        answer:
          'Idéalement 1 à 2 semaines avant le passage du contrôleur ou la fermeture des chapes et terrasses, afin de valider chaque raccordement en amont.',
      },
    ],
    relatedSlugs: ['inspection-camera', 'chemisage-reparation-egouts', 'curage-egouts'],
  },
};

export function getServiceWithSeo(slug: string): {
  service: ServiceItem;
  seo: ServiceSeoContent;
} | null {
  const service = SERVICES.find((s) => s.id === slug);
  const seo = SERVICE_SEO_CONTENT[slug];
  if (!service || !seo) return null;
  return { service, seo };
}
