import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { Badge } from '@/components/ui';
import { Link } from '@/i18n/routing';
import type { Locale } from '@/i18n/config';
import { formatPriceForLocale } from '@/lib/format';
import type { RoomView } from '@/lib/content/types';

export interface RoomCardProps {
  room: RoomView;
  locale: Locale;
}

export function RoomCard({ room, locale }: RoomCardProps) {
  const t = useTranslations();
  const image = room.images[0] ?? room.riadHeroImage;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-soft transition-shadow hover:shadow-elevated">
      <Link
        href={`/riads/${room.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-sand"
      >
        {image ? (
          <Image
            src={image}
            alt={room.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : null}
        <span className="absolute start-3 top-3">
          <Badge tone="brand">{room.riadName}</Badge>
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="text-xs uppercase tracking-wide text-dust">
            {room.neighbourhoodName}
          </p>
          <h3 className="mt-1 text-lg text-cedar">
            <Link href={`/riads/${room.slug}`} className="hover:text-brand">
              {room.name}
            </Link>
          </h3>
        </div>

        <p className="line-clamp-3 text-sm text-dust">{room.description}</p>

        <div className="mt-auto flex items-end justify-between border-t border-cedar/10 pt-3">
          <div>
            <p className="text-xs text-dust">{t('common.from')}</p>
            <p className="text-lg font-semibold text-cedar">
              {formatPriceForLocale(room.basePricePerNight, locale)}
              <span className="ms-1 text-xs font-normal text-dust">
                {t('common.perNight')}
              </span>
            </p>
          </div>
          <p className="text-xs text-dust">
            {t('rooms.detail.capacity', { count: room.capacity })}
          </p>
        </div>
      </div>
    </article>
  );
}
