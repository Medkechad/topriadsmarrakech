'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/routing';
import { usePathname, useSearchParams } from 'next/navigation';
import type { FormEvent } from 'react';

import { Button } from '@/components/ui';
import type { NeighbourhoodView } from '@/lib/content/types';
import type { RoomFilters } from '@/lib/content/repository';

const KNOWN_AMENITY_KEYS = [
  'wifi',
  'air_conditioning',
  'private_bathroom',
  'breakfast_included',
  'pool',
  'pool_access',
  'rooftop_terrace',
  'private_terrace',
  'hammam',
  'concierge',
  'family_friendly',
  'kitchenette',
  'parking',
  'safe',
  'fireplace',
] as const;

export interface RoomFiltersFormProps {
  neighbourhoods: NeighbourhoodView[];
  amenities: string[];
  initial: RoomFilters;
}

export function RoomFiltersForm({ neighbourhoods, amenities, initial }: RoomFiltersFormProps) {
  const t = useTranslations('rooms.filters');
  const tAm = useTranslations('rooms.amenities');
  const router = useRouter();
  const pathname = usePathname() ?? '/riads';
  const search = useSearchParams();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const params = new URLSearchParams();
    const get = (k: string) => {
      const v = data.get(k);
      return typeof v === 'string' ? v.trim() : '';
    };
    const ne = get('neighbourhood');
    if (ne) params.set('neighbourhood', ne);
    const min = get('minPrice');
    if (min) params.set('minPrice', min);
    const max = get('maxPrice');
    if (max) params.set('maxPrice', max);
    const gu = get('guests');
    if (gu) params.set('guests', gu);
    const so = get('sort');
    if (so) params.set('sort', so);
    data.getAll('amenities').forEach((a) => {
      if (typeof a === 'string') params.append('amenities', a);
    });
    const path = pathname.replace(/^\/(en|ar|es)/, '') || '/riads';
    const query = params.toString();
    router.push(`${path}${query ? `?${query}` : ''}`);
  };

  const handleReset = () => {
    const path = pathname.replace(/^\/(en|ar|es)/, '') || '/riads';
    router.push(path);
  };

  // Stable key for re-rendering when navigation changes the search string.
  const formKey = search?.toString() ?? 'fresh';

  // Keep amenities sorted with known ones first, fall back to translation key.
  const orderedAmenities = [...amenities].sort((a, b) => {
    const ai = KNOWN_AMENITY_KEYS.indexOf(a as never);
    const bi = KNOWN_AMENITY_KEYS.indexOf(b as never);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return a.localeCompare(b);
  });

  return (
    <form
      key={formKey}
      onSubmit={handleSubmit}
      className="space-y-6 rounded-2xl bg-white p-5 shadow-soft lg:sticky lg:top-24"
    >
      <h2 className="text-base font-semibold text-cedar">{t('title')}</h2>

      <div className="space-y-2">
        <label className="text-sm font-medium text-cedar">{t('neighbourhood')}</label>
        <select
          name="neighbourhood"
          defaultValue={initial.neighbourhood ?? ''}
          className="w-full rounded-lg border border-cedar/15 bg-white px-3 py-2 text-sm text-cedar"
        >
          <option value="">—</option>
          {neighbourhoods.map((n) => (
            <option key={n.slug} value={n.slug}>
              {n.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-cedar">{t('priceRange')}</label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            name="minPrice"
            placeholder={t('minPrice')}
            defaultValue={initial.minPrice ?? ''}
            min={0}
            className="rounded-lg border border-cedar/15 bg-white px-3 py-2 text-sm text-cedar"
          />
          <input
            type="number"
            name="maxPrice"
            placeholder={t('maxPrice')}
            defaultValue={initial.maxPrice ?? ''}
            min={0}
            className="rounded-lg border border-cedar/15 bg-white px-3 py-2 text-sm text-cedar"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-cedar" htmlFor="filter-guests">
          {t('capacity')}
        </label>
        <input
          id="filter-guests"
          type="number"
          name="guests"
          min={1}
          max={10}
          defaultValue={initial.minCapacity ?? ''}
          className="w-full rounded-lg border border-cedar/15 bg-white px-3 py-2 text-sm text-cedar"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-cedar">{t('amenities')}</label>
        <div className="grid grid-cols-1 gap-1.5">
          {orderedAmenities.map((amenity) => {
            const labelKey = amenity as Parameters<typeof tAm>[0];
            let label: string;
            try {
              label = tAm(labelKey);
            } catch {
              label = amenity;
            }
            return (
              <label key={amenity} className="flex items-center gap-2 text-sm text-cedar">
                <input
                  type="checkbox"
                  name="amenities"
                  value={amenity}
                  defaultChecked={initial.amenities?.includes(amenity)}
                  className="size-4 rounded border-cedar/30 text-brand focus:ring-brand"
                />
                {label}
              </label>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-cedar">{t('sort')}</label>
        <select
          name="sort"
          defaultValue={initial.sort ?? ''}
          className="w-full rounded-lg border border-cedar/15 bg-white px-3 py-2 text-sm text-cedar"
        >
          <option value="">—</option>
          <option value="price_asc">{t('sortPriceAsc')}</option>
          <option value="price_desc">{t('sortPriceDesc')}</option>
          <option value="capacity_desc">{t('sortRating')}</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <Button type="submit" variant="primary" fullWidth>
          {t('apply')}
        </Button>
        <Button type="button" variant="ghost" onClick={handleReset}>
          {t('reset')}
        </Button>
      </div>
    </form>
  );
}
