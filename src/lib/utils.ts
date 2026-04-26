import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * `cn(...classNames)` — merges conditional class names while resolving Tailwind
 * conflicts (e.g. `cn('p-2', 'p-4')` → `'p-4'`).
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Absolute site URL for canonical / OpenGraph / sitemap usage. */
export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
}

/** Format a price for display in a given locale + currency. */
export function formatPrice(
  amount: number,
  currency: 'EUR' | 'USD' | 'MAD' = 'EUR',
  locale: string = 'fr-FR',
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
