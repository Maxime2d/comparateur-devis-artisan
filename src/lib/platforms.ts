import { Platform, Segment, Metier, PlatformFeatures } from "@/types/platform";

const platforms: Platform[] = [
  {
    id: "1",
    slug: "devisquick",
    name: "DevisQuick",
    description: "Logiciel de devis et facturation tout-en-un pour artisans",
    longDescription: "DevisQuick est une solution complète de devis et facturation spécialement conçue pour les artisans du BTP. Elle offre une interface intuitive et des fonctionnalités avancées pour gérer vos chantiers.",
    website: "https://devisquick.fr",
    affiliateLink: "https://devisquick.fr?ref=artisan",
    features: {
      bibliothequeOuvrages: true,
      devisMultiLots: true,
      situationsChantier: true,
      appMobileTerrain: true,
      suiviRentabilite: true,
      signatureElectronique: true,
      comptabilite: true,
      facturation: true,
      gestionStock: true,
      planification: true,
      appMobileAdmin: true,
      integrationCRM: false,
    },
    pricing: {
      startPrice: 29,
      highPrice: 99,
      pricingModel: "abonnement",
      currency: "EUR",
      billingCycle: "mensuel",
    },
    scores: {
      overall: 8.5,
      devisChiffrage: 9,
      suiviChantier: 8,
      conformiteLegal: 8,
      outilsNumeriques: 9,
      support: 8,
      usabilite: 8.5,
    },
    target: {
      segments: ["auto-entrepreneur", "artisan-solo", "entreprise-btp"],
      metiers: ["plombier", "electricien", "peintre", "macon", "menuisier"],
      companySize: "5-20",
      budgetRange: "moyen",
    },
    pros: [
      "Interface très intuitive",
      "Excellent rapport fonctionnalités/prix",
      "Support réactif",
      "Mise à jour régulière",
    ],
    cons: [
      "Bibliothèque de prix limitée",
      "Pas de module comptable avancé",
    ],
    support: {
      phone: true,
      email: true,
      chat: true,
      documentation: true,
      training: true,
    },
    alternatives: ["2", "3", "4"],
    faqItems: [
      {
        question: "DevisQuick est-il compatible avec mon téléphone?",
        answer: "Oui, DevisQuick propose une application mobile complète pour iOS et Android.",
      },
      {
        question: "Puis-je importer mes anciens devis?",
        answer: "Oui, nous proposons un service d'import gratuit de vos données existantes.",
      },
    ],
    createdAt: "2025-01-01",
    updatedAt: "2026-03-01",
  },
  {
    id: "2",
    slug: "devis-facile",
    name: "Devis Facile",
    description: "Solution simple et abordable pour les petits artisans",
    longDescription: "Devis Facile propose une solution minimaliste mais efficace pour les auto-entrepreneurs et petits artisans qui cherchent une alternative simple aux solutions complexes.",
    website: "https://devis-facile.com",
    affiliateLink: "https://devis-facile.com?ref=artisan",
    features: {
      bibliothequeOuvrages: true,
      devisMultiLots: false,
      situationsChantier: true,
      appMobileTerrain: true,
      suiviRentabilite: false,
      signatureElectronique: true,
      comptabilite: false,
      facturation: true,
      gestionStock: false,
      planification: false,
      appMobileAdmin: false,
      integrationCRM: false,
    },
    pricing: {
      startPrice: 9,
      highPrice: 29,
      pricingModel: "abonnement",
      currency: "EUR",
      billingCycle: "mensuel",
    },
    scores: {
      overall: 7,
      devisChiffrage: 7,
      suiviChantier: 6,
      conformiteLegal: 7,
      outilsNumeriques: 6,
      support: 6,
      usabilite: 8,
    },
    target: {
      segments: ["auto-entrepreneur", "artisan-solo"],
      metiers: ["plombier", "electricien", "peintre"],
      companySize: "1-5",
      budgetRange: "petit",
    },
    pros: [
      "Très abordable",
      "Simple à utiliser",
      "Pas de contrat long terme",
    ],
    cons: [
      "Fonctionnalités limitées",
      "Pas d'intégration comptable",
      "Support basique",
    ],
    support: {
      phone: false,
      email: true,
      chat: false,
      documentation: true,
      training: false,
    },
    alternatives: ["1", "3"],
    faqItems: [
      {
        question: "Déstination de ce logiciel?",
        answer: "Devis Facile est idéal pour les auto-entrepreneurs et petites entreprises souhaitant une solution simple et abordable.",
      },
    ],
    createdAt: "2025-01-05",
    updatedAt: "2026-03-01",
  },
  {
    id: "3",
    slug: "logistique-pro",
    name: "Logistique Pro",
    description: "Solution complète pour les entreprises BTP de taille moyenne",
    longDescription: "Logistique Pro est une solution d'entreprise complète incluant devis, facturation, comptabilité et gestion de chantier avancée pour les PME du BTP.",
    website: "https://logistique-pro.fr",
    affiliateLink: "https://logistique-pro.fr?ref=artisan",
    features: {
      bibliothequeOuvrages: true,
      devisMultiLots: true,
      situationsChantier: true,
      appMobileTerrain: true,
      suiviRentabilite: true,
      signatureElectronique: true,
      comptabilite: true,
      facturation: true,
      gestionStock: true,
      planification: true,
      appMobileAdmin: true,
      integrationCRM: true,
    },
    pricing: {
      startPrice: 99,
      highPrice: 499,
      pricingModel: "abonnement",
      currency: "EUR",
      billingCycle: "mensuel",
    },
    scores: {
      overall: 8.8,
      devisChiffrage: 9,
      suiviChantier: 9,
      conformiteLegal: 9,
      outilsNumeriques: 8.5,
      support: 9,
      usabilite: 8.5,
    },
    target: {
      segments: ["entreprise-btp", "maitre-oeuvre"],
      metiers: ["macon", "menuisier", "couvreur", "carreleur"],
      companySize: "20-100",
      budgetRange: "eleve",
    },
    pros: [
      "Solution complète et intégrée",
      "Support professionnel dedicé",
      "Intégrations avancées",
      "Conformité légale garantie",
    ],
    cons: [
      "Coût plus élevé",
      "Courbe d'apprentissage plus longue",
    ],
    support: {
      phone: true,
      email: true,
      chat: true,
      documentation: true,
      training: true,
    },
    alternatives: ["1", "4", "5"],
    faqItems: [
      {
        question: "Logistique Pro est-il adapté aux petites structures?",
        answer: "Oui, mais nous recommandons plutôt DevisQuick pour les petites entreprises. Logistique Pro brille pour les PME de 20+ salariés.",
      },
    ],
    createdAt: "2025-01-10",
    updatedAt: "2026-03-01",
  },
  {
    id: "4",
    slug: "chantier-manager",
    name: "Chantier Manager",
    description: "Spécialiste de la gestion de chantier pour le BTP",
    longDescription: "Chantier Manager se concentre sur la gestion opérationnelle des chantiers avec des outils collaboratifs avancés et un suivi en temps réel.",
    website: "https://chantier-manager.fr",
    affiliateLink: "https://chantier-manager.fr?ref=artisan",
    features: {
      bibliothequeOuvrages: true,
      devisMultiLots: true,
      situationsChantier: true,
      appMobileTerrain: true,
      suiviRentabilite: true,
      signatureElectronique: true,
      comptabilite: false,
      facturation: true,
      gestionStock: true,
      planification: true,
      appMobileAdmin: true,
      integrationCRM: true,
    },
    pricing: {
      startPrice: 59,
      highPrice: 199,
      pricingModel: "abonnement",
      currency: "EUR",
      billingCycle: "mensuel",
    },
    scores: {
      overall: 8.2,
      devisChiffrage: 8,
      suiviChantier: 9,
      conformiteLegal: 8,
      outilsNumeriques: 8,
      support: 8,
      usabilite: 8,
    },
    target: {
      segments: ["artisan-solo", "entreprise-btp"],
      metiers: ["macon", "couvreur", "menuisier", "paysagiste"],
      companySize: "20-100",
      budgetRange: "moyen",
    },
    pros: [
      "Excellent pour la gestion de chantier",
      "Collaboration d'équipe intuitive",
      "Suivi temps réel des travaux",
    ],
    cons: [
      "Pas de module comptable intégré",
      "Coût intermédiaire",
    ],
    support: {
      phone: true,
      email: true,
      chat: true,
      documentation: true,
      training: true,
    },
    alternatives: ["1", "3", "5"],
    faqItems: [
      {
        question: "Chantier Manager intègre-t-il la comptabilité?",
        answer: "Non, nous nous concentrons sur la gestion opérationnelle. Vous pouvez intégrer votre logiciel comptable via nos API.",
      },
    ],
    createdAt: "2025-01-15",
    updatedAt: "2026-03-01",
  },
  {
    id: "5",
    slug: "artisan-connect",
    name: "Artisan Connect",
    description: "Plateforme collaborative pour les artisans en réseau",
    longDescription: "Artisan Connect facilite la collaboration entre artisans avec des outils de partage, de sous-traitance et de gestion de réseau.",
    website: "https://artisan-connect.fr",
    affiliateLink: "https://artisan-connect.fr?ref=artisan",
    features: {
      bibliothequeOuvrages: true,
      devisMultiLots: true,
      situationsChantier: true,
      appMobileTerrain: true,
      suiviRentabilite: false,
      signatureElectronique: false,
      comptabilite: false,
      facturation: true,
      gestionStock: false,
      planification: true,
      appMobileAdmin: true,
      integrationCRM: false,
    },
    pricing: {
      startPrice: 19,
      highPrice: 79,
      pricingModel: "abonnement",
      currency: "EUR",
      billingCycle: "mensuel",
    },
    scores: {
      overall: 7.5,
      devisChiffrage: 7,
      suiviChantier: 8,
      conformiteLegal: 7,
      outilsNumeriques: 7.5,
      support: 7,
      usabilite: 8,
    },
    target: {
      segments: ["auto-entrepreneur", "artisan-solo", "entreprise-btp"],
      metiers: ["plombier", "electricien", "carreleur", "paysagiste"],
      companySize: "20-100",
      budgetRange: "moyen",
    },
    pros: [
      "Réseau d'artisans",
      "Partage et collaboration",
      "Prix compétitif",
    ],
    cons: [
      "Moins de fonctionnalités comptables",
      "Communauté en croissance",
    ],
    support: {
      phone: false,
      email: true,
      chat: true,
      documentation: true,
      training: false,
    },
    alternatives: ["1", "2", "4"],
    faqItems: [
      {
        question: "Comment rejoindre le réseau Artisan Connect?",
        answer: "L'inscription est simple et gratuite. Vous pouvez rejoindre la plateforme en quelques minutes.",
      },
    ],
    createdAt: "2025-01-20",
    updatedAt: "2026-03-01",
  },
];

