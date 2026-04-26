/**
 * Locale configuration for next-intl.
 *
 * URL strategy (PRD §12.1):
 *   French   → no prefix      (e.g. /riads)
 *   English  → /en/...        (e.g. /en/riads)
 *   Arabic   → /ar/...        (RTL)
 *   Spanish  → /es/...
 */

export const locales = ['fr', 'en', 'ar', 'es'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'fr';

export type LocaleDirection = 'ltr' | 'rtl';

export interface LocaleMeta {
  /** Native display name shown in the language switcher. */
  name: string;
  /** English name (used in admin / SEO meta). */
  englishName: string;
  /** Layout direction. */
  dir: LocaleDirection;
  /** Hreflang code for <link rel="alternate"> tags. */
  hreflang: string;
  /** Flag emoji for the language switcher. */
  flag: string;
  /** Currency code displayed for prices to guests of this locale. */
  currency: 'EUR' | 'USD' | 'MAD';
}

export const localeConfig: Record<Locale, LocaleMeta> = {
  fr: {
    name: 'Français',
    englishName: 'French',
    dir: 'ltr',
    hreflang: 'fr',
    flag: '🇫🇷',
    currency: 'EUR',
  },
  en: {
    name: 'English',
    englishName: 'English',
    dir: 'ltr',
    hreflang: 'en',
    flag: '🇬🇧',
    currency: 'EUR',
  },
  ar: {
    name: 'العربية',
    englishName: 'Arabic',
    dir: 'rtl',
    hreflang: 'ar',
    flag: '🇲🇦',
    currency: 'MAD',
  },
  es: {
    name: 'Español',
    englishName: 'Spanish',
    dir: 'ltr',
    hreflang: 'es',
    flag: '🇪🇸',
    currency: 'EUR',
  },
};

/** Type-guard for locale strings coming from URL params. */
export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Returns the layout direction for a given locale. */
export function getDirection(locale: Locale): LocaleDirection {
  return localeConfig[locale].dir;
}
