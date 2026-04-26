import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { BlogCard } from '@/components/cards';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { JsonLd, breadcrumbSchema } from '@/components/seo';
import { isLocale, type Locale } from '@/i18n/config';
import { listBlogPosts } from '@/lib/content/repository';
import { localePath } from '@/lib/format';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  const t = await getTranslations({ locale, namespace: 'blog' });
  return {
    title: t('listingTitle'),
    description: t('listingSub'),
    alternates: { canonical: localePath(locale, '/blog') },
  };
}

export default async function BlogListingPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  setRequestLocale(locale);

  const [t, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'blog' }),
    getTranslations({ locale, namespace: 'common' }),
  ]);
  const posts = await listBlogPosts(locale);

  const breadcrumb = breadcrumbSchema([
    { name: tCommon('siteName'), url: localePath(locale, '/') },
    { name: t('listingTitle'), url: localePath(locale, '/blog') },
  ]);

  return (
    <main className="container-page section">
      <Breadcrumb
        items={[
          { name: tCommon('siteName'), url: '/' },
          { name: t('listingTitle'), url: '/blog' },
        ]}
        noJsonLd
      />
      <header className="mt-6 max-w-2xl">
        <h1 className="text-display-1">{t('listingTitle')}</h1>
        <p className="mt-3 text-dust">{t('listingSub')}</p>
      </header>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} locale={locale} />
        ))}
      </div>

      <JsonLd data={breadcrumb} id="ld-blog-list" />
    </main>
  );
}
