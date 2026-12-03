export type ActiviteMaster = {
  id: string;
  titre: string;
  date: string;
  lieu?: string;
  image: string;
  description: string;
  imageWidth: number;
  imageHeight: number;
};

export const activitesMaster: readonly ActiviteMaster[] = [
  {
    id: "atelier-art-plastique-2026-03-31",
    titre: "Atelier d’Art Plastique",
    date: "31 mars 2026, à 14h30",
    lieu: "ISPITS Agadir, salle 14",
    image: "/activites/2026-03-31-atelier-art-plastique.jpg",
    imageWidth: 1265,
    imageHeight: 1789,
    description:
      "Organisé dans le cadre du module « Culture & Art Skills », cet atelier d’art plastique s’adresse aux étudiants du Master Pratiques Avancées en Urgentologie. Il a été animé par le Pr Mohammed Berrada, artiste peintre et professeur d’arts plastiques au Ministère de l’Éducation nationale, sous la coordination et la modération du Pr Latifa El Abdellaoui, enseignante-chercheure à l’ISPITS d’Agadir, et la coordination du master par le Pr Rkia Eddabra. Cette séance propose aux étudiants de s’initier à la pratique artistique, en complément de leur formation clinique.",
  },
  {
    id: "culture-humanite-2026-02-13",
    titre: "Conférence « Culture et Humanité : Approches interculturelles »",
    date: "13 février 2026, à 9h00",
    lieu: "ISPITS Agadir, amphithéâtre",
    image: "/activites/2026-02-13-conference-culture-et-humanite-approches-interculturelles.jpg",
    imageWidth: 904,
    imageHeight: 1280,
    description:
      "Cette conférence a été organisée au profit des étudiants du Master Pratiques Avancées en Urgentologie (MPAU) et du Master Pratiques Avancées en Oncologie et Soins Palliatifs (MPAOSP). Elle a été animée par le Pr Rabia Maaroufi, enseignante-chercheure à la Faculté des Lettres et Sciences Humaines d’Agadir (Ibn Zohr), sous la coordination et la modération du Pr Latifa El Abdellaoui, avec les coordinateurs des deux masters, le Pr Rkia Eddabra et le Pr Slimane Semghouli. Elle invite à réfléchir à l’importance de la dimension culturelle dans la pratique des soins.",
  },
  {
    id: "atelier-brainstorming-2026-01-16",
    titre: "Atelier artistique « Brainstorming »",
    date: "Vendredi 16 janvier 2026, de 9h15 à 12h00",
    lieu: "ISPITS Agadir, Hôpital Hassan II, route de Marrakech",
    image: "/activites/2026-01-16-atelier-artistique-brainstorming.jpg",
    imageWidth: 458,
    imageHeight: 648,
    description:
      "Cet atelier mêle expression artistique et réflexion collective autour du brainstorming. Il a été animé par M. Abderrazzak Zitouny, directeur artistique du Centre des Nouveaux Médias et Arts Vivants Winart, et modéré par le Pr Latifa El Abdellaoui, enseignante-chercheure à l’ISPITS d’Agadir. Il s’est déroulé sous la coordination du Pr Rkia Eddabra, coordonnatrice du Master Pratiques Avancées en Urgentologie.",
  },
  {
    id: "journee-secourisme-2025-11-29",
    titre: "Journée Secourisme",
    date: "Samedi 29 novembre 2025, de 9h00 à 13h00",
    lieu: "ISPITS Agadir, amphithéâtre et espace de simulation",
    image: "/activites/2025-11-29-journee-secourisme.jpg",
    imageWidth: 532,
    imageHeight: 596,
    description:
      "Cette journée de formation pratique en secourisme s'adresse aux étudiants en sciences infirmières. Organisée à l'ISPITS d'Agadir, elle s'est appuyée sur l'amphithéâtre et sur l'espace de simulation de l'institut pour permettre aux participants de s'exercer aux gestes de premiers secours. Les inscriptions se faisaient en ligne, via le formulaire indiqué sur l'affiche.",
  },
  {
    id: "demarche-qualite-2025-07-09",
    titre: "Conférence « Démarche qualité et accréditation des hôpitaux au Maroc »",
    date: "9 juillet 2025, à 14h00",
    image: "/activites/2025-07-09-conference-demarche-qualite-et-accreditation-des-hopitaux-au-maroc.jpg",
    imageWidth: 458,
    imageHeight: 648,
    description:
      "Cette conférence, organisée par le Master Pratiques Avancées en Urgentologie, a été animée par le Dr Abdellah Aguizir, attaché scientifique au CHR Hassan II d’Agadir. Elle a abordé la démarche qualité et l’accréditation des établissements hospitaliers au Maroc, des enjeux essentiels pour la sécurité des patients et l’amélioration des pratiques de soins. La coordination du master était assurée par le Pr Rkia Eddabra.",
  },
  {
    id: "rencontre-parcours-infirmier-2025-04-10",
    titre: "Rencontre-débat « Le parcours d’un infirmier entre engagement et dépassement de soi »",
    date: "10 avril 2025, à partir de 13h00",
    lieu: "Faculté de médecine et de pharmacie d’Agadir",
    image: "/activites/2025-04-10-rencontre-debat-parcours-infirmier-engagement-depassement-de-soi.jpg",
    imageWidth: 458,
    imageHeight: 648,
    description:
      "Cette rencontre-débat a été organisée conjointement par les étudiants du Master Pratiques Avancées en Urgentologie et du Master Pratiques Avancées en Oncologie et Soins Palliatifs, sous l’encadrement du Pr Latifa El Abdellaoui. Animée par l’étudiante Malika Chibane, elle a donné la parole à l’étudiant Noureddine El Aadam, invité, pour partager son parcours d’infirmier, entre engagement professionnel et dépassement de soi.",
  },
];