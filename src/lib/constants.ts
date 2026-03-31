export const SITE_URL = process.env['NEXT_PUBLIC_SITE_URL'] || "https://comparateur-devis-artisan.fr";
export const SITE_NAME = "Comparateur Devis Artisan";
export const SITE_DESCRIPTION = "Comparez les 25 meilleurs logiciels de devis et facturation pour artisans et entreprises du BTP";

export const METIERS = {
  "plomberie-chauffage": { label: "Plomberie & Chauffage", icon: "Wrench" },
  "electricite": { label: "Électricité", icon: "Zap" },
  "peinture": { label: "Peinture", icon: "Paintbrush" },
  "maconnerie": { label: "Maçonnerie", icon: "Hammer" },
  "menuiserie": { label: "Menuiserie", icon: "Wrench" },
  "couverture": { label: "Couverture", icon: "Wrench" },
  "carrelage": { label: "Carrelage", icon: "Hammer" },
  "paysagisme": { label: "Paysagisme", icon: "Wrench" },
  "multi-corps": { label: "Multi-corps", icon: "Users" },
  "autre": { label: "Autre", icon: "Wrench" }
} as const;

export const COMPANY_SIZES = {
  "auto-entrepreneur": "Auto-entrepreneur",
  "1-5": "1-5 salariés",
  "6-20": "6-20 salariés",
  "20+": "20+ salariés"
} as const;

export const DEVIS_VOLUMES = {
  "<10": "Moins de 10/mois",
  "10-30": "10-30/mois",
  "30-100": "30-100/mois",
  "100+": "Plus de 100/mois"
} as const;

export const BUDGETS = {
  "gratuit": "Gratuit",
  "<30": "Moins de 30€/mois",
  "30-60": "30-60€/mois",
  ">60": "Plus de 60€/mois"
} as const;

export const DIGITAL_COMFORT = {
  "beginner": "Débutant - Beaucoup de support",
  "intermediate": "Intermédiaire - Interface claire",
  "advanced": "Avancé - Personnalisation poussée"
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Accueil", hasDropdown: false },
  { href: "/comparateur", label: "Comparateur", hasDropdown: false },
  { href: "/guides", label: "Guides", hasDropdown: false },
  { href: "/contact", label: "Contact", hasDropdown: false }
] as const;

export const FOOTER_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/comparateur", label: "Comparateur" },
  { href: "/guides", label: "Guides" },
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/confidentialite", label: "Confidentialité" },
  { href: "/contact", label: "Contact" }
] as const;