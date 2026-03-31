import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(
  price: number | null,
  currency: string = "EUR"
): string {
  if (price === null) return "Gratuit";
  if (price === 0) return "Gratuit";

  const formatter = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  return formatter.format(price);
}

export function formatPriceRange(
  min: number | null,
  max: number | null,
  currency: string = "EUR"
): string {
  if (min === null && max === null) return "Gratuit";
  if (min === null || min === 0) return `Jusqu'à ${formatPrice(max, currency)}`;
  if (max === null) return `À partir de ${formatPrice(min, currency)}`;
  if (min === max) return formatPrice(min, currency);

  return `${formatPrice(min, currency)} - ${formatPrice(max, currency)}`;
}

export function getScoreColor(score: number): string {
  if (score >= 4.5) return "text-green-600 dark:text-green-400";
  if (score >= 4) return "text-emerald-600 dark:text-emerald-400";
  if (score >= 3.5) return "text-lime-600 dark:text-lime-400";
  if (score >= 3) return "text-yellow-600 dark:text-yellow-400";
  if (score >= 2) return "text-orange-600 dark:text-orange-400";
  return "text-red-600 dark:text-red-400";
}

export function getScoreBgColor(score: number): string {
  if (score >= 4.5) return "bg-green-50 dark:bg-green-950";
  if (score >= 4) return "bg-emerald-50 dark:bg-emerald-950";
  if (score >= 3.5) return "bg-lime-50 dark:bg-lime-950";
  if (score >= 3) return "bg-yellow-50 dark:bg-yellow-950";
  if (score >= 2) return "bg-orange-50 dark:bg-orange-950";
  return "bg-red-50 dark:bg-red-950";
}

export function getScoreBadgeColor(
  score: number
): "green" | "emerald" | "lime" | "yellow" | "orange" | "red" {
  if (score >= 4.5) return "green";
  if (score >= 4) return "emerald";
  if (score >= 3.5) return "lime";
  if (score >= 3) return "yellow";
  if (score >= 2) return "orange";
  return "red";
}

export function getScoreLabel(score: number): string {
  if (score >= 4.5) return "Excellent";
  if (score >= 4) return "Très bon";
  if (score >= 3.5) return "Bon";
  if (score >= 3) return "Satisfaisant";
  if (score >= 2) return "Passable";
  return "Insuffisant";
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function unslugify(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + "...";
}

export function getLabelForValue<T extends { value: string; label: string }>(
  items: readonly T[],
  value: string | null
): string | undefined {
  if (!value) return undefined;
  return items.find((item) => item.value === value)?.label;
}

export function getLabelForValues<T extends { value: string; label: string }>(
  items: readonly T[],
  values: (string | null)[]
): string[] {
  return values
    .filter((v) => v !== null)
    .map((v) => items.find((item) => item.value === v)?.label || v)
    .filter(Boolean);
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };

    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

export function calculateCompatibilityScore(
  platformMetiers: string[],
  platformSizes: string[],
  platformSegments: string[],
  userMetier: string | null,
  userSize: string | null,
  userSegment: string | null
): number {
  let score = 0;
  const maxScore = 3;

  if (userMetier && platformMetiers.includes(userMetier)) {
    score += 1;
  }

  if (userSize && platformSizes.includes(userSize)) {
    score += 1;
  }

  if (userSegment && platformSegments.includes(userSegment)) {
    score += 1;
  }

  return Math.round((score / maxScore) * 100);
}

export function sortPlatforms(
  platforms: any[], // eslint-disable-line @typescript-eslint/no-explicit-any
  sortBy: "relevance" | "price" | "score" | "name"
): any[] { // eslint-disable-line @typescript-eslint/no-explicit-any
  const sorted = [...platforms];

  switch (sortBy) {
    case "price":
      return sorted.sort((a, b) => {
        const priceA = a.pricing.startsAt ?? Infinity;
        const priceB = b.pricing.startsAt ?? Infinity;
        return priceA - priceB;
      });

    case "score":
      return sorted.sort((a, b) => b.scores.overall - a.scores.overall);

    case "name":
      return sorted.sort((a, b) => a.name.localeCompare(b.name, "fr"));

    case "relevance":
    default:
      return sorted;
  }
}

export function filterPlatforms(
  platforms: any[], // eslint-disable-line @typescript-eslint/no-explicit-any
  filters: {
    sizes?: string[];
    metiers?: string[];
    budgetMax?: number;
    minScore?: number;
    searchQuery?: string;
  }
): any[] { // eslint-disable-line @typescript-eslint/no-explicit-any
  return platforms.filter((platform) => {
    if (
      filters.sizes &&
      filters.sizes.length > 0 &&
      !filters.sizes.some((size) => platform.target.sizes.includes(size))
    ) {
      return false;
    }

    if (
      filters.metiers &&
      filters.metiers.length > 0 &&
      !filters.metiers.some((metier) => platform.target.metiers.includes(metier))
    ) {
      return false;
    }

    if (
      filters.budgetMax !== undefined &&
      platform.pricing.startsAt !== null &&
      platform.pricing.startsAt > filters.budgetMax
    ) {
      return false;
    }

    if (
      filters.minScore !== undefined &&
      platform.scores.overall < filters.minScore
    ) {
      return false;
    }

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      const matchesName = platform.name.toLowerCase().includes(query);
      const matchesDescription = platform.shortDescription
        .toLowerCase()
        .includes(query);
      const matchesSlug = platform.slug.toLowerCase().includes(query);

      if (!matchesName && !matchesDescription && !matchesSlug) {
        return false;
      }
    }

    return true;
  });
}