import { createSharedPathnamesNavigation } from 'next-intl/navigation';
import { defineRouting } from 'next-intl/routing';

import { defaultLocale, locales } from './config';

/**
 * Shared next-intl routing definition consumed by the middleware and the
 * locale-aware navigation helpers (`Link`, `redirect`, `usePathname`, …).
 *
 * `localePrefix: 'as-needed'` keeps the default French locale at the URL root
 * (e.g. `/riads`) while prefixing the others (`/en/riads`, `/ar/riads`,
 * `/es/riads`) — matching PRD §12.1.
 */
export const routing = defineRouting({
  locales: [...locales],
  defaultLocale,
  localePrefix: 'as-needed',
  localeDetection: true,
});

export const { Link, redirect, usePathname, useRouter } =
  createSharedPathnamesNavigation(routing);
