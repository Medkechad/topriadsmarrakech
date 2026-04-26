import createMiddleware from 'next-intl/middleware';

import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  /**
   * Match every path except:
   *   • Next.js internals (_next, _vercel)
   *   • API routes
   *   • Files with an extension (favicon.ico, og.png, robots.txt, sitemap.xml…)
   *   • Authenticated portals (admin, owner-portal) which use NextAuth, not i18n
   */
  matcher: [
    '/',
    '/(fr|en|ar|es)/:path*',
    '/((?!api|admin|owner-portal|_next|_vercel|.*\\..*).*)',
  ],
};
