const defaultAdmission =
  "Formation ouverte aux jeunes, professionnels et personnes souhaitant acquérir une compétence métier. Admission après étude du dossier.";

const defaultCertification =
  "Les apprenants obtiennent après validation un Diplôme de Qualification Professionnelle (DQP) ou un Certificat de Qualification Professionnelle (CQP).";

function createProgram({
  slug,
  title,
  description,
  objectives,
  modules,
  skills,
  careers,
}) {
  return {
    slug,
    title,
    description,
    duration: "09 mois",
    level: "Formation professionnelle",
    certification: defaultCertification,
    objectives,
    modules,
    skills,
    careers,
    admission: defaultAdmission,
  };
}

export const trainingOverview = {
  name: "CFP BMB NEW AFRICA",
  positioning:
    "Formations certifiantes et adaptées aux exigences du marché.",
  promise:
    "Transformer les potentiels en professionnels qualifiés, prêts à l'emploi.",
  currentTrainingAnnouncement:
    "Lancement de la formation des personnels du groupement FEDIVDED, YAD CONSTRUCTION ET DELTA CONSTRUCTION au CFP BMB NEW AFRICA.",
};

export const trainingPrograms = [
  createProgram({
    slug: "qhse",
    title: "QHSE",
    description:
      "Cette formation prépare les apprenants à maîtriser les règles de qualité, hygiène, sécurité et environnement dans les entreprises, les chantiers et les unités techniques.",
    objectives: [
      "Comprendre les fondamentaux qualité, hygiène, sécurité et environnement.",
      "Identifier les risques professionnels et proposer des mesures de prévention.",
      "Appliquer les consignes de sécurité sur les chantiers et en entreprise.",
      "Participer au suivi QHSE et à l'amélioration continue.",
    ],
    modules: [
      "Introduction au management QHSE",
      "Identification et évaluation des risques",
      "Sécurité sur chantier et en atelier",
      "Hygiène, environnement et prévention",
      "Outils de contrôle et reporting QHSE",
    ],
    skills: [
      "Autonomie dans l'application des procédures de sécurité.",
      "Capacité à intervenir sur des situations réelles de prévention.",
      "Maîtrise des outils de suivi QHSE.",
    ],
    careers: [
      "Assistant QHSE",
      "Agent de prévention",
      "Technicien sécurité",
      "Responsable sécurité chantier",
    ],
  }),
  createProgram({
    slug: "platre-staff",
    title: "Plâtre / Staff",
    description:
      "Cette formation développe les compétences nécessaires pour réaliser des ouvrages en plâtre et staff décoratif, de la préparation des supports aux finitions.",
    objectives: [
      "Maîtriser les bases du plâtre et du staff décoratif.",
      "Utiliser les outils professionnels de pose, moulage et finition.",
      "Réaliser des travaux pratiques en atelier.",
      "Répondre aux besoins des entreprises de finition bâtiment.",
    ],
    modules: [
      "Matériaux, supports et préparation",
      "Techniques de pose du plâtre",
      "Moulage et éléments décoratifs en staff",
      "Finitions, ponçage et contrôle qualité",
      "Sécurité et organisation du chantier",
    ],
    skills: [
      "Maîtrise technique des ouvrages décoratifs.",
      "Autonomie sur les travaux de finition.",
      "Capacité à intervenir sur des projets réels.",
    ],
    careers: [
      "Staffeur",
      "Plâtrier qualifié",
      "Technicien finition bâtiment",
      "Entrepreneur indépendant",
    ],
  }),
  createProgram({
    slug: "epoxy-3d",
    title: "Époxy 3D",
    description:
      "Cette formation prépare les apprenants à réaliser des revêtements décoratifs en résine époxy 3D pour les espaces professionnels et résidentiels.",
    objectives: [
      "Comprendre les propriétés de la résine époxy.",
      "Préparer correctement les supports.",
      "Appliquer les techniques de pose et de finition 3D.",
      "Réaliser des décors durables et esthétiques.",
    ],
    modules: [
      "Présentation des résines et accessoires",
      "Préparation des sols et supports",
      "Mélange, dosage et application",
      "Création d'effets décoratifs 3D",
      "Protection, finition et entretien",
    ],
    skills: [
      "Réalisation de surfaces décoratives professionnelles.",
      "Maîtrise des dosages et délais d'application.",
      "Capacité à livrer un chantier propre et durable.",
    ],
    careers: [
      "Applicateur résine époxy",
      "Technicien revêtement décoratif",
      "Entrepreneur indépendant",
      "Agent en entreprise de finition",
    ],
  }),
  createProgram({
    slug: "formation-en-platre",
    title: "Formation en plâtre",
    description:
      "Cette formation initie les apprenants aux techniques professionnelles de préparation, pose et finition des ouvrages en plâtre.",
    objectives: [
      "Maîtriser les bases du métier de plâtrier.",
      "Préparer les surfaces et matériaux.",
      "Réaliser des travaux pratiques encadrés.",
      "Respecter les exigences de qualité et de sécurité.",
    ],
    modules: [
      "Outillage et matériaux",
      "Préparation des supports",
      "Pose et dressage du plâtre",
      "Réparation et finition",
      "Organisation du poste de travail",
    ],
    skills: [
      "Autonomie professionnelle en travaux de plâtre.",
      "Maîtrise des finitions courantes.",
      "Capacité à travailler en atelier et sur chantier.",
    ],
    careers: [
      "Plâtrier",
      "Aide staffeur",
      "Technicien finition",
      "Entrepreneur indépendant",
    ],
  }),
  createProgram({
    slug: "dessin-batiment",
    title: "Dessin Bâtiment",
    description:
      "Cette formation développe les compétences nécessaires pour lire, comprendre et produire des plans techniques utilisés dans les projets de bâtiment.",
    objectives: [
      "Lire et interpréter les plans de bâtiment.",
      "Produire des dessins techniques clairs.",
      "Utiliser les conventions graphiques professionnelles.",
      "Accompagner la préparation des travaux.",
    ],
    modules: [
      "Bases du dessin technique",
      "Lecture de plans",
      "Coupes, façades et détails",
      "Représentation des ouvrages",
      "Présentation d'un dossier graphique",
    ],
    skills: [
      "Maîtrise des plans de construction.",
      "Rigueur dans la représentation technique.",
      "Capacité à collaborer avec les équipes projet.",
    ],
    careers: [
      "Dessinateur bâtiment",
      "Assistant bureau d'études",
      "Technicien de projet",
      "Entrepreneur indépendant",
    ],
  }),
  createProgram({
    slug: "architecture",
    title: "Architecture",
    description:
      "Cette formation initie les apprenants aux bases de la conception architecturale, de l'organisation des espaces et de la présentation de projets.",
    objectives: [
      "Comprendre les principes de conception architecturale.",
      "Organiser les espaces selon les usages.",
      "Lire et produire des documents de projet.",
      "Présenter une proposition architecturale structurée.",
    ],
    modules: [
      "Fondamentaux de l'architecture",
      "Analyse des besoins et esquisses",
      "Plans, façades et volumes",
      "Matériaux et contraintes techniques",
      "Présentation d'un projet",
    ],
    skills: [
      "Capacité à structurer une idée de projet.",
      "Maîtrise des bases graphiques et techniques.",
      "Autonomie dans la préparation d'un dossier simple.",
    ],
    careers: [
      "Assistant concepteur",
      "Dessinateur-projeteur",
      "Technicien en cabinet",
      "Entrepreneur indépendant",
    ],
  }),
  createProgram({
    slug: "electricite-batiment",
    title: "Électricité bâtiment",
    description:
      "Cette formation prépare les apprenants à installer, contrôler et maintenir les réseaux électriques dans les bâtiments résidentiels et professionnels.",
    objectives: [
      "Maîtriser les bases de l'électricité bâtiment.",
      "Lire les plans et schémas électriques.",
      "Réaliser des installations conformes.",
      "Diagnostiquer et maintenir les équipements.",
    ],
    modules: [
      "Notions fondamentales d'électricité",
      "Lecture des plans et schémas",
      "Installation électrique bâtiment",
      "Maintenance et dépannage",
      "Sécurité électrique",
    ],
    skills: [
      "Maîtrise technique des installations bâtiment.",
      "Autonomie en diagnostic et intervention.",
      "Respect des règles de sécurité.",
    ],
    careers: [
      "Électricien bâtiment",
      "Technicien de maintenance",
      "Agent en entreprise",
      "Entrepreneur indépendant",
    ],
  }),
  createProgram({
    slug: "electricite-industrielle",
    title: "Électricité industrielle",
    description:
      "Cette formation développe les compétences nécessaires pour intervenir sur les installations électriques industrielles et les équipements techniques.",
    objectives: [
      "Comprendre les circuits et équipements industriels.",
      "Lire les schémas de commande et puissance.",
      "Assurer l'installation et la maintenance.",
      "Intervenir dans le respect des normes de sécurité.",
    ],
    modules: [
      "Électricité industrielle fondamentale",
      "Schémas de commande et puissance",
      "Armoires et protections électriques",
      "Maintenance industrielle",
      "Sécurité et consignation",
    ],
    skills: [
      "Capacité d'intervention en environnement industriel.",
      "Maîtrise du dépannage électrique.",
      "Rigueur technique et sécurité.",
    ],
    careers: [
      "Technicien électricité industrielle",
      "Agent de maintenance",
      "Responsable technique",
      "Entrepreneur indépendant",
    ],
  }),
  createProgram({
    slug: "plomberie",
    title: "Plomberie",
    description:
      "Cette formation prépare les apprenants aux travaux d'installation, de réparation et de maintenance des réseaux de plomberie.",
    objectives: [
      "Maîtriser les bases du métier de plombier.",
      "Lire les plans et préparer les interventions.",
      "Installer les réseaux et équipements sanitaires.",
      "Diagnostiquer les pannes et assurer la maintenance.",
    ],
    modules: [
      "Matériaux et outillage",
      "Lecture de plans plomberie",
      "Installation des réseaux",
      "Pose d'équipements sanitaires",
      "Maintenance et dépannage",
    ],
    skills: [
      "Autonomie sur les installations courantes.",
      "Maîtrise des raccordements et réparations.",
      "Capacité à intervenir sur chantier.",
    ],
    careers: [
      "Plombier qualifié",
      "Technicien sanitaire",
      "Agent de maintenance",
      "Entrepreneur indépendant",
    ],
  }),
  createProgram({
    slug: "climatisation",
    title: "Climatisation",
    description:
      "Cette formation forme les apprenants à l'installation, l'entretien et la maintenance des systèmes de climatisation.",
    objectives: [
      "Comprendre le fonctionnement des systèmes de climatisation.",
      "Installer les équipements selon les règles professionnelles.",
      "Réaliser les opérations d'entretien.",
      "Diagnostiquer les dysfonctionnements courants.",
    ],
    modules: [
      "Principes du froid et de la climatisation",
      "Outillage et composants",
      "Installation des unités",
      "Entretien préventif",
      "Diagnostic et maintenance",
    ],
    skills: [
      "Maîtrise des installations de climatisation.",
      "Capacité de maintenance préventive et corrective.",
      "Intervention professionnelle en clientèle.",
    ],
    careers: [
      "Technicien climatisation",
      "Agent de maintenance",
      "Installateur qualifié",
      "Entrepreneur indépendant",
    ],
  }),
  createProgram({
    slug: "energie-renouvelable",
    title: "Énergie renouvelable",
    description:
      "Cette formation introduit les apprenants aux solutions d'énergie renouvelable adaptées aux besoins des ménages, entreprises et projets techniques.",
    objectives: [
      "Comprendre les bases des systèmes d'énergie renouvelable.",
      "Identifier les composants d'une installation.",
      "Participer au dimensionnement et à la pose.",
      "Assurer les contrôles et l'entretien.",
    ],
    modules: [
      "Principes des énergies renouvelables",
      "Composants et équipements",
      "Dimensionnement de base",
      "Installation et raccordement",
      "Entretien et sécurité",
    ],
    skills: [
      "Capacité à intervenir sur des solutions renouvelables.",
      "Maîtrise des bases techniques de pose.",
      "Sens de la sécurité et du contrôle qualité.",
    ],
    careers: [
      "Technicien énergie renouvelable",
      "Installateur",
      "Agent en entreprise technique",
      "Entrepreneur indépendant",
    ],
  }),
  createProgram({
    slug: "topographie",
    title: "Topographie",
    description:
      "Cette formation prépare les apprenants aux relevés de terrain, à l'utilisation des outils de mesure et à la préparation des informations utiles aux projets BTP.",
    objectives: [
      "Comprendre les bases du relevé topographique.",
      "Utiliser les outils de mesure professionnels.",
      "Préparer les données nécessaires aux travaux.",
      "Travailler avec précision sur le terrain.",
    ],
    modules: [
      "Bases de la topographie",
      "Mesures de distances et niveaux",
      "Relevés de terrain",
      "Lecture et exploitation des données",
      "Sécurité et organisation terrain",
    ],
    skills: [
      "Précision dans les relevés.",
      "Maîtrise des outils de mesure.",
      "Capacité à accompagner des projets BTP.",
    ],
    careers: [
      "Assistant topographe",
      "Technicien terrain",
      "Agent en bureau d'études",
      "Entrepreneur indépendant",
    ],
  }),
  createProgram({
    slug: "decoration-interieure",
    title: "Décoration intérieure",
    description:
      "Cette formation développe les compétences nécessaires pour aménager, harmoniser et valoriser les espaces intérieurs.",
    objectives: [
      "Comprendre les principes de décoration intérieure.",
      "Choisir les matériaux, couleurs et finitions.",
      "Préparer une proposition décorative cohérente.",
      "Réaliser des travaux pratiques d'aménagement.",
    ],
    modules: [
      "Principes de composition intérieure",
      "Couleurs, matériaux et finitions",
      "Lecture des espaces",
      "Présentation d'un projet décoratif",
      "Suivi de réalisation",
    ],
    skills: [
      "Créativité appliquée aux espaces.",
      "Maîtrise des choix de finition.",
      "Capacité à accompagner un client ou un chantier.",
    ],
    careers: [
      "Décorateur intérieur",
      "Assistant aménagement",
      "Technicien finition",
      "Entrepreneur indépendant",
    ],
  }),
  createProgram({
    slug: "informatique",
    title: "Informatique",
    description:
      "Cette formation développe les compétences numériques utiles à l'insertion professionnelle, à la bureautique et aux environnements informatiques modernes.",
    objectives: [
      "Maîtriser les bases de l'environnement informatique.",
      "Utiliser les outils professionnels courants.",
      "Organiser et traiter des informations numériques.",
      "Répondre aux besoins numériques des entreprises.",
    ],
    modules: [
      "Fondamentaux de l'informatique",
      "Bureautique professionnelle",
      "Organisation des fichiers et données",
      "Internet et communication numérique",
      "Bonnes pratiques et sécurité",
    ],
    skills: [
      "Autonomie dans l'utilisation des outils numériques.",
      "Capacité à produire des documents professionnels.",
      "Maîtrise des bases de la communication digitale.",
    ],
    careers: [
      "Assistant informatique",
      "Agent bureautique",
      "Opérateur numérique",
      "Entrepreneur indépendant",
    ],
  }),
  createProgram({
    slug: "intelligence-artificielle",
    title: "Intelligence Artificielle",
    description:
      "Cette formation initie les apprenants aux usages professionnels de l'intelligence artificielle pour améliorer la productivité, l'analyse et la création de contenus.",
    objectives: [
      "Comprendre les usages de l'intelligence artificielle.",
      "Utiliser des outils IA dans un cadre professionnel.",
      "Structurer des demandes et analyser les résultats.",
      "Appliquer l'IA à des situations de travail réelles.",
    ],
    modules: [
      "Introduction à l'intelligence artificielle",
      "Outils IA pour la productivité",
      "Rédaction, analyse et automatisation",
      "Bonnes pratiques et limites",
      "Cas pratiques professionnels",
    ],
    skills: [
      "Utilisation responsable des outils IA.",
      "Capacité à améliorer les processus de travail.",
      "Autonomie dans les cas d'usage numériques.",
    ],
    careers: [
      "Assistant numérique",
      "Opérateur IA",
      "Agent en entreprise",
      "Entrepreneur indépendant",
    ],
  }),
];

