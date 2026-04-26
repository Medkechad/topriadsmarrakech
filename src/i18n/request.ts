import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { defaultLocale, isLocale } from './config';

/**
 * next-intl request configuration.
 *
 * Loads the JSON message bundle for the active locale and exposes shared
 * formats (date / time / number) to <NextIntlClientProvider>.
 */
export default getRequestConfig(async ({ requestLocale }) => {
  // `requestLocale` is the new (next-intl v3.22+) replacement for `locale`.
  const requested = await requestLocale;
  const locale = isLocale(requested) ? requested : defaultLocale;

  let messages;
  try {
    messages = (await import(`../../messages/${locale}.json`)).default;
  } catch {
    notFound();
  }

  return {
    locale,
    messages,
    timeZone: 'Africa/Casablanca',
    now: new Date(),
    formats: {
      dateTime: {
        short: { day: 'numeric', month: 'short', year: 'numeric' },
        long: {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        },
      },
      number: {
        eur: { style: 'currency', currency: 'EUR' },
        mad: { style: 'currency', currency: 'MAD' },
      },
    },
  };
});
