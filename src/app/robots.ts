import type { MetadataRoute } from 'next';

import { getSiteUrl } from '@/lib/utils';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/owner-portal', '/api'],
      },
    ],
    sitemap: `${siteUrl}/sitemap-index.xml`,
    host: siteUrl,
  };
}
