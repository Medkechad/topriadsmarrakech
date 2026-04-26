import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { BlogCard, RoomCard } from '@/components/cards';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Button } from '@/components/ui';
import { JsonLd, breadcrumbSchema } from '@/components/seo';
import { Link } from '@/i18n/routing';
import { isLocale, type Locale } from '@/i18n/config';
import {
  getNeighbourhood,
  listBlogPosts,
  listNeighbourhoodSlugs,
  listRoomsByNeighbourhood,
} from '@/lib/content/repository';
import { localePath } from '@/lib/format';

interface PageProps {
  params: { locale: string; neighbourhood: string };
}

export async function generateStaticParams() {
  return listNeighbourhoodSlugs().map((slug) => ({ neighbourhood: slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  const n = await getNeighbourhood(params.neighbourhood, locale);
  if (!n) return {};
  return {
    title: n.seoTitle,
    description: n.seoDescription,
    alternates: {
      canonical: localePath(locale, `/${n.slug}`),
    },
    openGraph: {
      title: n.seoTitle,
      description: n.seoDescription,
      images: n.heroImage ? [n.heroImage] : undefined,
    },
  };
}

export default async function NeighbourhoodPage({ params }: PageProps) {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  setRequestLocale(locale);

  const neighbourhood = await getNeighbourhood(params.neighbourhood, locale);
  if (!neighbourhood) notFound();

  const [tNb, tCommon, tRoom] = await Promise.all([
    getTranslations({ locale, namespace: 'neighbourhoods' }),
    getTranslations({ locale, namespace: 'common' }),
    getTranslations({ locale, namespace: 'rooms' }),
  ]);

  const [rooms, allBlog] = await Promise.all([
    listRoomsByNeighbourhood(neighbourhood.slug, locale),
    listBlogPosts(locale),
  ]);
  const relatedPosts = allBlog
    .filter((p) => p.tags.some((t) => t === neighbourhood.slug))
    .slice(0, 2);

  const breadcrumb = breadcrumbSchema([
    { name: tCommon('siteName'), url: localePath(locale, '/') },
    {
      name: tNb('listingTitle'),
      url: localePath(locale, '/neighbourhoods'),
    },
    { name: neighbourhood.name, url: localePath(locale, `/${neighbourhood.slug}`) },
  ]);

  return (
    <main>
      <section className="relative isolate overflow-hidden">
        {neighbourhood.heroImage ? (
          <Image
            src={neighbourhood.heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-cedar/80 via-cedar/40 to-cedar/30" />
        <div className="container-page relative z-10 flex min-h-[420px] flex-col items-start justify-end gap-3 py-12 text-white">
          <Breadcrumb
            items={[
              { name: tCommon('siteName'), url: '/' },
              { name: tNb('listingTitle'), url: '/neighbourhoods' },
              { name: neighbourhood.name, url: `/${neighbourhood.slug}` },
            ]}
            noJsonLd
          />
          <h1 className="text-display-1">{neighbourhood.name}</h1>
        </div>
      </section>

      <section className="container-page section grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div>
          <h2 className="text-display-3">{tNb('listingTitle')}</h2>
          <p className="mt-4 whitespace-pre-line text-cedar/90 leading-relaxed">
            {neighbourhood.description}
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl border border-cedar/10">
          <iframe
            title={`${neighbourhood.name} map`}
            src={`https://www.openstreetmap.org/export/embed.html?bbox=${neighbourhood.lng - 0.02}%2C${neighbourhood.lat - 0.02}%2C${neighbourhood.lng + 0.02}%2C${neighbourhood.lat + 0.02}&layer=mapnik&marker=${neighbourhood.lat}%2C${neighbourhood.lng}`}
            className="h-80 w-full"
            loading="lazy"
          />
        </div>
      </section>

      {rooms.length > 0 ? (
        <section className="bg-sand">
          <div className="container-page section">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-display-2">{tRoom('listingTitle')}</h2>
              <Link href="/riads">
                <Button variant="outline">{tCommon('allRooms')}</Button>
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rooms.map((r) => (
                <RoomCard key={r.slug} room={r} locale={locale} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {relatedPosts.length > 0 ? (
        <section className="container-page section">
          <h2 className="text-display-2">{tNb('relatedArticles')}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {relatedPosts.map((post) => (
              <BlogCard key={post.slug} post={post} locale={locale} />
            ))}
          </div>
        </section>
      ) : null}

      <JsonLd data={breadcrumb} id="ld-neighbourhood" />
    </main>
  );
}
