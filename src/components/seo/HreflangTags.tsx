import { localeConfig, locales, type Locale } from '@/i18n/config';
import { siteConfig } from '@/lib/env';

export interface HreflangTagsProps {
  /**
   * Locale-aware path. Pass the path WITHOUT a locale prefix; this component
   * will produce alternate URLs for each locale (FR has no prefix per
   * `localePrefix: 'as-needed'`).
   *
   * Examples:
   *   "/"
   *   "/riads"
   *   "/riads/riad-jardin-secret"
   *   "/blog/medina-guide"
   */
  pathWithoutLocale?: string;
}

/**
 * Emits hreflang `<link rel="alternate">` tags for all four locales plus
 * x-default → French. Use in pages where the Next.js `metadata.alternates`
 * API isn't enough (or when you want explicit `<link>` tags in the head for
 * crawlers that miss the metadata API).
 *
 * Most pages should use `metadata.alternates.languages` instead of this
 * component; this is a fallback / belt-and-braces option.
 */
export function HreflangTags({ pathWithoutLocale = '/' }: HreflangTagsProps) {
  const path = pathWithoutLocale.startsWith('/') ? pathWithoutLocale : `/${pathWithoutLocale}`;

  const buildHref = (locale: Locale) => {
    if (locale === 'fr') return `${siteConfig.url}${path}`;
    if (path === '/') return `${siteConfig.url}/${locale}`;
    return `${siteConfig.url}/${locale}${path}`;
  };

  return (
    <>
      {locales.map((locale) => (
        <link
          key={locale}
          rel="alternate"
          hrefLang={localeConfig[locale].hreflang}
          href={buildHref(locale)}
        />
      ))}
      <link rel="alternate" hrefLang="x-default" href={`${siteConfig.url}${path}`} />
    </>
  );
}