export const trainingAdmissions = [defaultAdmission];
export const trainingFees = [];
export const trainingCalendar = [];
export const trainingCertifications = [defaultCertification];
export const trainingOutcomes = [
  "Autonomie professionnelle",
  "Maîtrise technique",
  "Capacité à intervenir sur des projets réels",
];

export const trainingWorkshops = [
  {
    title: "Atelier QHSE",
    description:
      "Mises en situation autour de la prévention, des équipements de protection et du contrôle des risques.",
    image: "/media/formations/qhse/qhse.jpg",
  },
  {
    title: "Atelier bâtiment",
    description:
      "Travaux pratiques encadrés pour relier les apprentissages aux réalités du chantier.",
    image: "/media/ateliers/atelier-btp.jpg",
  },
  {
    title: "Atelier électricité",
    description:
      "Manipulation des outils, lecture de schémas et exercices d'installation en conditions pratiques.",
    image: "/media/formations/electricite/electricite.jpg",
  },
  {
    title: "Atelier plomberie",
    description:
      "Apprentissage des raccordements, réparations et gestes professionnels du métier.",
    image: "/media/services/plomberie/plomberie (2).jpeg",
  },
  {
    title: "Atelier Staff",
    description:
      "Réalisation d'éléments décoratifs, finitions et travaux concrets en atelier.",
    image: "/media/formations/Staff/staff 3.jpeg",
  },
  {
    title: "Atelier informatique",
    description:
      "Exercices numériques encadrés pour développer des compétences directement utilisables.",
    image: "/media/formations/informatique/informatique.jpg",
  },
];

export const trainingDocuments = [
  {
    title: "Fiche d'inscription",
    type: "pdf",
    sourceFile: "fiche dinscription.pdf",
    url: "/media/documents/fiche-inscription.pdf.pdf",
  },
];
