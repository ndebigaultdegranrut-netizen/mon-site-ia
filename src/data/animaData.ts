export interface ServiceItem {
  id: string;
  title: string;
  category: 'dog' | 'cat' | 'both' | 'walk' | 'sitting';
  tag: string;
  shortDesc: string;
  fullDesc: string;
  mascot: 'java' | 'pixel' | 'both';
  duration: string;
  price: string;
  priceDetails?: string;
  includes: string[];
  benefits: string[];
  audience: string;
  steps: { step: number; title: string; desc: string }[];
  highlight?: boolean;
}

export interface WorkPrinciple {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  inPractice: string;
  iconName: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  location: string;
  petNames: string;
  petType: 'dog' | 'cat' | 'both';
  rating: number;
  date: string;
  text: string;
  serviceUsed: string;
}

export interface FaqItem {
  id: string;
  category: 'bilan' | 'dog' | 'cat' | 'logistics' | 'pricing';
  question: string;
  answer: string;
}

export interface CommuneInfo {
  name: string;
  postalCode: string;
  distanceKm: number;
  zone: 1 | 2 | 3;
  zoneLabel: string;
  surcharge: string;
}

export const COMMUNE_LIST: CommuneInfo[] = [
  { name: 'Meylan', postalCode: '38240', distanceKm: 0, zone: 1, zoneLabel: 'Zone 1 (0-8 km)', surcharge: 'Inclus (0 €)' },
  { name: 'La Tronche', postalCode: '38700', distanceKm: 4, zone: 1, zoneLabel: 'Zone 1 (0-8 km)', surcharge: 'Inclus (0 €)' },
  { name: 'Corenc', postalCode: '38700', distanceKm: 4.5, zone: 1, zoneLabel: 'Zone 1 (0-8 km)', surcharge: 'Inclus (0 €)' },
  { name: 'Montbonnot-Saint-Martin', postalCode: '38330', distanceKm: 5, zone: 1, zoneLabel: 'Zone 1 (0-8 km)', surcharge: 'Inclus (0 €)' },
  { name: 'Grenoble', postalCode: '38000', distanceKm: 5.5, zone: 1, zoneLabel: 'Zone 1 (0-8 km)', surcharge: 'Inclus (0 €)' },
  { name: 'Saint-Martin-d’Hères', postalCode: '38400', distanceKm: 6, zone: 1, zoneLabel: 'Zone 1 (0-8 km)', surcharge: 'Inclus (0 €)' },
  { name: 'Gières', postalCode: '38610', distanceKm: 6.5, zone: 1, zoneLabel: 'Zone 1 (0-8 km)', surcharge: 'Inclus (0 €)' },
  { name: 'Saint-Ismier', postalCode: '38330', distanceKm: 7.5, zone: 1, zoneLabel: 'Zone 1 (0-8 km)', surcharge: 'Inclus (0 €)' },
  { name: 'Domène', postalCode: '38420', distanceKm: 8, zone: 1, zoneLabel: 'Zone 1 (0-8 km)', surcharge: 'Inclus (0 €)' },
  { name: 'Biviers', postalCode: '38330', distanceKm: 6, zone: 1, zoneLabel: 'Zone 1 (0-8 km)', surcharge: 'Inclus (0 €)' },
  { name: 'Venon', postalCode: '38610', distanceKm: 8, zone: 1, zoneLabel: 'Zone 1 (0-8 km)', surcharge: 'Inclus (0 €)' },
  { name: 'Fontaine', postalCode: '38600', distanceKm: 9, zone: 2, zoneLabel: 'Zone 2 (8-15 km)', surcharge: '+ 5 € / passage' },
  { name: 'Échirolles', postalCode: '38130', distanceKm: 9.5, zone: 2, zoneLabel: 'Zone 2 (8-15 km)', surcharge: '+ 5 € / passage' },
  { name: 'Saint-Nazaire-les-Eymes', postalCode: '38330', distanceKm: 9.5, zone: 2, zoneLabel: 'Zone 2 (8-15 km)', surcharge: '+ 5 € / passage' },
  { name: 'Poisat', postalCode: '38320', distanceKm: 8.5, zone: 2, zoneLabel: 'Zone 2 (8-15 km)', surcharge: '+ 5 € / passage' },
  { name: 'Eybens', postalCode: '38320', distanceKm: 9, zone: 2, zoneLabel: 'Zone 2 (8-15 km)', surcharge: '+ 5 € / passage' },
  { name: 'Seyssinet-Pariset', postalCode: '38170', distanceKm: 10.5, zone: 2, zoneLabel: 'Zone 2 (8-15 km)', surcharge: '+ 5 € / passage' },
  { name: 'Bernin', postalCode: '38190', distanceKm: 11, zone: 2, zoneLabel: 'Zone 2 (8-15 km)', surcharge: '+ 5 € / passage' },
  { name: 'Crolles', postalCode: '38920', distanceKm: 13, zone: 2, zoneLabel: 'Zone 2 (8-15 km)', surcharge: '+ 5 € / passage' },
  { name: 'Saint-Martin-d’Uriage', postalCode: '38410', distanceKm: 12, zone: 2, zoneLabel: 'Zone 2 (8-15 km)', surcharge: '+ 5 € / passage' },
  { name: 'Le Sappey-en-Chartreuse', postalCode: '38700', distanceKm: 14, zone: 2, zoneLabel: 'Zone 2 (8-15 km)', surcharge: '+ 5 € / passage' },
  { name: 'Le Versoud', postalCode: '38420', distanceKm: 11, zone: 2, zoneLabel: 'Zone 2 (8-15 km)', surcharge: '+ 5 € / passage' },
  { name: 'Pontcharra / Le Touvet', postalCode: '38660', distanceKm: 25, zone: 3, zoneLabel: 'Zone 3 (>15 km)', surcharge: 'Sur devis kilométrique' },
  { name: 'Voiron / Voreppe', postalCode: '38500', distanceKm: 28, zone: 3, zoneLabel: 'Zone 3 (>15 km)', surcharge: 'Sur devis kilométrique' },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'bilan-canin',
    title: 'Bilan Éducatif & Comportemental Canin',
    category: 'dog',
    tag: 'Étape indispensable',
    shortDesc: 'Point de départ complet pour comprendre le fonctionnement de votre chien, analyser ses besoins et construire un plan personnalisé.',
    fullDesc: "Une séance approfondie à votre domicile ou sur les lieux habituels de balade. Nous prenons le temps d'observer le chien dans son environnement, d'écouter votre quotidien et vos attentes, et de poser les fondations d'un accompagnement sur-mesure.",
    mascot: 'java',
    duration: '1h30 à 2h00',
    price: '75 €',
    priceDetails: 'Compte-rendu écrit détaillé sous 48h inclus',
    includes: [
      'Entretien approfondi sur l’histoire et le quotidien du chien',
      'Analyse éthologique des comportements observés',
      'Premières recommandations pratiques applicables immédiatement',
      'Compte-rendu complet écrit transmis sous 48h avec plan de travail',
    ],
    benefits: [
      'Diagnostic clair sans préjugé',
      'Identification précise des déclencheurs de stress ou de réactivité',
      'Feuille de route concrète et réaliste pour votre foyer',
    ],
    audience: 'Tout propriétaire de chien (chiot, ado, adulte, sénior ou nouvellement adopté).',
    steps: [
      { step: 1, title: 'Accueil & Échange', desc: 'Recueil de votre vécu, de vos habitudes et des difficultés rencontrées.' },
      { step: 2, title: 'Observation éthologique', desc: 'Comportement, signaux d’apaisement, posture et interactions dans son lieu de vie.' },
      { step: 3, title: 'Mise en action', desc: 'Premiers tests d’apprentissage positifs et aménagements d’environnement.' },
      { step: 4, title: 'Compte-rendu écrit', desc: 'Envoi sous 48h du bilan détaillé avec les étapes de suivi proposées.' },
    ],
    highlight: true,
  },
  {
    id: 'seance-canine',
    title: 'Séance Individuelle d’Éducation Canine',
    category: 'dog',
    tag: 'Suivi sur-mesure',
    shortDesc: 'Accompagnement pratique sur le terrain : rappel, marche en laisse détendue, réactivité congénères, gestion des émotions.',
    fullDesc: 'Séance pratique personnalisée à domicile, en ville ou en milieu naturel selon les objectifs fixés lors du bilan. Nous travaillons les situations réelles de votre quotidien avec des méthodes bienveillantes basées sur le renforcement positif et la motivation du chien.',
    mascot: 'java',
    duration: '1h00',
    price: '55 €',
    priceDetails: 'Pack 5 séances à 250 € (50€/séance) | Pack 10 séances à 480 € (48€/séance)',
    includes: [
      'Exercices pratiques adaptés à la progression',
      'Conseils personnalisés pour le maître',
      'Fiches de travail récapitulatives',
      'Assistance par messagerie entre les séances',
    ],
    benefits: [
      'Acquisition d’automatismes sereins',
      'Renforcement de la complicité et de la confiance',
      'Adaptation en conditions réelles (ville, parcs, forêts)',
    ],
    audience: 'Chiens ayant déjà réalisé le bilan initial.',
    steps: [
      { step: 1, title: 'Point d’étape', desc: 'Bilan des progrès et difficultés depuis la dernière séance.' },
      { step: 2, title: 'Exercices ciblés', desc: 'Mise en situation progressive et décomposition des apprentissages.' },
      { step: 3, title: 'Transmission des clés', desc: 'Vous pratiquez sous ma supervision avec des retours bienveillants et précis.' },
      { step: 4, title: 'Plan d’action inter-séances', desc: 'Exercices ludiques de 5 à 10 min/jour à intégrer dans votre routine.' },
    ],
  },
  {
    id: 'ecole-chiot',
    title: 'École du Chiot (8 à 16 semaines)',
    category: 'dog',
    tag: 'Prévention & Socialisation',
    shortDesc: 'Poser les bases sereines dès le début : propreté, gestion de la solitude, morsillements, socialisation et découverte du monde.',
    fullDesc: 'Les premiers mois sont cruciaux dans le développement du chiot. Cette prestation vous accompagne pour bien démarrer dans la vie, éviter l’apparition de troubles comportementaux futurs et favoriser un chien équilibré, curieux et confiant.',
    mascot: 'java',
    duration: '1h00',
    price: '55 €',
    priceDetails: 'Forfait 5 séances chiot : 250 €',
    includes: [
      'Sensibilisation aux périodes sensibles du développement',
      'Conseils gestion des nuits, propreté et morsillements',
      'Habituation aux bruits, manipulations et environnements variés',
      'Bases du rappel et du suivi naturel',
    ],
    benefits: [
      'Prévention des angoisses de séparation et des peurs',
      'Apprentissage d’un langage canin clair',
      'Évite les erreurs courantes dès l’adoption',
    ],
    audience: 'Chiots âgés de 2 à 4 mois.',
    steps: [
      { step: 1, title: 'Comprendre le monde du chiot', desc: 'Ses besoins fondamentaux, son rythme de sommeil et ses capacités motrices.' },
      { step: 2, title: 'Socialisation positive', desc: 'Découverte stimulante sans submerger le chiot.' },
      { step: 3, title: 'Apprentissages doux', desc: 'Bases de la coopération, rappel et marche détendue.' },
    ],
  },
  {
    id: 'suivi-felin',
    title: 'Suivi Comportemental Félin',
    category: 'cat',
    tag: 'Éthologie féline',
    shortDesc: 'Comprendre et résoudre : malpropreté, griffades, agressivité, cohabitation difficile, stress, déménagement ou nouvel arrivant.',
    fullDesc: 'Le chat est un animal territorial aux besoins environnementaux très spécifiques. À travers une analyse minutieuse de son lieu de vie (ressources, litières, hauteurs, zones de repos) et de ses interactions, nous rétablissons l’harmonie dans votre foyer.',
    mascot: 'pixel',
    duration: '1h00 à 1h30',
    price: '60 €',
    priceDetails: 'Compte-rendu écrit et plan d’aménagement inclus',
    includes: [
      'Cartographie complète du territoire et des ressources félines',
      'Analyse des signaux de stress ou de tension',
      'Plan d’enrichissement environnemental sur-mesure',
      'Conseils pour la gestion de la cohabitation inter et intra-spécifique',
    ],
    benefits: [
      'Diminution rapide des tensions et de la malpropreté',
      'Environnement enrichi et respectueux du rythme félin',
      'Relation apaisée et compréhensible avec votre chat',
    ],
    audience: 'Tout propriétaire de chat rencontrant des questionnements ou comportements déroutants.',
    steps: [
      { step: 1, title: 'Audit de l’environnement', desc: 'Observation des 5 zones clés du territoire du chat.' },
      { step: 2, title: 'Analyse comportementale', desc: 'Compréhension du déclencheur et de la fonction du comportement.' },
      { step: 3, title: 'Ajustements concrets', desc: 'Modifications simples de l’espace et de la routine de soin.' },
      { step: 4, title: 'Suivi à distance', desc: 'Point téléphonique ou messagerie pour valider l’évolution.' },
    ],
    highlight: true,
  },
  {
    id: 'pet-sitting',
    title: 'Pet-Sitting & Visites à Domicile',
    category: 'sitting',
    tag: 'Chien & Chat chez vous',
    shortDesc: 'Garde bienveillante à votre domicile lors de vos absences pour préserver tous les repères de votre compagnon.',
    fullDesc: 'Parce que le changement de lieu peut être source d’un stress majeur, je me déplace chez vous. Votre animal reste dans son cocon : repas, eau fraîche, litière propre, jeux, câlins, brossage et nouvelles détaillées avec photos à chaque passage.',
    mascot: 'both',
    duration: '1h00 à 2h00',
    price: 'À partir de 20 €',
    priceDetails: 'Chat : 20€ (1h) | 28€ (1h30) | 40€ (2h) — Chien : 24€ (1h) | 32€ (1h30) | 44€ (2h) — Pré-visite offerte',
    includes: [
      'Pré-visite obligatoire de 30 min offerte avant la garde',
      'Nourrissage, changement de litière et soins quotidiens',
      'Moments de présence attentive, jeux et câlins selon ses envies',
      'Nouvelles et photos rassurantes envoyées à chaque passage',
      'Petits services inclus : relève du courrier, aération, arrosage de plantes',
    ],
    benefits: [
      'Zéro stress de pension ou de transport',
      'Présence douce et formée capable de déceler le moindre malaise',
      'Sérénité absolue pour vous pendant vos vacances ou déplacements',
    ],
    audience: 'Chiens et chats dont les maîtres partent en vacances, week-ends ou journées de travail chargées.',
    steps: [
      { step: 1, title: 'Pré-visite offerte (30 min)', desc: 'Rencontre chez vous, remise des consignes et prise de contact avec l’animal.' },
      { step: 2, title: 'Visites ponctuelles ou quotidiennes', desc: 'Soins, hygiène, stimulation et moments privilégiés.' },
      { step: 3, title: 'Rapport photo quotidien', desc: 'Message avec photos et compte-rendu pour des vacances l’esprit tranquille.' },
    ],
  },
  {
    id: 'promenades',
    title: 'Promenades & Dog-Walking',
    category: 'walk',
    tag: 'Dépense & Stimulation',
    shortDesc: 'Balades bienveillantes individuelles ou en petit groupe (max 3 chiens) dans les espaces naturels de Meylan et alentours.',
    fullDesc: 'Offrez à votre chien une vraie coupure stimulante lors de vos journées de travail. Adaptées à son âge, son niveau d’énergie et ses besoins olfactifs, mes balades favorisent la détente, la dépense physique saine et la socialisation positive.',
    mascot: 'java',
    duration: '30 min à 2h00',
    price: 'À partir de 12 €',
    priceDetails: 'Courte (30 min) : 12€ | Standard (1h) : 20€ | Longue (2h) : 42€ | Collective (2h, max 3) : 28€ | Forfait 10 balades (1h) : 180€',
    includes: [
      'Départ depuis votre domicile ou transport sécurisé',
      'Exploration olfactive riche et respect du rythme de marche',
      'Rinçage et séchage des pattes au retour si météo pluvieuse',
      'Vérification de l’eau fraîche et message photo après la promenade',
    ],
    benefits: [
      'Moins de frustration et de destructions à la maison',
      'Maintien d’une excellente condition physique et mentale',
      'Socialisation saine et encadrée entre congénères équilibrés',
    ],
    audience: 'Chiens de tous âges ayant besoin d’une dépense quotidienne adaptée.',
    steps: [
      { step: 1, title: 'Prise en charge à domicile', desc: 'Équipement en harnais physiologique et départ sécurisé.' },
      { step: 2, title: 'Parcours varié', desc: 'Parcs, sous-bois, berges de l’Isère, stimulation du flair et liberté contrôlée en longe.' },
      { step: 3, title: 'Retour serein', desc: 'Nettoyage des pattes, eau renouvelée et câlin de fin de balade.' },
    ],
  },
];

