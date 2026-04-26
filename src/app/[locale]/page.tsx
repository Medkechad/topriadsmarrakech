import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { BlogCard, NeighbourhoodCard, ReviewCard, RoomCard } from '@/components/cards';
import { HeroSearch } from '@/components/marketing/HeroSearch';
import { Badge, Button } from '@/components/ui';
import { Link } from '@/i18n/routing';
import { isLocale, type Locale } from '@/i18n/config';
import {
  listBlogPosts,
  listNeighbourhoods,
  listReviews,
  listRooms,
} from '@/lib/content/repository';
import { whatsappUrl } from '@/lib/env';

export default async function HomePage({
  params,
}: {
  params: { locale: string };
}) {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  setRequestLocale(locale);

  const [tHome, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'home' }),
    getTranslations({ locale, namespace: 'common' }),
  ]);

  const [allRooms, neighbourhoods, reviews, blogPosts] = await Promise.all([
    listRooms(locale),
    listNeighbourhoods(locale),
    listReviews(locale, { limit: 4 }),
    listBlogPosts(locale),
  ]);

  const featuredRooms = allRooms.slice(0, 6);
  const latestPosts = blogPosts.slice(0, 3);
  const heroImage = featuredRooms[0]?.images[0] ?? '';
  const reviewCount = reviews.length;
  const avgRating =
    reviewCount === 0
      ? 0
      : Math.round(
          (reviews.reduce((acc, r) => acc + r.rating, 0) / reviewCount) * 10,
        ) / 10;

  return (
    <main>
      {/* ===== Hero ===== */}
      <section className="relative isolate overflow-hidden">
        {heroImage ? (
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-b from-cedar/80 via-cedar/40 to-page" />
        <div className="container-page relative z-10 flex min-h-[560px] flex-col items-start justify-center gap-6 py-20 text-white">
          <Badge tone="gold">{tHome('trustBadge')}</Badge>
          <h1 className="max-w-3xl text-4xl font-serif font-semibold leading-tight sm:text-5xl lg:text-6xl">
            {tHome('heroTitle')}
          </h1>
          <p className="max-w-2xl text-base text-white/90 sm:text-lg">
            {tHome('heroSubtitle')}
          </p>
          <div className="mt-2 w-full">
            <HeroSearch />
          </div>
        </div>
      </section>

      {/* ===== Featured rooms ===== */}
      <section className="container-page section">
        <div className="mb-8 max-w-2xl">
          <p className="heading-eyebrow">{tHome('featuredRooms')}</p>
          <h2 className="text-display-2 mt-2">{tHome('featuredRooms')}</h2>
          <p className="mt-3 text-dust">{tHome('featuredRoomsSub')}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredRooms.map((room) => (
            <RoomCard key={room.slug} room={room} locale={locale} />
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Link href="/riads">
            <Button variant="outline" size="lg">
              {tCommon('allRooms')}
            </Button>
          </Link>
        </div>
      </section>

      {/* ===== Trust section ===== */}
      <section className="bg-sand">
        <div className="container-page section">
          <h2 className="text-display-2 max-w-2xl">{tHome('trustSection.title')}</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(['host', 'sla', 'quality', 'direct'] as const).map((key) => (
              <article key={key} className="rounded-2xl bg-white p-6 shadow-soft">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand/10 text-brand">
                  ✓
                </span>
                <h3 className="mt-4 text-base font-semibold text-cedar">
                  {tHome(`trustSection.items.${key}.title`)}
                </h3>
                <p className="mt-2 text-sm text-dust">
                  {tHome(`trustSection.items.${key}.desc`)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Neighbourhoods ===== */}
      <section className="container-page section">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-display-2">{tHome('neighbourhoodsTitle')}</h2>
          <p className="mt-3 text-dust">{tHome('neighbourhoodsSub')}</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {neighbourhoods.map((n) => (
            <NeighbourhoodCard key={n.slug} neighbourhood={n} />
          ))}
        </div>
      </section>

      {/* ===== Testimonials ===== */}
      <section className="bg-sand">
        <div className="container-page section">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-display-2">{tHome('testimonialsTitle')}</h2>
            {reviewCount > 0 ? (
              <p className="mt-3 text-dust">
                {tHome('testimonialsSub', { count: reviewCount, rating: avgRating })}
              </p>
            ) : null}
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reviews.map((r, i) => (
              <ReviewCard key={`${r.riadSlug}-${i}`} review={r} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== Latest blog posts ===== */}
      <section className="container-page section">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-display-2">{tCommon('readMore')}</h2>
          </div>
          <Link href="/blog">
            <Button variant="ghost">{tCommon('readMore')} →</Button>
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <BlogCard key={post.slug} post={post} locale={locale} />
          ))}
        </div>
      </section>

      {/* ===== Final CTA ===== */}
      <section className="bg-brand text-white">
        <div className="container-page section flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold">{tHome('ctaTitle')}</h2>
            <p className="mt-3 text-white/90">{tHome('ctaSub')}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <Button variant="whatsapp" size="lg">
                {tCommon('whatsappCTA')}
              </Button>
            </a>
            <Link href="/contact">
              <Button variant="gold" size="lg">
                {tCommon('contactUs')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
