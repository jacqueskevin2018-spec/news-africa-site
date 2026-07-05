function createService(slug, title, description) {
  return { slug, title, description };
}

export const buildingServicesOverview = {
  title: "Des Réalisations Concrètes",
  positioning:
    "NEWS-AFRICA SARL accompagne les projets de construction et de rénovation, de la conception à la livraison.",
  promise:
    "Transformer les idées en structures solides et esthétiques avec un accompagnement professionnel.",
  qualityCommitment:
    "Qualité, sécurité et innovation sont au cœur de chaque projet.",
};

export const buildingServices = [
  createService(
    "maconnerie",
    "Maçonnerie",
    "Travaux de construction, élévation, reprise et finition des ouvrages maçonnés pour des projets solides et durables.",
  ),
  createService(
    "dessin-batiment",
    "Dessin Bâtiment",
    "Préparation de plans, esquisses et documents techniques utiles à l'étude et à l'exécution des projets.",
  ),
  createService(
    "securite-incendie",
    "Sécurité Incendie",
    "Mise en place de solutions de prévention, signalisation et accompagnement sécurité pour les bâtiments.",
  ),
  createService(
    "serrurier-depanneur-installateur",
    "Serrurier Dépanneur Installateur",
    "Installation, entretien et dépannage des systèmes de fermeture pour bâtiments professionnels et résidentiels.",
  ),
  createService(
    "plomberie-industrielle",
    "Plomberie Industrielle",
    "Interventions sur réseaux techniques, installations et maintenance de plomberie pour usages professionnels.",
  ),
  createService(
    "charpente",
    "Charpente",
    "Travaux de charpente, assemblage et préparation de structures adaptées aux contraintes du projet.",
  ),
  createService(
    "coffrage-bois-ferraillage",
    "Coffrage bois / Ferraillage",
    "Préparation des coffrages et armatures nécessaires aux ouvrages en béton armé.",
  ),
  createService(
    "carrelage",
    "Carrelage",
    "Pose de revêtements de sols et murs avec une attention portée à l'alignement, la finition et la durabilité.",
  ),
  createService(
    "plomberie",
    "Plomberie",
    "Installation, réparation et maintenance des réseaux d'eau, évacuations et équipements sanitaires.",
  ),
  createService(
    "platre",
    "Plâtre",
    "Réalisation d'ouvrages en plâtre, finitions murales et éléments décoratifs intérieurs.",
  ),
  createService(
    "climatisation-batiment",
    "Climatisation du bâtiment",
    "Installation, entretien et maintenance des systèmes de climatisation pour espaces professionnels et privés.",
  ),
  createService(
    "electricite-batiment",
    "Électricité du bâtiment",
    "Installation, contrôle et maintenance des réseaux électriques dans les bâtiments.",
  ),
  createService(
    "electricite-industrielle",
    "Électricité Industrielle",
    "Intervention sur équipements électriques industriels, armoires, protections et maintenance technique.",
  ),
  createService(
    "peinture",
    "Peinture",
    "Travaux de préparation, peinture et finition pour valoriser et protéger les espaces intérieurs et extérieurs.",
  ),
  createService(
    "energie-renouvelable",
    "Énergie renouvelable",
    "Accompagnement technique pour solutions énergétiques modernes adaptées aux besoins du bâtiment.",
  ),
  createService(
    "soudure",
    "Soudure",
    "Travaux d'assemblage, réparation et fabrication métallique pour usages bâtiment et techniques.",
  ),
  createService(
    "geometre-topographe",
    "Géomètre / Topographe",
    "Relevés, mesures et appui technique pour l'implantation et le suivi des projets.",
  ),
  createService(
    "voirie-reseaux-divers",
    "Voirie et Réseaux Divers",
    "Appui aux travaux de voirie, réseaux et aménagements extérieurs.",
  ),
  createService(
    "decoration-interieur",
    "Décoration d'intérieur",
    "Conseil, aménagement et finitions décoratives pour des espaces fonctionnels et harmonieux.",
  ),
  createService(
    "geotechnique",
    "Géotechnique",
    "Accompagnement technique lié à la compréhension des sols et aux contraintes de construction.",
  ),
  createService(
    "etancheite",
    "Étanchéité",
    "Travaux de protection contre les infiltrations et traitement des zones exposées à l'humidité.",
  ),
  createService(
    "qhse",
    "QHSE",
    "Accompagnement qualité, hygiène, sécurité et environnement pour organiser des interventions plus sûres.",
  ),
];

export const buildingProjects = [
  {
    title: "Projet de Réhabilitation du circuit électrique de la Mairie de DIBAMBA",
    category: "Électricité",
    description:
      "Intervention technique sur le circuit électrique afin d'améliorer la sécurité et la fiabilité des installations.",
    media: ["/media/partenaires/DIBAMBA.webp"],
  },
  {
    title: "Maintenance des climatiseurs à la CAMPOST",
    category: "Climatisation",
    description:
      "Maintenance des équipements de climatisation pour assurer le confort, la performance et la continuité du service.",
    media: ["/media/partenaires/CAMPOST.jpg"],
  },
];
