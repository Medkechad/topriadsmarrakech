import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { ReviewCard, RoomCard } from '@/components/cards';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Badge, Button } from '@/components/ui';
import {
  JsonLd,
  breadcrumbSchema,
  lodgingBusinessSchema,
} from '@/components/seo';
import { Link } from '@/i18n/routing';
import { isLocale, type Locale } from '@/i18n/config';
import {
  getAggregateRating,
  getRiad,
  getRoom,
  listReviews,
  listRoomSlugs,
  listRoomsByRiad,
} from '@/lib/content/repository';
import { whatsappUrl, siteConfig } from '@/lib/env';
import { formatPriceForLocale, localePath } from '@/lib/format';

interface PageProps {
  params: { locale: string; slug: string };
}

export async function generateStaticParams() {
  return listRoomSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  const room = await getRoom(params.slug, locale);
  if (!room) return {};
  return {
    title: `${room.name} — ${room.riadName}`,
    description: room.description.slice(0, 160),
    alternates: {
      canonical: localePath(locale, `/riads/${room.slug}`),
    },
    openGraph: {
      title: `${room.name} — ${room.riadName}`,
      description: room.description.slice(0, 200),
      images: room.images,
    },
  };
}

const AMENITY_ICONS: Record<string, string> = {
  wifi: '📶',
  air_conditioning: '❄️',
  private_bathroom: '🛁',
  breakfast_included: '🥐',
  pool: '🏊',
  pool_access: '🏊',
  pool_view: '🏖️',
  rooftop_terrace: '🌇',
  private_terrace: '🌅',
  garden: '🌿',
  garden_view: '🌿',
  patio_view: '🏛️',
  fireplace: '🔥',
  hammam: '💆',
  concierge: '🛎️',
  family_friendly: '👨‍👩‍👧',
  kitchenette: '🍳',
  parking: '🅿️',
  safe: '🔒',
  koutoubia_view: '🕌',
};