export const WORK_PRINCIPLES: WorkPrinciple[] = [
  {
    id: 1,
    title: 'Accueillir sans juger',
    subtitle: 'Une écoute bienveillante et sans préjugé',
    description: 'Derrière chaque situation et chaque comportement inhabituel, il y a une histoire singulière. Vous accueillir avec empathie sans jamais culpabiliser est la base absolue de mon intervention.',
    inPractice: 'Pas de regard moralisateur sur vos doutes ou vos difficultés passées.',
    iconName: 'HeartHandshake',
  },
  {
    id: 2,
    title: 'Observer sans interpréter',
    subtitle: 'La rigueur de l’observation clinique',
    description: 'Le contexte, les postures corporelles, les signaux d’apaisement et l’environnement immédiat : le vrai sens vient après une observation éthologique méthodique.',
    inPractice: 'Éviter les étiquettes hâtives comme "il est dominant" ou "il se venge".',
    iconName: 'Eye',
  },
  {
    id: 3,
    title: 'Communiquer sans crier',
    subtitle: 'Clarté, cohérence et calme',
    description: 'Les animaux ont besoin d’un guide prévisible et cohérent, jamais d’intimidation physique ou vocale. La douceur, l’intonation posée et la clarté des gestes sont les méthodes les plus durables.',
    inPractice: 'Renforcement des comportements souhaités et guidage pédagogique.',
    iconName: 'Volume2',
  },
  {
    id: 4,
    title: 'Expliquer sans condescendre',
    subtitle: 'La transmission du savoir pour votre autonomie',
    description: 'Vous méritez de comprendre en profondeur le "pourquoi" des réactions de votre animal. Mon objectif n’est pas de garder le secret, mais de vous transmettre toutes les clés de compréhension.',
    inPractice: 'Explications scientifiques vulgarisées et fiches claires remises après séance.',
    iconName: 'BookOpen',
  },
  {
    id: 5,
    title: 'Poser un cadre sans enfermer',
    subtitle: 'Des repères sécurisants et rassurants',
    description: 'Un cadre de vie clair et cohérent n’est pas une punition : pour l’animal comme pour l’humain, des règles stables et lisibles sont le meilleur antidote à l’anxiété.',
    inPractice: 'Mise en place de routines apaisantes adaptées à votre mode de vie.',
    iconName: 'ShieldCheck',
  },
  {
    id: 6,
    title: 'Corriger sans punir',
    subtitle: 'Comprendre le besoin derrière l’action',
    description: 'Tout comportement est porteur d’information : un besoin non satisfait, une émotion débordante, une incompréhension ou un stress territorial. Nous redirigeons avec bienveillance.',
    inPractice: 'Proposer une alternative positive plutôt que de réprimer l’expression du besoin.',
    iconName: 'Sparkles',
  },
  {
    id: 7,
    title: 'Apprendre sans stresser',
    subtitle: 'Respecter les rythmes d’apprentissage',
    description: 'Chaque binôme avance à son propre tempo, avec ses contraintes quotidiennes et ses moments de doute. Les apprentissages durables se forgent dans le plaisir et la motivation mutuelle.',
    inPractice: 'Découpage des étapes en micro-réussites pour consolider la confiance.',
    iconName: 'Smile',
  },
  {
    id: 8,
    title: 'Évoluer sans se comparer',
    subtitle: 'Votre progression est la seule qui compte',
    description: 'Oublions les vidéos parfaites des réseaux sociaux. Chaque animal a sa personnalité, sa génétique et son histoire. Nous célébrons vos propres victoires du quotidien.',
    inPractice: 'Des objectifs réalistes et personnalisés, ajustés au fur et à mesure.',
    iconName: 'TrendingUp',
  },
  {
    id: 9,
    title: 'Accompagner sans contraindre',
    subtitle: 'Co-construire une relation durable',
    description: 'Le changement profond ne s’impose jamais par la contrainte mécanique ou émotionnelle. Il se construit main dans la patte en cheminant ensemble.',
    inPractice: 'Écoute continue, soutien personnalisé et ajustement des méthodes selon vos ressentis.',
    iconName: 'Compass',
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 't1',
    author: 'Eve',
    location: 'Meylan',
    petNames: 'Nola & Embrun',
    petType: 'both',
    rating: 5,
    date: 'Janvier 2024',
    serviceUsed: 'Éducation & Pet-Sitting',
    text: "« Nadège est incroyable avec mes poilus (chat et chien) ! Elle est engagée, disponible et à l'écoute des besoins de chacun. Je ne m'inquiète absolument pas quand ils sont avec elle, je sais qu'ils sont entre de bonnes mains. Je recommande sans hésitation ! »",
  },
  {
    id: 't2',
    author: 'Dounia',
    location: 'Le Touvet',
    petNames: 'Loky (chat)',
    petType: 'cat',
    rating: 5,
    date: 'Novembre 2023',
    serviceUsed: 'Suivi Comportemental Félin & Garde',
    text: "« Nadège est professionnelle, passionnée, douce et très attentive : elle observe chaque détail pour garantir le bien-être total de notre chat. Elle a réussi l'exploit d'apprivoiser Loky en moins de 10 minutes, ce qui n'était jamais arrivé auparavant avec un inconnu. »",
  },
  {
    id: 't3',
    author: 'Marc & Sophie',
    location: 'Grenoble (Île Verte)',
    petNames: 'Roxane (Berger Australien)',
    petType: 'dog',
    rating: 5,
    date: 'Mars 2024',
    serviceUsed: 'Bilan + Pack 5 séances éducation',
    text: "« Roxane tirait énormément en laisse et paniquait au passage des vélos en ville. En 3 séances avec Nadège, nous avons appris à décoder ses signaux et à réagir sereinement. Aujourd'hui les balades le long des quais sont un pur plaisir. Mille mercis pour cette approche si humaine ! »",
  },
  {
    id: 't4',
    author: 'Camille',
    location: 'Saint-Ismier',
    petNames: 'Simba & Mallow (2 chats)',
    petType: 'cat',
    rating: 5,
    date: 'Février 2024',
    serviceUsed: 'Pet-Sitting 1 semaine',
    text: "« Des comptes-rendus avec photos chaque jour, une attention sincère portée au rythme de chacun de mes chats. En rentrant, mes chats étaient totalement détendus. Nadège est devenue ma référence absolue pour les vacances. »",
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'bilan',
    question: 'Faut-il obligatoirement commencer par le bilan ?',
    answer: "Oui, pour les prestations d'éducation et de comportementalisme canin ou félin, le bilan initial (1h30 à 2h) est une étape indispensable. Il me permet d'évaluer la situation dans son ensemble, de comprendre l'histoire de votre animal, de repérer les déclencheurs et de construire un programme 100% sur-mesure. Il comprend un compte-rendu écrit détaillé qui vous est remis sous 48h.",
  },
  {
    id: 'faq-2',
    category: 'cat',
    question: 'Intervenez-vous pour les chats aussi ?',
    answer: "Absolument ! Je suis comportementaliste canin ET félin. Marquage urinaire, éliminations hors bac, agressivité, destructions/griffades de mobilier, stress, tensions lors d'une cohabitation ou d'un déménagement : j'accompagne les chats et leurs familles avec la même rigueur éthologique.",
  },
  {
    id: 'faq-3',
    category: 'logistics',
    question: 'Quelle est votre zone d’intervention géographique ?',
    answer: "Basée à Meylan (38240), j'interviens sur toute l'agglomération Grenobloise et la vallée du Grésivaudan. Les frais de déplacement sont inclus dans un rayon de 0 à 8 km autour de Meylan (Zone 1 : Meylan, Grenoble, La Tronche, Corenc, Saint-Ismier, Montbonnot, Domène, Gières...). Entre 8 et 15 km (Zone 2 : Échirolles, Fontaine, Crolles...), un forfait de +5€ par passage s'applique. Au-delà de 15 km, un devis kilométrique personnalisé vous est proposé.",
  },
  {
    id: 'faq-4',
    category: 'dog',
    question: 'Quelles méthodes d’éducation utilisez-vous ?',
    answer: "J'utilise exclusivement des méthodes positives, éthiques et scientifiques fondées sur le renforcement positif, la compréhension des émotions et le respect du bien-être animal. Aucun outil coercitif (collier étrangleur, à pointes, électrique ou jet d'eau) n'est toléré. Mon but est de vous rendre complices et autonomes, dans le calme et la confiance mutuelle.",
  },
  {
    id: 'faq-5',
    category: 'logistics',
    question: 'Comment se passe la réservation d’un pet-sitting ?',
    answer: "Une pré-visite obligatoire de 30 minutes est effectuée à votre domicile avant toute première garde : elle est entièrement offerte ! Elle permet de faire connaissance avec votre compagnon, de noter ses habitudes (alimentation, litière, médicaments éventuels, cachettes favorites) et de récupérer les doubles de clés en toute sérénité.",
  },
  {
    id: 'faq-6',
    category: 'pricing',
    question: 'Existe-t-il des facilités de paiement ou des réductions ?',
    answer: "Oui, les packs de 5 et 10 séances d'éducation peuvent être réglés en 2 ou 3 fois sans frais. De plus, une réduction étudiante de -10% est accordée sur présentation d'un justificatif en cours de validité (applicable sur les séances individuelles hors packs et suppléments kilométriques).",
  },
  {
    id: 'faq-7',
    category: 'dog',
    question: 'À partir de quel âge puis-je commencer les séances avec mon chiot ?',
    answer: "Dès son arrivée à la maison, soit dès 8 semaines (2 mois) ! La période de 8 à 16 semaines est une fenêtre de développement essentielle. L'école du chiot vous permet d'adopter immédiatement les bonnes habitudes (sommeil, propreté, manipulations, découverte du monde) sans attendre que d'éventuels comportements gênants s'installent.",
  },
];
