import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { Badge, Button } from '@/components/ui';
import type { Locale } from '@/i18n/config';
import { whatsappUrl } from '@/lib/env';
import { formatPriceForLocale } from '@/lib/format';
import type { ExperienceView } from '@/lib/content/types';

export interface ExperienceCardProps {
  experience: ExperienceView;
  locale: Locale;
}

export function ExperienceCard({ experience, locale }: ExperienceCardProps) {
  const t = useTranslations();
  const message = t('rooms.detail.whatsappPrefill', {
    roomName: experience.name,
    riadName: 'Top Riads Marrakech',
    nights: 1,
  });
  const href = whatsappUrl(message);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-soft">
      <div className="relative aspect-[4/3] bg-sand">
        {experience.heroImage ? (
          <Image
            src={experience.heroImage}
            alt={experience.name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : null}
        <span className="absolute start-3 top-3">
          <Badge tone="teal">
            {t(`experiences.categories.${experience.category === 'food' ? 'dining' : experience.category}`)}
          </Badge>
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-lg text-cedar">{experience.name}</h3>
        <p className="line-clamp-3 text-sm text-dust">{experience.description}</p>
        <div className="flex items-center gap-3 text-xs text-dust">
          <span>{t('experiences.duration', { minutes: experience.durationMin })}</span>
          <span>•</span>
          <span className="text-base font-semibold text-cedar">
            {formatPriceForLocale(experience.price, locale)}
          </span>
        </div>
        <a href={href} target="_blank" rel="noopener noreferrer" className="mt-auto">
          <Button variant="whatsapp" fullWidth>
            {t('experiences.bookCta')}
          </Button>
        </a>
      </div>
    </article>
  );
}