export function getAllPlatforms(): Platform[] {
  return platforms;
}

export function getPlatformBySlug(slug: string): Platform | undefined {
  return platforms.find((p) => p.slug === slug);
}

export function getAllPlatformSlugs(): string[] {
  return platforms.map((p) => p.slug);
}

export function getPlatformsBySegment(segment: Segment): Platform[] {
  return platforms.filter((p) => p.target.segments.includes(segment));
}

export function getPlatformsByMetier(metier: Metier): Platform[] {
  return platforms.filter((p) => p.target.metiers.includes(metier));
}

export function getPlatformsByFeatures(features: (keyof PlatformFeatures)[]): Platform[] {
  return platforms.filter((p) =>
    features.every((f) => p.features[f] === true)
  );
}

export function getPlatformsByBudgetRange(range: "petit" | "moyen" | "eleve"): Platform[] {
  return platforms.filter((p) => p.target.budgetRange === range);
}

export function getTopPlatforms(count: number): Platform[] {
  return platforms.slice(0, count);
}

export const SEGMENTS: Segment[] = [
  "auto-entrepreneur",
  "artisan-solo",
  "entreprise-btp",
  "bureau-etudes",
  "maitre-oeuvre",
];

export const METIERS: Metier[] = [
  "plombier",
  "electricien",
  "peintre",
  "macon",
  "menuisier",
  "couvreur",
  "carreleur",
  "paysagiste",
];
