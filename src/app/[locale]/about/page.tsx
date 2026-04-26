import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Card, CardBody } from '@/components/ui';
import { isLocale, type Locale } from '@/i18n/config';
import { localePath } from '@/lib/format';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  const t = await getTranslations({ locale, namespace: 'about' });
  return {
    title: t('title'),
    description: t('subtitle'),
    alternates: { canonical: localePath(locale, '/about') },
  };
}

export default async function AboutPage({
  params,
}: {
  params: { locale: string };
}) {
  const locale: Locale = isLocale(params.locale) ? params.locale : 'fr';
  setRequestLocale(locale);

  const [t, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'about' }),
    getTranslations({ locale, namespace: 'common' }),
  ]);

  const promiseItems = t.raw('promise.items') as string[];

  return (
    <main className="container-page section">
      <Breadcrumb
        items={[
          { name: tCommon('siteName'), url: '/' },
          { name: t('title'), url: '/about' },
        ]}
      />
      <header className="mt-6 max-w-3xl">
        <h1 className="text-display-1">{t('title')}</h1>
        <p className="mt-3 text-lg text-dust">{t('subtitle')}</p>
      </header>

      <section className="mt-12 grid gap-8 lg:grid-cols-2">
        <Card>
          <CardBody className="space-y-3">
            <h2 className="text-display-3">{t('model.title')}</h2>
            <p className="whitespace-pre-line text-cedar/90">{t('model.body')}</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="space-y-3">
            <h2 className="text-display-3">{t('team.title')}</h2>
            <p className="whitespace-pre-line text-cedar/90">{t('team.body')}</p>
          </CardBody>
        </Card>
      </section>

      <section className="mt-10">
        <Card elevation="elevated">
          <CardBody className="space-y-4">
            <h2 className="text-display-3">{t('promise.title')}</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {promiseItems.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-xl bg-sand p-4 text-cedar"
                >
                  <span aria-hidden className="mt-0.5 text-brand">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
      </section>
    </main>
  );
}
