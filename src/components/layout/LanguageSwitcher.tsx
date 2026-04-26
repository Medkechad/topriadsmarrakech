'use client';

import { useState, useRef, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';

import { localeConfig, locales, type Locale } from '@/i18n/config';
import { cn } from '@/lib/utils';

/**
 * Strips the leading locale segment from a pathname (if any) so we can
 * navigate to the same page in another locale.
 *
 *   "/en/riads/foo"   -> "/riads/foo"
 *   "/ar/blog"        -> "/blog"
 *   "/riads"          -> "/riads"   (FR — no prefix)
 *   "/"               -> "/"
 */
function stripLocaleSegment(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 0 && (locales as readonly string[]).includes(segments[0]!)) {
    segments.shift();
  }
  return segments.length === 0 ? '/' : `/${segments.join('/')}`;
}

function buildLocaleHref(targetLocale: Locale, pathnameWithoutLocale: string): string {
  if (targetLocale === 'fr') return pathnameWithoutLocale;
  return pathnameWithoutLocale === '/'
    ? `/${targetLocale}`
    : `/${targetLocale}${pathnameWithoutLocale}`;
}

export function LanguageSwitcher({ className }: { className?: string }) {
  const currentLocale = useLocale() as Locale;
  const pathname = usePathname() ?? '/';
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const basePath = stripLocaleSegment(pathname);

  const handleSelect = (locale: Locale) => {
    const href = buildLocaleHref(locale, basePath);
    setOpen(false);
    router.push(href);
    router.refresh();
  };

  const current = localeConfig[currentLocale];

  return (
    <div ref={wrapperRef} className={cn('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full border border-cedar/15 bg-white px-3 py-1.5 text-sm text-cedar hover:border-cedar/30"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <span aria-hidden>{current.flag}</span>
        <span className="font-medium uppercase">{currentLocale}</span>
        <svg
          aria-hidden
          width="12"
          height="12"
          viewBox="0 0 12 12"
          className={cn('transition-transform duration-150', open && 'rotate-180')}
        >
          <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </svg>
      </button>

      {open && (
        <ul
          role="menu"
          className="absolute end-0 z-50 mt-2 w-48 origin-top overflow-hidden rounded-xl border border-cedar/10 bg-white py-1 shadow-elevated"
        >
          {locales.map((locale) => {
            const meta = localeConfig[locale];
            const active = locale === currentLocale;
            return (
              <li key={locale} role="none">
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => handleSelect(locale)}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 px-3 py-2 text-sm',
                    active ? 'bg-sand text-cedar' : 'text-cedar hover:bg-sand',
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span aria-hidden>{meta.flag}</span>
                    <span>{meta.name}</span>
                  </span>
                  {active && <span aria-hidden className="text-brand">●</span>}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
