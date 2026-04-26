'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/routing';
import type { FormEvent } from 'react';
import { useState } from 'react';

import { Button } from '@/components/ui';

/**
 * Hero search bar — date pickers + guest count. On submit it pushes to the
 * `/riads` page with query params; the listing page narrows results by
 * guest capacity. Date params are stored on the query string so a future
 * step can wire them into a real availability check.
 */
export function HeroSearch() {
  const t = useTranslations('home');
  const router = useRouter();
  const today = new Date().toISOString().slice(0, 10);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (guests > 0) params.set('guests', String(guests));
    const query = params.toString();
    router.push(`/riads${query ? `?${query}` : ''}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid w-full max-w-3xl grid-cols-1 gap-3 rounded-2xl bg-white p-4 shadow-elevated sm:grid-cols-4"
    >
      <label className="flex flex-col text-xs">
        <span className="font-medium text-dust">{t('searchCheckIn')}</span>
        <input
          type="date"
          min={today}
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="mt-1 rounded-lg border border-cedar/15 bg-white px-3 py-2 text-sm text-cedar focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        />
      </label>
      <label className="flex flex-col text-xs">
        <span className="font-medium text-dust">{t('searchCheckOut')}</span>
        <input
          type="date"
          min={checkIn || today}
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="mt-1 rounded-lg border border-cedar/15 bg-white px-3 py-2 text-sm text-cedar focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        />
      </label>
      <label className="flex flex-col text-xs">
        <span className="font-medium text-dust">{t('searchGuests')}</span>
        <input
          type="number"
          min={1}
          max={10}
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className="mt-1 rounded-lg border border-cedar/15 bg-white px-3 py-2 text-sm text-cedar focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        />
      </label>
      <div className="flex items-end">
        <Button type="submit" variant="primary" fullWidth size="lg">
          {t('searchSubmit')}
        </Button>
      </div>
    </form>
  );
}
