export type Segment = "auto-entrepreneur" | "artisan-solo" | "entreprise-btp" | "bureau-etudes" | "maitre-oeuvre";
export type Metier = "plombier" | "electricien" | "peintre" | "macon" | "menuisier" | "couvreur" | "carreleur" | "paysagiste";

export type MetierType = "plombier" | "electricien" | "peintre" | "macon" | "menuisier" | "couvreur" | "carreleur" | "paysagiste" | null;
export type CompanySizeType = "auto-entrepreneur" | "1-5" | "6-20" | "20+" | null;
export type DevisVolumeType = "<10" | "10-30" | "30-100" | "100+" | null;
export type BudgetType = "gratuit" | "<30" | "30-60" | ">60" | null;
export type DigitalComfortType = "beginner" | "intermediate" | "advanced" | null;

export interface QuizAnswers {
  metier: MetierType;
  companySize: CompanySizeType;
  devisVolume: DevisVolumeType;
  soustraitants: boolean | null;
  renovationTva: boolean | null;
  suiviRentabilite: boolean | null;
  budget: BudgetType;
  digitalComfort: DigitalComfortType;
}

export interface PlatformFeatures {
  bibliothequeOuvrages: boolean;
  devisMultiLots: boolean;
  situationsChantier: boolean;
  appMobileTerrain: boolean;
  suiviRentabilite: boolean;
  signatureElectronique: boolean;
  comptabilite: boolean;
  facturation: boolean;
  gestionStock: boolean;
  planification: boolean;
  appMobileAdmin: boolean;
  integrationCRM: boolean;
}

export interface PlatformPricing {
  startPrice: number;
  highPrice: number | null;
  pricingModel: "abonnement" | "licence" | "gratuit" | "hybrid";
  currency: "EUR" | "USD";
  billingCycle: "mensuel" | "annuel";
}

export interface PlatformScore {
  overall: number;
  devisChiffrage: number;
  suiviChantier: number;
  conformiteLegal: number;
  outilsNumeriques: number;
  support: number;
  usabilite: number;
}

export interface PlatformTarget {
  segments: Segment[];
  metiers: Metier[];
  companySize: "1-5" | "5-20" | "20-100" | "100+";
  budgetRange: "petit" | "moyen" | "eleve";
}

export interface Platform {
  id: string;
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  logo?: string;
  website: string;
  affiliateLink?: string;
  features: PlatformFeatures;
  pricing: PlatformPricing;
  scores: PlatformScore;
  target: PlatformTarget;
  pros: string[];
  cons: string[];
  support: {
    phone: boolean;
    email: boolean;
    chat: boolean;
    documentation: boolean;
    training: boolean;
  };
  alternatives: string[];
  faqItems: Array<{
    question: string;
    answer: string;
  }>;
  createdAt: string;
  updatedAt: string;
}
