'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';

import { Link } from '@/i18n/routing';
import { cn } from '@/lib/utils';
import { LanguageSwitcher } from './LanguageSwitcher';

const NAV_ITEMS = [
  { key: 'rooms', href: '/riads' as const },
  { key: 'neighbourhoods', href: '/neighbourhoods' as const },
  { key: 'experiences', href: '/experiences' as const },
  { key: 'blog', href: '/blog' as const },
  { key: 'about', href: '/about' as const },
  { key: 'owners', href: '/owners' as const },
] as const;

function pathWithoutLocale(pathname: string): string {
  // The next-intl Link helper produces locale-prefixed pathnames; we want
  // to compare against the locale-less version.
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 0 && ['en', 'ar', 'es'].includes(segments[0]!)) {
    segments.shift();
  }
  return segments.length === 0 ? '/' : `/${segments.join('/')}`;
}

export function Header() {
  const tNav = useTranslations('nav');
  const tCommon = useTranslations('common');
  const pathname = usePathname() ?? '/';
  const cleanPath = pathWithoutLocale(pathname);

  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-cedar/10 bg-page/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-serif text-lg font-semibold text-cedar"
          aria-label={tCommon('siteName')}
        >
          <span
            aria-hidden
            className="inline-flex size-8 items-center justify-center rounded-full bg-brand text-page"
          >
            T
          </span>
          <span className="hidden sm:inline">{tCommon('siteName')}</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                cleanPath === item.href || cleanPath.startsWith(`${item.href}/`);
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className={cn(
                      'rounded-full px-3 py-1.5 text-sm transition-colors',
                      active
                        ? 'bg-sand text-cedar'
                        : 'text-cedar/80 hover:bg-sand hover:text-cedar',
                    )}
                    aria-current={active ? 'page' : undefined}
                  >
                    {tNav(item.key as keyof typeof NAV_ITEMS[number])}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <LanguageSwitcher />
          <Link href="/contact" className="btn-primary text-xs">
            {tCommon('bookNow')}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={tCommon('openMenu')}
            className="inline-flex size-10 items-center justify-center rounded-full border border-cedar/15 text-cedar hover:bg-sand"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label={tCommon('closeMenu')}
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-cedar/40"
          />
          <div className="absolute inset-y-0 end-0 flex w-80 max-w-[85%] flex-col bg-page p-6 shadow-elevated animate-fade-in">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-serif text-lg font-semibold">
                {tCommon('siteName')}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={tCommon('closeMenu')}
                className="inline-flex size-9 items-center justify-center rounded-full border border-cedar/15"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                  <path
                    d="M2 2l10 10M12 2L2 12"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile primary">
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const active =
                    cleanPath === item.href || cleanPath.startsWith(`${item.href}/`);
                  return (
                    <li key={item.key}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          'block rounded-lg px-3 py-2.5 text-base',
                          active ? 'bg-sand text-cedar' : 'text-cedar hover:bg-sand',
                        )}
                      >
                        {tNav(item.key as keyof typeof NAV_ITEMS[number])}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link
                    href="/faq"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-base text-cedar hover:bg-sand"
                  >
                    {tNav('faq')}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-base text-cedar hover:bg-sand"
                  >
                    {tNav('contact')}
                  </Link>
                </li>
              </ul>
            </nav>

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn-primary mt-auto justify-center"
            >
              {tCommon('bookNow')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
