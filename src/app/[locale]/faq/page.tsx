import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { JsonLd, faqPageSchema } from '@/components/seo';
import { isLocale, type Locale } from '@/i18n/config';
import { localePath } from '@/lib/format';

const FAQ_KEYS = [
  'checkIn',
  'cancellation',
  'payment',
  'transfer',
  'children',
  'languages',
] as const;

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  const t = await getTranslations({ locale, namespace: 'faq' });
  return {
    title: t('title'),
    description: t('subtitle'),
    alternates: { canonical: localePath(locale, '/faq') },
  };
}

export default async function FaqPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  setRequestLocale(locale);

  const [t, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'faq' }),
    getTranslations({ locale, namespace: 'common' }),
  ]);

  const items = FAQ_KEYS.map((key) => ({
    question: t(`items.${key}.q`),
    answer: t(`items.${key}.a`),
  }));

  return (
    <main className="container-page section">
      <Breadcrumb
        items={[
          { name: tCommon('siteName'), url: '/' },
          { name: t('title'), url: '/faq' },
        ]}
      />
      <header className="mt-6 max-w-3xl">
        <h1 className="text-display-1">{t('title')}</h1>
        <p className="mt-3 text-lg text-dust">{t('subtitle')}</p>
      </header>

      <section className="mt-10 max-w-3xl space-y-3">
        {items.map((item, i) => (
          <details
            key={i}
            className="group rounded-2xl bg-white p-5 shadow-soft"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-cedar">
              <span>{item.question}</span>
              <span
                aria-hidden
                className="text-2xl text-brand transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-cedar/85">{item.answer}</p>
          </details>
        ))}
      </section>

      <JsonLd data={faqPageSchema(items)} id="ld-faq" />
    </main>
  );
}
