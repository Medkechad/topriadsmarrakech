import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { NeighbourhoodCard } from '@/components/cards';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { JsonLd, breadcrumbSchema } from '@/components/seo';
import { isLocale, type Locale } from '@/i18n/config';
import { listNeighbourhoods } from '@/lib/content/repository';
import { localePath } from '@/lib/format';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  const t = await getTranslations({ locale, namespace: 'neighbourhoods' });
  return {
    title: t('listingTitle'),
    description: t('listingSub'),
    alternates: {
      canonical: localePath(locale, '/neighbourhoods'),
    },
  };
}

export default async function NeighbourhoodsListingPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  setRequestLocale(locale);

  const [t, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'neighbourhoods' }),
    getTranslations({ locale, namespace: 'common' }),
  ]);

  const neighbourhoods = await listNeighbourhoods(locale);

  const breadcrumb = breadcrumbSchema([
    { name: tCommon('siteName'), url: localePath(locale, '/') },
    { name: t('listingTitle'), url: localePath(locale, '/neighbourhoods') },
  ]);

  return (
    <main className="container-page section">
      <Breadcrumb
        items={[
          { name: tCommon('siteName'), url: '/' },
          { name: t('listingTitle'), url: '/neighbourhoods' },
        ]}
        noJsonLd
      />
      <header className="mt-6 max-w-2xl">
        <h1 className="text-display-1">{t('listingTitle')}</h1>
        <p className="mt-3 text-dust">{t('listingSub')}</p>
      </header>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {neighbourhoods.map((n) => (
          <NeighbourhoodCard key={n.slug} neighbourhood={n} />
        ))}
      </div>

      <JsonLd data={breadcrumb} id="ld-neighbourhoods" />
    </main>
  );
}
