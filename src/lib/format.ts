import { localeConfig, type Locale } from '@/i18n/config';

const intlLocale: Record<Locale, string> = {
  fr: 'fr-FR',
  en: 'en-GB',
  ar: 'ar-MA',
  es: 'es-ES',
};

export function formatPriceForLocale(amount: number, locale: Locale): string {
  const meta = localeConfig[locale];
  return new Intl.NumberFormat(intlLocale[locale], {
    style: 'currency',
    currency: meta.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateForLocale(iso: string, locale: Locale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(intlLocale[locale], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

/** Estimate reading time in minutes for a body of markdown-ish text. */
export function estimateReadingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

/** Build a locale-prefixed absolute URL for canonical / sitemap usage. */
export function localePath(locale: Locale, path: string): string {
  const trimmed = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'fr') return trimmed === '/' ? '/' : trimmed;
  return trimmed === '/' ? `/${locale}` : `/${locale}${trimmed}`;
}
