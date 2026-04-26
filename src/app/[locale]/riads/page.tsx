import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { RoomCard } from '@/components/cards';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { JsonLd, breadcrumbSchema } from '@/components/seo';
import { isLocale, type Locale } from '@/i18n/config';
import {
  listAllAmenities,
  listNeighbourhoods,
  listRooms,
  type RoomFilters,
} from '@/lib/content/repository';
import { getSiteUrl } from '@/lib/utils';
import { localePath } from '@/lib/format';

import { RoomFiltersForm } from './filters-form';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  const t = await getTranslations({ locale, namespace: 'rooms' });
  return {
    title: t('listingTitle'),
    description: t('listingSub'),
    alternates: {
      canonical: localePath(locale, '/riads'),
      languages: {
        fr: '/riads',
        en: '/en/riads',
        ar: '/ar/riads',
        es: '/es/riads',
        'x-default': '/riads',
      },
    },
  };
}

interface PageProps {
  params: { locale: string };
  searchParams: Record<string, string | string[] | undefined>;
}

function pickString(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

function parseFilters(searchParams: PageProps['searchParams']): RoomFilters {
  const filters: RoomFilters = {};
  const neighbourhood = pickString(searchParams.neighbourhood);
  if (neighbourhood) filters.neighbourhood = neighbourhood;
  const minPrice = pickString(searchParams.minPrice);
  if (minPrice) filters.minPrice = Number(minPrice) || undefined;
  const maxPrice = pickString(searchParams.maxPrice);
  if (maxPrice) filters.maxPrice = Number(maxPrice) || undefined;
  const guests = pickString(searchParams.guests);
  if (guests) filters.minCapacity = Number(guests) || undefined;
  const sort = pickString(searchParams.sort);
  if (sort === 'price_asc' || sort === 'price_desc' || sort === 'capacity_desc') {
    filters.sort = sort;
  }
  const amenities = searchParams.amenities;
  if (amenities) {
    filters.amenities = Array.isArray(amenities) ? amenities : [amenities];
  }
  return filters;
}

export default async function RoomsListingPage({ params, searchParams }: PageProps) {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  setRequestLocale(locale);

  const [t, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'rooms' }),
    getTranslations({ locale, namespace: 'common' }),
  ]);

  const filters = parseFilters(searchParams);
  const [rooms, neighbourhoods] = await Promise.all([
    listRooms(locale, filters),
    listNeighbourhoods(locale),
  ]);

  const amenities = listAllAmenities();

  const breadcrumb = breadcrumbSchema([
    { name: tCommon('siteName'), url: localePath(locale, '/') },
    { name: t('listingTitle'), url: localePath(locale, '/riads') },
  ]);

  return (
    <main className="container-page section">
      <Breadcrumb
        items={[
          { name: tCommon('siteName'), url: '/' },
          { name: t('listingTitle'), url: '/riads' },
        ]}
        noJsonLd
      />

      <header className="mt-6 max-w-2xl">
        <h1 className="text-display-1">{t('listingTitle')}</h1>
        <p className="mt-3 text-dust">{t('listingSub')}</p>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr]">
        <RoomFiltersForm
          neighbourhoods={neighbourhoods}
          amenities={amenities}
          initial={filters}
        />

        <div>
          <p className="mb-6 text-sm text-dust">
            {tCommon('rooms', { count: rooms.length })}
          </p>
          {rooms.length === 0 ? (
            <p className="rounded-2xl bg-sand p-6 text-sm text-cedar">
              {t('filters.noResults')}
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {rooms.map((room) => (
                <RoomCard key={room.slug} room={room} locale={locale} />
              ))}
            </div>
          )}
        </div>
      </div>

      <JsonLd data={breadcrumb} id="ld-breadcrumb" />
      {/* Site URL is referenced by JSON-LD via siteConfig but consumed for the
          canonical path here in case a CDN strips Next's metadata API. */}
      <link rel="canonical" href={`${getSiteUrl()}${localePath(locale, '/riads')}`} />
    </main>
  );
}