export default async function RoomDetailPage({ params }: PageProps) {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  setRequestLocale(locale);

  const [tRoom, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'rooms' }),
    getTranslations({ locale, namespace: 'common' }),
  ]);
  const tAm = await getTranslations({ locale, namespace: 'rooms.amenities' });

  const room = await getRoom(params.slug, locale);
  if (!room) notFound();

  const [riad, related, reviews, aggregate] = await Promise.all([
    getRiad(room.riadSlug, locale),
    listRoomsByRiad(room.riadSlug, locale),
    listReviews(locale, { riadSlug: room.riadSlug, limit: 4 }),
    getAggregateRating(room.riadSlug),
  ]);

  const otherRooms = related.filter((r) => r.slug !== room.slug);
  const whatsappMessage = tRoom('detail.whatsappPrefill', {
    roomName: room.name,
    riadName: room.riadName,
    nights: 3,
  });

  const breadcrumb = breadcrumbSchema([
    { name: tCommon('siteName'), url: localePath(locale, '/') },
    { name: tRoom('listingTitle'), url: localePath(locale, '/riads') },
    { name: room.name, url: localePath(locale, `/riads/${room.slug}`) },
  ]);

  const lodging = riad
    ? lodgingBusinessSchema({
        name: `${room.name} — ${riad.name}`,
        description: room.description,
        url: `${siteConfig.url}${localePath(locale, `/riads/${room.slug}`)}`,
        image: room.images,
        priceRange: `€${room.basePricePerNight}`,
        address: {
          street: riad.address,
          locality: 'Marrakech',
          postal: '40000',
          country: 'MA',
        },
        geo: { lat: riad.lat, lng: riad.lng },
        ratingValue: aggregate?.ratingValue,
        reviewCount: aggregate?.reviewCount,
        amenities: room.amenities.map((a) => {
          try {
            return tAm(a as Parameters<typeof tAm>[0]);
          } catch {
            return a;
          }
        }),
        starRating: riad.stars,
      })
    : null;

  return (
    <main>
      {/* ===== Image gallery ===== */}
      <section className="bg-sand">
        <div className="container-page pt-8">
          <Breadcrumb
            items={[
              { name: tCommon('siteName'), url: '/' },
              { name: tRoom('listingTitle'), url: '/riads' },
              { name: room.name, url: `/riads/${room.slug}` },
            ]}
            noJsonLd
          />
        </div>
        <div className="container-page mt-6 grid gap-3 pb-8 md:grid-cols-4 md:grid-rows-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white md:col-span-2 md:row-span-2 md:aspect-auto">
            {room.images[0] ? (
              <Image
                src={room.images[0]}
                alt={room.name}
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            ) : null}
          </div>
          {room.images.slice(1, 5).map((img, i) => (
            <div
              key={i}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white"
            >
              <Image
                src={img}
                alt={`${room.name} – ${i + 2}`}
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ===== Content ===== */}
      <section className="container-page section grid gap-12 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="brand">{room.riadName}</Badge>
            <Badge tone="gold">{room.neighbourhoodName}</Badge>
            {aggregate ? (
              <span className="text-sm text-dust">
                ★ {aggregate.ratingValue} ({aggregate.reviewCount})
              </span>
            ) : null}
          </div>
          <h1 className="text-display-1 mt-4">{room.name}</h1>
          <p className="mt-4 text-base text-dust">
            {tRoom('detail.capacity', { count: room.capacity })} ·{' '}
            {tRoom('detail.size', { size: room.sizeSqm })} ·{' '}
            {tRoom('detail.bedConfiguration')}: {room.bedConfiguration}
          </p>

          <div className="mt-10">
            <h2 className="text-display-3">{tRoom('detail.descriptionTitle')}</h2>
            <p className="mt-4 whitespace-pre-line text-cedar/90 leading-relaxed">
              {room.description}
            </p>
          </div>

          <div className="mt-10">
            <h2 className="text-display-3">{tRoom('detail.amenitiesTitle')}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {room.amenities.map((amenity) => {
                let label: string;
                try {
                  label = tAm(amenity as Parameters<typeof tAm>[0]);
                } catch {
                  label = amenity;
                }
                return (
                  <li
                    key={amenity}
                    className="flex items-center gap-2 rounded-xl bg-sand px-3 py-2 text-sm text-cedar"
                  >
                    <span aria-hidden>{AMENITY_ICONS[amenity] ?? '✓'}</span>
                    <span>{label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {reviews.length > 0 ? (
            <div className="mt-12">
              <h2 className="text-display-3">{tRoom('detail.reviewsTitle')}</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {reviews.map((r, i) => (
                  <ReviewCard key={i} review={r} />
                ))}
              </div>
            </div>
          ) : null}

          {riad ? (
            <div className="mt-12">
              <h2 className="text-display-3">{tRoom('detail.mapTitle')}</h2>
              <p className="mt-3 text-sm text-dust">{riad.address}</p>
              <div className="mt-4 overflow-hidden rounded-2xl border border-cedar/10">
                <iframe
                  title={`${riad.name} map`}
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${riad.lng - 0.01}%2C${riad.lat - 0.01}%2C${riad.lng + 0.01}%2C${riad.lat + 0.01}&layer=mapnik&marker=${riad.lat}%2C${riad.lng}`}
                  className="h-72 w-full"
                  loading="lazy"
                />
              </div>
            </div>
          ) : null}
        </div>

        {/* ===== Booking sidebar ===== */}
        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <div className="rounded-2xl bg-white p-6 shadow-elevated">
            <p className="text-xs uppercase tracking-wide text-dust">
              {tCommon('from')}
            </p>
            <p className="mt-1 text-3xl font-semibold text-cedar">
              {formatPriceForLocale(room.basePricePerNight, locale)}
              <span className="ms-1 text-sm font-normal text-dust">
                {tCommon('perNight')}
              </span>
            </p>

            <a
              href={whatsappUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 block"
            >
              <Button variant="whatsapp" fullWidth size="lg">
                {tCommon('bookViaWhatsapp')}
              </Button>
            </a>
            <Link href="/contact" className="mt-3 block">
              <Button variant="outline" fullWidth>
                {tRoom('detail.askQuestion')}
              </Button>
            </Link>

            <ul className="mt-6 space-y-2 text-sm text-dust">
              <li>★ {tRoom('detail.bookCta')}</li>
              <li>★ {tRoom('detail.availabilityTitle')}</li>
            </ul>
          </div>
        </aside>
      </section>

      {/* ===== Related rooms ===== */}
      {otherRooms.length > 0 ? (
        <section className="bg-sand">
          <div className="container-page section">
            <h2 className="text-display-2">{tRoom('detail.relatedTitle')}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherRooms.map((r) => (
                <RoomCard key={r.slug} room={r} locale={locale} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <JsonLd
        data={lodging ? [breadcrumb, lodging] : breadcrumb}
        id="ld-room-detail"
      />
    </main>
  );
}
