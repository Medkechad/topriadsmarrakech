import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/routing';
import type { NeighbourhoodView } from '@/lib/content/types';

export function NeighbourhoodCard({ neighbourhood }: { neighbourhood: NeighbourhoodView }) {
  const t = useTranslations();
  return (
    <Link
      href={`/${neighbourhood.slug}`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-2xl shadow-soft"
    >
      {neighbourhood.heroImage ? (
        <Image
          src={neighbourhood.heroImage}
          alt={neighbourhood.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-cedar/80 via-cedar/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
        <h3 className="text-xl font-serif font-semibold">{neighbourhood.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-white/85">
          {neighbourhood.description}
        </p>
        <p className="mt-3 inline-flex items-center text-sm font-medium underline-offset-2 group-hover:underline">
          {t('neighbourhoods.viewRooms')}
        </p>
      </div>
    </Link>
  );
}
